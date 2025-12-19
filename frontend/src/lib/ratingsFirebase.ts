// Firebase Firestore service for tool ratings and Tool of the Week
import { 
  collection, 
  doc, 
  setDoc, 
  getDoc, 
  getDocs, 
  query, 
  where, 
  orderBy, 
  limit,
  Timestamp,
  writeBatch,
  increment,
  serverTimestamp
} from 'firebase/firestore';
import { db, auth } from './firebase';

// Types
export interface ToolRating {
  toolId: string;
  userId: string;
  userEmail: string;
  rating: number;
  timestamp: Timestamp;
}

export interface ToolStats {
  toolId: string;
  averageRating: number;
  totalVotes: number;
  ratingSum: number;
  lastUpdated: Timestamp;
}

export interface WeeklyWinner {
  toolId: string;
  toolName: string;
  toolDescription?: string;
  toolImageUrl?: string;
  weekStart: string;
  weekEnd: string;
  averageRating: number;
  totalVotes: number;
  createdAt: Timestamp;
}

/**
 * Submit or update a rating for a tool
 */
export const submitRating = async (toolId: string, rating: number): Promise<void> => {
  if (!db) throw new Error('Firestore not initialized');
  
  const user = auth?.currentUser;
  if (!user) {
    throw new Error('Must be signed in to rate tools');
  }

  if (rating < 1 || rating > 5) {
    throw new Error('Rating must be between 1 and 5');
  }

  const batch = writeBatch(db);

  // Check if user already rated this tool
  const ratingRef = doc(db, 'ratings', `${toolId}_${user.uid}`);
  const existingRating = await getDoc(ratingRef);
  
  const oldRating = existingRating.exists() ? existingRating.data().rating : 0;
  const ratingDiff = rating - oldRating;

  // Save/update user's rating
  batch.set(ratingRef, {
    toolId,
    userId: user.uid,
    userEmail: user.email || '',
    rating,
    timestamp: serverTimestamp(),
  });

  // Update tool stats
  const statsRef = doc(db, 'toolStats', toolId);
  const statsDoc = await getDoc(statsRef);

  if (statsDoc.exists()) {
    // Update existing stats
    batch.update(statsRef, {
      ratingSum: increment(ratingDiff),
      totalVotes: existingRating.exists() ? statsDoc.data().totalVotes : increment(1),
      averageRating: 0, // Will be calculated
      lastUpdated: serverTimestamp(),
    });
  } else {
    // Create new stats
    batch.set(statsRef, {
      toolId,
      ratingSum: rating,
      totalVotes: 1,
      averageRating: rating,
      lastUpdated: serverTimestamp(),
    });
  }

  await batch.commit();

  // Calculate and update average rating
  const updatedStats = await getDoc(statsRef);
  if (updatedStats.exists()) {
    const data = updatedStats.data();
    const avg = data.ratingSum / data.totalVotes;
    await setDoc(statsRef, { averageRating: avg }, { merge: true });
  }
};

/**
 * Get user's rating for a tool
 */
export const getUserRating = async (toolId: string): Promise<number | null> => {
  if (!db) return null;
  
  const user = auth?.currentUser;
  if (!user) return null;

  try {
    const ratingRef = doc(db, 'ratings', `${toolId}_${user.uid}`);
    const ratingDoc = await getDoc(ratingRef);

    if (ratingDoc.exists()) {
      return ratingDoc.data().rating;
    }
    return null;
  } catch (error) {
    console.error('Error getting user rating:', error);
    return null;
  }
};

/**
 * Get tool statistics
 */
export const getToolStats = async (toolId: string): Promise<ToolStats> => {
  if (!db) {
    return {
      toolId,
      averageRating: 0,
      totalVotes: 0,
      ratingSum: 0,
      lastUpdated: Timestamp.now(),
    };
  }

  try {
    const statsRef = doc(db, 'toolStats', toolId);
    const statsDoc = await getDoc(statsRef);

    if (statsDoc.exists()) {
      return statsDoc.data() as ToolStats;
    }

    return {
      toolId,
      averageRating: 0,
      totalVotes: 0,
      ratingSum: 0,
      lastUpdated: Timestamp.now(),
    };
  } catch (error) {
    console.error('Error getting tool stats:', error);
    return {
      toolId,
      averageRating: 0,
      totalVotes: 0,
      ratingSum: 0,
      lastUpdated: Timestamp.now(),
    };
  }
};

/**
 * Get multiple tool stats at once
 */
export const getMultipleToolStats = async (toolIds: string[]): Promise<Map<string, ToolStats>> => {
  if (!db) return new Map();

  const statsMap = new Map<string, ToolStats>();

  try {
    const promises = toolIds.map(async (toolId) => {
      const stats = await getToolStats(toolId);
      return { toolId, stats };
    });

    const results = await Promise.all(promises);
    results.forEach(({ toolId, stats }) => {
      statsMap.set(toolId, stats);
    });
  } catch (error) {
    console.error('Error getting multiple tool stats:', error);
  }

  return statsMap;
};

/**
 * Calculate trending score based on recent activity and rating
 */
const calculateTrendingScore = (
  averageRating: number,
  totalVotes: number,
  recentVotes: number
): number => {
  // Trending score formula:
  // (average rating * 20) + (recent votes * 10) + (total votes * 2)
  // This gives more weight to recent activity while considering overall quality
  return (averageRating * 20) + (recentVotes * 10) + (totalVotes * 2);
};

/**
 * Get trending tools (top 10 based on recent activity)
 */
export const getTrendingTools = async (): Promise<string[]> => {
  if (!db) return [];

  try {
    // Get all ratings from the last 7 days
    const weekAgo = new Date();
    weekAgo.setDate(weekAgo.getDate() - 7);
    const weekAgoTimestamp = Timestamp.fromDate(weekAgo);

    const ratingsQuery = query(
      collection(db, 'ratings'),
      where('timestamp', '>=', weekAgoTimestamp)
    );

    const ratingsSnapshot = await getDocs(ratingsQuery);
    
    // Count recent votes per tool
    const recentVotesMap = new Map<string, number>();
    ratingsSnapshot.forEach((doc) => {
      const data = doc.data();
      const count = recentVotesMap.get(data.toolId) || 0;
      recentVotesMap.set(data.toolId, count + 1);
    });

    // Get stats for all tools with recent activity
    const toolIds = Array.from(recentVotesMap.keys());
    const statsPromises = toolIds.map(async (toolId) => {
      const stats = await getToolStats(toolId);
      const recentVotes = recentVotesMap.get(toolId) || 0;
      const trendingScore = calculateTrendingScore(
        stats.averageRating,
        stats.totalVotes,
        recentVotes
      );
      return { toolId, trendingScore };
    });

    const toolsWithScores = await Promise.all(statsPromises);

    // Sort by trending score and return top 10
    toolsWithScores.sort((a, b) => b.trendingScore - a.trendingScore);
    return toolsWithScores.slice(0, 10).map(t => t.toolId);
  } catch (error) {
    console.error('Error getting trending tools:', error);
    return [];
  }
};

/**
 * Get Tool of the Week (current week's winner)
 */
export const getToolOfTheWeek = async (): Promise<WeeklyWinner | null> => {
  if (!db) return null;

  try {
    // Check if we already have a winner for this week
    const now = new Date();
    const weekStart = new Date(now);
    weekStart.setDate(now.getDate() - now.getDay()); // Start of week (Sunday)
    weekStart.setHours(0, 0, 0, 0);

    const winnersQuery = query(
      collection(db, 'weeklyWinners'),
      where('weekStart', '>=', weekStart.toISOString()),
      limit(1)
    );

    const winnersSnapshot = await getDocs(winnersQuery);
    
    if (!winnersSnapshot.empty) {
      return winnersSnapshot.docs[0].data() as WeeklyWinner;
    }

    // No winner yet, calculate it
    return await calculateWeeklyWinner();
  } catch (error) {
    console.error('Error getting Tool of the Week:', error);
    return null;
  }
};

/**
 * Calculate and save weekly winner
 * This should be run automatically via a scheduled function
 */
export const calculateWeeklyWinner = async (): Promise<WeeklyWinner | null> => {
  if (!db) return null;

  try {
    // Get ratings from the past 7 days
    const weekAgo = new Date();
    weekAgo.setDate(weekAgo.getDate() - 7);
    const weekAgoTimestamp = Timestamp.fromDate(weekAgo);

    const ratingsQuery = query(
      collection(db, 'ratings'),
      where('timestamp', '>=', weekAgoTimestamp)
    );

    const ratingsSnapshot = await getDocs(ratingsQuery);

    if (ratingsSnapshot.empty) {
      return null;
    }

    // Calculate average rating and vote count per tool
    const toolScores = new Map<string, { sum: number; count: number }>();

    ratingsSnapshot.forEach((doc) => {
      const data = doc.data();
      const current = toolScores.get(data.toolId) || { sum: 0, count: 0 };
      toolScores.set(data.toolId, {
        sum: current.sum + data.rating,
        count: current.count + 1,
      });
    });

    // Find winner (highest average with minimum 3 votes)
    let winner: { toolId: string; avg: number; count: number } | null = null;

    toolScores.forEach((score, toolId) => {
      if (score.count >= 3) { // Minimum votes required
        const avg = score.sum / score.count;
        if (!winner || avg > winner.avg || (avg === winner.avg && score.count > winner.count)) {
          winner = { toolId, avg, count: score.count };
        }
      }
    });

    if (!winner) {
      return null;
    }

    // Create winner record
    const now = new Date();
    const weekStart = new Date(now);
    weekStart.setDate(now.getDate() - 7);
    weekStart.setHours(0, 0, 0, 0);

    const weekEnd = new Date(now);
    weekEnd.setHours(23, 59, 59, 999);

    const winnerData: WeeklyWinner = {
      toolId: winner.toolId,
      toolName: 'Tool Name', // This should be fetched from tools collection
      weekStart: weekStart.toISOString(),
      weekEnd: weekEnd.toISOString(),
      averageRating: winner.avg,
      totalVotes: winner.count,
      createdAt: Timestamp.now(),
    };

    // Save winner to Firestore
    const winnerRef = doc(collection(db, 'weeklyWinners'));
    await setDoc(winnerRef, winnerData);

    return winnerData;
  } catch (error) {
    console.error('Error calculating weekly winner:', error);
    return null;
  }
};

/**
 * Get historical winners (all past winners)
 */
export const getHistoricalWinners = async (): Promise<WeeklyWinner[]> => {
  if (!db) return [];

  try {
    const winnersQuery = query(
      collection(db, 'weeklyWinners'),
      orderBy('createdAt', 'desc')
    );

    const winnersSnapshot = await getDocs(winnersQuery);
    return winnersSnapshot.docs.map(doc => doc.data() as WeeklyWinner);
  } catch (error) {
    console.error('Error getting historical winners:', error);
    return [];
  }
};

/**
 * Get top rated tools of all time
 */
export const getTopRatedTools = async (limitCount: number = 10): Promise<string[]> => {
  if (!db) return [];

  try {
    const statsQuery = query(
      collection(db, 'toolStats'),
      where('totalVotes', '>=', 5), // Minimum votes to be considered
      orderBy('averageRating', 'desc'),
      limit(limitCount)
    );

    const statsSnapshot = await getDocs(statsQuery);
    return statsSnapshot.docs.map(doc => doc.data().toolId);
  } catch (error) {
    console.error('Error getting top rated tools:', error);
    return [];
  }
};

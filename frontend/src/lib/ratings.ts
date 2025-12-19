// Re-export Firebase implementation for backward compatibility
export {
  submitRating,
  getUserRating,
  getToolStats,
  getMultipleToolStats,
  getTrendingTools,
  getToolOfTheWeek,
  calculateWeeklyWinner,
  getHistoricalWinners,
  getTopRatedTools,
  type ToolRating,
  type ToolStats,
  type WeeklyWinner,
} from './ratingsFirebase';

// Legacy exports - kept for backward compatibility
// All functionality is now in ratingsFirebase.ts

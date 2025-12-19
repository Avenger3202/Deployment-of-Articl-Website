import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { auth, signInWithGoogle, signOut as firebaseSignOut, checkIsAdmin } from '@/lib/firebase';
import { onAuthStateChanged, User } from 'firebase/auth';
import { articlesAPI, Article, learningPathsAPI, lessonsAPI, LearningPath, Lesson } from '@/lib/api';

export type Post = Article;

interface AdminContextType {
  posts: Post[];
  learningPaths: LearningPath[];
  lessons: Lesson[];
  isLoading: boolean;
  isSignedIn: boolean;
  isAdmin: boolean;
  user: User | null;
  signIn: () => Promise<void>;
  signOut: () => Promise<void>;
  createPost: (postData: Omit<Post, 'id' | 'createdAt' | 'updatedAt'>) => Promise<void>;
  updatePost: (id: string, postData: Partial<Post>) => Promise<void>;
  deletePost: (id: string) => Promise<void>;
  getPost: (id: string) => Post | undefined;
  publishPost: (id: string) => Promise<void>;
  refreshPosts: () => Promise<void>;
  // Learning Paths
  createLearningPath: (data: Omit<LearningPath, 'id' | 'createdAt' | 'updatedAt'>) => Promise<void>;
  updateLearningPath: (id: string, data: Partial<LearningPath>) => Promise<void>;
  deleteLearningPath: (id: string) => Promise<void>;
  getLearningPath: (id: string) => LearningPath | undefined;
  publishLearningPath: (id: string) => Promise<void>;
  refreshLearningPaths: () => Promise<void>;
  // Lessons
  createLesson: (data: Omit<Lesson, 'id' | 'createdAt' | 'updatedAt'>) => Promise<void>;
  updateLesson: (id: string, data: Partial<Lesson>) => Promise<void>;
  deleteLesson: (id: string) => Promise<void>;
  getLesson: (id: string) => Lesson | undefined;
  getLessonsByPath: (pathId: string) => Lesson[];
  publishLesson: (id: string) => Promise<void>;
  refreshLessons: () => Promise<void>;
}

const AdminContext = createContext<AdminContextType | undefined>(undefined);

export const AdminProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [posts, setPosts] = useState<Post[]>([]);
  const [learningPaths, setLearningPaths] = useState<LearningPath[]>([]);
  const [lessons, setLessons] = useState<Lesson[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [isSignedIn, setIsSignedIn] = useState(false);
  const [isAdminUser, setIsAdminUser] = useState(false);
  const [user, setUser] = useState<User | null>(null);

  // Listen to auth state changes
  useEffect(() => {
    // Only set up auth listener if Firebase is configured
    if (!auth) {
      console.warn('Firebase not configured. Admin features will be disabled.');
      return;
    }

    const unsubscribe = onAuthStateChanged(auth, async (user) => {
      setUser(user);
      setIsSignedIn(!!user);
      setIsAdminUser(checkIsAdmin());
      
      if (user && checkIsAdmin()) {
        await refreshPosts();
        await refreshLearningPaths();
        await refreshLessons();
      } else {
        setPosts([]);
        setLearningPaths([]);
        setLessons([]);
      }
    });

    return () => unsubscribe();
  }, []);

  const refreshPosts = async () => {
    try {
      setIsLoading(true);
      const articles = await articlesAPI.getAll();
      setPosts(articles);
    } catch (error) {
      console.error('Error loading posts:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const signIn = async (): Promise<void> => {
    try {
      await signInWithGoogle();
      // Auth state change will trigger refresh
    } catch (error) {
      console.error('Error signing in:', error);
      throw error;
    }
  };

  const signOut = async (): Promise<void> => {
    try {
      await firebaseSignOut();
      setPosts([]);
      setLearningPaths([]);
      setLessons([]);
    } catch (error) {
      console.error('Error signing out:', error);
      throw error;
    }
  };

  const createPost = async (postData: Omit<Post, 'id' | 'createdAt' | 'updatedAt'>) => {
    setIsLoading(true);
    try {
      await articlesAPI.create(postData);
      await refreshPosts();
    } catch (error) {
      console.error('Error creating post:', error);
      throw error;
    } finally {
      setIsLoading(false);
    }
  };

  const updatePost = async (id: string, postData: Partial<Post>) => {
    setIsLoading(true);
    try {
      await articlesAPI.update(id, postData);
      await refreshPosts();
    } catch (error) {
      console.error('Error updating post:', error);
      throw error;
    } finally {
      setIsLoading(false);
    }
  };

  const deletePost = async (id: string) => {
    setIsLoading(true);
    try {
      await articlesAPI.delete(id);
      await refreshPosts();
    } catch (error) {
      console.error('Error deleting post:', error);
      throw error;
    } finally {
      setIsLoading(false);
    }
  };

  const getPost = (id: string) => {
    return posts.find(post => post.id === id);
  };

  const publishPost = async (id: string) => {
    setIsLoading(true);
    try {
      await articlesAPI.publish(id);
      await refreshPosts();
    } catch (error) {
      console.error('Error publishing post:', error);
      throw error;
    } finally {
      setIsLoading(false);
    }
  };

  // Learning Paths Management
  const refreshLearningPaths = async () => {
    try {
      const paths = await learningPathsAPI.getAll();
      setLearningPaths(paths);
    } catch (error) {
      console.error('Error loading learning paths:', error);
    }
  };

  const createLearningPath = async (data: Omit<LearningPath, 'id' | 'createdAt' | 'updatedAt'>) => {
    setIsLoading(true);
    try {
      await learningPathsAPI.create(data);
      await refreshLearningPaths();
    } catch (error) {
      console.error('Error creating learning path:', error);
      throw error;
    } finally {
      setIsLoading(false);
    }
  };

  const updateLearningPath = async (id: string, data: Partial<LearningPath>) => {
    setIsLoading(true);
    try {
      await learningPathsAPI.update(id, data);
      await refreshLearningPaths();
    } catch (error) {
      console.error('Error updating learning path:', error);
      throw error;
    } finally {
      setIsLoading(false);
    }
  };

  const deleteLearningPath = async (id: string) => {
    setIsLoading(true);
    try {
      await learningPathsAPI.delete(id);
      await refreshLearningPaths();
    } catch (error) {
      console.error('Error deleting learning path:', error);
      throw error;
    } finally {
      setIsLoading(false);
    }
  };

  const getLearningPath = (id: string) => {
    return learningPaths.find(path => path.id === id);
  };

  const publishLearningPath = async (id: string) => {
    setIsLoading(true);
    try {
      await learningPathsAPI.publish(id);
      await refreshLearningPaths();
    } catch (error) {
      console.error('Error publishing learning path:', error);
      throw error;
    } finally {
      setIsLoading(false);
    }
  };

  // Lessons Management
  const refreshLessons = async () => {
    try {
      const allLessons = await lessonsAPI.getAll();
      setLessons(allLessons);
    } catch (error) {
      console.error('Error loading lessons:', error);
    }
  };

  const createLesson = async (data: Omit<Lesson, 'id' | 'createdAt' | 'updatedAt'>) => {
    setIsLoading(true);
    try {
      await lessonsAPI.create(data);
      await refreshLessons();
      await refreshLearningPaths(); // Update lesson count
    } catch (error) {
      console.error('Error creating lesson:', error);
      throw error;
    } finally {
      setIsLoading(false);
    }
  };

  const updateLesson = async (id: string, data: Partial<Lesson>) => {
    setIsLoading(true);
    try {
      await lessonsAPI.update(id, data);
      await refreshLessons();
    } catch (error) {
      console.error('Error updating lesson:', error);
      throw error;
    } finally {
      setIsLoading(false);
    }
  };

  const deleteLesson = async (id: string) => {
    setIsLoading(true);
    try {
      await lessonsAPI.delete(id);
      await refreshLessons();
      await refreshLearningPaths(); // Update lesson count
    } catch (error) {
      console.error('Error deleting lesson:', error);
      throw error;
    } finally {
      setIsLoading(false);
    }
  };

  const getLesson = (id: string) => {
    return lessons.find(lesson => lesson.id === id);
  };

  const getLessonsByPath = (pathId: string) => {
    return lessons.filter(lesson => lesson.pathId === pathId).sort((a, b) => a.order - b.order);
  };

  const publishLesson = async (id: string) => {
    setIsLoading(true);
    try {
      await lessonsAPI.publish(id);
      await refreshLessons();
    } catch (error) {
      console.error('Error publishing lesson:', error);
      throw error;
    } finally {
      setIsLoading(false);
    }
  };

  const value: AdminContextType = {
    posts,
    learningPaths,
    lessons,
    isLoading,
    isSignedIn,
    isAdmin: isAdminUser,
    user,
    signIn,
    signOut,
    createPost,
    updatePost,
    deletePost,
    getPost,
    publishPost,
    refreshPosts,
    createLearningPath,
    updateLearningPath,
    deleteLearningPath,
    getLearningPath,
    publishLearningPath,
    refreshLearningPaths,
    createLesson,
    updateLesson,
    deleteLesson,
    getLesson,
    getLessonsByPath,
    publishLesson,
    refreshLessons
  };

  return (
    <AdminContext.Provider value={value}>
      {children}
    </AdminContext.Provider>
  );
};

export const useAdmin = () => {
  const context = useContext(AdminContext);
  if (context === undefined) {
    throw new Error('useAdmin must be used within an AdminProvider');
  }
  return context;
};
// Shared TypeScript types for frontend and backend

export type SkillLevel = 'beginner' | 'intermediate' | 'advanced';
export type ArticleStatus = 'draft' | 'published';
export type UserRole = 'admin' | 'user';

// Article Types
export interface Article {
  id: string;
  title: string;
  summary: string;
  content: string;
  imageUrl: string;
  category: string;
  tags: string[];
  sourceUrl?: string;
  status: ArticleStatus;
  author: string;
  slug: string;
  readingTime?: number;
  publishedAt?: string;
  createdAt: string;
  updatedAt: string;
  featured?: boolean;
}

export interface CreateArticleDTO {
  title: string;
  summary: string;
  content: string;
  imageUrl: string;
  category: string;
  tags: string[];
  sourceUrl?: string;
  status: ArticleStatus;
  author: string;
  slug: string;
  readingTime?: number;
  featured?: boolean;
}

export interface UpdateArticleDTO extends Partial<CreateArticleDTO> {}

// Learning Path Types
export interface LearningPath {
  id: string;
  slug: string;
  title: string;
  description: string;
  skillLevel: SkillLevel;
  icon: string;
  color: string;
  totalLessons: number;
  estimatedHours: number;
  published: boolean;
  order: number;
  createdAt: string;
  updatedAt: string;
}

export interface CreateLearningPathDTO {
  slug: string;
  title: string;
  description: string;
  skillLevel: SkillLevel;
  icon: string;
  color: string;
  totalLessons: number;
  estimatedHours: number;
  published: boolean;
  order: number;
}

export interface UpdateLearningPathDTO extends Partial<CreateLearningPathDTO> {}

// Lesson Types
export interface Lesson {
  id: string;
  slug: string;
  title: string;
  description: string;
  skillLevel: SkillLevel;
  estimatedTime: number;
  pathId: string;
  order: number;
  content: string;
  objectives: string[];
  prerequisites: string[];
  nextLessonId?: string;
  published: boolean;
  publishedAt?: string;
  imageUrl?: string;
  createdAt: string;
  updatedAt: string;
}

export interface CreateLessonDTO {
  slug: string;
  title: string;
  description: string;
  skillLevel: SkillLevel;
  estimatedTime: number;
  pathId: string;
  order: number;
  content: string;
  objectives: string[];
  prerequisites: string[];
  nextLessonId?: string;
  published: boolean;
  imageUrl?: string;
}

export interface UpdateLessonDTO extends Partial<CreateLessonDTO> {}

// User Types
export interface User {
  id: string;
  email: string;
  role: UserRole;
  createdAt: string;
  lastLogin?: string;
}

// Newsletter Types
export interface NewsletterSubscriber {
  id: string;
  email: string;
  subscribedAt: string;
  status: 'active' | 'unsubscribed';
  unsubscribedAt?: string;
}

// API Response Types
export interface ApiResponse<T = any> {
  success: boolean;
  data?: T;
  error?: string;
  message?: string;
}

export interface PaginatedResponse<T> {
  data: T[];
  total: number;
  page: number;
  limit: number;
  hasMore: boolean;
}

// Image Upload Types
export interface ImageUploadResponse {
  url: string;
  fileId: string;
}

// Authentication Types
export interface AuthToken {
  token: string;
  expiresAt: string;
}

export interface DecodedToken {
  uid: string;
  email: string;
  role: UserRole;
  iat: number;
  exp: number;
}

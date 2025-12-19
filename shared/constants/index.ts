// Shared constants

export const SKILL_LEVELS = ['beginner', 'intermediate', 'advanced'] as const;
export const ARTICLE_STATUSES = ['draft', 'published'] as const;
export const USER_ROLES = ['admin', 'user'] as const;

export const API_ENDPOINTS = {
  // Articles
  ARTICLES: '/api/articles',
  ARTICLE_BY_SLUG: (slug: string) => `/api/articles/${slug}`,
  ARTICLE_BY_ID: (id: string) => `/api/articles/${id}`,
  ARTICLE_PUBLISH: (id: string) => `/api/articles/${id}/publish`,
  
  // Learning Paths
  LEARNING_PATHS: '/api/learning-paths',
  LEARNING_PATH_BY_SLUG: (slug: string) => `/api/learning-paths/${slug}`,
  LEARNING_PATH_BY_ID: (id: string) => `/api/learning-paths/${id}`,
  LEARNING_PATH_PUBLISH: (id: string) => `/api/learning-paths/${id}/publish`,
  
  // Lessons
  LESSONS: '/api/lessons',
  LESSONS_BY_PATH: (pathId: string) => `/api/lessons?pathId=${pathId}`,
  LESSON_BY_SLUG: (slug: string) => `/api/lessons/${slug}`,
  LESSON_BY_ID: (id: string) => `/api/lessons/${id}`,
  LESSON_PUBLISH: (id: string) => `/api/lessons/${id}/publish`,
  
  // Newsletter
  NEWSLETTER_SUBSCRIBE: '/api/newsletter/subscribe',
  NEWSLETTER_UNSUBSCRIBE: '/api/newsletter/unsubscribe',
  
  // Images
  IMAGE_UPLOAD: '/api/images/upload',
  IMAGE_DELETE: (fileId: string) => `/api/images/${fileId}`,
  
  // Auth
  AUTH_VERIFY: '/api/auth/verify',
} as const;

export const VALIDATION_RULES = {
  TITLE_MIN_LENGTH: 3,
  TITLE_MAX_LENGTH: 200,
  SUMMARY_MIN_LENGTH: 10,
  SUMMARY_MAX_LENGTH: 500,
  CONTENT_MIN_LENGTH: 50,
  SLUG_MIN_LENGTH: 3,
  SLUG_MAX_LENGTH: 100,
  EMAIL_REGEX: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
} as const;

export const RATE_LIMITS = {
  PUBLIC_API: {
    windowMs: 15 * 60 * 1000, // 15 minutes
    max: 100, // 100 requests per window
  },
  ADMIN_API: {
    windowMs: 15 * 60 * 1000,
    max: 200,
  },
  AUTH_API: {
    windowMs: 15 * 60 * 1000,
    max: 10,
  },
} as const;

export const CACHE_TTL = {
  ARTICLES: 5 * 60, // 5 minutes
  LEARNING_PATHS: 10 * 60, // 10 minutes
  LESSONS: 10 * 60,
} as const;

export const HTTP_STATUS = {
  OK: 200,
  CREATED: 201,
  NO_CONTENT: 204,
  BAD_REQUEST: 400,
  UNAUTHORIZED: 401,
  FORBIDDEN: 403,
  NOT_FOUND: 404,
  CONFLICT: 409,
  UNPROCESSABLE_ENTITY: 422,
  TOO_MANY_REQUESTS: 429,
  INTERNAL_SERVER_ERROR: 500,
} as const;

export const ERROR_MESSAGES = {
  UNAUTHORIZED: 'Unauthorized access',
  FORBIDDEN: 'Insufficient permissions',
  NOT_FOUND: 'Resource not found',
  VALIDATION_ERROR: 'Validation error',
  INTERNAL_ERROR: 'Internal server error',
  RATE_LIMIT_EXCEEDED: 'Too many requests',
} as const;

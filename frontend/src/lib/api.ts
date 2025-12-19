import axios, { AxiosInstance, AxiosError } from 'axios';
import { env } from '../config/env';
import { auth } from './firebase';

/**
 * API client instance
 */
export const api: AxiosInstance = axios.create({
  baseURL: env.apiUrl,
  timeout: 30000,
  headers: {
    'Content-Type': 'application/json',
  },
});

/**
 * Request interceptor - Add auth token
 */
api.interceptors.request.use(
  async (config) => {
    try {
      const user = auth.currentUser;
      if (user) {
        const token = await user.getIdToken();
        config.headers.Authorization = `Bearer ${token}`;
      }
    } catch (error) {
      console.error('Error getting auth token:', error);
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

/**
 * Response interceptor - Handle errors
 */
api.interceptors.response.use(
  (response) => response,
  (error: AxiosError) => {
    if (error.response) {
      // Server responded with error
      const status = error.response.status;
      const data: any = error.response.data;
      
      switch (status) {
        case 401:
          console.error('Unauthorized - Please login');
          // Optionally redirect to login
          break;
        case 403:
          console.error('Forbidden - Insufficient permissions');
          break;
        case 404:
          console.error('Not found');
          break;
        case 429:
          console.error('Too many requests - Please try again later');
          break;
        case 500:
          console.error('Server error - Please try again later');
          break;
        default:
          console.error('API Error:', data?.error || error.message);
      }
    } else if (error.request) {
      // Request made but no response
      console.error('Network error - Please check your connection');
    } else {
      // Error setting up request
      console.error('Request error:', error.message);
    }
    
    return Promise.reject(error);
  }
);

/**
 * API helper functions
 */
export const apiClient = {
  // Articles
  getArticles: () => api.get('/api/articles'),
  getArticle: (id: string) => api.get(`/api/articles/${id}`),
  createArticle: (data: any) => api.post('/api/articles', data),
  updateArticle: (id: string, data: any) => api.put(`/api/articles/${id}`, data),
  deleteArticle: (id: string) => api.delete(`/api/articles/${id}`),
  togglePublish: (id: string) => api.post(`/api/articles/${id}/publish`),
  
  // Learning Paths
  getLearningPaths: () => api.get('/api/learning-paths'),
  getLearningPath: (id: string) => api.get(`/api/learning-paths/${id}`),
  createLearningPath: (data: any) => api.post('/api/learning-paths', data),
  updateLearningPath: (id: string, data: any) => api.put(`/api/learning-paths/${id}`, data),
  deleteLearningPath: (id: string) => api.delete(`/api/learning-paths/${id}`),
  
  // Lessons
  getLessons: () => api.get('/api/lessons'),
  getLesson: (id: string) => api.get(`/api/lessons/${id}`),
  getLessonsByPath: (pathId: string) => api.get(`/api/lessons/path/${pathId}`),
  createLesson: (data: any) => api.post('/api/lessons', data),
  updateLesson: (id: string, data: any) => api.put(`/api/lessons/${id}`, data),
  deleteLesson: (id: string) => api.delete(`/api/lessons/${id}`),
  
  // Newsletter
  subscribe: (email: string) => api.post('/api/newsletter/subscribe', { email }),
  unsubscribe: (email: string) => api.post('/api/newsletter/unsubscribe', { email }),
  
  // Images
  uploadImage: (file: File) => {
    const formData = new FormData();
    formData.append('image', file);
    return api.post('/api/images/upload', formData, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    });
  },
  
  // Auth
  verifyToken: () => api.post('/api/auth/verify'),
  getCurrentUser: () => api.get('/api/auth/me'),
  
  // Health
  healthCheck: () => api.get('/health'),
};

// Export individual API modules for backward compatibility
export const articlesAPI = {
  getAll: async () => {
    const response = await apiClient.getArticles();
    return response.data.data || [];
  },
  getById: async (id: string) => {
    const response = await apiClient.getArticle(id);
    return response.data.data;
  },
  create: async (data: any) => {
    const response = await apiClient.createArticle(data);
    return response.data;
  },
  update: async (id: string, data: any) => {
    const response = await apiClient.updateArticle(id, data);
    return response.data;
  },
  delete: async (id: string) => {
    const response = await apiClient.deleteArticle(id);
    return response.data;
  },
  publish: async (id: string) => {
    const response = await apiClient.togglePublish(id);
    return response.data;
  },
};

export const learningPathsAPI = {
  getAll: async () => {
    const response = await apiClient.getLearningPaths();
    return response.data.data || [];
  },
  getById: async (id: string) => {
    const response = await apiClient.getLearningPath(id);
    return response.data.data;
  },
  create: async (data: any) => {
    const response = await apiClient.createLearningPath(data);
    return response.data;
  },
  update: async (id: string, data: any) => {
    const response = await apiClient.updateLearningPath(id, data);
    return response.data;
  },
  delete: async (id: string) => {
    const response = await apiClient.deleteLearningPath(id);
    return response.data;
  },
  publish: async (id: string) => {
    const response = await apiClient.togglePublish(id);
    return response.data;
  },
};

export const lessonsAPI = {
  getAll: async () => {
    const response = await apiClient.getLessons();
    return response.data.data || [];
  },
  getById: async (id: string) => {
    const response = await apiClient.getLesson(id);
    return response.data.data;
  },
  getByPathId: async (pathId: string) => {
    const response = await apiClient.getLessonsByPath(pathId);
    return response.data.data || [];
  },
  create: async (data: any) => {
    const response = await apiClient.createLesson(data);
    return response.data;
  },
  update: async (id: string, data: any) => {
    const response = await apiClient.updateLesson(id, data);
    return response.data;
  },
  delete: async (id: string) => {
    const response = await apiClient.deleteLesson(id);
    return response.data;
  },
  publish: async (id: string) => {
    const response = await apiClient.togglePublish(id);
    return response.data;
  },
};

export const newsletterAPI = {
  subscribe: async (email: string) => {
    const response = await apiClient.subscribe(email);
    return response.data;
  },
  unsubscribe: async (email: string) => {
    const response = await apiClient.unsubscribe(email);
    return response.data;
  },
};

export const imageAPI = {
  upload: async (file: File) => {
    const response = await apiClient.uploadImage(file);
    return response.data;
  },
};

// Re-export types from shared
export type { Article, LearningPath, Lesson } from '../../../shared/types';

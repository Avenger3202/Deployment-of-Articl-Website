// AI Tools management
import { articlesAPI } from './api';

export interface AITool {
  id: string;
  name: string;
  description: string;
  link: string;
  category: string;
  tags: string[];
  featured: boolean;
  imageUrl?: string;
  pricing: 'free' | 'freemium' | 'paid';
  createdAt: string;
  updatedAt: string;
}

// For now, we'll use the same API structure
// In production, you'd create separate API endpoints for AI tools
export const aiToolsAPI = {
  getAll: async (): Promise<AITool[]> => {
    // TODO: Implement separate endpoint for AI tools
    // For now, return empty array
    return [];
  },

  create: async (tool: Omit<AITool, 'id' | 'createdAt' | 'updatedAt'>): Promise<AITool> => {
    // TODO: Implement AI tools creation
    const newTool: AITool = {
      ...tool,
      id: Date.now().toString(),
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };
    return newTool;
  },

  update: async (id: string, updates: Partial<AITool>): Promise<void> => {
    // TODO: Implement AI tools update
  },

  delete: async (id: string): Promise<void> => {
    // TODO: Implement AI tools deletion
  },
};

// Mock data for now
export const mockAITools: AITool[] = [
  {
    id: '1',
    name: 'ChatGPT',
    description: 'Advanced AI chatbot by OpenAI for conversations, writing, coding, and more',
    link: 'https://chat.openai.com',
    category: 'Chatbot',
    tags: ['AI', 'Chatbot', 'Writing', 'Coding'],
    featured: true,
    imageUrl: 'https://images.unsplash.com/photo-1677442136019-21780ecad995?w=400',
    pricing: 'freemium',
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
  {
    id: '2',
    name: 'Midjourney',
    description: 'AI-powered image generation tool for creating stunning artwork',
    link: 'https://midjourney.com',
    category: 'Image Generation',
    tags: ['AI', 'Image', 'Art', 'Design'],
    featured: true,
    imageUrl: 'https://images.unsplash.com/photo-1686191128892-c0557e5e8a0e?w=400',
    pricing: 'paid',
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
  {
    id: '3',
    name: 'GitHub Copilot',
    description: 'AI pair programmer that helps you write code faster',
    link: 'https://github.com/features/copilot',
    category: 'Coding',
    tags: ['AI', 'Coding', 'Development', 'Productivity'],
    featured: true,
    imageUrl: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=400',
    pricing: 'paid',
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
];

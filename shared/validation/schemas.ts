// Validation schemas using Zod
import { z } from 'zod';
import { SKILL_LEVELS, ARTICLE_STATUSES, VALIDATION_RULES } from '../constants';

// Article Schemas
export const createArticleSchema = z.object({
  title: z.string()
    .min(VALIDATION_RULES.TITLE_MIN_LENGTH)
    .max(VALIDATION_RULES.TITLE_MAX_LENGTH),
  summary: z.string()
    .min(VALIDATION_RULES.SUMMARY_MIN_LENGTH)
    .max(VALIDATION_RULES.SUMMARY_MAX_LENGTH),
  content: z.string()
    .min(VALIDATION_RULES.CONTENT_MIN_LENGTH),
  imageUrl: z.string().url(),
  category: z.string().min(1),
  tags: z.array(z.string()),
  sourceUrl: z.string().url().optional(),
  status: z.enum(ARTICLE_STATUSES),
  author: z.string().min(1),
  slug: z.string()
    .min(VALIDATION_RULES.SLUG_MIN_LENGTH)
    .max(VALIDATION_RULES.SLUG_MAX_LENGTH)
    .regex(/^[a-z0-9-]+$/),
  readingTime: z.number().positive().optional(),
  featured: z.boolean().optional(),
});

export const updateArticleSchema = createArticleSchema.partial();

// Learning Path Schemas
export const createLearningPathSchema = z.object({
  slug: z.string()
    .min(VALIDATION_RULES.SLUG_MIN_LENGTH)
    .max(VALIDATION_RULES.SLUG_MAX_LENGTH)
    .regex(/^[a-z0-9-]+$/),
  title: z.string()
    .min(VALIDATION_RULES.TITLE_MIN_LENGTH)
    .max(VALIDATION_RULES.TITLE_MAX_LENGTH),
  description: z.string()
    .min(VALIDATION_RULES.SUMMARY_MIN_LENGTH)
    .max(VALIDATION_RULES.SUMMARY_MAX_LENGTH),
  skillLevel: z.enum(SKILL_LEVELS),
  icon: z.string().min(1),
  color: z.string().min(1),
  totalLessons: z.number().int().min(0),
  estimatedHours: z.number().positive(),
  published: z.boolean(),
  order: z.number().int().min(0),
});

export const updateLearningPathSchema = createLearningPathSchema.partial();

// Lesson Schemas
export const createLessonSchema = z.object({
  slug: z.string()
    .min(VALIDATION_RULES.SLUG_MIN_LENGTH)
    .max(VALIDATION_RULES.SLUG_MAX_LENGTH)
    .regex(/^[a-z0-9-]+$/),
  title: z.string()
    .min(VALIDATION_RULES.TITLE_MIN_LENGTH)
    .max(VALIDATION_RULES.TITLE_MAX_LENGTH),
  description: z.string()
    .min(VALIDATION_RULES.SUMMARY_MIN_LENGTH)
    .max(VALIDATION_RULES.SUMMARY_MAX_LENGTH),
  skillLevel: z.enum(SKILL_LEVELS),
  estimatedTime: z.number().int().positive(),
  pathId: z.string().min(1),
  order: z.number().int().min(0),
  content: z.string().min(VALIDATION_RULES.CONTENT_MIN_LENGTH),
  objectives: z.array(z.string()),
  prerequisites: z.array(z.string()),
  nextLessonId: z.string().optional(),
  published: z.boolean(),
  imageUrl: z.string().url().optional(),
});

export const updateLessonSchema = createLessonSchema.partial();

// Newsletter Schema
export const newsletterSubscribeSchema = z.object({
  email: z.string().email(),
});

// Image Upload Schema
export const imageUploadSchema = z.object({
  file: z.any(), // File validation happens in middleware
});

// Query Params Schemas
export const paginationSchema = z.object({
  page: z.string().regex(/^\d+$/).transform(Number).optional(),
  limit: z.string().regex(/^\d+$/).transform(Number).optional(),
});

export const lessonQuerySchema = z.object({
  pathId: z.string().optional(),
});

import { Router, Request, Response } from 'express';
import { googleSheetsService } from '../services/googleSheets';
import { authenticateUser, requireAdmin, optionalAuth } from '../middleware/auth';
import { validateBody, validateQuery } from '../middleware/validation';
import { asyncHandler, AppError } from '../middleware/errorHandler';
import { publicRateLimiter } from '../middleware/rateLimit';
import { createLessonSchema, updateLessonSchema, lessonQuerySchema } from '../../../shared/validation/schemas';
import { Lesson } from '../../../shared/types';
import { HTTP_STATUS } from '../../../shared/constants';

const router = Router();
const SHEET_NAME = 'lessons';

/**
 * GET /api/lessons
 * Query params: ?pathId=xxx
 */
router.get(
  '/',
  publicRateLimiter,
  optionalAuth,
  validateQuery(lessonQuerySchema),
  asyncHandler(async (req: Request, res: Response) => {
    const { pathId } = req.query;
    const rows = await googleSheetsService.getRows(SHEET_NAME);
    
    let lessons: Lesson[] = rows.map(row => ({
      ...row,
      estimatedTime: parseInt(row.estimatedTime) || 0,
      order: parseInt(row.order) || 0,
      objectives: row.objectives ? JSON.parse(row.objectives) : [],
      prerequisites: row.prerequisites ? JSON.parse(row.prerequisites) : [],
      published: row.published?.toLowerCase() === 'true',
    }));
    
    // Filter by pathId if provided
    if (pathId) {
      lessons = lessons.filter(l => l.pathId === pathId);
    }
    
    // Filter published only for non-admin
    const filtered = req.user?.role === 'admin' 
      ? lessons 
      : lessons.filter(l => l.published);
    
    res.json({
      success: true,
      data: filtered.sort((a, b) => a.order - b.order),
    });
  })
);

/**
 * GET /api/lessons/:slug
 */
router.get(
  '/:slug',
  publicRateLimiter,
  optionalAuth,
  asyncHandler(async (req: Request, res: Response) => {
    const { slug } = req.params;
    const lesson = await googleSheetsService.getRowByField(SHEET_NAME, 'slug', slug);
    
    if (!lesson) {
      throw new AppError('Lesson not found', HTTP_STATUS.NOT_FOUND);
    }
    
    lesson.estimatedTime = parseInt(lesson.estimatedTime) || 0;
    lesson.order = parseInt(lesson.order) || 0;
    lesson.objectives = lesson.objectives ? JSON.parse(lesson.objectives) : [];
    lesson.prerequisites = lesson.prerequisites ? JSON.parse(lesson.prerequisites) : [];
    lesson.published = lesson.published?.toLowerCase() === 'true';
    
    if (!lesson.published && req.user?.role !== 'admin') {
      throw new AppError('Lesson not found', HTTP_STATUS.NOT_FOUND);
    }
    
    res.json({
      success: true,
      data: lesson,
    });
  })
);

/**
 * POST /api/lessons
 */
router.post(
  '/',
  authenticateUser,
  requireAdmin,
  validateBody(createLessonSchema),
  asyncHandler(async (req: Request, res: Response) => {
    const data = req.body;
    
    const existing = await googleSheetsService.getRowByField(SHEET_NAME, 'slug', data.slug);
    if (existing) {
      throw new AppError('Lesson with this slug already exists', HTTP_STATUS.CONFLICT);
    }
    
    const lesson = {
      id: googleSheetsService.generateId(),
      ...data,
      estimatedTime: String(data.estimatedTime),
      order: String(data.order),
      objectives: JSON.stringify(data.objectives || []),
      prerequisites: JSON.stringify(data.prerequisites || []),
      published: String(data.published),
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };
    
    await googleSheetsService.appendRow(SHEET_NAME, lesson);
    
    // Update path's totalLessons count
    const pathRows = await googleSheetsService.getRows('learning_paths');
    const path = pathRows.find(p => p.id === data.pathId);
    if (path) {
      const currentTotal = parseInt(path.totalLessons) || 0;
      await googleSheetsService.updateRow('learning_paths', data.pathId, {
        totalLessons: String(currentTotal + 1),
        updatedAt: new Date().toISOString(),
      });
    }
    
    res.status(HTTP_STATUS.CREATED).json({
      success: true,
      data: {
        ...lesson,
        estimatedTime: data.estimatedTime,
        order: data.order,
        objectives: data.objectives || [],
        prerequisites: data.prerequisites || [],
        published: data.published,
      },
      message: 'Lesson created successfully',
    });
  })
);

/**
 * PUT /api/lessons/:id
 */
router.put(
  '/:id',
  authenticateUser,
  requireAdmin,
  validateBody(updateLessonSchema),
  asyncHandler(async (req: Request, res: Response) => {
    const { id } = req.params;
    const data = req.body;
    
    const existing = await googleSheetsService.getRowById(SHEET_NAME, id);
    if (!existing) {
      throw new AppError('Lesson not found', HTTP_STATUS.NOT_FOUND);
    }
    
    if (data.slug && data.slug !== existing.slug) {
      const slugExists = await googleSheetsService.getRowByField(SHEET_NAME, 'slug', data.slug);
      if (slugExists) {
        throw new AppError('Lesson with this slug already exists', HTTP_STATUS.CONFLICT);
      }
    }
    
    const updates = {
      ...data,
      ...(data.estimatedTime !== undefined && { estimatedTime: String(data.estimatedTime) }),
      ...(data.order !== undefined && { order: String(data.order) }),
      ...(data.objectives && { objectives: JSON.stringify(data.objectives) }),
      ...(data.prerequisites && { prerequisites: JSON.stringify(data.prerequisites) }),
      ...(data.published !== undefined && { published: String(data.published) }),
      updatedAt: new Date().toISOString(),
    };
    
    await googleSheetsService.updateRow(SHEET_NAME, id, updates);
    
    res.json({
      success: true,
      message: 'Lesson updated successfully',
    });
  })
);

/**
 * DELETE /api/lessons/:id
 */
router.delete(
  '/:id',
  authenticateUser,
  requireAdmin,
  asyncHandler(async (req: Request, res: Response) => {
    const { id } = req.params;
    
    const existing = await googleSheetsService.getRowById(SHEET_NAME, id);
    if (!existing) {
      throw new AppError('Lesson not found', HTTP_STATUS.NOT_FOUND);
    }
    
    await googleSheetsService.deleteRow(SHEET_NAME, id);
    
    // Update path's totalLessons count
    const pathRows = await googleSheetsService.getRows('learning_paths');
    const path = pathRows.find(p => p.id === existing.pathId);
    if (path) {
      const currentTotal = parseInt(path.totalLessons) || 0;
      await googleSheetsService.updateRow('learning_paths', existing.pathId, {
        totalLessons: String(Math.max(0, currentTotal - 1)),
        updatedAt: new Date().toISOString(),
      });
    }
    
    res.json({
      success: true,
      message: 'Lesson deleted successfully',
    });
  })
);

/**
 * POST /api/lessons/:id/publish
 */
router.post(
  '/:id/publish',
  authenticateUser,
  requireAdmin,
  asyncHandler(async (req: Request, res: Response) => {
    const { id } = req.params;
    
    const existing = await googleSheetsService.getRowById(SHEET_NAME, id);
    if (!existing) {
      throw new AppError('Lesson not found', HTTP_STATUS.NOT_FOUND);
    }
    
    const newPublished = existing.published !== 'true';
    const updates = {
      published: String(newPublished),
      ...(newPublished && { publishedAt: new Date().toISOString() }),
      updatedAt: new Date().toISOString(),
    };
    
    await googleSheetsService.updateRow(SHEET_NAME, id, updates);
    
    res.json({
      success: true,
      message: `Lesson ${newPublished ? 'published' : 'unpublished'} successfully`,
    });
  })
);

export default router;

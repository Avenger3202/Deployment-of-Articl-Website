import { Router, Request, Response } from 'express';
import { googleSheetsService } from '../services/googleSheets';
import { authenticateUser, requireAdmin, optionalAuth } from '../middleware/auth';
import { validateBody } from '../middleware/validation';
import { asyncHandler, AppError } from '../middleware/errorHandler';
import { publicRateLimiter } from '../middleware/rateLimit';
import { createLearningPathSchema, updateLearningPathSchema } from '../../../shared/validation/schemas';
import { LearningPath } from '../../../shared/types';
import { HTTP_STATUS } from '../../../shared/constants';

const router = Router();
const SHEET_NAME = 'learning_paths';

/**
 * GET /api/learning-paths
 */
router.get(
  '/',
  publicRateLimiter,
  optionalAuth,
  asyncHandler(async (req: Request, res: Response) => {
    const rows = await googleSheetsService.getRows(SHEET_NAME);
    
    const paths: LearningPath[] = rows.map(row => ({
      ...row,
      totalLessons: parseInt(row.totalLessons) || 0,
      estimatedHours: parseFloat(row.estimatedHours) || 0,
      order: parseInt(row.order) || 0,
      published: row.published?.toLowerCase() === 'true',
    }));
    
    const filtered = req.user?.role === 'admin' 
      ? paths 
      : paths.filter(p => p.published);
    
    res.json({
      success: true,
      data: filtered.sort((a, b) => a.order - b.order),
    });
  })
);

/**
 * GET /api/learning-paths/:slug
 */
router.get(
  '/:slug',
  publicRateLimiter,
  optionalAuth,
  asyncHandler(async (req: Request, res: Response) => {
    const { slug } = req.params;
    const path = await googleSheetsService.getRowByField(SHEET_NAME, 'slug', slug);
    
    if (!path) {
      throw new AppError('Learning path not found', HTTP_STATUS.NOT_FOUND);
    }
    
    path.totalLessons = parseInt(path.totalLessons) || 0;
    path.estimatedHours = parseFloat(path.estimatedHours) || 0;
    path.order = parseInt(path.order) || 0;
    path.published = path.published?.toLowerCase() === 'true';
    
    if (!path.published && req.user?.role !== 'admin') {
      throw new AppError('Learning path not found', HTTP_STATUS.NOT_FOUND);
    }
    
    res.json({
      success: true,
      data: path,
    });
  })
);

/**
 * POST /api/learning-paths
 */
router.post(
  '/',
  authenticateUser,
  requireAdmin,
  validateBody(createLearningPathSchema),
  asyncHandler(async (req: Request, res: Response) => {
    const data = req.body;
    
    const existing = await googleSheetsService.getRowByField(SHEET_NAME, 'slug', data.slug);
    if (existing) {
      throw new AppError('Learning path with this slug already exists', HTTP_STATUS.CONFLICT);
    }
    
    const path = {
      id: googleSheetsService.generateId(),
      ...data,
      totalLessons: String(data.totalLessons),
      estimatedHours: String(data.estimatedHours),
      order: String(data.order),
      published: String(data.published),
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };
    
    await googleSheetsService.appendRow(SHEET_NAME, path);
    
    res.status(HTTP_STATUS.CREATED).json({
      success: true,
      data: {
        ...path,
        totalLessons: data.totalLessons,
        estimatedHours: data.estimatedHours,
        order: data.order,
        published: data.published,
      },
      message: 'Learning path created successfully',
    });
  })
);

/**
 * PUT /api/learning-paths/:id
 */
router.put(
  '/:id',
  authenticateUser,
  requireAdmin,
  validateBody(updateLearningPathSchema),
  asyncHandler(async (req: Request, res: Response) => {
    const { id } = req.params;
    const data = req.body;
    
    const existing = await googleSheetsService.getRowById(SHEET_NAME, id);
    if (!existing) {
      throw new AppError('Learning path not found', HTTP_STATUS.NOT_FOUND);
    }
    
    if (data.slug && data.slug !== existing.slug) {
      const slugExists = await googleSheetsService.getRowByField(SHEET_NAME, 'slug', data.slug);
      if (slugExists) {
        throw new AppError('Learning path with this slug already exists', HTTP_STATUS.CONFLICT);
      }
    }
    
    const updates = {
      ...data,
      ...(data.totalLessons !== undefined && { totalLessons: String(data.totalLessons) }),
      ...(data.estimatedHours !== undefined && { estimatedHours: String(data.estimatedHours) }),
      ...(data.order !== undefined && { order: String(data.order) }),
      ...(data.published !== undefined && { published: String(data.published) }),
      updatedAt: new Date().toISOString(),
    };
    
    await googleSheetsService.updateRow(SHEET_NAME, id, updates);
    
    res.json({
      success: true,
      message: 'Learning path updated successfully',
    });
  })
);

/**
 * DELETE /api/learning-paths/:id
 */
router.delete(
  '/:id',
  authenticateUser,
  requireAdmin,
  asyncHandler(async (req: Request, res: Response) => {
    const { id } = req.params;
    
    const existing = await googleSheetsService.getRowById(SHEET_NAME, id);
    if (!existing) {
      throw new AppError('Learning path not found', HTTP_STATUS.NOT_FOUND);
    }
    
    await googleSheetsService.deleteRow(SHEET_NAME, id);
    
    res.json({
      success: true,
      message: 'Learning path deleted successfully',
    });
  })
);

/**
 * POST /api/learning-paths/:id/publish
 */
router.post(
  '/:id/publish',
  authenticateUser,
  requireAdmin,
  asyncHandler(async (req: Request, res: Response) => {
    const { id } = req.params;
    
    const existing = await googleSheetsService.getRowById(SHEET_NAME, id);
    if (!existing) {
      throw new AppError('Learning path not found', HTTP_STATUS.NOT_FOUND);
    }
    
    const newPublished = existing.published !== 'true';
    const updates = {
      published: String(newPublished),
      updatedAt: new Date().toISOString(),
    };
    
    await googleSheetsService.updateRow(SHEET_NAME, id, updates);
    
    res.json({
      success: true,
      message: `Learning path ${newPublished ? 'published' : 'unpublished'} successfully`,
    });
  })
);

export default router;

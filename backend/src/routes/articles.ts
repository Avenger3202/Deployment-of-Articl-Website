import { Router, Request, Response } from 'express';
import { googleSheetsService } from '../services/googleSheets';
import { authenticateUser, requireAdmin, optionalAuth } from '../middleware/auth';
import { validateBody } from '../middleware/validation';
import { asyncHandler, AppError } from '../middleware/errorHandler';
import { publicRateLimiter } from '../middleware/rateLimit';
import { createArticleSchema, updateArticleSchema } from '../../../shared/validation/schemas';
import { Article } from '../../../shared/types';
import { HTTP_STATUS } from '../../../shared/constants';

const router = Router();
const SHEET_NAME = 'articles';

/**
 * GET /api/articles
 * Get all articles (public)
 */
router.get(
  '/',
  publicRateLimiter,
  optionalAuth,
  asyncHandler(async (req: Request, res: Response) => {
    const rows = await googleSheetsService.getRows(SHEET_NAME);
    
    // Parse JSON fields
    const articles: Article[] = rows.map(row => ({
      ...row,
      tags: row.tags ? JSON.parse(row.tags) : [],
      featured: row.featured === 'true',
    }));
    
    // Filter published only for non-admin users
    const filtered = req.user?.role === 'admin' 
      ? articles 
      : articles.filter(a => a.status === 'published');
    
    res.json({
      success: true,
      data: filtered,
    });
  })
);

/**
 * GET /api/articles/:slug
 * Get article by slug (public)
 */
router.get(
  '/:slug',
  publicRateLimiter,
  optionalAuth,
  asyncHandler(async (req: Request, res: Response) => {
    const { slug } = req.params;
    const article = await googleSheetsService.getRowByField(SHEET_NAME, 'slug', slug);
    
    if (!article) {
      throw new AppError('Article not found', HTTP_STATUS.NOT_FOUND);
    }
    
    // Parse JSON fields
    article.tags = article.tags ? JSON.parse(article.tags) : [];
    article.featured = article.featured === 'true';
    
    // Check if published (unless admin)
    if (article.status !== 'published' && req.user?.role !== 'admin') {
      throw new AppError('Article not found', HTTP_STATUS.NOT_FOUND);
    }
    
    res.json({
      success: true,
      data: article,
    });
  })
);

/**
 * POST /api/articles
 * Create new article (admin only)
 */
router.post(
  '/',
  authenticateUser,
  requireAdmin,
  validateBody(createArticleSchema),
  asyncHandler(async (req: Request, res: Response) => {
    const data = req.body;
    
    // Check if slug already exists
    const existing = await googleSheetsService.getRowByField(SHEET_NAME, 'slug', data.slug);
    if (existing) {
      throw new AppError('Article with this slug already exists', HTTP_STATUS.CONFLICT);
    }
    
    // Create article
    const article = {
      id: googleSheetsService.generateId(),
      ...data,
      tags: JSON.stringify(data.tags || []),
      featured: String(data.featured || false),
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };
    
    await googleSheetsService.appendRow(SHEET_NAME, article);
    
    res.status(HTTP_STATUS.CREATED).json({
      success: true,
      data: {
        ...article,
        tags: data.tags || [],
        featured: data.featured || false,
      },
      message: 'Article created successfully',
    });
  })
);

/**
 * PUT /api/articles/:id
 * Update article (admin only)
 */
router.put(
  '/:id',
  authenticateUser,
  requireAdmin,
  validateBody(updateArticleSchema),
  asyncHandler(async (req: Request, res: Response) => {
    const { id } = req.params;
    const data = req.body;
    
    // Check if article exists
    const existing = await googleSheetsService.getRowById(SHEET_NAME, id);
    if (!existing) {
      throw new AppError('Article not found', HTTP_STATUS.NOT_FOUND);
    }
    
    // If slug is being updated, check for conflicts
    if (data.slug && data.slug !== existing.slug) {
      const slugExists = await googleSheetsService.getRowByField(SHEET_NAME, 'slug', data.slug);
      if (slugExists) {
        throw new AppError('Article with this slug already exists', HTTP_STATUS.CONFLICT);
      }
    }
    
    // Update article
    const updates = {
      ...data,
      ...(data.tags && { tags: JSON.stringify(data.tags) }),
      ...(data.featured !== undefined && { featured: String(data.featured) }),
      updatedAt: new Date().toISOString(),
    };
    
    await googleSheetsService.updateRow(SHEET_NAME, id, updates);
    
    res.json({
      success: true,
      message: 'Article updated successfully',
    });
  })
);

/**
 * DELETE /api/articles/:id
 * Delete article (admin only)
 */
router.delete(
  '/:id',
  authenticateUser,
  requireAdmin,
  asyncHandler(async (req: Request, res: Response) => {
    const { id } = req.params;
    
    // Check if article exists
    const existing = await googleSheetsService.getRowById(SHEET_NAME, id);
    if (!existing) {
      throw new AppError('Article not found', HTTP_STATUS.NOT_FOUND);
    }
    
    await googleSheetsService.deleteRow(SHEET_NAME, id);
    
    res.json({
      success: true,
      message: 'Article deleted successfully',
    });
  })
);

/**
 * POST /api/articles/:id/publish
 * Toggle publish status (admin only)
 */
router.post(
  '/:id/publish',
  authenticateUser,
  requireAdmin,
  asyncHandler(async (req: Request, res: Response) => {
    const { id } = req.params;
    
    // Check if article exists
    const existing = await googleSheetsService.getRowById(SHEET_NAME, id);
    if (!existing) {
      throw new AppError('Article not found', HTTP_STATUS.NOT_FOUND);
    }
    
    // Toggle status
    const newStatus = existing.status === 'published' ? 'draft' : 'published';
    const updates = {
      status: newStatus,
      ...(newStatus === 'published' && { publishedAt: new Date().toISOString() }),
      updatedAt: new Date().toISOString(),
    };
    
    await googleSheetsService.updateRow(SHEET_NAME, id, updates);
    
    res.json({
      success: true,
      message: `Article ${newStatus === 'published' ? 'published' : 'unpublished'} successfully`,
    });
  })
);

export default router;

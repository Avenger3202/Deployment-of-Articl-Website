import { Router, Request, Response } from 'express';
import multer from 'multer';
import { authenticateUser, requireAdmin } from '../middleware/auth';
import { asyncHandler, AppError } from '../middleware/errorHandler';
import { HTTP_STATUS } from '../../../shared/constants';

const router = Router();
const upload = multer({ 
  storage: multer.memoryStorage(),
  limits: { fileSize: 10 * 1024 * 1024 } // 10MB
});

/**
 * POST /api/images/upload
 * Upload image (returns base64 data URL for now)
 */
router.post(
  '/upload',
  authenticateUser,
  requireAdmin,
  upload.single('image'),
  asyncHandler(async (req: Request, res: Response) => {
    if (!req.file) {
      throw new AppError('No file uploaded', HTTP_STATUS.BAD_REQUEST);
    }
    
    // Convert to base64 data URL
    const base64 = req.file.buffer.toString('base64');
    const dataUrl = `data:${req.file.mimetype};base64,${base64}`;
    
    res.json({
      success: true,
      data: {
        url: dataUrl,
        fileId: `img_${Date.now()}`,
      },
      message: 'Image uploaded successfully',
    });
  })
);

/**
 * DELETE /api/images/:fileId
 * Delete image (placeholder for now)
 */
router.delete(
  '/:fileId',
  authenticateUser,
  requireAdmin,
  asyncHandler(async (req: Request, res: Response) => {
    // Placeholder - implement actual deletion if using external storage
    res.json({
      success: true,
      message: 'Image deleted successfully',
    });
  })
);

export default router;

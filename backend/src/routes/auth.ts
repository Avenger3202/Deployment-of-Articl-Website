import { Router, Request, Response } from 'express';
import { authenticateUser } from '../middleware/auth';
import { asyncHandler } from '../middleware/errorHandler';
import { authRateLimiter } from '../middleware/rateLimit';

const router = Router();

/**
 * POST /api/auth/verify
 * Verify authentication token
 */
router.post(
  '/verify',
  authRateLimiter,
  authenticateUser,
  asyncHandler(async (req: Request, res: Response) => {
    res.json({
      success: true,
      data: {
        user: req.user,
      },
      message: 'Token is valid',
    });
  })
);

export default router;

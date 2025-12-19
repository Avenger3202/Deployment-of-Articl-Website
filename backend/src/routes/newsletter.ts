import { Router, Request, Response } from 'express';
import { googleSheetsService } from '../services/googleSheets';
import { validateBody } from '../middleware/validation';
import { asyncHandler, AppError } from '../middleware/errorHandler';
import { newsletterSubscribeSchema } from '../../../shared/validation/schemas';
import { HTTP_STATUS } from '../../../shared/constants';

const router = Router();
const SHEET_NAME = 'newsletter_subscribers';

/**
 * POST /api/newsletter/subscribe
 */
router.post(
  '/subscribe',
  validateBody(newsletterSubscribeSchema),
  asyncHandler(async (req: Request, res: Response) => {
    const { email } = req.body;
    
    // Check if already subscribed
    const existing = await googleSheetsService.getRowByField(SHEET_NAME, 'email', email);
    
    if (existing && existing.status === 'active') {
      return res.json({
        success: true,
        message: 'Already subscribed',
      });
    }
    
    if (existing) {
      // Reactivate subscription
      await googleSheetsService.updateRow(SHEET_NAME, existing.id, {
        status: 'active',
        subscribedAt: new Date().toISOString(),
        unsubscribedAt: '',
      });
    } else {
      // New subscription
      await googleSheetsService.appendRow(SHEET_NAME, {
        id: googleSheetsService.generateId(),
        email,
        subscribedAt: new Date().toISOString(),
        status: 'active',
        unsubscribedAt: '',
      });
    }
    
    res.json({
      success: true,
      message: 'Successfully subscribed to newsletter',
    });
  })
);

/**
 * POST /api/newsletter/unsubscribe
 */
router.post(
  '/unsubscribe',
  validateBody(newsletterSubscribeSchema),
  asyncHandler(async (req: Request, res: Response) => {
    const { email } = req.body;
    
    const existing = await googleSheetsService.getRowByField(SHEET_NAME, 'email', email);
    
    if (!existing) {
      throw new AppError('Email not found', HTTP_STATUS.NOT_FOUND);
    }
    
    await googleSheetsService.updateRow(SHEET_NAME, existing.id, {
      status: 'unsubscribed',
      unsubscribedAt: new Date().toISOString(),
    });
    
    res.json({
      success: true,
      message: 'Successfully unsubscribed from newsletter',
    });
  })
);

export default router;

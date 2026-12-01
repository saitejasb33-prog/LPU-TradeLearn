import express from 'express';
import type { Response } from 'express';
const { Router } = express;
import type { AuthenticatedRequest } from '../middleware/auth.ts';
import { 
  saveTradeReview, 
  getTradeReview,
  calculateTradeQualityAndProcessScore
} from '../models/tradeReviewModel.ts';

const router = Router();

/**
 * GET /api/trades/:id/review - Retrieve review and AI evaluation for closed trade (PRD Section 9 & 10)
 */
router.get('/trades/:id/review', async (req: AuthenticatedRequest, res: Response) => {
  const userId = req.user?.id || (req.headers['x-user-id'] as string);
  if (!userId) {
    res.status(401).json({ error: { code: 'UNAUTHORIZED', message: 'Authentication required' } });
    return;
  }

  try {
    const tradeId = String(req.params.id);
    const review = await getTradeReview(userId, tradeId);
    if (!review) {
      res.status(404).json({ error: { message: 'Trade review not found' } });
      return;
    }
    res.json({ review });
  } catch (err: any) {
    console.error('[TradeReviewRoutes] Error fetching review:', err);
    res.status(500).json({ error: { message: err?.message || 'Failed to fetch trade review' } });
  }
});

/**
 * POST /api/trades/:id/review - Save structured post-trade review & calculate process score (PRD Section 9, 10, 17)
 */
router.post('/trades/:id/review', async (req: AuthenticatedRequest, res: Response) => {
  const userId = req.user?.id || (req.headers['x-user-id'] as string);
  if (!userId) {
    res.status(401).json({ error: { code: 'UNAUTHORIZED', message: 'Authentication required' } });
    return;
  }

  const { tradeResultRupees, prePlan, postReview } = req.body;
  if (!postReview) {
    res.status(400).json({ error: { message: 'Post-trade review responses are required' } });
    return;
  }

  try {
    const tradeId = String(req.params.id);
    const saved = await saveTradeReview({
      userId,
      tradeId,
      tradeResultRupees: Number(tradeResultRupees) || 0,
      prePlan,
      postReview
    });

    res.json({
      success: true,
      review: saved,
      qualityScore: saved.qualityScore
    });
  } catch (err: any) {
    console.error('[TradeReviewRoutes] Error saving trade review:', err);
    res.status(500).json({ error: { message: err?.message || 'Failed to save trade review' } });
  }
});

export default router;

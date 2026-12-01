import express from 'express';
import type { Response } from 'express';
const { Router } = express;
import { getAdminMetrics } from '../models/subscriptionModel.ts';

const router = Router();

/**
 * GET /api/admin/subscriptions - Admin subscription and revenue dashboard (PRD V27 Section 22)
 */
router.get('/subscriptions', async (_req, res: Response) => {
  try {
    const metrics = await getAdminMetrics();
    res.json({
      success: true,
      metrics
    });
  } catch (err: any) {
    res.status(500).json({ error: { message: err?.message || 'Failed to calculate admin metrics' } });
  }
});

export default router;

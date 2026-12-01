import express from 'express';
import type { Response } from 'express';
const { Router } = express;
import type { AuthenticatedRequest } from '../middleware/auth.ts';
import { 
  getTodayUserDailyDrill, 
  submitUserDailyDrill 
} from '../models/dailyDrillModel.ts';

const router = Router();

/**
 * GET /api/daily-drill/today - Authoritative, level-specific daily drill (PRD V34 Section 1, 2, 10, 19, 20)
 */
router.get('/today', async (req: AuthenticatedRequest, res: Response) => {
  const userId = req.user?.id || (req.headers['x-user-id'] as string) || (req.query.userId as string);
  if (!userId) {
    res.status(401).json({ error: { code: 'UNAUTHORIZED', message: 'Authentication required' } });
    return;
  }

  try {
    const drillDoc = await getTodayUserDailyDrill(userId);
    const isBossChallenge = Boolean(drillDoc.scenario?.isBossChallenge || (drillDoc as any).isBossChallenge);
    res.json({
      success: true,
      date: drillDoc.date,
      level: drillDoc.level,
      drill: {
        id: drillDoc.drillId,
        date: drillDoc.date,
        level: drillDoc.level,
        title: drillDoc.title,
        description: drillDoc.description,
        skill: drillDoc.skill,
        difficulty: drillDoc.difficulty,
        isBossChallenge,
        category: drillDoc.category,
        scenario: drillDoc.scenario,
        completed: drillDoc.status === 'COMPLETED',
        userScore: drillDoc.score ?? undefined
      },
      status: drillDoc.status,
      completed: drillDoc.status === 'COMPLETED',
      score: drillDoc.score ?? null
    });
  } catch (err: any) {
    console.error('[DailyDrillRoutes] Error fetching today drill:', err);
    res.status(500).json({ error: { message: err?.message || 'Failed to fetch daily drill' } });
  }
});

/**
 * POST /api/daily-drill/submit - Evaluate and record daily drill completion (PRD V34 Section 13, 19)
 */
router.post('/submit', async (req: AuthenticatedRequest, res: Response) => {
  const userId = req.user?.id || (req.headers['x-user-id'] as string) || req.body?.userId;
  if (!userId) {
    res.status(401).json({ error: { code: 'UNAUTHORIZED', message: 'Authentication required' } });
    return;
  }

  const { drillId, selectedOptionId } = req.body;
  if (!selectedOptionId) {
    res.status(400).json({ error: { message: 'Selected option is required' } });
    return;
  }

  try {
    const result = await submitUserDailyDrill({
      userId,
      drillId,
      selectedOptionId
    });

    res.json({
      success: true,
      isCorrect: result.isCorrect,
      score: result.score,
      explanation: result.explanation,
      fullScenario: result.fullScenario
    });
  } catch (err: any) {
    console.error('[DailyDrillRoutes] Error submitting daily drill:', err);
    res.status(500).json({ error: { message: err?.message || 'Failed to submit daily drill' } });
  }
});

export default router;

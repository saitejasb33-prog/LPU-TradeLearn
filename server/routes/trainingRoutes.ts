import express from 'express';
import type { Response } from 'express';
const { Router } = express;
import type { AuthenticatedRequest } from '../middleware/auth.ts';
import { 
  getTrainingScenarios, 
  getTrainingScenarioById, 
  submitScenarioAttempt,
  getChartTrainingForUser
} from '../models/trainingScenarioModel.ts';
import {
  getTodayUserDailyDrill,
  submitUserDailyDrill
} from '../models/dailyDrillModel.ts';

const router = Router();

/**
 * GET /api/chart-training - Authoritative level-personalized Chart Training Hub (PRD V33 Section 1, 2, 6, 14)
 */
router.get('/chart-training', async (req: AuthenticatedRequest, res: Response) => {
  const userId = req.user?.id || (req.headers['x-user-id'] as string) || (req.query.userId as string);
  if (!userId) {
    res.status(401).json({ error: { code: 'UNAUTHORIZED', message: 'Authentication required' } });
    return;
  }

  const exploreLevel = req.query.exploreLevel as string | undefined;

  try {
    const hubData = await getChartTrainingForUser(userId, exploreLevel);
    res.json({
      success: true,
      ...hubData
    });
  } catch (err: any) {
    console.error('[TrainingRoutes] Error fetching chart training hub:', err);
    res.status(500).json({ error: { message: err?.message || 'Failed to fetch chart training' } });
  }
});

// Alias for /api/training/chart-training
router.get('/training/chart-training', async (req: AuthenticatedRequest, res: Response) => {
  const userId = req.user?.id || (req.headers['x-user-id'] as string) || (req.query.userId as string);
  if (!userId) {
    res.status(401).json({ error: { code: 'UNAUTHORIZED', message: 'Authentication required' } });
    return;
  }

  const exploreLevel = req.query.exploreLevel as string | undefined;

  try {
    const hubData = await getChartTrainingForUser(userId, exploreLevel);
    res.json({
      success: true,
      ...hubData
    });
  } catch (err: any) {
    console.error('[TrainingRoutes] Error fetching chart training hub:', err);
    res.status(500).json({ error: { message: err?.message || 'Failed to fetch chart training' } });
  }
});

/**
 * GET /api/training/scenarios - Scenario library with masked future candles (PRD Section 6, 18, 19)
 */
router.get('/training/scenarios', async (req: AuthenticatedRequest, res: Response) => {
  const category = req.query.category as string;
  const difficulty = req.query.difficulty as string;

  try {
    const scenarios = await getTrainingScenarios(category, difficulty);
    res.json({ scenarios });
  } catch (err: any) {
    console.error('[TrainingRoutes] Error fetching scenarios:', err);
    res.status(500).json({ error: { message: err?.message || 'Failed to fetch scenarios' } });
  }
});

/**
 * GET /api/training/scenarios/:id - Retrieve individual scenario setup (PRD Section 6)
 */
router.get('/training/scenarios/:id', async (req: AuthenticatedRequest, res: Response) => {
  try {
    const scenarioId = String(req.params.id);
    const scenario = await getTrainingScenarioById(scenarioId);
    if (!scenario) {
      res.status(404).json({ error: { message: 'Training scenario not found' } });
      return;
    }
    res.json({ scenario });
  } catch (err: any) {
    res.status(500).json({ error: { message: err?.message || 'Failed to fetch scenario' } });
  }
});

/**
 * POST /api/training/scenarios/:id/attempt - Submit decision & reveal future candles (PRD Section 7)
 */
router.post('/training/scenarios/:id/attempt', async (req: AuthenticatedRequest, res: Response) => {
  const userId = req.user?.id || (req.headers['x-user-id'] as string);
  if (!userId) {
    res.status(401).json({ error: { code: 'UNAUTHORIZED', message: 'Authentication required' } });
    return;
  }

  const { selectedOptionId, userAction, userEntryPrice, userStopPrice, userTargetPrice } = req.body;
  if (!selectedOptionId) {
    res.status(400).json({ error: { message: 'Decision option is required before revealing candles' } });
    return;
  }

  try {
    const scenarioId = String(req.params.id);
    const result = await submitScenarioAttempt({
      userId,
      scenarioId,
      selectedOptionId,
      userAction,
      userEntryPrice,
      userStopPrice,
      userTargetPrice
    });

    res.json({
      success: true,
      attempt: result.attempt,
      fullScenario: result.fullScenario, // Now contains revealed future candles for animation
      skillDeltaAwarded: result.skillDeltaAwarded
    });
  } catch (err: any) {
    console.error('[TrainingRoutes] Error evaluating scenario attempt:', err);
    res.status(500).json({ error: { message: err?.message || 'Failed to evaluate attempt' } });
  }
});

/**
 * GET /api/training/daily-drill - Today's single interactive scenario drill (PRD Section 30)
 */
router.get('/training/daily-drill', async (req: AuthenticatedRequest, res: Response) => {
  const userId = req.user?.id || (req.headers['x-user-id'] as string) || (req.query.userId as string);
  if (!userId) {
    res.status(401).json({ error: { code: 'UNAUTHORIZED', message: 'Authentication required' } });
    return;
  }

  try {
    const drillDoc = await getTodayUserDailyDrill(userId);
    res.json({ 
      drill: {
        id: `drill_${drillDoc.date}_${userId}`,
        userId,
        date: drillDoc.date,
        level: drillDoc.level,
        title: drillDoc.title,
        description: drillDoc.description,
        skill: drillDoc.skill,
        difficulty: drillDoc.difficulty,
        isBossChallenge: Boolean(drillDoc.scenario?.isBossChallenge || (drillDoc as any).isBossChallenge),
        category: drillDoc.category,
        scenario: drillDoc.scenario,
        completed: drillDoc.status === 'COMPLETED',
        userScore: drillDoc.score
      }
    });
  } catch (err: any) {
    res.status(500).json({ error: { message: err?.message || 'Failed to fetch daily drill' } });
  }
});

/**
 * POST /api/training/daily-drill/submit - Submit daily drill response (PRD Section 30)
 */
router.post('/training/daily-drill/submit', async (req: AuthenticatedRequest, res: Response) => {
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
    res.status(500).json({ error: { message: err?.message || 'Failed to submit daily drill' } });
  }
});

export default router;

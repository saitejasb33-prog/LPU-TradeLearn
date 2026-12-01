import express from 'express';
import type { Response } from 'express';
const { Router } = express;
import type { AuthenticatedRequest } from '../middleware/auth.ts';
import { 
  getTraderSkillProfile, 
  getTrainingPlan, 
  completeTrainingDrill,
  detectWeaknesses, 
  getProcessAchievements, 
  getWeeklyTraderReview,
  getSkillLeaderboard
} from '../models/skillModel.ts';

const router = Router();

/**
 * GET /api/trader-profile - Core trader skill profile, weaknesses, and weekly focus (PRD Section 3, 4, 14)
 */
router.get('/trader-profile', async (req: AuthenticatedRequest, res: Response) => {
  const userId = req.user?.id || (req.headers['x-user-id'] as string) || (req.query.userId as string);
  if (!userId) {
    res.status(401).json({ error: { code: 'UNAUTHORIZED', message: 'Authentication required' } });
    return;
  }

  try {
    const profile = await getTraderSkillProfile(userId);
    const weaknesses = await detectWeaknesses(userId);
    const trainingPlan = await getTrainingPlan(userId);

    res.json({
      profile,
      weaknesses,
      trainingPlan
    });
  } catch (err: any) {
    console.error('[SkillRoutes] Error fetching trader profile:', err);
    res.status(500).json({ error: { message: err?.message || 'Failed to fetch trader profile' } });
  }
});

/**
 * GET /api/trader-skills - 15-skill matrix & category breakdowns (PRD Section 3)
 */
router.get('/trader-skills', async (req: AuthenticatedRequest, res: Response) => {
  const userId = req.user?.id || (req.headers['x-user-id'] as string) || (req.query.userId as string);
  if (!userId) {
    res.status(401).json({ error: { code: 'UNAUTHORIZED', message: 'Authentication required' } });
    return;
  }

  try {
    const profile = await getTraderSkillProfile(userId);
    res.json({
      skills: profile.skills,
      categoryScores: profile.categoryScores,
      overallSkillScore: profile.overallSkillScore,
      strongestSkill: profile.strongestSkill,
      weakestSkill: profile.weakestSkill
    });
  } catch (err: any) {
    res.status(500).json({ error: { message: err?.message || 'Failed to fetch skills' } });
  }
});

/**
 * GET /api/skills - Authenticated user's personal skills (PRD V37 Section 13)
 */
router.get('/skills', async (req: AuthenticatedRequest, res: Response) => {
  const userId = req.user?.id || (req.headers['x-user-id'] as string) || (req.query.userId as string);
  if (!userId) {
    res.status(401).json({ error: { code: 'UNAUTHORIZED', message: 'Authentication required' } });
    return;
  }

  try {
    const profile = await getTraderSkillProfile(userId);
    res.json({
      userId,
      overallSkillScore: profile.overallSkillScore,
      categoryScores: profile.categoryScores,
      skills: profile.skills.map(s => ({
        userId,
        skill: s.id,
        name: s.name,
        category: s.category,
        score: s.score,
        level: s.level,
        levelLabel: s.levelLabel
      }))
    });
  } catch (err: any) {
    res.status(500).json({ error: { message: err?.message || 'Failed to fetch skills' } });
  }
});

/**
 * GET /api/dashboard - Dashboard skill & progress aggregate (PRD V37 Section 12)
 */
router.get('/dashboard', async (req: AuthenticatedRequest, res: Response) => {
  const userId = req.user?.id || (req.headers['x-user-id'] as string) || (req.query.userId as string);
  if (!userId) {
    res.status(401).json({ error: { code: 'UNAUTHORIZED', message: 'Authentication required' } });
    return;
  }

  try {
    const profile = await getTraderSkillProfile(userId);
    const weaknesses = await detectWeaknesses(userId);
    const trainingPlan = await getTrainingPlan(userId);

    res.json({
      userId,
      overallSkillScore: profile.overallSkillScore,
      categoryScores: profile.categoryScores,
      currentFocus: profile.currentFocus,
      skills: profile.skills,
      weaknesses,
      trainingPlan
    });
  } catch (err: any) {
    res.status(500).json({ error: { message: err?.message || 'Failed to load dashboard data' } });
  }
});

/**
 * GET /api/training-plan - User's weekly focus and practice drill checklist (PRD Section 12)
 */
router.get('/training-plan', async (req: AuthenticatedRequest, res: Response) => {
  const userId = req.user?.id || (req.headers['x-user-id'] as string) || (req.query.userId as string);
  if (!userId) {
    res.status(401).json({ error: { code: 'UNAUTHORIZED', message: 'Authentication required' } });
    return;
  }

  try {
    const plan = await getTrainingPlan(userId);
    res.json({ plan });
  } catch (err: any) {
    res.status(500).json({ error: { message: err?.message || 'Failed to fetch training plan' } });
  }
});

/**
 * POST /api/training-plan/drill/:drillId - Mark drill complete (PRD Section 12)
 */
router.post('/training-plan/drill/:drillId', async (req: AuthenticatedRequest, res: Response) => {
  const userId = req.user?.id || (req.headers['x-user-id'] as string) || (req.query.userId as string);
  if (!userId) {
    res.status(401).json({ error: { code: 'UNAUTHORIZED', message: 'Authentication required' } });
    return;
  }

  try {
    const drillId = String(req.params.drillId);
    const updatedPlan = await completeTrainingDrill(userId, drillId);
    res.json({ success: true, plan: updatedPlan });
  } catch (err: any) {
    res.status(500).json({ error: { message: err?.message || 'Failed to complete drill' } });
  }
});

/**
 * GET /api/weekly-review - Detailed weekly performance & process recap (PRD Section 27)
 */
router.get('/weekly-review', async (req: AuthenticatedRequest, res: Response) => {
  const userId = req.user?.id || (req.headers['x-user-id'] as string) || (req.query.userId as string);
  if (!userId) {
    res.status(401).json({ error: { code: 'UNAUTHORIZED', message: 'Authentication required' } });
    return;
  }

  try {
    const review = await getWeeklyTraderReview(userId);
    res.json({ review });
  } catch (err: any) {
    res.status(500).json({ error: { message: err?.message || 'Failed to fetch weekly review' } });
  }
});

/**
 * GET /api/achievements - Process-oriented trading badges (PRD Section 29)
 */
router.get('/achievements', async (req: AuthenticatedRequest, res: Response) => {
  const userId = req.user?.id || (req.headers['x-user-id'] as string) || (req.query.userId as string);
  if (!userId) {
    res.status(401).json({ error: { code: 'UNAUTHORIZED', message: 'Authentication required' } });
    return;
  }

  try {
    const achievements = await getProcessAchievements(userId);
    res.json({ achievements });
  } catch (err: any) {
    res.status(500).json({ error: { message: err?.message || 'Failed to fetch achievements' } });
  }
});

/**
 * GET /api/skill-leaderboard - Skill and process discipline leaderboard (PRD Section 28)
 */
router.get('/skill-leaderboard', async (_req, res: Response) => {
  try {
    const leaderboard = await getSkillLeaderboard();
    res.json({ leaderboard });
  } catch (err: any) {
    res.status(500).json({ error: { message: err?.message || 'Failed to fetch leaderboard' } });
  }
});

export default router;

import { getCollection } from '../db.ts';
import { findUserById } from './userModel.ts';
import type { 
  TrainingScenario, 
  ScenarioAttempt, 
  DailyDrill, 
  Candle 
} from '../../src/types/index.ts';
import { updateTraderSkill } from './skillModel.ts';

// Helper to build a candle sequence
function generateCandleRun(
  startPrice: number, 
  moves: number[], 
  startTime: number, 
  stepMinutes: number = 5
): Candle[] {
  let prevClose = startPrice;
  return moves.map((move, i) => {
    const time = new Date(startTime + i * stepMinutes * 60 * 1000).toISOString();
    const open = prevClose;
    const close = Math.round((open + move) * 100) / 100;
    const high = Math.round((Math.max(open, close) + Math.abs(move) * 0.4 + 1.2) * 100) / 100;
    const low = Math.round((Math.min(open, close) - Math.abs(move) * 0.4 - 1.2) * 100) / 100;
    prevClose = close;
    return { time, open, high, low, close, volume: Math.floor(10000 + Math.random() * 20000) };
  });
}

const baseTime = Date.now() - 3600 * 1000 * 4;

import { CHART_TRAINING_SCENARIOS } from '../../src/data/chartTrainingScenarios.ts';

export const SEEDED_SCENARIOS: TrainingScenario[] = CHART_TRAINING_SCENARIOS;

export async function initScenarioCollection() {
  try {
    const col = await getCollection('trainingScenarios');
    await col.createIndex({ id: 1 }, { unique: true });
    await col.createIndex({ level: 1, category: 1 });
    await col.createIndex({ level: 1, difficultyLevel: 1 });

    const progressCol = await getCollection('userTrainingProgress');
    await progressCol.createIndex({ userId: 1, scenarioId: 1 }, { unique: true });
    await progressCol.createIndex({ userId: 1, level: 1 });
    
    // Seed/upsert scenarios to ensure all 30 exist and have level fields
    for (const sc of SEEDED_SCENARIOS) {
      await col.updateOne(
        { id: sc.id },
        { $set: sc },
        { upsert: true }
      );
    }
  } catch (err) {
    console.error('[ScenarioModel] Error initializing scenarios collection:', err);
  }
}

export interface ChartTrainingHubResponse {
  scenarios: TrainingScenario[];
  userOfficialLevel: 'BEGINNER' | 'INTERMEDIATE' | 'ADVANCED';
  currentFilterLevel: 'BEGINNER' | 'INTERMEDIATE' | 'ADVANCED';
  isExploration: boolean;
  completedScenarioIds: string[];
  progressStats: {
    total: number;
    completed: number;
    level: 'BEGINNER' | 'INTERMEDIATE' | 'ADVANCED';
  };
}

export async function getChartTrainingForUser(
  userId: string, 
  exploreLevel?: string
): Promise<ChartTrainingHubResponse> {
  // Read authoritative user level from MongoDB
  const user = await findUserById(userId);
  let userOfficialLevel: 'BEGINNER' | 'INTERMEDIATE' | 'ADVANCED' = 'BEGINNER';
  if (user?.experienceLevel === 'INTERMEDIATE' || user?.experienceLevel === 'ADVANCED') {
    userOfficialLevel = user.experienceLevel;
  } else {
    // BEGINNER or I_DONT_KNOW_MY_LEVEL defaults to BEGINNER
    userOfficialLevel = 'BEGINNER';
  }

  const validLevels = ['BEGINNER', 'INTERMEDIATE', 'ADVANCED'];
  let currentFilterLevel = userOfficialLevel;
  let isExploration = false;

  if (exploreLevel && validLevels.includes(exploreLevel.toUpperCase())) {
    currentFilterLevel = exploreLevel.toUpperCase() as 'BEGINNER' | 'INTERMEDIATE' | 'ADVANCED';
    isExploration = currentFilterLevel !== userOfficialLevel;
  }

  // Load scenarios filtered STRICTLY by currentFilterLevel
  const col = await getCollection('trainingScenarios');
  let scenarios = await (await col.find({ level: currentFilterLevel })).toArray();
  if (scenarios.length === 0) {
    scenarios = SEEDED_SCENARIOS.filter(s => s.level === currentFilterLevel);
  }

  // Fetch user's completed exercises for this level
  const progressCol = await getCollection('userTrainingProgress');
  const userProgress = await (await progressCol.find({ userId, level: currentFilterLevel })).toArray();
  const completedScenarioIds = userProgress.map((p: any) => p.scenarioId);

  // Mask hiddenFutureCandles for security / predictable reveal
  const sanitizedScenarios = scenarios.map((sc: any) => ({
    ...sc,
    hiddenFutureCandles: []
  }));

  return {
    scenarios: sanitizedScenarios,
    userOfficialLevel,
    currentFilterLevel,
    isExploration,
    completedScenarioIds,
    progressStats: {
      total: sanitizedScenarios.length,
      completed: completedScenarioIds.length,
      level: currentFilterLevel
    }
  };
}

export async function getTrainingScenarios(category?: string, difficulty?: string): Promise<TrainingScenario[]> {
  const col = await getCollection('trainingScenarios');
  const query: any = {};
  if (category) query.category = category;
  if (difficulty) query.difficulty = difficulty;

  let scenarios = await (await col.find(query)).toArray();
  if (scenarios.length === 0) {
    // Fallback to memory seeded list
    scenarios = SEEDED_SCENARIOS.filter(s => {
      if (category && s.category !== category) return false;
      if (difficulty && s.difficulty !== difficulty) return false;
      return true;
    });
  }

  // Mask hiddenFutureCandles for library viewing (Predict -> Reveal protection)
  return scenarios.map((sc: any) => ({
    ...sc,
    hiddenFutureCandles: [] // Stripped for security until explicit attempt reveal
  }));
}

export async function getTrainingScenarioById(id: string): Promise<TrainingScenario | null> {
  const col = await getCollection('trainingScenarios');
  let sc = await col.findOne({ id });
  if (!sc) {
    sc = SEEDED_SCENARIOS.find(s => s.id === id) || null;
  }
  if (!sc) return null;

  // Mask future candles for initial prompt display
  return {
    ...sc,
    hiddenFutureCandles: []
  };
}

export async function submitScenarioAttempt(params: {
  userId: string;
  scenarioId: string;
  selectedOptionId: string;
  userAction?: 'BUY' | 'SELL' | 'WAIT';
  userEntryPrice?: number;
  userStopPrice?: number;
  userTargetPrice?: number;
}): Promise<{
  attempt: ScenarioAttempt;
  fullScenario: TrainingScenario;
  skillDeltaAwarded: number;
}> {
  const col = await getCollection('trainingScenarios');
  let sc = await col.findOne({ id: params.scenarioId });
  if (!sc) {
    sc = SEEDED_SCENARIOS.find(s => s.id === params.scenarioId);
  }

  if (!sc) {
    throw new Error('Training scenario not found');
  }

  const isCorrect = params.selectedOptionId === sc.correctOptionId;
  const processScore = isCorrect ? 90 : 35;
  const awardedSkillPoints = isCorrect ? 8 : 2;

  const attempt: ScenarioAttempt = {
    id: `att_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`,
    userId: params.userId,
    scenarioId: params.scenarioId,
    selectedOptionId: params.selectedOptionId,
    isCorrect,
    userAction: params.userAction,
    userEntryPrice: params.userEntryPrice,
    userStopPrice: params.userStopPrice,
    userTargetPrice: params.userTargetPrice,
    outcomeSummary: isCorrect 
      ? `Decision Validated: ${sc.teachingNote}`
      : `Suboptimal Decision: ${sc.teachingNote}`,
    processScore,
    awardedSkillPoints,
    createdAt: new Date().toISOString()
  };

  const attemptsCol = await getCollection('scenarioAttempts');
  await attemptsCol.insertOne(attempt);

  // Track user progress per scenario and level to preserve 100% of history
  const progressCol = await getCollection('userTrainingProgress');
  await progressCol.updateOne(
    { userId: params.userId, scenarioId: params.scenarioId },
    {
      $set: {
        userId: params.userId,
        scenarioId: params.scenarioId,
        level: sc.level,
        isCorrect,
        processScore,
        awardedSkillPoints,
        completedAt: new Date().toISOString()
      }
    },
    { upsert: true }
  );

  // Map scenario category to relevant skill and update
  let targetSkillId = 'market_structure';
  if (sc.category === 'TRENDING') targetSkillId = 'trend_identification';
  else if (sc.category === 'BREAKOUT') targetSkillId = 'breakout_identification';
  else if (sc.category === 'RANGING') targetSkillId = 'support_resistance';
  else if (sc.category === 'REVERSAL') targetSkillId = 'market_structure';
  else if (sc.category === 'MISTAKE_LAB') targetSkillId = 'risk_management';

  await updateTraderSkill(params.userId, targetSkillId, awardedSkillPoints, `Completed scenario "${sc.title}" with score ${processScore}/100.`);

  return {
    attempt,
    fullScenario: sc, // Includes actual hiddenFutureCandles for reveal animation
    skillDeltaAwarded: awardedSkillPoints
  };
}

export async function getDailyDrill(userId: string): Promise<DailyDrill> {
  const todayDate = new Date().toISOString().split('T')[0];
  const col = await getCollection('dailyDrills');
  let drill = await col.findOne({ date: todayDate, userId });

  // Authoritative user level from MongoDB
  const user = await findUserById(userId);
  let userLevel: 'BEGINNER' | 'INTERMEDIATE' | 'ADVANCED' = 'BEGINNER';
  if (user?.experienceLevel === 'INTERMEDIATE' || user?.experienceLevel === 'ADVANCED') {
    userLevel = user.experienceLevel;
  }

  // Filter scenario pool strictly matching user level
  const levelScenarios = SEEDED_SCENARIOS.filter(s => s.level === userLevel);
  const pool = levelScenarios.length > 0 ? levelScenarios : SEEDED_SCENARIOS;

  // Rotate through pool based on day of month
  const dayNum = new Date().getDate();
  const selectedIndex = dayNum % pool.length;
  const scenario = pool[selectedIndex];

  if (!drill) {
    drill = {
      id: `drill_${todayDate}_${userId}`,
      userId,
      date: todayDate,
      title: `Daily Drill: ${scenario.title}`,
      category: scenario.category,
      scenario: {
        ...scenario,
        hiddenFutureCandles: [] // Masked until answer
      },
      completed: false
    };
    await col.insertOne(drill);
  }

  return drill;
}

export async function submitDailyDrill(params: {
  userId: string;
  drillId: string;
  selectedOptionId: string;
}): Promise<{
  isCorrect: boolean;
  score: number;
  explanation: string;
  fullScenario: TrainingScenario;
}> {
  const col = await getCollection('dailyDrills');
  const todayDate = new Date().toISOString().split('T')[0];
  let drill = await col.findOne({ userId: params.userId, date: todayDate });

  const user = await findUserById(params.userId);
  let userLevel: 'BEGINNER' | 'INTERMEDIATE' | 'ADVANCED' = 'BEGINNER';
  if (user?.experienceLevel === 'INTERMEDIATE' || user?.experienceLevel === 'ADVANCED') {
    userLevel = user.experienceLevel;
  }
  const levelScenarios = SEEDED_SCENARIOS.filter(s => s.level === userLevel);
  const pool = levelScenarios.length > 0 ? levelScenarios : SEEDED_SCENARIOS;

  const dayNum = new Date().getDate();
  const selectedIndex = dayNum % pool.length;
  const scenario = pool[selectedIndex];

  const isCorrect = params.selectedOptionId === scenario.correctOptionId;
  const score = isCorrect ? 95 : 40;

  if (drill) {
    await col.updateOne(
      { _id: drill._id },
      { $set: { completed: true, userScore: score, selectedOptionId: params.selectedOptionId, completedAt: new Date().toISOString() } }
    );
  }

  // Also record in userTrainingProgress
  const progressCol = await getCollection('userTrainingProgress');
  await progressCol.updateOne(
    { userId: params.userId, scenarioId: scenario.id },
    {
      $set: {
        userId: params.userId,
        scenarioId: scenario.id,
        level: scenario.level,
        isCorrect,
        processScore: score,
        awardedSkillPoints: isCorrect ? 10 : 3,
        completedAt: new Date().toISOString()
      }
    },
    { upsert: true }
  );

  await updateTraderSkill(params.userId, 'market_structure', isCorrect ? 10 : 3, `Daily Drill completed: ${score}/100.`);

  return {
    isCorrect,
    score,
    explanation: scenario.teachingNote,
    fullScenario: scenario
  };
}

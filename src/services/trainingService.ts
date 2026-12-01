import { 
  TrainingScenario, 
  ScenarioAttempt, 
  DailyDrill 
} from '../types/index.ts';
import {
  CHART_TRAINING_SCENARIOS,
  getScenariosByLevel,
  getChartTrainingScenarioById
} from '../data/chartTrainingScenarios.ts';
import {
  saveChartTrainingAttemptToSupabase,
  fetchChartTrainingProgressFromSupabase
} from './supabaseDbService.ts';

const API_BASE = '/api';

function getAuthHeaders(userId: string): HeadersInit {
  return {
    'Content-Type': 'application/json',
    'x-user-id': userId,
    'Authorization': `Bearer ${userId}`
  };
}

/**
 * Strict MCQ validation layer enforcing institutional educational standards.
 * Rejects questions with missing options, duplicate labels, missing correct answer,
 * or fewer than 4 plausible choices.
 */
export function validateQuestion(scenario: any): boolean {
  if (!scenario || typeof scenario !== 'object') return false;
  if (!scenario.id || !scenario.questionPrompt) return false;
  if (!Array.isArray(scenario.options) || scenario.options.length < 4) return false;

  const optionIds = new Set<string>();
  const optionLabels = new Set<string>();
  let hasCorrectMatch = false;

  for (const opt of scenario.options) {
    if (!opt || typeof opt !== 'object') return false;
    if (!opt.id || typeof opt.id !== 'string' || !opt.id.trim()) return false;
    if (!opt.label || typeof opt.label !== 'string' || !opt.label.trim()) return false;

    // Reject duplicate IDs or duplicate labels
    if (optionIds.has(opt.id) || optionLabels.has(opt.label.toLowerCase().trim())) {
      return false;
    }
    optionIds.add(opt.id);
    optionLabels.add(opt.label.toLowerCase().trim());

    if (opt.id === scenario.correctOptionId) {
      hasCorrectMatch = true;
    }
  }

  return hasCorrectMatch;
}

export async function fetchTrainingScenarios(category?: string, difficulty?: string): Promise<TrainingScenario[]> {
  try {
    const params = new URLSearchParams();
    if (category) params.set('category', category);
    if (difficulty) params.set('difficulty', difficulty);

    const url = `${API_BASE}/training/scenarios${params.toString() ? `?${params.toString()}` : ''}`;
    const res = await fetch(url);
    if (res.ok) {
      const data = await res.json();
      if (data.scenarios && data.scenarios.length > 0) {
        const validatedServer = data.scenarios.filter(validateQuestion);
        if (validatedServer.length > 0) {
          return validatedServer;
        }
      }
    }
  } catch {
    // fallback to local genuine dataset
  }

  return CHART_TRAINING_SCENARIOS.filter(validateQuestion).filter(s => {
    if (category && category !== 'ALL' && s.category !== category) return false;
    if (difficulty && difficulty !== 'ALL' && s.difficulty !== difficulty) return false;
    return true;
  }).map(sc => ({
    ...sc,
    hiddenFutureCandles: []
  }));
}

export async function fetchTrainingScenarioById(id: string): Promise<TrainingScenario> {
  const sc = getChartTrainingScenarioById(id);
  if (!sc) {
    throw new Error('Exercise data unavailable');
  }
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
  const sc = getChartTrainingScenarioById(params.scenarioId);
  if (!sc) {
    throw new Error('Exercise data unavailable');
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
    userAction: params.userAction || sc.idealAction,
    userEntryPrice: params.userEntryPrice || sc.idealEntryPrice,
    userStopPrice: params.userStopPrice || sc.idealStopPrice,
    userTargetPrice: params.userTargetPrice || sc.idealTargetPrice,
    outcomeSummary: isCorrect 
      ? `Decision Validated: ${sc.teachingNote}`
      : `Suboptimal Decision: ${sc.teachingNote}`,
    processScore,
    awardedSkillPoints,
    createdAt: new Date().toISOString()
  };

  // 1. Authoritative Save to Supabase (auth.uid() = user_id)
  const saveResult = await saveChartTrainingAttemptToSupabase({
    userId: params.userId,
    exerciseId: params.scenarioId,
    score: processScore,
    userPrediction: {
      selectedOptionId: params.selectedOptionId,
      userAction: params.userAction || sc.idealAction,
      isCorrect,
      outcomeSummary: attempt.outcomeSummary
    }
  });

  if (!saveResult.success && saveResult.error && !saveResult.error.includes('duplicate')) {
    console.error('[TrainingService] Failed to save attempt to Supabase:', saveResult.error);
    throw new Error('Your result could not be saved. Please try again.');
  }

  // 2. Background sync to backend API if available
  fetch(`${API_BASE}/training/scenarios/${params.scenarioId}/attempt`, {
    method: 'POST',
    headers: getAuthHeaders(params.userId),
    body: JSON.stringify(params)
  }).catch(() => {});

  return {
    attempt,
    fullScenario: sc,
    skillDeltaAwarded: awardedSkillPoints
  };
}

export async function fetchDailyDrill(userId: string, userLevel?: string): Promise<DailyDrill> {
  try {
    const res = await fetch(`${API_BASE}/daily-drill/today`, {
      headers: getAuthHeaders(userId)
    });
    if (res.ok) {
      const data = await res.json();
      if (data.drill && data.drill.scenario && validateQuestion(data.drill.scenario)) {
        return {
          id: data.drill?.id || `drill_${data.date}_${userId}`,
          date: data.date,
          level: data.level,
          title: data.drill?.title || 'Daily Drill',
          description: data.drill?.description,
          skill: data.drill?.skill,
          difficulty: data.drill?.difficulty,
          category: data.drill?.category || 'TRENDING',
          scenario: data.drill?.scenario,
          completed: data.completed || false,
          userScore: data.score
        };
      }
    }
  } catch {
    // API unavailable, proceed to genuine fallback
  }

  // Authoritative Fallback: Deterministic selection from genuine scenario catalog
  const todayDate = new Date().toISOString().split('T')[0];
  let hash = 0;
  for (let i = 0; i < todayDate.length; i++) {
    hash = (hash << 5) - hash + todayDate.charCodeAt(i);
    hash |= 0;
  }
  const positiveHash = Math.abs(hash);

  const rawLevel = (userLevel || 'BEGINNER').toUpperCase();
  const effectiveLevel: 'BEGINNER' | 'INTERMEDIATE' | 'ADVANCED' = 
    rawLevel === 'INTERMEDIATE' ? 'INTERMEDIATE' : rawLevel === 'ADVANCED' ? 'ADVANCED' : 'BEGINNER';
  const pool = getScenariosByLevel(effectiveLevel).filter(validateQuestion);
  const selectedScenario = pool.length > 0 ? pool[positiveHash % pool.length] : CHART_TRAINING_SCENARIOS.filter(validateQuestion)[0];

  // Check Supabase progress so completed status persists across refreshes
  const progress = await fetchChartTrainingProgressFromSupabase(userId);
  const drillId = `drill_${todayDate}_${selectedScenario.id}`;
  const isCompleted = progress.completedScenarioIds.includes(selectedScenario.id) || 
                      progress.completedScenarioIds.includes(drillId);

  return {
    id: drillId,
    date: todayDate,
    level: effectiveLevel,
    title: `Daily Drill: ${selectedScenario.title}`,
    description: selectedScenario.description,
    skill: selectedScenario.skill,
    difficulty: selectedScenario.difficultyLevel || 2,
    category: selectedScenario.category || 'TRENDING',
    scenario: selectedScenario,
    completed: isCompleted,
    userScore: isCompleted ? 90 : undefined
  };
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
  try {
    const res = await fetch(`${API_BASE}/daily-drill/submit`, {
      method: 'POST',
      headers: getAuthHeaders(params.userId),
      body: JSON.stringify(params)
    });

    if (res.ok) {
      return await res.json();
    }
  } catch {
    // Fallback to authoritative evaluation
  }

  const scenarioId = params.drillId.replace(/^drill_\d{4}-\d{2}-\d{2}_/, '');
  const scenario = getChartTrainingScenarioById(scenarioId) || CHART_TRAINING_SCENARIOS[0];

  const isCorrect = params.selectedOptionId === scenario.correctOptionId;
  const score = isCorrect ? 95 : 40;
  const explanation = scenario.teachingNote;

  // Authoritatively save to Supabase
  await saveChartTrainingAttemptToSupabase({
    userId: params.userId,
    exerciseId: params.drillId,
    score,
    userPrediction: {
      selectedOptionId: params.selectedOptionId,
      isCorrect,
      outcomeSummary: explanation
    }
  }).catch(() => {});

  return {
    isCorrect,
    score,
    explanation,
    fullScenario: scenario
  };
}

export interface ChartTrainingHubData {
  success: boolean;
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

export async function fetchChartTrainingHub(
  userId: string, 
  exploreLevel?: string,
  userLevel?: string
): Promise<ChartTrainingHubData> {
  const validLevels = ['BEGINNER', 'INTERMEDIATE', 'ADVANCED'];
  let official = (userLevel || 'BEGINNER').toUpperCase();
  if (!validLevels.includes(official)) {
    official = 'BEGINNER';
  }
  const userOfficialLevel = official as 'BEGINNER' | 'INTERMEDIATE' | 'ADVANCED';

  let currentFilterLevel = userOfficialLevel;
  let isExploration = false;

  if (exploreLevel && validLevels.includes(exploreLevel.toUpperCase())) {
    currentFilterLevel = exploreLevel.toUpperCase() as 'BEGINNER' | 'INTERMEDIATE' | 'ADVANCED';
    isExploration = currentFilterLevel !== userOfficialLevel;
  }

  // Load completed exercises from Supabase
  let completedScenarioIds: string[] = [];
  try {
    const progress = await fetchChartTrainingProgressFromSupabase(userId);
    completedScenarioIds = progress.completedScenarioIds;
  } catch (err) {
    console.warn('[TrainingService] Failed to load Supabase progress:', err);
  }

  // Authoritative genuine scenarios for requested level
  const levelScenarios = getScenariosByLevel(currentFilterLevel);

  // Mask hidden future candles until explicit thesis commitment
  const sanitizedScenarios = levelScenarios.map(sc => ({
    ...sc,
    hiddenFutureCandles: []
  }));

  const levelCompletedCount = sanitizedScenarios.filter(s => completedScenarioIds.includes(s.id)).length;

  return {
    success: true,
    scenarios: sanitizedScenarios,
    userOfficialLevel,
    currentFilterLevel,
    isExploration,
    completedScenarioIds,
    progressStats: {
      total: sanitizedScenarios.length,
      completed: levelCompletedCount,
      level: currentFilterLevel
    }
  };
}

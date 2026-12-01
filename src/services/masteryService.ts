// src/services/masteryService.ts
// Unified Mastery Engine for LPU TradeLearn 3-Pillar Educational Architecture
// Implements 5 stages: START -> DEVELOPING -> PRACTICING -> PROFICIENT -> MASTERED
// Rule: PROFICIENT is the progression gate. MASTERED represents deeper skill-tree status and NEVER blocks progression.

import { MasteryStatus, UserLessonMasteryRecord, ActiveLearningState } from '../types/curriculum';
import { getLessonById, getAllCurriculumLessons, LEGACY_MODULE_TO_LESSON_MAP } from '../data/curriculum/curriculumRepository';
import { upsertSupabaseLessonProgress, fetchSupabaseLessonProgress } from './supabaseDbService';

const MASTERY_STORAGE_KEY_PREFIX = 'trademaster_mastery_';
const ACTIVE_LEARNING_STORAGE_KEY_PREFIX = 'trademaster_active_learning_';

function getStorageKey(userId: string): string {
  return `${MASTERY_STORAGE_KEY_PREFIX}${userId || 'guest'}`;
}

export function getActiveLearningStorageKey(userId: string): string {
  return `${ACTIVE_LEARNING_STORAGE_KEY_PREFIX}${userId || 'guest'}`;
}

export function loadLocalMasteryRecords(userId: string): Record<string, UserLessonMasteryRecord> {
  if (!userId) return {};
  try {
    const raw = localStorage.getItem(getStorageKey(userId));
    return raw ? JSON.parse(raw) : {};
  } catch (err) {
    console.warn('[MasteryService] Failed to load local mastery records:', err);
    return {};
  }
}

export function saveLocalMasteryRecords(userId: string, records: Record<string, UserLessonMasteryRecord>): void {
  if (!userId) return;
  try {
    localStorage.setItem(getStorageKey(userId), JSON.stringify(records));
  } catch (err) {
    console.warn('[MasteryService] Failed to save local mastery records:', err);
  }
}

/**
 * Loads the active learning session state (current pillar, lesson, step, and answers).
 */
export function loadActiveLearningState(userId: string): ActiveLearningState | null {
  try {
    const raw = localStorage.getItem(getActiveLearningStorageKey(userId));
    if (!raw) return null;
    return JSON.parse(raw);
  } catch (err) {
    console.warn('[MasteryService] Failed to load active learning state:', err);
    return null;
  }
}

/**
 * Saves and updates the active learning session state.
 */
export function saveActiveLearningState(
  userId: string,
  partialState: Partial<ActiveLearningState>
): ActiveLearningState {
  try {
    const existing = loadActiveLearningState(userId) || {
      activeTab: 'CURRICULUM_PILLARS',
      selectedPillarId: 'pillar-1',
      selectedCurriculumLessonId: 'p1-m1-l01',
      selectedLevelId: 1,
      selectedModuleId: 'm1-1',
      sectionStep: 1,
      tradingBasicsStage: 1,
      stepByLesson: {},
      mcqAnswersByLesson: {},
      checklistByLesson: {}
    };

    const updated: ActiveLearningState = {
      ...existing,
      ...partialState,
      selectedPillarId: partialState.selectedPillarId || existing.selectedPillarId || 'pillar-1',
      selectedCurriculumLessonId: partialState.selectedCurriculumLessonId || existing.selectedCurriculumLessonId || 'p1-m1-l01',
      stepByLesson: {
        ...(existing.stepByLesson || {}),
        ...(partialState.stepByLesson || {})
      },
      mcqAnswersByLesson: {
        ...(existing.mcqAnswersByLesson || {}),
        ...(partialState.mcqAnswersByLesson || {})
      },
      checklistByLesson: {
        ...(existing.checklistByLesson || {}),
        ...(partialState.checklistByLesson || {})
      },
      lastUpdated: new Date().toISOString()
    };

    localStorage.setItem(getActiveLearningStorageKey(userId), JSON.stringify(updated));
    return updated;
  } catch (err) {
    console.warn('[MasteryService] Failed to save active learning state:', err);
    return partialState as ActiveLearningState;
  }
}

/**
 * Determines the initial active learning state:
 * 1. Restores previously saved active learning state if present.
 * 2. If no saved state, resumes at the first uncompleted lesson based on authoritative progress.
 * 3. Fallback to Lesson 1 (p1-m1-l01) for genuinely new learners.
 */
export function getInitialActiveLearningState(
  userId: string,
  completedLessonIds: string[] = []
): ActiveLearningState {
  const saved = loadActiveLearningState(userId);
  if (saved && saved.selectedCurriculumLessonId) {
    return saved;
  }

  const allLessons = getAllCurriculumLessons();
  const firstUncompleted = allLessons.find(l => !completedLessonIds.includes(l.lessonId));
  const targetLesson = firstUncompleted || allLessons[0];

  const defaultState: ActiveLearningState = {
    activeTab: 'CURRICULUM_PILLARS',
    selectedPillarId: targetLesson.pillarId,
    selectedCurriculumLessonId: targetLesson.lessonId,
    selectedLevelId: 1,
    selectedModuleId: 'm1-1',
    sectionStep: 1,
    tradingBasicsStage: 1,
    stepByLesson: {},
    mcqAnswersByLesson: {},
    checklistByLesson: {},
    lastUpdated: new Date().toISOString()
  };

  saveActiveLearningState(userId, defaultState);
  return defaultState;
}

export interface EvaluateMasteryParams {
  userId: string;
  lessonId: string;
  mcqScorePercent: number;
  chartScorePercent?: number;
  processChecklistPassed?: boolean;
}

/**
 * Evaluates mastery for a specific lesson and persists result to Supabase + Local Cache.
 * Criteria:
 * - PROFICIENT (Progression Gate): mcqScore >= 80% (or requiredMcqScorePercent)
 * - MASTERED (Skill-Tree depth): mcqScore == 100% AND chartScore >= 80% (if chart scenario exists) AND process checklist passed
 */
export async function evaluateAndSaveLessonMastery(params: EvaluateMasteryParams): Promise<UserLessonMasteryRecord> {
  const { userId, lessonId, mcqScorePercent, chartScorePercent, processChecklistPassed } = params;
  const lesson = getLessonById(lessonId);
  const requiredMcq = lesson?.masteryEvidence?.requiredMcqScorePercent || 80;

  const isProficient = mcqScorePercent >= requiredMcq;
  
  let isMastered = false;
  if (isProficient && mcqScorePercent === 100) {
    const hasChart = Boolean(lesson?.chartTrainingConfig);
    const chartPassed = hasChart ? (chartScorePercent !== undefined && chartScorePercent >= 80) : true;
    const processPassed = processChecklistPassed !== undefined ? processChecklistPassed : true;
    isMastered = chartPassed && processPassed;
  }

  let status: MasteryStatus = 'START';
  if (isMastered) {
    status = 'MASTERED';
  } else if (isProficient) {
    status = 'PROFICIENT';
  } else if (mcqScorePercent >= 50) {
    status = 'PRACTICING';
  } else if (mcqScorePercent > 0) {
    status = 'DEVELOPING';
  }

  const record: UserLessonMasteryRecord = {
    userId,
    lessonId,
    status,
    isProficient,
    isMastered,
    mcqScore: mcqScorePercent,
    chartScore: chartScorePercent,
    processScore: processChecklistPassed ? 100 : undefined,
    completedAt: isProficient ? new Date().toISOString() : undefined,
    lastAttemptAt: new Date().toISOString()
  };

  // 1. Save to local storage cache
  const existing = loadLocalMasteryRecords(userId);
  existing[lessonId] = record;
  saveLocalMasteryRecords(userId, existing);

  // 2. Authoritative persistence in Supabase PostgreSQL
  try {
    await upsertSupabaseLessonProgress(userId, lessonId, isProficient, mcqScorePercent);
    // Also save legacy alias if one exists to maintain backward compatibility
    for (const [legacyId, canonicalId] of Object.entries(LEGACY_MODULE_TO_LESSON_MAP)) {
      if (canonicalId === lessonId) {
        await upsertSupabaseLessonProgress(userId, legacyId, isProficient, mcqScorePercent);
      }
    }
  } catch (err) {
    console.warn('[MasteryService] Supabase sync notice:', err);
  }

  return record;
}

/**
 * Determines whether a given lesson is unlocked for a user.
 * Rules:
 * 1. The very first lesson of Pillar 1 (p1-m1-l01) is ALWAYS unlocked.
 * 2. Any subsequent lesson is UNLOCKED if the immediate predecessor is PROFICIENT or COMPLETED.
 * 3. MASTERED is NOT required to unlock the next lesson (Mastered NEVER blocks progression).
 */
export function isLessonUnlockedForUser(
  lessonId: string,
  userRecords: Record<string, UserLessonMasteryRecord>,
  allLessonsOrdered: string[]
): boolean {
  if (!lessonId) return false;
  const index = allLessonsOrdered.indexOf(lessonId);
  if (index <= 0) return true; // First lesson is always unlocked

  const prevLessonId = allLessonsOrdered[index - 1];
  const prevRecord = userRecords[prevLessonId];

  // If previous lesson is proficient or mastered, unlock this lesson
  if (prevRecord && (prevRecord.isProficient || prevRecord.status === 'PROFICIENT' || prevRecord.status === 'MASTERED')) {
    return true;
  }

  return false;
}

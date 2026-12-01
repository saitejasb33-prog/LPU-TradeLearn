import { 
  RoadmapLevel, 
  RoadmapModule, 
  UserLessonProgress, 
  CompleteLessonResponse, 
  LessonStatus 
} from '../types';
import { INITIAL_ROADMAP } from '../data/roadmapData';
import { apiCompleteOnboarding } from './authService';
import { getAllCurriculumLessons, LEGACY_MODULE_TO_LESSON_MAP } from '../data/curriculum/curriculumRepository';

/**
 * Storage key prefix for user-isolated database records:
 * trademaster_user_progress_<userId>
 */
function getUserStorageKey(userId: string): string {
  return `trademaster_user_progress_${userId}`;
}

/**
 * Deep-clone helper for initial roadmap template to avoid mutating static constants
 */
function cloneInitialRoadmap(): RoadmapLevel[] {
  return JSON.parse(JSON.stringify(INITIAL_ROADMAP));
}

/**
 * Ordered flat list of all curriculum lesson/module IDs
 */
export function getAllCurriculumLessonIds(): { lessonId: string; levelId: number; title: string }[] {
  const result: { lessonId: string; levelId: number; title: string }[] = [];
  INITIAL_ROADMAP.forEach(lvl => {
    lvl.modules.forEach(m => {
      result.push({ lessonId: m.id, levelId: lvl.id, title: m.title });
    });
  });
  return result;
}

/**
 * Internal Database Helper: Reads progress table for a given user
 */
export function loadUserLessonProgressFromDb(userId: string): Record<string, UserLessonProgress> {
  if (!userId) return {};
  try {
    const raw = localStorage.getItem(getUserStorageKey(userId));
    if (!raw) return {};
    return JSON.parse(raw);
  } catch (err) {
    console.error(`[LearningDb] Error reading progress table for user ${userId}:`, err);
    return {};
  }
}

/**
 * Internal Database Helper: Writes progress table for a given user
 */
export function saveUserLessonProgressToDb(userId: string, records: Record<string, UserLessonProgress>): void {
  if (!userId) return;
  try {
    localStorage.setItem(getUserStorageKey(userId), JSON.stringify(records));
  } catch (err) {
    console.error(`[LearningDb] Error saving progress table for user ${userId}:`, err);
  }
}

/**
 * PRD V23.0 Section 26: Authoritative state reconciliation
 * Reconciles template roadmap with the user's persisted database records.
 * Rules:
 * 1. COMPLETED always has priority (if completed in DB -> COMPLETED).
 * 2. Next uncompleted lesson after the last completed lesson is UNLOCKED (IN_PROGRESS).
 * 3. All subsequent lessons are LOCKED.
 * 4. A level is unlocked if Level 1 or if preceding level is completed or currently active.
 */
export function reconcileRoadmapWithProgress(
  userId: string, 
  userProgressRecords: Record<string, UserLessonProgress>
): { roadmap: RoadmapLevel[]; completedCount: number; totalCount: number; overallProgressPercent: number } {
  const roadmap: RoadmapLevel[] = cloneInitialRoadmap();
  const allLessons = getAllCurriculumLessonIds();
  const totalCount = allLessons.length;

  let completedCount = 0;
  let foundFirstUncompleted = false;

  // 1. Mark status for each lesson strictly following priority rules
  allLessons.forEach((item, index) => {
    const canonicalId = LEGACY_MODULE_TO_LESSON_MAP[item.lessonId] || item.lessonId;
    const record = userProgressRecords[item.lessonId] || userProgressRecords[canonicalId];
    const isCompleted = record && (record.status === 'COMPLETED' || (record.progressPercent && record.progressPercent >= 80));

    if (isCompleted) {
      completedCount++;
    }

    // Locate module inside roadmap
    for (const lvl of roadmap) {
      const targetMod = lvl.modules.find(m => m.id === item.lessonId);
      if (targetMod) {
        if (isCompleted) {
          targetMod.status = 'COMPLETED';
          targetMod.completedLessonsCount = targetMod.lessonsCount;
        } else if (!foundFirstUncompleted) {
          // First uncompleted lesson is immediately UNLOCKED / IN_PROGRESS
          targetMod.status = 'IN_PROGRESS';
          targetMod.completedLessonsCount = 0;
          foundFirstUncompleted = true;
        } else {
          targetMod.status = 'LOCKED';
          targetMod.completedLessonsCount = 0;
        }
        break;
      }
    }
  });

  // 2. Re-compute progress metrics and unlock state for each level
  let previousLevelCompleted = true; // Level 1 is always unlocked

  roadmap.forEach((lvl, lvlIdx) => {
    let lvlCompletedLessons = 0;
    let lvlTotalLessons = 0;
    let completedModulesInLvl = 0;

    lvl.modules.forEach(m => {
      lvlTotalLessons += m.lessonsCount;
      if (m.status === 'COMPLETED') {
        lvlCompletedLessons += m.lessonsCount;
        completedModulesInLvl++;
      }
    });

    const isLvlAllCompleted = lvl.modules.length > 0 && completedModulesInLvl === lvl.modules.length;
    const hasActiveModule = lvl.modules.some(m => m.status === 'IN_PROGRESS' || m.status === 'COMPLETED');

    // Level unlocked if it's Level 1, or previous level was completed, or has active module
    lvl.isUnlocked = lvlIdx === 0 || previousLevelCompleted || hasActiveModule;
    lvl.progress = lvlTotalLessons > 0 ? Math.round((lvlCompletedLessons / lvlTotalLessons) * 100) : 0;
    lvl.completedModulesCount = completedModulesInLvl;

    previousLevelCompleted = isLvlAllCompleted;
  });

  const overallProgressPercent = totalCount > 0 ? Math.round((completedCount / totalCount) * 100) : 0;

  return {
    roadmap,
    completedCount,
    totalCount,
    overallProgressPercent
  };
}

/**
 * PRD V23.0 Section 7 & 8: Authoritative Complete Lesson API
 * POST /api/learning/lessons/{lessonId}/complete
 */
export async function completeLessonApi(userId: string, lessonId: string): Promise<CompleteLessonResponse> {
  // Simulate network roundtrip latency (120ms) for authentic client-server behavior
  await new Promise(resolve => setTimeout(resolve, 120));

  if (!userId) {
    throw new Error('Unauthorized: Valid user session required to save lesson progress.');
  }

  const allRoadmapLessons = getAllCurriculumLessonIds();
  const allThreePillarLessons = getAllCurriculumLessons();

  const isRoadmapMatch = allRoadmapLessons.find(l => l.lessonId === lessonId);
  const isPillarMatch = allThreePillarLessons.find(l => l.lessonId === lessonId);

  if (!isRoadmapMatch && !isPillarMatch) {
    throw new Error(`LessonNotFound: Lesson ${lessonId} does not exist in curriculum.`);
  }

  // 1. Load existing user progress records
  const userProgress = loadUserLessonProgressFromDb(userId);

  // 2. Upsert record with unique constraint (userId, lessonId) per PRD Section 24 & 25
  const nowIso = new Date().toISOString();
  const existingRecord = userProgress[lessonId];

  const updatedRecord: UserLessonProgress = {
    id: existingRecord?.id || `prog_${userId}_${lessonId}`,
    userId,
    lessonId,
    status: 'COMPLETED',
    progressPercent: 100,
    completedAt: existingRecord?.completedAt || nowIso,
    updatedAt: nowIso
  };

  userProgress[lessonId] = updatedRecord;

  // Also record mapped legacy or canonical alias if one exists
  const mappedAlias = LEGACY_MODULE_TO_LESSON_MAP[lessonId] || 
    Object.keys(LEGACY_MODULE_TO_LESSON_MAP).find(k => LEGACY_MODULE_TO_LESSON_MAP[k] === lessonId);
  if (mappedAlias) {
    userProgress[mappedAlias] = {
      ...updatedRecord,
      id: `prog_${userId}_${mappedAlias}`,
      lessonId: mappedAlias
    };
  }

  // 3. Save to database table
  saveUserLessonProgressToDb(userId, userProgress);

  // 4. Reconcile complete curriculum roadmap with updated progress
  const reconciled = reconcileRoadmapWithProgress(userId, userProgress);

  // 5. Determine the next unlocked lesson ID in sequence
  let nextLessonId: string | null = null;
  if (isPillarMatch) {
    const pIdx = allThreePillarLessons.findIndex(l => l.lessonId === lessonId);
    if (pIdx >= 0 && pIdx < allThreePillarLessons.length - 1) {
      nextLessonId = allThreePillarLessons[pIdx + 1].lessonId;
    }
  } else {
    const rIdx = allRoadmapLessons.findIndex(l => l.lessonId === lessonId);
    if (rIdx >= 0 && rIdx < allRoadmapLessons.length - 1) {
      nextLessonId = allRoadmapLessons[rIdx + 1].lessonId;
    }
  }

  // Calculate specific module progress
  const targetLevel = isRoadmapMatch ? reconciled.roadmap.find(lvl => lvl.id === isRoadmapMatch.levelId) : null;
  const targetMod = targetLevel?.modules.find(m => m.id === lessonId);
  const moduleProgress = targetMod?.status === 'COMPLETED' ? 100 : 100;

  return {
    lessonId,
    status: 'COMPLETED',
    progressPercent: 100,
    nextLessonId,
    nextLessonStatus: nextLessonId ? 'UNLOCKED' : 'COMPLETED',
    moduleProgress,
    overallProgress: reconciled.overallProgressPercent,
    completedLessonsCount: reconciled.completedCount,
    totalLessonsCount: reconciled.totalCount,
    updatedRoadmap: reconciled.roadmap
  };
}

/**
 * PRD V23.0 Section 16 & 17: Fetch Authoritative User Progress API
 * GET /api/learning/user-progress
 */
export async function getUserLearningProgressApi(userId: string): Promise<{
  records: Record<string, UserLessonProgress>;
  roadmap: RoadmapLevel[];
  completedCount: number;
  totalCount: number;
  overallProgressPercent: number;
}> {
  if (!userId) {
    const defaultReconciled = reconcileRoadmapWithProgress('', {});
    return {
      records: {},
      roadmap: defaultReconciled.roadmap,
      completedCount: 0,
      totalCount: defaultReconciled.totalCount,
      overallProgressPercent: 0
    };
  }

  const records = loadUserLessonProgressFromDb(userId);
  const reconciled = reconcileRoadmapWithProgress(userId, records);

  return {
    records,
    roadmap: reconciled.roadmap,
    completedCount: reconciled.completedCount,
    totalCount: reconciled.totalCount,
    overallProgressPercent: reconciled.overallProgressPercent
  };
}

/**
 * PRD V24.0 Section 24 & 25: Save Experience Level API
 * POST /api/onboarding/experience-level
 */
export async function saveExperienceLevelApi(
  userId: string,
  level: 'BEGINNER' | 'INTERMEDIATE' | 'ADVANCED',
  source: 'user_selected' | 'diagnostic_recommended' = 'user_selected'
): Promise<{
  userId: string;
  experienceLevel: 'BEGINNER' | 'INTERMEDIATE' | 'ADVANCED';
  onboardingCompleted: boolean;
  learningPathId: string;
  updatedAt: string;
}> {
  // PRD V24.0 Section 25: Security / Validation
  const validLevels = ['BEGINNER', 'INTERMEDIATE', 'ADVANCED'];
  if (!validLevels.includes(level)) {
    throw new Error(`InvalidExperienceLevel: '${level}' is not an allowed level.`);
  }

  if (!userId) {
    throw new Error('Unauthorized: Valid user session required to save experience level.');
  }

  const nowIso = new Date().toISOString();
  const record = {
    userId,
    experienceLevel: level,
    onboardingCompleted: true,
    levelSource: source,
    experienceLevelSelectedAt: nowIso,
    learningPathId: `path_${level.toLowerCase()}`,
    updatedAt: nowIso
  };

  try {
    localStorage.setItem(`trademaster_level_${userId}`, JSON.stringify(record));
  } catch (err) {
    console.error(`[LearningService] Failed to save experience level for user ${userId}:`, err);
  }

  try {
    await apiCompleteOnboarding(userId, level);
  } catch (err) {
    console.warn(`[LearningService] Failed to complete onboarding API for user ${userId}:`, err);
  }

  return record;
}

// src/data/curriculum/curriculumRepository.ts
// Unified repository for the approved 3-Pillar educational curriculum
// Synthesizes Pillar 1 (Foundations - Elder), Pillar 2 (Technical Systems - Murphy), and Pillar 3 (Risk & Performance - Tharp)

import { CurriculumPillar, CurriculumModule, CurriculumLesson } from '../../types/curriculum';
import { PILLAR_1_MODULES } from './pillar1Data';
import { PILLAR_2_MODULES } from './pillar2Data';
import { PILLAR_3_MODULES } from './pillar3Data';
import { filterValidMCQs } from '../../utils/mcqValidator';

export const CURRICULUM_PILLARS: CurriculumPillar[] = [
  {
    pillarId: 'pillar-1',
    orderIndex: 1,
    title: 'Pillar 1: Foundations & Trading Process',
    tagline: 'Mind, Method, & Market Plumbing',
    bookInfluence: 'Alexander Elder — Trading for a Living',
    focusArea: 'Exchange mechanics, candlestick anatomy, trend structure, indicators, psychology, and trading routines.',
    modulesCount: PILLAR_1_MODULES.length,
    modules: PILLAR_1_MODULES
  },
  {
    pillarId: 'pillar-2',
    orderIndex: 2,
    title: 'Pillar 2: Intermediate Technical Analysis & Systems',
    tagline: 'Objective Systems & Classical Chart Geometry',
    bookInfluence: 'John J. Murphy — Technical Analysis of the Financial Markets',
    focusArea: 'Pattern recognition, moving-average systems, oscillators, multi-timeframe confirmation, and the 8-element strategy specification.',
    modulesCount: PILLAR_2_MODULES.length,
    modules: PILLAR_2_MODULES
  },
  {
    pillarId: 'pillar-3',
    orderIndex: 3,
    title: 'Pillar 3: Advanced Risk Management, Psychology & Performance',
    tagline: 'Money, Expectancy, & System Robustness',
    bookInfluence: 'Van K. Tharp — Trade Your Way to Financial Freedom',
    focusArea: 'Mathematical position sizing, expectancy, R-multiples, out-of-sample backtesting, behavioral signals, and SQN scoring.',
    modulesCount: PILLAR_3_MODULES.length,
    modules: PILLAR_3_MODULES
  }
];

// Helper lookup functions
export function getAllCurriculumPillars(): CurriculumPillar[] {
  return CURRICULUM_PILLARS;
}

export function getAllCurriculumModules(): CurriculumModule[] {
  return [
    ...PILLAR_1_MODULES,
    ...PILLAR_2_MODULES,
    ...PILLAR_3_MODULES
  ];
}

export function getAllCurriculumLessons(): CurriculumLesson[] {
  const lessons: CurriculumLesson[] = [];
  getAllCurriculumModules().forEach(mod => {
    mod.lessons.forEach(l => {
      // Defensively sanitize all MCQs via validator
      const sanitizedLesson: CurriculumLesson = {
        ...l,
        mcqs: filterValidMCQs(l.mcqs)
      };
      lessons.push(sanitizedLesson);
    });
  });
  return lessons;
}

export function getLessonById(lessonId: string): CurriculumLesson | null {
  const all = getAllCurriculumLessons();
  return all.find(l => l.lessonId === lessonId) || null;
}

export function getModuleById(moduleId: string): CurriculumModule | null {
  const all = getAllCurriculumModules();
  return all.find(m => m.moduleId === moduleId) || null;
}

export function getPillarById(pillarId: string): CurriculumPillar | null {
  return CURRICULUM_PILLARS.find(p => p.pillarId === pillarId) || null;
}

/**
 * Backward compatibility bridge:
 * Maps legacy module IDs ('m1-1', 'm2-1', etc.) to the canonical 3-Pillar lesson IDs.
 */
export const LEGACY_MODULE_TO_LESSON_MAP: Record<string, string> = {
  'm1-1': 'p1-m1-l01',
  'm1-2': 'p1-m1-l04',
  'm1-3': 'p1-m1-l01',
  'm1-4': 'p1-m1-l03',
  'm2-1': 'p1-m1-l02',
  'm2-2': 'p1-m2-l03',
  'm2-3': 'p1-m2-l02',
  'm2-4': 'p1-m3-l01',
  'm3-1': 'p1-m2-l01',
  'm3-2': 'p1-m2-l01',
  'm3-3': 'p2-m1-l02',
  'm3-4': 'p2-m5-l03',
  'm4-1': 'p3-m1-l01',
  'm4-2': 'p3-m2-l01',
  'm4-3': 'p3-m1-l02',
  'm5-1': 'p1-m4-l01',
  'm5-2': 'p1-m5-l03',
  'm5-3': 'p1-m5-l01',
  'm6-1': 'p2-m6-l01',
  'm6-2': 'p3-m3-l01',
  'm6-3': 'p2-m2-l03'
};

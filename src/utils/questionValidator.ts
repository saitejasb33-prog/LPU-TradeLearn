// src/utils/questionValidator.ts
// Authoritative MCQ validation pipeline preventing broken, missing, or trivial questions from rendering.

export interface GenericQuestion {
  id?: string | number;
  questionPrompt?: string;
  question?: string;
  options?: Array<{ id?: string; label?: string; text?: string; explanation?: string }>;
  correctOptionId?: string;
  correctIndex?: number;
  explanation?: string;
  teachingNote?: string;
}

export interface ValidationResult {
  isValid: boolean;
  errors: string[];
}

const FORBIDDEN_DISTRACTOR_PHRASES = [
  'market is closed and price cannot move',
  'close all positions and quit trading',
  'market freezes forever',
  'never moves again',
  'optical illusion with zero trading value',
  'guaranteed 50% crash regardless of context',
  'social media consensus'
];

/**
 * Validates a single multiple-choice question against strict pedagogical and structural rules.
 */
export function validateQuestion(q: any): ValidationResult {
  const errors: string[] = [];

  if (!q || typeof q !== 'object') {
    return { isValid: false, errors: ['Question object is null, undefined, or not an object'] };
  }

  // 1. Question prompt must be non-empty string
  const prompt = (q.questionPrompt || q.question || '').trim();
  if (!prompt || prompt.length < 10) {
    errors.push(`Question prompt is empty or too short (length: ${prompt.length})`);
  }

  // 2. Options array check (must be at least 2, ideally 4)
  const options = Array.isArray(q.options) ? q.options : [];
  if (options.length < 2) {
    errors.push(`Question has fewer than 2 options (found: ${options.length})`);
  }

  // 3. Option IDs and labels uniqueness and content
  const seenIds = new Set<string>();
  const seenTexts = new Set<string>();

  options.forEach((opt: any, index: number) => {
    if (!opt || typeof opt !== 'object') {
      errors.push(`Option at index ${index} is invalid`);
      return;
    }

    const optId = String(opt.id || `opt_${index}`).trim();
    const optText = String(opt.label || opt.text || '').trim().toLowerCase();

    if (!optId) {
      errors.push(`Option at index ${index} has an empty ID`);
    } else if (seenIds.has(optId)) {
      errors.push(`Duplicate option ID "${optId}" detected`);
    } else {
      seenIds.add(optId);
    }

    if (!optText || optText.length < 2) {
      errors.push(`Option at index ${index} has empty or trivial text`);
    } else if (seenTexts.has(optText)) {
      errors.push(`Duplicate option text detected: "${optText}"`);
    } else {
      seenTexts.add(optText);
    }

    // Check for forbidden joke distractors
    if (FORBIDDEN_DISTRACTOR_PHRASES.some(phrase => optText.includes(phrase))) {
      errors.push(`Option "${optId}" contains an unprofessional joke/irrelevant distractor: "${optText}"`);
    }
  });

  // 4. Correct answer verification
  let hasValidCorrectAnswer = false;

  if (q.correctOptionId !== undefined && q.correctOptionId !== null) {
    const targetId = String(q.correctOptionId).trim();
    if (seenIds.has(targetId)) {
      hasValidCorrectAnswer = true;
    } else {
      errors.push(`correctOptionId "${targetId}" does not match any displayed option ID (${Array.from(seenIds).join(', ')})`);
    }
  } else if (q.correctIndex !== undefined && q.correctIndex !== null) {
    const idx = Number(q.correctIndex);
    if (!isNaN(idx) && idx >= 0 && idx < options.length) {
      hasValidCorrectAnswer = true;
    } else {
      errors.push(`correctIndex "${q.correctIndex}" is out of bounds for options length ${options.length}`);
    }
  } else if (options.some((opt: any) => opt.isCorrect === true || opt.correct === true)) {
    hasValidCorrectAnswer = true;
  } else {
    errors.push('No correct answer specified (missing correctOptionId, correctIndex, or isCorrect)');
  }

  return {
    isValid: errors.length === 0,
    errors
  };
}

/**
 * Validates an array of scenarios/questions. Filters out invalid ones and logs warnings.
 * If all are invalid, falls back to a guaranteed valid fallback.
 */
export function getValidatedScenarios<T extends GenericQuestion>(
  scenarios: T[],
  fallbackScenario: T
): T[] {
  const valid = scenarios.filter(sc => {
    const res = validateQuestion(sc);
    if (!res.isValid) {
      console.warn(`[MCQ_VALIDATION_ERROR] Scenario "${sc.id || 'unknown'}" failed validation:`, res.errors);
      return false;
    }
    return true;
  });

  if (valid.length === 0) {
    console.error('[MCQ_CRITICAL] All questions failed validation. Falling back to default valid scenario.');
    return [fallbackScenario];
  }

  return valid;
}

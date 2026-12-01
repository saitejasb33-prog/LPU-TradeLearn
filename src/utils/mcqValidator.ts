// src/utils/mcqValidator.ts
// Strict MCQ validator enforcing institutional educational standards
// Discards and logs any question with malformed options, missing answers, or fewer than 4 choices.

import { ValidatedMCQ } from '../types/curriculum';

export interface ValidationReport {
  isValid: boolean;
  errors: string[];
}

export function validateMCQ(q: any): ValidationReport {
  const errors: string[] = [];

  if (!q || typeof q !== 'object') {
    return { isValid: false, errors: ['Question is null or not an object'] };
  }

  if (!q.id || typeof q.id !== 'string' || !q.id.trim()) {
    errors.push('Missing or invalid question ID');
  }

  if (!q.question || typeof q.question !== 'string' || !q.question.trim()) {
    errors.push('Question text is empty');
  }

  if (!Array.isArray(q.options) || q.options.length !== 4) {
    errors.push(`Options must contain exactly 4 choices, found ${q.options ? q.options.length : 0}`);
  } else {
    const seenIds = new Set<string>();
    const seenTexts = new Set<string>();

    q.options.forEach((opt: any, idx: number) => {
      if (!opt || typeof opt !== 'object') {
        errors.push(`Option at index ${idx} is invalid`);
        return;
      }
      if (!opt.id || typeof opt.id !== 'string' || !opt.id.trim()) {
        errors.push(`Option at index ${idx} is missing an ID`);
      } else {
        if (seenIds.has(opt.id)) {
          errors.push(`Duplicate option ID: "${opt.id}"`);
        }
        seenIds.add(opt.id);
      }

      if (!opt.text || typeof opt.text !== 'string' || !opt.text.trim()) {
        errors.push(`Option at index ${idx} has empty text`);
      } else {
        const norm = opt.text.trim().toLowerCase();
        if (seenTexts.has(norm)) {
          errors.push(`Duplicate option text: "${opt.text}"`);
        }
        seenTexts.add(norm);
      }
    });

    if (!q.correctOptionId || !seenIds.has(q.correctOptionId)) {
      errors.push(`correctOptionId "${q.correctOptionId}" does not match any valid option ID`);
    }
  }

  if (!q.explanation || typeof q.explanation !== 'string' || !q.explanation.trim()) {
    errors.push('Explanation text is missing or empty');
  }

  return {
    isValid: errors.length === 0,
    errors
  };
}

/**
 * Filter an array of MCQs, returning only strictly valid questions.
 * Logs any invalid questions to console for developer audit.
 */
export function filterValidMCQs(questions: any[]): ValidatedMCQ[] {
  if (!Array.isArray(questions)) return [];

  return questions.filter((q, idx) => {
    const report = validateMCQ(q);
    if (!report.isValid) {
      console.warn(`[MCQValidator] Discarding invalid MCQ at index ${idx} (id: ${q?.id}):`, report.errors);
      return false;
    }
    return true;
  }) as ValidatedMCQ[];
}

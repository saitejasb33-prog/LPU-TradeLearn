/**
 * TRADEMASTER V38 & V40 — Dynamic Time-Based Greeting Utility with Multi-Language Support
 * 
 * Rules:
 * 05:00 – 11:59 -> Good Morning / सुप्रभात
 * 12:00 – 16:59 -> Good Afternoon / नमस्कार
 * 17:00 – 20:59 -> Good Evening / शुभ संध्या
 * 21:00 – 04:59 -> Good Night / शुभ रात्रि
 */

import { AppLanguage } from '../types';

/**
 * Calculates greeting text based on the 24-hour integer (0-23) and chosen language.
 */
export function getGreeting(hour: number, lang: AppLanguage | string = 'EN'): string {
  const cleanLang = String(lang || 'EN').toUpperCase().trim();
  if (cleanLang === 'HI') {
    if (hour >= 5 && hour < 12) {
      return 'सुप्रभात';
    } else if (hour >= 12 && hour < 17) {
      return 'नमस्कार';
    } else if (hour >= 17 && hour < 21) {
      return 'शुभ संध्या';
    } else {
      return 'शुभ रात्रि';
    }
  }

  // English & Hinglish
  if (hour >= 5 && hour < 12) {
    return 'Good Morning';
  } else if (hour >= 12 && hour < 17) {
    return 'Good Afternoon';
  } else if (hour >= 17 && hour < 21) {
    return 'Good Evening';
  } else {
    return 'Good Night';
  }
}

/**
 * Derives greeting dynamically from the given or current local Date and language.
 * Respects local system time, timezone and chosen language.
 */
export function getTimeBasedGreeting(date: Date = new Date(), lang: AppLanguage = 'EN'): string {
  return getGreeting(date.getHours(), lang);
}

/**
 * Formats full user greeting string: `${greeting}, ${displayName}`
 */
export function formatUserGreeting(
  displayName?: string | null, 
  date: Date = new Date(), 
  lang: AppLanguage = 'EN'
): string {
  const greeting = getTimeBasedGreeting(date, lang);
  const name = displayName?.trim() || 'Trader';
  return `${greeting}, ${name}`;
}

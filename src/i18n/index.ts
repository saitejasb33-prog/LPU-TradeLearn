// src/i18n/index.ts
// Central translation engine and helpers for TRADEMASTER V40

import { AppLanguage } from '../types';
import { TranslationDictionary, TranslationKey } from './types';
import { en } from './en';
import { hi } from './hi';
import { hinglish } from './hinglish';

export * from './types';
export { en, hi, hinglish };

export const dictionaries: Record<AppLanguage, TranslationDictionary> = {
  EN: en,
  HI: hi,
  HINGLISH: hinglish,
};

/**
 * Returns the dictionary for the requested language with automatic English fallback.
 */
export function getTranslations(lang: AppLanguage | string = 'EN'): TranslationDictionary {
  const cleanLang = (lang ? String(lang).toUpperCase().trim() : 'EN') as 'EN' | 'HI' | 'HINGLISH';
  return dictionaries[cleanLang] || en;
}

/**
 * Translates a key for the given language with automatic English fallback and key normalization.
 * Supports both underscore syntax (e.g. 'nav_dashboard') and dot syntax (e.g. 'nav.dashboard').
 */
export function t(key: TranslationKey | string, lang: AppLanguage | string = 'EN', fallback?: string): string {
  if (!key) return fallback || '';
  const cleanLang = (lang ? String(lang).toUpperCase().trim() : 'EN') as 'EN' | 'HI' | 'HINGLISH';
  const normalizedKey = (key.includes('.') ? key.replace(/\./g, '_') : key) as TranslationKey;
  const dict = dictionaries[cleanLang] || en;
  const val = dict[normalizedKey];
  if (val !== undefined && val !== null && val !== '') return val;

  if (cleanLang !== 'EN') {
    console.log(`[MISSING_TRANSLATION]\nlanguage=${cleanLang.toLowerCase()}\nkey=${String(key)}`);
  }

  // Fallback to English
  const enVal = en[normalizedKey];
  if (enVal !== undefined && enVal !== null && enVal !== '') return enVal;
  return fallback !== undefined ? fallback : key;
}

/**
 * Maps dynamic drill titles into the user's selected language.
 */
export function getLocalizedDrillTitle(title: string, lang: AppLanguage | string = 'EN'): string {
  const cleanLang = (lang ? String(lang).toUpperCase().trim() : 'EN') as 'EN' | 'HI' | 'HINGLISH';
  if (cleanLang === 'EN') return title;

  const titleMap: Record<string, { HI: string; HINGLISH: string }> = {
    'Identify the Current Trend': {
      HI: 'वर्तमान ट्रेंड पहचानें',
      HINGLISH: 'Current Trend Identify Karo',
    },
    'Multi-Timeframe Breakout Confirmation': {
      HI: 'मल्टी-टाइमफ्रेम ब्रेकआउट पुष्टि',
      HINGLISH: 'Multi-Timeframe Breakout Confirmation Dekho',
    },
    'Fair Value Gap (FVG) Institutional Fill': {
      HI: 'फेयर वैल्यू गैप (FVG) संस्थागत भराव',
      HINGLISH: 'Fair Value Gap (FVG) Institutional Fill Check Karo',
    },
    'Support and Resistance Levels': {
      HI: 'सपोर्ट और रेजिस्टेंस स्तर',
      HINGLISH: 'Support & Resistance Levels Mark Karo',
    },
    'Candlestick Reversal Patterns': {
      HI: 'कैंडलस्टिक रिवर्सल पैटर्न',
      HINGLISH: 'Candlestick Reversal Pattern Pehchano',
    },
    'Double Bottom Bullish Reversal': {
      HI: 'डबल बॉटम बुलिश रिवर्सल',
      HINGLISH: 'Double Bottom Bullish Reversal Dekho',
    },
    'Liquidity Sweep & Order Block Entry': {
      HI: 'लिक्विडिटी स्वीप और ऑर्डर ब्लॉक एंट्री',
      HINGLISH: 'Liquidity Sweep & Order Block Entry Samajho',
    },
    'Bullish Flag Continuation': {
      HI: 'बुलिश फ्लैग निरंतरता (Bullish Flag Continuation)',
      HINGLISH: 'Bullish Flag Continuation Pattern Pehchano',
    },
  };

  const entry = titleMap[title];
  if (entry && entry[cleanLang]) {
    return entry[cleanLang];
  }
  return title;
}

/**
 * Maps dynamic drill descriptions into the user's selected language.
 */
export function getLocalizedDrillDescription(desc: string, lang: AppLanguage | string = 'EN'): string {
  const cleanLang = (lang ? String(lang).toUpperCase().trim() : 'EN') as 'EN' | 'HI' | 'HINGLISH';
  if (cleanLang === 'EN') return desc;

  const descMap: Record<string, { HI: string; HINGLISH: string }> = {
    'Analyze the visible candlestick chart and determine the active market structure and trend direction.': {
      HI: 'चार्ट देखकर वर्तमान मार्केट स्ट्रक्चर और ट्रेंड की दिशा पहचानें।',
      HINGLISH: 'Chart ko dekho aur current trend identify karo.',
    },
    'Confirm higher timeframe breakout validity using lower timeframe continuation structures.': {
      HI: 'लोअर टाइमफ्रेम संरचना का उपयोग करके हायर टाइमफ्रेम ब्रेकआउट की वैधता की पुष्टि करें।',
      HINGLISH: 'Higher timeframe breakout ko lower timeframe confirmation ke saath confirm karo.',
    },
    'Locate the institutional liquidity imbalance and anticipate price reaction inside the FVG zone.': {
      HI: 'लिक्विडिटी असंतुलन का पता लगाएं और FVG ज़ोन के अंदर मूल्य प्रतिक्रिया का अनुमान लगाएं।',
      HINGLISH: 'FVG zone ke andar price reaction aur liquidity imbalance ko identify karo.',
    },
  };

  const entry = descMap[desc];
  if (entry && entry[cleanLang]) {
    return entry[cleanLang];
  }
  return desc;
}

/**
 * Maps AI Coach tips into the user's selected language.
 */
export function getLocalizedAiCoachTip(tip: string, lang: AppLanguage | string = 'EN'): string {
  const cleanLang = (lang ? String(lang).toUpperCase().trim() : 'EN') as 'EN' | 'HI' | 'HINGLISH';
  if (cleanLang === 'EN') return tip;

  if (tip.includes('Up Trend active')) {
    if (cleanLang === 'HI') {
      return 'अपट्रेंड सक्रिय (HH → HL)। खरीदारी करने से पहले हायर लो (HL) बनने का इंतज़ार करें।';
    }
    if (cleanLang === 'HINGLISH') {
      return 'Up Trend active hai (HH → HL). Buying karne se pehle pullback ka wait karo aur Higher Low dekho.';
    }
  }

  if (tip.includes('Down Trend active')) {
    if (lang === 'HI') {
      return 'डाउनट्रेंड सक्रिय (LL → LH)। शॉर्टिंग का अभ्यास करने के लिए लोअर हाई (LH) पर उछाल देखें।';
    }
    if (lang === 'HINGLISH') {
      return 'Down Trend active hai (LL → LH). Shorting practice karne ke liye Lower High relief bounce dekho.';
    }
  }

  if (tip.includes('Range active')) {
    if (lang === 'HI') {
      return 'रेंज सक्रिय। कीमत सपोर्ट से उछल रही है और रेजिस्टेंस पर रुक रही है।';
    }
    if (lang === 'HINGLISH') {
      return 'Range chal raha hai. Price support se bounce ho rahi hai aur resistance se reject ho rahi hai.';
    }
  }

  if (tip.includes('High volatility active')) {
    if (lang === 'HI') {
      return 'उच्च अस्थिरता सक्रिय! अपने Stop Loss बफर को बढ़ाएं और पोजीशन साइजिंग का अभ्यास करें।';
    }
    if (lang === 'HINGLISH') {
      return 'High Volatility active hai! Apna Stop Loss buffer expand karo aur safe position sizing use karo.';
    }
  }

  return tip;
}

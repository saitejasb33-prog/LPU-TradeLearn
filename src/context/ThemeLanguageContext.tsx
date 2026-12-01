import React, { createContext, useContext, useEffect, useState, useMemo, useCallback } from 'react';
import { AppTheme, AppLanguage } from '../types';
import { TranslationKey, t as translateHelper } from '../i18n';
import { tradeStore } from '../store/tradeStore';
import { apiUpdateUserSettings, apiUpdateUserLanguage, apiUpdateUserTheme } from '../services/authService';
import { saveProfilePreferences } from '../services/supabaseAuthService';

export interface ThemeLanguageContextType {
  theme: AppTheme;
  language: AppLanguage;
  setTheme: (theme: AppTheme) => void;
  setLanguage: (language: AppLanguage) => void;
  t: (key: TranslationKey | string, fallback?: string) => string;
}

const ThemeLanguageContext = createContext<ThemeLanguageContextType | null>(null);

function applyThemeToDOM(theme: AppTheme) {
  if (typeof document === 'undefined') return;
  const root = document.documentElement;
  const body = document.body;

  // Remove previous theme classes
  root.classList.remove('theme-light', 'theme-dark', 'theme-night', 'dark');
  body.classList.remove('theme-light', 'theme-dark', 'theme-night', 'dark');

  const lower = theme.toLowerCase();
  const themeClass = `theme-${lower}`;

  root.classList.add(themeClass);
  body.classList.add(themeClass);

  if (theme === 'DARK' || theme === 'NIGHT') {
    root.classList.add('dark');
    body.classList.add('dark');
  }

  root.setAttribute('data-theme', lower);
  body.setAttribute('data-theme', lower);
}

function normalizeLanguage(lang?: string | null): AppLanguage {
  if (!lang) return 'EN';
  const upper = String(lang).toUpperCase().trim();
  if (upper === 'HI') return 'HI';
  if (upper === 'HINGLISH') return 'HINGLISH';
  return 'EN';
}

export const ThemeLanguageProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  // Initial theme: New users strictly start in DARK mode ('DARK')
  const [theme, setThemeState] = useState<AppTheme>(() => {
    if (typeof window !== 'undefined') {
      const u = tradeStore.user;
      if (u?.id) {
        const cached = localStorage.getItem(`tradelearn_theme_${u.id}`) || localStorage.getItem(`trademaster_theme_${u.id}`);
        if (cached && ['LIGHT', 'DARK', 'NIGHT'].includes(cached.toUpperCase())) {
          return cached.toUpperCase() as AppTheme;
        }
      }
      if (u?.theme && ['LIGHT', 'DARK', 'NIGHT'].includes(u.theme.toUpperCase())) {
        return u.theme.toUpperCase() as AppTheme;
      }
    }
    return 'DARK';
  });

  // Initial language: New users strictly start in English ('EN')
  const [language, setLanguageState] = useState<AppLanguage>(() => {
    if (typeof window !== 'undefined') {
      const u = tradeStore.user;
      if (u?.id) {
        const userLang = u.language;
        const cached = localStorage.getItem(`tradelearn_lang_${u.id}`) || localStorage.getItem(`trademaster_lang_${u.id}`);
        if (userLang) return normalizeLanguage(userLang);
        if (cached) return normalizeLanguage(cached);
      }
    }
    return 'EN';
  });

  const lastSyncedRef = React.useRef<{ id?: string; lang?: string; theme?: string }>({});

  // Sync state authoritatively with user session changes without re-rendering on price ticks
  useEffect(() => {
    const syncUserPreferences = () => {
      const u = tradeStore.user;
      const currentId = u?.id;
      const currentLang = u?.language;
      const currentTheme = u?.theme;

      if (
        lastSyncedRef.current.id === currentId &&
        lastSyncedRef.current.lang === currentLang &&
        lastSyncedRef.current.theme === currentTheme
      ) {
        return;
      }

      lastSyncedRef.current = { id: currentId, lang: currentLang, theme: currentTheme };

      if (currentId) {
        const activeLang = normalizeLanguage(currentLang || 'EN');
        setLanguageState(prev => (prev !== activeLang ? activeLang : prev));

        const activeTheme: AppTheme = (currentTheme && ['LIGHT', 'DARK', 'NIGHT'].includes(currentTheme.toUpperCase() as any))
          ? (currentTheme.toUpperCase() as AppTheme)
          : 'DARK';

        setThemeState(prev => {
          if (prev !== activeTheme) {
            applyThemeToDOM(activeTheme);
            return activeTheme;
          }
          return prev;
        });
      } else {
        setLanguageState(prev => (prev !== 'EN' ? 'EN' : prev));
        setThemeState(prev => {
          if (prev !== 'DARK') {
            applyThemeToDOM('DARK');
            return 'DARK';
          }
          return prev;
        });
      }
    };

    syncUserPreferences();
    const unsubscribe = tradeStore.subscribe(syncUserPreferences);
    return unsubscribe;
  }, []);

  // Apply theme class to DOM on theme change
  useEffect(() => {
    applyThemeToDOM(theme);
  }, [theme]);

  // Set Theme Handler
  const setTheme = useCallback((newTheme: AppTheme) => {
    const cleanTheme = newTheme.toUpperCase() as AppTheme;
    setThemeState(cleanTheme);
    applyThemeToDOM(cleanTheme);

    const u = tradeStore.user;
    if (u?.id) {
      localStorage.setItem(`tradelearn_theme_${u.id}`, cleanTheme);
      localStorage.setItem(`trademaster_theme_${u.id}`, cleanTheme);
      u.theme = cleanTheme;
      saveProfilePreferences(u.id, { theme: cleanTheme.toLowerCase() as any }).catch(err => {
        console.warn('[ThemeLanguageContext] Failed to persist theme to Supabase:', err);
      });
      apiUpdateUserTheme(cleanTheme, u.id).catch(err => {
        console.warn('[ThemeLanguageContext] Failed to persist theme via /api/profile/theme, attempting fallback:', err);
        apiUpdateUserSettings({ theme: cleanTheme }, u.id).catch(err2 => {
          console.warn('[ThemeLanguageContext] Failed to persist theme to backend:', err2);
        });
      });
    }
  }, []);

  // Set Language Handler
  const setLanguage = useCallback((newLanguage: AppLanguage | string) => {
    const normalized = normalizeLanguage(newLanguage);
    setLanguageState(normalized);

    const u = tradeStore.user;
    if (u?.id) {
      localStorage.setItem(`trademaster_lang_${u.id}`, normalized);
      localStorage.setItem(`tradelearn_lang_${u.id}`, normalized);
      u.language = normalized.toLowerCase() as any;

      saveProfilePreferences(u.id, { language: normalized.toLowerCase() as any }).catch(err => {
        console.warn('[ThemeLanguageContext] Failed to persist language to Supabase:', err);
      });

      apiUpdateUserLanguage(normalized.toLowerCase(), u.id).catch(err => {
        console.warn('[ThemeLanguageContext] Failed to persist language to backend:', err);
      });
    }
  }, []);

  const t = useCallback((key: TranslationKey | string, fallback?: string): string => {
    return translateHelper(key, language, fallback);
  }, [language]);

  const value = useMemo(() => ({
    theme,
    language,
    setTheme,
    setLanguage,
    t
  }), [theme, language, setTheme, setLanguage, t]);

  return (
    <ThemeLanguageContext.Provider value={value}>
      {children}
    </ThemeLanguageContext.Provider>
  );
};

// Aliases per PRD V41 Global Architecture
export const I18nProvider = ThemeLanguageProvider;

export function useAppPreferences(): ThemeLanguageContextType {
  const ctx = useContext(ThemeLanguageContext);
  if (!ctx) {
    throw new Error('useAppPreferences must be used within a ThemeLanguageProvider');
  }
  return ctx;
}

export function useAppTheme() {
  const { theme, setTheme } = useAppPreferences();
  return { theme, setTheme };
}

export function useAppLanguage() {
  const { language, setLanguage } = useAppPreferences();
  return { language, setLanguage };
}

export function useTranslation() {
  const { t, language } = useAppPreferences();
  return { t, language };
}

export const useI18n = useTranslation;

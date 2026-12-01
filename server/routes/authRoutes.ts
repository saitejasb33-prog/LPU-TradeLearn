import express from 'express';
import type { Response } from 'express';
const { Router } = express;
import type { AuthenticatedRequest } from '../middleware/auth.ts';
import { 
  findUserById, 
  findUserByEmail, 
  createEmailUser, 
  loginEmailUser, 
  findOrCreateGoogleUser, 
  completeUserOnboarding,
  changeUserExperienceLevel,
  getUserLevelHistory,
  getUserSettings,
  updateUserSettings
} from '../models/userModel.ts';

const router = Router();

/**
 * GET /api/auth/me - Authoritative identity & onboarding verification (PRD V32 Section 1, 4, 6, 16)
 */
router.get('/auth/me', async (req: AuthenticatedRequest, res: Response) => {
  const userId = req.user?.id || (req.headers['x-user-id'] as string);

  if (!userId) {
    res.status(200).json({
      authenticated: false,
      user: null,
      onboardingCompleted: false,
      experienceLevel: null
    });
    return;
  }

  try {
    let user = await findUserById(userId);
    if (!user) {
      user = await findUserByEmail(userId);
    }

    if (!user) {
      res.status(200).json({
        authenticated: false,
        user: null,
        onboardingCompleted: false,
        experienceLevel: null
      });
      return;
    }

    const isNewUser = !user.onboardingCompleted;

    // Logging per PRD Section 30
    console.log(`[AUTH] userId: ${user._id} existingUser: ${!isNewUser} experienceLevel: ${user.experienceLevel} onboardingCompleted: ${user.onboardingCompleted} destination: ${user.onboardingCompleted ? 'DASHBOARD' : 'LEVEL_SELECTION'}`);

    res.json({
      authenticated: true,
      isNewUser,
      onboardingCompleted: user.onboardingCompleted,
      experienceLevel: user.experienceLevel,
      user: {
        id: user._id,
        displayName: user.displayName,
        name: user.displayName,
        email: user.email,
        avatar: user.avatar,
        authProvider: user.authProvider,
        experienceLevel: user.experienceLevel,
        onboardingCompleted: user.onboardingCompleted,
        theme: user.theme || 'DARK',
        language: (user.language ? String(user.language).toLowerCase() : 'en'),
        createdAt: user.createdAt,
        updatedAt: user.updatedAt
      }
    });
  } catch (err: any) {
    console.error('[AuthRoutes] Error fetching current user:', err);
    res.status(500).json({ error: { message: err?.message || 'Failed to authenticate user' } });
  }
});

/**
 * POST /api/auth/login - Email user login with MongoDB check (PRD Section 4 & 10)
 */
router.post('/auth/login', async (req: AuthenticatedRequest, res: Response) => {
  const email = req.body?.email;
  if (!email || !email.trim()) {
    res.status(400).json({ error: { message: 'Email is required' } });
    return;
  }

  try {
    const user = await loginEmailUser(email);
    const isNewUser = !user.onboardingCompleted;

    console.log(`[AUTH:LOGIN] userId: ${user._id} existingUser: ${!isNewUser} experienceLevel: ${user.experienceLevel} onboardingCompleted: ${user.onboardingCompleted}`);

    res.json({
      success: true,
      authenticated: true,
      isNewUser,
      onboardingCompleted: user.onboardingCompleted,
      experienceLevel: user.experienceLevel,
      user: {
        id: user._id,
        displayName: user.displayName,
        name: user.displayName,
        email: user.email,
        avatar: user.avatar,
        authProvider: user.authProvider,
        experienceLevel: user.experienceLevel,
        onboardingCompleted: user.onboardingCompleted,
        theme: user.theme || 'DARK',
        language: (user.language ? String(user.language).toLowerCase() : 'en')
      }
    });
  } catch (err: any) {
    console.error('[AuthRoutes] Login error:', err);
    res.status(500).json({ error: { message: err?.message || 'Login failed' } });
  }
});

/**
 * POST /api/auth/signup - New email user registration (PRD Section 3)
 */
router.post('/auth/signup', async (req: AuthenticatedRequest, res: Response) => {
  const { name, email } = req.body || {};
  if (!email || !email.trim()) {
    res.status(400).json({ error: { message: 'Email is required' } });
    return;
  }

  try {
    const user = await createEmailUser(name || 'Trader', email);
    console.log(`[AUTH:SIGNUP] userId: ${user._id} new account created, onboardingCompleted: ${user.onboardingCompleted}`);

    res.json({
      success: true,
      authenticated: true,
      isNewUser: true,
      onboardingCompleted: user.onboardingCompleted,
      experienceLevel: user.experienceLevel,
      user: {
        id: user._id,
        displayName: user.displayName,
        name: user.displayName,
        email: user.email,
        avatar: user.avatar,
        authProvider: user.authProvider,
        experienceLevel: user.experienceLevel,
        onboardingCompleted: user.onboardingCompleted,
        theme: user.theme || 'DARK',
        language: (user.language ? String(user.language).toLowerCase() : 'en')
      }
    });
  } catch (err: any) {
    console.error('[AuthRoutes] Signup error:', err);
    res.status(500).json({ error: { message: err?.message || 'Signup failed' } });
  }
});

/**
 * POST /api/auth/google - Google OAuth verification & identity linking (PRD Section 9)
 */
router.post('/auth/google', async (req: AuthenticatedRequest, res: Response) => {
  const { googleId, email, name, avatar } = req.body || {};
  if (!googleId || !email) {
    res.status(400).json({ error: { message: 'Google identity details required' } });
    return;
  }

  try {
    const { user, isNewUser } = await findOrCreateGoogleUser({
      googleId,
      email,
      name,
      avatar
    });

    console.log(`[AUTH:GOOGLE] userId: ${user._id} isNewUser: ${isNewUser} experienceLevel: ${user.experienceLevel} onboardingCompleted: ${user.onboardingCompleted}`);

    res.json({
      success: true,
      authenticated: true,
      isNewUser,
      onboardingCompleted: user.onboardingCompleted,
      experienceLevel: user.experienceLevel,
      user: {
        id: user._id,
        displayName: user.displayName,
        name: user.displayName,
        email: user.email,
        avatar: user.avatar,
        authProvider: user.authProvider,
        experienceLevel: user.experienceLevel,
        onboardingCompleted: user.onboardingCompleted,
        theme: user.theme || 'DARK',
        language: (user.language ? String(user.language).toLowerCase() : 'en')
      }
    });
  } catch (err: any) {
    console.error('[AuthRoutes] Google auth error:', err);
    res.status(500).json({ error: { message: err?.message || 'Google authentication failed' } });
  }
});

/**
 * POST /api/onboarding/complete - Authoritatively save experience level & mark complete (PRD Section 13)
 */
router.post('/onboarding/complete', async (req: AuthenticatedRequest, res: Response) => {
  const userId = req.user?.id || (req.headers['x-user-id'] as string) || req.body?.userId;
  const { experienceLevel } = req.body || {};

  if (!userId) {
    res.status(401).json({ error: { code: 'UNAUTHORIZED', message: 'Authentication required' } });
    return;
  }

  const validLevels = ['BEGINNER', 'INTERMEDIATE', 'ADVANCED', 'UNKNOWN'];
  if (!experienceLevel || !validLevels.includes(experienceLevel)) {
    res.status(400).json({ error: { message: 'Valid experienceLevel is required (BEGINNER, INTERMEDIATE, ADVANCED, UNKNOWN)' } });
    return;
  }

  try {
    const updated = await completeUserOnboarding(userId, experienceLevel);
    console.log(`[ONBOARDING:COMPLETE] userId: ${userId} level: ${experienceLevel} onboardingCompleted: true`);

    res.json({
      success: true,
      onboardingCompleted: true,
      experienceLevel,
      user: {
        id: updated._id,
        displayName: updated.displayName,
        name: updated.displayName,
        email: updated.email,
        experienceLevel: updated.experienceLevel,
        onboardingCompleted: updated.onboardingCompleted,
        theme: updated.theme || 'DARK',
        language: (updated.language ? String(updated.language).toLowerCase() : 'en')
      }
    });
  } catch (err: any) {
    console.error('[AuthRoutes] Onboarding complete error:', err);
    res.status(500).json({ error: { message: err?.message || 'Failed to complete onboarding' } });
  }
});

/**
 * PATCH /api/profile/experience-level - Change trading level anytime (PRD Section 11 & 14)
 */
router.patch('/profile/experience-level', async (req: AuthenticatedRequest, res: Response) => {
  const userId = req.user?.id || (req.headers['x-user-id'] as string) || req.body?.userId;
  const { experienceLevel, source } = req.body || {};

  if (!userId) {
    res.status(401).json({ error: { code: 'UNAUTHORIZED', message: 'Authentication required' } });
    return;
  }

  const validLevels = ['BEGINNER', 'INTERMEDIATE', 'ADVANCED'];
  if (!experienceLevel || !validLevels.includes(experienceLevel)) {
    res.status(400).json({ error: { message: 'Valid experienceLevel is required (BEGINNER, INTERMEDIATE, ADVANCED)' } });
    return;
  }

  try {
    const updated = await changeUserExperienceLevel(userId, experienceLevel, source || 'USER_API');
    console.log(`[LEVEL:CHANGE] userId: ${userId} from: ${updated.previousLevel} to: ${experienceLevel} source: ${source}`);

    res.json({
      success: true,
      experienceLevel,
      previousLevel: updated.previousLevel,
      user: {
        id: updated.user._id,
        displayName: updated.user.displayName,
        name: updated.user.displayName,
        email: updated.user.email,
        experienceLevel: updated.user.experienceLevel,
        onboardingCompleted: updated.user.onboardingCompleted,
        theme: updated.user.theme || 'LIGHT',
        language: (updated.user.language ? String(updated.user.language).toLowerCase() : 'en')
      }
    });
  } catch (err: any) {
    console.error('[AuthRoutes] Level change error:', err);
    res.status(500).json({ error: { message: err?.message || 'Failed to update experience level' } });
  }
});

/**
 * GET /api/profile/level-history - Fetch audit trail of level changes (PRD Section 11)
 */
router.get('/profile/level-history', async (req: AuthenticatedRequest, res: Response) => {
  const userId = req.user?.id || (req.headers['x-user-id'] as string);
  if (!userId) {
    res.status(401).json({ error: { code: 'UNAUTHORIZED', message: 'Authentication required' } });
    return;
  }

  try {
    const history = await getUserLevelHistory(userId);
    res.json({ success: true, history });
  } catch (err: any) {
    res.status(500).json({ error: { message: err?.message || 'Failed to fetch level history' } });
  }
});

/**
 * GET /api/profile/settings - Fetch user theme & language preferences (PRD V40 Section 33 & 34)
 */
router.get('/profile/settings', async (req: AuthenticatedRequest, res: Response) => {
  const userId = req.user?.id || (req.headers['x-user-id'] as string);
  if (!userId) {
    res.status(401).json({ error: { code: 'UNAUTHORIZED', message: 'Authentication required' } });
    return;
  }

  try {
    const settings = await getUserSettings(userId);
    res.json({
      success: true,
      theme: settings.theme,
      language: settings.language,
      experienceLevel: settings.experienceLevel
    });
  } catch (err: any) {
    res.status(500).json({ error: { message: err?.message || 'Failed to fetch settings' } });
  }
});

/**
 * PATCH /api/profile/language - Update user language preference strictly (PRD V41)
 */
router.patch('/profile/language', async (req: AuthenticatedRequest, res: Response) => {
  const userId = req.user?.id || (req.headers['x-user-id'] as string) || req.body?.userId;
  if (!userId) {
    res.status(401).json({ error: { code: 'UNAUTHORIZED', message: 'Authentication required' } });
    return;
  }

  const { language } = req.body || {};
  if (!language) {
    res.status(400).json({ error: { message: 'Language is required' } });
    return;
  }

  const rawLang = String(language).toLowerCase().trim();
  if (!['en', 'hi', 'hinglish'].includes(rawLang)) {
    res.status(400).json({ error: { message: `Invalid language: ${language}. Allowed: en, hi, hinglish` } });
    return;
  }

  try {
    const updated = await updateUserSettings(userId, {
      language: rawLang
    });

    console.log(`[LANGUAGE:UPDATE] userId: ${userId} language: ${updated.language}`);

    res.json({
      success: true,
      language: updated.language,
      user: {
        id: updated.user._id,
        displayName: updated.user.displayName,
        email: updated.user.email,
        theme: updated.theme,
        language: updated.language,
        experienceLevel: updated.user.experienceLevel,
        onboardingCompleted: updated.user.onboardingCompleted
      }
    });
  } catch (err: any) {
    res.status(500).json({ error: { message: err?.message || 'Failed to update language' } });
  }
});

/**
 * PATCH /api/profile/theme - Update user theme preference strictly (PRD V42)
 * Body: { theme: "dark" | "light" }
 */
router.patch('/profile/theme', async (req: AuthenticatedRequest, res: Response) => {
  const userId = req.user?.id || (req.headers['x-user-id'] as string) || req.body?.userId;
  if (!userId) {
    res.status(401).json({ error: { code: 'UNAUTHORIZED', message: 'Authentication required' } });
    return;
  }

  const { theme } = req.body || {};
  if (!theme) {
    res.status(400).json({ error: { message: 'Theme is required' } });
    return;
  }

  const rawTheme = String(theme).toUpperCase().trim();
  if (!['LIGHT', 'DARK', 'NIGHT'].includes(rawTheme)) {
    res.status(400).json({ error: { message: `Invalid theme: ${theme}. Allowed: light, dark, night` } });
    return;
  }

  try {
    const updated = await updateUserSettings(userId, {
      theme: rawTheme as any
    });

    console.log(`[THEME:UPDATE] userId: ${userId} theme: ${updated.theme}`);

    res.json({
      success: true,
      theme: updated.theme,
      user: {
        id: updated.user._id,
        displayName: updated.user.displayName,
        email: updated.user.email,
        theme: updated.theme,
        language: updated.language,
        experienceLevel: updated.user.experienceLevel,
        onboardingCompleted: updated.user.onboardingCompleted
      }
    });
  } catch (err: any) {
    res.status(500).json({ error: { message: err?.message || 'Failed to update theme' } });
  }
});


/**
 * PATCH /api/profile/settings - Update user theme & language preferences (PRD V40 Section 33 & 34)
 */
router.patch('/profile/settings', async (req: AuthenticatedRequest, res: Response) => {
  const userId = req.user?.id || (req.headers['x-user-id'] as string);
  if (!userId) {
    res.status(401).json({ error: { code: 'UNAUTHORIZED', message: 'Authentication required' } });
    return;
  }

  const { theme, language } = req.body || {};

  if (theme && !['LIGHT', 'DARK', 'NIGHT'].includes(String(theme).toUpperCase())) {
    res.status(400).json({ error: { message: `Invalid theme: ${theme}. Allowed: LIGHT, DARK, NIGHT` } });
    return;
  }

  if (language && !['EN', 'HI', 'HINGLISH', 'en', 'hi', 'hinglish'].includes(String(language))) {
    res.status(400).json({ error: { message: `Invalid language: ${language}. Allowed: en, hi, hinglish` } });
    return;
  }

  try {
    const updated = await updateUserSettings(userId, {
      theme: theme ? String(theme).toUpperCase() as any : undefined,
      language: language ? String(language).toLowerCase().trim() as any : undefined
    });

    console.log(`[SETTINGS:UPDATE] userId: ${userId} theme: ${updated.theme} language: ${updated.language}`);

    res.json({
      success: true,
      theme: updated.theme,
      language: updated.language,
      user: {
        id: updated.user._id,
        displayName: updated.user.displayName,
        email: updated.user.email,
        theme: updated.theme,
        language: updated.language,
        experienceLevel: updated.user.experienceLevel,
        onboardingCompleted: updated.user.onboardingCompleted
      }
    });
  } catch (err: any) {
    res.status(500).json({ error: { message: err?.message || 'Failed to update settings' } });
  }
});

export default router;

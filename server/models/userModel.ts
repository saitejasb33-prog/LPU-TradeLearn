import { getCollection } from '../db.ts';
import { invalidateUserDailyDrillForLevelChange } from './dailyDrillModel.ts';

export interface UserDocument {
  _id: string; // userId
  email: string;
  displayName: string;
  avatar?: string;
  authProvider: 'email' | 'google';
  providerUserId?: string;
  experienceLevel: 'BEGINNER' | 'INTERMEDIATE' | 'ADVANCED' | 'UNKNOWN' | null;
  onboardingCompleted: boolean;
  theme?: 'LIGHT' | 'DARK' | 'NIGHT';
  language?: 'en' | 'hi' | 'hinglish' | 'EN' | 'HI' | 'HINGLISH';
  createdAt: string;
  updatedAt: string;
  lastLoginAt: string;
}

export interface AuthIdentityDocument {
  provider: 'email' | 'google';
  providerUserId: string;
  userId: string;
  createdAt: string;
}

export interface UserLevelHistoryDocument {
  userId: string;
  fromLevel: 'BEGINNER' | 'INTERMEDIATE' | 'ADVANCED' | 'UNKNOWN' | null;
  toLevel: 'BEGINNER' | 'INTERMEDIATE' | 'ADVANCED';
  changedAt: string;
  source: 'ONBOARDING' | 'PROFILE_SETTINGS' | 'DIAGNOSTIC' | 'ADMIN';
}

export async function initUserCollection() {
  try {
    const usersCol = await getCollection('users');
    await usersCol.createIndex({ email: 1 }, { unique: true });
    await usersCol.createIndex({ _id: 1 }, { unique: true });

    const identitiesCol = await getCollection('authIdentities');
    await identitiesCol.createIndex({ provider: 1, providerUserId: 1 }, { unique: true });
    await identitiesCol.createIndex({ userId: 1 });

    const historyCol = await getCollection('userLevelHistory');
    await historyCol.createIndex({ userId: 1, changedAt: -1 });
  } catch (err) {
    console.error('[UserModel] Error initializing user indexes:', err);
  }
}

export async function findUserById(userId: string): Promise<UserDocument | null> {
  const col = await getCollection('users');
  return await col.findOne({ _id: userId });
}

export async function findUserByEmail(email: string): Promise<UserDocument | null> {
  const col = await getCollection('users');
  const cleanEmail = email.trim().toLowerCase();
  return await col.findOne({ email: cleanEmail });
}

export async function createEmailUser(name: string, email: string): Promise<UserDocument> {
  const col = await getCollection('users');
  const identitiesCol = await getCollection('authIdentities');
  const cleanEmail = email.trim().toLowerCase();
  const existing = await col.findOne({ email: cleanEmail });
  if (existing) {
    return existing;
  }

  const now = new Date().toISOString();
  const userId = `usr_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`;
  const newUser: UserDocument = {
    _id: userId,
    email: cleanEmail,
    displayName: name.trim() || cleanEmail.split('@')[0] || 'Trader',
    authProvider: 'email',
    providerUserId: cleanEmail,
    experienceLevel: null,
    onboardingCompleted: false,
    theme: 'DARK',
    language: 'en',
    createdAt: now,
    updatedAt: now,
    lastLoginAt: now
  };

  await col.insertOne(newUser);
  await identitiesCol.insertOne({
    provider: 'email',
    providerUserId: cleanEmail,
    userId,
    createdAt: now
  });

  return newUser;
}

export async function loginEmailUser(email: string): Promise<UserDocument> {
  const col = await getCollection('users');
  const cleanEmail = email.trim().toLowerCase();
  let user = await col.findOne({ email: cleanEmail });

  const now = new Date().toISOString();
  if (user) {
    // Existing user: update last login timestamp only, DO NOT touch onboardingCompleted or experienceLevel
    await col.updateOne({ _id: user._id }, { $set: { lastLoginAt: now } });
    user.lastLoginAt = now;
    return user;
  }

  // If user does not exist at all, create new user
  return await createEmailUser(cleanEmail.split('@')[0] || 'Trader', cleanEmail);
}

export async function findOrCreateGoogleUser(googleUser: {
  googleId: string;
  email: string;
  name: string;
  avatar?: string;
}): Promise<{ user: UserDocument; isNewUser: boolean }> {
  const usersCol = await getCollection('users');
  const identitiesCol = await getCollection('authIdentities');
  const cleanEmail = googleUser.email.trim().toLowerCase();
  const now = new Date().toISOString();

  // 1. Check if identity already exists by googleId
  const identity = await identitiesCol.findOne({
    provider: 'google',
    providerUserId: googleUser.googleId
  });

  if (identity) {
    const existingUser = await usersCol.findOne({ _id: identity.userId });
    if (existingUser) {
      await usersCol.updateOne({ _id: existingUser._id }, { $set: { lastLoginAt: now } });
      existingUser.lastLoginAt = now;
      return { user: existingUser, isNewUser: false };
    }
  }

  // 2. Check if user already exists by email
  const existingByEmail = await usersCol.findOne({ email: cleanEmail });
  if (existingByEmail) {
    // Link google identity to existing email account
    await identitiesCol.updateOne(
      { provider: 'google', providerUserId: googleUser.googleId },
      { $set: { provider: 'google', providerUserId: googleUser.googleId, userId: existingByEmail._id, createdAt: now } },
      { upsert: true }
    );
    await usersCol.updateOne({ _id: existingByEmail._id }, { $set: { lastLoginAt: now } });
    existingByEmail.lastLoginAt = now;
    return { user: existingByEmail, isNewUser: false };
  }

  // 3. Brand new Google user
  const userId = `usr_g_${googleUser.googleId.slice(0, 10)}_${Date.now().toString().slice(-4)}`;
  const newUser: UserDocument = {
    _id: userId,
    email: cleanEmail,
    displayName: googleUser.name || cleanEmail.split('@')[0] || 'Trader',
    avatar: googleUser.avatar,
    authProvider: 'google',
    providerUserId: googleUser.googleId,
    experienceLevel: null,
    onboardingCompleted: false,
    theme: 'DARK',
    language: 'en',
    createdAt: now,
    updatedAt: now,
    lastLoginAt: now
  };

  await usersCol.insertOne(newUser);
  await identitiesCol.insertOne({
    provider: 'google',
    providerUserId: googleUser.googleId,
    userId,
    createdAt: now
  });

  return { user: newUser, isNewUser: true };
}

export async function completeUserOnboarding(
  userId: string,
  experienceLevel: 'BEGINNER' | 'INTERMEDIATE' | 'ADVANCED' | 'UNKNOWN'
): Promise<UserDocument> {
  const col = await getCollection('users');
  const now = new Date().toISOString();

  let user = await col.findOne({ _id: userId });
  if (!user) {
    // If user document not found by _id, check if userId matches email
    user = await col.findOne({ email: userId });
  }

  if (!user) {
    throw new Error(`User not found for onboarding completion: ${userId}`);
  }

  await col.updateOne(
    { _id: user._id },
    {
      $set: {
        experienceLevel,
        onboardingCompleted: true,
        updatedAt: now
      }
    }
  );

  user.experienceLevel = experienceLevel;
  user.onboardingCompleted = true;
  user.updatedAt = now;
  return user;
}

export async function updateUserDisplayName(userId: string, displayName: string): Promise<UserDocument | null> {
  const col = await getCollection('users');
  const now = new Date().toISOString();
  await col.updateOne({ _id: userId }, { $set: { displayName: displayName.trim(), updatedAt: now } });
  return await col.findOne({ _id: userId });
}

export async function changeUserExperienceLevel(
  userId: string,
  newLevel: 'BEGINNER' | 'INTERMEDIATE' | 'ADVANCED',
  source: 'ONBOARDING' | 'PROFILE_SETTINGS' | 'DIAGNOSTIC' | 'ADMIN' = 'PROFILE_SETTINGS'
): Promise<{ user: UserDocument; previousLevel: string | null }> {
  const col = await getCollection('users');
  const historyCol = await getCollection('userLevelHistory');
  const now = new Date().toISOString();

  let user = await col.findOne({ _id: userId });
  if (!user) {
    user = await col.findOne({ email: userId });
  }

  if (!user) {
    throw new Error(`User not found for level change: ${userId}`);
  }

  const fromLevel = user.experienceLevel;

  await col.updateOne(
    { _id: user._id },
    {
      $set: {
        experienceLevel: newLevel,
        onboardingCompleted: true,
        updatedAt: now
      }
    }
  );

  await historyCol.insertOne({
    userId: user._id,
    fromLevel: fromLevel || null,
    toLevel: newLevel,
    changedAt: now,
    source
  });

  user.experienceLevel = newLevel;
  user.onboardingCompleted = true;
  user.updatedAt = now;

  // Invalidate any active today's drill belonging to old level (PRD V34 Section 14)
  await invalidateUserDailyDrillForLevelChange(user._id, newLevel);

  return { user, previousLevel: fromLevel || null };
}

export async function getUserLevelHistory(userId: string): Promise<UserLevelHistoryDocument[]> {
  const historyCol = await getCollection('userLevelHistory');
  const cursor: any = await historyCol.find({ userId });
  if (typeof cursor.sort === 'function') {
    cursor.sort({ changedAt: -1 });
  }
  const items = await cursor.toArray();
  return items.sort((a: any, b: any) => (b.changedAt || '').localeCompare(a.changedAt || ''));
}

/**
 * TRADEMASTER V40 & V41: Authoritative User Settings (Theme & Language)
 */
export async function getUserSettings(userId: string): Promise<{
  theme: 'LIGHT' | 'DARK' | 'NIGHT';
  language: 'en' | 'hi' | 'hinglish';
  experienceLevel: 'BEGINNER' | 'INTERMEDIATE' | 'ADVANCED' | 'UNKNOWN' | null;
}> {
  const col = await getCollection('users');
  let user = await col.findOne({ _id: userId });
  if (!user) {
    user = await col.findOne({ email: userId });
  }

  const rawLang = user?.language ? String(user.language).toLowerCase().trim() : 'en';
  const validLang = (['en', 'hi', 'hinglish'].includes(rawLang) ? rawLang : 'en') as 'en' | 'hi' | 'hinglish';

  return {
    theme: user?.theme || 'DARK',
    language: validLang,
    experienceLevel: user?.experienceLevel || null
  };
}

export async function updateUserSettings(
  userId: string,
  settings: {
    theme?: string;
    language?: string;
  }
): Promise<{
  user: UserDocument;
  theme: 'LIGHT' | 'DARK' | 'NIGHT';
  language: 'en' | 'hi' | 'hinglish';
}> {
  if (!userId || !userId.trim()) {
    throw new Error('Valid userId is required');
  }

  const col = await getCollection('users');
  const now = new Date().toISOString();

  let user = await col.findOne({ _id: userId });
  if (!user) {
    user = await col.findOne({ email: userId });
  }

  if (!user) {
    throw new Error(`User not found for updating settings: ${userId}`);
  }

  const updates: any = { updatedAt: now };

  if (settings.theme) {
    const cleanTheme = settings.theme.toUpperCase();
    if (!['LIGHT', 'DARK', 'NIGHT'].includes(cleanTheme)) {
      throw new Error(`Invalid theme: ${settings.theme}. Allowed: LIGHT, DARK, NIGHT`);
    }
    updates.theme = cleanTheme;
    user.theme = cleanTheme as any;
  }

  if (settings.language) {
    const cleanLang = String(settings.language).toLowerCase().trim();
    if (!['en', 'hi', 'hinglish'].includes(cleanLang)) {
      throw new Error(`Invalid language: ${settings.language}. Allowed: en, hi, hinglish`);
    }
    updates.language = cleanLang;
    user.language = cleanLang as any;
  }

  await col.updateOne({ _id: user._id }, { $set: updates });

  const rawLang = user.language ? String(user.language).toLowerCase().trim() : 'en';
  const validLang = (['en', 'hi', 'hinglish'].includes(rawLang) ? rawLang : 'en') as 'en' | 'hi' | 'hinglish';

  return {
    user,
    theme: user.theme || 'DARK',
    language: validLang
  };
}

import { User, ExperienceLevel, AppTheme, AppLanguage } from '../types';

const API_BASE = '/api';

function getAuthHeaders(userId?: string): HeadersInit {
  const headers: Record<string, string> = {
    'Content-Type': 'application/json'
  };
  if (userId) {
    headers['x-user-id'] = userId;
    headers['Authorization'] = `Bearer ${userId}`;
  }
  return headers;
}

export interface AuthMeResponse {
  authenticated: boolean;
  isNewUser: boolean;
  onboardingCompleted: boolean;
  experienceLevel: ExperienceLevel | null;
  user: User | null;
}

export async function fetchCurrentUser(userId?: string): Promise<AuthMeResponse> {
  const res = await fetch(`${API_BASE}/auth/me`, {
    headers: getAuthHeaders(userId)
  });
  if (!res.ok) {
    throw new Error('Failed to verify session authentication');
  }
  return await res.json();
}

export async function apiLoginUser(email: string): Promise<{
  success: boolean;
  authenticated: boolean;
  isNewUser: boolean;
  onboardingCompleted: boolean;
  experienceLevel: ExperienceLevel | null;
  user: User;
}> {
  const res = await fetch(`${API_BASE}/auth/login`, {
    method: 'POST',
    headers: getAuthHeaders(),
    body: JSON.stringify({ email })
  });
  if (!res.ok) {
    const err = await res.json().catch(() => ({}));
    throw new Error(err?.error?.message || 'Login failed');
  }
  return await res.json();
}

export async function apiSignUpUser(name: string, email: string): Promise<{
  success: boolean;
  authenticated: boolean;
  isNewUser: boolean;
  onboardingCompleted: boolean;
  experienceLevel: ExperienceLevel | null;
  user: User;
}> {
  const res = await fetch(`${API_BASE}/auth/signup`, {
    method: 'POST',
    headers: getAuthHeaders(),
    body: JSON.stringify({ name, email })
  });
  if (!res.ok) {
    const err = await res.json().catch(() => ({}));
    throw new Error(err?.error?.message || 'Signup failed');
  }
  return await res.json();
}

export async function apiGoogleAuth(googleUser: {
  googleId: string;
  email: string;
  name: string;
  avatar?: string;
}): Promise<{
  success: boolean;
  authenticated: boolean;
  isNewUser: boolean;
  onboardingCompleted: boolean;
  experienceLevel: ExperienceLevel | null;
  user: User;
}> {
  const res = await fetch(`${API_BASE}/auth/google`, {
    method: 'POST',
    headers: getAuthHeaders(),
    body: JSON.stringify(googleUser)
  });
  if (!res.ok) {
    const err = await res.json().catch(() => ({}));
    throw new Error(err?.error?.message || 'Google authentication failed');
  }
  return await res.json();
}

export async function apiCompleteOnboarding(
  userId: string,
  experienceLevel: 'BEGINNER' | 'INTERMEDIATE' | 'ADVANCED' | 'UNKNOWN'
): Promise<{
  success: boolean;
  onboardingCompleted: boolean;
  experienceLevel: ExperienceLevel;
  user: User;
}> {
  const res = await fetch(`${API_BASE}/onboarding/complete`, {
    method: 'POST',
    headers: getAuthHeaders(userId),
    body: JSON.stringify({ userId, experienceLevel })
  });
  if (!res.ok) {
    const err = await res.json().catch(() => ({}));
    throw new Error(err?.error?.message || 'Failed to save onboarding');
  }
  return await res.json();
}

export async function apiUpdateExperienceLevel(
  userId: string,
  experienceLevel: 'BEGINNER' | 'INTERMEDIATE' | 'ADVANCED',
  source: string = 'PROFILE_SETTINGS'
): Promise<{
  success: boolean;
  experienceLevel: ExperienceLevel;
  previousLevel: string;
  user: User;
}> {
  const res = await fetch(`${API_BASE}/profile/experience-level`, {
    method: 'PATCH',
    headers: getAuthHeaders(userId),
    body: JSON.stringify({ userId, experienceLevel, source })
  });
  if (!res.ok) {
    const err = await res.json().catch(() => ({}));
    throw new Error(err?.error?.message || 'Failed to update experience level');
  }
  return await res.json();
}

export async function apiFetchLevelHistory(userId: string): Promise<any[]> {
  const res = await fetch(`${API_BASE}/profile/level-history`, {
    headers: getAuthHeaders(userId)
  });
  if (!res.ok) {
    return [];
  }
  const data = await res.json();
  return data.history || [];
}

export async function apiGetUserSettings(userId?: string): Promise<{
  success: boolean;
  theme: AppTheme;
  language: AppLanguage;
  experienceLevel: ExperienceLevel | null;
}> {
  const res = await fetch(`${API_BASE}/profile/settings`, {
    headers: getAuthHeaders(userId)
  });
  if (!res.ok) {
    throw new Error('Failed to fetch user settings');
  }
  return await res.json();
}

export async function apiUpdateUserSettings(
  settings: { theme?: AppTheme; language?: AppLanguage },
  userId?: string
): Promise<{
  success: boolean;
  theme: AppTheme;
  language: AppLanguage;
  user: User;
}> {
  const res = await fetch(`${API_BASE}/profile/settings`, {
    method: 'PATCH',
    headers: getAuthHeaders(userId),
    body: JSON.stringify(settings)
  });
  if (!res.ok) {
    const err = await res.json().catch(() => ({}));
    throw new Error(err?.error?.message || 'Failed to update user settings');
  }
  return await res.json();
}

export async function apiUpdateUserLanguage(
  language: AppLanguage | string,
  userId?: string
): Promise<{
  success: boolean;
  language: string;
  user: User;
}> {
  const cleanLang = String(language).toLowerCase().trim();
  const res = await fetch(`${API_BASE}/profile/language`, {
    method: 'PATCH',
    headers: getAuthHeaders(userId),
    body: JSON.stringify({ language: cleanLang })
  });
  if (!res.ok) {
    const err = await res.json().catch(() => ({}));
    throw new Error(err?.error?.message || 'Failed to update user language preference');
  }
  return await res.json();
}

export async function apiUpdateUserTheme(
  theme: AppTheme | string,
  userId?: string
): Promise<{
  success: boolean;
  theme: string;
  user: User;
}> {
  const cleanTheme = String(theme).toUpperCase().trim();
  const res = await fetch(`${API_BASE}/profile/theme`, {
    method: 'PATCH',
    headers: getAuthHeaders(userId),
    body: JSON.stringify({ theme: cleanTheme })
  });
  if (!res.ok) {
    const err = await res.json().catch(() => ({}));
    throw new Error(err?.error?.message || 'Failed to update user theme preference');
  }
  return await res.json();
}



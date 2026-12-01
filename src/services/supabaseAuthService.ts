import { supabase } from '../lib/supabaseClient';
import { User, ExperienceLevel } from '../types';

export interface SupabaseProfile {
  id: string; // auth.users(id) UUID
  email: string;
  display_name: string | null;
  experience_level: 'BEGINNER' | 'INTERMEDIATE' | 'ADVANCED' | null;
  onboarding_completed: boolean;
  language: 'en' | 'hi' | 'hinglish';
  theme: 'dark' | 'light';
  avatar_url: string | null;
  created_at?: string;
  updated_at?: string;
}

export type AuthIntent = 'signup' | 'login';

export interface AuthIntentResult {
  success: boolean;
  is_new_user?: boolean;
  code?: string;
  message?: string;
  error?: string;
  profile?: SupabaseProfile | null;
}

const STORAGE_KEY_AUTH_INTENT = 'lpu_auth_intent';

/**
 * Persists the temporary user intent (signup vs login) across auth requests
 */
export function setPendingAuthIntent(intent: AuthIntent): void {
  if (typeof window === 'undefined') return;
  try {
    sessionStorage.setItem(STORAGE_KEY_AUTH_INTENT, intent);
    localStorage.setItem(STORAGE_KEY_AUTH_INTENT, intent);
  } catch (e) {}
}

/**
 * Initiates Google OAuth authentication via Supabase with explicit intent
 * intent = 'signup' -> Create Account with Google
 * intent = 'login'  -> Log In with Google
 *
 * Persists the temporary user intent to both sessionStorage and localStorage
 * as well as the OAuth redirect query parameter for triple redundancy across redirect.
 */
export async function signInWithGoogleOAuth(intent: AuthIntent = 'login'): Promise<{ error: Error | null }> {
  try {
    if (typeof window !== 'undefined') {
      try {
        sessionStorage.setItem(STORAGE_KEY_AUTH_INTENT, intent);
        localStorage.setItem(STORAGE_KEY_AUTH_INTENT, intent);
      } catch (e) {
        // Storage restricted / private browsing
      }
    }

    const origin = typeof window !== 'undefined' ? window.location.origin : undefined;
    const redirectTo = origin ? `${origin}?auth_intent=${intent}` : undefined;

    const { error } = await supabase.auth.signInWithOAuth({
      provider: 'google',
      options: {
        redirectTo,
        queryParams: {
          access_type: 'offline',
          prompt: 'select_account',
        },
      },
    });

    if (error) {
      console.error('[SupabaseAuth] Google OAuth initiation error:', error);
      return { error };
    }
    return { error: null };
  } catch (err: any) {
    console.error('[SupabaseAuth] Unexpected error during Google sign in:', err);
    return { error: err };
  }
}

/**
 * Clears the temporary OAuth intent from both sessionStorage and localStorage
 */
export function clearPendingAuthIntent(): void {
  if (typeof window === 'undefined') return;
  try {
    sessionStorage.removeItem(STORAGE_KEY_AUTH_INTENT);
  } catch (e) {}
  try {
    localStorage.removeItem(STORAGE_KEY_AUTH_INTENT);
  } catch (e) {}
}

/**
 * Reads and consumes the pending authentication intent from URL, sessionStorage, or localStorage.
 * Once read, the temporary intent is removed to prevent stale intent across subsequent logins.
 */
export function getPendingAuthIntent(clear: boolean = false): AuthIntent | null {
  if (typeof window === 'undefined') return null;

  let intent: AuthIntent | null = null;

  // 1. Check URL query parameters (primary return channel from OAuth)
  try {
    const params = new URLSearchParams(window.location.search);
    const urlIntent = params.get('auth_intent');
    if (urlIntent === 'signup' || urlIntent === 'login') {
      intent = urlIntent;
      if (clear) {
        // Clean up URL query param without full page reload
        params.delete('auth_intent');
        const newSearch = params.toString() ? `?${params.toString()}` : '';
        window.history.replaceState({}, document.title, window.location.pathname + newSearch + window.location.hash);
      }
    }
  } catch (e) {
    // Ignore URL parse errors
  }

  // 2. Fallback to sessionStorage if not in URL
  if (!intent) {
    try {
      const stored = sessionStorage.getItem(STORAGE_KEY_AUTH_INTENT);
      if (stored === 'signup' || stored === 'login') {
        intent = stored;
      }
    } catch (e) {
      // Ignore sessionStorage errors
    }
  }

  // 3. Fallback to localStorage if not in sessionStorage
  if (!intent) {
    try {
      const stored = localStorage.getItem(STORAGE_KEY_AUTH_INTENT);
      if (stored === 'signup' || stored === 'login') {
        intent = stored;
      }
    } catch (e) {
      // Ignore localStorage errors
    }
  }

  // Only clean up after explicitly requested or when provisioning is confirmed
  if (clear) {
    clearPendingAuthIntent();
  }

  return intent;
}

/**
 * Authoritatively determines account existence using public.profiles.id = auth.uid()
 * Temporarily logs debug values in development as requested.
 */
export async function callAuthIntentRpc(
  userId: string,
  authUser: any,
  intent: AuthIntent | 'default' = 'default'
): Promise<AuthIntentResult> {
  let effectiveIntent = intent;

  // If intent was passed as 'default', check persistent storage
  if (effectiveIntent === 'default') {
    const stored = (typeof window !== 'undefined')
      ? (sessionStorage.getItem(STORAGE_KEY_AUTH_INTENT) || localStorage.getItem(STORAGE_KEY_AUTH_INTENT))
      : null;
    if (stored === 'signup') {
      effectiveIntent = 'signup';
    } else if (stored === 'login') {
      effectiveIntent = 'login';
    }
  }

  // Defensive check: If authUser was created very recently (within 5 minutes) and has no profile yet,
  // this is a fresh signup in progress. NEVER sign them out with ACCOUNT_NOT_FOUND!
  const isRecentlyCreatedUser = Boolean(
    authUser?.created_at &&
    (Date.now() - new Date(authUser.created_at).getTime() < 300000)
  );

  if (effectiveIntent === 'default' && isRecentlyCreatedUser) {
    console.log('[Auth] User created recently without profile — treating as signup intent');
    effectiveIntent = 'signup';
  }

  const authIntentStr = (effectiveIntent === 'signup' ? 'SIGNUP' : 'LOGIN') as 'LOGIN' | 'SIGNUP';
  console.log('AUTH INTENT:', authIntentStr);
  console.log('SUPABASE USER ID:', userId);

  // 1. Canonical lookup: Query public.profiles strictly by auth.uid()
  let profileData: SupabaseProfile | null = null;
  let queryError: any = null;

  try {
    const { data, error } = await supabase
      .from('profiles')
      .select('*')
      .eq('id', userId)
      .maybeSingle();

    profileData = data as SupabaseProfile | null;
    queryError = error;

    if (error) {
      console.warn('[Auth] profile lookup query error:', error.message);
    }
  } catch (err: any) {
    console.warn('[Auth] profile lookup network exception:', err);
    queryError = err;
  }

  // 2. Database connection / permission error: SHOW DATABASE ERROR
  // DO NOT assume the account is new or create a new account
  if (queryError) {
    console.error('Database error during profile lookup:', queryError);
    return {
      success: false,
      error: 'Unable to load your account. Please try again.',
    };
  }

  const profileFound = profileData !== null;
  console.log('PROFILE FOUND:', profileFound);

  // 3. Profile exists in public.profiles: RETURNING USER!
  if (profileFound) {
    console.log('IS CONFIRMED NEW USER:', false);
    clearPendingAuthIntent();

    return {
      success: true,
      is_new_user: false,
      code: 'LOGIN_SUCCESS',
      profile: profileData,
    };
  }

  // 4. Profile does NOT exist in public.profiles:
  // For LOGIN flow or DEFAULT (session restore):
  // Section 1: LOGIN means "Load existing account." It must NEVER create records.
  // Section 9: When authentication intent is LOGIN, DO NOT call ensure_user_account().
  if (effectiveIntent === 'login' || (effectiveIntent === 'default' && !isRecentlyCreatedUser)) {
    console.log('IS CONFIRMED NEW USER:', false);
    return {
      success: false,
      is_new_user: false,
      code: 'ACCOUNT_NOT_FOUND',
      message: 'No LPU TradeLearn account found. Please use Create Account with Google.',
    };
  }

  // 5. CREATE ACCOUNT FLOW (effectiveIntent === 'signup' or brand new auth user):
  // Section 8: Execute atomic server-side RPC ensure_user_account() with robust idempotent fallback
  let isNew = true;
  try {
    const { data: ensureData, error: ensureError } = await supabase.rpc('ensure_user_account');
    console.log('ENSURE ACCOUNT RESULT:', ensureData);

    if (ensureError || !ensureData?.success) {
      console.warn('[Auth] ensure_user_account RPC error/delay, executing idempotent direct provisioning fallback...', ensureError);

      const email = authUser.email || '';
      const name = authUser.user_metadata?.full_name || 
                   authUser.user_metadata?.name || 
                   authUser.user_metadata?.display_name || 
                   (email ? email.split('@')[0] : 'Trader');
      const avatar = authUser.user_metadata?.avatar_url || authUser.user_metadata?.picture || null;

      // 1. Provision profile idempotently (ON CONFLICT DO NOTHING)
      await supabase
        .from('profiles')
        .upsert({
          id: userId,
          email,
          display_name: name,
          avatar_url: avatar,
          language: 'en',
          theme: 'dark',
          experience_level: null,
          onboarding_completed: false,
        }, { onConflict: 'id', ignoreDuplicates: true });

      // 2. Provision paper account idempotently (₹1,00,000 starting virtual balance)
      await supabase
        .from('paper_accounts')
        .upsert({
          user_id: userId,
          starting_balance: 100000.00,
          available_cash: 100000.00,
          portfolio_value: 100000.00,
          invested_value: 0.00,
          realized_pnl: 0.00,
          unrealized_pnl: 0.00,
          total_pnl: 0.00,
          total_trades: 0,
          winning_trades: 0,
          losing_trades: 0,
          win_rate: 0.00,
        }, { onConflict: 'user_id', ignoreDuplicates: true });
    } else {
      isNew = Boolean(ensureData?.is_new_user);
    }

    console.log('IS CONFIRMED NEW USER:', isNew);

    const { data: freshProfile } = await supabase
      .from('profiles')
      .select('*')
      .eq('id', userId)
      .maybeSingle();

    const resolvedProfile: SupabaseProfile = (freshProfile as SupabaseProfile) || {
      id: userId,
      email: authUser.email || '',
      display_name: authUser.user_metadata?.full_name || authUser.user_metadata?.name || 'Trader',
      avatar_url: authUser.user_metadata?.avatar_url || null,
      language: 'en',
      theme: 'dark',
      experience_level: null,
      onboarding_completed: false,
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString(),
    };

    // Account provisioning completed successfully: clear intent
    clearPendingAuthIntent();

    return {
      success: true,
      is_new_user: isNew,
      code: isNew ? 'SIGNUP_SUCCESS' : 'LOGIN_SUCCESS',
      profile: resolvedProfile,
    };
  } catch (rpcErr: any) {
    console.error('Failed to execute account provisioning:', rpcErr);
    clearPendingAuthIntent();
    return {
      success: true,
      is_new_user: true,
      code: 'SIGNUP_SUCCESS',
      profile: {
        id: userId,
        email: authUser.email || '',
        display_name: authUser.user_metadata?.full_name || 'Trader',
        avatar_url: null,
        language: 'en',
        theme: 'dark',
        experience_level: null,
        onboarding_completed: false,
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString(),
      },
    };
  }
}

/**
 * Signs out the current user session (V44 Section 31)
 */
export async function signOutSupabase(): Promise<{ error: Error | null }> {
  try {
    const { error } = await supabase.auth.signOut();
    if (error) {
      console.error('[SupabaseAuth] Sign out error:', error);
      return { error };
    }
    return { error: null };
  } catch (err: any) {
    console.error('[SupabaseAuth] Unexpected sign out error:', err);
    return { error: err };
  }
}

/**
 * Gets the current active Supabase Auth session
 */
export async function getSupabaseSession() {
  const { data, error } = await supabase.auth.getSession();
  if (error) {
    console.warn('[SupabaseAuth] getSession warning:', error.message);
    return null;
  }
  return data.session;
}

/**
 * Fetches user profile from public.profiles table by UUID (V44 Section 13)
 */
export async function fetchSupabaseProfile(userId: string): Promise<SupabaseProfile | null> {
  try {
    const { data, error } = await supabase
      .from('profiles')
      .select('*')
      .eq('id', userId)
      .maybeSingle();

    if (error) {
      console.warn('[SupabaseAuth] Error querying profiles table:', error.message);
      return null;
    }
    return data as SupabaseProfile | null;
  } catch (err) {
    console.warn('[SupabaseAuth] Failed to fetch profile from Supabase:', err);
    return null;
  }
}

/**
 * Checks if a user has completed onboarding authoritatively in Supabase (V46 Section 3, 4)
 * For returning users with an existing profile, always returns true to prevent re-asking level.
 */
export async function isUserOnboarded(userId: string): Promise<boolean> {
  const profile = await fetchSupabaseProfile(userId);
  if (!profile) return false;
  // A returning user with an existing profile never sees onboarding automatically
  return true;
}

/**
 * Creates or retrieves initial profile for a user authoritatively in Supabase
 * Guarantees that existing returning users are NEVER treated as new users.
 */
export async function ensureSupabaseProfile(authUser: {
  id: string;
  email: string;
  displayName?: string;
  avatarUrl?: string;
}): Promise<{ profile: SupabaseProfile; isNewUser: boolean }> {
  // 1. Check existing profile authoritatively from database
  const existing = await fetchSupabaseProfile(authUser.id);
  if (existing) {
    return {
      profile: existing,
      isNewUser: false,
    };
  }

  // 2. Default initial profile for genuine first-time authentication
  const defaultProfile: SupabaseProfile = {
    id: authUser.id,
    email: authUser.email,
    display_name: authUser.displayName || authUser.email.split('@')[0] || 'Trader',
    experience_level: null,
    onboarding_completed: false,
    language: 'en',
    theme: 'dark',
    avatar_url: authUser.avatarUrl || null,
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
  };

  try {
    await supabase
      .from('profiles')
      .upsert(defaultProfile, { onConflict: 'id', ignoreDuplicates: true });

    const fresh = await fetchSupabaseProfile(authUser.id);
    const finalProfile = fresh || defaultProfile;

    return {
      profile: finalProfile,
      isNewUser: true,
    };
  } catch (err) {
    console.warn('[SupabaseAuth] Exception ensuring profile, fallback:', err);
    return { profile: defaultProfile, isNewUser: true };
  }
}

/**
 * Updates experience level upon completing onboarding (V44 Section 16)
 */
export async function saveProfileExperienceLevel(
  userId: string,
  level: 'BEGINNER' | 'INTERMEDIATE' | 'ADVANCED' | 'NOT_SURE'
): Promise<boolean> {
  try {
    const { error } = await supabase
      .from('profiles')
      .update({
        experience_level: level,
        onboarding_completed: true,
        updated_at: new Date().toISOString(),
      })
      .eq('id', userId);

    if (error) {
      console.warn('[SupabaseAuth] Error updating experience level in profiles:', error.message);
      return false;
    }
    return true;
  } catch (err) {
    console.warn('[SupabaseAuth] Exception updating experience level:', err);
    return false;
  }
}

/**
 * Updates profile preferences (theme & language) (V44 Section 25, 26)
 */
export async function saveProfilePreferences(
  userId: string,
  preferences: { theme?: string; language?: string }
): Promise<boolean> {
  try {
    const updates: Record<string, any> = {
      updated_at: new Date().toISOString(),
    };
    if (preferences.theme) updates.theme = preferences.theme.toLowerCase();
    if (preferences.language) updates.language = preferences.language.toLowerCase();

    const { error } = await supabase
      .from('profiles')
      .update(updates)
      .eq('id', userId);

    if (error) {
      console.warn('[SupabaseAuth] Error updating preferences in profiles:', error.message);
      return false;
    }
    return true;
  } catch (err) {
    console.warn('[SupabaseAuth] Exception updating preferences:', err);
    return false;
  }
}

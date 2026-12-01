import { supabase } from '../lib/supabaseClient';
import { setPendingAuthIntent } from './supabaseAuthService';

export interface EmailSignUpParams {
  email: string;
  name: string;
  password: string;
}

export interface EmailSignInParams {
  email: string;
  password: string;
}

export interface EmailAuthResult {
  success: boolean;
  error?: string;
  needsEmailVerification?: boolean;
  session?: any;
  user?: any;
}

export const GMAIL_ERROR_MESSAGE = 'Please use a valid Gmail address ending in @gmail.com.';

// In-flight mutex tracker to guarantee one click produces strictly one request
const inFlightRequests = new Set<string>();

/**
 * Normalizes email: trims surrounding whitespace and converts to lowercase.
 */
export function normalizeEmail(email: string): string {
  return (email || '').trim().toLowerCase();
}

/**
 * Validates that an email address ends strictly with @gmail.com (case-insensitively).
 * Rejects other providers (yahoo, outlook, etc.), malformed domains, and subdomains.
 */
export function isValidGmailAddress(email: string): boolean {
  const normalized = normalizeEmail(email);
  if (!normalized) return false;
  // RFC 5322 compatible local part followed strictly by @gmail.com
  const gmailRegex = /^[a-z0-9.!#$%&'*+/=?^_`{|}~-]+@gmail\.com$/;
  return gmailRegex.test(normalized);
}

/**
 * Safe diagnostic logging of Supabase auth responses.
 * Never logs passwords, user tokens, refresh tokens, or sensitive credential values.
 */
export function logSafeAuthDiagnostic(
  requestType: 'signup' | 'login' | 'password_reset',
  error: { code?: string; status?: number; message?: string } | null,
  context?: { emailDomain?: string }
): void {
  if (!error) return;
  console.warn(`[SupabaseAuth:${requestType}] Auth request error:`, {
    requestType,
    errorCode: error.code || 'UNKNOWN_CODE',
    httpStatus: error.status || 'UNKNOWN_STATUS',
    errorMessage: error.message || 'No message provided',
    emailDomain: context?.emailDomain,
  });
}

/**
 * Map Supabase error responses to clear, actionable messages.
 * Treats signup, login, and password-reset rate limits separately.
 * Does not invent an arbitrary wait duration if the server response does not specify one.
 */
export function mapAuthError(
  error: { message?: string; status?: number; code?: string } | null | string,
  requestType: 'signup' | 'login' | 'password_reset' = 'login'
): string {
  if (!error) return 'Authentication failed. Please try again.';

  const rawMessage = typeof error === 'string' ? error : (error.message || '');
  const m = rawMessage.toLowerCase();
  const code = (typeof error === 'object' && error?.code ? error.code : '').toLowerCase();
  const status = typeof error === 'object' && error?.status ? error.status : undefined;

  // Rate-limiting detection (HTTP 429, specific error codes, or rate-limit message)
  const isRateLimit =
    status === 429 ||
    code.includes('rate_limit') ||
    code.includes('over_email_send_rate_limit') ||
    code.includes('over_request_rate_limit') ||
    m.includes('rate limit') ||
    m.includes('too many requests') ||
    m.includes('security purposes');

  if (isRateLimit) {
    // If the server provides a specific duration (e.g., "once every 60 seconds"), reflect it accurately:
    if (m.includes('60 seconds')) {
      return 'For security purposes, you can only request this once every 60 seconds. Please wait before trying again.';
    }

    // Separate clear messaging per request type without inventing arbitrary durations
    if (requestType === 'signup') {
      return 'Sign-up email limit reached. Please wait for the security limit to reset before trying again, or continue with Google.';
    }
    if (requestType === 'password_reset') {
      return 'Password reset limit reached. Please wait for the security limit to reset before requesting another link.';
    }
    // login
    return 'Too many sign-in attempts. Please wait for the security limit to reset before trying again, or sign in with Google.';
  }

  // Standard authentication errors
  if (m.includes('email not confirmed')) {
    return 'Please verify your email address before signing in.';
  }
  if (m.includes('invalid login credentials') || m.includes('invalid password')) {
    return 'Incorrect email or password.';
  }
  if (m.includes('user already registered') || m.includes('already been registered')) {
    return 'An account with this email already exists. Please sign in.';
  }
  if (m.includes('email logins are disabled') || m.includes('provider is not enabled')) {
    return 'Email sign-in is not enabled yet. Please use Google to sign in.';
  }
  if (m.includes('password should be')) {
    return 'Password must be at least 8 characters.';
  }
  if (m.includes('unable to validate email')) {
    return 'Please enter a valid email address.';
  }

  return rawMessage || 'Authentication failed. Please try again.';
}

/**
 * Sign up with email/password using Supabase Auth.
 * Pre-validates Gmail address, locks against duplicate submissions, and logs safely.
 */
export async function signUpWithEmail(params: EmailSignUpParams): Promise<EmailAuthResult> {
  const normalizedEmail = normalizeEmail(params.email);
  if (!isValidGmailAddress(normalizedEmail)) {
    return { success: false, error: GMAIL_ERROR_MESSAGE };
  }

  // Duplicate submission guard (in-flight locking)
  const reqKey = `signup:${normalizedEmail}`;
  if (inFlightRequests.has(reqKey)) {
    return { success: false, error: 'A registration request is already in progress. Please wait.' };
  }
  inFlightRequests.add(reqKey);

  // Set pending signup intent so profile provisioning proceeds on session hydration
  setPendingAuthIntent('signup');

  try {
    const { data, error } = await supabase.auth.signUp({
      email: normalizedEmail,
      password: params.password,
      options: {
        data: {
          full_name: params.name.trim(),
          display_name: params.name.trim(),
        },
      },
    });

    if (error) {
      logSafeAuthDiagnostic('signup', error, { emailDomain: normalizedEmail.split('@')[1] });
      return { success: false, error: mapAuthError(error, 'signup') };
    }

    // If user is created but session is null, email confirmation is required by Supabase
    const session = data?.session || null;
    const user = data?.user || null;
    const needsVerification = Boolean(user && !session);
    return {
      success: true,
      needsEmailVerification: needsVerification,
      session,
      user,
    };
  } catch (err: any) {
    const errorObj = { message: err?.message || 'Sign up exception', status: err?.status };
    logSafeAuthDiagnostic('signup', errorObj);
    return { success: false, error: mapAuthError(errorObj, 'signup') };
  } finally {
    inFlightRequests.delete(reqKey);
  }
}

/**
 * Sign in with email/password using Supabase Auth.
 * Pre-validates Gmail address, locks against duplicate submissions, and logs safely.
 */
export async function signInWithEmail(params: EmailSignInParams): Promise<EmailAuthResult> {
  const normalizedEmail = normalizeEmail(params.email);
  if (!isValidGmailAddress(normalizedEmail)) {
    return { success: false, error: GMAIL_ERROR_MESSAGE };
  }

  // Duplicate submission guard (in-flight locking)
  const reqKey = `login:${normalizedEmail}`;
  if (inFlightRequests.has(reqKey)) {
    return { success: false, error: 'A sign-in request is already in progress. Please wait.' };
  }
  inFlightRequests.add(reqKey);

  // Set pending login intent
  setPendingAuthIntent('login');

  try {
    const { data, error } = await supabase.auth.signInWithPassword({
      email: normalizedEmail,
      password: params.password,
    });

    if (error) {
      logSafeAuthDiagnostic('login', error, { emailDomain: normalizedEmail.split('@')[1] });
      return { success: false, error: mapAuthError(error, 'login') };
    }

    return {
      success: true,
      session: data?.session || null,
      user: data?.user || null,
    };
  } catch (err: any) {
    const errorObj = { message: err?.message || 'Sign in exception', status: err?.status };
    logSafeAuthDiagnostic('login', errorObj);
    return { success: false, error: mapAuthError(errorObj, 'login') };
  } finally {
    inFlightRequests.delete(reqKey);
  }
}

/**
 * Send password reset email using Supabase Auth.
 * Pre-validates Gmail address, locks against duplicate submissions, and logs safely.
 */
export async function sendPasswordReset(email: string): Promise<EmailAuthResult> {
  const normalizedEmail = normalizeEmail(email);
  if (!isValidGmailAddress(normalizedEmail)) {
    return { success: false, error: GMAIL_ERROR_MESSAGE };
  }

  // Duplicate submission guard (in-flight locking)
  const reqKey = `reset:${normalizedEmail}`;
  if (inFlightRequests.has(reqKey)) {
    return { success: false, error: 'A password reset request is already in progress. Please wait.' };
  }
  inFlightRequests.add(reqKey);

  try {
    const origin = typeof window !== 'undefined' ? window.location.origin : '';
    const { error } = await supabase.auth.resetPasswordForEmail(
      normalizedEmail,
      { redirectTo: `${origin}/reset-password` }
    );

    if (error) {
      logSafeAuthDiagnostic('password_reset', error, { emailDomain: normalizedEmail.split('@')[1] });
      return { success: false, error: mapAuthError(error, 'password_reset') };
    }

    return { success: true };
  } catch (err: any) {
    const errorObj = { message: err?.message || 'Password reset exception', status: err?.status };
    logSafeAuthDiagnostic('password_reset', errorObj);
    return { success: false, error: mapAuthError(errorObj, 'password_reset') };
  } finally {
    inFlightRequests.delete(reqKey);
  }
}

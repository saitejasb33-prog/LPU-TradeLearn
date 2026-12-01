/**
 * Google Identity Services (GIS) OAuth 2.0 / OpenID Connect Integration
 * TRADEMASTER PRD V17.0
 * 
 * Provides real Google account selection, token validation, and verified profile hydration.
 * NEVER creates fake or mock Google accounts.
 */

export interface GoogleUserProfile {
  sub: string;
  email: string;
  email_verified: boolean;
  name: string;
  picture?: string;
  given_name?: string;
  family_name?: string;
}

const STORAGE_KEY_CLIENT_ID = 'trademaster_custom_google_client_id';

export const DEFAULT_GOOGLE_CLIENT_ID = '541877451140-5dpa4umqnj0q2aq936nssc3dufj988us.apps.googleusercontent.com';

/**
 * Retrieves configured Google Client ID from environment or user-configured storage
 */
export function getGoogleClientId(): string {
  const envId = (import.meta.env.VITE_GOOGLE_CLIENT_ID || '').trim();
  if (envId && envId !== 'YOUR_GOOGLE_CLIENT_ID_HERE') {
    return envId;
  }
  const customId = (localStorage.getItem(STORAGE_KEY_CLIENT_ID) || '').trim();
  if (customId) {
    return customId;
  }
  return DEFAULT_GOOGLE_CLIENT_ID;
}

/**
 * Allows user/developer to set or update Google Client ID in local storage
 */
export function saveGoogleClientId(clientId: string): void {
  if (clientId && clientId.trim()) {
    localStorage.setItem(STORAGE_KEY_CLIENT_ID, clientId.trim());
  } else {
    localStorage.removeItem(STORAGE_KEY_CLIENT_ID);
  }
}

/**
 * Returns true if a valid Google Client ID is configured
 */
export function isGoogleClientConfigured(): boolean {
  const id = getGoogleClientId();
  return Boolean(id && id.length > 10 && id.includes('.apps.googleusercontent.com'));
}

/**
 * Ensures Google Identity Services (GIS) SDK is loaded
 */
export function loadGoogleGsiScript(): Promise<void> {
  return new Promise((resolve, reject) => {
    if (typeof window !== 'undefined' && (window as any).google?.accounts) {
      resolve();
      return;
    }

    // Check if script tag already exists
    const existingScript = document.querySelector('script[src*="accounts.google.com/gsi/client"]');
    if (existingScript) {
      existingScript.addEventListener('load', () => resolve());
      existingScript.addEventListener('error', () => reject(new Error('Failed to load Google SDK')));
      return;
    }

    const script = document.createElement('script');
    script.src = 'https://accounts.google.com/gsi/client';
    script.async = true;
    script.defer = true;
    script.onload = () => resolve();
    script.onerror = () => reject(new Error('Failed to load Google SDK'));
    document.head.appendChild(script);
  });
}

/**
 * Initiates Google Official OAuth 2.0 Account Chooser Popup.
 * Returns verified Google profile details upon successful selection and authorization.
 */
export async function authenticateWithGoogle(): Promise<GoogleUserProfile> {
  await loadGoogleGsiScript();

  const clientId = getGoogleClientId();
  if (!clientId) {
    throw new Error('GOOGLE_CLIENT_NOT_CONFIGURED');
  }

  const google = (window as any).google;
  if (!google?.accounts?.oauth2) {
    throw new Error('Google Identity Services SDK is not initialized.');
  }

  return new Promise<GoogleUserProfile>((resolve, reject) => {
    let hasCompleted = false;

    try {
      const client = google.accounts.oauth2.initTokenClient({
        client_id: clientId,
        scope: 'openid email profile',
        prompt: 'select_account', // Forces Google official account selection screen (PRD V17.0 Section 5, 6, 23)
        callback: async (tokenResponse: any) => {
          hasCompleted = true;
          if (!tokenResponse || tokenResponse.error) {
            reject(new Error(tokenResponse?.error || 'Google sign-in was not authorized.'));
            return;
          }

          try {
            // Fetch verified userinfo directly from Google OpenID endpoint (PRD V17.0 Section 7, 12)
            const response = await fetch('https://www.googleapis.com/oauth2/v3/userinfo', {
              headers: {
                Authorization: `Bearer ${tokenResponse.access_token}`,
              },
            });

            if (!response.ok) {
              throw new Error(`Google token validation failed: ${response.statusText}`);
            }

            const profile: GoogleUserProfile = await response.json();
            
            if (!profile.sub || !profile.email) {
              throw new Error('Google did not return essential user identity.');
            }

            resolve(profile);
          } catch (err: any) {
            reject(new Error(err?.message || 'Failed to verify Google user token.'));
          }
        },
        error_callback: (error: any) => {
          hasCompleted = true;
          reject(new Error(error?.message || 'Google account selection was closed or failed.'));
        }
      });

      // Launch Google's official account selection window
      client.requestAccessToken({ prompt: 'select_account' });

    } catch (err: any) {
      reject(err);
    }
  });
}

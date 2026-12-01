import React, { useState, useRef } from 'react';
import { Eye, EyeOff, ArrowLeft, AlertCircle, Loader2 } from 'lucide-react';
import { signInWithEmail, isValidGmailAddress, GMAIL_ERROR_MESSAGE, normalizeEmail } from '../../services/emailAuthService';
import { signInWithGoogleOAuth } from '../../services/supabaseAuthService';
import { BrandLogo } from '../common/BrandLogo';

interface LoginPageProps {
  onNavigateSignup: () => void;
  onNavigateHome: () => void;
  onNavigateForgotPassword: () => void;
  onGoogleLogin: () => void;
  onSuccess: (session?: any) => Promise<void> | void;
}

// Google G SVG icon
const GoogleIcon = () => (
  <svg className="w-5 h-5 flex-shrink-0" viewBox="0 0 24 24">
    <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
    <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
    <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z" />
    <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z" />
  </svg>
);

export const LoginPage: React.FC<LoginPageProps> = ({
  onNavigateSignup,
  onNavigateHome,
  onNavigateForgotPassword,
  onSuccess,
}) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isGoogleLoading, setIsGoogleLoading] = useState(false);
  const isSubmittingRef = useRef(false);
  const isGoogleLoadingRef = useRef(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (isSubmittingRef.current || isSubmitting) return;

    setError(null);
    const normalized = normalizeEmail(email);
    if (!normalized || !isValidGmailAddress(normalized)) {
      setError(GMAIL_ERROR_MESSAGE);
      return;
    }
    if (!password) {
      setError('Please enter your password.');
      return;
    }

    isSubmittingRef.current = true;
    setIsSubmitting(true);
    try {
      const result = await signInWithEmail({ email: normalized, password });
      if (!result.success) {
        setError(result.error || 'Sign in failed. Please try again.');
        return;
      }
      await onSuccess(result.session);
    } catch (err: any) {
      setError(err?.message || 'Sign in failed. Please try again.');
    } finally {
      isSubmittingRef.current = false;
      setIsSubmitting(false);
    }
  };

  const handleGoogleLogin = async () => {
    if (isGoogleLoadingRef.current || isGoogleLoading) return;
    isGoogleLoadingRef.current = true;
    setIsGoogleLoading(true);
    setError(null);
    try {
      const { error: oauthError } = await signInWithGoogleOAuth('login');
      if (oauthError) {
        setError('Google sign-in was unsuccessful. Please try again.');
      }
    } catch {
      setError('Google sign-in was unsuccessful. Please try again.');
    } finally {
      isGoogleLoadingRef.current = false;
      setIsGoogleLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 flex flex-col">
      {/* Top bar */}
      <div className="border-b border-slate-800/60 px-4 sm:px-8 py-4 flex items-center justify-between">
        <button onClick={onNavigateHome} className="flex items-center gap-1.5 text-sm text-slate-400 hover:text-white transition">
          <ArrowLeft className="w-4 h-4" /> Back
        </button>
        <BrandLogo size="sm" />
        <div className="w-16" />
      </div>

      {/* Main content */}
      <div className="flex-1 flex items-center justify-center px-4 py-10">
        <div className="w-full max-w-md">
          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-8 shadow-2xl">
            {/* Heading */}
            <div className="text-center mb-6">
              <h1 className="text-2xl font-bold text-white mb-1">Welcome back</h1>
              <p className="text-slate-400 text-sm">Sign in to your paper trading account.</p>
            </div>

            {/* Google button */}
            <button
              type="button"
              onClick={handleGoogleLogin}
              disabled={isGoogleLoading || isSubmitting}
              className="w-full flex items-center justify-center gap-3 py-3 px-4 bg-white hover:bg-slate-100 text-slate-900 font-semibold text-sm rounded-xl border border-slate-200 transition disabled:opacity-60 disabled:cursor-not-allowed mb-5 shadow-sm"
            >
              {isGoogleLoading ? (
                <><Loader2 className="w-4 h-4 animate-spin" /><span>Connecting...</span></>
              ) : (
                <><GoogleIcon /><span>Continue with Google</span></>
              )}
            </button>

            {/* Divider */}
            <div className="flex items-center gap-3 mb-5">
              <div className="flex-1 h-px bg-slate-700" />
              <span className="text-slate-500 text-xs font-medium">or</span>
              <div className="flex-1 h-px bg-slate-700" />
            </div>

            {/* Error banner */}
            {error && (
              <div className="mb-4 flex items-start gap-2.5 px-3.5 py-3 rounded-xl bg-red-500/10 border border-red-500/30 text-red-300 text-sm animate-fadeIn">
                <AlertCircle className="w-4 h-4 mt-0.5 flex-shrink-0 text-red-400" />
                <span>{error}</span>
              </div>
            )}

            {/* Form */}
            <form onSubmit={handleSubmit} noValidate className="space-y-4">
              {/* Email */}
              <div>
                <div className="flex items-center justify-between mb-1.5">
                  <label className="block text-slate-300 text-sm font-medium">Gmail Address</label>
                  <span className="text-[11px] text-emerald-400 font-mono">@gmail.com</span>
                </div>
                <input
                  type="email"
                  value={email}
                  onChange={e => setEmail(e.target.value)}
                  placeholder="you@gmail.com"
                  autoComplete="email"
                  className="w-full bg-slate-800 border border-slate-700 rounded-xl px-4 py-3 text-white placeholder-slate-500 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500/50 focus:border-emerald-500 transition"
                />
              </div>

              {/* Password */}
              <div>
                <div className="flex items-center justify-between mb-1.5">
                  <label className="text-slate-300 text-sm font-medium">Password</label>
                  <button
                    type="button"
                    onClick={onNavigateForgotPassword}
                    className="text-emerald-400 hover:text-emerald-300 text-xs transition"
                  >
                    Forgot password?
                  </button>
                </div>
                <div className="relative">
                  <input
                    type={showPassword ? 'text' : 'password'}
                    value={password}
                    onChange={e => setPassword(e.target.value)}
                    placeholder="Your password"
                    autoComplete="current-password"
                    className="w-full bg-slate-800 border border-slate-700 rounded-xl px-4 py-3 pr-10 text-white placeholder-slate-500 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500/50 focus:border-emerald-500 transition"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(p => !p)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-200 transition"
                    tabIndex={-1}
                  >
                    {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
              </div>

              {/* Submit */}
              <button
                type="submit"
                disabled={isSubmitting || isGoogleLoading}
                className="w-full py-3 px-4 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold text-sm transition disabled:opacity-60 disabled:cursor-not-allowed flex items-center justify-center gap-2 mt-2"
              >
                {isSubmitting ? (
                  <><Loader2 className="w-4 h-4 animate-spin" /><span>Signing in...</span></>
                ) : (
                  'Sign In'
                )}
              </button>
            </form>

            {/* Sign up link */}
            <p className="text-center text-slate-400 text-sm mt-5">
              Don&apos;t have an account?{' '}
              <button onClick={onNavigateSignup} className="text-emerald-400 hover:text-emerald-300 font-medium transition">
                Create one
              </button>
            </p>
          </div>
        </div>
      </div>

      {/* Footer */}
      <div className="text-center py-4 text-xs text-slate-600">
        Virtual Money Only &bull; Paper Trading &bull; Not Financial Advice
      </div>
    </div>
  );
};

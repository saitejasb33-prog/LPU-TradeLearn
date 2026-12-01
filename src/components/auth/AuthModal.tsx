import React, { useState, useEffect, useRef } from 'react';
import { X, AlertCircle, Loader2, Globe, ShieldAlert, Eye, EyeOff, CheckCircle2 } from 'lucide-react';
import { useTradeStore } from '../../store/tradeStore';
import { useAppPreferences } from '../../context/ThemeLanguageContext';
import { BrandLogo } from '../common/BrandLogo';
import { signInWithGoogleOAuth } from '../../services/supabaseAuthService';
import { signUpWithEmail, signInWithEmail, sendPasswordReset, isValidGmailAddress, GMAIL_ERROR_MESSAGE, normalizeEmail } from '../../services/emailAuthService';

interface AuthModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialMode?: 'login' | 'signup';
  onAuthSuccess?: (isNewUser: boolean) => void;
}

const GoogleIcon = () => (
  <svg className="w-4 h-4 flex-shrink-0" viewBox="0 0 24 24">
    <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
    <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
    <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z" />
    <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z" />
  </svg>
);

export const AuthModal: React.FC<AuthModalProps> = ({
  isOpen,
  onClose,
  initialMode = 'login',
  onAuthSuccess
}) => {
  const store = useTradeStore();
  const { language, setLanguage } = useAppPreferences();

  const [mode, setMode] = useState<'signup' | 'login' | 'forgot'>(initialMode);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [tosChecked, setTosChecked] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isGoogleLoading, setIsGoogleLoading] = useState(false);
  const isSubmittingRef = useRef(false);
  const isGoogleLoadingRef = useRef(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [verificationSent, setVerificationSent] = useState(false);
  const [resetSent, setResetSent] = useState(false);

  useEffect(() => {
    setMode(initialMode);
    setErrorMessage(store.authError || null);
    setVerificationSent(false);
    setResetSent(false);
  }, [initialMode, isOpen, store.authError]);

  if (!isOpen) return null;

  const handleContinueWithGoogle = async () => {
    if (isGoogleLoadingRef.current || isGoogleLoading) return;
    isGoogleLoadingRef.current = true;
    setIsGoogleLoading(true);
    setErrorMessage(null);
    store.authError = null;

    try {
      const intent = mode === 'signup' ? 'signup' : 'login';
      const { error } = await signInWithGoogleOAuth(intent);
      if (error) {
        setErrorMessage('Google sign-in was unsuccessful. Please try again.');
      }
    } catch {
      setErrorMessage('Google sign-in was unsuccessful. Please try again.');
    } finally {
      isGoogleLoadingRef.current = false;
      setIsGoogleLoading(false);
    }
  };

  const handleEmailSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (isSubmittingRef.current || isSubmitting) return;

    setErrorMessage(null);
    const normalizedEmail = normalizeEmail(email);

    if (mode === 'forgot') {
      if (!normalizedEmail || !isValidGmailAddress(normalizedEmail)) {
        setErrorMessage(GMAIL_ERROR_MESSAGE);
        return;
      }
      isSubmittingRef.current = true;
      setIsSubmitting(true);
      try {
        const res = await sendPasswordReset(normalizedEmail);
        if (!res.success) {
          setErrorMessage(res.error || 'Failed to send reset link.');
          return;
        }
        setResetSent(true);
      } finally {
        isSubmittingRef.current = false;
        setIsSubmitting(false);
      }
      return;
    }

    if (!normalizedEmail || !isValidGmailAddress(normalizedEmail)) {
      setErrorMessage(GMAIL_ERROR_MESSAGE);
      return;
    }
    if (!password) {
      setErrorMessage('Please enter your password.');
      return;
    }

    if (mode === 'signup') {
      if (!name.trim() || name.trim().length < 2) {
        setErrorMessage('Full name must be at least 2 characters.');
        return;
      }
      if (password.length < 8) {
        setErrorMessage('Password must be at least 8 characters.');
        return;
      }
      if (password !== confirmPassword) {
        setErrorMessage('Passwords do not match.');
        return;
      }
      if (!tosChecked) {
        setErrorMessage('Please accept the Terms of Service & Privacy Policy.');
        return;
      }

      isSubmittingRef.current = true;
      setIsSubmitting(true);
      try {
        const res = await signUpWithEmail({ email: normalizedEmail, name: name.trim(), password });
        if (!res.success) {
          setErrorMessage(res.error || 'Sign up failed. Please try again.');
          return;
        }

        if (res.needsEmailVerification) {
          setVerificationSent(true);
        } else {
          if (onAuthSuccess) onAuthSuccess(true);
          onClose();
        }
      } finally {
        isSubmittingRef.current = false;
        setIsSubmitting(false);
      }
    } else {
      // login
      isSubmittingRef.current = true;
      setIsSubmitting(true);
      try {
        const res = await signInWithEmail({ email: normalizedEmail, password });
        if (!res.success) {
          setErrorMessage(res.error || 'Sign in failed. Please try again.');
          return;
        }

        if (onAuthSuccess) onAuthSuccess(false);
        onClose();
      } finally {
        isSubmittingRef.current = false;
        setIsSubmitting(false);
      }
    }
  };

  const handleModalClose = () => {
    store.authError = null;
    setErrorMessage(null);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-black/80 backdrop-blur-sm animate-fadeIn">
      <div className="relative w-full max-w-md bg-slate-900 border border-slate-800 rounded-2xl shadow-2xl p-5 sm:p-7 text-slate-100 font-sans max-h-[95vh] overflow-y-auto">
        {/* Close button */}
        <button
          onClick={handleModalClose}
          disabled={isSubmitting || isGoogleLoading}
          className="absolute top-4 right-4 p-1.5 text-slate-400 hover:text-slate-200 rounded-lg hover:bg-slate-800 transition disabled:opacity-50 cursor-pointer"
          title="Close"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Top Header: Badge & Language */}
        <div className="flex items-center justify-between mb-4">
          <div className="inline-flex items-center space-x-1 px-2.5 py-0.5 rounded-full bg-amber-500/10 text-amber-400 text-[10px] font-medium border border-amber-500/20">
            <ShieldAlert className="w-3 h-3 mr-1" />
            <span>Virtual Paper Trading</span>
          </div>

          <div className="flex items-center bg-slate-800 rounded-lg p-0.5 border border-slate-700/60 mr-6">
            <Globe className="w-3 h-3 text-slate-400 ml-1.5 mr-1" />
            {(['EN', 'HI', 'HINGLISH'] as const).map((lang) => (
              <button
                key={lang}
                type="button"
                onClick={() => setLanguage(lang)}
                className={`px-1.5 py-0.5 rounded text-[9px] font-medium transition ${
                  language === lang
                    ? 'bg-emerald-500 text-slate-950 font-bold'
                    : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                {lang === 'EN' ? 'EN' : lang === 'HI' ? 'हिन्दी' : 'Hing'}
              </button>
            ))}
          </div>
        </div>

        {/* Brand Centerpiece */}
        <div className="text-center mb-5">
          <div className="flex justify-center mb-2">
            <BrandLogo size="md" showTagline={false} />
          </div>
          <p className="text-xs text-slate-400">
            Learn the markets. Practise with virtual money.
          </p>
        </div>

        {/* Success States */}
        {verificationSent ? (
          <div className="text-center py-6">
            <div className="w-12 h-12 bg-emerald-500/10 border border-emerald-500/20 rounded-full flex items-center justify-center mx-auto mb-3 text-emerald-400">
              <CheckCircle2 className="w-6 h-6" />
            </div>
            <h3 className="text-base font-bold text-white mb-1">Check your inbox</h3>
            <p className="text-xs text-slate-400 mb-5">
              We sent a verification link to <span className="text-white font-medium">{email}</span>. Click the link to complete registration.
            </p>
            <button
              onClick={() => { setVerificationSent(false); setMode('login'); }}
              className="w-full py-2.5 bg-slate-800 hover:bg-slate-700 text-white text-xs font-semibold rounded-xl border border-slate-700 transition"
            >
              Back to Sign In
            </button>
          </div>
        ) : resetSent ? (
          <div className="text-center py-6">
            <div className="w-12 h-12 bg-emerald-500/10 border border-emerald-500/20 rounded-full flex items-center justify-center mx-auto mb-3 text-emerald-400">
              <CheckCircle2 className="w-6 h-6" />
            </div>
            <h3 className="text-base font-bold text-white mb-1">Reset link sent</h3>
            <p className="text-xs text-slate-400 mb-5">
              If an account exists for <span className="text-white font-medium">{email}</span>, we've sent password reset instructions.
            </p>
            <button
              onClick={() => { setResetSent(false); setMode('login'); }}
              className="w-full py-2.5 bg-slate-800 hover:bg-slate-700 text-white text-xs font-semibold rounded-xl border border-slate-700 transition"
            >
              Back to Sign In
            </button>
          </div>
        ) : (
          <>
            {/* Mode Switcher Tabs */}
            {mode !== 'forgot' && (
              <div className="flex bg-slate-800/80 p-1 rounded-xl mb-5 border border-slate-700/60">
                <button
                  type="button"
                  onClick={() => { setMode('signup'); setErrorMessage(null); }}
                  className={`flex-1 py-1.5 text-xs font-bold rounded-lg transition ${
                    mode === 'signup'
                      ? 'bg-emerald-500 text-slate-950 shadow-sm'
                      : 'text-slate-400 hover:text-white'
                  }`}
                >
                  Create Account
                </button>
                <button
                  type="button"
                  onClick={() => { setMode('login'); setErrorMessage(null); }}
                  className={`flex-1 py-1.5 text-xs font-bold rounded-lg transition ${
                    mode === 'login'
                      ? 'bg-emerald-500 text-slate-950 shadow-sm'
                      : 'text-slate-400 hover:text-white'
                  }`}
                >
                  Sign In
                </button>
              </div>
            )}

            {/* Error Banner */}
            {errorMessage && (
              <div className="mb-4 p-3 rounded-xl bg-rose-500/10 border border-rose-500/30 text-rose-300 text-xs flex items-center gap-2">
                <AlertCircle className="w-4 h-4 text-rose-400 flex-shrink-0" />
                <span className="leading-snug">{errorMessage}</span>
              </div>
            )}

            {/* Google OAuth Button */}
            {mode !== 'forgot' && (
              <>
                <button
                  type="button"
                  onClick={handleContinueWithGoogle}
                  disabled={isGoogleLoading || isSubmitting}
                  className="w-full py-2.5 px-4 bg-white hover:bg-slate-100 text-slate-900 font-semibold text-xs rounded-xl border border-slate-200 transition disabled:opacity-60 flex items-center justify-center gap-2 shadow-xs mb-4 cursor-pointer"
                >
                  {isGoogleLoading ? (
                    <Loader2 className="w-4 h-4 animate-spin text-slate-600" />
                  ) : (
                    <GoogleIcon />
                  )}
                  <span>
                    {mode === 'signup' ? 'Sign up with Google' : 'Continue with Google'}
                  </span>
                </button>

                <div className="relative flex items-center justify-center mb-4">
                  <div className="border-t border-slate-800 w-full" />
                  <span className="bg-slate-900 px-3 text-[11px] text-slate-500 uppercase font-mono">or</span>
                  <div className="border-t border-slate-800 w-full" />
                </div>
              </>
            )}

            {/* Form */}
            <form onSubmit={handleEmailSubmit} className="space-y-3">
              {mode === 'forgot' && (
                <div className="mb-2">
                  <h3 className="text-sm font-bold text-white mb-1">Reset Password</h3>
                  <p className="text-xs text-slate-400">Enter your email and we'll send a reset link.</p>
                </div>
              )}

              {mode === 'signup' && (
                <div>
                  <label className="block text-[11px] font-medium text-slate-300 mb-1">Full Name</label>
                  <input
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Aditya Sharma"
                    className="w-full bg-slate-800 border border-slate-700 rounded-lg px-3 py-2 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-emerald-500 transition"
                  />
                </div>
              )}

              <div>
                <label className="block text-[11px] font-medium text-slate-300 mb-1">Gmail Address (@gmail.com)</label>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@gmail.com"
                  className="w-full bg-slate-800 border border-slate-700 rounded-lg px-3 py-2 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-emerald-500 transition"
                  autoComplete="email"
                />
              </div>

              {mode !== 'forgot' && (
                <div>
                  <div className="flex items-center justify-between mb-1">
                    <label className="text-[11px] font-medium text-slate-300">Password</label>
                    {mode === 'login' && (
                      <button
                        type="button"
                        onClick={() => { setMode('forgot'); setErrorMessage(null); }}
                        className="text-[10px] text-emerald-400 hover:underline"
                      >
                        Forgot?
                      </button>
                    )}
                  </div>
                  <div className="relative">
                    <input
                      type={showPassword ? 'text' : 'password'}
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      placeholder={mode === 'signup' ? 'Min. 8 characters' : 'Enter password'}
                      className="w-full bg-slate-800 border border-slate-700 rounded-lg pl-3 pr-8 py-2 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-emerald-500 transition"
                      autoComplete={mode === 'signup' ? 'new-password' : 'current-password'}
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute right-2.5 top-2 text-slate-500 hover:text-slate-300"
                    >
                      {showPassword ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
                    </button>
                  </div>
                </div>
              )}

              {mode === 'signup' && (
                <>
                  <div>
                    <label className="block text-[11px] font-medium text-slate-300 mb-1">Confirm Password</label>
                    <input
                      type="password"
                      value={confirmPassword}
                      onChange={(e) => setConfirmPassword(e.target.value)}
                      placeholder="Repeat password"
                      className="w-full bg-slate-800 border border-slate-700 rounded-lg px-3 py-2 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-emerald-500 transition"
                      autoComplete="new-password"
                    />
                  </div>

                  <div className="pt-1">
                    <label className="flex items-start gap-2 cursor-pointer text-[11px] text-slate-400">
                      <input
                        type="checkbox"
                        checked={tosChecked}
                        onChange={(e) => setTosChecked(e.target.checked)}
                        className="mt-0.5 rounded border-slate-700 bg-slate-800 text-emerald-500 focus:ring-emerald-500"
                      />
                      <span>
                        I agree to the <span className="text-emerald-400">Terms of Service</span> & <span className="text-emerald-400">Privacy Policy</span>
                      </span>
                    </label>
                  </div>
                </>
              )}

              <button
                type="submit"
                disabled={isSubmitting || isGoogleLoading}
                className="w-full py-2.5 px-4 bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold text-xs rounded-xl transition disabled:opacity-60 flex items-center justify-center gap-2 shadow-xs cursor-pointer mt-2"
              >
                {isSubmitting ? (
                  <Loader2 className="w-4 h-4 animate-spin" />
                ) : (
                  <span>
                    {mode === 'signup' ? 'Create Account' : mode === 'login' ? 'Sign In' : 'Send Reset Link'}
                  </span>
                )}
              </button>

              {mode === 'forgot' && (
                <div className="text-center pt-2">
                  <button
                    type="button"
                    onClick={() => { setMode('login'); setErrorMessage(null); }}
                    className="text-xs text-slate-400 hover:text-white"
                  >
                    Back to Sign In
                  </button>
                </div>
              )}
            </form>
          </>
        )}

        {/* Security footer */}
        <div className="mt-5 text-center border-t border-slate-800/80 pt-3">
          <p className="text-[10px] text-slate-500 font-mono">
            Authoritative Supabase Authentication • Virtual Money Only
          </p>
        </div>
      </div>
    </div>
  );
};

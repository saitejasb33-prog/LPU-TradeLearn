import React, { useState, useRef } from 'react';
import { Eye, EyeOff, ArrowLeft, AlertCircle, Loader2, CheckCircle2, Mail } from 'lucide-react';
import { signUpWithEmail, isValidGmailAddress, GMAIL_ERROR_MESSAGE, normalizeEmail } from '../../services/emailAuthService';
import { signInWithGoogleOAuth } from '../../services/supabaseAuthService';
import { BrandLogo } from '../common/BrandLogo';

interface SignupPageProps {
  onNavigateLogin: () => void;
  onNavigateHome: () => void;
  onNavigateTerms: () => void;
  onNavigatePrivacy: () => void;
  onGoogleSignup: () => void;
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

type PasswordStrength = 'empty' | 'weak' | 'fair' | 'strong';

function getPasswordStrength(password: string): PasswordStrength {
  if (!password) return 'empty';
  const hasLetter = /[a-zA-Z]/.test(password);
  const hasNumber = /[0-9]/.test(password);
  const hasSpecial = /[^a-zA-Z0-9]/.test(password);
  if (password.length < 8 || !hasLetter || !hasNumber) return 'weak';
  if (password.length >= 8 && hasLetter && hasNumber && !hasSpecial) return 'fair';
  return 'strong';
}

const strengthConfig: Record<PasswordStrength, { label: string; color: string; width: string }> = {
  empty: { label: '', color: 'bg-slate-700', width: 'w-0' },
  weak:  { label: 'Weak', color: 'bg-red-500', width: 'w-1/3' },
  fair:  { label: 'Fair', color: 'bg-amber-400', width: 'w-2/3' },
  strong:{ label: 'Strong', color: 'bg-emerald-500', width: 'w-full' },
};

export const SignupPage: React.FC<SignupPageProps> = ({
  onNavigateLogin,
  onNavigateHome,
  onNavigateTerms,
  onNavigatePrivacy,
  onGoogleSignup,
  onSuccess,
}) => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [tosChecked, setTosChecked] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isGoogleLoading, setIsGoogleLoading] = useState(false);
  const isSubmittingRef = useRef(false);
  const isGoogleLoadingRef = useRef(false);
  const [error, setError] = useState<string | null>(null);
  const [emailSent, setEmailSent] = useState(false);
  const [sentEmail, setSentEmail] = useState('');

  const strength = getPasswordStrength(password);
  const sc = strengthConfig[strength];

  const validate = (): string | null => {
    if (!name.trim() || name.trim().length < 2) return 'Full name must be at least 2 characters.';
    const normalized = normalizeEmail(email);
    if (!normalized || !isValidGmailAddress(normalized)) return GMAIL_ERROR_MESSAGE;
    if (!password || password.length < 8) return 'Password must be at least 8 characters.';
    if (!/[a-zA-Z]/.test(password) || !/[0-9]/.test(password)) return 'Password must contain at least one letter and one number.';
    if (password !== confirmPassword) return 'Passwords do not match.';
    if (!tosChecked) return 'Please agree to the Terms of Service and Privacy Policy.';
    return null;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (isSubmittingRef.current || isSubmitting) return;

    setError(null);
    const validationError = validate();
    if (validationError) { setError(validationError); return; }

    const normalizedEmail = normalizeEmail(email);
    isSubmittingRef.current = true;
    setIsSubmitting(true);

    try {
      const result = await signUpWithEmail({ email: normalizedEmail, name: name.trim(), password });
      if (!result.success) {
        setError(result.error || 'Sign up failed. Please try again.');
        return;
      }
      if (result.needsEmailVerification) {
        setSentEmail(normalizedEmail);
        setEmailSent(true);
      } else {
        await onSuccess(result.session);
      }
    } catch (err: any) {
      setError(err?.message || 'Sign up failed. Please try again.');
    } finally {
      isSubmittingRef.current = false;
      setIsSubmitting(false);
    }
  };

  const handleGoogleSignup = async () => {
    if (isGoogleLoadingRef.current || isGoogleLoading) return;
    isGoogleLoadingRef.current = true;
    setIsGoogleLoading(true);
    setError(null);
    try {
      const { error: oauthError } = await signInWithGoogleOAuth('signup');
      if (oauthError) {
        setError('Google sign-up was unsuccessful. Please try again.');
      }
    } catch {
      setError('Google sign-up was unsuccessful. Please try again.');
    } finally {
      isGoogleLoadingRef.current = false;
      setIsGoogleLoading(false);
    }
  };

  // Email verification success state
  if (emailSent) {
    return (
      <div className="min-h-screen bg-slate-950 flex flex-col">
        <div className="border-b border-slate-800/60 px-4 sm:px-8 py-4 flex items-center justify-between">
          <button onClick={onNavigateHome} className="flex items-center gap-1.5 text-sm text-slate-400 hover:text-white transition">
            <ArrowLeft className="w-4 h-4" /> Back
          </button>
          <BrandLogo size="sm" />
          <div className="w-16" />
        </div>
        <div className="flex-1 flex items-center justify-center px-4 py-12">
          <div className="w-full max-w-md bg-slate-900 border border-slate-800 rounded-2xl p-8 text-center space-y-5 animate-fadeIn">
            <div className="w-14 h-14 rounded-full bg-emerald-500/15 border border-emerald-500/30 flex items-center justify-center mx-auto">
              <Mail className="w-7 h-7 text-emerald-400" />
            </div>
            <div>
              <h2 className="text-xl font-bold text-white mb-1">Check your inbox</h2>
              <p className="text-slate-400 text-sm leading-relaxed">
                We sent a confirmation link to <span className="text-white font-medium">{sentEmail}</span>.<br />
                Click the link to activate your account.
              </p>
            </div>
            <div className="pt-2">
              <button
                onClick={onNavigateLogin}
                className="text-emerald-400 hover:text-emerald-300 text-sm font-medium transition"
              >
                Back to Sign In
              </button>
            </div>
          </div>
        </div>
        <div className="text-center py-4 text-xs text-slate-600">
          Virtual Money Only &bull; Paper Trading &bull; Not Financial Advice
        </div>
      </div>
    );
  }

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
              <h1 className="text-2xl font-bold text-white mb-1">Create your account</h1>
              <p className="text-slate-400 text-sm">Learn the markets. Practise with virtual money.</p>
            </div>

            {/* Google button */}
            <button
              type="button"
              onClick={handleGoogleSignup}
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
              {/* Full Name */}
              <div>
                <label className="block text-slate-300 text-sm font-medium mb-1.5">Full Name</label>
                <input
                  type="text"
                  value={name}
                  onChange={e => setName(e.target.value)}
                  placeholder="Your full name"
                  autoComplete="name"
                  className="w-full bg-slate-800 border border-slate-700 rounded-xl px-4 py-3 text-white placeholder-slate-500 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500/50 focus:border-emerald-500 transition"
                />
              </div>

              {/* Email */}
              <div>
                <div className="flex items-center justify-between mb-1.5">
                  <label className="block text-slate-300 text-sm font-medium">Gmail Address</label>
                  <span className="text-[11px] text-emerald-400 font-mono">@gmail.com only</span>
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
                <label className="block text-slate-300 text-sm font-medium mb-1.5">Password</label>
                <div className="relative">
                  <input
                    type={showPassword ? 'text' : 'password'}
                    value={password}
                    onChange={e => setPassword(e.target.value)}
                    placeholder="Min. 8 characters"
                    autoComplete="new-password"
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
                {/* Strength indicator */}
                {password && (
                  <div className="mt-2">
                    <div className="h-1 bg-slate-700 rounded-full overflow-hidden">
                      <div className={`h-full rounded-full transition-all duration-300 ${sc.color} ${sc.width}`} />
                    </div>
                    <p className={`text-xs mt-1 font-medium ${strength === 'weak' ? 'text-red-400' : strength === 'fair' ? 'text-amber-400' : 'text-emerald-400'}`}>
                      {sc.label}
                    </p>
                  </div>
                )}
              </div>

              {/* Confirm Password */}
              <div>
                <label className="block text-slate-300 text-sm font-medium mb-1.5">Confirm Password</label>
                <div className="relative">
                  <input
                    type={showConfirmPassword ? 'text' : 'password'}
                    value={confirmPassword}
                    onChange={e => setConfirmPassword(e.target.value)}
                    placeholder="Re-enter your password"
                    autoComplete="new-password"
                    className="w-full bg-slate-800 border border-slate-700 rounded-xl px-4 py-3 pr-10 text-white placeholder-slate-500 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500/50 focus:border-emerald-500 transition"
                  />
                  <button
                    type="button"
                    onClick={() => setShowConfirmPassword(p => !p)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-200 transition"
                    tabIndex={-1}
                  >
                    {showConfirmPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
                {confirmPassword && password !== confirmPassword && (
                  <p className="text-red-400 text-xs mt-1">Passwords do not match</p>
                )}
                {confirmPassword && password === confirmPassword && password.length > 0 && (
                  <p className="text-emerald-400 text-xs mt-1 flex items-center gap-1"><CheckCircle2 className="w-3 h-3" /> Passwords match</p>
                )}
              </div>

              {/* ToS Checkbox */}
              <div className="flex items-start gap-2.5 pt-1">
                <input
                  id="tos"
                  type="checkbox"
                  checked={tosChecked}
                  onChange={e => setTosChecked(e.target.checked)}
                  className="mt-0.5 w-4 h-4 accent-emerald-500 cursor-pointer flex-shrink-0"
                />
                <label htmlFor="tos" className="text-slate-400 text-xs leading-relaxed cursor-pointer">
                  I agree to the{' '}
                  <button type="button" onClick={onNavigateTerms} className="text-emerald-400 hover:text-emerald-300 underline-offset-2 hover:underline transition">
                    Terms of Service
                  </button>
                  {' '}and{' '}
                  <button type="button" onClick={onNavigatePrivacy} className="text-emerald-400 hover:text-emerald-300 underline-offset-2 hover:underline transition">
                    Privacy Policy
                  </button>
                </label>
              </div>

              {/* Submit */}
              <button
                type="submit"
                disabled={isSubmitting || isGoogleLoading}
                className="w-full py-3 px-4 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold text-sm transition disabled:opacity-60 disabled:cursor-not-allowed flex items-center justify-center gap-2 mt-2"
              >
                {isSubmitting ? (
                  <><Loader2 className="w-4 h-4 animate-spin" /><span>Creating account...</span></>
                ) : (
                  'Create Account'
                )}
              </button>
            </form>

            {/* Sign in link */}
            <p className="text-center text-slate-400 text-sm mt-5">
              Already have an account?{' '}
              <button onClick={onNavigateLogin} className="text-emerald-400 hover:text-emerald-300 font-medium transition">
                Sign in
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

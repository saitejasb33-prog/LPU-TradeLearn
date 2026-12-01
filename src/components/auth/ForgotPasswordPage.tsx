import React, { useState, useRef } from 'react';
import { ArrowLeft, AlertCircle, Loader2, CheckCircle2, Mail } from 'lucide-react';
import { sendPasswordReset, isValidGmailAddress, GMAIL_ERROR_MESSAGE, normalizeEmail } from '../../services/emailAuthService';
import { BrandLogo } from '../common/BrandLogo';

interface ForgotPasswordPageProps {
  onNavigateLogin: () => void;
  onNavigateHome: () => void;
}

export const ForgotPasswordPage: React.FC<ForgotPasswordPageProps> = ({
  onNavigateLogin,
  onNavigateHome,
}) => {
  const [email, setEmail] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const isSubmittingRef = useRef(false);
  const [error, setError] = useState<string | null>(null);
  const [sentSuccess, setSentSuccess] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (isSubmittingRef.current || isSubmitting) return;

    setError(null);
    const normalized = normalizeEmail(email);
    if (!normalized || !isValidGmailAddress(normalized)) {
      setError(GMAIL_ERROR_MESSAGE);
      return;
    }

    isSubmittingRef.current = true;
    setIsSubmitting(true);
    try {
      const result = await sendPasswordReset(normalized);
      if (!result.success) {
        setError(result.error || 'Could not send reset email. Please try again.');
        return;
      }
      setSentSuccess(true);
    } finally {
      isSubmittingRef.current = false;
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 flex flex-col">
      {/* Top bar */}
      <div className="border-b border-slate-800/60 px-4 sm:px-8 py-4 flex items-center justify-between">
        <button
          onClick={onNavigateHome}
          className="flex items-center gap-1.5 text-sm text-slate-400 hover:text-white transition"
        >
          <ArrowLeft className="w-4 h-4" /> Back to Home
        </button>
        <BrandLogo size="sm" />
        <div className="w-16" />
      </div>

      {/* Main content */}
      <div className="flex-1 flex items-center justify-center px-4 py-10">
        <div className="w-full max-w-md">
          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-8 shadow-2xl">
            {sentSuccess ? (
              <div className="text-center py-4">
                <div className="w-12 h-12 bg-emerald-500/10 border border-emerald-500/20 rounded-full flex items-center justify-center mx-auto mb-4 text-emerald-400">
                  <CheckCircle2 className="w-6 h-6" />
                </div>
                <h2 className="text-xl font-bold text-white mb-2">Check your inbox</h2>
                <p className="text-sm text-slate-400 mb-6">
                  If an account exists for <span className="text-white font-medium">{email}</span>, we've sent password reset instructions.
                </p>
                <button
                  onClick={onNavigateLogin}
                  className="w-full py-2.5 px-4 bg-slate-800 hover:bg-slate-700 text-white font-medium text-sm rounded-xl border border-slate-700 transition"
                >
                  Return to Sign In
                </button>
              </div>
            ) : (
              <>
                <div className="text-center mb-6">
                  <h1 className="text-2xl font-bold text-white mb-1">Reset your password</h1>
                  <p className="text-slate-400 text-sm">
                    Enter the email associated with your account and we'll send you a link to reset your password.
                  </p>
                </div>

                {error && (
                  <div className="mb-5 p-3.5 rounded-xl bg-rose-500/10 border border-rose-500/30 text-rose-300 text-xs flex items-center gap-2.5">
                    <AlertCircle className="w-4 h-4 text-rose-400 flex-shrink-0" />
                    <span>{error}</span>
                  </div>
                )}

                <form onSubmit={handleSubmit} className="space-y-4">
                  <div>
                    <label className="block text-xs font-medium text-slate-300 mb-1.5">
                      Gmail address
                    </label>
                    <div className="relative">
                      <input
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="you@gmail.com"
                        className="w-full bg-slate-800 border border-slate-700 rounded-xl px-4 py-2.5 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-emerald-500 transition"
                        autoComplete="email"
                      />
                      <Mail className="absolute right-3.5 top-3 w-4 h-4 text-slate-500 pointer-events-none" />
                    </div>
                  </div>

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full py-3 px-4 bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold text-sm rounded-xl transition disabled:opacity-60 disabled:cursor-not-allowed flex items-center justify-center gap-2 shadow-lg shadow-emerald-500/10"
                  >
                    {isSubmitting ? (
                      <>
                        <Loader2 className="w-4 h-4 animate-spin" />
                        <span>Sending reset link...</span>
                      </>
                    ) : (
                      <span>Send Reset Link</span>
                    )}
                  </button>
                </form>

                <div className="mt-6 text-center">
                  <button
                    onClick={onNavigateLogin}
                    className="text-xs text-slate-400 hover:text-white transition"
                  >
                    Remember your password? <span className="text-emerald-400 hover:underline">Sign in</span>
                  </button>
                </div>
              </>
            )}
          </div>
        </div>
      </div>

      {/* Footer disclaimer */}
      <div className="border-t border-slate-800/60 py-4 text-center text-xs text-slate-500">
        © {new Date().getFullYear()} LPU TradeLearn — Paper Trading Only · Not Financial Advice
      </div>
    </div>
  );
};

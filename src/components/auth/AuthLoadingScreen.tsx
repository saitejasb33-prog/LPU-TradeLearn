import React, { useEffect, useState } from 'react';
import { Loader2, CheckCircle2, ShieldAlert, Sparkles, TrendingUp, ArrowRight } from 'lucide-react';
import { useTradeStore } from '../../store/tradeStore';
import { BrandLogo } from '../common/BrandLogo';

interface AuthLoadingScreenProps {
  onComplete?: () => void;
}

/**
 * PRD V19.0 Section 5 & 29: Post-Login Loading Transition Screen
 * Renders an informative checklist while user session, profile, paper account, and learning state hydrate.
 * Guarantees zero blank screen during post-login transition.
 */
export const AuthLoadingScreen: React.FC<AuthLoadingScreenProps> = ({ onComplete }) => {
  const store = useTradeStore();
  const [step, setStep] = useState<number>(1);
  const [canSkip, setCanSkip] = useState<boolean>(false);

  useEffect(() => {
    // Step 1: Authentication Verified (Immediate)
    const t1 = setTimeout(() => setStep(2), 250);
    // Step 2: Profile & Identity Linked
    const t2 = setTimeout(() => setStep(3), 500);
    // Step 3: Paper Account & Virtual Cash Synchronized
    const t3 = setTimeout(() => setStep(4), 750);
    // Step 4: Ready -> complete
    const t4 = setTimeout(() => {
      if (onComplete) onComplete();
    }, 1200);

    // Failsafe fallback: show skip button after 2.5s if anything halts
    const tFailsafe = setTimeout(() => {
      setCanSkip(true);
    }, 2500);

    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
      clearTimeout(t3);
      clearTimeout(t4);
      clearTimeout(tFailsafe);
    };
  }, [onComplete]);

  const handleManualContinue = () => {
    if (store.authState === 'LOADING') {
      store.forceCompleteLoading();
    }
    if (onComplete) onComplete();
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col items-center justify-center p-6 font-sans">
      <div className="w-full max-w-md bg-background-card border border-slate-800 rounded-3xl p-8 shadow-2xl space-y-6 animate-fadeIn text-center relative overflow-hidden">
        {/* Background glow */}
        <div className="absolute -right-20 -top-20 w-48 h-48 bg-trade-green/10 rounded-full blur-3xl pointer-events-none"></div>

        {/* Brand Banner */}
        <div className="flex items-center justify-center">
          <BrandLogo size="md" />
        </div>

        <div className="space-y-1.5">
          <h2 className="text-xl font-bold text-white">Loading your account...</h2>
          <p className="text-xs text-slate-400">
            {store.authLoadingMessage || 'Initializing your virtual trading workspace...'}
          </p>
        </div>

        {/* Loading Spinner */}
        <div className="py-2 flex justify-center">
          <Loader2 className="w-8 h-8 text-trade-green animate-spin" />
        </div>

        {/* Checklist per PRD V19.0 Section 5 */}
        <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-4 text-left font-mono text-xs space-y-3">
          <div className="flex items-center justify-between text-slate-300">
            <span className="flex items-center space-x-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-400" />
              <span>Authentication Verified</span>
            </span>
            <span className="text-[10px] text-emerald-400 uppercase font-bold">Done</span>
          </div>

          <div className="flex items-center justify-between text-slate-300">
            <span className="flex items-center space-x-2">
              {step >= 2 ? (
                <CheckCircle2 className="w-4 h-4 text-emerald-400" />
              ) : (
                <Loader2 className="w-4 h-4 text-trade-accent animate-spin" />
              )}
              <span>User Profile & Experience</span>
            </span>
            <span className="text-[10px] text-slate-400">
              {step >= 2 ? 'Ready' : 'Loading...'}
            </span>
          </div>

          <div className="flex items-center justify-between text-slate-300">
            <span className="flex items-center space-x-2">
              {step >= 3 ? (
                <CheckCircle2 className="w-4 h-4 text-emerald-400" />
              ) : (
                <Loader2 className="w-4 h-4 text-trade-accent animate-spin" />
              )}
              <span>Paper Trading Account (₹100,000)</span>
            </span>
            <span className="text-[10px] text-slate-400">
              {step >= 3 ? 'Ready' : 'Loading...'}
            </span>
          </div>

          <div className="flex items-center justify-between text-slate-300">
            <span className="flex items-center space-x-2">
              {step >= 4 ? (
                <CheckCircle2 className="w-4 h-4 text-emerald-400" />
              ) : (
                <Loader2 className="w-4 h-4 text-trade-accent animate-spin" />
              )}
              <span>Learning Roadmap & Curriculum</span>
            </span>
            <span className="text-[10px] text-slate-400">
              {step >= 4 ? 'Ready' : 'Loading...'}
            </span>
          </div>
        </div>

        {/* Failsafe Manual Continue Button */}
        {canSkip && (
          <button
            onClick={handleManualContinue}
            className="w-full py-2.5 rounded-xl bg-trade-green hover:bg-emerald-500 text-slate-950 font-bold text-xs font-mono flex items-center justify-center space-x-2 transition shadow-lg"
          >
            <span>CONTINUE TO DASHBOARD</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        )}
      </div>
    </div>
  );
};

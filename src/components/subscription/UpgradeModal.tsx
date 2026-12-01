import React from 'react';
import { 
  Sparkles, 
  Check, 
  X, 
  ShieldCheck, 
  Loader2, 
  AlertCircle 
} from 'lucide-react';
import { useTradeStore } from '../../store/tradeStore';

interface UpgradeModalProps {
  isOpen: boolean;
  onClose: () => void;
  highlightFeature?: string;
}

export const UpgradeModal: React.FC<UpgradeModalProps> = ({
  isOpen,
  onClose,
  highlightFeature
}) => {
  const store = useTradeStore();
  const proPlan = store.proPlan;
  const isSubscribing = store.isSubscribing;
  const subscriptionError = store.subscriptionError;

  if (!isOpen) return null;

  // PRD V27 Section 1 & 5: Dynamic price from backend, fallback strictly ₹40
  const price = proPlan?.amount ?? 40;
  const features = [
    'Advanced AI Coach',
    'Strategy Builder',
    'Advanced Backtesting',
    'Advanced Analytics',
    'Advanced Risk Tools',
    'Advanced Trade Review'
  ];

  const handlePay = async () => {
    await store.payWithRazorpay();
  };

  const handleDevActivate = async () => {
    await store.activateDevPro();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/80 backdrop-blur-sm p-4 animate-fadeIn">
      <div className="relative w-full max-w-md bg-slate-900 border border-emerald-500/30 rounded-2xl shadow-2xl overflow-hidden">
        {/* Glow Header Accent */}
        <div className="absolute top-0 inset-x-0 h-1 bg-gradient-to-r from-emerald-500 via-teal-400 to-sky-500" />
        
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition"
        >
          <X className="w-4 h-4" />
        </button>

        <div className="p-6 sm:p-7 space-y-6">
          {/* Badge & Title */}
          <div className="space-y-2 text-center">
            <div className="inline-flex items-center space-x-1.5 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-xs font-semibold">
              <Sparkles className="w-3.5 h-3.5" />
              <span>LPU TradeLearn PRO</span>
              {store.isDevFreePro && (
                <span className="ml-1 px-1.5 py-0.2 rounded bg-emerald-500/20 text-emerald-300 text-[10px] font-mono font-bold">
                  DEV MODE
                </span>
              )}
            </div>
            <h2 className="text-2xl font-extrabold text-white tracking-tight">
              Unlock advanced trading tools.
            </h2>
            {highlightFeature && (
              <p className="text-xs text-emerald-400/90 font-medium">
                {highlightFeature} is exclusively available to PRO members.
              </p>
            )}
          </div>

          {/* Pricing Card (PRD V29 Section 1 & 4: Authoritative ₹40 / month) */}
          <div className="bg-slate-850/80 border border-slate-750 rounded-xl p-4 text-center">
            <div className="flex items-baseline justify-center space-x-1">
              <span className="text-4xl font-extrabold text-white">₹{price}</span>
              <span className="text-sm text-slate-400 font-medium">/ month</span>
            </div>
            <p className="text-[11px] text-slate-400 mt-1">
              Official Razorpay Checkout • Cancel anytime with one click
            </p>
          </div>

          {/* Features List (PRD V27 Section 15 & V28 Section 5) */}
          <div className="space-y-2.5">
            {features.map((feat) => (
              <div key={feat} className="flex items-center space-x-3 text-xs sm:text-sm text-slate-200">
                <div className="w-4 h-4 rounded-full bg-emerald-500/15 border border-emerald-500/30 flex items-center justify-center text-emerald-400 flex-shrink-0">
                  <Check className="w-3 h-3 stroke-[2.5]" />
                </div>
                <span>{feat}</span>
              </div>
            ))}
          </div>

          {/* Verification in Progress (PRD V29 Section 13: "Verifying payment...") */}
          {store.isVerifyingPayment && (
            <div className="p-3.5 rounded-lg bg-sky-500/10 border border-sky-500/30 flex items-center space-x-2.5 text-sky-300 text-xs font-semibold animate-pulse">
              <Loader2 className="w-4 h-4 animate-spin text-sky-400 flex-shrink-0" />
              <span>Verifying payment...</span>
            </div>
          )}

          {/* Payment Notice / Cancellation (PRD V29 Section 12: "Payment cancelled.") */}
          {store.paymentStatusNotice && !store.isVerifyingPayment && (
            <div className="p-3 rounded-lg bg-amber-500/10 border border-amber-500/30 flex items-center space-x-2 text-amber-300 text-xs font-medium">
              <AlertCircle className="w-4 h-4 flex-shrink-0 text-amber-400" />
              <span>{store.paymentStatusNotice}</span>
            </div>
          )}

          {/* Success Banner (PRD V29 Section 10: "Payment successful. TRADEMASTER PRO is now active.") */}
          {store.subscriptionSuccessMessage && (
            <div className="p-3 rounded-lg bg-emerald-500/10 border border-emerald-500/30 flex items-center space-x-2 text-emerald-400 text-xs font-semibold">
              <Check className="w-4 h-4 flex-shrink-0 text-emerald-400" />
              <span>{store.subscriptionSuccessMessage}</span>
            </div>
          )}

          {/* Error Banner (PRD V29 Section 11: "Payment was not completed. Your PRO access has not been activated.") */}
          {subscriptionError && (
            <div className="p-3 rounded-lg bg-rose-500/10 border border-rose-500/30 flex items-center space-x-2 text-rose-400 text-xs">
              <AlertCircle className="w-4 h-4 flex-shrink-0" />
              <span>{subscriptionError}</span>
            </div>
          )}

          {/* Action Buttons (PRD V29 Section 1: [PAY ₹40]) */}
          <div className="space-y-2.5 pt-2">
            <button
              onClick={handlePay}
              disabled={isSubscribing || store.isVerifyingPayment}
              className="w-full py-3 px-4 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-600 hover:from-emerald-400 hover:to-teal-500 text-slate-950 font-bold text-sm tracking-wide flex items-center justify-center space-x-2 shadow-lg shadow-emerald-500/20 transition disabled:opacity-50"
            >
              {isSubscribing ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  <span>Loading Razorpay Checkout...</span>
                </>
              ) : store.isVerifyingPayment ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  <span>Verifying Payment...</span>
                </>
              ) : (
                <>
                  <Sparkles className="w-4 h-4" />
                  <span>PAY ₹{price}</span>
                </>
              )}
            </button>

            {/* Development Mode Bypass (PRD V29 Section 15) */}
            {store.isDevFreePro && (
              <button
                onClick={handleDevActivate}
                disabled={isSubscribing || store.isVerifyingPayment}
                className="w-full py-2 px-3 rounded-lg bg-emerald-500/10 hover:bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 text-xs font-mono font-semibold transition"
              >
                ⚡ Activate Dev Free PRO (Testing Mode)
              </button>
            )}

            <button
              onClick={onClose}
              disabled={isSubscribing || store.isVerifyingPayment}
              className="w-full py-2.5 px-4 rounded-xl text-slate-400 hover:text-white text-xs font-semibold hover:bg-slate-800 transition"
            >
              NOT NOW
            </button>
          </div>

          {/* Trust Footer */}
          <div className="flex items-center justify-center space-x-1.5 text-[11px] text-slate-500 pt-1">
            <ShieldCheck className="w-3.5 h-3.5 text-emerald-400/70" />
            <span>Secure Razorpay Encrypted Checkout • Zero Risk Guarantee</span>
          </div>
        </div>
      </div>
    </div>
  );
};

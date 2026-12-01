import React from 'react';
import { ShieldCheck, IndianRupee, ArrowRight, Wallet, CheckCircle2 } from 'lucide-react';
import { useTradeStore } from '../../store/tradeStore';

interface PaperAccountSetupViewProps {
  onCompleteSetup: () => void;
}

export const PaperAccountSetupView: React.FC<PaperAccountSetupViewProps> = ({
  onCompleteSetup
}) => {
  const store = useTradeStore();

  const handleCreate = () => {
    store.completePaperAccountSetup();
    onCompleteSetup();
  };

  return (
    <div className="min-h-[85vh] flex items-center justify-center p-4 sm:p-6">
      <div className="max-w-xl w-full bg-background-card border border-slate-800 rounded-2xl shadow-2xl p-6 sm:p-8 text-center">
        {/* Step Badge */}
        <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-emerald-500/10 text-emerald-400 text-xs font-semibold mb-6 border border-emerald-500/20">
          <ShieldCheck className="w-3.5 h-3.5" />
          <span>Final Step • Simulator Initialization</span>
        </div>

        {/* Title & Explanations (PRD Section 15) */}
        <h1 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight mb-3">
          Your Practice Account
        </h1>

        <p className="text-sm text-slate-300 max-w-md mx-auto leading-relaxed mb-6">
          You will practice with virtual money. No real money is involved. Hone your discipline, risk management, and execution without financial risk.
        </p>

        {/* Big Balance Box (PRD Section 15) */}
        <div className="bg-slate-900/90 border border-slate-700/80 rounded-2xl p-6 sm:p-8 mb-6 relative overflow-hidden">
          <div className="text-xs font-mono text-slate-400 uppercase tracking-wider mb-1">
            Starting Balance
          </div>

          <div className="text-4xl sm:text-5xl font-extrabold font-mono text-trade-green tracking-tight flex items-center justify-center">
            <span>₹1,00,000</span>
          </div>

          {/* Badges (PRD Section 15) */}
          <div className="flex items-center justify-center space-x-3 mt-4">
            <span className="px-2.5 py-1 rounded-md text-[11px] font-mono font-bold bg-amber-500/10 text-amber-400 border border-amber-500/20">
              PAPER TRADING
            </span>
            <span className="px-2.5 py-1 rounded-md text-[11px] font-mono font-bold bg-sky-500/10 text-sky-400 border border-sky-500/20">
              VIRTUAL MONEY
            </span>
          </div>
        </div>

        {/* Feature checklist */}
        <div className="space-y-2.5 text-left mb-8 bg-slate-950/50 p-4 rounded-xl border border-slate-800/80 text-xs text-slate-300">
          <div className="flex items-center space-x-2.5">
            <CheckCircle2 className="w-4 h-4 text-trade-green flex-shrink-0" />
            <span>Instant order matching on simulated NIFTY & stock feeds</span>
          </div>
          <div className="flex items-center space-x-2.5">
            <CheckCircle2 className="w-4 h-4 text-trade-green flex-shrink-0" />
            <span>Integrated pre-trade risk and position sizing calculator</span>
          </div>
          <div className="flex items-center space-x-2.5">
            <CheckCircle2 className="w-4 h-4 text-trade-green flex-shrink-0" />
            <span>1-click trade journaling with emotional tracking</span>
          </div>
        </div>

        {/* Primary Button (PRD Section 15) */}
        <button
          onClick={handleCreate}
          className="w-full py-4 rounded-xl font-bold text-base bg-trade-green hover:bg-emerald-500 text-slate-950 shadow-xl shadow-emerald-500/25 flex items-center justify-center space-x-2 transition transform hover:-translate-y-0.5"
        >
          <span>CREATE PRACTICE ACCOUNT</span>
          <ArrowRight className="w-5 h-5" />
        </button>
      </div>
    </div>
  );
};

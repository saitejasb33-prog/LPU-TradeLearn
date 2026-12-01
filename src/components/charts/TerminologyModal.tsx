import React from 'react';
import { BookOpen, X, ShieldAlert, Sparkles, HelpCircle } from 'lucide-react';

interface TerminologyModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const TerminologyModal: React.FC<TerminologyModalProps> = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  const terms = [
    {
      term: 'HH / HL (Higher High & Higher Low)',
      badge: 'Market Structure',
      definition: 'Price makes a new high, then pulls back without breaking the previous low. That creates higher-high and higher-low structure, signaling an active uptrend.',
      tip: 'Never chase the HH; wait for the HL pullback to establish a safe invalidation level.'
    },
    {
      term: 'Support (Demand Floor)',
      badge: 'Price Reaction Zone',
      definition: 'An area where price previously found sufficient buying interest to reverse downward momentum. It can fail; it is not a guarantee.',
      tip: 'Do not place your stop loss directly on the line—allow a small buffer below recent wicks.'
    },
    {
      term: 'Breakout & Retest',
      badge: 'Execution Setup',
      definition: 'Price moves decisively outside a previous consolidation range. Professional traders wait for the retest of the broken level before taking entry.',
      tip: 'Beware of immediate engulfing reversals (bull traps). Always verify volume expansion.'
    },
    {
      term: 'Stop Loss (Structural Invalidation)',
      badge: 'Risk Protection',
      definition: 'The predetermined price level where your trade thesis is mathematically proven wrong. It prevents an ordinary bad trade from blowing up your capital.',
      tip: 'A stop loss is not an admission of failure—it is the operating cost of running a statistical trading business.'
    },
    {
      term: 'Risk : Reward Ratio (R:R)',
      badge: 'Asymmetric Math',
      definition: 'The ratio between your potential loss and your planned profit. Risking ₹100 to potentially make ₹250 yields an asymmetric 1 : 2.5 R:R.',
      tip: 'With 1:2.5 R:R, you can be wrong 60% of the time and still generate consistent long-term portfolio growth.'
    }
  ];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-sm animate-fadeIn">
      <div className="relative w-full max-w-lg bg-background-card border border-slate-800 rounded-sm p-6 text-slate-100 font-sans max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-slate-800 pb-3 mb-4">
          <div className="flex items-center space-x-2">
            <div className="p-2 rounded-xs bg-trade-green/10 text-trade-green border border-trade-green/20">
              <BookOpen className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-extrabold text-white text-base font-mono">
                Beginner Trading Guide & Dictionary
              </h3>
              <p className="text-xs text-slate-400 font-mono">Plain-English Concepts (PRD Section 11)</p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-1 text-slate-400 hover:text-white rounded-xs hover:bg-slate-800 transition"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Terms List */}
        <div className="space-y-3 font-mono text-xs">
          {terms.map((t) => (
            <div key={t.term} className="p-3 bg-slate-900 rounded-xs border border-slate-800 space-y-1">
              <div className="flex items-center justify-between">
                <span className="font-bold text-white text-sm">{t.term}</span>
                <span className="text-[10px] px-2 py-0.5 rounded-xs bg-slate-800 text-slate-300 border border-slate-700">
                  {t.badge}
                </span>
              </div>
              <p className="text-slate-300 font-sans text-xs pt-1 leading-relaxed">
                {t.definition}
              </p>
              <div className="text-[11px] font-mono text-emerald-400 pt-1 border-t border-slate-800/60 flex items-start space-x-1">
                <span className="font-bold">Pro Tip:</span>
                <span className="text-slate-400 font-sans">{t.tip}</span>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-5 flex justify-end">
          <button
            onClick={onClose}
            className="px-5 py-2 rounded-xs font-bold bg-trade-green hover:bg-emerald-500 text-slate-950 text-xs font-mono btn-terminal"
          >
            Close Guide
          </button>
        </div>
      </div>
    </div>
  );
};

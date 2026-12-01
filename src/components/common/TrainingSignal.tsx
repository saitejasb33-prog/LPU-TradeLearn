import React from 'react';
import { ArrowRight, Crosshair, Sparkles } from 'lucide-react';
import { useTradeStore } from '../../store/tradeStore';

export interface TrainingSignalProps {
  focusTitle?: string;
  reason?: string;
  drillActionLabel?: string;
  onAction?: () => void;
  compact?: boolean;
}

export const TrainingSignal: React.FC<TrainingSignalProps> = ({
  focusTitle,
  reason,
  drillActionLabel = 'Practice Drill',
  onAction,
  compact = false
}) => {
  const store = useTradeStore();
  const primaryWeakness = store.traderWeaknesses?.[0];
  const activeFocus = focusTitle || primaryWeakness?.title || store.traderProfile?.currentFocus || 'Confirmation Discipline';
  const displayReason = reason || (primaryWeakness 
    ? `Based on ${primaryWeakness.occurrenceCount || 3} recorded decision patterns in recent practice`
    : 'Based on your recent practice decisions and module progress');

  const handleAction = () => {
    if (onAction) {
      onAction();
    } else {
      store.setDailyDrillModalOpen(true);
    }
  };

  if (compact) {
    return (
      <div className="flex items-center justify-between p-2.5 bg-slate-900/90 border border-slate-800 rounded-sm font-sans text-xs">
        <div className="flex items-center space-x-2.5 min-w-0">
          <div className="w-2 h-2 rounded-full bg-amber-400 animate-pulse flex-shrink-0" />
          <div className="truncate">
            <span className="text-[10px] font-mono uppercase tracking-wider text-slate-400 mr-1.5 font-bold">
              FOCUS:
            </span>
            <span className="text-white font-medium truncate">
              {activeFocus}
            </span>
          </div>
        </div>
        <button
          type="button"
          onClick={handleAction}
          className="ml-3 px-2 py-1 rounded-xs bg-trade-green/15 hover:bg-trade-green/25 text-trade-green font-mono font-bold text-[11px] transition flex items-center space-x-1 flex-shrink-0 cursor-pointer"
        >
          <span>{drillActionLabel}</span>
          <ArrowRight className="w-3 h-3" />
        </button>
      </div>
    );
  }

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-sm p-4 space-y-3 font-sans relative overflow-hidden">
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-2">
          <div className="w-2 h-2 rounded-full bg-amber-400 animate-pulse" />
          <span className="text-[11px] font-mono font-bold uppercase tracking-widest text-amber-400">
            TRAINING FOCUS
          </span>
        </div>
        <span className="text-[10px] font-mono text-slate-500 uppercase">
          LPU Signal
        </span>
      </div>

      <div className="space-y-1">
        <h4 className="text-sm sm:text-base font-bold text-white tracking-tight">
          {activeFocus}
        </h4>
        <p className="text-xs text-slate-400 leading-relaxed font-normal">
          {displayReason}
        </p>
      </div>

      <div className="pt-1 flex items-center justify-between">
        <button
          type="button"
          onClick={handleAction}
          className="px-3.5 py-1.5 rounded-xs bg-trade-green hover:bg-emerald-400 text-slate-950 font-mono font-bold text-xs transition flex items-center space-x-1.5 shadow-sm cursor-pointer"
        >
          <Crosshair className="w-3.5 h-3.5" />
          <span>{drillActionLabel}</span>
          <ArrowRight className="w-3 h-3" />
        </button>
      </div>
    </div>
  );
};

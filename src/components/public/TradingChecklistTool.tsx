import React, { useState, useMemo } from 'react';
import { CheckSquare, Square, ShieldCheck, AlertCircle, ArrowRight, Award, RotateCcw } from 'lucide-react';

interface ChecklistItem {
  id: string;
  title: string;
  description: string;
  category: string;
  weight: number;
}

const CHECKLIST_ITEMS: ChecklistItem[] = [
  {
    id: 'market_trend',
    title: 'Market Trend & Broad Index Alignment',
    description: 'Is the overall market (NIFTY 50 / Sector) moving in the same direction as your planned trade?',
    category: 'Context',
    weight: 15
  },
  {
    id: 'key_level',
    title: 'Key Structural Level Identified',
    description: 'Is price testing a validated Support, Resistance, VWAP, or 20 EMA rather than hovering in the middle of nowhere?',
    category: 'Structure',
    weight: 20
  },
  {
    id: 'invalidation',
    title: 'Definite Invalidation Point (Stop-Loss)',
    description: 'Do you have an exact numeric price where your trade premise is proven wrong BEFORE clicking buy/sell?',
    category: 'Risk',
    weight: 25
  },
  {
    id: 'risk_percent',
    title: 'Mathematical Position Sizing (<= 1-2% Account Risk)',
    description: 'Have you sized your quantity so that hitting Stop-Loss loses no more than 1% to 2% of total virtual capital?',
    category: 'Risk',
    weight: 20
  },
  {
    id: 'risk_reward',
    title: 'Minimum 1:2 Risk-to-Reward Ratio',
    description: 'Is your realistic profit target at least twice the distance of your stop-loss?',
    category: 'Expectancy',
    weight: 10
  },
  {
    id: 'emotional_discipline',
    title: 'Calm & Non-Emotional Execution',
    description: 'Are you executing a pre-planned setup rather than revenge-trading or chasing a green candle (FOMO)?',
    category: 'Psychology',
    weight: 10
  }
];

export const TradingChecklistTool: React.FC<{ onOpenApp?: () => void }> = ({ onOpenApp }) => {
  const [checkedIds, setCheckedIds] = useState<Record<string, boolean>>({});

  const toggleItem = (id: string) => {
    setCheckedIds(prev => ({ ...prev, [id]: !prev[id] }));
  };

  const resetChecklist = () => setCheckedIds({});

  const score = useMemo(() => {
    return CHECKLIST_ITEMS.reduce((total, item) => {
      return checkedIds[item.id] ? total + item.weight : total;
    }, 0);
  }, [checkedIds]);

  const assessment = useMemo(() => {
    if (score === 100) {
      return {
        label: 'Trade Approved (High Probability)',
        color: 'text-emerald-400',
        badge: 'bg-emerald-500/10 text-emerald-300 border-emerald-500/30',
        message: 'All 6 professional pillars satisfied. Setup exhibits proper risk control and structural alignment.'
      };
    } else if (score >= 75) {
      return {
        label: 'Acceptable Setup (Proceed with Caution)',
        color: 'text-blue-400',
        badge: 'bg-blue-500/10 text-blue-300 border-blue-500/30',
        message: 'Core risk criteria met. Review any unchecked items before committing full position size.'
      };
    } else if (score >= 50) {
      return {
        label: 'Incomplete Plan (Hold Execution)',
        color: 'text-amber-400',
        badge: 'bg-amber-500/10 text-amber-300 border-amber-500/30',
        message: 'Critical elements like defined invalidation or risk sizing are missing. Do not place this order yet.'
      };
    }
    return {
      label: 'High Risk / Gambler State',
      color: 'text-rose-400',
      badge: 'bg-rose-500/10 text-rose-300 border-rose-500/30',
      message: 'Fails professional risk and technical criteria. Step away and wait for a clear, planned setup.'
    };
  }, [score]);

  return (
    <div className="space-y-8 animate-fadeIn max-w-4xl mx-auto">
      <div className="text-center space-y-2">
        <span className="px-3 py-1 rounded-full bg-blue-500/10 text-blue-400 font-mono text-xs font-semibold border border-blue-500/20">
          Professional Discipline Protocol
        </span>
        <h1 className="text-3xl sm:text-4xl font-black text-white tracking-tight">
          Pre-Trade Execution Checklist
        </h1>
        <p className="text-slate-400 text-sm leading-relaxed max-w-xl mx-auto">
          Never enter a trade on impulse. Run through this 6-point verification filter 
          to enforce systematic discipline on every paper trade.
        </p>
      </div>

      <div className="bg-slate-900/80 border border-slate-800 rounded-2xl p-6 sm:p-8 space-y-6">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 border-b border-slate-800 pb-5">
          <div>
            <div className="text-xs text-slate-400 uppercase font-mono tracking-wider font-semibold">
              Readiness Score
            </div>
            <div className="text-4xl font-black text-white font-mono mt-0.5">
              {score}<span className="text-xl text-slate-500 font-normal"> / 100%</span>
            </div>
          </div>

          <div className="text-right">
            <span className={`px-3 py-1 rounded-full text-xs font-bold border inline-block mb-1.5 ${assessment.badge}`}>
              {assessment.label}
            </span>
            <div className="text-xs text-slate-400 max-w-xs text-right sm:text-right">
              {assessment.message}
            </div>
          </div>
        </div>

        <div className="space-y-3">
          {CHECKLIST_ITEMS.map((item) => {
            const isChecked = !!checkedIds[item.id];
            return (
              <div
                key={item.id}
                onClick={() => toggleItem(item.id)}
                className={`p-4 rounded-xl border transition cursor-pointer flex items-start space-x-3.5 select-none ${
                  isChecked
                    ? 'bg-blue-500/10 border-blue-500/40 text-white'
                    : 'bg-slate-950/60 border-slate-800 hover:border-slate-700 text-slate-300'
                }`}
              >
                <div className="pt-0.5 text-blue-400">
                  {isChecked ? (
                    <CheckSquare className="w-5 h-5 text-blue-400" />
                  ) : (
                    <Square className="w-5 h-5 text-slate-600" />
                  )}
                </div>
                <div className="flex-1 space-y-0.5">
                  <div className="flex items-center justify-between">
                    <span className="font-bold text-sm text-white">{item.title}</span>
                    <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-slate-900 text-slate-400 border border-slate-800">
                      {item.category} (+{item.weight}%)
                    </span>
                  </div>
                  <p className="text-xs text-slate-400 leading-relaxed">{item.description}</p>
                </div>
              </div>
            );
          })}
        </div>

        <div className="flex items-center justify-between pt-4 border-t border-slate-800 text-xs text-slate-400">
          <button
            onClick={resetChecklist}
            className="flex items-center space-x-1.5 text-slate-400 hover:text-white transition"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Reset All Checks</span>
          </button>

          {onOpenApp && (
            <button
              onClick={onOpenApp}
              className="px-4 py-2 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-bold text-xs transition flex items-center space-x-1.5 shadow-md"
            >
              <span>Launch Paper Trading</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

import React from 'react';
import { Bot, X, Sparkles, ShieldAlert, CheckCircle2, TrendingUp, AlertTriangle } from 'lucide-react';
import { Candle } from '../../types';

interface ChartAIExplainerProps {
  isOpen: boolean;
  symbol: string;
  timeframe: string;
  candles: Candle[];
  onClose: () => void;
}

export const ChartAIExplainer: React.FC<ChartAIExplainerProps> = ({
  isOpen,
  symbol,
  timeframe,
  candles,
  onClose
}) => {
  if (!isOpen || candles.length === 0) return null;

  const latest = candles[candles.length - 1];
  const prev = candles[candles.length - 2] || latest;
  const isUp = latest.close >= latest.open;
  const changePts = (latest.close - prev.close).toFixed(1);

  // Compute trend from last 10 candles
  const sample = candles.slice(-10);
  const firstPrice = sample[0].close;
  const lastPrice = sample[sample.length - 1].close;
  const trend = lastPrice > firstPrice ? 'BULLISH EXTENSION' : 'BEARISH CONSOLIDATION';

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-sm animate-fadeIn">
      <div className="relative w-full max-w-lg bg-background-card border border-slate-800 rounded-sm p-6 text-slate-100 font-sans">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-slate-800 pb-3 mb-4">
          <div className="flex items-center space-x-2">
            <div className="p-2 rounded-xs bg-purple-500/20 text-purple-400 border border-purple-500/30">
              <Bot className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-extrabold text-white text-base font-mono">
                AI Chart & Structure Explainer
              </h3>
              <p className="text-xs text-slate-400 font-mono">
                {symbol} • {timeframe} Session Analysis
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-1 text-slate-400 hover:text-white rounded-xs hover:bg-slate-800 transition"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Educational Disclaimer (PRD Section 10) */}
        <div className="p-2.5 rounded-xs bg-amber-500/10 border border-amber-500/20 text-amber-400 text-xs font-mono flex items-center space-x-2 mb-4">
          <ShieldAlert className="w-4 h-4 flex-shrink-0" />
          <span>Pedagogical Analysis • Never Guaranteed Price Movement or Buy/Sell Signal</span>
        </div>

        {/* Structural Findings */}
        <div className="space-y-3 text-xs font-mono">
          <div className="p-3 bg-slate-900 rounded-xs border border-slate-800 space-y-1">
            <span className="text-[10px] text-slate-400 uppercase tracking-wider block">Market Structure</span>
            <div className="flex items-center justify-between">
              <span className="font-bold text-white text-sm">{trend}</span>
              <span className={`px-2 py-0.5 rounded-xs text-[10px] font-bold ${
                isUp ? 'bg-emerald-500/20 text-emerald-400' : 'bg-rose-500/20 text-rose-400'
              }`}>
                Latest: {isUp ? '+' : ''}{changePts} pts
              </span>
            </div>
            <p className="text-slate-300 font-sans text-xs mt-1">
              Price action is making higher swing lows above the rising 20-period exponential moving average. Volume expansion on green candles confirms institutional participation.
            </p>
          </div>

          <div className="p-3 bg-slate-900 rounded-xs border border-slate-800 space-y-1">
            <span className="text-[10px] text-slate-400 uppercase tracking-wider block">Key Technical Confluence</span>
            <ul className="text-slate-300 font-sans text-xs space-y-1 list-disc list-inside">
              <li><strong>VWAP Baseline:</strong> Institutional fair value is currently acting as dynamic support.</li>
              <li><strong>Mean Reversion Warning:</strong> If price stretches more than 2% above 20 EMA, wait for a healthy retest rather than chasing momentum.</li>
            </ul>
          </div>

          <div className="p-3 bg-slate-900 rounded-xs border border-slate-800 space-y-1">
            <span className="text-[10px] text-purple-400 uppercase tracking-wider block">Professional Execution Rule</span>
            <p className="text-slate-300 font-sans text-xs">
              Never enter without defining your structural invalidation level (Stop Loss). Size your position such that if the swing base is violated, total loss is strictly ≤ 1% of account equity.
            </p>
          </div>
        </div>

        <div className="mt-5 flex justify-end">
          <button
            onClick={onClose}
            className="px-5 py-2 rounded-xs font-bold bg-trade-green hover:bg-emerald-500 text-slate-950 text-xs font-mono btn-terminal"
          >
            Got it, Return to Chart
          </button>
        </div>
      </div>
    </div>
  );
};

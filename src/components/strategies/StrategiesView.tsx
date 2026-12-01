import React, { useState } from 'react';
import { Layers, CheckCircle2, ShieldAlert, Sparkles, ArrowRight, Plus, X, FileCode2, History } from 'lucide-react';
import { useTranslation } from '../../context/ThemeLanguageContext';
import { StrategySpecModal } from './StrategySpecModal';
import { StrategySpecification } from '../../types/curriculum';

interface StrategyItem {
  name: string;
  timeframe: string;
  avgRR: string;
  rules: string[];
}

export const StrategiesView: React.FC = () => {
  const { t } = useTranslation();
  // V7.0 True Zero-Start: 0 strategies for new users (PRD Section 2 & 6)
  const [strategies, setStrategies] = useState<StrategyItem[]>(() => {
    try {
      const saved = localStorage.getItem('trademaster_strategies');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isSpecModalOpen, setIsSpecModalOpen] = useState(false);
  const [selectedSpec, setSelectedSpec] = useState<StrategySpecification | null>(null);

  // Specifications state
  const [specifications, setSpecifications] = useState<StrategySpecification[]>(() => {
    try {
      const saved = localStorage.getItem('trademaster_specifications');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  const handleSaveSpecification = (spec: StrategySpecification) => {
    const existingIndex = specifications.findIndex(s => s.id === spec.id);
    let updated: StrategySpecification[];
    if (existingIndex >= 0) {
      updated = [...specifications];
      updated[existingIndex] = spec;
    } else {
      updated = [spec, ...specifications];
    }
    setSpecifications(updated);
    try {
      localStorage.setItem('trademaster_specifications', JSON.stringify(updated));
    } catch {}

    // Also add to quick playbook list if not already present
    const existingPlaybook = strategies.find(s => s.name === spec.name);
    if (!existingPlaybook) {
      const newPlaybook: StrategyItem = {
        name: spec.name,
        timeframe: spec.timeframe,
        avgRR: '1 : 2.5+',
        rules: [
          `Hypothesis: ${spec.hypothesis}`,
          `Entry: ${spec.entryRule}`,
          `Confirmation: ${spec.confirmationFilter}`,
          `Stop: ${spec.invalidationStop}`,
          `Exit: ${spec.exitTarget}`,
          `Sizing: ${spec.positionSizingConstraint}`
        ]
      };
      const updatedStrats = [newPlaybook, ...strategies];
      setStrategies(updatedStrats);
      try {
        localStorage.setItem('trademaster_strategies', JSON.stringify(updatedStrats));
      } catch {}
    }
  };
  const [name, setName] = useState('');
  const [timeframe, setTimeframe] = useState('5m');
  const [avgRR, setAvgRR] = useState('1 : 2.5');
  const [rules, setRules] = useState('1. Higher timeframe trend confirmation\n2. Wait for pullback to 20 EMA\n3. Enter on rejection candle\n4. Stop loss below swing pivot');

  const handleCreateStrategy = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return;

    const newStrat: StrategyItem = {
      name,
      timeframe,
      avgRR,
      rules: rules.split('\n').filter(r => r.trim().length > 0)
    };

    const updated = [...strategies, newStrat];
    setStrategies(updated);
    try {
      localStorage.setItem('trademaster_strategies', JSON.stringify(updated));
    } catch {}

    setIsModalOpen(false);
    setName('');
  };

  const handleLoadTemplate = () => {
    const template: StrategyItem = {
      name: '20 EMA Trend Pullback',
      timeframe: '5m / 15m',
      avgRR: '1 : 2.5',
      rules: [
        'Higher timeframe trend must be bullish (Price > 20 EMA)',
        'Wait for morning impulse breakout followed by low-volume 3-candle pullback',
        'Enter on hammer / bullish rejection candle touching the 20 EMA',
        'Stop loss strictly 2 ticks below pullback pivot low; Target day high pivot'
      ]
    };
    const updated = [template];
    setStrategies(updated);
    try {
      localStorage.setItem('trademaster_strategies', JSON.stringify(updated));
    } catch {}
  };

  return (
    <div className="max-w-6xl mx-auto px-4 py-8 space-y-6 animate-fadeIn font-sans">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-b border-slate-800 pb-5">
        <div>
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-trade-accent/10 text-trade-accent text-xs font-semibold mb-2 border border-trade-accent/20 font-mono">
            <Layers className="w-3.5 h-3.5" />
            <span>{t('strategies_title', 'Strategy Playbooks')}</span>
          </div>
          <h1 className="text-3xl font-extrabold text-white tracking-tight">{t('strategies_title', 'Strategy Playbooks')}</h1>
          <p className="text-xs sm:text-sm text-slate-400 mt-1">
            {t('strategies_subtitle', 'Build and test objective rules-based setups with defined entry, invalidation, and targets.')}
          </p>
        </div>

        <div className="flex items-center space-x-3">
          <button
            onClick={() => {
              setSelectedSpec(null);
              setIsSpecModalOpen(true);
            }}
            className="flex items-center space-x-2 px-4 py-2.5 rounded-xl font-bold text-xs bg-purple-600 hover:bg-purple-500 text-white shadow-md transition font-mono"
          >
            <FileCode2 className="w-4 h-4" />
            <span>P2-M6 Strategy Specification</span>
          </button>
          {strategies.length > 0 && (
            <button
              onClick={() => setIsModalOpen(true)}
              className="flex items-center space-x-2 px-4 py-2.5 rounded-xl font-bold text-xs bg-trade-green hover:bg-emerald-500 text-slate-950 shadow-md shadow-emerald-500/20 transition font-mono"
            >
              <Plus className="w-4 h-4" />
              <span>{t('strategies_newStrategy', 'Build New Strategy')}</span>
            </button>
          )}
        </div>
      </div>

      {/* Empty State (PRD Section 6) */}
      {strategies.length === 0 ? (
        <div className="bg-background-card border border-slate-800 rounded-2xl p-12 text-center flex flex-col items-center justify-center space-y-4 shadow-sm animate-fadeIn">
          <div className="w-16 h-16 rounded-2xl bg-slate-900 border border-slate-800 flex items-center justify-center text-purple-400">
            <Layers className="w-8 h-8" />
          </div>
          <div className="max-w-md space-y-1">
            <h3 className="text-lg font-bold text-white">{t('common_noData', 'No strategies yet')}</h3>
            <p className="text-xs text-slate-400">
              {t('strategies_subtitle', 'Create your first rules-based trading playbook with unambiguous entry criteria, stop placement rules, and target formulas.')}
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <button
              onClick={() => setIsModalOpen(true)}
              className="px-6 py-2.5 rounded-xl font-bold text-xs bg-trade-green hover:bg-emerald-500 text-slate-950 shadow-md shadow-emerald-500/20 transition font-mono flex items-center space-x-2"
            >
              <Plus className="w-4 h-4" />
              <span>{t('strategies_newStrategy', 'Build Your First Strategy')}</span>
            </button>
            <button
              onClick={handleLoadTemplate}
              className="px-4 py-2.5 rounded-xl text-xs bg-slate-800 hover:bg-slate-700 text-slate-300 border border-slate-700 transition font-mono"
            >
              Load Example Template
            </button>
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {strategies.map((strat, idx) => (
            <div key={idx} className="bg-background-card border border-slate-800 rounded-2xl p-6 flex flex-col justify-between shadow-sm hover:border-slate-700 transition">
              <div>
                <div className="flex items-center justify-between mb-3 text-xs font-mono">
                  <span className="px-2 py-0.5 rounded bg-slate-800 text-slate-400">{strat.timeframe}</span>
                  <span className="text-trade-accent font-bold">{t('strategies_riskReward', 'Planned R:R')}: {strat.avgRR}</span>
                </div>

                <h3 className="text-lg font-bold text-white mb-2">{strat.name}</h3>

                <div className="space-y-2 mb-6 text-xs text-slate-300">
                  <span className="font-semibold text-slate-400 uppercase tracking-wider text-[10px] block font-mono">{t('strategies_rules', 'Execution Rules')}:</span>
                  {strat.rules.map((rule, rIdx) => (
                    <div key={rIdx} className="flex items-start space-x-2">
                      <CheckCircle2 className="w-3.5 h-3.5 text-trade-green flex-shrink-0 mt-0.5" />
                      <span className="leading-relaxed">{rule}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="pt-3 border-t border-slate-800 text-[11px] text-slate-500 font-mono text-center">
                Custom User Playbook
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Build Strategy Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-fadeIn">
          <div className="relative w-full max-w-lg bg-background-card border border-slate-800 rounded-2xl shadow-2xl p-6 text-slate-100 font-sans">
            <div className="flex justify-between items-center border-b border-slate-800 pb-3 mb-4">
              <h3 className="text-base font-bold text-white font-mono">{t('strategies_newStrategy', 'Build Strategy Playbook')}</h3>
              <button onClick={() => setIsModalOpen(false)} className="text-slate-400 hover:text-white">
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleCreateStrategy} className="space-y-3 text-xs font-mono">
              <div>
                <label className="text-slate-400 block mb-1">{t('common_name', 'Strategy Name')}</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. 20 EMA Pullback"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full bg-slate-900 border border-slate-800 rounded p-2 text-white"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-slate-400 block mb-1">{t('strategies_timeframe', 'Execution Timeframe')}</label>
                  <input
                    type="text"
                    value={timeframe}
                    onChange={(e) => setTimeframe(e.target.value)}
                    className="w-full bg-slate-900 border border-slate-800 rounded p-2 text-white"
                  />
                </div>
                <div>
                  <label className="text-slate-400 block mb-1">{t('strategies_riskReward', 'Planned Target R:R')}</label>
                  <input
                    type="text"
                    value={avgRR}
                    onChange={(e) => setAvgRR(e.target.value)}
                    className="w-full bg-slate-900 border border-slate-800 rounded p-2 text-white"
                  />
                </div>
              </div>

              <div>
                <label className="text-slate-400 block mb-1">{t('strategies_rules', 'Rules Checklist (one per line)')}</label>
                <textarea
                  rows={4}
                  value={rules}
                  onChange={(e) => setRules(e.target.value)}
                  className="w-full bg-slate-900 border border-slate-800 rounded p-2 text-white text-xs font-mono"
                />
              </div>

              <button
                type="submit"
                className="w-full py-2.5 rounded-xl font-bold bg-trade-green text-slate-950 hover:bg-emerald-500 shadow-md font-mono mt-2"
              >
                {t('common_save', 'Save Strategy Playbook')}
              </button>
            </form>
          </div>
        </div>
      )}

      {/* P2-M6 Strategy Specification Artifact Modal */}
      <StrategySpecModal
        isOpen={isSpecModalOpen}
        onClose={() => setIsSpecModalOpen(false)}
        existingSpec={selectedSpec}
        onSaveSpec={handleSaveSpecification}
      />
    </div>
  );
};

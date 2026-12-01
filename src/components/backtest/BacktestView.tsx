import React, { useState } from 'react';
import { Sparkles, Play, BarChart2, CheckCircle2, RotateCcw, FlaskConical } from 'lucide-react';
import { useTranslation } from '../../context/ThemeLanguageContext';

export const BacktestView: React.FC = () => {
  const { t } = useTranslation();
  const [isRunning, setIsRunning] = useState(false);
  const [hasRun, setHasRun] = useState(false);

  const runSimulation = () => {
    setIsRunning(true);
    setTimeout(() => {
      setIsRunning(false);
      setHasRun(true);
    }, 1200);
  };

  return (
    <div className="max-w-6xl mx-auto px-4 py-8 space-y-6 animate-fadeIn font-sans">
      <div className="border-b border-slate-800 pb-5">
        <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-purple-500/10 text-purple-400 text-xs font-semibold mb-2 border border-purple-500/20 font-mono">
          <FlaskConical className="w-3.5 h-3.5" />
          <span>Quantitative Simulation Engine</span>
        </div>
        <h1 className="text-3xl font-extrabold text-white tracking-tight">{t('backtest_title', 'Statistical Backtesting')}</h1>
        <p className="text-xs sm:text-sm text-slate-400 mt-1">
          {t('backtest_subtitle', 'Simulate trade rules over 200+ historical sessions to verify positive expectancy and drawdown tolerance.')}
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="bg-background-card border border-slate-800 rounded-2xl p-6 shadow-sm space-y-4 text-xs font-mono">
          <h3 className="text-sm font-bold text-white uppercase tracking-wider">{t('backtest_title', 'Backtest Parameters')}</h3>

          <div>
            <label className="text-slate-400 block mb-1">{t('backtest_asset', 'Target Instrument')}</label>
            <select className="w-full bg-slate-900 border border-slate-800 rounded px-3 py-2 text-white">
              <option>NIFTY 50 (5 MIN)</option>
              <option>BANKNIFTY (15 MIN)</option>
              <option>RELIANCE (Daily)</option>
            </select>
          </div>

          <div>
            <label className="text-slate-400 block mb-1">{t('strategies_rules', 'Strategy Rule Set')}</label>
            <select className="w-full bg-slate-900 border border-slate-800 rounded px-3 py-2 text-white">
              <option>20 EMA Trend Pullback</option>
              <option>Opening Range Breakout (ORB)</option>
              <option>Consolidation Box Breakout</option>
            </select>
          </div>

          <div>
            <label className="text-slate-400 block mb-1">{t('backtest_period', 'Sample Size')}</label>
            <input 
              type="text" 
              defaultValue="250 Historical Sessions" 
              disabled 
              className="w-full bg-slate-950 border border-slate-800 rounded px-3 py-2 text-slate-400" 
            />
          </div>

          <button
            onClick={runSimulation}
            disabled={isRunning}
            className="w-full py-3 rounded-xl font-bold bg-trade-green hover:bg-emerald-500 text-slate-950 shadow-md transition flex items-center justify-center space-x-2"
          >
            <Play className="w-4 h-4" />
            <span>{isRunning ? 'Simulating 250 Sessions...' : t('backtest_runSimulation', 'Run Backtest Engine')}</span>
          </button>
        </div>

        <div className="lg:col-span-2 bg-background-card border border-slate-800 rounded-2xl p-6 shadow-sm flex flex-col justify-between">
          <div>
            <h3 className="text-sm font-bold text-white uppercase tracking-wider mb-4 font-mono">
              Backtest Performance Report
            </h3>

            {/* Empty State vs Results (PRD Section 6) */}
            {hasRun ? (
              <div className="space-y-6 animate-fadeIn">
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs font-mono text-center">
                  <div className="bg-slate-900 p-3 rounded-xl border border-slate-800">
                    <span className="text-slate-500 block">{t('backtest_totalTrades', 'Total Trades')}</span>
                    <span className="text-lg font-bold text-white">214</span>
                  </div>
                  <div className="bg-slate-900 p-3 rounded-xl border border-slate-800">
                    <span className="text-slate-500 block">{t('strategies_winRate', 'Win Rate')}</span>
                    <span className="text-lg font-bold text-trade-green">61.2%</span>
                  </div>
                  <div className="bg-slate-900 p-3 rounded-xl border border-slate-800">
                    <span className="text-slate-500 block">{t('backtest_profitFactor', 'Profit Factor')}</span>
                    <span className="text-lg font-bold text-sky-400">2.18</span>
                  </div>
                  <div className="bg-slate-900 p-3 rounded-xl border border-slate-800">
                    <span className="text-slate-500 block">{t('backtest_maxDrawdown', 'Max Drawdown')}</span>
                    <span className="text-lg font-bold text-rose-400">-5.8%</span>
                  </div>
                </div>

                <div className="p-4 bg-slate-950/70 border border-slate-800 rounded-xl text-xs font-mono text-slate-300 space-y-2">
                  <div className="text-trade-green font-bold flex items-center space-x-2">
                    <CheckCircle2 className="w-4 h-4" />
                    <span>Positive Statistical Expectancy Verified (+₹1,840 / trade average)</span>
                  </div>
                  <p className="text-slate-400 leading-relaxed font-sans">
                    Strategy shows resilience across low-volatility and trend expansion market regimes. Recommended minimum sample size of 100 manual paper trades before increasing risk allocation.
                  </p>
                </div>
              </div>
            ) : (
              <div className="py-12 px-4 text-center flex flex-col items-center justify-center space-y-4">
                <div className="w-16 h-16 rounded-2xl bg-slate-900 border border-slate-800 flex items-center justify-center text-sky-400">
                  <FlaskConical className="w-8 h-8" />
                </div>
                <div className="max-w-sm space-y-1">
                  <h4 className="text-base font-bold text-white">{t('common_noData', 'No backtests yet')}</h4>
                  <p className="text-xs text-slate-400 font-sans">
                    Configure your strategy rules on the left and run your first quantitative backtest to inspect expectancy and drawdown metrics.
                  </p>
                </div>
                <button
                  onClick={runSimulation}
                  disabled={isRunning}
                  className="px-6 py-2.5 rounded-xl font-bold text-xs bg-trade-green hover:bg-emerald-500 text-slate-950 shadow-md shadow-emerald-500/20 transition font-mono flex items-center space-x-2"
                >
                  <Play className="w-3.5 h-3.5" />
                  <span>{t('backtest_runSimulation', 'Run Your First Backtest')}</span>
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

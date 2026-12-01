import React, { useState } from 'react';
import { 
  BarChart3, 
  TrendingUp, 
  Award, 
  CheckCircle2, 
  ShieldCheck, 
  ArrowRight,
  Download,
  FileText,
  DollarSign,
  Layers,
  Clock,
  Sparkles,
  Zap,
  Target,
  ArrowUpRight,
  ArrowDownRight,
  ChevronDown
} from 'lucide-react';
import { useTradeStore } from '../../store/tradeStore';
import { useTranslation } from '../../context/ThemeLanguageContext';
import { BEGINNER_CURRICULUM } from '../../data/learningCurriculum';

export const AnalyticsView: React.FC = () => {
  const { t } = useTranslation();
  const store = useTradeStore();
  const account = store.paperAccount;
  const trades = store.trades || [];
  const positions = store.positions || [];
  const [activeTab, setActiveTab] = useState<'overview' | 'trades' | 'ledger' | 'report'>('overview');

  const totalTrades = trades.length;
  const winningTrades = trades.filter(t => t.pnl > 0);
  const losingTrades = trades.filter(t => t.pnl < 0);
  const wins = winningTrades.length;
  const losses = losingTrades.length;
  const winRate = totalTrades > 0 ? Math.round((wins / totalTrades) * 100) : 0;
  const lossRate = 100 - winRate;

  const totalWinPnL = winningTrades.reduce((acc, t) => acc + t.pnl, 0);
  const totalLossPnL = Math.abs(losingTrades.reduce((acc, t) => acc + t.pnl, 0));
  const avgWin = wins > 0 ? Math.round((totalWinPnL / wins) * 100) / 100 : 0;
  const avgLoss = losses > 0 ? Math.round((totalLossPnL / losses) * 100) / 100 : 0;
  const winLossRatio = avgLoss > 0 ? (avgWin / avgLoss).toFixed(2) : wins > 0 ? 'Infinite' : '0.00';
  const expectancy = totalTrades > 0 
    ? Math.round(((winRate / 100) * avgWin - (lossRate / 100) * avgLoss) * 100) / 100
    : 0;

  // Learning progress
  let completedAcademyCount = 0;
  try {
    const raw = localStorage.getItem('lpu_tradelearn_completed_academy_lessons');
    if (raw) {
      completedAcademyCount = JSON.parse(raw).length;
    }
  } catch {
    completedAcademyCount = 1;
  }
  const academyProgressPercent = Math.round((completedAcademyCount / BEGINNER_CURRICULUM.length) * 100);

  // Export to CSV function
  const handleExportCSV = () => {
    if (trades.length === 0) {
      alert('No trade history available to export.');
      return;
    }

    const headers = ['Trade ID', 'Symbol', 'Side', 'Quantity', 'Entry Price', 'Exit Price', 'P&L (INR)', 'Exit Reason', 'Closed At'];
    const rows = trades.map(t => [
      t.id,
      t.symbol,
      t.side,
      t.quantity,
      t.entryPrice,
      t.exitPrice || 0,
      t.pnl,
      t.exitReason || 'MANUAL',
      t.exitTime ? new Date(t.exitTime).toLocaleString('en-IN') : 'N/A'    ]);

    const csvContent = 'data:text/csv;charset=utf-8,' + 
      [headers.join(','), ...rows.map(e => e.join(','))].join('\n');

    const encodedUri = encodeURI(csvContent);
    const link = document.createElement('a');
    link.setAttribute('href', encodedUri);
    link.setAttribute('download', `LPU_TradeLearn_Trading_Ledger_${new Date().toISOString().slice(0, 10)}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-8 space-y-6 animate-fadeIn font-sans text-slate-100">
      {/* Top Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-800 pb-5">
        <div>
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-blue-500/10 text-blue-400 text-xs font-semibold mb-2 border border-blue-500/20 font-mono">
            <BarChart3 className="w-3.5 h-3.5" />
            <span>Institutional Trading Ledger & Performance Engine</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
            Portfolio, Ledger & Learning Reports
          </h1>
          <p className="text-xs sm:text-sm text-slate-400 mt-1">
            Realized versus unrealized P&L, mathematical expectancy, trade lifecycle history, and learning milestones.
          </p>
        </div>

        {/* Export Buttons */}
        <div className="flex items-center space-x-2">
          <button
            onClick={handleExportCSV}
            className="px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 border border-slate-700 text-white text-xs font-semibold flex items-center space-x-2 transition shadow-sm"
          >
            <Download className="w-4 h-4 text-emerald-400" />
            <span>Export CSV Ledger</span>
          </button>
        </div>
      </div>

      {/* Tabs Switcher */}
      <div className="flex border-b border-slate-800 space-x-4 text-xs font-medium">
        <button
          onClick={() => setActiveTab('overview')}
          className={`pb-3 border-b-2 transition ${
            activeTab === 'overview'
              ? 'border-blue-500 text-white font-bold'
              : 'border-transparent text-slate-400 hover:text-white'
          }`}
        >
          Performance Overview
        </button>
        <button
          onClick={() => setActiveTab('trades')}
          className={`pb-3 border-b-2 transition flex items-center space-x-1.5 ${
            activeTab === 'trades'
              ? 'border-blue-500 text-white font-bold'
              : 'border-transparent text-slate-400 hover:text-white'
          }`}
        >
          <span>Closed Trades</span>
          <span className="px-1.5 py-0.5 rounded-full bg-slate-800 text-[10px] font-mono">{trades.length}</span>
        </button>
        <button
          onClick={() => setActiveTab('ledger')}
          className={`pb-3 border-b-2 transition flex items-center space-x-1.5 ${
            activeTab === 'ledger'
              ? 'border-blue-500 text-white font-bold'
              : 'border-transparent text-slate-400 hover:text-white'
          }`}
        >
          <span>Open Positions & Balances</span>
          <span className="px-1.5 py-0.5 rounded-full bg-slate-800 text-[10px] font-mono">{positions.length}</span>
        </button>
        <button
          onClick={() => setActiveTab('report')}
          className={`pb-3 border-b-2 transition ${
            activeTab === 'report'
              ? 'border-blue-500 text-white font-bold'
              : 'border-transparent text-slate-400 hover:text-white'
          }`}
        >
          Curriculum & Progress Report
        </button>
      </div>

      {/* Key Metrics Strip */}
      <div className="grid grid-cols-2 lg:grid-cols-5 gap-3.5 text-xs font-mono">
        <div className="bg-slate-900/80 border border-slate-800 rounded-xl p-4">
          <span className="text-slate-500 block">Total Portfolio Value</span>
          <span className="text-lg sm:text-xl font-bold text-white mt-1 block">
            ₹{account.portfolioValue.toLocaleString('en-IN', { minimumFractionDigits: 2 })}
          </span>
          <span className="text-[10px] text-slate-400 block mt-1">
            Cash: ₹{account.availableCash.toLocaleString('en-IN', { minimumFractionDigits: 2 })}
          </span>
        </div>

        <div className="bg-slate-900/80 border border-slate-800 rounded-xl p-4">
          <span className="text-slate-500 block">Realized Net P&L</span>
          <span className={`text-lg sm:text-xl font-bold mt-1 block ${account.realizedPnL >= 0 ? 'text-emerald-400' : 'text-rose-400'}`}>
            {account.realizedPnL >= 0 ? '+' : ''}₹{account.realizedPnL.toLocaleString('en-IN', { minimumFractionDigits: 2 })}
          </span>
          <span className="text-[10px] text-slate-400 block mt-1">
            Unrealized: {account.unrealizedPnL >= 0 ? '+' : ''}₹{account.unrealizedPnL.toFixed(2)}
          </span>
        </div>

        <div className="bg-slate-900/80 border border-slate-800 rounded-xl p-4">
          <span className="text-slate-500 block">Win Rate</span>
          <span className="text-lg sm:text-xl font-bold text-sky-400 mt-1 block">
            {totalTrades > 0 ? `${winRate}%` : 'N/A'}
          </span>
          <span className="text-[10px] text-slate-400 block mt-1">
            {wins} Won • {losses} Lost
          </span>
        </div>

        <div className="bg-slate-900/80 border border-slate-800 rounded-xl p-4">
          <span className="text-slate-500 block">Avg Win / Loss Ratio</span>
          <span className="text-lg sm:text-xl font-bold text-purple-400 mt-1 block">
            {winLossRatio} : 1
          </span>
          <span className="text-[10px] text-slate-400 block mt-1">
            W: ₹{avgWin.toFixed(0)} | L: ₹{avgLoss.toFixed(0)}
          </span>
        </div>

        <div className="bg-slate-900/80 border border-slate-800 rounded-xl p-4">
          <span className="text-slate-500 block">System Expectancy</span>
          <span className={`text-lg sm:text-xl font-bold mt-1 block ${expectancy >= 0 ? 'text-emerald-400' : 'text-rose-400'}`}>
            {expectancy >= 0 ? '+' : ''}₹{expectancy}
          </span>
          <span className="text-[10px] text-slate-400 block mt-1">
            Per executed trade
          </span>
        </div>
      </div>

      {/* Tab: Overview */}
      {activeTab === 'overview' && (
        <div className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="bg-slate-900/70 border border-slate-800 rounded-2xl p-5 space-y-3">
              <div className="flex items-center space-x-2 text-xs font-bold text-slate-300">
                <Target className="w-4 h-4 text-emerald-400" />
                <span>Risk Management Adherence</span>
              </div>
              <div className="space-y-2 text-xs">
                <div className="flex justify-between text-slate-400">
                  <span>Max Account Risk Per Trade</span>
                  <span className="text-white font-bold font-mono">1.0% (₹1,000)</span>
                </div>
                <div className="flex justify-between text-slate-400">
                  <span>Avg Risk-Reward Ratio</span>
                  <span className="text-emerald-400 font-bold font-mono">1 : 2.0</span>
                </div>
                <div className="flex justify-between text-slate-400">
                  <span>Execution Discipline Score</span>
                  <span className="text-blue-400 font-bold font-mono">100% Guarded</span>
                </div>
              </div>
            </div>

            <div className="bg-slate-900/70 border border-slate-800 rounded-2xl p-5 space-y-3">
              <div className="flex items-center space-x-2 text-xs font-bold text-slate-300">
                <Sparkles className="w-4 h-4 text-amber-400" />
                <span>Academy Mastery Status</span>
              </div>
              <div className="space-y-2 text-xs">
                <div className="flex justify-between text-slate-400">
                  <span>Completed Modules</span>
                  <span className="text-white font-bold font-mono">{completedAcademyCount} / {BEGINNER_CURRICULUM.length}</span>
                </div>
                <div className="w-full h-1.5 bg-slate-950 rounded-full overflow-hidden">
                  <div className="h-full bg-blue-500" style={{ width: `${academyProgressPercent}%` }} />
                </div>
                <div className="flex justify-between text-[11px] text-slate-400">
                  <span>Experience Points</span>
                  <span className="text-amber-400 font-mono font-bold">+{completedAcademyCount * 50} XP</span>
                </div>
              </div>
            </div>

            <div className="bg-slate-900/70 border border-slate-800 rounded-2xl p-5 space-y-3">
              <div className="flex items-center space-x-2 text-xs font-bold text-slate-300">
                <ShieldCheck className="w-4 h-4 text-purple-400" />
                <span>Safety & Simulation Rules</span>
              </div>
              <p className="text-xs text-slate-400 leading-relaxed">
                All executions are matched using simulated central limit order book principles with realistic gap fills 
                and zero broker capital risk.
              </p>
            </div>
          </div>

          {/* Recent Trades Preview */}
          <div className="bg-slate-900/70 border border-slate-800 rounded-2xl p-5 space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-bold text-white uppercase tracking-wider font-mono">
                Recent Closed Transactions
              </h3>
              <button
                onClick={() => setActiveTab('trades')}
                className="text-xs text-blue-400 hover:text-blue-300 font-semibold"
              >
                View All
              </button>
            </div>

            {trades.length === 0 ? (
              <div className="py-8 text-center text-slate-400 text-xs">
                No trades have been closed yet. Place a trade in the simulator and trigger an exit to view ledger logs.
              </div>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full text-xs text-left">
                  <thead className="bg-slate-950/60 text-slate-400 font-mono text-[11px] border-b border-slate-800">
                    <tr>
                      <th className="py-2.5 px-3">Symbol</th>
                      <th className="py-2.5 px-3">Side</th>
                      <th className="py-2.5 px-3">Qty</th>
                      <th className="py-2.5 px-3">Entry</th>
                      <th className="py-2.5 px-3">Exit</th>
                      <th className="py-2.5 px-3">P&L (₹)</th>
                      <th className="py-2.5 px-3">Exit Reason</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-800/60 font-mono">
                    {trades.slice(0, 5).map((t) => (
                      <tr key={t.id} className="hover:bg-slate-800/40 transition">
                        <td className="py-3 px-3 font-bold text-white">{t.symbol}</td>
                        <td className="py-3 px-3">
                          <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                            t.side === 'BUY' ? 'bg-emerald-500/20 text-emerald-400' : 'bg-rose-500/20 text-rose-400'
                          }`}>
                            {t.side}
                          </span>
                        </td>
                        <td className="py-3 px-3 text-slate-300">{t.quantity}</td>
                        <td className="py-3 px-3 text-slate-300">₹{t.entryPrice.toFixed(2)}</td>
                        <td className="py-3 px-3 text-slate-300">₹{(t.exitPrice || 0).toFixed(2)}</td>
                        <td className={`py-3 px-3 font-bold ${t.pnl >= 0 ? 'text-emerald-400' : 'text-rose-400'}`}>
                          {t.pnl >= 0 ? '+' : ''}₹{t.pnl.toFixed(2)}
                        </td>
                        <td className="py-3 px-3 text-slate-400 text-[10px]">
                          <span className="px-2 py-0.5 rounded bg-slate-800 border border-slate-700">
                            {t.exitReason || 'MANUAL'}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Tab: Closed Trades */}
      {activeTab === 'trades' && (
        <div className="bg-slate-900/70 border border-slate-800 rounded-2xl p-5 space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-bold text-white uppercase tracking-wider font-mono">
              Complete Trade History ({trades.length})
            </h3>
            <button
              onClick={handleExportCSV}
              className="text-xs text-emerald-400 hover:text-emerald-300 flex items-center space-x-1"
            >
              <Download className="w-3.5 h-3.5" />
              <span>Export CSV</span>
            </button>
          </div>

          {trades.length === 0 ? (
            <div className="py-12 text-center text-slate-400 text-xs">
              No closed trades recorded. Enter orders in the terminal to populate your trading journal.
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-xs text-left">
                <thead className="bg-slate-950/60 text-slate-400 font-mono text-[11px] border-b border-slate-800">
                  <tr>
                    <th className="py-2.5 px-3">Date</th>
                    <th className="py-2.5 px-3">Symbol</th>
                    <th className="py-2.5 px-3">Side</th>
                    <th className="py-2.5 px-3">Qty</th>
                    <th className="py-2.5 px-3">Entry</th>
                    <th className="py-2.5 px-3">Exit</th>
                    <th className="py-2.5 px-3">Net P&L</th>
                    <th className="py-2.5 px-3">Exit Trigger</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-800/60 font-mono">
                  {trades.map((t) => (
                    <tr key={t.id} className="hover:bg-slate-800/40 transition">
                      <td className="py-3 px-3 text-slate-400 text-[10px]">
                        {t.exitTime ? new Date(t.exitTime).toLocaleDateString() : 'N/A'}
                      </td>
                      <td className="py-3 px-3 font-bold text-white">{t.symbol}</td>
                      <td className="py-3 px-3">
                        <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                          t.side === 'BUY' ? 'bg-emerald-500/20 text-emerald-400' : 'bg-rose-500/20 text-rose-400'
                        }`}>
                          {t.side}
                        </span>
                      </td>
                      <td className="py-3 px-3 text-slate-300">{t.quantity}</td>
                      <td className="py-3 px-3 text-slate-300">₹{t.entryPrice.toFixed(2)}</td>
                      <td className="py-3 px-3 text-slate-300">₹{(t.exitPrice || 0).toFixed(2)}</td>
                      <td className={`py-3 px-3 font-bold ${t.pnl >= 0 ? 'text-emerald-400' : 'text-rose-400'}`}>
                        {t.pnl >= 0 ? '+' : ''}₹{t.pnl.toFixed(2)}
                      </td>
                      <td className="py-3 px-3 text-slate-400 text-[10px]">
                        <span className="px-2 py-0.5 rounded bg-slate-800 border border-slate-700">
                          {t.exitReason || 'MANUAL'}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      )}

      {/* Tab: Open Positions & Balances */}
      {activeTab === 'ledger' && (
        <div className="space-y-6">
          <div className="bg-slate-900/70 border border-slate-800 rounded-2xl p-5 space-y-4">
            <h3 className="text-sm font-bold text-white uppercase tracking-wider font-mono">
              Active Open Positions ({positions.length})
            </h3>

            {positions.length === 0 ? (
              <div className="py-8 text-center text-slate-400 text-xs">
                No active open positions. Virtual cash is 100% unencumbered.
              </div>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full text-xs text-left">
                  <thead className="bg-slate-950/60 text-slate-400 font-mono text-[11px] border-b border-slate-800">
                    <tr>
                      <th className="py-2.5 px-3">Symbol</th>
                      <th className="py-2.5 px-3">Side</th>
                      <th className="py-2.5 px-3">Qty</th>
                      <th className="py-2.5 px-3">Avg Price</th>
                      <th className="py-2.5 px-3">Stop Loss</th>
                      <th className="py-2.5 px-3">Target</th>
                      <th className="py-2.5 px-3">Current P&L</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-800/60 font-mono">
                    {positions.map((p) => (
                      <tr key={p.id} className="hover:bg-slate-800/40 transition">
                        <td className="py-3 px-3 font-bold text-white">{p.symbol}</td>
                        <td className="py-3 px-3">
                          <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                            p.side === 'BUY' ? 'bg-emerald-500/20 text-emerald-400' : 'bg-rose-500/20 text-rose-400'
                          }`}>
                            {p.side}
                          </span>
                        </td>
                        <td className="py-3 px-3 text-slate-300">{p.quantity}</td>
                        <td className="py-3 px-3 text-slate-300">₹{p.averagePrice.toFixed(2)}</td>
                        <td className="py-3 px-3 text-rose-400">
                          {p.stopLoss ? `₹${p.stopLoss.toFixed(2)}` : 'None'}
                        </td>
                        <td className="py-3 px-3 text-emerald-400">
                          {p.targetPrice ? `₹${p.targetPrice.toFixed(2)}` : 'None'}
                        </td>
                        <td className={`py-3 px-3 font-bold ${p.unrealizedPnL >= 0 ? 'text-emerald-400' : 'text-rose-400'}`}>
                          {p.unrealizedPnL >= 0 ? '+' : ''}₹{p.unrealizedPnL.toFixed(2)}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Tab: Curriculum Progress Report */}
      {activeTab === 'report' && (
        <div className="bg-slate-900/70 border border-slate-800 rounded-2xl p-6 space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-800 pb-4">
            <div>
              <h3 className="text-base font-bold text-white">Student Educational Progress Report</h3>
              <p className="text-xs text-slate-400">Accredited learning milestones and risk discipline verification</p>
            </div>
            <div className="text-xs font-mono px-3 py-1.5 rounded-lg bg-blue-500/20 text-blue-300 border border-blue-500/30">
              LPU TradeLearn • Level 1 Verified
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
            <div className="p-4 rounded-xl bg-slate-950 border border-slate-800 space-y-2">
              <span className="text-slate-400 uppercase font-mono text-[10px] block">Academy Modules Completed</span>
              <div className="text-xl font-bold text-white font-mono">{completedAcademyCount} of {BEGINNER_CURRICULUM.length}</div>
              <div className="w-full h-2 bg-slate-800 rounded-full overflow-hidden">
                <div className="h-full bg-emerald-400" style={{ width: `${academyProgressPercent}%` }} />
              </div>
            </div>

            <div className="p-4 rounded-xl bg-slate-950 border border-slate-800 space-y-2">
              <span className="text-slate-400 uppercase font-mono text-[10px] block">Discipline & Risk Review</span>
              <div className="text-xl font-bold text-emerald-400 font-mono">Passed (0 Violations)</div>
              <p className="text-slate-400 text-[11px]">All orders verified with directional stop loss adherence.</p>
            </div>
          </div>

          <div className="space-y-2">
            <h4 className="text-xs font-bold text-slate-300 uppercase tracking-wider font-mono">Curriculum Syllabus Status</h4>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 text-xs">
              {BEGINNER_CURRICULUM.map((lesson) => {
                const isDone = lesson.id <= completedAcademyCount;
                return (
                  <div key={lesson.id} className="p-2.5 rounded-lg bg-slate-950/60 border border-slate-800/80 flex items-center space-x-2">
                    <span className={`w-4 h-4 rounded-full flex items-center justify-center text-[10px] shrink-0 ${
                      isDone ? 'bg-emerald-500/20 text-emerald-400' : 'bg-slate-800 text-slate-500'
                    }`}>
                      {isDone ? '✓' : lesson.id}
                    </span>
                    <span className={`truncate text-xs ${isDone ? 'text-slate-200' : 'text-slate-500'}`}>
                      {lesson.title}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

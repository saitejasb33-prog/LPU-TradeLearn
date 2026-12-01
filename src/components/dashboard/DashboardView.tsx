import React, { useState, useEffect } from 'react';
import { 
  BookOpen, 
  Wallet, 
  ArrowRight, 
  Award, 
  ShieldCheck, 
  AlertTriangle, 
  FileText, 
  Play, 
  Target, 
  Eye, 
  Star, 
  Activity,
  TrendingUp,
  TrendingDown,
  ArrowUpRight,
  ArrowDownRight,
  BarChart3,
  Layers,
  Bot,
  Clock,
  CheckCircle2,
  Sparkles
} from 'lucide-react';
import { useTradeStore } from '../../store/tradeStore';
import { ComponentErrorBoundary } from '../common/ErrorBoundary';
import { getTimeBasedGreeting } from '../../utils/greeting';
import { useTranslation } from '../../context/ThemeLanguageContext';
import { getLocalizedDrillTitle } from '../../i18n';
import { TrainingSignal } from '../common/TrainingSignal';

interface DashboardViewProps {
  onNavigate: (tab: string) => void;
}

export const DashboardView: React.FC<DashboardViewProps> = ({ onNavigate }) => {
  const store = useTradeStore();
  const user = store.user;
  const profile = store.profile;
  const traderProfile = store.traderProfile;
  const dailyDrill = store.dailyDrill;
  const weaknesses = store.traderWeaknesses || [];
  const trades = store.trades || [];
  const recentTrade = trades[0] || null;
  const recentReviewScore = recentTrade ? store.recentTradeQualityScores[recentTrade.id] : null;

  const paper = store.paperAccount || {
    portfolioValue: 100000,
    availableCash: 100000,
    cashBalance: 100000,
    realizedPnL: 0,
    unrealizedPnL: 0,
    totalPnL: 0,
    totalTrades: 0,
    winningTrades: 0,
    losingTrades: 0,
    winRate: 0
  };

  const openPositionsCount = store.positions?.length || 0;
  const declaredLevel = profile?.experienceLevel || 'Beginner';
  const overallSkill = traderProfile ? (traderProfile.overallSkillScore ?? 0) : 0;
  const currentFocus = traderProfile?.currentFocus || 'Support & Resistance Invalidation';
  const primaryWeakness = weaknesses[0] || null;

  // Real skills from traderProfile if available
  const allSkills = traderProfile?.skills || [];
  const technicalSkills = allSkills.filter(s => s.category === 'Technical Analysis');
  const decisionSkills = allSkills.filter(s => s.category !== 'Technical Analysis');

  const roadmap = Array.isArray(store.roadmap) && store.roadmap.length > 0 ? store.roadmap : [];
  let totalLessonsCount = store.totalLessonsCount || 0;
  let completedLessonsCount = store.completedLessonsCount || 0;

  if (totalLessonsCount === 0 && roadmap.length > 0) {
    roadmap.forEach(lvl => {
      if (lvl && Array.isArray(lvl.modules)) {
        lvl.modules.forEach(m => {
          totalLessonsCount += 1;
          if (m?.status === 'COMPLETED') completedLessonsCount += 1;
        });
      }
    });
  }

  const overallRoadmapProgress = totalLessonsCount > 0 
    ? Math.round((completedLessonsCount / totalLessonsCount) * 100) 
    : 0;

  const currentLevel = roadmap.find(lvl => (lvl?.progress ?? 0) < 100) || roadmap[0] || {
    id: 1,
    title: 'Market Foundations',
    modules: []
  };

  const activeModule = (currentLevel?.modules && Array.isArray(currentLevel.modules))
    ? (currentLevel.modules.find(m => m?.status === 'IN_PROGRESS') || currentLevel.modules[0] || {
        id: 'm1-1',
        title: 'How Stock Exchanges & Brokers Work (NSE & BSE)',
        summary: 'Understand clearing corporations, order matching engines, and regulatory safeguards.'
      })
    : {
        id: 'm1-1',
        title: 'How Stock Exchanges & Brokers Work (NSE & BSE)',
        summary: 'Understand clearing corporations, order matching engines, and regulatory safeguards.'
      };

  const userLevel = (user?.experienceLevel || profile?.experienceLevel || 'BEGINNER').toUpperCase();

  const { language } = useTranslation();
  const [greeting, setGreeting] = useState<string>(() => getTimeBasedGreeting(new Date(), language));

  useEffect(() => {
    setGreeting(getTimeBasedGreeting(new Date(), language));
    const intervalId = setInterval(() => {
      const currentGreeting = getTimeBasedGreeting(new Date(), language);
      setGreeting(prev => (prev !== currentGreeting ? currentGreeting : prev));
    }, 30000);
    return () => clearInterval(intervalId);
  }, [language]);

  const displayName = user?.displayName || user?.name || 'Trader';
  const hasFetchedDrillRef = React.useRef<string | null>(null);

  useEffect(() => {
    if (user?.id) {
      const key = `${user.id}_${userLevel}`;
      if (hasFetchedDrillRef.current !== key) {
        hasFetchedDrillRef.current = key;
        store.loadDailyDrill();
      }
    }
  }, [user?.id, userLevel]);

  // Evidence requirement check: has user completed enough decisions to form a reliable profile?
  const hasSufficientEvidence = trades.length >= 3 || (allSkills.length > 0 && allSkills.some(s => s.evidenceCount >= 3));

  // Is the user brand new (0 trades, 0 open positions, 0 completed lessons)?
  const isNewTrader = trades.length === 0 && openPositionsCount === 0 && completedLessonsCount === 0;

  // Real market overview instruments
  const marketInstruments = store.instruments?.slice(0, 4) || [];

  // PnL metrics calculation from real data
  const totalPnL = paper.totalPnL || (paper.realizedPnL + paper.unrealizedPnL) || 0;
  const isPnLPositive = totalPnL >= 0;
  const pnlPercent = paper.portfolioValue > 0 ? ((totalPnL / 100000) * 100).toFixed(2) : '0.00';

  // Win rate metric from real data
  const winRate = paper.totalTrades > 0 
    ? (paper.winRate || ((paper.winningTrades / paper.totalTrades) * 100)).toFixed(1)
    : '0.0';

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 space-y-6 animate-fadeIn font-sans text-slate-100">

      {/* 1. WELCOME & CONTEXT SECTION */}
      <div className="bg-gradient-to-r from-slate-900 via-slate-900/95 to-slate-950 border border-slate-800 rounded-2xl p-6 sm:p-7 relative overflow-hidden shadow-xl">
        <div className="absolute -top-24 -right-24 w-72 h-72 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none" />
        
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 relative z-10">
          <div className="space-y-2">
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center px-2.5 py-0.5 rounded-md text-[11px] font-semibold bg-emerald-500/15 text-emerald-400 border border-emerald-500/30 tracking-wide">
                LPU TRADELEARN
              </span>
              <span className="inline-flex items-center px-2.5 py-0.5 rounded-md text-[11px] font-mono text-slate-400 bg-slate-800/80 border border-slate-700/60">
                {declaredLevel} Track
              </span>
              <span className="inline-flex items-center px-2 py-0.5 rounded-md text-[10px] text-amber-400 bg-amber-500/10 border border-amber-500/20 font-medium">
                Paper Trading Only
              </span>
            </div>

            <div className="flex items-baseline gap-3">
              <h1 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
                {greeting}, {displayName}
              </h1>
            </div>

            <p className="text-sm text-slate-400 max-w-2xl leading-relaxed">
              {isNewTrader 
                ? 'Welcome to your simulated trading environment. Practice setups, test risk-reward discipline, and master market patterns without risking real capital.'
                : 'Focus on disciplined execution. In professional trading, consistent process always triumphs over short-term market noise.'}
            </p>
          </div>

          {/* Quick Primary Actions */}
          <div className="flex flex-wrap items-center gap-3 flex-shrink-0">
            <button
              onClick={() => store.setDailyDrillModalOpen(true)}
              className="px-4 py-2.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold text-xs transition flex items-center space-x-2 shadow-lg shadow-emerald-500/20 cursor-pointer"
            >
              <Play className="w-4 h-4 fill-current" />
              <span>Today's Focus Drill</span>
            </button>
            <button
              onClick={() => onNavigate('simulator')}
              className="px-4 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-white border border-slate-700 text-xs font-semibold transition flex items-center space-x-2 cursor-pointer"
            >
              <TrendingUp className="w-4 h-4 text-emerald-400" />
              <span>Open Terminal</span>
            </button>
          </div>
        </div>

        {/* Onboarding context for brand new traders */}
        {isNewTrader && (
          <div className="mt-5 pt-4 border-t border-slate-800/80 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs bg-emerald-950/20 rounded-xl p-3.5 border border-emerald-500/20">
            <div className="flex items-center space-x-2.5 text-emerald-300">
              <Sparkles className="w-4 h-4 text-emerald-400 flex-shrink-0" />
              <span>
                <strong>₹100,000 Starting Virtual Capital Credited.</strong> Zero financial risk. Explore charts, orders, and stop-loss placement freely.
              </span>
            </div>
            <button
              onClick={() => onNavigate('learn')}
              className="text-emerald-400 hover:text-emerald-300 font-semibold flex items-center space-x-1 cursor-pointer underline flex-shrink-0"
            >
              <span>Explore Curriculum</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        )}

        {/* Embedded Training Signal */}
        {!isNewTrader && (
          <div className="mt-4 pt-3.5 border-t border-slate-800/80">
            <TrainingSignal
              focusTitle={primaryWeakness?.title || currentFocus}
              reason={primaryWeakness 
                ? `Detected in ${primaryWeakness.occurrenceCount} of last ${primaryWeakness.sampleSize} simulated trades`
                : 'Targeted drill aligned with your current learning stage'}
              onAction={() => store.setDailyDrillModalOpen(true)}
              drillActionLabel="Launch Targeted Drill"
            />
          </div>
        )}
      </div>

      {/* 2. PORTFOLIO SUMMARY (REAL PERSISTED DATA) */}
      <ComponentErrorBoundary componentName="Portfolio Summary">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
          
          {/* Main Balance Card */}
          <div 
            onClick={() => onNavigate('simulator')}
            className="lg:col-span-2 bg-slate-900/90 border border-slate-800 hover:border-slate-700/80 rounded-2xl p-5 sm:p-6 transition cursor-pointer group shadow-md"
          >
            <div className="flex items-center justify-between text-xs text-slate-400 uppercase tracking-wider font-semibold mb-2">
              <span className="flex items-center space-x-2">
                <Wallet className="w-4 h-4 text-emerald-400" />
                <span>Virtual Portfolio Value</span>
              </span>
              <span className="text-[11px] font-mono text-slate-500">Live Paper Account</span>
            </div>

            <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-2 mt-1">
              <div className="text-3xl sm:text-4xl font-black font-mono tracking-tight text-white group-hover:text-emerald-400 transition-colors">
                ₹{paper.portfolioValue.toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
              </div>

              <div className={`inline-flex items-center space-x-1.5 px-3 py-1 rounded-lg text-xs font-mono font-bold ${
                isPnLPositive ? 'bg-emerald-500/15 text-emerald-400 border border-emerald-500/30' : 'bg-rose-500/15 text-rose-400 border border-rose-500/30'
              }`}>
                {isPnLPositive ? <ArrowUpRight className="w-3.5 h-3.5" /> : <ArrowDownRight className="w-3.5 h-3.5" />}
                <span>{isPnLPositive ? '+' : ''}₹{totalPnL.toFixed(2)} ({isPnLPositive ? '+' : ''}{pnlPercent}%)</span>
              </div>
            </div>

            <div className="grid grid-cols-3 gap-4 mt-5 pt-4 border-t border-slate-800/80 text-xs font-mono">
              <div>
                <span className="text-slate-500 block text-[11px]">Available Cash</span>
                <span className="text-white font-bold text-sm">
                  ₹{paper.availableCash.toLocaleString('en-IN', { maximumFractionDigits: 0 })}
                </span>
              </div>
              <div>
                <span className="text-slate-500 block text-[11px]">Realized P&L</span>
                <span className={`font-bold text-sm ${paper.realizedPnL >= 0 ? 'text-emerald-400' : 'text-rose-400'}`}>
                  {paper.realizedPnL >= 0 ? '+' : ''}₹{paper.realizedPnL.toFixed(2)}
                </span>
              </div>
              <div>
                <span className="text-slate-500 block text-[11px]">Open Positions</span>
                <span className="text-white font-bold text-sm">
                  {openPositionsCount} {openPositionsCount === 1 ? 'Holding' : 'Holdings'}
                </span>
              </div>
            </div>
          </div>

          {/* Performance & Win Rate Card */}
          <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-5 sm:p-6 flex flex-col justify-between shadow-md">
            <div>
              <div className="flex items-center justify-between text-xs text-slate-400 uppercase tracking-wider font-semibold mb-2">
                <span className="flex items-center space-x-2">
                  <Activity className="w-4 h-4 text-sky-400" />
                  <span>Execution Quality</span>
                </span>
                <span className="text-[11px] font-mono text-slate-500">
                  {paper.totalTrades} {paper.totalTrades === 1 ? 'Trade' : 'Trades'}
                </span>
              </div>

              <div className="mt-3 space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-xs text-slate-400">Win Rate</span>
                  <span className="text-lg font-bold font-mono text-white">{winRate}%</span>
                </div>
                <div className="w-full h-2 bg-slate-950 rounded-full overflow-hidden border border-slate-800">
                  <div 
                    className="h-full bg-emerald-500 transition-all duration-500"
                    style={{ width: `${Math.min(100, Math.max(0, parseFloat(winRate)))}%` }}
                  />
                </div>

                <div className="flex items-center justify-between pt-2 text-xs border-t border-slate-800/80">
                  <span className="text-slate-400">Wins / Losses</span>
                  <span className="font-mono text-slate-200">
                    <span className="text-emerald-400 font-bold">{paper.winningTrades}W</span>
                    <span className="text-slate-500 mx-1.5">•</span>
                    <span className="text-rose-400 font-bold">{paper.losingTrades}L</span>
                  </span>
                </div>

                <div className="flex items-center justify-between text-xs">
                  <span className="text-slate-400">Process Discipline</span>
                  <span className="font-mono font-bold text-emerald-400">
                    {recentReviewScore?.processScore ? `${recentReviewScore.processScore}/100` : (overallSkill > 0 ? `${overallSkill}/100` : 'Calibrating')}
                  </span>
                </div>
              </div>
            </div>

            <button
              onClick={() => onNavigate('analytics')}
              className="mt-4 w-full py-2 px-3 rounded-xl bg-slate-800/80 hover:bg-slate-750 text-slate-300 hover:text-white border border-slate-700/60 text-xs font-semibold flex items-center justify-center space-x-1.5 transition cursor-pointer"
            >
              <span>View Detailed Analytics</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>

        </div>
      </ComponentErrorBoundary>

      {/* 3. PERFORMANCE & DISCIPLINE METRICS */}
      <ComponentErrorBoundary componentName="Performance Metrics">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
          
          {/* Metric 1: Process Quality */}
          <div 
            onClick={() => onNavigate('skill-profile')}
            className="bg-slate-900/80 border border-slate-800/80 hover:border-slate-700 rounded-xl p-4 transition cursor-pointer group"
          >
            <div className="flex items-center justify-between text-xs text-slate-400 font-semibold mb-1">
              <span>Process Score</span>
              <ShieldCheck className="w-4 h-4 text-emerald-400" />
            </div>
            <div className="text-2xl font-black font-mono text-emerald-400 mt-1">
              {recentReviewScore?.processScore ? `${recentReviewScore.processScore}/100` : (overallSkill > 0 ? `${overallSkill}/100` : '—')}
            </div>
            <div className="text-[11px] text-slate-500 mt-1.5 truncate">
              {trades.length > 0 ? `${trades.length} evaluated trades` : 'Awaiting trade execution'}
            </div>
          </div>

          {/* Metric 2: Active Weakness */}
          <div 
            onClick={() => onNavigate('training')}
            className="bg-slate-900/80 border border-amber-500/30 hover:border-amber-400/50 rounded-xl p-4 transition cursor-pointer group"
          >
            <div className="flex items-center justify-between text-xs text-amber-400 font-semibold mb-1">
              <span>Active Focus</span>
              <AlertTriangle className="w-4 h-4 text-amber-400" />
            </div>
            <div className="text-sm font-bold text-white mt-2 truncate group-hover:text-amber-300 transition">
              {primaryWeakness ? primaryWeakness.title : 'Confirmation Discipline'}
            </div>
            <div className="text-[11px] text-slate-500 mt-1.5 truncate">
              {primaryWeakness ? `${primaryWeakness.occurrenceCount} occurrences noted` : 'Deliberate practice ready'}
            </div>
          </div>

          {/* Metric 3: Daily Drill */}
          <div 
            onClick={() => store.setDailyDrillModalOpen(true)}
            className="bg-slate-900/80 border border-slate-800/80 hover:border-slate-700 rounded-xl p-4 transition cursor-pointer group"
          >
            <div className="flex items-center justify-between text-xs text-slate-400 font-semibold mb-1">
              <span>Daily Drill</span>
              <Target className="w-4 h-4 text-sky-400" />
            </div>
            <div className="text-sm font-bold text-white mt-2 truncate">
              {dailyDrill ? getLocalizedDrillTitle(dailyDrill.title.replace('Daily Drill: ', ''), language) : 'Breakout Confirmation'}
            </div>
            <div className="text-[11px] font-semibold mt-1.5 flex items-center justify-between">
              <span className="text-slate-500 flex items-center space-x-0.5">
                {Array.from({ length: dailyDrill?.difficulty || 2 }).map((_, i) => (
                  <Star key={i} className="w-2.5 h-2.5 fill-amber-400 text-amber-400" />
                ))}
              </span>
              <span className={dailyDrill?.completed ? 'text-emerald-400' : 'text-sky-400'}>
                {dailyDrill?.completed ? '✓ Completed' : 'Start (2m) →'}
              </span>
            </div>
          </div>

          {/* Metric 4: Curriculum Stage */}
          <div 
            onClick={() => onNavigate('learn')}
            className="bg-slate-900/80 border border-slate-800/80 hover:border-slate-700 rounded-xl p-4 transition cursor-pointer group"
          >
            <div className="flex items-center justify-between text-xs text-slate-400 font-semibold mb-1">
              <span>Course Roadmap</span>
              <BookOpen className="w-4 h-4 text-purple-400" />
            </div>
            <div className="text-2xl font-black font-mono text-purple-400 mt-1">
              {overallRoadmapProgress}%
            </div>
            <div className="text-[11px] text-slate-500 mt-1.5 truncate">
              {completedLessonsCount} of {totalLessonsCount} lessons passed
            </div>
          </div>

        </div>
      </ComponentErrorBoundary>

      {/* 4. MARKET OVERVIEW / QUICK TRADE INSTRUMENTS */}
      <ComponentErrorBoundary componentName="Market Overview">
        <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-5 sm:p-6 shadow-md">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center space-x-2">
              <BarChart3 className="w-4 h-4 text-emerald-400" />
              <h2 className="text-sm font-bold uppercase tracking-wider text-white">
                Simulated Market Scanner
              </h2>
            </div>
            <button
              onClick={() => onNavigate('markets')}
              className="text-xs text-emerald-400 hover:text-emerald-300 font-semibold flex items-center space-x-1 cursor-pointer"
            >
              <span>View All Instruments</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
            {marketInstruments.map((inst) => {
              const isPositive = (inst.changePercent ?? 0) >= 0;
              return (
                <div 
                  key={inst.symbol}
                  onClick={() => onNavigate('simulator')}
                  className="bg-slate-950/60 border border-slate-800/80 hover:border-slate-700 rounded-xl p-3.5 transition cursor-pointer group flex flex-col justify-between"
                >
                  <div className="flex items-center justify-between mb-2">
                    <div>
                      <div className="font-bold text-white text-sm group-hover:text-emerald-400 transition">
                        {inst.symbol}
                      </div>
                      <div className="text-[10px] text-slate-500 truncate max-w-[120px]">
                        {inst.name}
                      </div>
                    </div>
                    <span className={`inline-flex items-center px-1.5 py-0.5 rounded text-[10px] font-mono font-bold ${
                      isPositive ? 'bg-emerald-500/10 text-emerald-400' : 'bg-rose-500/10 text-rose-400'
                    }`}>
                      {isPositive ? '+' : ''}{(inst.changePercent ?? 0).toFixed(2)}%
                    </span>
                  </div>

                  <div className="flex items-baseline justify-between mt-1 pt-2 border-t border-slate-800/60">
                    <span className="text-base font-black font-mono text-white">
                      ₹{inst.lastPrice.toLocaleString('en-IN', { minimumFractionDigits: 2 })}
                    </span>
                    <span className="text-[11px] text-slate-400 group-hover:text-white font-medium flex items-center space-x-0.5">
                      <span>Trade</span>
                      <ArrowRight className="w-3 h-3" />
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </ComponentErrorBoundary>

      {/* 5. RECENT TRADES & SESSION REVIEW */}
      <ComponentErrorBoundary componentName="Recent Trades">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
          
          {/* Recent Trades Table / List (7 cols) */}
          <div className="lg:col-span-7 bg-slate-900/90 border border-slate-800 rounded-2xl p-5 sm:p-6 shadow-md flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between border-b border-slate-800/80 pb-3 mb-3">
                <div className="flex items-center space-x-2">
                  <Clock className="w-4 h-4 text-sky-400" />
                  <h2 className="text-sm font-bold uppercase tracking-wider text-white">
                    Recent Simulated Trades
                  </h2>
                </div>
                <button
                  onClick={() => onNavigate('journal')}
                  className="text-xs text-sky-400 hover:text-sky-300 font-semibold flex items-center space-x-1 cursor-pointer"
                >
                  <span>Trade Journal</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>

              {trades.length > 0 ? (
                <div className="space-y-2 font-mono text-xs">
                  {trades.slice(0, 4).map((trade) => {
                    const isWin = trade.pnl >= 0;
                    return (
                      <div 
                        key={trade.id}
                        className="flex items-center justify-between p-3 rounded-xl bg-slate-950/40 border border-slate-800/70 hover:border-slate-700/80 transition"
                      >
                        <div className="flex items-center space-x-3">
                          <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                            trade.side === 'BUY' ? 'bg-emerald-500/15 text-emerald-400' : 'bg-rose-500/15 text-rose-400'
                          }`}>
                            {trade.side}
                          </span>
                          <div>
                            <div className="font-bold text-white">{trade.symbol}</div>
                            <div className="text-[10px] text-slate-500">
                              Qty: {trade.quantity} • In: ₹{trade.entryPrice?.toFixed(1)} → Out: ₹{trade.exitPrice?.toFixed(1)}
                            </div>
                          </div>
                        </div>

                        <div className="text-right">
                          <div className={`font-bold ${isWin ? 'text-emerald-400' : 'text-rose-400'}`}>
                            {isWin ? '+' : ''}₹{trade.pnl?.toFixed(2)}
                          </div>
                          <button
                            onClick={() => store.setPostTradeReviewModalOpen(true, trade)}
                            className="text-[10px] text-slate-400 hover:text-white underline mt-0.5 cursor-pointer"
                          >
                            Review Process
                          </button>
                        </div>
                      </div>
                    );
                  })}
                </div>
              ) : (
                <div className="p-8 text-center bg-slate-950/30 rounded-xl border border-dashed border-slate-800 my-2">
                  <Wallet className="w-8 h-8 text-slate-600 mx-auto mb-2" />
                  <div className="text-xs font-semibold text-slate-300">
                    No simulated trades executed yet
                  </div>
                  <p className="text-[11px] text-slate-500 max-w-sm mx-auto mt-1">
                    Your virtual orders, executions, and P&L will automatically record here to measure process quality.
                  </p>
                  <button
                    onClick={() => onNavigate('simulator')}
                    className="mt-3.5 px-4 py-2 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold text-xs transition cursor-pointer shadow"
                  >
                    Execute First Trade →
                  </button>
                </div>
              )}
            </div>

            {trades.length > 0 && (
              <div className="pt-3 mt-3 border-t border-slate-800/60 flex items-center justify-between text-xs text-slate-400 font-mono">
                <span>Total Executed: {trades.length}</span>
                <button
                  onClick={() => onNavigate('simulator')}
                  className="text-emerald-400 hover:text-emerald-300 font-semibold cursor-pointer"
                >
                  Trade Terminal →
                </button>
              </div>
            )}
          </div>

          {/* Last Trade Process Review & Core Principles (5 cols) */}
          <div className="lg:col-span-5 bg-slate-900/90 border border-slate-800 rounded-2xl p-5 sm:p-6 shadow-md flex flex-col justify-between space-y-4">
            <div className="space-y-3">
              <div className="flex items-center justify-between border-b border-slate-800/80 pb-3">
                <div className="flex items-center space-x-2">
                  <FileText className="w-4 h-4 text-emerald-400" />
                  <h2 className="text-sm font-bold uppercase tracking-wider text-white">
                    Process vs. Outcome
                  </h2>
                </div>
                <span className="text-[10px] font-mono text-slate-400 uppercase">
                  TradeLearn Principle
                </span>
              </div>

              {/* Core Philosophy Box */}
              <div className="p-3.5 bg-slate-950/80 border border-slate-800 rounded-xl space-y-1.5 text-xs">
                <div className="text-[10px] uppercase font-bold text-amber-400 tracking-wider">
                  GOLDEN RULE OF DELIBERATE PRACTICE
                </div>
                <div className="text-white font-bold leading-snug">
                  GOOD OUTCOME ≠ GOOD PROCESS
                </div>
                <p className="text-[11px] text-slate-400 leading-relaxed">
                  A trade taken with a strict stop-loss and planned setup that stops out is <strong className="text-emerald-400">excellent trading</strong>. An impulsive chase without a stop that happens to win is <strong className="text-rose-400">hazardous gambling</strong>.
                </p>
              </div>

              {/* Latest Review Summary */}
              {recentTrade ? (
                <div className="p-3.5 bg-slate-950/40 border border-slate-800/80 rounded-xl space-y-2 font-mono text-xs">
                  <div className="flex items-center justify-between">
                    <span className="font-bold text-white">{recentTrade.symbol}</span>
                    <span className={recentTrade.pnl >= 0 ? 'text-emerald-400 font-bold' : 'text-rose-400 font-bold'}>
                      {recentTrade.pnl >= 0 ? '+' : ''}₹{recentTrade.pnl.toFixed(2)}
                    </span>
                  </div>
                  <div className="grid grid-cols-2 gap-2 text-[11px] pt-1.5 border-t border-slate-800/80">
                    <div>
                      <span className="text-slate-500">Outcome:</span>
                      <div className={recentTrade.pnl >= 0 ? 'text-emerald-400 font-bold' : 'text-rose-400 font-bold'}>
                        {recentTrade.pnl >= 0 ? 'PROFIT' : 'LOSS'}
                      </div>
                    </div>
                    <div>
                      <span className="text-slate-500">Process Score:</span>
                      <div className="text-emerald-400 font-bold">
                        {recentReviewScore?.processScore || 85}/100
                      </div>
                    </div>
                  </div>
                  <div className="text-[11px] text-slate-400 font-sans pt-1">
                    {recentReviewScore?.processBadge || (recentTrade.pnl >= 0 ? 'Disciplined entry following planned criteria.' : 'Solid process preserved despite normal market variance.')}
                  </div>
                </div>
              ) : (
                <div className="p-4 bg-slate-950/30 border border-slate-800/60 rounded-xl text-xs text-slate-500 text-center">
                  Complete your first simulated session to generate an objective process breakdown.
                </div>
              )}
            </div>

            <button
              onClick={() => {
                if (recentTrade) {
                  store.setPostTradeReviewModalOpen(true, recentTrade);
                } else {
                  onNavigate('simulator');
                }
              }}
              className="w-full py-2.5 px-3 rounded-xl font-semibold text-xs bg-slate-800 hover:bg-slate-750 text-white border border-slate-700 flex items-center justify-center space-x-2 transition cursor-pointer"
            >
              <span>{recentTrade ? 'View Full Process Breakdown →' : 'Launch Paper Terminal →'}</span>
            </button>
          </div>

        </div>
      </ComponentErrorBoundary>

      {/* 6. LEARNING PROGRESS & HISTORICAL CHART TRAINING */}
      <ComponentErrorBoundary componentName="Learning Progress">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          
          {/* Structured Curriculum Card */}
          <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-5 sm:p-6 flex flex-col justify-between space-y-4 shadow-md">
            <div className="space-y-3">
              <div className="flex items-center justify-between text-xs text-sky-400 uppercase tracking-wider font-semibold">
                <div className="flex items-center space-x-2">
                  <BookOpen className="w-4 h-4" />
                  <span>Structured Curriculum</span>
                </div>
                <span className="text-slate-500 font-mono">{declaredLevel} Track</span>
              </div>

              <div>
                <div className="text-xs font-mono text-slate-500 uppercase">{currentLevel.title}</div>
                <h3 className="text-base font-bold text-white mt-0.5">{activeModule.title}</h3>
                <p className="text-xs text-slate-400 mt-1 leading-relaxed line-clamp-2">
                  {activeModule.summary}
                </p>
              </div>

              <div className="space-y-1.5 pt-1 font-mono">
                <div className="flex justify-between text-xs text-slate-400">
                  <span>Overall Mastery</span>
                  <span className="font-bold text-emerald-400">{overallRoadmapProgress}%</span>
                </div>
                <div className="w-full h-2 bg-slate-950 rounded-full overflow-hidden border border-slate-800">
                  <div 
                    className="h-full bg-emerald-500 transition-all duration-500"
                    style={{ width: `${overallRoadmapProgress}%` }}
                  />
                </div>
              </div>
            </div>

            <button
              onClick={() => onNavigate('learn')}
              className="w-full py-2.5 px-4 rounded-xl bg-slate-800 hover:bg-slate-750 text-white border border-slate-700 font-semibold text-xs flex items-center justify-center space-x-2 transition cursor-pointer"
            >
              <span>Continue Learning →</span>
            </button>
          </div>

          {/* Historical Chart Arena Card */}
          <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-5 sm:p-6 flex flex-col justify-between space-y-4 shadow-md">
            <div className="space-y-3">
              <div className="flex items-center justify-between text-xs text-emerald-400 uppercase tracking-wider font-semibold">
                <div className="flex items-center space-x-2">
                  <Eye className="w-4 h-4" />
                  <span>Chart Training Arena</span>
                </div>
                <span className="text-slate-500 font-mono">Predict • Reveal</span>
              </div>

              <div>
                <h3 className="text-base font-bold text-white mt-0.5">
                  Train on Real Historical Price Action
                </h3>
                <p className="text-xs text-slate-400 mt-1 leading-relaxed">
                  Future candles are strictly hidden. Commit to your trade decision (BUY, WAIT, or SELL) with stop loss and reasoning before revealing the outcome.
                </p>
              </div>

              <div className="flex flex-wrap gap-2 pt-1 text-[11px] font-mono text-slate-400">
                <span className="px-2.5 py-1 rounded-lg bg-slate-950 border border-slate-800">Breakouts</span>
                <span className="px-2.5 py-1 rounded-lg bg-slate-950 border border-slate-800">Trend Continuations</span>
                <span className="px-2.5 py-1 rounded-lg bg-slate-950 border border-slate-800">Key Reversals</span>
              </div>
            </div>

            <button
              onClick={() => onNavigate('training')}
              className="w-full py-2.5 px-4 rounded-xl bg-emerald-500/15 hover:bg-emerald-500/25 text-emerald-400 border border-emerald-500/30 font-semibold text-xs flex items-center justify-center space-x-2 transition cursor-pointer"
            >
              <span>Enter Chart Training Arena →</span>
            </button>
          </div>

        </div>
      </ComponentErrorBoundary>

      {/* 7. QUICK ACTIONS NAVIGATION FOOTER */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-2">
        <button
          onClick={() => onNavigate('simulator')}
          className="p-3.5 rounded-xl bg-slate-900/70 border border-slate-800 hover:border-slate-700 text-left transition group cursor-pointer"
        >
          <TrendingUp className="w-4 h-4 text-emerald-400 mb-1 group-hover:scale-110 transition-transform" />
          <div className="font-bold text-white text-xs">Paper Terminal</div>
          <div className="text-[10px] text-slate-500">Live order simulator</div>
        </button>

        <button
          onClick={() => onNavigate('markets')}
          className="p-3.5 rounded-xl bg-slate-900/70 border border-slate-800 hover:border-slate-700 text-left transition group cursor-pointer"
        >
          <Layers className="w-4 h-4 text-sky-400 mb-1 group-hover:scale-110 transition-transform" />
          <div className="font-bold text-white text-xs">Markets Scanner</div>
          <div className="text-[10px] text-slate-500">NSE / BSE depth & watchlist</div>
        </button>

        <button
          onClick={() => onNavigate('skill-profile')}
          className="p-3.5 rounded-xl bg-slate-900/70 border border-slate-800 hover:border-slate-700 text-left transition group cursor-pointer"
        >
          <Award className="w-4 h-4 text-amber-400 mb-1 group-hover:scale-110 transition-transform" />
          <div className="font-bold text-white text-xs">Skill Matrix</div>
          <div className="text-[10px] text-slate-500">Review execution discipline</div>
        </button>

        <button
          onClick={() => onNavigate('coach')}
          className="p-3.5 rounded-xl bg-slate-900/70 border border-slate-800 hover:border-slate-700 text-left transition group cursor-pointer"
        >
          <Bot className="w-4 h-4 text-purple-400 mb-1 group-hover:scale-110 transition-transform" />
          <div className="font-bold text-white text-xs">AI Coach</div>
          <div className="text-[10px] text-slate-500">Personalized mentor feedback</div>
        </button>
      </div>

    </div>
  );
};
export default DashboardView;

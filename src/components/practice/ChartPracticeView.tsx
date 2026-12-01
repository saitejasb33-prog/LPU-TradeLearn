import React, { useState, useMemo, useEffect } from 'react';
import { 
  Award, 
  Play, 
  Pause,
  RotateCcw, 
  CheckCircle2, 
  AlertTriangle, 
  HelpCircle, 
  ArrowRight,
  TrendingUp,
  ShieldAlert,
  Layers,
  Sparkles,
  BookOpen
} from 'lucide-react';
import { FinancialChart } from '../charts/FinancialChart';
import { PRACTICE_SCENARIOS } from '../../data/practiceScenarios';
import { generateRealisticRegimeSeries } from '../../data/marketMotionEngine';
import { PracticeScenario, PracticeDifficulty, MarketRegime, ProcessScore, Candle } from '../../types';
import { ProcessScoreModal } from './ProcessScoreModal';
import { TerminologyModal } from '../charts/TerminologyModal';

export const ChartPracticeView: React.FC = () => {
  const [selectedDifficulty, setSelectedDifficulty] = useState<string>('ALL');
  const [currentScenarioIndex, setCurrentScenarioIndex] = useState<number>(0);
  const [scenario, setScenario] = useState<PracticeScenario>(PRACTICE_SCENARIOS[0]);

  // Guided Decision Step: 1 = Structure, 2 = Invalidation, 3 = Execution Decision, 4 = Result & Reveal
  const [decisionStep, setDecisionStep] = useState<number>(1);
  const [userStructure, setUserStructure] = useState<string>('UPTREND');
  const [userPattern, setUserPattern] = useState<string>('HAMMER');
  const [userAction, setUserAction] = useState<'BUY' | 'SELL' | 'WAIT'>('BUY');
  const [userStopLoss, setUserStopLoss] = useState<number>(scenario.logicalStopPrice);
  const [userTarget, setUserTarget] = useState<number>(scenario.logicalTargetPrice);

  // Progressive Candle Reveal & Animation (PRD V8.0 Section 8 & 9)
  const [revealedFutureCount, setRevealedFutureCount] = useState<number>(0);
  const [isDecisionSubmitted, setIsDecisionSubmitted] = useState<boolean>(false);
  const [isReplaying, setIsReplaying] = useState<boolean>(false);
  const [replaySpeed, setReplaySpeed] = useState<1 | 2 | 5>(1);
  const [isScoreModalOpen, setIsScoreModalOpen] = useState<boolean>(false);
  const [isTerminologyModalOpen, setIsTerminologyModalOpen] = useState<boolean>(false);
  const [processScore, setProcessScore] = useState<ProcessScore | null>(null);

  // Auto-play replay ticker
  useEffect(() => {
    let timer: any;
    if (isReplaying && revealedFutureCount < scenario.hiddenFutureCandles.length) {
      timer = setTimeout(() => {
        setRevealedFutureCount(prev => prev + 1);
      }, 700 / replaySpeed);
    } else if (revealedFutureCount >= scenario.hiddenFutureCandles.length) {
      setIsReplaying(false);
    }
    return () => clearTimeout(timer);
  }, [isReplaying, revealedFutureCount, scenario.hiddenFutureCandles.length, replaySpeed]);

  // Filtered scenarios
  const filteredScenarios = useMemo(() => {
    if (selectedDifficulty === 'ALL') return PRACTICE_SCENARIOS;
    return PRACTICE_SCENARIOS.filter(s => s.difficulty === selectedDifficulty);
  }, [selectedDifficulty]);

  const handleSelectScenario = (scen: PracticeScenario, idx: number) => {
    setScenario(scen);
    setCurrentScenarioIndex(idx);
    setDecisionStep(1);
    setUserAction(scen.idealAction);
    setUserStopLoss(scen.logicalStopPrice);
    setUserTarget(scen.logicalTargetPrice);
    setRevealedFutureCount(0);
    setIsDecisionSubmitted(false);
    setProcessScore(null);
  };

  // Generate dynamic regime practice scenario (PRD Section 3 & 4)
  const handleGenerateCustomScenario = (regime: MarketRegime) => {
    const basePrice = 24300;
    const { candles } = generateRealisticRegimeSeries({
      basePrice,
      count: 24,
      regime,
      volatilityScale: 1.1
    });

    const visible = candles.slice(0, 16);
    const hidden = candles.slice(16);

    const customScen: PracticeScenario = {
      id: 'custom-' + Date.now(),
      title: `Algorithmic Motion: ${regime.replace(/_/g, ' ')}`,
      description: `Realistic dynamic price motion simulated using the Market-Motion Engine. Future candles are hidden until your decision is submitted.`,
      regime,
      difficulty: 'NORMAL',
      symbol: 'PRACTICE SYMBOL',
      timeframe: '5m',
      idealAction: regime.includes('UPTREND') ? 'BUY' : regime.includes('DOWNTREND') ? 'SELL' : 'WAIT',
      logicalStopPrice: Math.round((basePrice * 0.992) * 10) / 10,
      logicalTargetPrice: Math.round((basePrice * 1.018) * 10) / 10,
      idealRR: 2.2,
      teachingNote: 'Structure and risk management must be prioritized over guessing direction.',
      swingPivots: [
        { index: 4, type: 'HH', price: Math.round(basePrice * 1.006), time: '10:00' },
        { index: 9, type: 'HL', price: Math.round(basePrice * 0.996), time: '10:25' }
      ],
      zones: [
        { label: 'Fair Value Zone', type: 'SUPPORT', topPrice: basePrice + 15, bottomPrice: basePrice - 15 }
      ],
      visibleCandles: visible,
      hiddenFutureCandles: hidden
    };

    setScenario(customScen);
    setDecisionStep(1);
    setUserAction(customScen.idealAction);
    setUserStopLoss(customScen.logicalStopPrice);
    setUserTarget(customScen.logicalTargetPrice);
    setRevealedFutureCount(0);
    setIsDecisionSubmitted(false);
    setProcessScore(null);
  };

  // Visible candle stream: initial visible + revealed future candles
  const activeCandles: Candle[] = useMemo(() => {
    const revealedSlice = scenario.hiddenFutureCandles.slice(0, revealedFutureCount);
    return [...scenario.visibleCandles, ...revealedSlice];
  }, [scenario, revealedFutureCount]);

  const latestVisibleCandle = activeCandles[activeCandles.length - 1];

  // Submit Decision & Evaluate Process Score (PRD Section 10)
  const handleSubmitDecision = () => {
    setIsDecisionSubmitted(true);
    setRevealedFutureCount(scenario.hiddenFutureCandles.length); // Reveal subsequent candles
    setDecisionStep(4);

    // Process Scoring Math
    let structurePts = 20;
    if (
      (scenario.regime === 'STRONG_UPTREND' && userStructure === 'UPTREND') ||
      (scenario.regime === 'RANGE_BOUND' && userStructure === 'RANGE') ||
      (scenario.regime === 'FAKEOUT_FAILED_SETUP' && (userAction === 'WAIT' || userStructure === 'REVERSAL'))
    ) {
      structurePts = 25;
    }

    // Invalidation Score (Distance of Stop Loss)
    const entryPrice = latestVisibleCandle.close;
    const stopDistance = Math.abs(entryPrice - userStopLoss);
    const targetDistance = Math.abs(userTarget - entryPrice);
    const rrRatio = stopDistance > 0 ? targetDistance / stopDistance : 0;

    let invalidationPts = 20;
    if (Math.abs(userStopLoss - scenario.logicalStopPrice) <= entryPrice * 0.005) {
      invalidationPts = 25;
    } else if (stopDistance <= 2) {
      invalidationPts = 10; // Stop too tight
    }

    let rrPts = 20;
    if (rrRatio >= 1.5) rrPts = 25;
    else if (rrRatio < 1.0) rrPts = 10;

    let disciplinePts = userAction === scenario.idealAction ? 25 : 15;

    const totalScore = structurePts + invalidationPts + rrPts + disciplinePts;

    // Is trade won in future candles?
    const futureHigh = Math.max(...scenario.hiddenFutureCandles.map(c => c.high));
    const futureLow = Math.min(...scenario.hiddenFutureCandles.map(c => c.low));
    const isWon = userAction === 'BUY'
      ? futureHigh >= userTarget && futureLow > userStopLoss
      : userAction === 'SELL'
      ? futureLow <= userTarget && futureHigh < userStopLoss
      : true;

    const scoreResult: ProcessScore = {
      overallScore: totalScore,
      structureScore: structurePts,
      invalidationScore: invalidationPts,
      riskRewardScore: rrPts,
      disciplineScore: disciplinePts,
      isTradeWon: isWon,
      feedbackTitle: totalScore >= 80 ? 'Exceptional Process Discipline!' : 'Good Attempt — Review Invalidation',
      feedbackText: `${scenario.teachingNote} Your planned R:R was 1 : ${rrRatio.toFixed(1)} with a stop at ₹${userStopLoss}. Process score grades sound methodology over random trade outcomes.`
    };

    setProcessScore(scoreResult);
    setIsScoreModalOpen(true);
  };

  const handleNextScenario = () => {
    setIsScoreModalOpen(false);
    const nextIdx = (currentScenarioIndex + 1) % PRACTICE_SCENARIOS.length;
    handleSelectScenario(PRACTICE_SCENARIOS[nextIdx], nextIdx);
  };

  return (
    <div className="max-w-7xl mx-auto px-2 sm:px-4 lg:px-6 py-4 space-y-4 font-sans">
      {/* Top Banner: Educational Disclaimer (PRD Section 1 & 2) */}
      <div className="p-3 bg-amber-500/10 border border-amber-500/30 rounded-2xl flex flex-wrap items-center justify-between text-xs font-mono gap-2">
        <div className="flex items-center space-x-2 text-amber-300">
          <ShieldAlert className="w-4 h-4 flex-shrink-0" />
          <span className="font-bold">GUIDED PRACTICE ARENA:</span>
          <span className="text-amber-200/80">
            Future historical candles are strictly hidden until you submit your structural decision.
          </span>
        </div>

        <button
          onClick={() => setIsTerminologyModalOpen(true)}
          className="flex items-center space-x-1 px-3 py-1 rounded-xl bg-slate-900 hover:bg-slate-850 text-emerald-400 border border-emerald-500/30 text-xs font-bold"
        >
          <BookOpen className="w-3.5 h-3.5" />
          <span>Beginner Dictionary</span>
        </button>
      </div>

      {/* Scenario Generator & Regime Selector (PRD Section 4 & 9) */}
      <div className="bg-background-card border border-slate-800 rounded-2xl p-4 space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-800 pb-3">
          <div>
            <h2 className="font-extrabold text-white text-base font-mono flex items-center space-x-2">
              <span>{scenario.title}</span>
              <span className={`text-[10px] px-2 py-0.5 rounded font-bold ${
                scenario.difficulty === 'EASY' ? 'bg-emerald-500/20 text-emerald-400' :
                scenario.difficulty === 'NORMAL' ? 'bg-sky-500/20 text-sky-400' :
                scenario.difficulty === 'HARD' ? 'bg-amber-500/20 text-amber-400' : 'bg-rose-500/20 text-rose-400'
              }`}>
                {scenario.difficulty}
              </span>
            </h2>
            <p className="text-xs text-slate-400 font-mono mt-0.5">{scenario.description}</p>
          </div>

          {/* Difficulty Filter */}
          <div className="flex items-center space-x-1 bg-slate-950 p-0.5 rounded-xl border border-slate-800 text-[11px] font-mono">
            {['ALL', 'EASY', 'NORMAL', 'EXPERT'].map((diff) => (
              <button
                key={diff}
                onClick={() => setSelectedDifficulty(diff)}
                className={`px-2.5 py-1 rounded-lg font-bold transition ${
                  selectedDifficulty === diff ? 'bg-slate-800 text-white' : 'text-slate-500 hover:text-slate-300'
                }`}
              >
                {diff}
              </button>
            ))}
          </div>
        </div>

        {/* Quick Scenario Pills & Dynamic Motion Engine Buttons */}
        <div className="flex flex-wrap items-center gap-1.5 text-xs font-mono">
          <span className="text-[10px] text-slate-500 uppercase tracking-wider mr-1">Curated:</span>
          {filteredScenarios.map((sc, i) => (
            <button
              key={sc.id}
              onClick={() => handleSelectScenario(sc, i)}
              className={`px-2.5 py-1 rounded-lg border transition ${
                scenario.id === sc.id
                  ? 'bg-trade-accent text-white font-bold border-trade-accent'
                  : 'bg-slate-900 border-slate-800 text-slate-300 hover:border-slate-700'
              }`}
            >
              {sc.symbol} ({sc.regime.replace(/_/g, ' ')})
            </button>
          ))}

          <div className="h-4 w-px bg-slate-800 mx-1 hidden sm:block" />

          <span className="text-[10px] text-purple-400 uppercase tracking-wider mr-1">Generate Regime:</span>
          <button
            onClick={() => handleGenerateCustomScenario('BREAKOUT_RETEST')}
            className="px-2 py-1 rounded-lg bg-purple-500/15 hover:bg-purple-500/25 text-purple-300 border border-purple-500/30 text-[11px]"
            title="Generate Breakout & Retest Scenario"
          >
            Breakout + Retest
          </button>
          <button
            onClick={() => handleGenerateCustomScenario('FAKEOUT_FAILED_SETUP')}
            className="px-2 py-1 rounded-lg bg-rose-500/15 hover:bg-rose-500/25 text-rose-300 border border-rose-500/30 text-[11px]"
            title="Generate Fakeout / Bull Trap (Risk Training)"
          >
            Trap / Fakeout
          </button>
        </div>
      </div>

      {/* Main Practice Workspace: Chart (8 cols) + Guided Decision Box (4 cols) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
        {/* Chart View with Visual Teaching Aids */}
        <div className="col-span-1 lg:col-span-8 flex flex-col space-y-2">
          <FinancialChart
            candles={activeCandles}
            symbol={scenario.symbol}
            timeframe={scenario.timeframe}
            height={500}
            entryLine={latestVisibleCandle.close}
            stopLine={userStopLoss}
            targetLine={userTarget}
            interactive={true}
            swingPivots={scenario.swingPivots}
            zones={scenario.zones}
            showVolume={true}
          />

          {/* Animated Candle Reveal Controls (PRD V8.0 Section 8 & 9) */}
          {isDecisionSubmitted && (
            <div className="p-3 bg-slate-900 border border-slate-800 rounded-2xl flex flex-wrap items-center justify-between gap-2 font-mono text-xs animate-fadeIn">
              <div className="flex items-center space-x-2">
                <button
                  onClick={() => setIsReplaying(!isReplaying)}
                  className="px-3 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-750 text-white font-bold flex items-center space-x-1.5 border border-slate-700"
                >
                  {isReplaying ? <Pause className="w-3.5 h-3.5 text-amber-400" /> : <Play className="w-3.5 h-3.5 text-trade-green" />}
                  <span>{isReplaying ? 'Pause' : 'Play Replay'}</span>
                </button>

                <button
                  onClick={() => setRevealedFutureCount(prev => Math.min(scenario.hiddenFutureCandles.length, prev + 1))}
                  disabled={revealedFutureCount >= scenario.hiddenFutureCandles.length}
                  className="px-2.5 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-750 text-slate-300 disabled:opacity-40 border border-slate-700"
                  title="Reveal Next Historical Candle"
                >
                  Step +1 &gt;
                </button>

                <button
                  onClick={() => {
                    setRevealedFutureCount(0);
                    setIsReplaying(false);
                  }}
                  className="p-1.5 rounded-lg text-slate-500 hover:text-slate-300 transition"
                  title="Reset to Decision Point"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                </button>

                {/* Speed selector */}
                <div className="flex items-center space-x-1 bg-slate-950 p-1 rounded-lg border border-slate-800 text-[10px]">
                  {([1, 2, 5] as const).map(spd => (
                    <button
                      key={spd}
                      onClick={() => setReplaySpeed(spd)}
                      className={`px-1.5 py-0.5 rounded ${replaySpeed === spd ? 'bg-trade-accent text-white font-bold' : 'text-slate-400'}`}
                    >
                      {spd}x
                    </button>
                  ))}
                </div>
              </div>

              <div className="flex items-center space-x-3">
                <span className="text-slate-400 text-[11px]">
                  Revealed: <strong className="text-trade-green">{revealedFutureCount}</strong> / {scenario.hiddenFutureCandles.length}
                </span>

                <button
                  onClick={() => setIsScoreModalOpen(true)}
                  className="px-3.5 py-1.5 rounded-xl bg-trade-green text-slate-950 font-bold hover:bg-emerald-500 transition shadow-md shadow-emerald-500/20"
                >
                  Process Scorecard
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Guided Decision Panel (PRD Section 6 & 10) */}
        <div className="col-span-1 lg:col-span-4 bg-background-card border border-slate-800 rounded-2xl p-5 flex flex-col justify-between font-mono text-xs">
          <div className="space-y-4">
            <div className="border-b border-slate-800 pb-3">
              <span className="text-[10px] text-trade-accent font-bold uppercase tracking-wider block">
                Guided Decision Flow (Step {decisionStep} of 4)
              </span>
              <h3 className="font-extrabold text-white text-sm mt-0.5">
                {decisionStep === 1 && '1. Identify Market Structure'}
                {decisionStep === 2 && '2. Choose Strategic Action'}
                {decisionStep === 3 && '3. Set Invalidation & Target'}
                {decisionStep === 4 && '4. Process Review'}
              </h3>
            </div>

            {/* STEP 1: Structure & Pattern Recognition */}
            {decisionStep === 1 && (
              <div className="space-y-3 animate-fadeIn">
                <div>
                  <span className="text-[10px] text-slate-400 uppercase tracking-wider font-bold block mb-1">A. Market Structure</span>
                  <div className="space-y-1.5">
                    {[
                      { id: 'UPTREND', label: 'Uptrend (HH & HL Structure)', desc: 'Buyers controlling higher lows' },
                      { id: 'RANGE', label: 'Range-Bound (Equilibrium)', desc: 'Price bouncing between S/R floors' },
                      { id: 'REVERSAL', label: 'Potential Reversal / Trap', desc: 'Momentum exhaustion at extreme' },
                    ].map((s) => (
                      <button
                        key={s.id}
                        onClick={() => setUserStructure(s.id)}
                        className={`w-full p-2.5 rounded-xl border text-left transition ${
                          userStructure === s.id
                            ? 'bg-slate-850 border-trade-accent text-white font-bold'
                            : 'bg-slate-900 border-slate-800 text-slate-300 hover:border-slate-700'
                        }`}
                      >
                        <span className="block font-bold">{s.label}</span>
                        <span className="text-[10px] text-slate-500 font-sans">{s.desc}</span>
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <span className="text-[10px] text-amber-400 uppercase tracking-wider font-bold block mb-1">B. Candlestick Pattern at Key Level</span>
                  <div className="space-y-1.5">
                    {[
                      { id: 'HAMMER', label: 'Bullish Hammer / Rejection Wick', note: 'Lower shadow >= 2x body at support, signaling buyer absorption' },
                      { id: 'SHOOTING_STAR', label: 'Shooting Star / Supply Rejection', note: 'Upper shadow >= 2x body at resistance, signaling sellers overwhelmed buyers' },
                      { id: 'ENGULFING', label: 'Bullish / Bearish Engulfing', note: 'Candle body completely covers prior body on volume expansion' },
                      { id: 'INSIDE_BAR', label: 'Inside Bar Contraction', note: 'Range contained within mother bar, signaling impending breakout' },
                      { id: 'DOJI', label: 'Doji Equilibrium', note: 'Open equals close, temporary standoff awaiting directional trigger' }
                    ].map((p) => (
                      <button
                        key={p.id}
                        onClick={() => setUserPattern(p.id)}
                        className={`w-full p-2.5 rounded-xl border text-left transition ${
                          userPattern === p.id
                            ? 'bg-amber-500/15 border-amber-500/50 text-amber-200 font-bold'
                            : 'bg-slate-900 border-slate-800 text-slate-400 hover:border-slate-700'
                        }`}
                      >
                        <span className="block font-bold text-[11px]">{p.label}</span>
                        <span className="text-[9px] text-slate-500 font-sans block">{p.note}</span>
                      </button>
                    ))}
                  </div>
                </div>

                <button
                  onClick={() => setDecisionStep(2)}
                  className="w-full py-2.5 rounded-xl bg-trade-green text-slate-950 font-bold hover:bg-emerald-500 flex items-center justify-center space-x-1"
                >
                  <span>Next: Choose Action</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            )}

            {/* STEP 2: Action Choice */}
            {decisionStep === 2 && (
              <div className="space-y-3 animate-fadeIn">
                <p className="text-slate-400 text-xs font-sans">
                  Based on the identified structure and demand zone, what is the professional course of action?
                </p>

                <div className="grid grid-cols-3 gap-2">
                  <button
                    onClick={() => setUserAction('BUY')}
                    className={`py-3 rounded-xl font-bold transition ${
                      userAction === 'BUY'
                        ? 'bg-trade-green text-slate-950 shadow-md shadow-emerald-500/20'
                        : 'bg-slate-900 text-slate-400 border border-slate-800'
                    }`}
                  >
                    BUY / LONG
                  </button>
                  <button
                    onClick={() => setUserAction('SELL')}
                    className={`py-3 rounded-xl font-bold transition ${
                      userAction === 'SELL'
                        ? 'bg-trade-red text-white shadow-md shadow-rose-500/20'
                        : 'bg-slate-900 text-slate-400 border border-slate-800'
                    }`}
                  >
                    SELL / SHORT
                  </button>
                  <button
                    onClick={() => setUserAction('WAIT')}
                    className={`py-3 rounded-xl font-bold transition ${
                      userAction === 'WAIT'
                        ? 'bg-amber-500 text-slate-950 shadow-md shadow-amber-500/20'
                        : 'bg-slate-900 text-slate-400 border border-slate-800'
                    }`}
                  >
                    WAIT (NO TRADE)
                  </button>
                </div>

                <div className="flex space-x-2 pt-2">
                  <button
                    onClick={() => setDecisionStep(1)}
                    className="flex-1 py-2.5 rounded-xl bg-slate-850 text-slate-300 hover:text-white"
                  >
                    Back
                  </button>
                  <button
                    onClick={() => setDecisionStep(3)}
                    className="flex-1 py-2.5 rounded-xl bg-trade-green text-slate-950 font-bold hover:bg-emerald-500"
                  >
                    Next: Set Risk
                  </button>
                </div>
              </div>
            )}

            {/* STEP 3: Invalidation & Target (Risk Box) */}
            {decisionStep === 3 && (
              <div className="space-y-3 animate-fadeIn">
                <p className="text-slate-400 text-xs font-sans">
                  Define your structural invalidation level (Stop Loss) and realistic target to calculate planned R:R.
                </p>

                <div className="space-y-2">
                  <div>
                    <label className="text-rose-400 text-[11px] block mb-0.5">Structural Stop Loss (₹)</label>
                    <input
                      type="number"
                      step="0.05"
                      value={userStopLoss}
                      onChange={(e) => setUserStopLoss(Number(e.target.value))}
                      className="w-full bg-slate-900 border border-slate-700 rounded p-2 text-white font-bold"
                    />
                  </div>

                  <div>
                    <label className="text-emerald-400 text-[11px] block mb-0.5">Target Price (₹)</label>
                    <input
                      type="number"
                      step="0.05"
                      value={userTarget}
                      onChange={(e) => setUserTarget(Number(e.target.value))}
                      className="w-full bg-slate-900 border border-slate-700 rounded p-2 text-white font-bold"
                    />
                  </div>
                </div>

                {/* Pre-trade R:R Preview */}
                <div className="p-3 bg-slate-950 rounded-xl border border-slate-800 space-y-1 text-[11px]">
                  <div className="flex justify-between">
                    <span className="text-slate-400">Entry Reference:</span>
                    <span className="font-bold text-white">₹{latestVisibleCandle.close.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-400">Risk per Share:</span>
                    <span className="text-rose-400 font-bold">
                      ₹{Math.abs(latestVisibleCandle.close - userStopLoss).toFixed(1)}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-400">Target Reward:</span>
                    <span className="text-trade-green font-bold">
                      ₹{Math.abs(userTarget - latestVisibleCandle.close).toFixed(1)}
                    </span>
                  </div>
                </div>

                <div className="flex space-x-2 pt-2">
                  <button
                    onClick={() => setDecisionStep(2)}
                    className="flex-1 py-2.5 rounded-xl bg-slate-850 text-slate-300 hover:text-white"
                  >
                    Back
                  </button>
                  <button
                    onClick={handleSubmitDecision}
                    className="flex-1 py-2.5 rounded-xl bg-trade-green text-slate-950 font-bold hover:bg-emerald-500 shadow-lg shadow-emerald-500/25"
                  >
                    Submit Decision
                  </button>
                </div>
              </div>
            )}

            {/* STEP 4: Review */}
            {decisionStep === 4 && processScore && (
              <div className="space-y-3 animate-fadeIn">
                <div className="p-3 bg-slate-950 rounded-xl border border-slate-800 space-y-2">
                  <div className="flex justify-between items-center">
                    <span className="text-slate-400">Process Score:</span>
                    <span className="text-xl font-bold text-trade-green">
                      {processScore.overallScore}/100
                    </span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-slate-400">Outcome:</span>
                    <span className="font-bold text-white">
                      {processScore.isTradeWon ? 'Target Hit ✓' : 'Stopped Out ✕'}
                    </span>
                  </div>
                </div>

                <button
                  onClick={handleNextScenario}
                  className="w-full py-3 rounded-xl bg-trade-green text-slate-950 font-bold hover:bg-emerald-500 shadow"
                >
                  Try Next Practice Scenario
                </button>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Process Scorecard Modal */}
      {processScore && (
        <ProcessScoreModal
          isOpen={isScoreModalOpen}
          score={processScore}
          onClose={() => setIsScoreModalOpen(false)}
          onNextScenario={handleNextScenario}
        />
      )}

      {/* Terminology Guide Modal */}
      <TerminologyModal
        isOpen={isTerminologyModalOpen}
        onClose={() => setIsTerminologyModalOpen(false)}
      />
    </div>
  );
};

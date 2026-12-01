import React, { useState, useRef } from 'react';
import {
  CheckCircle2,
  AlertCircle,
  ArrowRight,
  ArrowLeft,
  RotateCcw,
  Award,
  Shield,
  Zap,
  Target,
  Clock,
  Sparkles
} from 'lucide-react';
import { useTradeStore } from '../../store/tradeStore';

export interface TradingBasicsModuleProps {
  onNavigate?: (route: string) => void;
  onOpenApp?: () => void;
  onOpenChartTraining?: (scenarioId?: string) => void;
  onOpenPaperTrading?: () => void;
  onNextLesson?: () => void;
}

// Stage definitions for the 10-stage learning loop
export type ModuleStage = 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10;

interface StageInfo {
  number: ModuleStage;
  title: string;
  shortTitle: string;
  tag: string;
}

const STAGES: StageInfo[] = [
  { number: 1, title: 'Introduction & Core Skill', shortTitle: '1. Skill', tag: 'OVERVIEW' },
  { number: 2, title: 'Why It Matters: LTP vs Real Fills', shortTitle: '2. LTP Reality', tag: 'AWARENESS' },
  { number: 3, title: 'Exchange Mechanics & Order Types', shortTitle: '3. Order Types', tag: 'MECHANICS' },
  { number: 4, title: 'Interactive Order Book Visualizer', shortTitle: '4. Order Book', tag: 'SIMULATION' },
  { number: 5, title: 'Before-Reveal: Market Buy Fill', shortTitle: '5. Reveal Check', tag: 'CHECK' },
  { number: 6, title: 'Guided Practice: Order Type Match', shortTitle: '6. Order Match', tag: 'PRACTICE' },
  { number: 7, title: 'Guided Practice: 1% Sizing Calculator', shortTitle: '7. Position Sizing', tag: 'CALCULATE' },
  { number: 8, title: 'Knowledge Check: 5 Validated MCQs', shortTitle: '8. Quiz', tag: 'VALIDATE' },
  { number: 9, title: '5 Critical Beginner Pitfalls', shortTitle: '9. Common Traps', tag: 'PITFALLS' },
  { number: 10, title: 'Mastery Verification & Continuity', shortTitle: '10. Mastery', tag: 'MASTER' }
];

export const TradingBasicsModule: React.FC<TradingBasicsModuleProps> = ({
  onNavigate,
  onOpenApp,
  onOpenChartTraining,
  onOpenPaperTrading,
  onNextLesson
}) => {
  const store = useTradeStore();
  const moduleContainerRef = useRef<HTMLDivElement>(null);
  const isLessonCompleted = Boolean(store.userLessonProgress?.['m1-1']?.status === 'COMPLETED');

  // Stage navigation with persistence
  const initialSavedStage = store.getActiveLearningState?.()?.tradingBasicsStage || 1;
  const [currentStage, setCurrentStage] = useState<ModuleStage>(() => {
    if (initialSavedStage >= 1 && initialSavedStage <= 10) {
      return initialSavedStage as ModuleStage;
    }
    return 1;
  });
  const [maxStageReached, setMaxStageReached] = useState<ModuleStage>(() => {
    if (isLessonCompleted) return 10;
    const stage = initialSavedStage as ModuleStage;
    return (stage >= 1 && stage <= 10) ? stage : 1;
  });

  // Stage 4: Order Book Simulation State
  const [orderBookAction, setOrderBookAction] = useState<'IDLE' | 'MARKET_BUY_40' | 'LIMIT_BUY_2500'>('IDLE');
  const [simAsks, setSimAsks] = useState([
    { price: 2503.00, qty: 80, isBest: false },
    { price: 2502.00, qty: 120, isBest: false },
    { price: 2501.50, qty: 40, isBest: true }
  ]);
  const [simBids, setSimBids] = useState([
    { price: 2500.00, qty: 100, isBest: true },
    { price: 2499.00, qty: 200, isBest: false }
  ]);
  const [simLtp, setSimLtp] = useState<number>(2500.75);
  const [orderBookFeedback, setOrderBookFeedback] = useState<string | null>(null);

  // Stage 5: Before-Reveal Scenario State
  const [stage5Selection, setStage5Selection] = useState<string | null>(null);
  const [stage5IsRevealed, setStage5IsRevealed] = useState<boolean>(false);

  // Stage 6: Order Type Sort State
  const [sortMatches, setSortMatches] = useState<Record<string, 'MARKET' | 'LIMIT' | 'STOP' | null>>({
    s1: null,
    s2: null,
    s3: null
  });

  // Stage 7: Position Sizing Calculator State
  const [inputQuantity, setInputQuantity] = useState<string>('');
  const [sizingEvaluated, setSizingEvaluated] = useState<boolean>(false);

  // Stage 8: MCQs State
  const [mcqAnswers, setMcqAnswers] = useState<Record<number, string | null>>({
    1: null,
    2: null,
    3: null,
    4: null,
    5: null
  });
  const [mcqRetryCount, setMcqRetryCount] = useState<Record<number, number>>({
    1: 0,
    2: 0,
    3: 0,
    4: 0,
    5: 0
  });

  // Stage 10: Mastery State
  const [masterySelection, setMasterySelection] = useState<string | null>(null);
  const [masteryEvaluated, setMasteryEvaluated] = useState<boolean>(false);
  const [isAwardingXp, setIsAwardingXp] = useState<boolean>(false);
  const [xpAwardSuccess, setXpAwardSuccess] = useState<boolean>(isLessonCompleted);

  const goToStage = (stage: ModuleStage) => {
    setCurrentStage(stage);
    if (stage > maxStageReached) {
      setMaxStageReached(stage);
    }
    store.updateActiveLearningState?.({ tradingBasicsStage: stage });
    if (moduleContainerRef.current) {
      const rect = moduleContainerRef.current.getBoundingClientRect();
      if (rect.top < 60) {
        moduleContainerRef.current.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }
  };

  // Stage 4 Handlers
  const handleMarketBuySim = () => {
    setOrderBookAction('MARKET_BUY_40');
    setSimAsks([
      { price: 2503.00, qty: 80, isBest: false },
      { price: 2502.00, qty: 120, isBest: true },
      { price: 2501.50, qty: 0, isBest: false }
    ]);
    setSimLtp(2501.50);
    setOrderBookFeedback('Market Buy filled 40 shares immediately at Best Ask ₹2,501.50! Notice you paid ₹2,501.50, NOT the previous LTP of ₹2,500.75.');
  };

  const handleLimitBuySim = () => {
    setOrderBookAction('LIMIT_BUY_2500');
    setSimBids([
      { price: 2500.00, qty: 150, isBest: true },
      { price: 2499.00, qty: 200, isBest: false }
    ]);
    setOrderBookFeedback('Limit order of 50 shares queued at ₹2,500.00. It joins the bid line and waits. It will ONLY fill if a seller agrees to hit ₹2,500.00.');
  };

  const resetOrderBookSim = () => {
    setOrderBookAction('IDLE');
    setSimAsks([
      { price: 2503.00, qty: 80, isBest: false },
      { price: 2502.00, qty: 120, isBest: false },
      { price: 2501.50, qty: 40, isBest: true }
    ]);
    setSimBids([
      { price: 2500.00, qty: 100, isBest: true },
      { price: 2499.00, qty: 200, isBest: false }
    ]);
    setSimLtp(2500.75);
    setOrderBookFeedback(null);
  };

  // Stage 10 Mastery Check Submission
  const handleMasterySubmit = async () => {
    setMasteryEvaluated(true);
    if (masterySelection === 'NO_MAX_50') {
      if (!isLessonCompleted && !xpAwardSuccess) {
        setIsAwardingXp(true);
        try {
          const ok = await store.completeLesson('m1-1');
          if (ok) {
            setXpAwardSuccess(true);
          }
        } catch (e) {
          console.warn('[TradingBasics] XP award error:', e);
        } finally {
          setIsAwardingXp(false);
        }
      } else {
        setXpAwardSuccess(true);
      }
    }
  };

  // Navigation to next drill
  const handleOpenChartTrainingDrill = () => {
    if (onOpenChartTraining) {
      onOpenChartTraining('sc_beg_risk_reward_calc');
    } else if (onNavigate) {
      onNavigate('/training#sc_beg_risk_reward_calc');
    } else if (onOpenApp) {
      onOpenApp();
    }
  };

  return (
    <div ref={moduleContainerRef} className="w-full max-w-4xl mx-auto space-y-6 animate-fadeIn pb-16">
      {/* Module Header Bar */}
      <div className="bg-slate-900 border border-slate-800 rounded-sm p-4 sm:p-5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center space-x-2 mb-1.5">
            <span className="px-2 py-0.5 rounded-xs bg-trade-green/15 text-trade-green border border-trade-green/30 text-[10px] font-mono font-bold uppercase">
              Beginner Core Module
            </span>
            <span className="px-2 py-0.5 rounded-xs bg-slate-800 text-slate-300 border border-slate-700 text-[10px] font-mono">
              ~12 min + Practice
            </span>
            <span className="px-2 py-0.5 rounded-xs bg-amber-500/15 text-amber-400 border border-amber-500/30 text-[10px] font-mono font-bold">
              +100 XP
            </span>
          </div>
          <h1 className="text-xl sm:text-2xl font-black text-white tracking-tight">
            Trading Basics: Order Types, Execution & Maximum Loss
          </h1>
          <p className="text-xs text-slate-400 mt-0.5">
            DO → CHECK → PRACTICE → RETRY → MASTER
          </p>
        </div>

        {/* Paper Account Status Pill */}
        <div className="shrink-0 bg-slate-950 border border-slate-800 rounded-sm p-3 text-right">
          <div className="text-[10px] text-slate-400 uppercase font-mono tracking-wider">Simulated Paper Account</div>
          <div className="text-base font-bold font-mono text-white tabular-nums">
            ₹1,00,000.00
          </div>
          <div className="text-[10px] text-slate-500 font-mono">1% Max Risk: ₹1,000</div>
        </div>
      </div>

      {/* Mandatory Disclaimer Badge */}
      <div className="bg-slate-950 border border-amber-500/20 rounded-sm p-2.5 sm:px-3 flex items-center justify-between text-[11px] text-amber-300/90 font-mono">
        <div className="flex items-center space-x-2">
          <Shield className="w-3.5 h-3.5 text-amber-400 shrink-0" />
          <span><strong>Not financial advice.</strong> Educational market simulator and risk management training only.</span>
        </div>
        <div className="hidden sm:block text-[10px] text-slate-500">
          NSE / BSE matching logic
        </div>
      </div>

      {/* 10-Stage Progress Stepper Bar */}
      <div className="bg-slate-900 border border-slate-800 rounded-sm p-3">
        <div className="flex items-center justify-between mb-2">
          <span className="text-[11px] font-bold text-slate-300 uppercase tracking-wider font-mono">
            Stage {currentStage} of 10: {STAGES[currentStage - 1].title}
          </span>
          <span className="text-[11px] font-mono text-trade-green font-bold">
            {Math.round((currentStage / 10) * 100)}% Complete
          </span>
        </div>
        <div className="grid grid-cols-10 gap-1 sm:gap-1.5">
          {STAGES.map((s) => {
            const isCurrent = currentStage === s.number;
            const isCompleted = currentStage > s.number || isLessonCompleted;
            return (
              <button
                key={s.number}
                onClick={() => goToStage(s.number)}
                title={s.title}
                className={`h-2.5 rounded-xs transition-all ${
                  isCurrent
                    ? 'bg-trade-accent ring-1 ring-white'
                    : isCompleted
                    ? 'bg-trade-green hover:bg-emerald-400'
                    : 'bg-slate-800 hover:bg-slate-700'
                }`}
              />
            );
          })}
        </div>
      </div>

      {/* STAGE 1: INTRODUCTION & CORE SKILL */}
      {currentStage === 1 && (
        <div className="bg-slate-900 border border-slate-800 rounded-sm p-5 sm:p-6 space-y-6">
          <div className="space-y-2 border-b border-slate-800 pb-4">
            <span className="text-[10px] font-mono font-bold text-trade-accent uppercase tracking-wider">
              Stage 1 of 10 • Foundational Competency
            </span>
            <h2 className="text-lg sm:text-xl font-extrabold text-white">
              Primary Skill: Order Precision & Known Maximum Loss
            </h2>
            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
              Before entering any trade in Indian financial markets, a professional trader defines the order type, exact fill mechanics, and the maximum rupee risk.
            </p>
          </div>

          <div className="bg-slate-950 border border-slate-800 rounded-sm p-4 space-y-3">
            <div className="text-xs font-bold text-white uppercase tracking-wider font-mono flex items-center space-x-2">
              <Target className="w-3.5 h-3.5 text-trade-green" />
              <span>5 Core Objectives In This Module</span>
            </div>
            <ul className="space-y-2.5 text-xs text-slate-300 font-sans">
              <li className="flex items-start space-x-2">
                <CheckCircle2 className="w-4 h-4 text-trade-green shrink-0 mt-0.5" />
                <span><strong>1. Exchange Matching:</strong> Say how NSE/BSE matches a buyer with a seller using price-time priority.</span>
              </li>
              <li className="flex items-start space-x-2">
                <CheckCircle2 className="w-4 h-4 text-trade-green shrink-0 mt-0.5" />
                <span><strong>2. Depth Awareness:</strong> Point to Bid / Ask / Spread / LTP and know precisely what a market buy pays.</span>
              </li>
              <li className="flex items-start space-x-2">
                <CheckCircle2 className="w-4 h-4 text-trade-green shrink-0 mt-0.5" />
                <span><strong>3. Order Selection:</strong> Pick Market vs Limit vs Stop appropriately for each trading job.</span>
              </li>
              <li className="flex items-start space-x-2">
                <CheckCircle2 className="w-4 h-4 text-trade-green shrink-0 mt-0.5" />
                <span><strong>4. Sizing Discipline:</strong> Compute 1% risk = ₹1,00,000 × 1% = ₹1,000 on your ₹1,00,000 paper capital and size shares strictly from the stop.</span>
              </li>
              <li className="flex items-start space-x-2">
                <CheckCircle2 className="w-4 h-4 text-trade-green shrink-0 mt-0.5" />
                <span><strong>5. Continuity Drill:</strong> Open and complete the next live chart scenario: <code className="text-trade-accent font-mono">Chart Training sc_beg_risk_reward_calc</code>.</span>
              </li>
            </ul>
          </div>

          <div className="flex justify-end pt-2">
            <button
              onClick={() => goToStage(2)}
              className="px-5 py-2.5 rounded-sm bg-trade-green hover:bg-emerald-600 text-white font-bold text-xs transition flex items-center space-x-2"
            >
              <span>Next: Why LTP Is Not Your Fill</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}

      {/* STAGE 2: WHY IT MATTERS */}
      {currentStage === 2 && (
        <div className="bg-slate-900 border border-slate-800 rounded-sm p-5 sm:p-6 space-y-6">
          <div className="space-y-2 border-b border-slate-800 pb-4">
            <span className="text-[10px] font-mono font-bold text-amber-400 uppercase tracking-wider">
              Stage 2 of 10 • Why It Matters
            </span>
            <h2 className="text-lg sm:text-xl font-extrabold text-white">
              The Number On Screen Is LTP — Not A Guaranteed Fill
            </h2>
            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
              Most beginners think clicking &quot;BUY&quot; gets them the big price flashing on the chart. That number is <strong>LTP (Last Traded Price)</strong> — a transaction that already finished in the past.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="bg-slate-950 border border-slate-800 rounded-sm p-4 space-y-2">
              <div className="text-[11px] font-mono text-trade-green font-bold uppercase">
                The 1% Training Rule
              </div>
              <div className="text-sm text-slate-200">
                On your ₹1,00,000 paper trading account:
              </div>
              <div className="p-3 bg-slate-900 border border-slate-800 rounded-xs font-mono text-center text-sm font-bold text-white tabular-nums">
                1% of ₹1,00,000 = ₹1,000 Risk Budget
              </div>
              <p className="text-[11px] text-slate-400">
                You never risk more than ₹1,000 on any single idea, regardless of high conviction.
              </p>
            </div>

            <div className="bg-rose-500/10 border border-rose-500/30 rounded-sm p-4 space-y-2 text-rose-200">
              <div className="text-[11px] font-mono font-bold uppercase text-rose-300">
                The Undisciplined Beginner Reality
              </div>
              <div className="text-xs space-y-1 font-mono">
                <div>• Buy: 200 shares without a planned stop</div>
                <div>• Uncontrolled drop: ₹15 against position</div>
                <div className="font-bold text-rose-400 pt-1">
                  • Actual Loss: 200 × ₹15 = ₹3,000
                </div>
              </div>
              <div className="text-[11px] text-rose-300 pt-1 border-t border-rose-500/20">
                <strong>Danger:</strong> ₹3,000 is <strong>3x the allowed risk limit</strong>. Three such trades destroy 10% of total capital.
              </div>
            </div>
          </div>

          <div className="bg-slate-950 border border-slate-800 rounded-sm p-4 text-xs text-slate-300 space-y-2">
            <strong className="text-white block">The Purpose of This Lesson:</strong>
            <p>
              Teach you to define risk <em>before</em> entering a position. When you know your stop loss distance in advance, position sizing becomes purely mathematical, eliminating emotional panic.
            </p>
          </div>

          <div className="flex items-center justify-between pt-2">
            <button
              onClick={() => goToStage(1)}
              className="px-4 py-2 rounded-sm border border-slate-700 hover:bg-slate-800 text-slate-300 font-bold text-xs transition flex items-center space-x-1"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Back</span>
            </button>
            <button
              onClick={() => goToStage(3)}
              className="px-5 py-2.5 rounded-sm bg-trade-green hover:bg-emerald-600 text-white font-bold text-xs transition flex items-center space-x-2"
            >
              <span>Next: Exchange Auction & Order Types</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}

      {/* STAGE 3: SIMPLE & TECHNICAL EXPLANATION */}
      {currentStage === 3 && (
        <div className="bg-slate-900 border border-slate-800 rounded-sm p-5 sm:p-6 space-y-6">
          <div className="space-y-2 border-b border-slate-800 pb-4">
            <span className="text-[10px] font-mono font-bold text-trade-accent uppercase tracking-wider">
              Stage 3 of 10 • Market Mechanics
            </span>
            <h2 className="text-lg sm:text-xl font-extrabold text-white">
              The Exchange Is A Continuous Fast Auction
            </h2>
            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
              NSE and BSE match buyers and sellers using <strong>Price-Time Priority</strong>: the best price gets matched first. At the same price, the order placed first gets filled first.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div className="bg-slate-950 border border-slate-800 rounded-sm p-4 text-center space-y-1">
              <div className="text-[11px] font-mono text-slate-400 uppercase">Market Order</div>
              <div className="text-base font-black text-trade-green font-mono">MARKET = SPEED</div>
              <p className="text-[11px] text-slate-400">Guarantees immediate execution, but does NOT guarantee price.</p>
            </div>
            <div className="bg-slate-950 border border-slate-800 rounded-sm p-4 text-center space-y-1">
              <div className="text-[11px] font-mono text-slate-400 uppercase">Limit Order</div>
              <div className="text-base font-black text-trade-accent font-mono">LIMIT = MY PRICE</div>
              <p className="text-[11px] text-slate-400">Guarantees your price or better, but may never get filled.</p>
            </div>
            <div className="bg-slate-950 border border-slate-800 rounded-sm p-4 text-center space-y-1">
              <div className="text-[11px] font-mono text-slate-400 uppercase">Stop Order</div>
              <div className="text-base font-black text-rose-400 font-mono">STOP = SURVIVAL</div>
              <p className="text-[11px] text-slate-400">Defines the invalidation point where the thesis is dead.</p>
            </div>
          </div>

          <div className="bg-slate-950 border border-slate-800 rounded-sm p-4 space-y-3">
            <div className="text-xs font-bold text-white uppercase tracking-wider font-mono">
              Spread & Stop Order Nuances
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs text-slate-300">
              <div className="space-y-1.5">
                <strong className="text-slate-100 block">Bid / Ask Spread:</strong>
                <p className="font-mono text-[11px] bg-slate-900 p-2 rounded-xs border border-slate-800">
                  Spread = Ask (Lowest Seller) − Bid (Highest Buyer)
                </p>
                <p className="text-slate-400">
                  A tight spread (e.g., ₹0.05 on NIFTY liquid stocks) signifies deep liquidity. A wide spread is an immediate hidden friction cost.
                </p>
              </div>
              <div className="space-y-1.5">
                <strong className="text-slate-100 block">SL-M vs SL-Limit:</strong>
                <p className="text-slate-400">
                  • <strong>SL-M (Stop-Loss Market):</strong> Once triggered, sends a market order. Guaranteed to get you out, but slippage is possible.
                </p>
                <p className="text-slate-400">
                  • <strong>SL-Limit:</strong> Once triggered, sends a limit order. If price gaps through your limit, your order stays pending and you remain trapped!
                </p>
              </div>
            </div>
            <div className="p-2.5 bg-emerald-500/10 border border-emerald-500/25 rounded-xs text-emerald-300 text-xs font-mono font-bold">
              ✓ Beginner Paper-Trading Rule: Every single training position must have a planned stop before entry.
            </div>
          </div>

          <div className="flex items-center justify-between pt-2">
            <button
              onClick={() => goToStage(2)}
              className="px-4 py-2 rounded-sm border border-slate-700 hover:bg-slate-800 text-slate-300 font-bold text-xs transition flex items-center space-x-1"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Back</span>
            </button>
            <button
              onClick={() => goToStage(4)}
              className="px-5 py-2.5 rounded-sm bg-trade-green hover:bg-emerald-600 text-white font-bold text-xs transition flex items-center space-x-2"
            >
              <span>Next: Interactive Order Book</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}

      {/* STAGE 4: INTERACTIVE ORDER BOOK VISUALIZER */}
      {currentStage === 4 && (
        <div className="bg-slate-900 border border-slate-800 rounded-sm p-5 sm:p-6 space-y-6">
          <div className="space-y-2 border-b border-slate-800 pb-4">
            <span className="text-[10px] font-mono font-bold text-trade-accent uppercase tracking-wider">
              Stage 4 of 10 • Interactive Order Book
            </span>
            <h2 className="text-lg sm:text-xl font-extrabold text-white">
              Visualizing Real Depth: Where Do Orders Actually Go?
            </h2>
            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
              Interact with this simulated educational depth ladder. Test placing a <strong>Market Buy</strong> vs a <strong>Limit Buy</strong> to watch the book respond.
            </p>
          </div>

          <div className="bg-slate-950 border border-slate-800 rounded-sm p-4 space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-xs font-mono font-bold text-white uppercase">
                Educational Depth Ladder (NSE Model)
              </span>
              <span className="text-[10px] font-mono text-slate-500">
                Static Simulation Example
              </span>
            </div>

            <div className="max-w-md mx-auto bg-slate-900 border border-slate-800 rounded-sm p-3 font-mono text-xs space-y-2">
              {/* Asks (Sellers) */}
              <div className="space-y-1">
                <div className="text-[10px] text-rose-400 font-bold uppercase tracking-wider flex justify-between">
                  <span>Asks (Sellers Waiting)</span>
                  <span>Quantity</span>
                </div>
                {simAsks.map((a, idx) => (
                  <div
                    key={idx}
                    className={`flex justify-between p-1.5 rounded-xs transition-colors ${
                      a.isBest
                        ? 'bg-rose-500/20 text-rose-300 font-bold border border-rose-500/40'
                        : 'text-slate-300 hover:bg-slate-800/50'
                    }`}
                  >
                    <span>₹{a.price.toFixed(2)} {a.isBest ? '(Best Ask)' : ''}</span>
                    <span className="tabular-nums">{a.qty}</span>
                  </div>
                ))}
              </div>

              {/* LTP Separator */}
              <div className="my-2 py-2 px-3 bg-slate-950 border-y border-slate-700 text-center font-bold text-amber-400 flex items-center justify-between text-xs">
                <span>LTP (Previous Trade)</span>
                <span className="tabular-nums text-sm">₹{simLtp.toFixed(2)}</span>
              </div>

              {/* Bids (Buyers) */}
              <div className="space-y-1">
                <div className="text-[10px] text-trade-green font-bold uppercase tracking-wider flex justify-between">
                  <span>Bids (Buyers Waiting)</span>
                  <span>Quantity</span>
                </div>
                {simBids.map((b, idx) => (
                  <div
                    key={idx}
                    className={`flex justify-between p-1.5 rounded-xs transition-colors ${
                      b.isBest
                        ? 'bg-trade-green/20 text-trade-green font-bold border border-trade-green/40'
                        : 'text-slate-300 hover:bg-slate-800/50'
                    }`}
                  >
                    <span>₹{b.price.toFixed(2)} {b.isBest ? '(Best Bid)' : ''}</span>
                    <span className="tabular-nums">{b.qty}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-center gap-2 pt-2">
              <button
                onClick={handleMarketBuySim}
                className="px-4 py-2 rounded-sm bg-trade-green hover:bg-emerald-600 text-white font-mono text-xs font-bold transition flex items-center space-x-1.5"
              >
                <Zap className="w-3.5 h-3.5" />
                <span>Simulate Market Buy (40 shares)</span>
              </button>
              <button
                onClick={handleLimitBuySim}
                className="px-4 py-2 rounded-sm bg-trade-accent hover:bg-blue-600 text-white font-mono text-xs font-bold transition flex items-center space-x-1.5"
              >
                <Clock className="w-3.5 h-3.5" />
                <span>Simulate Limit Buy at ₹2,500.00</span>
              </button>
              <button
                onClick={resetOrderBookSim}
                className="px-3 py-2 rounded-sm border border-slate-700 hover:bg-slate-800 text-slate-300 font-mono text-xs transition flex items-center space-x-1"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>Reset Ladder</span>
              </button>
            </div>

            {orderBookFeedback && (
              <div className="p-3 bg-slate-900 border border-slate-700 rounded-sm text-xs font-mono text-slate-200 animate-fadeIn space-y-1">
                <div className="font-bold text-trade-accent uppercase text-[10px]">Execution Result:</div>
                <div>{orderBookFeedback}</div>
              </div>
            )}
          </div>

          <div className="flex items-center justify-between pt-2">
            <button
              onClick={() => goToStage(3)}
              className="px-4 py-2 rounded-sm border border-slate-700 hover:bg-slate-800 text-slate-300 font-bold text-xs transition flex items-center space-x-1"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Back</span>
            </button>
            <button
              onClick={() => goToStage(5)}
              className="px-5 py-2.5 rounded-sm bg-trade-green hover:bg-emerald-600 text-white font-bold text-xs transition flex items-center space-x-2"
            >
              <span>Next: Before-Reveal Check</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}

      {/* STAGE 5: BEFORE-REVEAL SCENARIO */}
      {currentStage === 5 && (
        <div className="bg-slate-900 border border-slate-800 rounded-sm p-5 sm:p-6 space-y-6">
          <div className="space-y-2 border-b border-slate-800 pb-4">
            <span className="text-[10px] font-mono font-bold text-trade-accent uppercase tracking-wider">
              Stage 5 of 10 • Test Your Understanding
            </span>
            <h2 className="text-lg sm:text-xl font-extrabold text-white">
              Before-Reveal Check: What Price Will You Pay?
            </h2>
            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
              Commit to an answer before the mathematical breakdown is revealed.
            </p>
          </div>

          <div className="bg-slate-950 border border-slate-800 rounded-sm p-4 font-mono text-xs space-y-2 text-slate-300">
            <div className="text-[11px] font-bold text-white uppercase">Current Market Quote:</div>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
              <div className="p-2 bg-slate-900 rounded-xs border border-slate-800">
                <div className="text-[10px] text-slate-500">Quantity to Buy</div>
                <div className="font-bold text-white">100 shares</div>
              </div>
              <div className="p-2 bg-slate-900 rounded-xs border border-slate-800">
                <div className="text-[10px] text-trade-green">Best Bid</div>
                <div className="font-bold text-trade-green">₹2,500.00</div>
              </div>
              <div className="p-2 bg-slate-900 rounded-xs border border-slate-800">
                <div className="text-[10px] text-rose-400">Best Ask</div>
                <div className="font-bold text-rose-400">₹2,501.50</div>
              </div>
              <div className="p-2 bg-slate-900 rounded-xs border border-slate-800">
                <div className="text-[10px] text-amber-400">Flashing LTP</div>
                <div className="font-bold text-amber-400">₹2,500.75</div>
              </div>
            </div>
            <div className="pt-2 text-white font-bold text-sm">
              Question: If you submit a Market Buy order right now, what price do you pay?
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            {[
              { id: 'A', label: 'A) ₹2,500.00 (The Best Bid)' },
              { id: 'B', label: 'B) ₹2,500.75 (The flashing LTP)' },
              { id: 'C', label: 'C) ₹2,501.50 (The Best Ask)' },
              { id: 'D', label: 'D) A random price in between' }
            ].map((opt) => (
              <button
                key={opt.id}
                onClick={() => {
                  setStage5Selection(opt.id);
                  setStage5IsRevealed(true);
                }}
                className={`p-3 rounded-sm border text-left text-xs font-mono transition flex items-center justify-between ${
                  stage5Selection === opt.id
                    ? opt.id === 'C'
                      ? 'bg-trade-green/15 border-trade-green text-trade-green font-bold'
                      : 'bg-rose-500/15 border-rose-500 text-rose-300 font-bold'
                    : 'bg-slate-950 border-slate-800 hover:border-slate-700 text-slate-300'
                }`}
              >
                <span>{opt.label}</span>
                {stage5IsRevealed && opt.id === 'C' && (
                  <CheckCircle2 className="w-4 h-4 text-trade-green shrink-0" />
                )}
              </button>
            ))}
          </div>

          {stage5IsRevealed && (
            <div className="p-4 bg-slate-950 border border-slate-800 rounded-sm space-y-3 animate-fadeIn text-xs text-slate-300">
              <div className="flex items-center space-x-2">
                <span className="text-trade-green font-bold font-mono uppercase text-xs">
                  {stage5Selection === 'C' ? '✓ Exactly Right!' : '✗ Common Misconception Revealed:'}
                </span>
              </div>
              <p>
                A market buy order instructs the exchange: <em>&quot;Fill me right now at whatever the lowest seller is asking.&quot;</em> It consumes liquidity at the <strong>Ask (₹2,501.50)</strong>. It does not promise the LTP.
              </p>
              <div className="p-3 bg-slate-900 border border-slate-800 rounded-xs font-mono space-y-1">
                <div className="text-white font-bold">The Spread Friction Math:</div>
                <div>Spread per share = ₹2,501.50 − ₹2,500.00 = ₹1.50</div>
                <div className="text-amber-400 font-bold">
                  Total Spread Friction on 100 shares = 100 × ₹1.50 = ₹150.00
                </div>
              </div>
              <p className="text-[11px] text-slate-400">
                As your position size and the stock&apos;s spread increase, this immediate fill friction can silently take away a large portion of your intended profit.
              </p>
            </div>
          )}

          <div className="flex items-center justify-between pt-2">
            <button
              onClick={() => goToStage(4)}
              className="px-4 py-2 rounded-sm border border-slate-700 hover:bg-slate-800 text-slate-300 font-bold text-xs transition flex items-center space-x-1"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Back</span>
            </button>
            <button
              disabled={!stage5IsRevealed}
              onClick={() => goToStage(6)}
              className="px-5 py-2.5 rounded-sm bg-trade-green hover:bg-emerald-600 disabled:opacity-50 disabled:cursor-not-allowed text-white font-bold text-xs transition flex items-center space-x-2"
            >
              <span>Next: Guided Order Sort</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}

      {/* STAGE 6: GUIDED PRACTICE — ORDER TYPE SORT */}
      {currentStage === 6 && (
        <div className="bg-slate-900 border border-slate-800 rounded-sm p-5 sm:p-6 space-y-6">
          <div className="space-y-2 border-b border-slate-800 pb-4">
            <span className="text-[10px] font-mono font-bold text-trade-accent uppercase tracking-wider">
              Stage 6 of 10 • Guided Practice
            </span>
            <h2 className="text-lg sm:text-xl font-extrabold text-white">
              Order Type Matching: Pick The Right Tool For The Job
            </h2>
            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
              Match each trading scenario statement to the correct order type (Market, Limit, or Stop).
            </p>
          </div>

          <div className="space-y-4">
            {[
              {
                key: 's1',
                statement: '"Must be in this candle — breakout happening now with volume!"',
                correct: 'MARKET',
                explanation: 'Speed is the absolute priority here. A Market order fills immediately to avoid missing rapid momentum.'
              },
              {
                key: 's2',
                statement: '"Only buying at support ₹2,940 — will not pay a single paisa more."',
                correct: 'LIMIT',
                explanation: 'Price discipline is paramount. A Limit buy queues at ₹2,940 and will never fill at ₹2,940.05 or higher.'
              },
              {
                key: 's3',
                statement: '"My long trade thesis is wrong below ₹1,640 — exit if it breaks down."',
                correct: 'STOP',
                explanation: 'A Stop defines structural invalidation. If price reaches ₹1,640, it triggers an exit for survival.'
              }
            ].map((item) => {
              const selected = sortMatches[item.key];
              const isCorrect = selected === item.correct;
              return (
                <div key={item.key} className="bg-slate-950 border border-slate-800 rounded-sm p-4 space-y-3">
                  <div className="text-xs sm:text-sm font-semibold text-white">
                    {item.statement}
                  </div>
                  <div className="flex flex-wrap items-center gap-2">
                    {(['MARKET', 'LIMIT', 'STOP'] as const).map((type) => (
                      <button
                        key={type}
                        onClick={() => setSortMatches(prev => ({ ...prev, [item.key]: type }))}
                        className={`px-3.5 py-1.5 rounded-xs text-xs font-mono font-bold transition ${
                          selected === type
                            ? isCorrect
                              ? 'bg-trade-green text-white'
                              : 'bg-rose-500 text-white'
                            : 'bg-slate-900 border border-slate-800 text-slate-300 hover:border-slate-700'
                        }`}
                      >
                        {type}
                      </button>
                    ))}
                  </div>
                  {selected && (
                    <div className={`p-2.5 rounded-xs text-xs font-mono space-y-0.5 ${
                      isCorrect ? 'bg-emerald-500/10 text-emerald-300 border border-emerald-500/20' : 'bg-rose-500/10 text-rose-300 border border-rose-500/20'
                    }`}>
                      <div className="font-bold">{isCorrect ? '✓ Correct Choice' : '✗ Not Optimal'}</div>
                      <div>{item.explanation}</div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          <div className="flex items-center justify-between pt-2">
            <button
              onClick={() => goToStage(5)}
              className="px-4 py-2 rounded-sm border border-slate-700 hover:bg-slate-800 text-slate-300 font-bold text-xs transition flex items-center space-x-1"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Back</span>
            </button>
            <button
              disabled={!(sortMatches.s1 && sortMatches.s2 && sortMatches.s3)}
              onClick={() => goToStage(7)}
              className="px-5 py-2.5 rounded-sm bg-trade-green hover:bg-emerald-600 disabled:opacity-50 disabled:cursor-not-allowed text-white font-bold text-xs transition flex items-center space-x-2"
            >
              <span>Next: Position Sizing Calculator</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}

      {/* STAGE 7: GUIDED PRACTICE — POSITION SIZE CALCULATOR */}
      {currentStage === 7 && (
        <div className="bg-slate-900 border border-slate-800 rounded-sm p-5 sm:p-6 space-y-6">
          <div className="space-y-2 border-b border-slate-800 pb-4">
            <span className="text-[10px] font-mono font-bold text-trade-accent uppercase tracking-wider">
              Stage 7 of 10 • Sizing Calculator
            </span>
            <h2 className="text-lg sm:text-xl font-extrabold text-white">
              Stop Distance Dictates Position Size — Not Available Cash
            </h2>
            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
              Calculate safe quantity using the universal formula: <strong>Risk Budget ÷ Per-Share Risk</strong>.
            </p>
          </div>

          <div className="bg-slate-950 border border-slate-800 rounded-sm p-4 font-mono text-xs space-y-3">
            <div className="text-[11px] font-bold text-white uppercase">Active Training Scenario:</div>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-slate-300">
              <div className="p-2.5 bg-slate-900 rounded-xs border border-slate-800">
                <div className="text-[10px] text-slate-500">Account Size</div>
                <div className="font-bold text-white">₹1,00,000</div>
              </div>
              <div className="p-2.5 bg-slate-900 rounded-xs border border-slate-800">
                <div className="text-[10px] text-trade-green">1% Risk Budget</div>
                <div className="font-bold text-trade-green">₹1,000</div>
              </div>
              <div className="p-2.5 bg-slate-900 rounded-xs border border-slate-800">
                <div className="text-[10px] text-slate-500">Planned Entry</div>
                <div className="font-bold text-white">₹2,000.00</div>
              </div>
              <div className="p-2.5 bg-slate-900 rounded-xs border border-slate-800">
                <div className="text-[10px] text-rose-400">Planned Stop</div>
                <div className="font-bold text-rose-400">₹1,990.00</div>
              </div>
            </div>

            <div className="p-3 bg-slate-900 border border-slate-800 rounded-xs space-y-1">
              <div className="text-white font-bold">Step 1: Per-Share Risk</div>
              <div className="text-slate-300">₹2,000 (Entry) − ₹1,990 (Stop) = <strong>₹10.00 per share</strong></div>
            </div>
          </div>

          <div className="bg-slate-950 border border-slate-800 rounded-sm p-4 space-y-3">
            <label className="block text-xs font-mono font-bold text-white uppercase">
              Step 2: Enter Position Quantity (Shares)
            </label>
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2">
              <input
                type="number"
                value={inputQuantity}
                onChange={(e) => {
                  setInputQuantity(e.target.value);
                  setSizingEvaluated(false);
                }}
                placeholder="e.g. 100 or 500"
                className="w-full sm:w-60 bg-slate-900 border border-slate-700 focus:border-trade-accent rounded-xs px-3 py-2 text-sm font-mono text-white outline-none"
              />
              <button
                onClick={() => setSizingEvaluated(true)}
                disabled={!inputQuantity}
                className="px-4 py-2 rounded-xs bg-trade-accent hover:bg-blue-600 disabled:opacity-50 text-white font-mono text-xs font-bold transition"
              >
                Evaluate Risk
              </button>
            </div>

            {sizingEvaluated && (() => {
              const qty = parseInt(inputQuantity, 10);
              if (isNaN(qty) || qty <= 0) {
                return (
                  <div className="p-3 rounded-xs bg-rose-500/10 border border-rose-500/20 text-rose-300 font-mono text-xs">
                    Please enter a positive share quantity.
                  </div>
                );
              }
              const totalRisk = qty * 10;
              const isSafe = qty <= 100;
              return (
                <div className={`p-4 rounded-xs border font-mono text-xs space-y-2 animate-fadeIn ${
                  isSafe ? 'bg-emerald-500/10 border-emerald-500/30 text-emerald-300' : 'bg-rose-500/10 border-rose-500/30 text-rose-300'
                }`}>
                  <div className="font-bold text-sm">
                    {isSafe ? '✓ SAFE & DISCIPLINED ALLOCATION' : '⚠ UNSAFE — EXCEEDS RISK LIMIT'}
                  </div>
                  <div className="space-y-1 text-slate-200">
                    <div>Shares Entered: <strong className="font-bold text-white">{qty} shares</strong></div>
                    <div>Total Risk: {qty} × ₹10 = <strong className={isSafe ? 'text-trade-green' : 'text-rose-400'}>₹{totalRisk.toLocaleString('en-IN')}</strong></div>
                    <div>Permitted Risk Budget: <strong>₹1,000</strong> (1% of ₹1,00,000)</div>
                  </div>
                  {qty === 500 && (
                    <div className="p-2.5 bg-rose-950/60 rounded-xs text-rose-200 border border-rose-500/40">
                      <strong>500 shares risks ₹5,000!</strong> That is 5x your allowed ₹1,000 risk budget. If your stop is hit, you lose 5% in one single trade.
                    </div>
                  )}
                  {isSafe && (
                    <div className="p-2 bg-emerald-950/60 rounded-xs text-emerald-200">
                      Exact ideal quantity: <strong>100 shares</strong> (₹1,000 ÷ ₹10 = 100).
                    </div>
                  )}
                </div>
              );
            })()}
          </div>

          <div className="flex items-center justify-between pt-2">
            <button
              onClick={() => goToStage(6)}
              className="px-4 py-2 rounded-sm border border-slate-700 hover:bg-slate-800 text-slate-300 font-bold text-xs transition flex items-center space-x-1"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Back</span>
            </button>
            <button
              onClick={() => goToStage(8)}
              className="px-5 py-2.5 rounded-sm bg-trade-green hover:bg-emerald-600 text-white font-bold text-xs transition flex items-center space-x-2"
            >
              <span>Next: 5 Validated MCQs</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}

      {/* STAGE 8: MCQ SECTION */}
      {currentStage === 8 && (
        <div className="bg-slate-900 border border-slate-800 rounded-sm p-5 sm:p-6 space-y-6">
          <div className="space-y-2 border-b border-slate-800 pb-4">
            <span className="text-[10px] font-mono font-bold text-trade-accent uppercase tracking-wider">
              Stage 8 of 10 • Validated Knowledge Check
            </span>
            <h2 className="text-lg sm:text-xl font-extrabold text-white">
              5 Core Questions: Instant Feedback & 1-Retry
            </h2>
            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
              Every question is validated against execution rules. Immediate one-line feedback explains the reasoning.
            </p>
          </div>

          <div className="space-y-5">
            {[
              {
                id: 1,
                stem: '1. What does the flashing LTP (Last Traded Price) actually represent?',
                correct: 'C',
                options: [
                  { id: 'A', text: 'A) The exact price guaranteed for your next market order' },
                  { id: 'B', text: 'B) The average price of all buyers waiting in the depth' },
                  { id: 'C', text: 'C) The price of the last trade that already completed in the past' },
                  { id: 'D', text: 'D) The midpoint between the current Bid and Ask' }
                ],
                explanation: 'LTP is historical: it is simply the transaction that already occurred, not your guaranteed fill price.'
              },
              {
                id: 2,
                stem: '2. Best Bid is ₹2,500.00 and Best Ask is ₹2,501.50. You submit a Market Buy. What price do you pay?',
                correct: 'B',
                options: [
                  { id: 'A', text: 'A) ₹2,500.00' },
                  { id: 'B', text: 'B) ₹2,501.50' },
                  { id: 'C', text: 'C) ₹2,500.75' },
                  { id: 'D', text: 'D) An arbitrary price between Bid and Ask' }
                ],
                explanation: 'A market buy consumes liquidity from the lowest willing seller, which is the Ask (₹2,501.50).'
              },
              {
                id: 3,
                stem: '3. A stock trades at ₹2,050. You want to buy ONLY if it pulls back down to ₹2,000. Which order type should you use?',
                correct: 'C',
                options: [
                  { id: 'A', text: 'A) Market buy order now' },
                  { id: 'B', text: 'B) Stop-Loss Market buy order at ₹2,000' },
                  { id: 'C', text: 'C) Limit buy at ₹2,000' },
                  { id: 'D', text: 'D) Market order with post-close execution' }
                ],
                explanation: 'A Limit buy placed at ₹2,000 queues below the market and fills only if sellers trade down to your price.'
              },
              {
                id: 4,
                stem: '4. Account is ₹1,00,000. Risk budget is 1% (₹1,000). Entry is ₹500, Stop is ₹490. How many shares can you buy?',
                correct: 'A',
                options: [
                  { id: 'A', text: 'A) 100 shares' },
                  { id: 'B', text: 'B) 200 shares' },
                  { id: 'C', text: 'C) 500 shares' },
                  { id: 'D', text: 'D) As many as available cash allows' }
                ],
                explanation: 'Risk per share is ₹500 − ₹490 = ₹10. Allowed shares = ₹1,000 ÷ ₹10 = 100 shares.'
              },
              {
                id: 5,
                stem: '5. You hold a stock with an SL-Limit order at ₹1,000. Suddenly negative news causes the stock to open/gap at ₹980. What happens?',
                correct: 'D',
                options: [
                  { id: 'A', text: 'A) You automatically sell at ₹1,000' },
                  { id: 'B', text: 'B) The exchange refunds the ₹20 difference' },
                  { id: 'C', text: 'C) Your broker converts it into a profit order' },
                  { id: 'D', text: 'D) The stop triggers, but the limit order at ₹1,000 does not fill because price is ₹980' }
                ],
                explanation: 'SL-Limit leaves a limit order at ₹1,000. If the market trades below ₹1,000, no one buys at ₹1,000, leaving you trapped.'
              }
            ].map((q) => {
              const selected = mcqAnswers[q.id];
              const retries = mcqRetryCount[q.id] || 0;
              const isAnswered = selected !== null;
              const isCorrect = selected === q.correct;

              return (
                <div key={q.id} className="bg-slate-950 border border-slate-800 rounded-sm p-4 space-y-3">
                  <div className="text-xs sm:text-sm font-bold text-white">
                    {q.stem}
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    {q.options.map((opt) => (
                      <button
                        key={opt.id}
                        disabled={isAnswered && isCorrect}
                        onClick={() => {
                          setMcqAnswers(prev => ({ ...prev, [q.id]: opt.id }));
                          if (opt.id !== q.correct) {
                            setMcqRetryCount(prev => ({ ...prev, [q.id]: (prev[q.id] || 0) + 1 }));
                          }
                        }}
                        className={`p-2.5 rounded-xs text-left text-xs font-mono transition border ${
                          selected === opt.id
                            ? isCorrect
                              ? 'bg-trade-green/20 border-trade-green text-trade-green font-bold'
                              : 'bg-rose-500/20 border-rose-500 text-rose-300 font-bold'
                            : 'bg-slate-900 border-slate-800 hover:border-slate-700 text-slate-300'
                        }`}
                      >
                        {opt.text}
                      </button>
                    ))}
                  </div>

                  {isAnswered && (
                    <div className={`p-2.5 rounded-xs text-xs font-mono space-y-1 ${
                      isCorrect ? 'bg-emerald-500/10 text-emerald-300 border border-emerald-500/25' : 'bg-rose-500/10 text-rose-300 border border-rose-500/25'
                    }`}>
                      <div className="flex items-center justify-between">
                        <span className="font-bold">{isCorrect ? '✓ Correct' : '✗ Incorrect'}</span>
                        {!isCorrect && retries <= 1 && (
                          <button
                            onClick={() => setMcqAnswers(prev => ({ ...prev, [q.id]: null }))}
                            className="text-[10px] underline text-amber-300 hover:text-white"
                          >
                            Retry Question (1 retry left)
                          </button>
                        )}
                      </div>
                      <div>{q.explanation}</div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          {(() => {
            const allAnswered = Object.values(mcqAnswers).every(ans => ans !== null);
            return (
              <div className="flex items-center justify-between pt-2">
                <button
                  onClick={() => goToStage(7)}
                  className="px-4 py-2 rounded-sm border border-slate-700 hover:bg-slate-800 text-slate-300 font-bold text-xs transition flex items-center space-x-1"
                >
                  <ArrowLeft className="w-4 h-4" />
                  <span>Back</span>
                </button>
                <button
                  disabled={!allAnswered}
                  onClick={() => goToStage(9)}
                  className="px-5 py-2.5 rounded-sm bg-trade-green hover:bg-emerald-600 disabled:opacity-50 disabled:cursor-not-allowed text-white font-bold text-xs transition flex items-center space-x-2"
                >
                  <span>Next: 5 Critical Beginner Traps</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            );
          })()}
        </div>
      )}

      {/* STAGE 9: COMMON MISTAKES */}
      {currentStage === 9 && (
        <div className="bg-slate-900 border border-slate-800 rounded-sm p-5 sm:p-6 space-y-6">
          <div className="space-y-2 border-b border-slate-800 pb-4">
            <span className="text-[10px] font-mono font-bold text-rose-400 uppercase tracking-wider">
              Stage 9 of 10 • Trading Pitfalls
            </span>
            <h2 className="text-lg sm:text-xl font-extrabold text-white">
              5 Deadly Beginner Execution Mistakes
            </h2>
            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
              Real execution differences separate professional paper traders from chronic account blowups.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
            {[
              {
                num: '1',
                mistake: 'Trusting LTP as "my guaranteed fill"',
                reality: 'The price on screen is history. Always check the live Bid/Ask depth to know what you will truly pay.',
                rule: 'Check Bid/Ask spread before every market order.'
              },
              {
                num: '2',
                mistake: 'Sending a Market Order in an illiquid / thin stock',
                reality: 'Thin order books have huge gaps between price tiers. A market order sweeps through tiers and gives brutal slippage.',
                rule: 'Use limit orders in small-cap or illiquid instruments.'
              },
              {
                num: '3',
                mistake: 'Skipping the Stop Loss "just this once"',
                reality: '"Just this once" is how 15% drawdowns happen. Small manageable ₹1,000 losses turn into ₹15,000 disasters.',
                rule: 'Stop first, then calculate share quantity.'
              },
              {
                num: '4',
                mistake: 'Placing Stop Loss inside ordinary market noise',
                reality: 'Tight stops arbitrary to round numbers get whipped out constantly by normal price fluctuations.',
                rule: 'Place stops beyond technical invalidation; reduce position size to maintain the ₹1,000 budget.'
              },
              {
                num: '5',
                mistake: 'Revenge market orders after a loss',
                reality: 'Emotional escalation after a loss leads to doubling position size and reckless market orders.',
                rule: 'Apply the 2R daily loss cap training rule: after 2 full losses (-₹2,000), close the terminal for the day.'
              }
            ].map((m) => (
              <div key={m.num} className="bg-slate-950 border border-slate-800 rounded-sm p-4 space-y-2">
                <div className="flex items-center space-x-2 text-rose-400 font-mono font-bold">
                  <span className="w-5 h-5 rounded-xs bg-rose-500/20 flex items-center justify-center text-[10px]">
                    {m.num}
                  </span>
                  <span>{m.mistake}</span>
                </div>
                <p className="text-slate-300 leading-relaxed">
                  {m.reality}
                </p>
                <div className="pt-2 border-t border-slate-800/80 font-mono text-[11px] text-trade-green font-semibold">
                  Rule: {m.rule}
                </div>
              </div>
            ))}
          </div>

          <div className="flex items-center justify-between pt-2">
            <button
              onClick={() => goToStage(8)}
              className="px-4 py-2 rounded-sm border border-slate-700 hover:bg-slate-800 text-slate-300 font-bold text-xs transition flex items-center space-x-1"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Back</span>
            </button>
            <button
              onClick={() => goToStage(10)}
              className="px-5 py-2.5 rounded-sm bg-trade-green hover:bg-emerald-600 text-white font-bold text-xs transition flex items-center space-x-2"
            >
              <span>Next: Final Mastery Check (+100 XP)</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}

      {/* STAGE 10: MASTERY CHECK & ACTION ROUTING */}
      {currentStage === 10 && (
        <div className="bg-slate-900 border border-slate-800 rounded-sm p-5 sm:p-6 space-y-6">
          <div className="space-y-2 border-b border-slate-800 pb-4">
            <span className="text-[10px] font-mono font-bold text-trade-green uppercase tracking-wider">
              Stage 10 of 10 • Pass/Fail Mastery
            </span>
            <h2 className="text-lg sm:text-xl font-extrabold text-white">
              Final Mastery Scenario: Can You Prove Risk Discipline?
            </h2>
            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
              Pass this scenario to complete the module, unlock +100 XP, and receive your targeted Chart Training drill.
            </p>
          </div>

          <div className="bg-slate-950 border border-slate-800 rounded-sm p-4 font-mono text-xs space-y-3">
            <div className="text-[11px] font-bold text-white uppercase">Mastery Verification Parameters:</div>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-slate-300">
              <div className="p-2.5 bg-slate-900 rounded-xs border border-slate-800">
                <div className="text-[10px] text-slate-500">Paper Account</div>
                <div className="font-bold text-white">₹1,00,000</div>
              </div>
              <div className="p-2.5 bg-slate-900 rounded-xs border border-slate-800">
                <div className="text-[10px] text-trade-green">1% Risk Budget</div>
                <div className="font-bold text-trade-green">₹1,000</div>
              </div>
              <div className="p-2.5 bg-slate-900 rounded-xs border border-slate-800">
                <div className="text-[10px] text-slate-500">Planned Entry</div>
                <div className="font-bold text-white">₹3,600.00</div>
              </div>
              <div className="p-2.5 bg-slate-900 rounded-xs border border-slate-800">
                <div className="text-[10px] text-rose-400">Planned Stop</div>
                <div className="font-bold text-rose-400">₹3,580.00</div>
              </div>
            </div>

            <div className="pt-2 text-white font-bold text-sm">
              Question: Your trading buddy suggests: &quot;This setup looks amazing, buy 200 shares!&quot; What is your disciplined answer?
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            {[
              { id: 'YES_200', label: 'A) Yes, buy 200 shares (Conviction is high)' },
              { id: 'NO_MAX_50', label: 'B) No, maximum 50 shares' },
              { id: 'YES_100', label: 'C) Yes, buy 100 shares' },
              { id: 'NO_MAX_20', label: 'D) No, maximum 20 shares' }
            ].map((opt) => (
              <button
                key={opt.id}
                onClick={() => {
                  setMasterySelection(opt.id);
                  setMasteryEvaluated(false);
                }}
                className={`p-3 rounded-sm border text-left text-xs font-mono transition ${
                  masterySelection === opt.id
                    ? 'bg-trade-accent/20 border-trade-accent text-white font-bold'
                    : 'bg-slate-950 border-slate-800 hover:border-slate-700 text-slate-300'
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>

          <div className="flex justify-center">
            <button
              disabled={!masterySelection || isAwardingXp}
              onClick={handleMasterySubmit}
              className="px-6 py-2.5 rounded-sm bg-trade-green hover:bg-emerald-600 disabled:opacity-50 font-bold text-xs text-white font-mono transition flex items-center space-x-2"
            >
              <Award className="w-4 h-4" />
              <span>{isAwardingXp ? 'Verifying & Persisting Mastery...' : 'Submit Mastery Verification'}</span>
            </button>
          </div>

          {masteryEvaluated && (
            <div className="space-y-4 animate-fadeIn">
              {masterySelection === 'NO_MAX_50' ? (
                <div className="bg-emerald-500/10 border border-emerald-500/30 rounded-sm p-5 space-y-4">
                  <div className="flex items-center space-x-2 text-trade-green font-bold text-sm">
                    <CheckCircle2 className="w-5 h-5" />
                    <span>MASTERY PASSED: Full Risk Discipline Confirmed!</span>
                  </div>

                  <div className="p-3 bg-slate-950/80 rounded-xs border border-emerald-500/20 font-mono text-xs text-slate-200 space-y-1">
                    <div className="font-bold text-white">Mathematical Proof:</div>
                    <div>Per-share risk: ₹3,600 − ₹3,580 = ₹20</div>
                    <div>Allowed Risk: ₹1,000 (1% of ₹1,00,000)</div>
                    <div>Max Quantity = ₹1,000 ÷ ₹20 = <strong className="text-trade-green">50 shares</strong></div>
                    <div className="text-rose-400 pt-1">
                      200 shares would risk: 200 × ₹20 = ₹4,000 (4% of total account — 4x risk violation!)
                    </div>
                  </div>

                  <div className="p-4 bg-slate-900 border border-slate-700 rounded-sm text-center space-y-1 font-mono text-xs">
                    <div className="text-[10px] uppercase text-slate-400 tracking-wider">Mastery Credo</div>
                    <div className="text-sm sm:text-base font-bold text-white leading-relaxed">
                      &quot;Market buy pays the ask.<br />
                      LTP is not a promise.<br />
                      1% is ₹1,000.<br />
                      Next I practice R:R on the chart.&quot;
                    </div>
                  </div>

                  <div className="flex items-center justify-between p-3 bg-amber-500/15 border border-amber-500/30 rounded-xs text-amber-300 font-mono text-xs">
                    <span className="font-bold flex items-center space-x-1.5">
                      <Sparkles className="w-4 h-4 text-amber-400" />
                      <span>{isLessonCompleted ? '✓ Mastery Record Preserved (100 XP Already Claimed)' : '✓ +100 XP Awarded & Saved To Profile'}</span>
                    </span>
                    <span className="text-[10px] text-amber-400 font-bold">NSE / BSE Module m1-1</span>
                  </div>

                  <div className="pt-2 space-y-2">
                    <div className="text-xs font-bold text-white uppercase font-mono tracking-wider">
                      Targeted Next Actions (Focus on Mastery Application):
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                      <button
                        onClick={handleOpenChartTrainingDrill}
                        className="p-3.5 bg-slate-950 border border-trade-accent hover:border-blue-400 rounded-xs text-left transition space-y-1 group"
                      >
                        <div className="text-[10px] font-mono font-bold text-trade-accent flex items-center justify-between">
                          <span>1. CHART TRAINING</span>
                          <ArrowRight className="w-3 h-3 group-hover:translate-x-0.5 transition-transform" />
                        </div>
                        <div className="text-xs font-bold text-white">sc_beg_risk_reward_calc</div>
                        <p className="text-[11px] text-slate-400">
                          Verify 1:2 Minimum Risk-to-Reward ratio on live chart candles before taking the trade.
                        </p>
                      </button>

                      <button
                        onClick={onOpenPaperTrading || onOpenApp}
                        className="p-3.5 bg-slate-950 border border-trade-green hover:border-emerald-400 rounded-xs text-left transition space-y-1 group"
                      >
                        <div className="text-[10px] font-mono font-bold text-trade-green flex items-center justify-between">
                          <span>2. PAPER TRADING</span>
                          <ArrowRight className="w-3 h-3 group-hover:translate-x-0.5 transition-transform" />
                        </div>
                        <div className="text-xs font-bold text-white">Submit 1 Paper Ticket</div>
                        <p className="text-[11px] text-slate-400">
                          Write your stop price BEFORE pressing BUY or SELL in the trading terminal.
                        </p>
                      </button>

                      <button
                        onClick={onNextLesson || (() => onNavigate?.('/learn/candlesticks'))}
                        className="p-3.5 bg-slate-950 border border-slate-700 hover:border-slate-500 rounded-xs text-left transition space-y-1 group"
                      >
                        <div className="text-[10px] font-mono font-bold text-slate-300 flex items-center justify-between">
                          <span>3. NEXT LESSON</span>
                          <ArrowRight className="w-3 h-3 group-hover:translate-x-0.5 transition-transform" />
                        </div>
                        <div className="text-xs font-bold text-white">Candlestick Anatomy</div>
                        <p className="text-[11px] text-slate-400">
                          Learn wicks, bodies, buyers absorbing sellers, and rejection footprints.
                        </p>
                      </button>
                    </div>
                  </div>
                </div>
              ) : (
                <div className="bg-rose-500/10 border border-rose-500/30 rounded-sm p-4 space-y-3 text-rose-200">
                  <div className="flex items-center space-x-2 font-bold text-sm text-rose-300">
                    <AlertCircle className="w-4 h-4" />
                    <span>Mastery Check Not Passed — Review Risk Calculation</span>
                  </div>
                  <div className="text-xs space-y-1 font-mono">
                    <div>• Per-share risk: ₹3,600 − ₹3,580 = ₹20</div>
                    <div>• Allowed 1% Risk Budget: ₹1,00,000 × 1% = ₹1,000</div>
                    <div>• Max Allowed Shares: ₹1,000 ÷ ₹20 = <strong>50 shares</strong></div>
                    <div className="text-rose-400 font-bold pt-1">
                      Buying 200 shares would risk ₹4,000 — an immediate violation of your capital protection rule!
                    </div>
                  </div>
                  <p className="text-[11px] text-slate-300">
                    You cannot skip this mastery verification. Adjust your selection and retry to earn your completion badge.
                  </p>
                  <button
                    onClick={() => {
                      setMasterySelection(null);
                      setMasteryEvaluated(false);
                    }}
                    className="px-3 py-1.5 rounded-xs bg-rose-500 hover:bg-rose-600 text-white text-xs font-mono font-bold"
                  >
                    Retry Mastery Question
                  </button>
                </div>
              )}
            </div>
          )}

          <div className="flex items-center justify-between pt-2">
            <button
              onClick={() => goToStage(9)}
              className="px-4 py-2 rounded-sm border border-slate-700 hover:bg-slate-800 text-slate-300 font-bold text-xs transition flex items-center space-x-1"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Back</span>
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

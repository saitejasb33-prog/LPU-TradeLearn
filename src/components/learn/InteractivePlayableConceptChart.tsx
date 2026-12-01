import React, { useState, useEffect, useRef } from 'react';
import { 
  Play, 
  Pause, 
  RotateCcw, 
  ChevronRight, 
  CheckCircle2, 
  HelpCircle, 
  Sparkles, 
  TrendingUp, 
  Eye, 
  ShieldCheck,
  Award,
  Zap,
  Info
} from 'lucide-react';
import { Candle } from '../../types';
import { ModuleSwingPoint } from '../../data/simpleModulesData';
import { useTranslation } from '../../context/ThemeLanguageContext';

interface InteractivePlayableConceptChartProps {
  candles: Candle[];
  swings?: ModuleSwingPoint[];
  title?: string;
  subtitle?: string;
  mode: 'DEMO' | 'PRACTICE';
  initialVisibleCount?: number;
  height?: number;
  onMasteryEarned?: (score: number) => void;
}

export const InteractivePlayableConceptChart: React.FC<InteractivePlayableConceptChartProps> = ({
  candles,
  swings = [],
  title,
  subtitle,
  mode = 'PRACTICE',
  initialVisibleCount = 4,
  height = 300,
  onMasteryEarned
}) => {
  const { language } = useTranslation();
  const [visibleCount, setVisibleCount] = useState<number>(initialVisibleCount);
  const [isPlaying, setIsPlaying] = useState<boolean>(false);
  const [playbackSpeed, setPlaybackSpeed] = useState<0.5 | 1 | 2>(1);

  // Active decision state when paused at a swing point in PRACTICE mode
  const [activeDecision, setActiveDecision] = useState<ModuleSwingPoint | null>(null);
  const [selectedPrediction, setSelectedPrediction] = useState<string | null>(null);
  const [revealedSwings, setRevealedSwings] = useState<Record<number, boolean>>({});
  const [showHint, setShowHint] = useState<boolean>(false);

  // Scoring for process-based mastery (PRD V11.0 Section 9)
  const [score, setScore] = useState<number>(0);
  const [answeredCount, setAnsweredCount] = useState<number>(0);

  const containerRef = useRef<HTMLDivElement>(null);

  // Current slice of visible candles (future candles strictly hidden)
  const currentCandles = candles.slice(0, visibleCount);

  // Check if current candle is a swing decision point
  useEffect(() => {
    if (visibleCount <= 0) return;
    const currentIdx = visibleCount - 1;
    const swingAtCurrent = swings.find(s => s.candleIndex === currentIdx);

    if (swingAtCurrent) {
      if (mode === 'PRACTICE' && !revealedSwings[currentIdx]) {
        setIsPlaying(false);
        setActiveDecision(swingAtCurrent);
        setSelectedPrediction(null);
        setShowHint(false);
      } else if (mode === 'DEMO') {
        setRevealedSwings(prev => ({ ...prev, [currentIdx]: true }));
      }
    }
  }, [visibleCount, swings, mode]);

  // Automated playback ticker
  useEffect(() => {
    if (!isPlaying) return;
    if (visibleCount >= candles.length) {
      setIsPlaying(false);
      return;
    }

    const intervalMs = Math.max(300, Math.floor(1000 / playbackSpeed));
    const timer = setTimeout(() => {
      setVisibleCount(v => Math.min(candles.length, v + 1));
    }, intervalMs);

    return () => clearTimeout(timer);
  }, [isPlaying, visibleCount, candles.length, playbackSpeed]);

  const handleStepForward = () => {
    if (visibleCount < candles.length) {
      setVisibleCount(v => v + 1);
    }
  };

  const handleRestart = () => {
    setIsPlaying(false);
    setVisibleCount(initialVisibleCount);
    setActiveDecision(null);
    setSelectedPrediction(null);
    setRevealedSwings({});
    setShowHint(false);
    setScore(0);
    setAnsweredCount(0);
  };

  const handlePredictionChoice = (choice: string) => {
    if (!activeDecision) return;
    setSelectedPrediction(choice);

    const isCorrect = choice === activeDecision.type;
    if (isCorrect) {
      setScore(s => s + 25);
    }
    setAnsweredCount(a => a + 1);

    // Reveal this swing point on the chart
    setRevealedSwings(prev => ({ ...prev, [activeDecision.candleIndex]: true }));

    if (onMasteryEarned && answeredCount + 1 >= swings.length) {
      onMasteryEarned(score + (isCorrect ? 25 : 0));
    }
  };

  // ----------------------------------------------------
  // SVG Coordinate Geometry & Scaling
  // ----------------------------------------------------
  const minPrice = Math.min(...candles.map(c => c.low));
  const maxPrice = Math.max(...candles.map(c => c.high));
  const priceRange = maxPrice - minPrice || 1;
  const paddingY = 40;
  const chartHeight = height - paddingY * 2;
  const chartWidth = 720;
  const candleSpacing = chartWidth / (candles.length || 1);

  const getY = (price: number) => {
    return paddingY + chartHeight - ((price - minPrice) / priceRange) * chartHeight;
  };

  const getX = (index: number) => {
    return index * candleSpacing + candleSpacing / 2;
  };

  return (
    <div className="bg-slate-950 border border-slate-800 rounded-2xl overflow-hidden shadow-2xl font-mono text-xs select-none">
      {/* 1. Header Toolbar & Title (PRD Section 1 & 2) */}
      <div className="p-3 bg-slate-900 border-b border-slate-800 flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center space-x-2">
          <TrendingUp className="w-4 h-4 text-trade-accent" />
          <span className="font-bold text-white text-xs sm:text-sm">
            {title || (mode === 'DEMO' ? 'Visual Concept Diagram' : 'Interactive Chart Practice')}
          </span>
          <span className="px-2 py-0.5 rounded text-[10px] bg-sky-500/15 text-sky-400 border border-sky-500/30">
            {mode === 'DEMO' ? 'Demonstration' : 'Predict & Learn'}
          </span>
        </div>

        {/* Playback Controls Ribbon (PRD Section 2) */}
        <div className="flex items-center space-x-1.5 bg-slate-950 px-2 py-1 rounded-xl border border-slate-800">
          <button
            onClick={() => setIsPlaying(!isPlaying)}
            disabled={visibleCount >= candles.length && !isPlaying}
            className={`p-1.5 rounded-lg flex items-center space-x-1 transition ${
              isPlaying
                ? 'bg-amber-500/20 text-amber-400 border border-amber-500/40'
                : 'bg-trade-green/20 text-trade-green border border-trade-green/40 hover:bg-trade-green/30'
            }`}
            title={isPlaying ? 'Pause' : 'Play market movement'}
          >
            {isPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
            <span className="text-[11px] font-bold">{isPlaying ? 'Pause' : 'Play'}</span>
          </button>

          <button
            onClick={handleStepForward}
            disabled={isPlaying || visibleCount >= candles.length}
            className="px-2 py-1 rounded-lg bg-slate-850 hover:bg-slate-800 text-slate-300 disabled:opacity-40 text-[11px] flex items-center space-x-0.5"
            title="Reveal Next Candle (+1)"
          >
            <span>Step</span>
            <ChevronRight className="w-3 h-3" />
          </button>

          <button
            onClick={handleRestart}
            className="p-1.5 rounded-lg bg-slate-850 hover:bg-slate-800 text-slate-400 hover:text-white"
            title="Restart Exercise"
          >
            <RotateCcw className="w-3.5 h-3.5" />
          </button>

          {/* Speed Selector */}
          <div className="hidden sm:flex items-center space-x-1 pl-1 border-l border-slate-800">
            {([0.5, 1, 2] as const).map(spd => (
              <button
                key={spd}
                onClick={() => setPlaybackSpeed(spd)}
                className={`px-1.5 py-0.5 rounded text-[10px] ${
                  playbackSpeed === spd ? 'bg-trade-accent text-white font-bold' : 'text-slate-400 hover:text-white'
                }`}
              >
                {spd}x
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* 2. Interactive SVG Canvas Viewport */}
      <div className="relative p-2 bg-slate-950 overflow-x-auto" ref={containerRef}>
        <svg
          viewBox={`0 0 ${chartWidth} ${height}`}
          className="w-full h-auto min-w-[500px]"
          style={{ height: `${height}px` }}
        >
          {/* Horizontal grid lines */}
          {[0.2, 0.4, 0.6, 0.8].map((ratio, idx) => {
            const y = paddingY + chartHeight * ratio;
            const p = maxPrice - ratio * priceRange;
            return (
              <g key={idx}>
                <line x1="0" y1={y} x2={chartWidth} y2={y} stroke="#1e293b" strokeDasharray="3 3" />
                <text x={chartWidth - 5} y={y - 3} textAnchor="end" fill="#64748b" fontSize="9">
                  ₹{p.toFixed(0)}
                </text>
              </g>
            );
          })}

          {/* Render Active Candlesticks */}
          {currentCandles.map((c, idx) => {
            const x = getX(idx);
            const isGreen = c.close >= c.open;
            const openY = getY(c.open);
            const closeY = getY(c.close);
            const highY = getY(c.high);
            const lowY = getY(c.low);
            const bodyY = Math.min(openY, closeY);
            const bodyHeight = Math.max(2, Math.abs(closeY - openY));
            const candleWidth = Math.max(6, candleSpacing * 0.65);

            return (
              <g key={idx} className="transition-all duration-300">
                {/* Upper and Lower Wick */}
                <line
                  x1={x}
                  y1={highY}
                  x2={x}
                  y2={lowY}
                  stroke={isGreen ? '#10B981' : '#EF4444'}
                  strokeWidth="1.5"
                />
                {/* Real Body */}
                <rect
                  x={x - candleWidth / 2}
                  y={bodyY}
                  width={candleWidth}
                  height={bodyHeight}
                  fill={isGreen ? '#10B981' : '#EF4444'}
                  rx="1"
                />
                {/* Timestamp below */}
                {idx % 3 === 0 && (
                  <text x={x} y={height - 10} textAnchor="middle" fill="#64748b" fontSize="9">
                    {c.time}
                  </text>
                )}
              </g>
            );
          })}

          {/* Comparison Dashed Benchmark Lines (PRD Section 6) */}
          {swings.map((swing, sIdx) => {
            if (!revealedSwings[swing.candleIndex] || swing.candleIndex >= visibleCount) return null;
            if (swing.compareWithIndex === undefined) return null;

            const x1 = getX(swing.compareWithIndex);
            const y1 = getY(candles[swing.compareWithIndex].high);
            const x2 = getX(swing.candleIndex);
            const y2 = getY(candles[swing.candleIndex].high);
            const isHigher = swing.type === 'HH';

            return (
              <g key={`comp-${sIdx}`}>
                {/* Horizontal baseline from previous high */}
                <line
                  x1={x1}
                  y1={y1}
                  x2={x2}
                  y2={y1}
                  stroke="#94a3b8"
                  strokeWidth="1.5"
                  strokeDasharray="4 4"
                />
                {/* Vertical delta line connecting to new peak */}
                <line
                  x1={x2}
                  y1={y1}
                  x2={x2}
                  y2={y2}
                  stroke={isHigher ? '#10B981' : '#EF4444'}
                  strokeWidth="2"
                />
              </g>
            );
          })}

          {/* Swing Points Colored Badges (HH, HL, LH, LL) (PRD Section 3 & 4) */}
          {swings.map((swing, sIdx) => {
            const isRevealed = revealedSwings[swing.candleIndex] && swing.candleIndex < visibleCount;
            if (!isRevealed) return null;

            const x = getX(swing.candleIndex);
            const isHigh = swing.type === 'HH' || swing.type === 'LH' || swing.type === 'RESISTANCE';
            const y = isHigh
              ? getY(candles[swing.candleIndex].high) - 18
              : getY(candles[swing.candleIndex].low) + 24;

            const isBullish = swing.type === 'HH' || swing.type === 'HL' || swing.type === 'SUPPORT';
            const badgeBg = isBullish ? '#10B981' : '#EF4444';

            return (
              <g key={`badge-${sIdx}`} className="animate-bounce">
                {/* Connecting pointer */}
                <circle cx={x} cy={isHigh ? y + 10 : y - 10} r="3" fill={badgeBg} />
                {/* Rounded pill */}
                <rect
                  x={x - 22}
                  y={y - 10}
                  width="44"
                  height="16"
                  rx="4"
                  fill={badgeBg}
                  stroke="#ffffff"
                  strokeWidth="1"
                />
                <text
                  x={x}
                  y={y + 2}
                  textAnchor="middle"
                  fill="#ffffff"
                  fontWeight="bold"
                  fontSize="9"
                >
                  {swing.type}
                </text>
              </g>
            );
          })}
        </svg>

        {/* Legend Overlay at top right */}
        <div className="absolute top-4 right-4 bg-slate-900/90 border border-slate-800 rounded-xl p-2 text-[10px] space-y-1 backdrop-blur-sm">
          <div className="flex items-center space-x-1.5">
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-500" />
            <span className="text-emerald-400 font-bold">HH / HL:</span>
            <span className="text-slate-300">
              {language === 'HI' ? 'बुलिश सीढ़ियाँ (ऊपर)' : 'Bullish Stairs Up'}
            </span>
          </div>
          <div className="flex items-center space-x-1.5">
            <span className="w-2.5 h-2.5 rounded-full bg-rose-500" />
            <span className="text-rose-400 font-bold">LH / LL:</span>
            <span className="text-slate-300">
              {language === 'HI' ? 'बेयरिश ढलान (नीचे)' : 'Bearish Slides Down'}
            </span>
          </div>
        </div>
      </div>

      {/* 3. Interactive Prediction & Explanation Drawer (PRD Section 4 & 7) */}
      {activeDecision && (
        <div className="p-4 bg-slate-900 border-t border-slate-800 space-y-3 animate-fadeIn">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center space-x-2">
              <Sparkles className="w-4 h-4 text-amber-400 animate-spin" />
              <span className="font-bold text-white text-xs sm:text-sm">
                {language === 'HI'
                  ? `कैंडल #${activeDecision.candleIndex + 1} पर एक प्रमुख स्विंग पॉइंट बना है!`
                  : language === 'HINGLISH'
                  ? `Candle #${activeDecision.candleIndex + 1} par key swing point ban gaya hai!`
                  : `A key swing has formed at candle #${activeDecision.candleIndex + 1}!`}
              </span>
            </div>

            <div className="flex items-center space-x-2">
              <button
                onClick={() => setShowHint(!showHint)}
                className="px-2 py-1 rounded bg-slate-800 hover:bg-slate-750 text-slate-300 text-[11px] flex items-center space-x-1 border border-slate-700"
              >
                <HelpCircle className="w-3.5 h-3.5 text-amber-400" />
                <span>
                  {showHint
                    ? language === 'HI'
                      ? 'संकेत छुपाएं'
                      : language === 'HINGLISH'
                      ? 'Hint Chupao'
                      : 'Hide Hint'
                    : language === 'HI'
                    ? 'संकेत चाहिए?'
                    : language === 'HINGLISH'
                    ? 'Hint Chahiye?'
                    : 'Need a Hint?'}
                </span>
              </button>
            </div>
          </div>

          {/* Guiding Hint before answers */}
          {showHint && (
            <div className="p-2.5 bg-amber-500/10 border border-amber-500/30 rounded-xl text-amber-200 text-xs flex items-start space-x-2">
              <Info className="w-4 h-4 text-amber-400 flex-shrink-0 mt-0.5" />
              <span>{activeDecision.hint}</span>
            </div>
          )}

          {/* Decision Choice Buttons (PRD Section 4) */}
          {!selectedPrediction ? (
            <div className="space-y-2">
              <p className="text-slate-300 text-xs font-semibold">
                {language === 'HI'
                  ? 'यह बिंदु कौन सी मार्केट संरचना बनाता है?'
                  : language === 'HINGLISH'
                  ? 'Ye point kaun sa market structure create karta hai?'
                  : 'What market structure does this point create?'}
              </p>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                {[
                  {
                    id: 'HH',
                    label: language === 'HI' ? 'HH (हायर हाई)' : 'HH (Higher High)',
                    color: 'border-emerald-500/40 hover:bg-emerald-500/20 text-emerald-400'
                  },
                  {
                    id: 'HL',
                    label: language === 'HI' ? 'HL (हायर लो)' : 'HL (Higher Low)',
                    color: 'border-emerald-500/40 hover:bg-emerald-500/20 text-emerald-400'
                  },
                  {
                    id: 'LH',
                    label: language === 'HI' ? 'LH (लोअर हाई)' : 'LH (Lower High)',
                    color: 'border-rose-500/40 hover:bg-rose-500/20 text-rose-400'
                  },
                  {
                    id: 'LL',
                    label: language === 'HI' ? 'LL (लोअर लो)' : 'LL (Lower Low)',
                    color: 'border-rose-500/40 hover:bg-rose-500/20 text-rose-400'
                  }
                ].map(choice => (
                  <button
                    key={choice.id}
                    onClick={() => handlePredictionChoice(choice.id)}
                    className={`p-3 rounded-xl bg-slate-950 border ${choice.color} font-bold text-center transition`}
                  >
                    {choice.label}
                  </button>
                ))}
              </div>
            </div>
          ) : (
            /* Revealed Answer & Core Structural Principle (PRD V17.0) */
            <div className="p-3.5 bg-slate-950 border border-slate-800 rounded-xl space-y-2.5 animate-fadeIn">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-2">
                  {selectedPrediction === activeDecision.type ? (
                    <CheckCircle2 className="w-5 h-5 text-trade-green" />
                  ) : (
                    <Info className="w-5 h-5 text-rose-400" />
                  )}
                  <span className={`font-bold ${selectedPrediction === activeDecision.type ? 'text-trade-green' : 'text-rose-400'}`}>
                    {selectedPrediction === activeDecision.type
                      ? language === 'HI'
                        ? 'बिल्कुल सही! सही संरचना की पहचान की गई।'
                        : language === 'HINGLISH'
                        ? 'Spot On! Correct Structure Identify Kiya.'
                        : 'Spot On! Correct Structure Identified.'
                      : language === 'HI'
                      ? `निकट! यह वास्तव में एक ${activeDecision.type} है।`
                      : language === 'HINGLISH'
                      ? `Close! Ye actually ek ${activeDecision.type} hai.`
                      : `Close! This is a ${activeDecision.type}.`}
                  </span>
                </div>
                <span className="text-[11px] text-trade-accent font-bold">+25 Process XP</span>
              </div>

              <p className="text-xs text-slate-200 leading-relaxed">
                {activeDecision.explanation}
              </p>

              <button
                onClick={() => {
                  setActiveDecision(null);
                  setIsPlaying(true);
                }}
                className="px-4 py-2 rounded-xl bg-trade-accent hover:bg-trade-accent/90 text-white font-bold text-xs flex items-center space-x-1"
              >
                <span>
                  {language === 'HI'
                    ? 'खेलना जारी रखें'
                    : language === 'HINGLISH'
                    ? 'Play Continue Karo'
                    : 'Continue Playing'}
                </span>
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          )}
        </div>
      )}

      {/* 4. Bottom Footer with Progress Indicator */}
      <div className="p-2.5 bg-slate-900/60 border-t border-slate-800 flex items-center justify-between text-[11px] text-slate-400">
        <div>
          <span>
            {language === 'HI' ? 'कैंडल ' : 'Candle '}
            <strong>{visibleCount}</strong>
            {language === 'HI' ? ` / ${candles.length}` : ` of ${candles.length}`}
          </span>
          {visibleCount >= candles.length && (
            <span className="ml-2 text-trade-green font-bold">
              {language === 'HI'
                ? '✓ पूर्ण अवधारणा अनुक्रम समाप्त'
                : '✓ Full Concept Sequence Complete'}
            </span>
          )}
        </div>

        {mode === 'PRACTICE' && (
          <div className="flex items-center space-x-2 font-bold text-white">
            <Award className="w-3.5 h-3.5 text-amber-400" />
            <span>
              {language === 'HI'
                ? `अभ्यास स्कोर: ${score} XP`
                : `Practice Score: ${score} XP`}
            </span>
          </div>
        )}
      </div>

    </div>
  );
};

import React, { useState } from 'react';
import { 
  TrendingUp, 
  TrendingDown, 
  PauseCircle, 
  XCircle, 
  CheckCircle2, 
  AlertCircle, 
  Eye, 
  ShieldAlert, 
  Sparkles, 
  RotateCcw, 
  ArrowRight, 
  Check, 
  Lightbulb,
  Award
} from 'lucide-react';
import { 
  IdentificationExercise, 
  DecisionScenario, 
  JustificationExercise, 
  HiddenFutureExercise, 
  RemediationConfig,
  TradingDecision,
  InteractiveCandle
} from '../../types/curriculum';
import { store } from '../../store/tradeStore';

interface InteractiveLearningEngineProps {
  lessonId: string;
  lessonTitle: string;
  identification?: IdentificationExercise;
  decisionScenario?: DecisionScenario;
  justification?: JustificationExercise;
  hiddenFuture?: HiddenFutureExercise;
  remediation?: RemediationConfig;
  onExerciseComplete?: (scorePercent: number, isProficient: boolean) => void;
}

export const InteractiveLearningEngine: React.FC<InteractiveLearningEngineProps> = ({
  lessonId,
  lessonTitle,
  identification,
  decisionScenario,
  justification,
  hiddenFuture,
  remediation,
  onExerciseComplete
}) => {
  // Navigation tabs within Interactive Engine if multiple exercises exist
  const availableTabs: Array<'IDENTIFY' | 'DECIDE' | 'HIDDEN_FUTURE'> = [];
  if (identification) availableTabs.push('IDENTIFY');
  if (decisionScenario) availableTabs.push('DECIDE');
  if (hiddenFuture) availableTabs.push('HIDDEN_FUTURE');

  const [activeTab, setActiveTab] = useState<'IDENTIFY' | 'DECIDE' | 'HIDDEN_FUTURE'>(
    availableTabs[0] || 'DECIDE'
  );

  // Identification State
  const [selectedIdentifyOption, setSelectedIdentifyOption] = useState<string | null>(null);
  const [identifySubmitted, setIdentifySubmitted] = useState<boolean>(false);

  // Decision State
  const [selectedDecision, setSelectedDecision] = useState<TradingDecision | null>(null);
  const [selectedJustification, setSelectedJustification] = useState<string | null>(null);
  const [decisionSubmitted, setDecisionSubmitted] = useState<boolean>(false);

  // Hidden Future State
  const [futureDecision, setFutureDecision] = useState<TradingDecision | null>(null);
  const [futureRevealed, setFutureRevealed] = useState<boolean>(false);

  // Remediation State
  const [showRemediation, setShowRemediation] = useState<boolean>(false);

  // Helper to render candlestick SVG
  const renderCandlestickChart = (
    candles: InteractiveCandle[], 
    overlayLines?: Array<{ price: number; label: string; color: string }>,
    highlightIndices?: number[],
    showFutureCutoff?: number
  ) => {
    if (!candles || candles.length === 0) return null;

    const displayCandles = showFutureCutoff !== undefined 
      ? candles.slice(0, showFutureCutoff) 
      : candles;

    const minPrice = Math.min(...candles.map(c => c.low)) * 0.998;
    const maxPrice = Math.max(...candles.map(c => c.high)) * 1.002;
    const priceRange = maxPrice - minPrice || 1;

    const chartHeight = 220;
    const candleWidth = Math.max(8, Math.min(22, Math.floor(450 / (candles.length || 1))));
    const gap = Math.max(4, Math.floor(candleWidth * 0.4));
    const totalWidth = candles.length * (candleWidth + gap) + 60;

    const getY = (price: number) => {
      return chartHeight - ((price - minPrice) / priceRange) * (chartHeight - 30) - 15;
    };

    return (
      <div className="w-full overflow-x-auto bg-slate-950/90 rounded-2xl border border-slate-800 p-4 select-none">
        <svg 
          viewBox={`0 0 ${Math.max(520, totalWidth)} ${chartHeight}`} 
          className="w-full h-56 min-w-[500px]"
        >
          {/* Background Grid Lines */}
          {[0.2, 0.4, 0.6, 0.8].map((pct, idx) => {
            const y = chartHeight * pct;
            const price = maxPrice - (pct * priceRange);
            return (
              <g key={idx}>
                <line x1="0" y1={y} x2="100%" y2={y} stroke="#1e293b" strokeDasharray="3 3" strokeWidth="1" />
                <text x="10" y={y - 4} fill="#64748b" fontSize="10" fontFamily="monospace">
                  ₹{price.toFixed(1)}
                </text>
              </g>
            );
          })}

          {/* Overlays (Support/Resistance/Stop) */}
          {overlayLines?.map((line, idx) => {
            const y = getY(line.price);
            return (
              <g key={idx}>
                <line 
                  x1="0" 
                  y1={y} 
                  x2="100%" 
                  y2={y} 
                  stroke={line.color} 
                  strokeWidth="1.5" 
                  strokeDasharray={line.label.includes('Stop') ? '4 4' : undefined} 
                />
                <text 
                  x="100%" 
                  dx="-10" 
                  y={y - 4} 
                  textAnchor="end" 
                  fill={line.color} 
                  fontSize="10" 
                  fontWeight="bold" 
                  fontFamily="monospace"
                >
                  {line.label} (₹{line.price.toFixed(1)})
                </text>
              </g>
            );
          })}

          {/* Candles */}
          {displayCandles.map((c, i) => {
            const x = 50 + i * (candleWidth + gap);
            const isBullish = c.close >= c.open;
            const openY = getY(c.open);
            const closeY = getY(c.close);
            const highY = getY(c.high);
            const lowY = getY(c.low);
            const bodyTop = Math.min(openY, closeY);
            const bodyHeight = Math.max(2, Math.abs(closeY - openY));
            const color = isBullish ? '#10b981' : '#f43f5e';
            const isHighlighted = highlightIndices?.includes(i);

            return (
              <g key={i} className="transition-all duration-300">
                {/* Wick */}
                <line 
                  x1={x + candleWidth / 2} 
                  y1={highY} 
                  x2={x + candleWidth / 2} 
                  y2={lowY} 
                  stroke={color} 
                  strokeWidth="1.5" 
                />
                {/* Body */}
                <rect 
                  x={x} 
                  y={bodyTop} 
                  width={candleWidth} 
                  height={bodyHeight} 
                  fill={isBullish ? '#10b981' : '#f43f5e'} 
                  rx="1"
                  stroke={isHighlighted ? '#fbbf24' : 'none'}
                  strokeWidth={isHighlighted ? 2 : 0}
                />
                {/* Annotations */}
                {c.annotation && (
                  <g>
                    <line 
                      x1={x + candleWidth / 2} 
                      y1={isBullish ? lowY + 12 : highY - 12} 
                      x2={x + candleWidth / 2} 
                      y2={isBullish ? lowY + 4 : highY - 4} 
                      stroke="#38bdf8" 
                      strokeWidth="1" 
                    />
                    <text 
                      x={x + candleWidth / 2} 
                      y={isBullish ? lowY + 22 : highY - 16} 
                      textAnchor="middle" 
                      fill="#38bdf8" 
                      fontSize="9" 
                      fontWeight="bold" 
                      fontFamily="monospace"
                    >
                      {c.annotation}
                    </text>
                  </g>
                )}
              </g>
            );
          })}

          {/* Hidden future barrier */}
          {showFutureCutoff !== undefined && showFutureCutoff < candles.length && (
            <g>
              <line 
                x1={50 + showFutureCutoff * (candleWidth + gap) - gap / 2} 
                y1="0" 
                x2={50 + showFutureCutoff * (candleWidth + gap) - gap / 2} 
                y2={chartHeight} 
                stroke="#a855f7" 
                strokeWidth="2" 
                strokeDasharray="4 4" 
              />
              <text 
                x={50 + showFutureCutoff * (candleWidth + gap) + 8} 
                y="20" 
                fill="#c084fc" 
                fontSize="11" 
                fontWeight="bold" 
                fontFamily="monospace"
              >
                FUTURE (HIDDEN) 🔒
              </text>
            </g>
          )}
        </svg>
      </div>
    );
  };

  // -------------------------------------------------------------
  // TAB 1: IDENTIFICATION EXERCISE
  // -------------------------------------------------------------
  const renderIdentificationTab = () => {
    if (!identification) return null;

    const isCorrect = selectedIdentifyOption === identification.correctOptionId;

    const handleIdentifySubmit = () => {
      if (!selectedIdentifyOption) return;
      setIdentifySubmitted(true);
      if (!isCorrect) {
        setShowRemediation(true);
        // Record weakness in tradeStore if applicable
        store.recordLearningWeakness(
          'NO_SETUP',
          'Market Structure Misidentification',
          'Entering without correct swing or trend structural confirmation',
          `Complete ${lessonTitle} identification exercises`
        );
      } else if (onExerciseComplete) {
        onExerciseComplete(100, true);
      }
    };

    return (
      <div className="space-y-6 animate-fadeIn">
        <div className="p-5 rounded-2xl bg-slate-900 border border-slate-800 space-y-2">
          <div className="flex items-center space-x-2 text-xs font-mono font-bold text-sky-400 uppercase tracking-wider">
            <Eye className="w-4 h-4" />
            <span>Skill Identification Challenge</span>
          </div>
          <p className="text-sm font-semibold text-white">
            {identification.prompt}
          </p>
        </div>

        {/* Chart View */}
        {identification.candles && renderCandlestickChart(
          identification.candles, 
          identification.overlayLines,
          identification.highlightedCandleIndices
        )}

        {/* Options */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 font-mono text-xs">
          {identification.options.map(opt => {
            const isSelected = selectedIdentifyOption === opt.id;
            let btnStyle = 'bg-slate-900 border-slate-800 text-slate-300 hover:border-slate-700 hover:bg-slate-850';

            if (isSelected) {
              btnStyle = 'bg-sky-500/20 border-sky-500 text-white font-bold shadow-md';
            }
            if (identifySubmitted) {
              if (opt.id === identification.correctOptionId) {
                btnStyle = 'bg-emerald-500/20 border-emerald-500 text-emerald-300 font-bold';
              } else if (isSelected && !isCorrect) {
                btnStyle = 'bg-rose-500/20 border-rose-500 text-rose-300';
              }
            }

            return (
              <button
                key={opt.id}
                disabled={identifySubmitted}
                onClick={() => setSelectedIdentifyOption(opt.id)}
                className={`p-4 rounded-xl border text-left transition flex items-start space-x-3 ${btnStyle}`}
              >
                <div className={`w-5 h-5 rounded-full flex items-center justify-center flex-shrink-0 text-[10px] font-bold mt-0.5 border ${
                  isSelected ? 'bg-sky-500 border-sky-400 text-slate-950' : 'border-slate-700 text-slate-400'
                }`}>
                  {opt.id.slice(-1).toUpperCase()}
                </div>
                <div className="space-y-1">
                  <div className="font-semibold">{opt.label}</div>
                  {opt.sublabel && <div className="text-[11px] text-slate-400 font-normal">{opt.sublabel}</div>}
                </div>
              </button>
            );
          })}
        </div>

        {/* Submit & Result */}
        {!identifySubmitted ? (
          <div className="flex justify-end">
            <button
              disabled={!selectedIdentifyOption}
              onClick={handleIdentifySubmit}
              className={`px-6 py-3 rounded-xl font-mono text-xs font-bold transition flex items-center space-x-2 ${
                selectedIdentifyOption
                  ? 'bg-sky-500 hover:bg-sky-400 text-slate-950 shadow-lg'
                  : 'bg-slate-800 text-slate-500 cursor-not-allowed'
              }`}
            >
              <span>Validate Identification</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        ) : (
          <div className={`p-5 rounded-2xl border space-y-3 font-mono text-xs animate-fadeIn ${
            isCorrect ? 'bg-emerald-500/10 border-emerald-500/30 text-emerald-200' : 'bg-rose-500/10 border-rose-500/30 text-rose-200'
          }`}>
            <div className="flex items-center space-x-2 font-bold text-sm">
              {isCorrect ? <CheckCircle2 className="w-5 h-5 text-emerald-400" /> : <AlertCircle className="w-5 h-5 text-rose-400" />}
              <span>{isCorrect ? 'Correct Structural Identification!' : 'Incorrect Identification'}</span>
            </div>
            <p className="text-slate-300 leading-relaxed font-sans text-sm">
              {identification.explanation}
            </p>
          </div>
        )}
      </div>
    );
  };

  // -------------------------------------------------------------
  // TAB 2: DECISION SCENARIO & JUSTIFICATION
  // -------------------------------------------------------------
  const renderDecisionTab = () => {
    if (!decisionScenario) return null;

    const isDecisionCorrect = selectedDecision === decisionScenario.idealAction;
    const isJustificationCorrect = !justification || selectedJustification === justification.correctRationaleId;
    const isOverallPass = isDecisionCorrect && isJustificationCorrect;

    const handleDecisionSubmit = () => {
      if (!selectedDecision) return;
      if (justification && !selectedJustification) return;

      setDecisionSubmitted(true);

      if (!isDecisionCorrect) {
        setShowRemediation(true);
        // Record targeted weakness
        if (selectedDecision === 'BUY' && decisionScenario.idealAction === 'WAIT') {
          store.recordLearningWeakness(
            'CHASING_BREAKOUTS',
            'Chasing Breakouts / Impulsive Entry',
            'Buying at resistance before confirmation or retest',
            `Review Pillar 1 & 2 market structure modules`
          );
        } else if (selectedDecision === 'BUY' && decisionScenario.idealAction === 'NO_TRADE') {
          store.recordLearningWeakness(
            'NO_SETUP',
            'Trading Without Valid Setup',
            'Taking low-expectancy trades in random consolidation',
            `Complete ${lessonTitle} setup discipline drills`
          );
        } else {
          store.recordLearningWeakness(
            'STRATEGY_VIOLATION',
            'Rule Execution Inconsistency',
            'Violating system entry/wait rules in live decision scenarios',
            `Complete Today's Drill on rule adherence`
          );
        }
      } else if (onExerciseComplete) {
        onExerciseComplete(100, true);
      }
    };

    return (
      <div className="space-y-6 animate-fadeIn">
        {/* Scenario Context Card */}
        <div className="p-5 rounded-2xl bg-gradient-to-r from-slate-900 to-slate-850 border border-slate-800 space-y-3">
          <div className="flex items-center justify-between text-xs font-mono">
            <span className="px-2.5 py-1 rounded-md bg-purple-500/10 text-purple-400 font-bold border border-purple-500/20">
              Live Decision Scenario
            </span>
            <span className="text-slate-400 font-semibold">{decisionScenario.timeframe || '15m'} • NIFTY 50</span>
          </div>

          <h3 className="text-base font-bold text-white">
            {decisionScenario.headline}
          </h3>

          <p className="text-xs sm:text-sm text-slate-300 leading-relaxed font-medium">
            {decisionScenario.context}
          </p>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 pt-2 font-mono text-[11px]">
            <div className="p-2.5 rounded-lg bg-slate-950 border border-slate-800">
              <span className="text-slate-500 block">Market Trend:</span>
              <span className="text-slate-200 font-bold">{decisionScenario.marketState}</span>
            </div>
            <div className="p-2.5 rounded-lg bg-slate-950 border border-slate-800">
              <span className="text-slate-500 block">Key Level:</span>
              <span className="text-sky-400 font-bold">₹{decisionScenario.keyLevel?.toFixed(1) || 'Support'}</span>
            </div>
            <div className="p-2.5 rounded-lg bg-slate-950 border border-slate-800">
              <span className="text-slate-500 block">Invalidation Stop:</span>
              <span className="text-rose-400 font-bold">₹{decisionScenario.invalidationStop?.toFixed(1) || 'Structure Low'}</span>
            </div>
            <div className="p-2.5 rounded-lg bg-slate-950 border border-slate-800">
              <span className="text-slate-500 block">Risk:Reward:</span>
              <span className="text-emerald-400 font-bold">{decisionScenario.riskRewardRatio || '1:2.5'}</span>
            </div>
          </div>
        </div>

        {/* Candlestick Chart */}
        {decisionScenario.candles && renderCandlestickChart(
          decisionScenario.candles,
          [
            ...(decisionScenario.keyLevel ? [{ price: decisionScenario.keyLevel, label: 'Key Level', color: '#38bdf8' }] : []),
            ...(decisionScenario.invalidationStop ? [{ price: decisionScenario.invalidationStop, label: 'Invalidation Stop', color: '#f43f5e' }] : [])
          ]
        )}

        {/* Action Decision Buttons */}
        <div className="space-y-3">
          <label className="text-xs font-mono font-bold text-slate-400 uppercase tracking-wider block">
            Step 1: Commit Your Decision:
          </label>
          <div className="grid grid-cols-2 sm:grid-cols-5 gap-2.5 font-mono text-xs">
            {(decisionScenario.availableActions || ['BUY', 'SELL', 'WAIT', 'NO_TRADE']).map(action => {
              const isSelected = selectedDecision === action;
              let btnColor = 'bg-slate-900 border-slate-800 text-slate-300 hover:border-slate-700';

              if (isSelected) {
                if (action === 'BUY') btnColor = 'bg-emerald-500 text-slate-950 font-bold border-emerald-400 shadow-lg';
                else if (action === 'SELL') btnColor = 'bg-rose-500 text-white font-bold border-rose-400 shadow-lg';
                else btnColor = 'bg-sky-500 text-slate-950 font-bold border-sky-400 shadow-lg';
              }

              if (decisionSubmitted) {
                if (action === decisionScenario.idealAction) {
                  btnColor = 'bg-emerald-500/20 border-emerald-500 text-emerald-300 font-bold ring-2 ring-emerald-500';
                } else if (isSelected && !isDecisionCorrect) {
                  btnColor = 'bg-rose-500/20 border-rose-500 text-rose-300 line-through';
                }
              }

              return (
                <button
                  key={action}
                  disabled={decisionSubmitted}
                  onClick={() => setSelectedDecision(action)}
                  className={`py-3 px-3 rounded-xl border flex flex-col items-center justify-center space-y-1 transition ${btnColor}`}
                >
                  {action === 'BUY' && <TrendingUp className="w-4 h-4" />}
                  {action === 'SELL' && <TrendingDown className="w-4 h-4" />}
                  {action === 'WAIT' && <PauseCircle className="w-4 h-4" />}
                  {action === 'NO_TRADE' && <XCircle className="w-4 h-4" />}
                  <span className="font-bold tracking-wider">{action}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Step 2: Justification / Explanation */}
        {justification && (
          <div className="space-y-3 animate-fadeIn">
            <label className="text-xs font-mono font-bold text-slate-400 uppercase tracking-wider block">
              Step 2: Professional Rationale (Why this action?):
            </label>
            <div className="grid grid-cols-1 gap-2.5 font-mono text-xs">
              {(justification.rationales || justification.options?.map(o => ({ id: o.id, text: o.label })) || []).map(r => {
                const isSelected = selectedJustification === r.id;
                let cardStyle = 'bg-slate-900 border-slate-800 text-slate-300 hover:border-slate-700';

                if (isSelected) {
                  cardStyle = 'bg-purple-500/20 border-purple-500 text-white font-bold shadow-md';
                }
                if (decisionSubmitted) {
                  if (r.id === justification.correctRationaleId) {
                    cardStyle = 'bg-emerald-500/20 border-emerald-500 text-emerald-300 font-bold';
                  } else if (isSelected && !isJustificationCorrect) {
                    cardStyle = 'bg-rose-500/20 border-rose-500 text-rose-300';
                  }
                }

                return (
                  <button
                    key={r.id}
                    disabled={decisionSubmitted}
                    onClick={() => setSelectedJustification(r.id)}
                    className={`p-3.5 rounded-xl border text-left transition flex items-start space-x-3 ${cardStyle}`}
                  >
                    <div className={`w-4 h-4 rounded-full flex items-center justify-center flex-shrink-0 text-[10px] mt-0.5 border ${
                      isSelected ? 'bg-purple-500 text-white border-purple-400' : 'border-slate-700 text-slate-500'
                    }`}>
                      {isSelected ? <Check className="w-3 h-3" /> : null}
                    </div>
                    <span className="leading-relaxed">{r.text}</span>
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {/* Submission & Rationale Feedback */}
        {!decisionSubmitted ? (
          <div className="flex justify-end pt-2">
            <button
              disabled={!selectedDecision || (Boolean(justification) && !selectedJustification)}
              onClick={handleDecisionSubmit}
              className={`px-6 py-3 rounded-xl font-mono text-xs font-bold transition flex items-center space-x-2 ${
                selectedDecision && (!justification || selectedJustification)
                  ? 'bg-trade-accent hover:bg-emerald-400 text-slate-950 shadow-lg'
                  : 'bg-slate-800 text-slate-500 cursor-not-allowed'
              }`}
            >
              <span>Submit Trading Decision</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        ) : (
          <div className={`p-6 rounded-2xl border space-y-4 font-mono text-xs animate-fadeIn ${
            isOverallPass 
              ? 'bg-emerald-500/10 border-emerald-500/30 text-emerald-200' 
              : 'bg-rose-500/10 border-rose-500/30 text-rose-200'
          }`}>
            <div className="flex items-center space-x-2 text-sm font-bold">
              {isOverallPass ? (
                <CheckCircle2 className="w-5 h-5 text-emerald-400" />
              ) : (
                <AlertCircle className="w-5 h-5 text-rose-400" />
              )}
              <span>
                {isOverallPass 
                  ? 'Excellent Decision & Process Discipline!' 
                  : `Decision Mismatch: Optimal Action is ${decisionScenario.idealAction}`}
              </span>
            </div>

            <div className="space-y-2 text-slate-300 font-sans text-xs sm:text-sm leading-relaxed">
              <p><strong>Pedagogical Rationale:</strong> {decisionScenario.explanation}</p>
              {justification && (
                <p className="text-purple-300 font-mono text-xs">
                  <strong>Process Rule:</strong> {justification.feedbackExplanation}
                </p>
              )}
            </div>

            {/* If wrong, offer remediation trigger */}
            {!isOverallPass && (
              <div className="pt-2 flex items-center justify-between border-t border-rose-500/20">
                <span className="text-rose-300 text-[11px]">
                  Detected trading bias: {decisionScenario.weaknessTrigger || 'Impulsive Execution'}
                </span>
                <button
                  onClick={() => setShowRemediation(true)}
                  className="px-3 py-1.5 rounded-lg bg-rose-500/20 hover:bg-rose-500/30 text-rose-200 text-xs font-bold transition flex items-center space-x-1.5"
                >
                  <Lightbulb className="w-3.5 h-3.5" />
                  <span>Review Remediation</span>
                </button>
              </div>
            )}
          </div>
        )}
      </div>
    );
  };

  // -------------------------------------------------------------
  // TAB 3: HIDDEN-FUTURE CHART EXERCISE (PROCESS VS OUTCOME)
  // -------------------------------------------------------------
  const renderHiddenFutureTab = () => {
    if (!hiddenFuture) return null;

    const visibleCount = hiddenFuture.visibleCandles.length;
    const futureList = hiddenFuture.futureCandles || hiddenFuture.hiddenFutureCandles || [];
    const allCandles = [...hiddenFuture.visibleCandles, ...futureList];

    const isProcessCorrect = futureDecision === hiddenFuture.idealAction;
    const isWin = hiddenFuture.outcomeResult === 'WIN';

    const handleReveal = () => {
      if (!futureDecision) return;
      setFutureRevealed(true);

      // Evaluate process vs outcome
      if (isProcessCorrect) {
        if (onExerciseComplete) onExerciseComplete(100, true);
      } else {
        setShowRemediation(true);
        store.recordLearningWeakness(
          'EARLY_ENTRY',
          'Outcome Bias / Impatience',
          'Judging setup viability by immediate outcome rather than rule compliance',
          'Practice Process-vs-Outcome simulation drills'
        );
      }
    };

    return (
      <div className="space-y-6 animate-fadeIn font-mono text-xs">
        <div className="p-5 rounded-2xl bg-slate-900 border border-slate-800 space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-amber-400 uppercase tracking-wider flex items-center space-x-1.5">
              <Eye className="w-4 h-4" />
              <span>Hidden-Future Execution Simulator</span>
            </span>
            <span className="text-[11px] text-slate-400">
              {futureRevealed ? 'Future Revealed' : 'Future Masked'}
            </span>
          </div>
          <p className="text-sm text-slate-200 font-sans font-medium">
            {hiddenFuture.prompt}
          </p>
        </div>

        {/* Chart */}
        {renderCandlestickChart(
          allCandles,
          hiddenFuture.overlayLines,
          undefined,
          futureRevealed ? undefined : visibleCount
        )}

        {/* Action Decision */}
        {!futureRevealed ? (
          <div className="space-y-4 p-5 rounded-2xl bg-slate-900/80 border border-slate-800">
            <label className="text-slate-300 font-bold block">
              1. Commit Your Execution Before Unveiling the Next Bars:
            </label>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
              {(['BUY', 'SELL', 'WAIT', 'NO_TRADE'] as TradingDecision[]).map(action => (
                <button
                  key={action}
                  onClick={() => setFutureDecision(action)}
                  className={`py-3 rounded-xl border text-center font-bold transition ${
                    futureDecision === action
                      ? 'bg-amber-500 text-slate-950 border-amber-400 shadow-lg'
                      : 'bg-slate-950 border-slate-800 text-slate-300 hover:border-slate-700'
                  }`}
                >
                  {action}
                </button>
              ))}
            </div>

            <div className="flex justify-end pt-2">
              <button
                disabled={!futureDecision}
                onClick={handleReveal}
                className={`px-6 py-3 rounded-xl font-bold transition flex items-center space-x-2 ${
                  futureDecision
                    ? 'bg-amber-500 hover:bg-amber-400 text-slate-950 shadow-lg'
                    : 'bg-slate-800 text-slate-500 cursor-not-allowed'
                }`}
              >
                <Sparkles className="w-4 h-4" />
                <span>Reveal Hidden Future</span>
              </button>
            </div>
          </div>
        ) : (
          /* Process vs Outcome Evaluation Card */
          <div className="p-6 rounded-2xl bg-slate-900 border border-slate-800 space-y-5 animate-fadeIn">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {/* Process Score */}
              <div className={`p-4 rounded-xl border ${
                isProcessCorrect 
                  ? 'bg-emerald-500/10 border-emerald-500/30 text-emerald-300' 
                  : 'bg-rose-500/10 border-rose-500/30 text-rose-300'
              }`}>
                <div className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
                  Process Quality (Discipline)
                </div>
                <div className="text-xl font-extrabold mt-1">
                  {isProcessCorrect ? 'GRADE A: 100%' : 'GRADE F: 0%'}
                </div>
                <div className="text-[11px] mt-1 text-slate-300">
                  Your action: <strong>{futureDecision}</strong> • Rule-backed action: <strong>{hiddenFuture.idealAction}</strong>
                </div>
              </div>

              {/* Outcome Result */}
              <div className="p-4 rounded-xl border bg-slate-950 border-slate-800 text-slate-300">
                <div className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
                  Market Outcome (Probabilistic)
                </div>
                <div className={`text-xl font-extrabold mt-1 ${isWin ? 'text-emerald-400' : 'text-rose-400'}`}>
                  {isWin ? 'TARGET REACHED (+PROFIT)' : 'STOP LOSS HIT (-RISK)'}
                </div>
                <div className="text-[11px] mt-1 text-slate-400">
                  Real market distributions are stochastic over N=1.
                </div>
              </div>
            </div>

            {/* Crucial Pedagogical Takeaway */}
            <div className="p-4 rounded-xl bg-purple-500/10 border border-purple-500/30 text-purple-200 space-y-2">
              <div className="flex items-center space-x-2 font-bold text-xs text-purple-400 uppercase">
                <Award className="w-4 h-4" />
                <span>Alexander Elder & Van Tharp Core Principle</span>
              </div>
              <p className="text-xs sm:text-sm font-sans leading-relaxed text-slate-200">
                {isProcessCorrect && isWin && (
                  "Ideal Alignment: You followed the validated setup and were rewarded. Remember that the outcome does not validate your skill—the strict adherence to your entry/stop rules does."
                )}
                {isProcessCorrect && !isWin && (
                  "The Professional's Trial: You executed the textbook setup with disciplined risk, yet the market hit your stop. In institutional trading, this is a 100% SUCCESSFUL TRADE. A single loss is merely the cost of doing business in a positive-expectancy system."
                )}
                {!isProcessCorrect && isWin && (
                  "The Dangerous Trap (Lucky Gambler): You violated your setup rules, yet the market bailed you out with a win! This is the most lethal trap in trading—it reinforces bad habits that lead to account wipeouts when variance normalizes."
                )}
                {!isProcessCorrect && !isWin && (
                  "Deserved Loss: You violated your rules and suffered the natural consequence. Use this feedback to reinforce patience and wait for full structural confirmation."
                )}
              </p>
            </div>

            <div className="text-xs text-slate-400 font-sans leading-relaxed">
              <strong>Scenario Post-Mortem:</strong> {hiddenFuture.postMortem}
            </div>

            <div className="flex justify-end">
              <button
                onClick={() => {
                  setFutureRevealed(false);
                  setFutureDecision(null);
                }}
                className="px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-bold transition flex items-center space-x-1.5"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>Re-simulate Scenario</span>
              </button>
            </div>
          </div>
        )}
      </div>
    );
  };

  // -------------------------------------------------------------
  // REMEDIATION MODAL / PANEL
  // -------------------------------------------------------------
  const renderRemediationPanel = () => {
    if (!showRemediation || !remediation) return null;

    return (
      <div className="p-6 rounded-2xl bg-gradient-to-br from-slate-900 to-slate-950 border border-amber-500/40 space-y-4 font-mono text-xs shadow-2xl animate-fadeIn">
        <div className="flex items-center justify-between border-b border-amber-500/20 pb-3">
          <div className="flex items-center space-x-2 text-amber-400 font-bold text-sm">
            <Lightbulb className="w-5 h-5 text-amber-400" />
            <span>Targeted Remediation & Concept Clarification</span>
          </div>
          <button 
            onClick={() => setShowRemediation(false)}
            className="text-slate-400 hover:text-white"
          >
            ✕
          </button>
        </div>

        <div className="space-y-3 font-sans text-slate-200 text-sm">
          <div>
            <strong className="text-amber-300 font-mono text-xs block uppercase">Core Misconception:</strong>
            <p className="mt-1 leading-relaxed">{remediation.misconceptionExplanation}</p>
          </div>

          <div className="p-4 rounded-xl bg-slate-950 border border-slate-800 space-y-2">
            <strong className="text-sky-400 font-mono text-xs block uppercase">Simplified Analogy:</strong>
            <p className="text-xs text-slate-300 leading-relaxed font-mono">{remediation.simplifiedExample}</p>
          </div>

          <div>
            <strong className="text-emerald-300 font-mono text-xs block uppercase">Correct Institutional Rule:</strong>
            <p className="mt-1 leading-relaxed text-emerald-200">{remediation.actionableCorrection}</p>
          </div>
        </div>

        <div className="flex justify-end pt-2">
          <button
            onClick={() => {
              setShowRemediation(false);
              setIdentifySubmitted(false);
              setSelectedIdentifyOption(null);
              setDecisionSubmitted(false);
              setSelectedDecision(null);
              setSelectedJustification(null);
            }}
            className="px-5 py-2.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-xs transition flex items-center space-x-2 shadow-md"
          >
            <RotateCcw className="w-4 h-4" />
            <span>Try Scenario Again with Correct Rule</span>
          </button>
        </div>
      </div>
    );
  };

  return (
    <div className="space-y-6">
      {/* Activity Navigation Tabs if multiple exist */}
      {availableTabs.length > 1 && (
        <div className="flex items-center space-x-2 p-1.5 bg-slate-950 border border-slate-800 rounded-2xl font-mono text-xs">
          {availableTabs.map(tab => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`flex-1 py-2 px-3 rounded-xl font-bold transition flex items-center justify-center space-x-1.5 ${
                activeTab === tab
                  ? 'bg-trade-accent text-slate-950 shadow-md'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              {tab === 'IDENTIFY' && <Eye className="w-3.5 h-3.5" />}
              {tab === 'DECIDE' && <ShieldAlert className="w-3.5 h-3.5" />}
              {tab === 'HIDDEN_FUTURE' && <Sparkles className="w-3.5 h-3.5" />}
              <span>
                {tab === 'IDENTIFY' && '1. Identify Structure'}
                {tab === 'DECIDE' && '2. Decision & Justify'}
                {tab === 'HIDDEN_FUTURE' && '3. Hidden Future Run'}
              </span>
            </button>
          ))}
        </div>
      )}

      {/* Active Tab View */}
      {activeTab === 'IDENTIFY' && renderIdentificationTab()}
      {activeTab === 'DECIDE' && renderDecisionTab()}
      {activeTab === 'HIDDEN_FUTURE' && renderHiddenFutureTab()}

      {/* Remediation Panel */}
      {renderRemediationPanel()}
    </div>
  );
};

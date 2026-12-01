import React, { useState } from 'react';
import { 
  CheckCircle2, 
  HelpCircle, 
  ArrowRight, 
  ArrowLeft, 
  Target, 
  ShieldAlert, 
  Sparkles,
  BarChart2
} from 'lucide-react';
import { DIAGNOSTIC_QUESTIONS } from '../../data/diagnosticQuestions';
import { DiagnosticAnswer, DiagnosticResult, SkillLevel } from '../../types';
import { useTradeStore } from '../../store/tradeStore';
import { CandlestickChart } from '../charts/CandlestickChart';
import { generateCandlestickSeries } from '../../data/marketData';

interface DiagnosticViewProps {
  onComplete: () => void;
}

export const DiagnosticView: React.FC<DiagnosticViewProps> = ({ onComplete }) => {
  const store = useTradeStore();
  const [currentIndex, setCurrentIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<number, DiagnosticAnswer>>({});

  // Practical question state
  const [selectedAction, setSelectedAction] = useState<'BUY' | 'SELL' | 'WAIT'>('BUY');
  const [entryPrice, setEntryPrice] = useState<number>(24320);
  const [stopPrice, setStopPrice] = useState<number>(24290);
  const [targetPrice, setTargetPrice] = useState<number>(24410);

  const currentQ = DIAGNOSTIC_QUESTIONS[currentIndex];
  const totalQuestions = DIAGNOSTIC_QUESTIONS.length;
  const progressPercent = Math.round(((currentIndex + 1) / totalQuestions) * 100);

  // Sample chart for practical questions
  const practicalCandles = generateCandlestickSeries(
    currentQ.idealEntry || 24320,
    30,
    0.002
  );

  const handleSelectOption = (index: number) => {
    const isCorrect = index === currentQ.correctIndex;
    setAnswers({
      ...answers,
      [currentQ.id]: {
        questionId: currentQ.id,
        selectedIndex: index,
        action: selectedAction,
        entry: entryPrice,
        stop: stopPrice,
        target: targetPrice,
        isCorrect
      }
    });
  };

  const handleNext = () => {
    if (currentIndex < totalQuestions - 1) {
      setCurrentIndex(currentIndex + 1);
    } else {
      calculateAndSaveResults();
    }
  };

  const handlePrev = () => {
    if (currentIndex > 0) {
      setCurrentIndex(currentIndex - 1);
    }
  };

  const calculateAndSaveResults = () => {
    // Tally category scores
    let basicsCorrect = 0;
    let basicsTotal = 0;
    let chartCorrect = 0;
    let chartTotal = 0;
    let structureCorrect = 0;
    let structureTotal = 0;
    let riskCorrect = 0;
    let riskTotal = 0;
    let planCorrect = 0;
    let planTotal = 0;

    DIAGNOSTIC_QUESTIONS.forEach(q => {
      const ans = answers[q.id];
      const isRight = ans ? ans.isCorrect : false;

      if (q.categoryLabel === 'Market Basics') {
        basicsTotal++;
        if (isRight) basicsCorrect++;
      } else if (q.categoryLabel === 'Chart Reading') {
        chartTotal++;
        if (isRight) chartCorrect++;
      } else if (q.categoryLabel === 'Market Structure') {
        structureTotal++;
        if (isRight) structureCorrect++;
      } else if (q.categoryLabel === 'Risk Management') {
        riskTotal++;
        if (isRight) riskCorrect++;
      } else if (q.categoryLabel === 'Trade Planning') {
        planTotal++;
        if (isRight) planCorrect++;
      }
    });

    const marketBasics = Math.round((basicsCorrect / (basicsTotal || 1)) * 100);
    const chartReading = Math.round((chartCorrect / (chartTotal || 1)) * 100);
    const marketStructure = Math.round((structureCorrect / (structureTotal || 1)) * 100);
    const riskManagement = Math.round((riskCorrect / (riskTotal || 1)) * 100);
    const tradePlanning = Math.round((planCorrect / (planTotal || 1)) * 100);

    const totalCorrect = Object.values(answers).filter(a => a.isCorrect).length;
    const overallScore = Math.round((totalCorrect / totalQuestions) * 100);

    // Determine verified skill level
    let verifiedSkill: SkillLevel = 'BEGINNER';
    if (overallScore >= 75 && riskManagement >= 60) {
      verifiedSkill = 'ADVANCED';
    } else if (overallScore >= 50) {
      verifiedSkill = 'INTERMEDIATE';
    }

    const declared = store.profile?.experienceLevel || 'INTERMEDIATE';

    // Find strongest and weakest
    const categories = [
      { name: 'Market Basics', score: marketBasics },
      { name: 'Chart Reading', score: chartReading },
      { name: 'Market Structure', score: marketStructure },
      { name: 'Risk Management', score: riskManagement },
      { name: 'Trade Planning', score: tradePlanning },
    ];
    categories.sort((a, b) => b.score - a.score);
    const strongestArea = categories[0].name;
    const needsImprovement = categories[categories.length - 1].name;

    // AI Alignment Commentary (PRD Section 9)
    let aiExplanation = '';
    if (declared === 'ADVANCED' && verifiedSkill !== 'ADVANCED') {
      aiExplanation = `Your starting level was declared as Advanced, but your assessment suggests that some ${needsImprovement} concepts need strengthening. We've adjusted your learning plan accordingly.`;
    } else if (declared === 'BEGINNER' && verifiedSkill === 'INTERMEDIATE') {
      aiExplanation = `Great surprise! You declared Beginner, but demonstrated solid intermediate intuition in ${strongestArea}. We've streamlined your foundations so you progress faster.`;
    } else {
      aiExplanation = `Your assessment confirms solid aptitude in ${strongestArea}. We have unlocked your tailored roadmap with primary emphasis on elevating your ${needsImprovement}.`;
    }

    const result: DiagnosticResult = {
      declaredLevel: declared,
      verifiedSkill,
      overallScore,
      breakdown: {
        marketBasics,
        chartReading,
        marketStructure,
        riskManagement,
        tradePlanning
      },
      strongestArea,
      needsImprovement,
      aiExplanation,
      completedAt: new Date().toISOString()
    };

    store.saveDiagnosticResult(result);
    onComplete();
  };

  const currentAnswer = answers[currentQ.id];

  return (
    <div className="min-h-[85vh] flex items-center justify-center p-4 sm:p-6">
      <div className="max-w-3xl w-full bg-background-card border border-slate-800 rounded-2xl shadow-2xl p-6 sm:p-8">
        {/* Header (PRD Section 12) */}
        <div className="border-b border-slate-800 pb-5 mb-6">
          <div className="flex items-center justify-between text-xs text-slate-400 mb-2">
            <span className="font-mono text-trade-accent font-semibold">
              Question {currentIndex + 1} of {totalQuestions}
            </span>
            <span className="px-2.5 py-0.5 rounded bg-slate-800 text-slate-300 font-medium">
              Category: {currentQ.categoryLabel}
            </span>
          </div>

          <h1 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
            Let's Find Your Real Skill Level
          </h1>
          <p className="text-xs sm:text-sm text-slate-400 mt-1">
            Your answers will help us build a learning plan specifically for you.
          </p>

          {/* Progress Bar (PRD Section 12 ASCII representation rendered nicely) */}
          <div className="mt-4">
            <div className="flex items-center justify-between text-[11px] font-mono text-slate-400 mb-1">
              <span>Progress</span>
              <span>{progressPercent}%</span>
            </div>
            <div className="w-full h-2 bg-slate-900 rounded-full overflow-hidden border border-slate-800">
              <div
                className="h-full bg-gradient-to-r from-trade-accent to-trade-green transition-all duration-300"
                style={{ width: `${progressPercent}%` }}
              ></div>
            </div>
          </div>
        </div>

        {/* Question Body */}
        <div className="space-y-6">
          <div className="text-base sm:text-lg font-semibold text-slate-100 leading-relaxed">
            {currentQ.question}
          </div>

          {/* Practical Chart Question Interactive UI (PRD Section 12) */}
          {currentQ.isPracticalChart && (
            <div className="space-y-4 bg-slate-900/80 p-4 rounded-xl border border-slate-800">
              <div className="text-xs font-mono text-slate-300 flex items-center justify-between">
                <span className="text-trade-accent font-bold">HISTORICAL CHART SCENARIO</span>
                <span className="text-slate-400">{currentQ.chartContext}</span>
              </div>

              <CandlestickChart
                candles={practicalCandles}
                symbol="NIFTY 50"
                timeframe="5 MIN"
                height={220}
                entryLine={entryPrice}
                stopLine={stopPrice}
                targetLine={targetPrice}
                interactive={true}
                onPriceSelect={(p) => setEntryPrice(p)}
                showVolume={false}
              />

              {/* Action Decision Selector */}
              <div className="grid grid-cols-3 gap-2 pt-2">
                {(['BUY', 'SELL', 'WAIT'] as const).map((action) => (
                  <button
                    key={action}
                    type="button"
                    onClick={() => setSelectedAction(action)}
                    className={`py-2 rounded-lg font-bold text-xs font-mono transition ${
                      selectedAction === action
                        ? action === 'BUY'
                          ? 'bg-trade-green text-slate-950 shadow-md shadow-emerald-500/30'
                          : action === 'SELL'
                          ? 'bg-trade-red text-white shadow-md shadow-rose-500/30'
                          : 'bg-amber-500 text-slate-950 shadow-md shadow-amber-500/30'
                        : 'bg-slate-800 text-slate-300 hover:bg-slate-750 border border-slate-700'
                    }`}
                  >
                    {action}
                  </button>
                ))}
              </div>

              {/* Mark Entry, Stop Loss, Target */}
              <div className="grid grid-cols-3 gap-2 text-xs font-mono">
                <div>
                  <label className="text-[11px] text-sky-400 block mb-1">Entry (₹)</label>
                  <input
                    type="number"
                    value={entryPrice}
                    onChange={(e) => setEntryPrice(Number(e.target.value))}
                    className="w-full bg-slate-950 border border-slate-800 rounded px-2 py-1 text-slate-200 text-xs focus:outline-none focus:border-sky-500"
                  />
                </div>
                <div>
                  <label className="text-[11px] text-rose-400 block mb-1">Stop Loss (₹)</label>
                  <input
                    type="number"
                    value={stopPrice}
                    onChange={(e) => setStopPrice(Number(e.target.value))}
                    className="w-full bg-slate-950 border border-slate-800 rounded px-2 py-1 text-slate-200 text-xs focus:outline-none focus:border-rose-500"
                  />
                </div>
                <div>
                  <label className="text-[11px] text-emerald-400 block mb-1">Target (₹)</label>
                  <input
                    type="number"
                    value={targetPrice}
                    onChange={(e) => setTargetPrice(Number(e.target.value))}
                    className="w-full bg-slate-950 border border-slate-800 rounded px-2 py-1 text-slate-200 text-xs focus:outline-none focus:border-emerald-500"
                  />
                </div>
              </div>
            </div>
          )}

          {/* Multiple Choice Options */}
          <div className="space-y-2.5">
            {currentQ.options.map((opt, optIdx) => {
              const isSelected = currentAnswer?.selectedIndex === optIdx;

              return (
                <button
                  key={optIdx}
                  type="button"
                  onClick={() => handleSelectOption(optIdx)}
                  className={`w-full text-left p-3.5 rounded-xl border text-xs sm:text-sm transition flex items-start space-x-3 ${
                    isSelected
                      ? 'bg-trade-accent/15 border-trade-accent text-white ring-1 ring-trade-accent'
                      : 'bg-slate-900/70 border-slate-800 text-slate-300 hover:bg-slate-850 hover:border-slate-700'
                  }`}
                >
                  <div
                    className={`w-5 h-5 rounded-full border flex items-center justify-center flex-shrink-0 mt-0.5 ${
                      isSelected
                        ? 'border-trade-accent bg-trade-accent text-white font-bold'
                        : 'border-slate-700'
                    }`}
                  >
                    <span className="text-[10px]">{String.fromCharCode(65 + optIdx)}</span>
                  </div>
                  <span className="leading-relaxed">{opt}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Navigation Buttons */}
        <div className="flex items-center justify-between border-t border-slate-800 pt-5 mt-8">
          <button
            onClick={handlePrev}
            disabled={currentIndex === 0}
            className={`px-4 py-2 rounded-lg text-xs font-semibold flex items-center space-x-1.5 transition ${
              currentIndex === 0
                ? 'opacity-40 cursor-not-allowed text-slate-600'
                : 'text-slate-300 hover:bg-slate-800 hover:text-white'
            }`}
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Previous</span>
          </button>

          <button
            onClick={handleNext}
            disabled={currentAnswer === undefined}
            className={`px-6 py-2.5 rounded-xl text-xs font-bold flex items-center space-x-2 transition ${
              currentAnswer !== undefined
                ? 'bg-trade-green hover:bg-emerald-500 text-slate-950 shadow-lg shadow-emerald-500/20'
                : 'bg-slate-800 text-slate-500 cursor-not-allowed'
            }`}
          >
            <span>{currentIndex === totalQuestions - 1 ? 'Complete Assessment' : 'Next Question'}</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
};

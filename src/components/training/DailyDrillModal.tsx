import React, { useState, useEffect } from 'react';
import { 
  X, 
  Sparkles, 
  CheckCircle2, 
  AlertCircle, 
  ArrowRight, 
  BarChart2, 
  ShieldCheck, 
  Eye, 
  Award,
  Star
} from 'lucide-react';
import { useTradeStore } from '../../store/tradeStore';
import { useTranslation } from '../../context/ThemeLanguageContext';
import { getLocalizedDrillTitle, getLocalizedDrillDescription } from '../../i18n';
import { getLocalizedScenario } from '../../data/localizedScenariosData';
import { fetchDailyDrill, submitDailyDrill } from '../../services/trainingService';
import { DailyDrill, TrainingScenario } from '../../types';

interface DailyDrillModalProps {
  isOpen: boolean;
  onClose: () => void;
  onNavigateToTraining?: () => void;
}

export const DailyDrillModal: React.FC<DailyDrillModalProps> = ({ 
  isOpen, 
  onClose,
  onNavigateToTraining 
}) => {
  const store = useTradeStore();
  const { t, language } = useTranslation();
  const user = store.user;

  const [drill, setDrill] = useState<DailyDrill | null>(store.dailyDrill);
  const [selectedOptionId, setSelectedOptionId] = useState<string>('');
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);
  const [result, setResult] = useState<{
    isCorrect: boolean;
    score: number;
    explanation: string;
    fullScenario: TrainingScenario;
  } | null>(null);

  useEffect(() => {
    if (isOpen) {
      const uid = user?.id || 'guest';
      const uLevel = store.profile?.experienceLevel || user?.experienceLevel || 'BEGINNER';
      fetchDailyDrill(uid, uLevel)
        .then(d => {
          setDrill(d);
          store.dailyDrill = d;
          if (d.completed && d.userScore !== undefined) {
            setResult({
              isCorrect: d.userScore >= 70,
              score: d.userScore,
              explanation: d.scenario.teachingNote,
              fullScenario: d.scenario
            });
          }
        })
        .catch(err => console.error('Error fetching daily drill:', err));
    }
  }, [isOpen, user?.id, store.profile?.experienceLevel]);

  if (!isOpen) return null;

  if (!drill) {
    return (
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/85 backdrop-blur-sm animate-fadeIn">
        <div className="bg-background-card border border-slate-800 rounded-3xl w-full max-w-md p-8 shadow-2xl text-center space-y-4">
          <div className="w-12 h-12 rounded-2xl bg-trade-green/15 border border-trade-green/30 flex items-center justify-center mx-auto text-trade-green animate-pulse">
            <Sparkles className="w-6 h-6" />
          </div>
          <div className="space-y-1.5">
            <h3 className="text-base font-bold text-white">Loading Today's Drill...</h3>
            <p className="text-xs text-slate-400">Calibrating your daily market challenge</p>
          </div>
          <button
            onClick={onClose}
            className="px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-750 text-xs font-mono text-slate-300 border border-slate-700 transition"
          >
            Close
          </button>
        </div>
      </div>
    );
  }

  const scenario = getLocalizedScenario(drill.scenario, language) || drill.scenario;
  const drillLevel = (drill.level || user?.experienceLevel || 'BEGINNER').toUpperCase();
  const isRevealed = Boolean(result && result.fullScenario?.hiddenFutureCandles?.length);
  const visibleCandles = isRevealed 
    ? [...(scenario.visibleCandles || []), ...(result?.fullScenario?.hiddenFutureCandles || [])]
    : (scenario.visibleCandles || []);
  const initialCount = (scenario.visibleCandles || []).length;
  const minPrice = Math.min(...visibleCandles.map(c => c.low));
  const maxPrice = Math.max(...visibleCandles.map(c => c.high));
  const range = maxPrice - minPrice || 1;

  const handleSubmit = async () => {
    if (!selectedOptionId || isSubmitting) return;
    setIsSubmitting(true);
    try {
      const res = await submitDailyDrill({
        userId: user?.id || 'guest',
        drillId: drill.id,
        selectedOptionId
      });
      setResult(res);
      setDrill(prev => prev ? { ...prev, completed: true, userScore: res.score } : prev);
      if (store.dailyDrill) {
        store.dailyDrill.completed = true;
        store.dailyDrill.userScore = res.score;
      }
      store.loadTraderProfile();
    } catch (err) {
      console.error('Failed to submit daily drill:', err);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/85 backdrop-blur-sm animate-fadeIn">
      <div className="bg-background-card border border-slate-800 rounded-3xl w-full max-w-2xl overflow-hidden shadow-2xl flex flex-col max-h-[90vh]">
        {/* Header */}
        <div className="px-6 py-4 border-b border-slate-800 flex items-center justify-between bg-slate-900/60">
          <div className="flex items-center space-x-2.5">
            <div className="w-8 h-8 rounded-xl bg-trade-green/15 border border-trade-green/30 flex items-center justify-center text-trade-green">
              <Sparkles className="w-4 h-4" />
            </div>
            <div>
              <div className="flex items-center space-x-2">
                <span className="text-xs font-mono font-bold text-trade-green uppercase tracking-wider">
                  {t('drill_modalTitle', 'Daily Trading Drill')}
                </span>
                {drillLevel === 'BEGINNER' && (
                  <span className="text-[10px] px-2 py-0.5 rounded-full bg-emerald-500/15 text-emerald-400 font-bold border border-emerald-500/30">
                    {t('training_levelBeginner', 'BEGINNER')}
                  </span>
                )}
                {drillLevel === 'INTERMEDIATE' && (
                  <span className="text-[10px] px-2 py-0.5 rounded-full bg-sky-500/15 text-sky-400 font-bold border border-sky-500/30">
                    {t('training_levelIntermediate', 'INTERMEDIATE')}
                  </span>
                )}
                {drillLevel === 'ADVANCED' && (
                  <span className="text-[10px] px-2 py-0.5 rounded-full bg-purple-500/15 text-purple-400 font-bold border border-purple-500/30">
                    {t('training_levelAdvanced', 'ADVANCED')}
                  </span>
                )}
                {drill.isBossChallenge && drillLevel !== 'BEGINNER' && (
                  <span className="text-[10px] px-2 py-0.5 rounded-full bg-rose-500/20 text-rose-400 font-extrabold border border-rose-500/40">
                    BOSS CHALLENGE
                  </span>
                )}
                <span className="text-[10px] px-2 py-0.5 rounded-full bg-slate-800 text-slate-400 font-mono">
                  {drill.date}
                </span>
              </div>
              <h2 className="text-base font-bold text-white tracking-tight">
                {getLocalizedDrillTitle(drill.title, language)}
              </h2>
              <div className="flex items-center space-x-2 mt-0.5 text-xs text-slate-400 font-mono">
                <span>{drill.skill || scenario.subCategory}</span>
                <span>•</span>
                <span className="flex items-center space-x-0.5 text-amber-400">
                  {Array.from({ length: drill.difficulty || 1 }).map((_, idx) => (
                    <Star key={idx} className="w-3 h-3 fill-amber-400 text-amber-400" />
                  ))}
                  <span className="ml-1 text-slate-400">Difficulty {drill.difficulty || 1}/5</span>
                </span>
              </div>
            </div>
          </div>
          <button 
            onClick={onClose}
            className="p-1.5 rounded-xl text-slate-400 hover:text-white hover:bg-slate-800 transition"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content Body */}
        <div className="p-6 overflow-y-auto space-y-5">
          {/* Mini Chart Preview */}
          <div className="bg-slate-950 border border-slate-850 rounded-2xl p-4 space-y-2">
            <div className="flex items-center justify-between text-xs font-mono">
              <span className="text-white font-bold">{scenario.symbol} ({scenario.timeframe})</span>
              <span className="text-slate-500">Regime: {scenario.subCategory}</span>
            </div>
            
            {/* SVG Candlestick Visualization */}
            <div className="h-40 w-full flex items-end justify-between px-2 pt-4 relative border-b border-slate-800/60">
              {visibleCandles.map((c, i) => {
                const isGreen = c.close >= c.open;
                const candleHeight = Math.max(4, Math.round((Math.abs(c.close - c.open) / range) * 120));
                const bottomOffset = Math.round(((Math.min(c.open, c.close) - minPrice) / range) * 120);
                const wickBottom = Math.round(((c.low - minPrice) / range) * 120);
                const wickHeight = Math.max(6, Math.round(((c.high - c.low) / range) * 120));
                const isAfterDecision = isRevealed && i >= initialCount;

                return (
                  <div key={i} className="flex-1 flex flex-col items-center relative h-full justify-end group">
                    {/* Wick */}
                    <div 
                      className={`w-[1px] absolute ${
                        isAfterDecision 
                          ? (isGreen ? 'bg-emerald-400 ring-1 ring-emerald-300/50' : 'bg-rose-400 ring-1 ring-rose-300/50') 
                          : (isGreen ? 'bg-emerald-500' : 'bg-rose-500')
                      }`}
                      style={{ bottom: `${wickBottom}px`, height: `${wickHeight}px` }}
                    />
                    {/* Body */}
                    <div 
                      className={`w-2 sm:w-2.5 rounded-xs relative z-10 ${
                        isAfterDecision 
                          ? (isGreen ? 'bg-emerald-400 shadow-sm shadow-emerald-400/50' : 'bg-rose-400 shadow-sm shadow-rose-400/50') 
                          : (isGreen ? 'bg-emerald-500' : 'bg-rose-500')
                      }`}
                      style={{ bottom: `${bottomOffset}px`, height: `${candleHeight}px` }}
                    />
                  </div>
                );
              })}

              {/* Boundary Marker */}
              {!isRevealed ? (
                <div className="absolute right-0 top-0 bottom-0 w-16 bg-gradient-to-r from-transparent to-slate-950/90 border-r-2 border-dashed border-amber-500/60 flex items-center justify-end pr-1">
                  <span className="text-[9px] font-mono text-amber-400 [writing-mode:vertical-rl] tracking-wider font-bold">
                    FUTURE HIDDEN
                  </span>
                </div>
              ) : (
                <div className="absolute top-2 right-2 px-2 py-1 rounded bg-slate-900/90 border border-emerald-500/40 text-[10px] font-mono text-emerald-300 flex items-center space-x-1 shadow-md">
                  <Eye className="w-3 h-3 text-emerald-400" />
                  <span>RESOLUTION REVEALED</span>
                </div>
              )}
            </div>

            <p className="text-xs text-slate-400 mt-2">
              {scenario.description}
            </p>
          </div>

          {/* Question Prompt */}
          <div className="space-y-3">
            <h3 className="text-sm font-semibold text-white flex items-center space-x-1.5">
              <span>Decision Prompt:</span>
              <span className="text-slate-300 font-normal">{scenario.questionPrompt}</span>
            </h3>

            {/* Multiple Choice Options */}
            <div className="space-y-2">
              {scenario.options.map(opt => {
                const isSelected = selectedOptionId === opt.id;
                return (
                  <button
                    key={opt.id}
                    disabled={Boolean(result)}
                    onClick={() => setSelectedOptionId(opt.id)}
                    className={`w-full text-left p-3 rounded-xl border text-xs transition flex items-center justify-between ${
                      isSelected
                        ? 'bg-trade-green/10 border-trade-green text-white font-medium'
                        : 'bg-slate-900/60 border-slate-800 text-slate-300 hover:border-slate-700'
                    }`}
                  >
                    <span>{opt.label}</span>
                    <div className={`w-4 h-4 rounded-full border flex items-center justify-center flex-shrink-0 ${
                      isSelected ? 'border-trade-green bg-trade-green text-slate-950' : 'border-slate-700'
                    }`}>
                      {isSelected && <CheckCircle2 className="w-3.5 h-3.5" />}
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Feedback Result */}
          {result && (() => {
            const locFullScenario = result.fullScenario ? (getLocalizedScenario(result.fullScenario, language) || result.fullScenario) : null;
            const explanationText = locFullScenario?.teachingNote || result.explanation;
            return (
              <div className={`p-4 rounded-2xl border space-y-2 animate-fadeIn ${
                result.isCorrect 
                  ? 'bg-emerald-500/10 border-emerald-500/30 text-emerald-300' 
                  : 'bg-amber-500/10 border-amber-500/30 text-amber-300'
              }`}>
                <div className="flex items-center space-x-2">
                  {result.isCorrect ? (
                    <CheckCircle2 className="w-5 h-5 text-emerald-400" />
                  ) : (
                    <AlertCircle className="w-5 h-5 text-amber-400" />
                  )}
                  <span className="text-xs font-bold font-mono uppercase tracking-wider">
                    {result.isCorrect ? `Accurate Decision (+${result.score} Pts)` : `Suboptimal Decision (+${result.score} Pts)`}
                  </span>
                </div>
                <p className="text-xs text-slate-300 leading-relaxed">
                  {explanationText}
                </p>
                {locFullScenario?.teachingNote && (
                  <div className="mt-2 pt-2 border-t border-slate-800/80 text-[11px] text-slate-300 leading-relaxed font-sans">
                    <span className="text-trade-green font-bold font-mono uppercase tracking-wide">Coach Insight: </span>
                    {locFullScenario.teachingNote}
                  </div>
                )}
              </div>
            );
          })()}
        </div>

        {/* Modal Footer */}
        <div className="px-6 py-4 border-t border-slate-800 flex items-center justify-between bg-slate-900/60">
          <button
            onClick={() => {
              onClose();
              if (onNavigateToTraining) onNavigateToTraining();
            }}
            className="text-xs text-slate-400 hover:text-white flex items-center space-x-1 font-mono transition"
          >
            <span>{t('training_hubTitle', 'Open Chart Training Hub')}</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>

          {!result ? (
            <button
              disabled={!selectedOptionId || isSubmitting}
              onClick={handleSubmit}
              className={`px-5 py-2 rounded-xl text-xs font-bold font-mono transition ${
                selectedOptionId && !isSubmitting
                  ? 'bg-trade-green hover:bg-emerald-400 text-slate-950 shadow-lg shadow-trade-green/20'
                  : 'bg-slate-800 text-slate-500 cursor-not-allowed'
              }`}
            >
              {isSubmitting ? t('action_loading', 'Evaluating...') : t('drill_submit', 'Submit Decision')}
            </button>
          ) : (
            <button
              onClick={onClose}
              className="px-5 py-2 rounded-xl bg-slate-800 hover:bg-slate-750 text-white text-xs font-bold font-mono transition"
            >
              {t('action_close', 'Close Drill')}
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

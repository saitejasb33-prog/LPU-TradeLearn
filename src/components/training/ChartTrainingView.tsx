import React, { useState, useEffect, useMemo } from 'react';
import { 
  Crosshair, 
  Sparkles, 
  CheckCircle2, 
  AlertTriangle, 
  ArrowRight, 
  RotateCcw, 
  Layers, 
  Eye, 
  Check, 
  Database,
  ChevronRight, 
  TrendingUp, 
  TrendingDown,
  RefreshCw, 
  Loader2,
  Lock,
  ShieldCheck,
  Award
} from 'lucide-react';
import { useTradeStore } from '../../store/tradeStore';
import { useTranslation } from '../../context/ThemeLanguageContext';
import { getLocalizedScenario, getLocalizedScenarioTitle } from '../../data/localizedScenariosData';
import { 
  fetchChartTrainingHub, 
  submitScenarioAttempt,
  ChartTrainingHubData,
  validateQuestion
} from '../../services/trainingService';
import { getNextChartTrainingScenario } from '../../data/chartTrainingScenarios';
import { FinancialChart } from '../charts/FinancialChart';
import { TrainingScenario, Candle } from '../../types';

export interface ChartTrainingViewProps {
  initialScenarioId?: string;
}

export const ChartTrainingView: React.FC<ChartTrainingViewProps> = ({ initialScenarioId }) => {
  const store = useTradeStore();
  const { t, language } = useTranslation();
  const user = store.user;

  // Level & Hub state
  const [activeTabLevel, setActiveTabLevel] = useState<'OFFICIAL' | 'BEGINNER' | 'INTERMEDIATE' | 'ADVANCED'>('OFFICIAL');
  const [hubData, setHubData] = useState<ChartTrainingHubData | null>(null);
  const [isLoadingHub, setIsLoadingHub] = useState<boolean>(true);
  const [loadingError, setLoadingError] = useState<string | null>(null);
  const [selectedCategory, setSelectedCategory] = useState<string>('ALL');
  const [activeScenario, setActiveScenario] = useState<TrainingScenario | null>(null);
  
  // Interactive Decision States
  const [userAction, setUserAction] = useState<'BUY' | 'WAIT' | 'SELL' | null>(null);
  const [userReasoning, setUserReasoning] = useState<string>('Breakout confirmation');
  const [confidence, setConfidence] = useState<'LOW' | 'MEDIUM' | 'HIGH'>('MEDIUM');
  const [selectedOptionId, setSelectedOptionId] = useState<string>('');
  
  const [isRevealed, setIsRevealed] = useState<boolean>(false);
  const [revealedCandles, setRevealedCandles] = useState<Candle[]>([]);
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);
  const [attemptResult, setAttemptResult] = useState<any>(null);
  const [submissionError, setSubmissionError] = useState<string | null>(null);

  // Change Level Confirmation Modal
  const [isChangeModalOpen, setIsChangeModalOpen] = useState<boolean>(false);
  const [targetNewLevel, setTargetNewLevel] = useState<'BEGINNER' | 'INTERMEDIATE' | 'ADVANCED'>('INTERMEDIATE');
  const [isUpdatingLevel, setIsUpdatingLevel] = useState<boolean>(false);

  useEffect(() => {
    loadHub();
  }, [user?.id, user?.experienceLevel, activeTabLevel]);

  const loadHub = async () => {
    const userId = user?.id || 'guest_user';
    const userLevel = user?.experienceLevel || store.profile?.experienceLevel || 'BEGINNER';
    setIsLoadingHub(true);
    setLoadingError(null);

    try {
      const exploreParam = activeTabLevel === 'OFFICIAL' ? undefined : activeTabLevel;
      const data = await fetchChartTrainingHub(userId, exploreParam, userLevel);
      const validScenarios = (data.scenarios || []).filter(validateQuestion);
      setHubData({
        ...data,
        scenarios: validScenarios
      });
      if (validScenarios.length > 0) {
        const hashMatch = typeof window !== 'undefined' ? window.location.hash.match(/scenario=([a-zA-Z0-9_-]+)/) : null;
        const targetId = initialScenarioId || (hashMatch ? hashMatch[1] : null);
        const targetScenario = targetId ? validScenarios.find(s => s.id === targetId) : null;

        setActiveScenario(prev => {
          if (targetScenario) return targetScenario;
          if (prev && validScenarios.some(s => s.id === prev.id)) {
            return prev;
          }
          return validScenarios[0];
        });
      } else {
        setActiveScenario(null);
      }
      resetDecisionForm();
    } catch (err: any) {
      console.error('Failed to load chart training hub:', err);
      setLoadingError('Unable to load this training exercise. Please try again.');
    } finally {
      setIsLoadingHub(false);
    }
  };

  const resetDecisionForm = () => {
    setSelectedOptionId('');
    setUserAction(null);
    setUserReasoning('Breakout confirmation');
    setConfidence('MEDIUM');
    setIsRevealed(false);
    setRevealedCandles([]);
    setAttemptResult(null);
    setSubmissionError(null);
  };

  const handleSelectScenario = (sc: TrainingScenario) => {
    setActiveScenario(sc);
    resetDecisionForm();
    if (sc.idealAction) {
      setUserAction(null);
    }
  };

  const handleConfirmChangeLevel = async () => {
    if (!user) return;
    setIsUpdatingLevel(true);
    try {
      await store.changeExperienceLevel(targetNewLevel, 'CHART_TRAINING_HUB');
      setActiveTabLevel('OFFICIAL');
      setIsChangeModalOpen(false);
    } catch (err) {
      console.error('Failed to change trading level:', err);
    } finally {
      setIsUpdatingLevel(false);
    }
  };

  const handleActionSelect = (action: 'BUY' | 'WAIT' | 'SELL') => {
    if (isRevealed) return;
    setUserAction(action);

    if (activeScenario?.options) {
      const match = activeScenario.options.find(opt => {
        const lower = opt.label.toLowerCase();
        if (action === 'BUY') return lower.includes('buy') || lower.includes('long');
        if (action === 'SELL') return lower.includes('sell') || lower.includes('short');
        if (action === 'WAIT') return lower.includes('wait') || lower.includes('no trade') || lower.includes('sideline');
        return false;
      });
      if (match) {
        setSelectedOptionId(match.id);
      } else if (!selectedOptionId && activeScenario.options[0]) {
        setSelectedOptionId(activeScenario.options[0].id);
      }
    }
  };

  const handleReveal = async () => {
    if (!activeScenario || isSubmitting) return;
    
    let optionId = selectedOptionId;
    if (!optionId && activeScenario.options?.length > 0) {
      optionId = activeScenario.options[0].id;
      setSelectedOptionId(optionId);
    }

    const userId = user?.id || 'guest_user';
    setIsSubmitting(true);
    setSubmissionError(null);

    try {
      const res = await submitScenarioAttempt({
        userId,
        scenarioId: activeScenario.id,
        selectedOptionId: optionId,
        userAction: userAction || activeScenario.idealAction || 'BUY'
      });

      setAttemptResult(res);
      setIsRevealed(true);
      setRevealedCandles(res.fullScenario?.hiddenFutureCandles || activeScenario.hiddenFutureCandles || []);

      setHubData(prev => {
        if (!prev) return prev;
        const exists = prev.completedScenarioIds.includes(activeScenario.id);
        const updated = exists ? prev.completedScenarioIds : [...prev.completedScenarioIds, activeScenario.id];
        return {
          ...prev,
          completedScenarioIds: updated,
          progressStats: {
            ...prev.progressStats,
            completed: updated.length
          }
        };
      });

      store.loadTraderProfile();
    } catch (err: any) {
      console.error('Failed to submit scenario attempt:', err);
      setSubmissionError(err?.message || 'Your result could not be saved. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleNextExercise = () => {
    if (!activeScenario) return;
    const nextSc = getNextChartTrainingScenario(activeScenario.id, displayedLevel);
    if (nextSc) {
      handleSelectScenario(nextSc);
    }
  };

  const officialLevel = hubData?.userOfficialLevel || store.user?.experienceLevel || 'BEGINNER';
  const displayedLevel = hubData?.currentFilterLevel || officialLevel;
  const isExploration = Boolean(hubData?.isExploration);

  const filteredScenarios = (hubData?.scenarios || []).filter(sc => {
    if (selectedCategory === 'ALL') return true;
    return sc.category === selectedCategory;
  });

  const visible = activeScenario?.visibleCandles || [];
  const futureCandles = activeScenario?.hiddenFutureCandles || [];
  const allCandlesToRender: Candle[] = isRevealed ? [...visible, ...(revealedCandles.length > 0 ? revealedCandles : futureCandles)] : visible;

  const outcomeStats = useMemo(() => {
    if (!visible.length || !futureCandles.length) return null;
    const lastVisible = visible[visible.length - 1];
    const finalFuture = futureCandles[futureCandles.length - 1];
    const priceChangePct = ((finalFuture.close - lastVisible.close) / lastVisible.close) * 100;
    
    const invalidationPrice = activeScenario?.invalidationPrice;
    let isInvalidated = false;
    if (invalidationPrice) {
      if (userAction === 'BUY') {
        isInvalidated = futureCandles.some(c => c.low <= invalidationPrice);
      } else if (userAction === 'SELL') {
        isInvalidated = futureCandles.some(c => c.high >= invalidationPrice);
      }
    }

    return {
      priceChangePct,
      isInvalidated,
      invalidationPrice,
      lastVisibleClose: lastVisible.close,
      finalFutureClose: finalFuture.close
    };
  }, [visible, futureCandles, activeScenario, userAction]);

  const categories = [
    { id: 'ALL', label: 'All Scenarios' },
    { id: 'TRENDING', label: 'Trending' },
    { id: 'RANGING', label: 'Ranging' },
    { id: 'BREAKOUT', label: 'Breakout' },
    { id: 'REVERSAL', label: 'Reversal' },
    { id: 'BOSS_CHALLENGE', label: 'Boss Challenges', isSpecial: true },
    { id: 'MISTAKE_LAB', label: 'Mistake Lab', isSpecial: true }
  ];

  return (
    <div className="max-w-7xl mx-auto px-3 sm:px-6 py-4 sm:py-6 space-y-4 font-sans text-slate-100">
      
      <div className="bg-slate-900 border border-slate-800 rounded-sm p-3.5 sm:p-4 flex flex-col md:flex-row md:items-center justify-between gap-3">
        <div className="space-y-1">
          <div className="flex items-center space-x-2 font-mono text-[11px]">
            <span className="px-2 py-0.5 rounded-xs bg-trade-green/15 text-trade-green font-bold border border-trade-green/30">
              HISTORICAL CHART TRAINING
            </span>
            <span className="text-slate-500">•</span>
            <span className="text-slate-400">
              Level: <strong className="text-white">{displayedLevel}</strong>
            </span>
            {isExploration && (
              <span className="px-1.5 py-0.2 rounded-xs bg-amber-500/20 text-amber-300 border border-amber-500/40 text-[10px]">
                EXPLORING
              </span>
            )}
          </div>
          <h1 className="text-base sm:text-lg font-bold text-white tracking-tight">
            Predict → Commit → Reveal Engine
          </h1>
        </div>

        <div className="flex items-center space-x-3 font-mono text-xs flex-shrink-0">
          <div className="text-right">
            <span className="text-[10px] text-slate-500 uppercase block">Exercises Completed</span>
            <span className="font-bold text-trade-green tabular-nums">
              {hubData?.progressStats ? `${hubData.progressStats.completed} / ${hubData.progressStats.total}` : '0 / 0'}
            </span>
          </div>
          <button
            type="button"
            onClick={() => setIsChangeModalOpen(true)}
            className="px-2.5 py-1.5 rounded-xs bg-slate-800 hover:bg-slate-750 text-slate-300 border border-slate-700 text-xs transition cursor-pointer"
          >
            Switch Track
          </button>
        </div>
      </div>

      <div className="flex items-center space-x-1 overflow-x-auto pb-1 font-mono text-xs">
        {categories.map(cat => (
          <button
            key={cat.id}
            type="button"
            onClick={() => setSelectedCategory(cat.id)}
            className={`px-3 py-1 rounded-xs transition whitespace-nowrap cursor-pointer ${
              selectedCategory === cat.id
                ? 'bg-trade-green text-slate-950 font-bold'
                : 'bg-slate-900/80 text-slate-400 hover:text-white border border-slate-800'
            }`}
          >
            {cat.label}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-3.5 items-start">
        
        <div className="lg:col-span-4 bg-slate-900 border border-slate-800 rounded-sm p-3 space-y-2 max-h-[360px] lg:max-h-[700px] overflow-y-auto">
          <div className="flex items-center justify-between pb-1.5 border-b border-slate-800 text-[11px] font-mono text-slate-400 uppercase">
            <span>Exercises ({filteredScenarios.length})</span>
            <span>Status</span>
          </div>

          <div className="space-y-1">
            {filteredScenarios.map(sc => {
              const isActive = activeScenario?.id === sc.id;
              const isCompleted = hubData?.completedScenarioIds?.includes(sc.id);

              return (
                <div
                  key={sc.id}
                  onClick={() => handleSelectScenario(sc)}
                  className={`p-2 rounded-xs border text-xs cursor-pointer transition flex flex-col space-y-0.5 ${
                    isActive
                      ? 'bg-slate-800 border-trade-green text-white'
                      : 'bg-slate-950/40 border-slate-800/80 text-slate-300 hover:border-slate-700'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className="font-bold text-white tracking-tight truncate pr-1">
                      {getLocalizedScenarioTitle(sc.id, sc.title, language)}
                    </span>
                    {isCompleted && (
                      <span className="px-1.5 py-0.2 rounded-xs bg-emerald-500/20 text-emerald-400 text-[9px] font-mono font-bold flex items-center space-x-0.5">
                        <Check className="w-2.5 h-2.5" />
                        <span>DONE</span>
                      </span>
                    )}
                  </div>
                  <div className="flex items-center space-x-1.5 text-[10px] text-slate-400 font-mono">
                    <span className="text-trade-green font-semibold">{sc.symbol}</span>
                    <span>•</span>
                    <span>{sc.timeframe}</span>
                    <span>•</span>
                    <span className="text-slate-500">{sc.subCategory}</span>
                  </div>
                </div>
              );
            })}

            {filteredScenarios.length === 0 && !isLoadingHub && (
              <div className="text-center py-6 text-slate-500 text-xs font-mono">
                No exercises found matching category.
              </div>
            )}
          </div>
        </div>

        {activeScenario ? (() => {
          const locScenario = getLocalizedScenario(activeScenario, language) || activeScenario;
          return (
            <div className="lg:col-span-8 space-y-3">
              
              <div className="bg-slate-950 border border-slate-800 rounded-sm p-2.5 sm:p-3 flex flex-wrap items-center justify-between gap-2 font-mono text-xs">
                <div className="flex items-center space-x-2">
                  <span className="text-white font-bold text-sm tracking-tight">{locScenario.symbol}</span>
                  <span className="px-1.5 py-0.5 rounded-xs bg-slate-900 text-slate-300 border border-slate-800">{locScenario.timeframe}</span>
                  <span className="px-2 py-0.5 rounded-xs bg-sky-500/10 text-sky-400 border border-sky-500/20 font-bold text-[10px]">
                    REAL HISTORICAL DATA
                  </span>
                  <span className="text-slate-500 hidden sm:inline">[{locScenario.subCategory}]</span>
                </div>

                <div className="flex items-center space-x-2">
                  <span className={`text-[10px] px-2 py-0.5 rounded-xs font-bold font-mono border flex items-center space-x-1.5 ${
                    isRevealed 
                      ? 'text-emerald-400 bg-emerald-500/10 border-emerald-500/30' 
                      : 'text-amber-400 bg-amber-500/10 border-amber-500/30'
                  }`}>
                    <span className={`w-1.5 h-1.5 rounded-full ${isRevealed ? 'bg-emerald-400' : 'bg-amber-400 animate-pulse'}`} />
                    <span>{isRevealed ? 'FUTURE REVEALED' : 'FUTURE HIDDEN ● YOU ARE HERE'}</span>
                  </span>
                </div>
              </div>

              <div className="bg-slate-950 border border-slate-800 rounded-sm p-2 relative overflow-hidden">
                <FinancialChart
                  candles={allCandlesToRender}
                  symbol={locScenario.symbol}
                  timeframe={locScenario.timeframe}
                  height={360}
                  interactive={true}
                  showVolume={true}
                />

                {!isRevealed && (
                  <div className="absolute top-3 right-3 px-2.5 py-1 rounded-xs bg-slate-900/90 border border-amber-500/40 backdrop-blur-sm pointer-events-none flex items-center space-x-1.5 font-mono text-[10px] text-amber-300 z-20 shadow-md">
                    <span className="w-1.5 h-1.5 rounded-full bg-amber-400 animate-pulse" />
                    <span>FUTURE HIDDEN ● YOU ARE HERE</span>
                  </div>
                )}
              </div>

              <div className="bg-slate-900/80 border border-slate-800 rounded-sm p-3 text-xs text-slate-300 font-sans space-y-1">
                <div className="font-mono text-[11px] font-bold text-slate-400 uppercase">
                  Setup Analysis Context
                </div>
                <p className="leading-relaxed text-slate-300">
                  {locScenario.description}
                </p>
                {locScenario.invalidationPrice && (
                  <div className="pt-1 text-[11px] font-mono text-amber-400">
                    Pre-trade Invalidation Level: <strong>₹{locScenario.invalidationPrice.toFixed(2)}</strong>
                  </div>
                )}
              </div>

              <div className="bg-slate-900 border border-slate-800 rounded-sm p-4 space-y-4 font-sans">
                
                <div className="space-y-1.5">
                  <span className="text-[11px] font-mono uppercase font-bold text-slate-400 tracking-wider">
                    Step 1: Your Action
                  </span>
                  <div className="grid grid-cols-3 gap-2 font-mono text-xs font-bold">
                    <button
                      type="button"
                      disabled={isRevealed}
                      onClick={() => handleActionSelect('BUY')}
                      className={`py-2.5 rounded-xs border transition flex items-center justify-center space-x-1.5 cursor-pointer ${
                        userAction === 'BUY'
                          ? 'bg-trade-green text-slate-950 border-trade-green shadow-sm'
                          : 'bg-slate-950 border-slate-800 text-trade-green hover:border-trade-green/60'
                      } ${isRevealed ? 'opacity-80 cursor-default' : ''}`}
                    >
                      <TrendingUp className="w-3.5 h-3.5" />
                      <span>[ BUY ]</span>
                    </button>

                    <button
                      type="button"
                      disabled={isRevealed}
                      onClick={() => handleActionSelect('WAIT')}
                      className={`py-2.5 rounded-xs border transition flex items-center justify-center space-x-1.5 cursor-pointer ${
                        userAction === 'WAIT'
                          ? 'bg-amber-500 text-slate-950 border-amber-500 shadow-sm'
                          : 'bg-slate-950 border-slate-800 text-amber-400 hover:border-amber-400/60'
                      } ${isRevealed ? 'opacity-80 cursor-default' : ''}`}
                    >
                      <Eye className="w-3.5 h-3.5" />
                      <span>[ WAIT ]</span>
                    </button>

                    <button
                      type="button"
                      disabled={isRevealed}
                      onClick={() => handleActionSelect('SELL')}
                      className={`py-2.5 rounded-xs border transition flex items-center justify-center space-x-1.5 cursor-pointer ${
                        userAction === 'SELL'
                          ? 'bg-rose-500 text-white border-rose-500 shadow-sm'
                          : 'bg-slate-950 border-slate-800 text-rose-400 hover:border-rose-400/60'
                      } ${isRevealed ? 'opacity-80 cursor-default' : ''}`}
                    >
                      <TrendingDown className="w-3.5 h-3.5" />
                      <span>[ SELL ]</span>
                    </button>
                  </div>
                </div>

                <div className="space-y-1.5">
                  <span className="text-[11px] font-mono uppercase font-bold text-slate-400 tracking-wider">
                    Step 2: WHY? (Primary Justification)
                  </span>
                  <div className="flex flex-wrap gap-1.5 font-mono text-xs">
                    {[
                      'Trend continuation',
                      'Breakout confirmation',
                      'Momentum thrust',
                      'Mean reversion',
                      'Support/Resistance bounce',
                      'Risk/Invalidation guard'
                    ].map(reason => (
                      <button
                        key={reason}
                        type="button"
                        disabled={isRevealed}
                        onClick={() => setUserReasoning(reason)}
                        className={`px-2.5 py-1.5 rounded-xs border text-[11px] transition cursor-pointer ${
                          userReasoning === reason
                            ? 'bg-sky-500/20 text-sky-300 border-sky-500 font-bold'
                            : 'bg-slate-950 border-slate-800 text-slate-400 hover:text-white'
                        } ${isRevealed ? 'opacity-80 cursor-default' : ''}`}
                      >
                        {reason}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="space-y-1.5">
                  <span className="text-[11px] font-mono uppercase font-bold text-slate-400 tracking-wider">
                    Step 3: Confidence Level
                  </span>
                  <div className="grid grid-cols-3 gap-2 font-mono text-xs">
                    {(['LOW', 'MEDIUM', 'HIGH'] as const).map(lvl => (
                      <button
                        key={lvl}
                        type="button"
                        disabled={isRevealed}
                        onClick={() => setConfidence(lvl)}
                        className={`py-1.5 rounded-xs border text-center font-bold transition cursor-pointer ${
                          confidence === lvl
                            ? 'bg-purple-500/20 text-purple-300 border-purple-500'
                            : 'bg-slate-950 border-slate-800 text-slate-400 hover:text-white'
                        } ${isRevealed ? 'opacity-80 cursor-default' : ''}`}
                      >
                        {lvl}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="space-y-2 pt-1 border-t border-slate-800">
                  <div className="text-xs font-mono font-bold text-trade-green">
                    Question: {locScenario.questionPrompt}
                  </div>
                  <div className="space-y-1.5">
                    {locScenario.options.map(opt => {
                      const isSelected = selectedOptionId === opt.id;
                      return (
                        <button
                          key={opt.id}
                          type="button"
                          disabled={isRevealed}
                          onClick={() => setSelectedOptionId(opt.id)}
                          className={`w-full text-left p-2.5 rounded-xs border text-xs transition flex items-center justify-between cursor-pointer ${
                            isSelected
                              ? 'bg-trade-green/10 border-trade-green text-white font-medium'
                              : 'bg-slate-950/60 border-slate-800 text-slate-300 hover:border-slate-700'
                          } ${isRevealed ? 'opacity-85 cursor-default' : ''}`}
                        >
                          <span className="pr-2">{opt.label}</span>
                          <div className={`w-3.5 h-3.5 rounded-full border flex items-center justify-center flex-shrink-0 ${
                            isSelected ? 'border-trade-green bg-trade-green text-slate-950' : 'border-slate-700'
                          }`}>
                            {isSelected && <Check className="w-2.5 h-2.5" />}
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {!isRevealed ? (
                  <button
                    type="button"
                    disabled={!userAction || isSubmitting}
                    onClick={handleReveal}
                    className={`w-full py-3 rounded-xs font-mono font-bold text-xs uppercase tracking-wider transition flex items-center justify-center space-x-2 ${
                      userAction && !isSubmitting
                        ? 'bg-trade-green hover:bg-emerald-400 text-slate-950 shadow-sm cursor-pointer'
                        : 'bg-slate-800 text-slate-500 cursor-not-allowed'
                    }`}
                  >
                    <Lock className="w-4 h-4" />
                    <span>{isSubmitting ? 'EVALUATING & LOCKING...' : '[ LOCK DECISION ]'}</span>
                  </button>
                ) : (
                  <div className="space-y-3 pt-2 animate-fadeIn font-mono">
                    
                    <div className="p-3 bg-trade-green/15 border border-trade-green/30 rounded-xs flex items-center justify-between text-xs text-trade-green font-bold">
                      <div className="flex items-center space-x-2">
                        <CheckCircle2 className="w-4 h-4" />
                        <span>✓ DECISION LOCKED · Let's see what happened.</span>
                      </div>
                      <span className="text-[11px] text-slate-300">
                        {revealedCandles.length || futureCandles.length} Candles Revealed
                      </span>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 text-xs">
                      <div className="p-2.5 bg-slate-950 border border-slate-800 rounded-xs">
                        <span className="text-slate-500 text-[10px] block">Market Move</span>
                        <div className={`text-base font-bold tabular-nums ${
                          (outcomeStats?.priceChangePct || 0) >= 0 ? 'text-trade-green' : 'text-rose-400'
                        }`}>
                          {(outcomeStats?.priceChangePct || 0) >= 0 ? '+' : ''}
                          {outcomeStats?.priceChangePct?.toFixed(2)}%
                        </div>
                      </div>

                      <div className="p-2.5 bg-slate-950 border border-slate-800 rounded-xs">
                        <span className="text-slate-500 text-[10px] block">Process Score</span>
                        <div className="text-base font-bold text-white tabular-nums">
                          {attemptResult?.attempt?.processScore || 85}/100
                        </div>
                      </div>

                      <div className="p-2.5 bg-slate-950 border border-slate-800 rounded-xs">
                        <span className="text-slate-500 text-[10px] block">Invalidation Status</span>
                        <div className={`text-sm font-bold ${
                          outcomeStats?.isInvalidated ? 'text-rose-400' : 'text-trade-green'
                        }`}>
                          {outcomeStats?.isInvalidated ? 'Hit Invalidation' : 'Respected Level'}
                        </div>
                      </div>
                    </div>

                    <div className="p-3 bg-slate-950/90 border border-slate-800 rounded-xs space-y-1">
                      <div className="text-[10px] uppercase font-bold text-amber-400">
                        EVALUATION NOTE
                      </div>
                      <div className="text-xs text-slate-200 font-sans leading-relaxed">
                        {attemptResult?.attempt?.isCorrect
                          ? "Your decision respected structural market confirmation. By matching your thesis with predefined risk, you executed positive expectancy."
                          : "Your decision violated structural confirmation or invalidation guidelines. Remember that process quality precedes statistical profitability."}
                      </div>
                      <div className="text-[11px] text-slate-400 font-sans pt-1 border-t border-slate-800/80">
                        {locScenario.teachingNote}
                      </div>
                    </div>

                    <div className="flex items-center justify-end space-x-2 pt-1 font-mono text-xs">
                      <button
                        type="button"
                        onClick={() => handleSelectScenario(activeScenario)}
                        className="px-3 py-2 rounded-xs bg-slate-800 hover:bg-slate-750 text-white border border-slate-700 transition cursor-pointer flex items-center space-x-1"
                      >
                        <RotateCcw className="w-3 h-3 text-trade-green" />
                        <span>Replay</span>
                      </button>

                      <button
                        type="button"
                        onClick={handleNextExercise}
                        className="px-4 py-2 rounded-xs bg-trade-green hover:bg-emerald-400 text-slate-950 font-bold transition flex items-center space-x-1 cursor-pointer"
                      >
                        <span>Next Exercise</span>
                        <ChevronRight className="w-3.5 h-3.5" />
                      </button>
                    </div>

                  </div>
                )}

              </div>

            </div>
          );
        })() : (
          <div className="lg:col-span-8 p-12 text-center bg-slate-900 border border-slate-800 rounded-sm text-slate-400 font-mono text-xs">
            {isLoadingHub ? (
              <div className="flex items-center justify-center space-x-2">
                <Loader2 className="w-4 h-4 animate-spin text-trade-green" />
                <span>Loading Chart Training scenario...</span>
              </div>
            ) : (
              <span>Select an exercise from the catalog to begin.</span>
            )}
          </div>
        )}

      </div>

      {isChangeModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-3 bg-black/80 backdrop-blur-sm animate-fadeIn">
          <div className="relative w-full max-w-md bg-slate-900 border border-slate-800 rounded-sm p-4 text-slate-100 font-sans space-y-3">
            <div className="flex items-center justify-between border-b border-slate-800 pb-2">
              <h3 className="text-sm font-bold text-white font-mono uppercase">Change Official Track</h3>
              <span className="text-[11px] text-slate-400 font-mono">Current: {officialLevel}</span>
            </div>

            <p className="text-xs text-slate-400 leading-relaxed">
              Your historical practice progress, process scores, and paper trades remain permanently preserved in Supabase.
            </p>

            <div className="space-y-1.5 font-mono text-xs">
              {(['BEGINNER', 'INTERMEDIATE', 'ADVANCED'] as const).map(lvl => (
                <button
                  key={lvl}
                  type="button"
                  onClick={() => setTargetNewLevel(lvl)}
                  className={`w-full p-2.5 rounded-xs border text-left flex items-center justify-between transition cursor-pointer ${
                    targetNewLevel === lvl
                      ? 'bg-trade-green/15 border-trade-green text-white font-bold'
                      : 'bg-slate-950 border-slate-800 text-slate-400 hover:text-white'
                  }`}
                >
                  <span>{lvl} TRACK</span>
                  {targetNewLevel === lvl && <Check className="w-3.5 h-3.5 text-trade-green" />}
                </button>
              ))}
            </div>

            <div className="flex justify-end space-x-2 font-mono text-xs pt-2 border-t border-slate-800">
              <button
                type="button"
                onClick={() => setIsChangeModalOpen(false)}
                className="px-3 py-1.5 rounded-xs bg-slate-800 text-slate-300 hover:text-white transition cursor-pointer"
              >
                CANCEL
              </button>
              <button
                type="button"
                disabled={isUpdatingLevel}
                onClick={handleConfirmChangeLevel}
                className="px-4 py-1.5 rounded-xs font-bold bg-trade-green hover:bg-emerald-400 text-slate-950 transition cursor-pointer"
              >
                {isUpdatingLevel ? 'UPDATING...' : 'CONFIRM UPDATE'}
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
};

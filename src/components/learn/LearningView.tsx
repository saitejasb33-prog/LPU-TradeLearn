import React, { useState, useEffect } from 'react';
import { 
  BookOpen, 
  HelpCircle, 
  CheckCircle2, 
  ArrowRight, 
  ArrowLeft, 
  Lock, 
  Sparkles, 
  Play, 
  Pause, 
  RotateCcw, 
  AlertTriangle, 
  ShieldCheck, 
  Smile, 
  Target, 
  Layers, 
  Sliders, 
  Award,
  Flame,
  Zap,
  Info,
  ChevronRight,
  RefreshCw,
  Crosshair,
  Unlock,
  Eye
} from 'lucide-react';
import { useTradeStore } from '../../store/tradeStore';
import { CandlestickChart } from '../charts/CandlestickChart';
import { generateCandlestickSeries } from '../../data/marketData';
import { SIMPLE_MODULES, SimpleModuleContent, getModuleDeterministicCandles } from '../../data/simpleModulesData';
import { InteractivePlayableConceptChart } from './InteractivePlayableConceptChart';
import { getAllCurriculumLessonIds } from '../../services/learningService';
import { useTranslation } from '../../context/ThemeLanguageContext';
import { TradingBasicsModule } from './TradingBasicsModule';
import { 
  getLessonContent,
  getLocalizedLevelInfo,
  getLocalizedModuleMeta,
  getLocalizedSortItCards,
  getLocalizedNextCandleScenarios
} from '../../data/localizedModulesData';
import { 
  CURRICULUM_PILLARS, 
  getAllCurriculumLessons, 
  getLessonById, 
  LEGACY_MODULE_TO_LESSON_MAP 
} from '../../data/curriculum/curriculumRepository';
import { CurriculumLessonView } from './CurriculumLessonView';
import { isLessonUnlockedForUser, loadLocalMasteryRecords } from '../../services/masteryService';
import { UserLessonMasteryRecord } from '../../types/curriculum';

type LearningActiveTab = 'CURRICULUM_PILLARS' | 'STRUCTURED_MODULE' | 'SORT_IT' | 'FIX_IT' | 'NEXT_CANDLE';

export const LearningView: React.FC = () => {
  const { t, language } = useTranslation();
  const store = useTradeStore();
  const roadmap = store.roadmap;
  const user = store.user;
  const userName = user?.name || 'Trader';

  // Navigation tabs - restore from activeLearningState
  const savedState = store.getActiveLearningState?.();
  const [activeTab, setActiveTab] = useState<LearningActiveTab>(() => savedState?.activeTab || 'CURRICULUM_PILLARS');

  // 3-Pillar Institutional Curriculum State - restore from activeLearningState
  const [selectedPillarId, setSelectedPillarId] = useState<'pillar-1' | 'pillar-2' | 'pillar-3'>(() => savedState?.selectedPillarId || 'pillar-1');
  const [selectedCurriculumLessonId, setSelectedCurriculumLessonId] = useState<string>(() => savedState?.selectedCurriculumLessonId || 'p1-m1-l01');
  const [masteryRecords, setMasteryRecords] = useState<Record<string, UserLessonMasteryRecord>>({});

  useEffect(() => {
    store.syncLearningProgressWithSupabase?.();
    const records = loadLocalMasteryRecords(user?.id || 'guest_trader');
    setMasteryRecords(records);
  }, [user?.id, store.completedLessonsCount]);

  const handleTabChange = (tab: LearningActiveTab) => {
    setActiveTab(tab);
    store.updateActiveLearningState?.({ activeTab: tab });
  };

  const handleSelectPillar = (pillarId: 'pillar-1' | 'pillar-2' | 'pillar-3') => {
    setSelectedPillarId(pillarId);
    const pillar = CURRICULUM_PILLARS.find(p => p.pillarId === pillarId);
    let targetLessonId = selectedCurriculumLessonId;
    if (!pillar?.modules.some(m => m.lessons.some(l => l.lessonId === targetLessonId))) {
      targetLessonId = pillar?.modules[0]?.lessons[0]?.lessonId || 'p1-m1-l01';
      setSelectedCurriculumLessonId(targetLessonId);
    }
    store.updateActiveLearningState?.({
      selectedPillarId: pillarId,
      selectedCurriculumLessonId: targetLessonId
    });
  };

  const handleSelectCurriculumLesson = (lessonId: string, pillarId?: 'pillar-1' | 'pillar-2' | 'pillar-3') => {
    setSelectedCurriculumLessonId(lessonId);
    const targetPillar = pillarId || selectedPillarId;
    if (targetPillar !== selectedPillarId) {
      setSelectedPillarId(targetPillar);
    }
    store.updateActiveLearningState?.({
      selectedCurriculumLessonId: lessonId,
      selectedPillarId: targetPillar
    });
  };

  const allCurriculumLessons = getAllCurriculumLessons();
  const allCurriculumLessonIdsOrdered = React.useMemo(
    () => allCurriculumLessons.map(l => l.lessonId),
    [allCurriculumLessons]
  );

  const effectiveMasteryRecords = React.useMemo(() => {
    const combined: Record<string, UserLessonMasteryRecord> = { ...masteryRecords };

    roadmap.forEach(lvl => {
      lvl.modules.forEach(mod => {
        if (mod.status === 'COMPLETED') {
          const canonical = LEGACY_MODULE_TO_LESSON_MAP[mod.id] || mod.id;
          if (!combined[canonical]) {
            combined[canonical] = {
              userId: user?.id || 'guest_trader',
              lessonId: canonical,
              status: 'PROFICIENT',
              isProficient: true,
              isMastered: false,
              mcqScore: 100,
              lastAttemptAt: new Date().toISOString()
            };
          }
        }
      });
    });

    Object.entries(store.userLessonProgress || {}).forEach(([lid, rec]) => {
      if (rec.status === 'COMPLETED' || (rec.progressPercent && rec.progressPercent >= 80)) {
        const canonical = LEGACY_MODULE_TO_LESSON_MAP[lid] || lid;
        if (!combined[canonical]) {
          combined[canonical] = {
            userId: user?.id || 'guest_trader',
            lessonId: canonical,
            status: 'PROFICIENT',
            isProficient: true,
            isMastered: false,
            mcqScore: rec.progressPercent || 100,
            lastAttemptAt: new Date().toISOString()
          };
        }
      }
    });

    return combined;
  }, [masteryRecords, roadmap, store.userLessonProgress, user?.id]);

  const activePillar = CURRICULUM_PILLARS.find(p => p.pillarId === selectedPillarId) || CURRICULUM_PILLARS[0];
  const activeCurriculumLesson = getLessonById(selectedCurriculumLessonId) || activePillar.modules[0].lessons[0];

  const handleNextCurriculumLesson = () => {
    const idx = allCurriculumLessons.findIndex(l => l.lessonId === selectedCurriculumLessonId);
    if (idx >= 0 && idx < allCurriculumLessons.length - 1) {
      const nextLesson = allCurriculumLessons[idx + 1];
      setSelectedCurriculumLessonId(nextLesson.lessonId);
      if (nextLesson.pillarId !== selectedPillarId) {
        setSelectedPillarId(nextLesson.pillarId);
      }
      store.updateActiveLearningState?.({
        selectedCurriculumLessonId: nextLesson.lessonId,
        selectedPillarId: nextLesson.pillarId
      });
      setMasteryRecords(loadLocalMasteryRecords(user?.id || 'guest_trader'));
    }
  };

  // Selected Level & Module
  const initialLevelId = roadmap?.find(l => l?.isUnlocked)?.id || 1;
  const [selectedLevelId, setSelectedLevelId] = useState<number>(initialLevelId);
  const activeLevel = roadmap?.find(l => l?.id === selectedLevelId) || roadmap?.[0];

  const [selectedModuleId, setSelectedModuleId] = useState<string>(activeLevel?.modules?.[0]?.id || 'm1-1');
  const activeModuleMeta = activeLevel?.modules?.find(m => m?.id === selectedModuleId) || activeLevel?.modules?.[0];

  // Active module content (curated professional trading foundations loaded dynamically by language)
  const currentContent: SimpleModuleContent = getLessonContent(selectedModuleId, language);

  // "Show Me on Chart" highlight toggle (PRD Section 15)
  const [showChartHighlight, setShowChartHighlight] = useState<boolean>(true);

  // 16-Step Section Navigation
  const [sectionStep, setSectionStep] = useState<number>(1); // 1 to 16

  // Interactive step states
  const [tryChoice, setTryChoice] = useState<string | null>(null);
  const [quickAnswer, setQuickAnswer] = useState<number | null>(null);
  const [miniChallengeChoice, setMiniChallengeChoice] = useState<number | null>(null);
  const [explainBackChoice, setExplainBackChoice] = useState<number | null>(null);
  const [masteryAnswer, setMasteryAnswer] = useState<number | null>(null);
  const [isMasteryPassed, setIsMasteryPassed] = useState<boolean>(false);
  const [showCelebrationModal, setShowCelebrationModal] = useState<boolean>(false);

  // Chart candles for current module
  const moduleCandles = generateCandlestickSeries(currentContent.basePrice, 22, 0.002);

  // ----------------------------------------------------
  // MINI-GAME 1: SORT IT (PRD Section 12)
  // ----------------------------------------------------
  const sortItCards = getLocalizedSortItCards(language);
  const [sortActiveCardIndex, setSortActiveCardIndex] = useState(0);
  const [sortFeedback, setSortFeedback] = useState<string | null>(null);
  const [sortScore, setSortScore] = useState(0);

  const handleSortChoice = (chosenType: 'UPTREND' | 'DOWNTREND' | 'SIDEWAYS') => {
    const card = sortItCards[sortActiveCardIndex];
    if (card.type === chosenType) {
      setSortFeedback(t('learn_sort_it_correct', '✓ Correct! You classified the market path perfectly.'));
      setSortScore(prev => prev + 20);
    } else {
      setSortFeedback(
        t('learn_sort_it_incorrect', '✗ Not quite. "{title}" belongs to {type}.')
          .replace('{title}', card.title)
          .replace('{type}', card.type)
      );
    }
    setTimeout(() => {
      if (sortActiveCardIndex < sortItCards.length - 1) {
        setSortActiveCardIndex(prev => prev + 1);
        setSortFeedback(null);
      }
    }, 1200);
  };

  // ----------------------------------------------------
  // MINI-GAME 2: FIX IT (PRD Section 12)
  // ----------------------------------------------------
  const [fixItStep, setFixItStep] = useState(1);
  const [fixedStopLoss, setFixedStopLoss] = useState(24345); // Bad stop inside 5-point noise
  const [fixItSuccess, setFixItSuccess] = useState(false);

  // ----------------------------------------------------
  // MINI-GAME 3: NEXT CANDLE (PRD Section 12)
  // ----------------------------------------------------
  const nextCandleFullSeries = generateCandlestickSeries(24300, 24, 0.002);
  const nextCandleVisible = nextCandleFullSeries.slice(0, 15);
  const nextCandleHidden = nextCandleFullSeries.slice(15);
  const [nextCandleRevealedCount, setNextCandleRevealedCount] = useState(0);
  const [nextCandlePrediction, setNextCandlePrediction] = useState<string | null>(null);
  const [nextCandleIsPlaying, setNextCandleIsPlaying] = useState(false);

  useEffect(() => {
    let timer: any;
    if (nextCandleIsPlaying && nextCandleRevealedCount < nextCandleHidden.length) {
      timer = setTimeout(() => {
        setNextCandleRevealedCount(prev => prev + 1);
      }, 600);
    } else if (nextCandleRevealedCount >= nextCandleHidden.length) {
      setNextCandleIsPlaying(false);
    }
    return () => clearTimeout(timer);
  }, [nextCandleIsPlaying, nextCandleRevealedCount, nextCandleHidden.length]);

  // Handler for verified module completion (PRD V23.0 Section 7, 19, 28)
  const [completionFeedback, setCompletionFeedback] = useState<string | null>(null);

  const handleConfirmMastery = async () => {
    setCompletionFeedback(null);
    const success = await store.completeLesson(selectedModuleId);
    if (success) {
      setIsMasteryPassed(true);
      setShowCelebrationModal(true);
      setCompletionFeedback('✓ Lesson completed! Next lesson unlocked');
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6 animate-fadeIn font-sans">
      {/* Header with Professional Academy Banner */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-800/80 pb-5">
        <div>
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-emerald-500/10 text-emerald-400 text-xs font-semibold mb-2 border border-emerald-500/20 font-mono">
            <BookOpen className="w-3.5 h-3.5" />
            <span>LPU TradeLearn Academy</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
            LPU TradeLearn Academy
          </h1>
          <p className="text-xs sm:text-sm text-slate-400 mt-1">
            {t('learn_subtitle', 'Practical market mechanics, price action foundations, interactive charts, and disciplined risk management.')}
          </p>
        </div>
      </div>

      {/* Navigation Mode Switcher */}
      <div className="flex items-center overflow-x-auto pb-2 border-b border-slate-800/80 gap-2 text-xs font-mono">
        {[
          { id: 'CURRICULUM_PILLARS', label: t('learn_tab_pillars', '🏛️ 3-Pillar Institutional Curriculum'), icon: BookOpen },
          { id: 'STRUCTURED_MODULE', label: t('learn_tab_modules', '📖 Classic 16-Step Modules'), icon: Layers },
          { id: 'SORT_IT', label: t('learn_tab_sort_it', '📊 Sort It! (Classify Trends)'), icon: Target },
          { id: 'FIX_IT', label: t('learn_tab_fix_it', '🔧 Fix It! (Repair Bad Stops)'), icon: Crosshair },
          { id: 'NEXT_CANDLE', label: t('learn_tab_next_candle', '🔮 Next Candle (Prediction)'), icon: Play }
        ].map((tab) => {
          const Icon = tab.icon;
          return (
            <button
              key={tab.id}
              onClick={() => handleTabChange(tab.id as LearningActiveTab)}
              className={`px-3.5 py-2 rounded-xl whitespace-nowrap transition font-bold flex items-center space-x-1.5 ${
                activeTab === tab.id
                  ? 'bg-emerald-500 text-slate-950 shadow-md shadow-emerald-500/20 font-extrabold'
                  : 'bg-slate-900 text-slate-400 hover:text-white hover:bg-slate-800 border border-slate-800'
              }`}
            >
              <Icon className="w-3.5 h-3.5" />
              <span>{tab.label}</span>
            </button>
          );
        })}
      </div>

      {/* ======================================================== */}
      {/* 0. 3-PILLAR INSTITUTIONAL CURRICULUM (Elder/Murphy/Tharp) */}
      {/* ======================================================== */}
      {activeTab === 'CURRICULUM_PILLARS' && (
        <div className="space-y-6">
          {/* Pillar Selector Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
            {CURRICULUM_PILLARS.map((pillar) => {
              const isSelected = pillar.pillarId === selectedPillarId;
              const totalLessons = pillar.modules.reduce((acc, m) => acc + m.lessons.length, 0);
              const proficientCount = pillar.modules.reduce((acc, m) => 
                acc + m.lessons.filter(l => {
                  const rec = effectiveMasteryRecords[l.lessonId];
                  return rec && (rec.isProficient || rec.status === 'PROFICIENT' || rec.status === 'MASTERED');
                }).length, 0);
              const percent = Math.round((proficientCount / totalLessons) * 100);

              return (
                <button
                  key={pillar.pillarId}
                  onClick={() => handleSelectPillar(pillar.pillarId)}
                  className={`p-4 rounded-2xl border text-left transition relative overflow-hidden flex flex-col justify-between ${
                    isSelected
                      ? 'bg-slate-900 border-emerald-500/50 shadow-lg shadow-emerald-500/10 ring-1 ring-emerald-500/40'
                      : 'bg-slate-900/60 border-slate-800 hover:border-slate-700 text-slate-300'
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between text-[11px] font-mono mb-1.5">
                      <span className={`font-bold px-2 py-0.5 rounded-full ${
                        isSelected ? 'bg-emerald-500/15 text-emerald-400' : 'bg-slate-800 text-slate-400'
                      }`}>
                        {pillar.bookInfluence}
                      </span>
                      <span className="text-slate-400">{proficientCount}/{totalLessons} ({percent}%)</span>
                    </div>
                    <h3 className="font-extrabold text-white text-base leading-snug">
                      {pillar.title}
                    </h3>
                    <p className="text-xs text-slate-400 mt-1 line-clamp-2">
                      {pillar.tagline} — {pillar.focusArea}
                    </p>
                  </div>

                  {/* Progress Bar */}
                  <div className="w-full bg-slate-800 rounded-full h-1.5 mt-3 overflow-hidden">
                    <div
                      className="bg-emerald-500 h-full transition-all duration-300"
                      style={{ width: `${percent}%` }}
                    />
                  </div>
                </button>
              );
            })}
          </div>

          {/* Main Pillar Layout: Sidebar + Content */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            {/* Left Sidebar: Modules & Lessons */}
            <div className="lg:col-span-4 space-y-4">
              <div className="bg-background-card border border-slate-800 rounded-2xl p-4 shadow-sm max-h-[750px] overflow-y-auto space-y-4">
                <div className="flex items-center justify-between border-b border-slate-800 pb-3">
                  <div>
                    <h4 className="text-xs font-mono font-bold text-white uppercase tracking-wider">
                      {activePillar.title}
                    </h4>
                    <p className="text-[11px] text-slate-400">
                      {activePillar.modules.length} Modules • {activePillar.modules.reduce((a, b) => a + b.lessons.length, 0)} Lessons
                    </p>
                  </div>
                  <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                    80% = Proficient
                  </span>
                </div>

                <div className="space-y-4">
                  {activePillar.modules.map((mod) => (
                    <div key={mod.moduleId} className="space-y-1.5">
                      <div className="flex items-center justify-between px-2 text-[11px] font-mono text-slate-400 font-semibold">
                        <span className="truncate pr-1">{mod.title}</span>
                        <span className="text-[10px] text-slate-500 flex-shrink-0">{mod.lessons.length}L</span>
                      </div>

                      <div className="space-y-1">
                        {mod.lessons.map((lesson) => {
                          const isSelected = lesson.lessonId === selectedCurriculumLessonId;
                          const isUnlocked = isLessonUnlockedForUser(
                            lesson.lessonId,
                            effectiveMasteryRecords,
                            allCurriculumLessonIdsOrdered
                          );
                          const mastery = effectiveMasteryRecords[lesson.lessonId];
                          const isMastered = mastery?.status === 'MASTERED' || mastery?.isMastered;
                          const isProficient = isMastered || mastery?.status === 'PROFICIENT' || mastery?.isProficient;

                          return (
                            <button
                              key={lesson.lessonId}
                              onClick={() => {
                                handleSelectCurriculumLesson(lesson.lessonId, activePillar.pillarId);
                              }}
                              className={`w-full text-left p-2.5 rounded-xl text-xs transition flex items-center justify-between border ${
                                isSelected
                                  ? 'bg-slate-800 text-white font-semibold border-trade-accent shadow-sm'
                                  : isUnlocked
                                  ? 'bg-slate-900/60 hover:bg-slate-800/80 text-slate-300 border-slate-800/80'
                                  : 'bg-slate-950/40 text-slate-600 border-slate-900 cursor-pointer'
                              }`}
                            >
                              <div className="flex items-center space-x-2.5 truncate pr-2">
                                {isMastered ? (
                                  <Award className="w-3.5 h-3.5 text-amber-400 flex-shrink-0" />
                                ) : isProficient ? (
                                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 flex-shrink-0" />
                                ) : !isUnlocked ? (
                                  <Lock className="w-3.5 h-3.5 text-slate-600 flex-shrink-0" />
                                ) : (
                                  <Unlock className="w-3.5 h-3.5 text-sky-400 flex-shrink-0" />
                                )}
                                <div className="truncate">
                                  <div className="truncate font-medium">{lesson.title}</div>
                                  <div className="text-[10px] text-slate-500 font-mono">
                                    {lesson.estimatedTimeMinutes}m • {lesson.difficulty}
                                  </div>
                                </div>
                              </div>

                              <div className="flex-shrink-0 text-[10px] font-mono">
                                {isMastered ? (
                                  <span className="text-amber-400 font-bold px-1.5 py-0.5 rounded bg-amber-500/10 border border-amber-500/30">
                                    ★ MASTERED
                                  </span>
                                ) : isProficient ? (
                                  <span className="text-emerald-400 font-bold px-1.5 py-0.5 rounded bg-emerald-500/10 border border-emerald-500/30">
                                    ✓ PROFICIENT
                                  </span>
                                ) : !isUnlocked ? (
                                  <span className="text-slate-600 px-1.5 py-0.5 rounded bg-slate-900 border border-slate-800">
                                    🔒 LOCKED
                                  </span>
                                ) : (
                                  <span className="text-sky-400 px-1.5 py-0.5 rounded bg-sky-500/10 border border-sky-500/30">
                                    ⚡ READY
                                  </span>
                                )}
                              </div>
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Pedagogical Guidance Box */}
              <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-4 text-xs space-y-2">
                <div className="flex items-center space-x-2 text-trade-accent font-bold font-mono">
                  <Sparkles className="w-4 h-4" />
                  <span>Progression Gate Architecture:</span>
                </div>
                <p className="text-slate-400 leading-relaxed">
                  Achieving <strong>Proficient (80%+)</strong> unlocks the subsequent lesson. <strong>Mastered (100% + Verification)</strong> grants skill-tree honor and never blocks progression.
                </p>
              </div>
            </div>

            {/* Right Main Content Pane */}
            <div className="lg:col-span-8">
              {selectedCurriculumLessonId === 'p1-m1-l01' ? (
                <div className="space-y-4">
                  <div className="p-3 bg-emerald-500/10 border border-emerald-500/30 rounded-2xl text-xs font-mono text-emerald-300 flex items-center justify-between">
                    <span>🌟 Lesson 1.1: Interactive Trading Basics Simulator Module Active</span>
                    <button
                      onClick={() => handleNextCurriculumLesson()}
                      className="px-2.5 py-1 rounded bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-[11px]"
                    >
                      Go to Lesson 1.2 →
                    </button>
                  </div>
                  <TradingBasicsModule
                    onOpenChartTraining={(scenarioId) => {
                      window.location.hash = `#training?scenario=${scenarioId || 'sc_beg_risk_reward_calc'}`;
                      window.dispatchEvent(new HashChangeEvent('hashchange'));
                    }}
                    onOpenPaperTrading={() => {
                      window.location.hash = '#simulator';
                      window.dispatchEvent(new HashChangeEvent('hashchange'));
                    }}
                    onNextLesson={() => {
                      handleNextCurriculumLesson();
                    }}
                  />
                </div>
              ) : (
                <CurriculumLessonView
                  key={activeCurriculumLesson.lessonId}
                  lesson={activeCurriculumLesson}
                  isUnlocked={isLessonUnlockedForUser(
                    activeCurriculumLesson.lessonId,
                    effectiveMasteryRecords,
                    allCurriculumLessonIdsOrdered
                  )}
                  onOpenChartTraining={(scenarioId) => {
                    window.location.hash = `#training?scenario=${scenarioId || activeCurriculumLesson.chartTrainingConfig?.scenarioId || 'sc_beg_risk_reward_calc'}`;
                    window.dispatchEvent(new HashChangeEvent('hashchange'));
                  }}
                  onOpenPaperTrading={() => {
                    window.location.hash = '#simulator';
                    window.dispatchEvent(new HashChangeEvent('hashchange'));
                  }}
                  onNextLesson={() => {
                    handleNextCurriculumLesson();
                  }}
                />
              )}
            </div>
          </div>
        </div>
      )}

      {/* ======================================================== */}
      {/* 1. 16-PART STRUCTURED MODULE LESSON (PRD V9.0 Section 2) */}
      {/* ======================================================== */}
      {activeTab === 'STRUCTURED_MODULE' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Left Navigation: Levels & Modules */}
          <div className="lg:col-span-4 space-y-4">
            <div className="bg-background-card border border-slate-800 rounded-2xl p-4 shadow-sm">
              <div className="flex items-center justify-between mb-3">
                <h3 className="text-xs font-mono font-bold text-slate-400 uppercase tracking-wider">
                  {t('learn_curriculum', 'Lessons Curriculum')}
                </h3>
                <span className="text-[10px] text-trade-green font-mono">
                  {activeLevel.progress}% {t('learn_completed', 'Complete')}
                </span>
              </div>

              <div className="space-y-2">
                {roadmap.map((lvl) => {
                  const isSelected = lvl.id === selectedLevelId;
                  const isLocked = !lvl.isUnlocked;
                  const localizedLvl = getLocalizedLevelInfo(lvl.levelNumber, lvl.title, lvl.description, language);

                  return (
                    <div key={lvl.id} className="space-y-1">
                      <button
                        onClick={() => {
                          if (!isLocked) {
                            setSelectedLevelId(lvl.id);
                            setSelectedModuleId(lvl.modules[0].id);
                            setSectionStep(1);
                            setIsMasteryPassed(false);
                            setTryChoice(null);
                            setQuickAnswer(null);
                          }
                        }}
                        className={`w-full flex items-center justify-between p-2.5 rounded-xl text-left text-xs font-mono transition ${
                          isLocked
                            ? 'text-slate-600 bg-slate-950/40 cursor-not-allowed'
                            : isSelected
                            ? 'bg-trade-accent text-white font-bold shadow-md'
                            : 'text-slate-300 hover:bg-slate-800'
                        }`}
                      >
                        <div className="flex items-center space-x-2">
                          <span>L{lvl.levelNumber}: {localizedLvl.title}</span>
                        </div>
                        <div className="flex items-center space-x-1.5">
                          {isLocked ? (
                            <Lock className="w-3.5 h-3.5 text-slate-600" />
                          ) : lvl.progress === 100 ? (
                            <CheckCircle2 className="w-3.5 h-3.5 text-trade-green" />
                          ) : (
                            <span className="text-[10px]">{lvl.progress}%</span>
                          )}
                        </div>
                      </button>

                      {isSelected && (
                        <div className="pl-3 space-y-1.5 pt-1.5">
                          {lvl.modules.map((mod) => {
                            const isModCompleted = mod.status === 'COMPLETED';
                            const isModLocked = mod.status === 'LOCKED';
                            const isModActive = selectedModuleId === mod.id;
                            const localizedMod = getLocalizedModuleMeta(mod.id, mod.title, mod.summary, language);

                            return (
                              <button
                                key={mod.id}
                                disabled={isModLocked}
                                onClick={() => {
                                  if (!isModLocked) {
                                    setSelectedModuleId(mod.id);
                                    setSectionStep(1);
                                    setIsMasteryPassed(false);
                                    setTryChoice(null);
                                    setQuickAnswer(null);
                                    setCompletionFeedback(null);
                                  }
                                }}
                                className={`w-full text-left p-2.5 rounded-xl text-[11px] transition flex items-center justify-between border ${
                                  isModLocked
                                    ? 'bg-slate-950/40 text-slate-600 border-slate-900 cursor-not-allowed'
                                    : isModActive
                                    ? 'bg-slate-800 text-white font-semibold border-trade-accent shadow-sm'
                                    : isModCompleted
                                    ? 'bg-emerald-950/20 text-emerald-300 hover:bg-emerald-900/30 border-emerald-900/40'
                                    : 'text-slate-300 hover:text-white hover:bg-slate-850 border-slate-800/80'
                                }`}
                              >
                                <div className="flex items-center space-x-2 truncate pr-2">
                                  {/* PRD V23.0 Section 3, 4, 10: Completed priority & clear icon */}
                                  {isModCompleted ? (
                                    <CheckCircle2 className="w-3.5 h-3.5 text-trade-green flex-shrink-0" />
                                  ) : isModLocked ? (
                                    <Lock className="w-3.5 h-3.5 text-slate-600 flex-shrink-0" />
                                  ) : (
                                    <Unlock className="w-3.5 h-3.5 text-sky-400 flex-shrink-0" />
                                  )}
                                  <span className="truncate">{localizedMod.title}</span>
                                </div>

                                <div className="flex-shrink-0 font-mono text-[10px]">
                                  {isModCompleted ? (
                                    <span className="text-emerald-400 font-bold px-1.5 py-0.5 rounded bg-emerald-500/10 border border-emerald-500/30">
                                      ✓
                                    </span>
                                  ) : isModLocked ? (
                                    <span className="text-slate-600 px-1.5 py-0.5 rounded bg-slate-900 border border-slate-800">
                                      🔒
                                    </span>
                                  ) : (
                                    <span className="text-sky-400 font-bold px-1.5 py-0.5 rounded bg-sky-500/10 border border-sky-500/30">
                                      🔓
                                    </span>
                                  )}
                                </div>
                              </button>
                            );
                          })}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Visual Analogy Pocket Card */}
            <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-4 text-xs space-y-2">
              <div className="flex items-center space-x-2 text-trade-accent font-bold font-mono">
                <Sparkles className="w-4 h-4" />
                <span>{t('learn_practicalContext', 'Practical Trading Context')}:</span>
              </div>
              <p className="text-slate-300 leading-relaxed">
                "{currentContent.realLifeExample.story}"
              </p>
            </div>
          </div>

          {/* Right Main Content: Upgraded 10-Stage Module for m1-1 or Fallback 16-Step */}
          <div className="lg:col-span-8 bg-background-card border border-slate-800 rounded-2xl p-6 shadow-xl flex flex-col justify-between min-h-[640px]">
            {selectedModuleId === 'm1-1' ? (
              <TradingBasicsModule
                onOpenChartTraining={(scenarioId) => {
                  window.location.hash = `#training?scenario=${scenarioId || 'sc_beg_risk_reward_calc'}`;
                  window.dispatchEvent(new HashChangeEvent('hashchange'));
                }}
                onOpenPaperTrading={() => {
                  window.location.hash = '#simulator';
                  window.dispatchEvent(new HashChangeEvent('hashchange'));
                }}
                onNextLesson={() => {
                  setSelectedModuleId('m1-2');
                  setSectionStep(1);
                }}
              />
            ) : (
              <>
                <div className="space-y-6">
                  {/* Module Header & Concept Word */}
              <div className="border-b border-slate-800 pb-4">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between text-xs font-mono mb-2 gap-2">
                  <div className="flex items-center space-x-2">
                    <span className="text-trade-accent font-bold">{t('learn_stepOf', `Step ${sectionStep} of 16`).replace('{step}', String(sectionStep))}</span>
                    <span className="text-slate-500">•</span>
                    <span className="text-slate-300 font-semibold truncate max-w-xs">
                      {getLocalizedModuleMeta(activeModuleMeta?.id || 'm1-1', activeModuleMeta?.title || '', activeModuleMeta?.summary || '', language).title}
                    </span>
                  </div>

                  <div className="flex items-center space-x-2 flex-shrink-0">
                    {activeModuleMeta?.status === 'COMPLETED' ? (
                      <span className="px-2.5 py-1 rounded-full bg-emerald-500/10 text-emerald-400 font-bold border border-emerald-500/30 flex items-center space-x-1.5 text-[11px] shadow-sm">
                        <CheckCircle2 className="w-3.5 h-3.5 text-trade-green" />
                        <span>✓ {t('learn_completed', 'COMPLETED')}</span>
                      </span>
                    ) : (
                      <span className="px-2.5 py-1 rounded-full bg-sky-500/10 text-sky-400 font-bold border border-sky-500/30 flex items-center space-x-1.5 text-[11px]">
                        <Unlock className="w-3.5 h-3.5 text-sky-400" />
                        <span>{t('learn_unlocked', 'UNLOCKED')}</span>
                      </span>
                    )}
                  </div>
                </div>

                {completionFeedback && (
                  <div className="mb-3 p-2.5 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-300 text-xs font-mono flex items-center space-x-2 animate-fadeIn">
                    <CheckCircle2 className="w-4 h-4 text-trade-green flex-shrink-0" />
                    <span>{completionFeedback}</span>
                  </div>
                )}

                {store.saveProgressError && (
                  <div className="mb-3 p-2.5 rounded-xl bg-rose-500/10 border border-rose-500/30 text-rose-300 text-xs font-mono flex items-center justify-between animate-fadeIn">
                    <span>⚠️ {store.saveProgressError}</span>
                    <button
                      onClick={handleConfirmMastery}
                      className="px-2 py-0.5 bg-rose-600 hover:bg-rose-500 text-white font-bold rounded text-[11px]"
                    >
                      Retry
                    </button>
                  </div>
                )}

                <h2 className="text-xl sm:text-2xl font-black text-white">
                  {currentContent.title}
                </h2>
                <div className="mt-2 inline-flex items-center space-x-2 px-3 py-1 rounded-lg bg-slate-900 border border-slate-800 text-xs font-mono">
                  <span className="text-slate-400">{t('learn_conceptWord', 'Technical Word')}:</span>
                  <span className="text-trade-green font-bold">{currentContent.conceptWord}</span>
                  <span className="text-slate-600">→</span>
                  <span className="text-sky-300 font-semibold">{currentContent.simpleMeaning}</span>
                </div>
              </div>

              {/* 16 SECTIONS SWITCHER (PRD V17.0 Section 2) */}
              {/* SECTION 1: WHAT YOU WILL LEARN */}
              {sectionStep === 1 && (
                <div className="space-y-4 animate-fadeIn">
                  <span className="text-xs font-mono text-trade-accent font-bold uppercase tracking-wider block">
                    1. What You Will Learn
                  </span>
                  <p className="text-base text-slate-200 leading-relaxed font-medium">
                    {currentContent.whatYouWillLearn}
                  </p>
                  <div className="p-4 bg-slate-900/90 border border-slate-800 rounded-xl text-xs text-slate-300 space-y-1">
                    <strong className="text-white block">By the end of this module, you will be able to:</strong>
                    <ul className="list-disc pl-4 space-y-1 text-slate-400">
                      <li>Explain this concept clearly and identify it on a real chart.</li>
                      <li>Find and mark it on a real trading chart.</li>
                      <li>Avoid the #1 common beginner mistake.</li>
                    </ul>
                  </div>
                </div>
              )}

              {/* SECTION 2: WHY IT MATTERS */}
              {sectionStep === 2 && (
                <div className="space-y-4 animate-fadeIn">
                  <span className="text-xs font-mono text-purple-400 font-bold uppercase tracking-wider block">
                    2. Why It Matters
                  </span>
                  <p className="text-sm sm:text-base text-slate-200 leading-relaxed">
                    {currentContent.whyItMatters}
                  </p>
                  <div className="p-4 bg-purple-500/10 border border-purple-500/20 rounded-xl text-xs text-purple-200">
                    💡 <strong>Pro Tip:</strong> Professional traders focus on knowing WHERE they are wrong before thinking about how much money they can make.
                  </div>
                </div>
              )}

              {/* SECTION 3: BEFORE YOU START */}
              {sectionStep === 3 && (
                <div className="space-y-4 animate-fadeIn">
                  <span className="text-xs font-mono text-sky-400 font-bold uppercase tracking-wider block">
                    3. Before You Start (Prerequisite)
                  </span>
                  <p className="text-sm text-slate-300 leading-relaxed">
                    {currentContent.beforeYouStart}
                  </p>
                  <div className="p-4 bg-slate-900 border border-slate-800 rounded-xl text-xs text-slate-300">
                    Zero financial degrees or advanced math required. If you can count from 1 to 10 and tell up from down, you can master this!
                  </div>
                </div>
              )}

              {/* SECTION 4: REAL-LIFE EXAMPLE */}
              {sectionStep === 4 && (
                <div className="space-y-4 animate-fadeIn">
                  <span className="text-xs font-mono text-amber-400 font-bold uppercase tracking-wider block">
                    4. Real-Life Example
                  </span>
                  <h3 className="text-lg font-bold text-white">{currentContent.realLifeExample.headline}</h3>
                  <div className="p-5 bg-gradient-to-r from-amber-500/15 via-slate-900 to-slate-900 border border-amber-500/30 rounded-2xl text-xs sm:text-sm text-amber-100 leading-relaxed space-y-2">
                    <p>{currentContent.realLifeExample.story}</p>
                  </div>
                </div>
              )}

              {/* SECTION 5: SIMPLE EXPLANATION */}
              {sectionStep === 5 && (
                <div className="space-y-4 animate-fadeIn">
                  <span className="text-xs font-mono text-trade-green font-bold uppercase tracking-wider block">
                    5. Simple Explanation
                  </span>
                  <div className="space-y-2.5">
                    {currentContent.simpleExplanation.map((line, idx) => (
                      <div key={idx} className="p-3.5 bg-slate-900 border border-slate-800 rounded-xl text-xs sm:text-sm text-slate-200 flex items-start space-x-3">
                        <span className="w-5 h-5 rounded-full bg-trade-green/20 text-trade-green flex items-center justify-center font-bold text-xs flex-shrink-0 mt-0.5">
                          {idx + 1}
                        </span>
                        <span className="leading-relaxed">{line}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* SECTION 6: VISUAL CONCEPT DIAGRAM (PLAYABLE DEMO) (PRD V11.0 Section 1, 3, 6) */}
              {sectionStep === 6 && (
                <div className="space-y-4 animate-fadeIn">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div>
                      <span className="text-xs font-mono text-sky-400 font-bold uppercase tracking-wider block">
                        6. Visual Concept Diagram (Playable Step-by-Step)
                      </span>
                      <p className="text-xs text-slate-400 mt-0.5">
                        Watch how the market develops swing-by-swing. Tap <strong>Play</strong>, <strong>Pause</strong>, or <strong>Step</strong> to inspect each candle!
                      </p>
                    </div>

                    <button
                      onClick={() => setShowChartHighlight(!showChartHighlight)}
                      className="px-2.5 py-1 rounded bg-slate-800 text-[11px] font-mono text-trade-green border border-slate-700"
                    >
                      {showChartHighlight ? 'Hide Visual Aids' : 'Show Visual Aids'}
                    </button>
                  </div>

                  <InteractivePlayableConceptChart
                    candles={getModuleDeterministicCandles(selectedModuleId)}
                    swings={currentContent.swings}
                    title={`${currentContent.conceptWord}: Visual Demonstration`}
                    mode="DEMO"
                    height={280}
                  />

                  {showChartHighlight && currentContent.chartZoneLabel && (
                    <div className="p-3 bg-trade-green/10 border border-trade-green/20 rounded-xl text-xs text-trade-green font-mono flex items-center space-x-2">
                      <Eye className="w-4 h-4 flex-shrink-0" />
                      <span><strong>Key Concept Zone:</strong> {currentContent.chartZoneLabel}</span>
                    </div>
                  )}
                </div>
              )}

              {/* SECTION 7: INTERACTIVE CHART EXAMPLE (PREDICT & DISCOVER HH/HL/LH/LL) (PRD V11.0 Section 4, 5, 8) */}
              {sectionStep === 7 && (
                <div className="space-y-4 animate-fadeIn">
                  <div>
                    <span className="text-xs font-mono text-emerald-400 font-bold uppercase tracking-wider block">
                      7. Interactive Chart Practice (Identify HH / HL / LH / LL)
                    </span>
                    <p className="text-xs text-slate-400 mt-0.5">
                      Future candles are hidden! Click <strong>Play</strong>. When a swing point forms, the chart will pause. Predict the structure to earn mastery XP!
                    </p>
                  </div>

                  <InteractivePlayableConceptChart
                    candles={getModuleDeterministicCandles(selectedModuleId)}
                    swings={currentContent.swings}
                    title={`${currentContent.conceptWord}: Predict & Mark Swings`}
                    mode="PRACTICE"
                    height={300}
                    onMasteryEarned={(pts) => {
                      store.completeModule(selectedModuleId);
                    }}
                  />
                </div>
              )}

              {/* SECTION 8: STEP-BY-STEP */}
              {sectionStep === 8 && (
                <div className="space-y-4 animate-fadeIn">
                  <span className="text-xs font-mono text-trade-accent font-bold uppercase tracking-wider block">
                    8. Step-by-Step Action Plan
                  </span>
                  <div className="space-y-2">
                    {currentContent.stepByStep.map((step, idx) => (
                      <div key={idx} className="p-3 bg-slate-900 border border-slate-800 rounded-xl text-xs text-slate-200 flex items-center space-x-3">
                        <span className="w-6 h-6 rounded-lg bg-trade-accent text-white flex items-center justify-center font-bold text-xs flex-shrink-0">
                          {idx + 1}
                        </span>
                        <span>{step}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* SECTION 9: TRY IT YOURSELF */}
              {sectionStep === 9 && (
                <div className="space-y-4 animate-fadeIn">
                  <span className="text-xs font-mono text-amber-400 font-bold uppercase tracking-wider block">
                    9. Try It Yourself
                  </span>
                  <h3 className="text-sm font-bold text-white">
                    {currentContent.tryItYourself.instruction}
                  </h3>
                  <div className="space-y-2.5">
                    {currentContent.tryItYourself.options.map((opt) => (
                      <button
                        key={opt.id}
                        onClick={() => setTryChoice(opt.id)}
                        className={`w-full p-3.5 rounded-xl border text-left text-xs transition ${
                          tryChoice === opt.id
                            ? opt.isCorrect
                              ? 'bg-emerald-500/20 border-emerald-500 text-white font-bold'
                              : 'bg-rose-500/20 border-rose-500 text-white font-bold'
                            : 'bg-slate-900 border-slate-800 text-slate-300 hover:border-slate-700'
                        }`}
                      >
                        <div className="flex justify-between items-center">
                          <span>{opt.label}</span>
                          {tryChoice === opt.id && (
                            <span className="text-[10px] font-mono">{opt.isCorrect ? '✓ Correct' : '✗ Try again'}</span>
                          )}
                        </div>
                        {tryChoice === opt.id && (
                          <p className="mt-1.5 text-[11px] text-slate-300 font-normal">{opt.feedback}</p>
                        )}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* SECTION 10: QUICK QUESTION */}
              {sectionStep === 10 && (
                <div className="space-y-4 animate-fadeIn">
                  <span className="text-xs font-mono text-purple-400 font-bold uppercase tracking-wider block">
                    10. Quick Knowledge Check
                  </span>
                  <h3 className="text-sm font-bold text-white">
                    {currentContent.quickQuestion.question}
                  </h3>
                  <div className="space-y-2.5">
                    {currentContent.quickQuestion.options.map((opt, idx) => (
                      <button
                        key={idx}
                        onClick={() => setQuickAnswer(idx)}
                        className={`w-full p-3.5 rounded-xl border text-left text-xs transition ${
                          quickAnswer === idx
                            ? opt.correct
                              ? 'bg-emerald-500/20 border-emerald-500 text-white font-bold'
                              : 'bg-rose-500/20 border-rose-500 text-white font-bold'
                            : 'bg-slate-900 border-slate-800 text-slate-300 hover:border-slate-700'
                        }`}
                      >
                        <div>{opt.text}</div>
                        {quickAnswer === idx && (
                          <p className="mt-1.5 text-[11px] text-slate-300 font-normal">{opt.explanation}</p>
                        )}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* SECTION 11: COMMON MISTAKE */}
              {sectionStep === 11 && (
                <div className="space-y-4 animate-fadeIn">
                  <span className="text-xs font-mono text-rose-400 font-bold uppercase tracking-wider block">
                    11. Common Beginner Mistake
                  </span>
                  <div className="p-5 bg-rose-500/10 border border-rose-500/20 rounded-2xl space-y-3">
                    <h3 className="text-base font-bold text-rose-300">
                      ⚠️ {currentContent.commonMistake.mistakeTitle}
                    </h3>
                    <p className="text-xs text-slate-300 leading-relaxed">
                      {currentContent.commonMistake.description}
                    </p>
                    <div className="p-3 bg-slate-950/60 rounded-xl text-xs text-trade-green font-mono">
                      ✓ Fix Advice: {currentContent.commonMistake.fixAdvice}
                    </div>
                  </div>
                </div>
              )}

              {/* SECTION 12: MINI CHALLENGE */}
              {sectionStep === 12 && (
                <div className="space-y-4 animate-fadeIn">
                  <span className="text-xs font-mono text-amber-400 font-bold uppercase tracking-wider block">
                    12. Mini Challenge Scenario
                  </span>
                  <div className="p-4 bg-slate-900 rounded-xl border border-slate-800 text-xs text-slate-200">
                    <strong>Situation:</strong> {currentContent.miniChallenge.scenario}
                  </div>
                  <h4 className="text-sm font-bold text-white">{currentContent.miniChallenge.question}</h4>
                  <div className="space-y-2">
                    {currentContent.miniChallenge.choices.map((choice, idx) => (
                      <button
                        key={idx}
                        onClick={() => setMiniChallengeChoice(idx)}
                        className={`w-full p-3 rounded-xl border text-left text-xs transition ${
                          miniChallengeChoice === idx
                            ? choice.correct
                              ? 'bg-emerald-500/20 border-emerald-500 text-white font-bold'
                              : 'bg-rose-500/20 border-rose-500 text-white font-bold'
                            : 'bg-slate-900 border-slate-800 text-slate-300 hover:border-slate-700'
                        }`}
                      >
                        <div>{choice.text}</div>
                        {miniChallengeChoice === idx && (
                          <p className="mt-1 text-[11px] text-slate-300 font-normal">{choice.feedback}</p>
                        )}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* SECTION 13: EXPLAIN IT BACK */}
              {sectionStep === 13 && (
                <div className="space-y-4 animate-fadeIn">
                  <span className="text-xs font-mono text-purple-400 font-bold uppercase tracking-wider block">
                    13. Explain It Back (Teaching Test)
                  </span>
                  <h3 className="text-sm font-bold text-white">
                    {currentContent.explainItBack.prompt}
                  </h3>
                  <div className="space-y-2.5">
                    {currentContent.explainItBack.options.map((opt, idx) => (
                      <button
                        key={idx}
                        onClick={() => setExplainBackChoice(idx)}
                        className={`w-full p-3.5 rounded-xl border text-left text-xs transition ${
                          explainBackChoice === idx
                            ? opt.isBest
                              ? 'bg-purple-500/20 border-purple-500 text-white font-bold'
                              : 'bg-slate-850 border-slate-700 text-slate-400'
                            : 'bg-slate-900 border-slate-800 text-slate-300 hover:border-slate-700'
                        }`}
                      >
                        <div>"{opt.text}"</div>
                        {explainBackChoice === idx && (
                          <p className="mt-1.5 text-[11px] text-purple-300 font-mono">{opt.comment}</p>
                        )}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* SECTION 14: SUMMARY */}
              {sectionStep === 14 && (
                <div className="space-y-4 animate-fadeIn">
                  <span className="text-xs font-mono text-trade-accent font-bold uppercase tracking-wider block">
                    14. Quick Summary (Golden Rules)
                  </span>
                  <div className="space-y-2">
                    {currentContent.summaryPoints.map((pt, idx) => (
                      <div key={idx} className="p-3 bg-slate-900 border border-slate-800 rounded-xl text-xs text-slate-200 flex items-center space-x-2.5">
                        <CheckCircle2 className="w-4 h-4 text-trade-green flex-shrink-0" />
                        <span>{pt}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* SECTION 15: MASTERY CHECK */}
              {sectionStep === 15 && (
                <div className="space-y-4 animate-fadeIn">
                  <span className="text-xs font-mono text-trade-green font-bold uppercase tracking-wider block">
                    15. Mastery Check (Unlock Module Progress)
                  </span>
                  <h3 className="text-sm font-bold text-white">
                    {currentContent.masteryCheck.question}
                  </h3>
                  <div className="space-y-2.5">
                    {currentContent.masteryCheck.options.map((opt, idx) => (
                      <button
                        key={idx}
                        onClick={() => setMasteryAnswer(idx)}
                        className={`w-full p-3.5 rounded-xl border text-left text-xs transition ${
                          masteryAnswer === idx
                            ? opt.correct
                              ? 'bg-emerald-500/20 border-emerald-500 text-white font-bold'
                              : 'bg-rose-500/20 border-rose-500 text-white font-bold'
                            : 'bg-slate-900 border-slate-800 text-slate-300 hover:border-slate-700'
                        }`}
                      >
                        {opt.text}
                      </button>
                    ))}
                  </div>

                  {masteryAnswer !== null && currentContent.masteryCheck.options[masteryAnswer].correct && (
                    <div className="pt-2 animate-fadeIn space-y-2">
                      <button
                        disabled={store.isSavingProgress}
                        onClick={handleConfirmMastery}
                        className="w-full py-3.5 rounded-xl font-bold bg-trade-green hover:bg-emerald-500 text-slate-950 font-mono text-xs transition shadow-lg shadow-emerald-500/20 flex items-center justify-center space-x-2 disabled:opacity-50"
                      >
                        {store.isSavingProgress ? (
                          <>
                            <RefreshCw className="w-4 h-4 animate-spin" />
                            <span>SAVING PROGRESS TO DATABASE...</span>
                          </>
                        ) : activeModuleMeta?.status === 'COMPLETED' ? (
                          <>
                            <CheckCircle2 className="w-4 h-4" />
                            <span>✓ LESSON COMPLETED (+100 XP)</span>
                          </>
                        ) : (
                          <>
                            <Award className="w-4 h-4" />
                            <span>★ VERIFY MASTERY & COMPLETE LESSON (+100 XP)</span>
                          </>
                        )}
                      </button>
                    </div>
                  )}
                </div>
              )}

              {/* SECTION 16: NEXT STEP */}
              {sectionStep === 16 && (
                <div className="space-y-4 animate-fadeIn text-center py-6">
                  <div className="w-14 h-14 rounded-2xl bg-trade-accent/20 border border-trade-accent/30 flex items-center justify-center text-trade-accent mx-auto">
                    <Award className="w-7 h-7" />
                  </div>
                  <h3 className="text-2xl font-black text-white">
                    {currentContent.nextStep.title}
                  </h3>
                  <p className="text-xs text-slate-300 max-w-md mx-auto">
                    {currentContent.nextStep.description}
                  </p>
                  <button
                    disabled={store.isSavingProgress}
                    onClick={async () => {
                      if (activeModuleMeta?.status !== 'COMPLETED') {
                        await store.completeLesson(selectedModuleId);
                      }
                      setSectionStep(1);
                      // Move to next module across entire curriculum
                      const allCurriculum = getAllCurriculumLessonIds();
                      const currIdx = allCurriculum.findIndex(l => l.lessonId === selectedModuleId);
                      if (currIdx >= 0 && currIdx < allCurriculum.length - 1) {
                        const next = allCurriculum[currIdx + 1];
                        setSelectedLevelId(next.levelId);
                        setSelectedModuleId(next.lessonId);
                        setIsMasteryPassed(false);
                        setTryChoice(null);
                        setQuickAnswer(null);
                        setCompletionFeedback(null);
                      }
                    }}
                    className="px-6 py-2.5 rounded-xl bg-trade-accent hover:bg-blue-500 text-white font-bold text-xs font-mono transition shadow-md flex items-center space-x-2 mx-auto"
                  >
                    <span>Proceed to Next Lesson →</span>
                  </button>
                </div>
              )}
            </div>

            {/* Bottom 16-Step Controls */}
            <div className="flex items-center justify-between pt-6 border-t border-slate-800 text-xs font-mono">
              <button
                disabled={sectionStep === 1}
                onClick={() => setSectionStep(prev => Math.max(1, prev - 1))}
                className="px-4 py-2 rounded-xl bg-slate-900 border border-slate-800 text-slate-400 hover:text-white disabled:opacity-40 disabled:cursor-not-allowed flex items-center space-x-1.5"
              >
                <ArrowLeft className="w-3.5 h-3.5" />
                <span>{t('common_previous', 'PREVIOUS')}</span>
              </button>

              <div className="hidden sm:flex items-center space-x-1">
                {Array.from({ length: 16 }, (_, i) => i + 1).map(stepNum => (
                  <button
                    key={stepNum}
                    onClick={() => setSectionStep(stepNum)}
                    className={`w-5 h-5 rounded-full text-[10px] flex items-center justify-center font-bold transition ${
                      sectionStep === stepNum
                        ? 'bg-trade-green text-slate-950'
                        : stepNum < sectionStep
                        ? 'bg-slate-800 text-trade-green'
                        : 'bg-slate-900 text-slate-600'
                    }`}
                  >
                    {stepNum}
                  </button>
                ))}
              </div>

              <button
                disabled={sectionStep === 16}
                onClick={() => setSectionStep(prev => Math.min(16, prev + 1))}
                className="px-4 py-2 rounded-xl bg-trade-accent hover:bg-blue-500 text-white font-bold disabled:opacity-40 disabled:cursor-not-allowed flex items-center space-x-1.5"
              >
                <span>{t('common_next', 'NEXT STEP')}</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
              </>
            )}
          </div>
        </div>
      )}

      {/* ======================================================== */}
      {/* 2. SORT IT! (PRD V9.0 Section 12)                        */}
      {/* ======================================================== */}
      {activeTab === 'SORT_IT' && (
        <div className="bg-background-card border border-slate-800 rounded-2xl p-6 shadow-xl space-y-6 animate-fadeIn">
          <div className="flex justify-between items-center border-b border-slate-800 pb-4">
            <div>
              <span className="text-[10px] text-trade-green font-mono uppercase font-bold tracking-wider">
                Interactive Classification Game
              </span>
              <h2 className="text-xl font-bold text-white mt-0.5">
                Sort It! (Card {sortActiveCardIndex + 1} of {sortItCards.length})
              </h2>
            </div>
            <div className="text-xs font-mono text-trade-green font-bold bg-emerald-500/10 border border-emerald-500/20 px-3 py-1 rounded-lg">
              Score: {sortScore} pts
            </div>
          </div>

          <div className="max-w-xl mx-auto space-y-6 text-center py-4">
            <div className="p-8 bg-slate-900 border-2 border-dashed border-slate-700 rounded-2xl text-lg sm:text-xl font-bold text-white shadow-lg">
              "{sortItCards[sortActiveCardIndex].title}"
            </div>

            <p className="text-xs text-slate-400">
              Which market direction does this card belong to? Tap a bucket below:
            </p>

            <div className="grid grid-cols-3 gap-3 font-mono text-xs">
              <button
                onClick={() => handleSortChoice('UPTREND')}
                className="p-4 rounded-xl bg-emerald-500/15 border border-emerald-500/30 text-emerald-300 font-bold hover:bg-emerald-500/25 transition"
              >
                ▲ UPTREND
              </button>
              <button
                onClick={() => handleSortChoice('DOWNTREND')}
                className="p-4 rounded-xl bg-rose-500/15 border border-rose-500/30 text-rose-300 font-bold hover:bg-rose-500/25 transition"
              >
                ▼ DOWNTREND
              </button>
              <button
                onClick={() => handleSortChoice('SIDEWAYS')}
                className="p-4 rounded-xl bg-sky-500/15 border border-sky-500/30 text-sky-300 font-bold hover:bg-sky-500/25 transition"
              >
                ◀▶ SIDEWAYS
              </button>
            </div>

            {sortFeedback && (
              <div className="p-3 bg-slate-900 border border-slate-800 rounded-xl text-xs font-mono text-trade-green animate-fadeIn">
                {sortFeedback}
              </div>
            )}
          </div>
        </div>
      )}

      {/* ======================================================== */}
      {/* 3. FIX IT! (PRD V9.0 Section 12)                         */}
      {/* ======================================================== */}
      {activeTab === 'FIX_IT' && (
        <div className="bg-background-card border border-slate-800 rounded-2xl p-6 shadow-xl space-y-6 animate-fadeIn font-mono text-xs">
          <div className="border-b border-slate-800 pb-4">
            <span className="text-[10px] text-amber-400 uppercase font-bold tracking-wider">
              Interactive Risk Repair
            </span>
            <h2 className="text-xl font-bold text-white mt-0.5">
              Fix It: Repair the Dangerous Micro-Stop Loss
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            <div className="lg:col-span-7 bg-slate-950 p-4 rounded-xl border border-slate-800 space-y-2">
              <div className="flex justify-between text-slate-400">
                <span>NIFTY 50 (5m) Repair Zone</span>
                <span className={fixedStopLoss <= 24310 ? 'text-trade-green' : 'text-rose-400'}>
                  {fixedStopLoss <= 24310 ? '✓ Safe Invalidation' : '⚠ Dangerously Inside Noise'}
                </span>
              </div>
              <CandlestickChart
                candles={moduleCandles}
                symbol="NIFTY 50"
                timeframe="5m"
                height={260}
                entryLine={24350}
                stopLine={fixedStopLoss}
                targetLine={24450}
                showVolume={false}
              />
            </div>

            <div className="lg:col-span-5 space-y-4 flex flex-col justify-between">
              <div className="space-y-3">
                <p className="text-slate-300 font-sans">
                  The beginner trader placed their Stop Loss at <strong>₹{fixedStopLoss}</strong> (only 5 pts from entry), right in the middle of normal 1-minute noise!
                </p>
                <label className="text-slate-400 block">
                  Drag slider to place stop safely below the swing pivot (₹24,310):
                </label>
                <input
                  type="range"
                  min={24300}
                  max={24345}
                  value={fixedStopLoss}
                  onChange={(e) => setFixedStopLoss(Number(e.target.value))}
                  className="w-full accent-emerald-500"
                />
                <div className="flex justify-between text-slate-400 text-[11px]">
                  <span>Pivot Support: ₹24,310</span>
                  <span className="text-white font-bold">Selected Stop: ₹{fixedStopLoss}</span>
                </div>
              </div>

              <div>
                {fixedStopLoss <= 24310 ? (
                  <div className="p-3 bg-emerald-500/15 border border-emerald-500/30 rounded-xl text-emerald-300">
                    ✓ Fixed! The stop is now protected below the structural swing low floor.
                  </div>
                ) : (
                  <div className="p-3 bg-rose-500/15 border border-rose-500/30 rounded-xl text-rose-300">
                    ⚠ Too tight! Move the slider further left below ₹24,310.
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ======================================================== */}
      {/* 4. NEXT CANDLE PREDICTION (PRD V9.0 Section 12)          */}
      {/* ======================================================== */}
      {activeTab === 'NEXT_CANDLE' && (
        <div className="bg-background-card border border-slate-800 rounded-2xl p-6 shadow-xl space-y-6 animate-fadeIn font-mono text-xs">
          <div className="border-b border-slate-800 pb-4 flex justify-between items-center">
            <div>
              <span className="text-[10px] text-purple-400 uppercase font-bold tracking-wider">
                Hidden Candle Game
              </span>
              <h2 className="text-xl font-bold text-white mt-0.5">
                Next Candle: Predict the Market Reaction
              </h2>
            </div>
            <div className="text-slate-400">
              Hidden: <strong className="text-purple-400">{nextCandleHidden.length - nextCandleRevealedCount} bars</strong>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            <div className="lg:col-span-7 bg-slate-950 p-4 rounded-xl border border-slate-800 space-y-3">
              <CandlestickChart
                candles={[...nextCandleVisible, ...nextCandleHidden.slice(0, nextCandleRevealedCount)]}
                symbol="NIFTY 50"
                timeframe="5m"
                height={260}
                showVolume={true}
              />
              <div className="flex items-center justify-between pt-2 border-t border-slate-800">
                <div className="flex items-center space-x-2">
                  <button
                    onClick={() => setNextCandleIsPlaying(!nextCandleIsPlaying)}
                    className="px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-white font-bold flex items-center space-x-1"
                  >
                    {nextCandleIsPlaying ? <Pause className="w-3.5 h-3.5 text-amber-400" /> : <Play className="w-3.5 h-3.5 text-trade-green" />}
                    <span>{nextCandleIsPlaying ? 'Pause' : 'Play Reveal'}</span>
                  </button>
                  <button
                    onClick={() => setNextCandleRevealedCount(prev => Math.min(nextCandleHidden.length, prev + 1))}
                    className="px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300"
                  >
                    Step +1 &gt;
                  </button>
                </div>
                <button
                  onClick={() => {
                    setNextCandleRevealedCount(0);
                    setNextCandleIsPlaying(false);
                  }}
                  className="text-slate-500 hover:text-slate-300 flex items-center space-x-1"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>Reset</span>
                </button>
              </div>
            </div>

            <div className="lg:col-span-5 space-y-4 flex flex-col justify-between">
              <div>
                <p className="text-slate-300 font-sans mb-3">
                  Price has compressed at the floor for 3 candles with small bodies. What do you expect next?
                </p>
                <div className="space-y-2">
                  {[
                    { id: 'BOUNCE', label: 'Green Bounce Off the Floor', desc: 'Buyers defend the floor' },
                    { id: 'BREAKDOWN', label: 'Red Breakdown Through Floor', desc: 'Sellers smash through the floor' }
                  ].map((p) => (
                    <button
                      key={p.id}
                      onClick={() => setNextCandlePrediction(p.id)}
                      className={`w-full p-3 rounded-xl border text-left transition ${
                        nextCandlePrediction === p.id
                          ? 'bg-purple-500/20 border-purple-500 text-white font-bold'
                          : 'bg-slate-900 border-slate-800 text-slate-300 hover:border-slate-700'
                      }`}
                    >
                      <span className="block font-bold">{p.label}</span>
                      <span className="text-[10px] text-slate-500 font-sans">{p.desc}</span>
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <button
                  disabled={!nextCandlePrediction}
                  onClick={() => setNextCandleIsPlaying(true)}
                  className="w-full py-2.5 rounded-xl font-bold bg-purple-600 hover:bg-purple-500 text-white transition disabled:opacity-40"
                >
                  Lock In Prediction & Reveal Future
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* CELEBRATION MODAL ON GENUINE MASTERY (PRD Section 14) */}
      {showCelebrationModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-md animate-fadeIn">
          <div className="relative w-full max-w-md bg-background-card border border-slate-800 rounded-3xl p-6 text-center space-y-4 shadow-2xl">
            <div className="w-16 h-16 rounded-3xl bg-emerald-500/20 border border-emerald-500/30 flex items-center justify-center text-trade-green mx-auto">
              <Award className="w-9 h-9" />
            </div>
            <div>
              <span className="text-xs font-mono text-trade-green uppercase font-bold tracking-wider">
                Module Verified & Mastered!
              </span>
              <h3 className="text-2xl font-black text-white mt-1">
                Congratulations, {userName}!
              </h3>
              <p className="text-xs text-slate-300 mt-2 leading-relaxed">
                You demonstrated solid practical understanding of <strong>{currentContent.title}</strong>. Your roadmap progress has genuinely increased!
              </p>
            </div>
            <div className="p-3 bg-slate-900 border border-slate-800 rounded-2xl text-xs font-mono text-amber-300 flex justify-around">
              <span>XP Earned: +100 XP</span>
              <span>•</span>
              <span>Next Lesson Unlocked ✓</span>
            </div>
            <button
              onClick={() => {
                setShowCelebrationModal(false);
                setSectionStep(16);
              }}
              className="w-full py-3 rounded-2xl bg-trade-green hover:bg-emerald-500 text-slate-950 font-bold font-mono text-xs transition"
            >
              CONTINUE JOURNEY
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

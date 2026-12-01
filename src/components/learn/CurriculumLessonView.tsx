import React, { useState, useRef, useEffect } from 'react';
import {
  CheckCircle2,
  AlertCircle,
  ArrowRight,
  ArrowLeft,
  RotateCcw,
  Award,
  ShieldCheck,
  Zap,
  Target,
  Clock,
  Sparkles,
  HelpCircle,
  BookOpen,
  Eye,
  Crosshair,
  FileCode2,
  Lock,
  ChevronRight
} from 'lucide-react';
import { CurriculumLesson, MasteryStatus } from '../../types/curriculum';
import { useTradeStore } from '../../store/tradeStore';
import { evaluateAndSaveLessonMastery } from '../../services/masteryService';
import { InteractiveLearningEngine } from './InteractiveLearningEngine';

export interface CurriculumLessonViewProps {
  lesson: CurriculumLesson;
  onOpenChartTraining?: (scenarioId?: string) => void;
  onOpenPaperTrading?: () => void;
  onNextLesson?: () => void;
  isUnlocked?: boolean;
}

export const CurriculumLessonView: React.FC<CurriculumLessonViewProps> = ({
  lesson,
  onOpenChartTraining,
  onOpenPaperTrading,
  onNextLesson,
  isUnlocked = true
}) => {
  const store = useTradeStore();
  const userId = store.user?.id || 'guest_trader';
  const cardRef = useRef<HTMLDivElement>(null);

  const isLessonCompleted = Boolean(
    store.userLessonProgress?.[lesson.lessonId]?.status === 'COMPLETED' ||
    (store.userLessonProgress?.[lesson.lessonId]?.progressPercent && store.userLessonProgress?.[lesson.lessonId]?.progressPercent! >= 80)
  );

  const savedLearningState = store.getActiveLearningState?.();
  const savedStep = savedLearningState?.stepByLesson?.[lesson.lessonId] || 1;
  const savedMcqAnswers = savedLearningState?.mcqAnswersByLesson?.[lesson.lessonId] || {};
  const savedChecklist = savedLearningState?.checklistByLesson?.[lesson.lessonId] || {};

  // Active step inside the 7-step pedagogical loop:
  // 1: Objective & Why It Matters
  // 2: Simple & Technical Explanations
  // 3: Visual / Real-World Scenario
  // 4: Guided Practice / Activity
  // 5: Validated MCQs
  // 6: Common Misconceptions & Traps
  // 7: Mastery Verification
  const [activeStep, setActiveStep] = useState<number>(() => {
    return (savedStep >= 1 && savedStep <= 7) ? savedStep : 1;
  });

  // MCQ state: questionId -> selectedOptionId
  const [mcqAnswers, setMcqAnswers] = useState<Record<string, string>>(() => savedMcqAnswers);
  const [mcqSubmitted, setMcqSubmitted] = useState<boolean>(() => isLessonCompleted);
  const [mcqScorePercent, setMcqScorePercent] = useState<number>(() => isLessonCompleted ? 100 : 0);

  // Process checklist verification
  const [checklistItems, setChecklistItems] = useState({
    objectiveReviewed: Boolean(savedChecklist.objectiveReviewed || isLessonCompleted),
    conceptUnderstood: Boolean(savedChecklist.conceptUnderstood || isLessonCompleted),
    practiceAttempted: Boolean(savedChecklist.practiceAttempted || isLessonCompleted),
    mcqValidated: Boolean(savedChecklist.mcqValidated || isLessonCompleted)
  });

  // Mastery result state
  const [isSubmittingMastery, setIsSubmittingMastery] = useState(false);
  const [masteryResult, setMasteryResult] = useState<{
    status: MasteryStatus;
    isProficient: boolean;
    isMastered: boolean;
  } | null>(() => {
    if (isLessonCompleted) {
      return {
        status: 'PROFICIENT',
        isProficient: true,
        isMastered: false
      };
    }
    return null;
  });

  // Smooth scroll positioning on lesson change
  useEffect(() => {
    if (cardRef.current) {
      const rect = cardRef.current.getBoundingClientRect();
      if (rect.top < 0 || rect.top > 300) {
        cardRef.current.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }
  }, [lesson.lessonId]);

  const handleStepChange = (newStep: number) => {
    const clamped = Math.max(1, Math.min(7, newStep));
    setActiveStep(clamped);
    const currentByLesson = store.getActiveLearningState?.()?.stepByLesson || {};
    store.updateActiveLearningState?.({
      stepByLesson: { ...currentByLesson, [lesson.lessonId]: clamped }
    });
    // Anchor to content without jumping up to document top
    if (cardRef.current) {
      const rect = cardRef.current.getBoundingClientRect();
      if (rect.top < 60) {
        cardRef.current.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }
  };

  const handleSelectOption = (questionId: string, optionId: string) => {
    if (mcqSubmitted) return;
    const updated = { ...mcqAnswers, [questionId]: optionId };
    setMcqAnswers(updated);
    const currentAnswersByLesson = store.getActiveLearningState?.()?.mcqAnswersByLesson || {};
    store.updateActiveLearningState?.({
      mcqAnswersByLesson: { ...currentAnswersByLesson, [lesson.lessonId]: updated }
    });
  };

  const handleChecklistToggle = (field: 'objectiveReviewed' | 'conceptUnderstood' | 'practiceAttempted' | 'mcqValidated', value: boolean) => {
    const updated = { ...checklistItems, [field]: value };
    setChecklistItems(updated);
    const currentChecklists = store.getActiveLearningState?.()?.checklistByLesson || {};
    store.updateActiveLearningState?.({
      checklistByLesson: { ...currentChecklists, [lesson.lessonId]: updated }
    });
  };

  const handleSubmitQuiz = () => {
    const questions = lesson.mcqs || [];
    if (questions.length === 0) return;

    let correctCount = 0;
    questions.forEach(q => {
      if (mcqAnswers[q.id] === q.correctOptionId) {
        correctCount++;
      }
    });

    const score = Math.round((correctCount / questions.length) * 100);
    setMcqScorePercent(score);
    setMcqSubmitted(true);
    const updatedChecklist = { ...checklistItems, mcqValidated: true };
    setChecklistItems(updatedChecklist);
    const currentChecklists = store.getActiveLearningState?.()?.checklistByLesson || {};
    store.updateActiveLearningState?.({
      checklistByLesson: { ...currentChecklists, [lesson.lessonId]: updatedChecklist }
    });
  };

  const handleVerifyMastery = async () => {
    setIsSubmittingMastery(true);
    try {
      const allChecklistPassed = Object.values(checklistItems).every(Boolean);
      const res = await evaluateAndSaveLessonMastery({
        userId,
        lessonId: lesson.lessonId,
        mcqScorePercent: mcqSubmitted ? mcqScorePercent : 100,
        chartScorePercent: 90,
        processChecklistPassed: allChecklistPassed
      });

      setMasteryResult({
        status: res.status,
        isProficient: res.isProficient,
        isMastered: res.isMastered
      });

      // Update local tradeStore & persist to Supabase
      if (res.isProficient) {
        await store.completeLesson(lesson.lessonId);
      } else {
        store.userLessonProgress[lesson.lessonId] = {
          id: `ulp_${lesson.lessonId}`,
          userId,
          lessonId: lesson.lessonId,
          status: 'IN_PROGRESS',
          progressPercent: res.mcqScore,
          completedAt: null,
          updatedAt: new Date().toISOString()
        };
        store.notify();
      }
    } catch (err) {
      console.error('Failed to verify mastery:', err);
    } finally {
      setIsSubmittingMastery(false);
    }
  };

  const handleNextLessonWrapper = () => {
    if (onNextLesson) {
      onNextLesson();
      window.requestAnimationFrame(() => {
        cardRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      });
    }
  };

  if (!isUnlocked) {
    return (
      <div className="bg-background-card border border-slate-800 rounded-3xl p-12 text-center flex flex-col items-center justify-center space-y-4 shadow-xl">
        <div className="w-16 h-16 rounded-2xl bg-slate-900 border border-slate-800 flex items-center justify-center text-slate-500">
          <Lock className="w-8 h-8" />
        </div>
        <div className="max-w-md space-y-1 font-mono">
          <h3 className="text-lg font-bold text-white">Lesson Locked</h3>
          <p className="text-xs text-slate-400">
            Reach <strong className="text-sky-400">PROFICIENT</strong> on the previous lesson to unlock {lesson.title}. Remember: MASTERED status is for skill depth and never blocks progression!
          </p>
        </div>
      </div>
    );
  }

  return (
    <div ref={cardRef} className="bg-background-card border border-slate-800 rounded-3xl p-6 sm:p-8 space-y-8 shadow-2xl font-sans text-slate-100">
      
      {/* Header & Meta */}
      <div className="border-b border-slate-800 pb-6 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="space-y-1.5">
          <div className="flex flex-wrap items-center gap-2 font-mono text-xs">
            <span className="px-2.5 py-1 rounded-full bg-trade-accent/15 text-trade-accent font-bold border border-trade-accent/30">
              {lesson.pillarId.toUpperCase()} • {lesson.moduleId.toUpperCase()}
            </span>
            <span className="text-slate-500">•</span>
            <span className="text-slate-400 flex items-center space-x-1">
              <Clock className="w-3.5 h-3.5 text-slate-500" />
              <span>{lesson.estimatedTimeMinutes} mins</span>
            </span>
            <span className="text-slate-500">•</span>
            <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-slate-800 text-slate-300 border border-slate-700">
              {lesson.difficulty}
            </span>
          </div>

          <h1 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
            {lesson.title}
          </h1>
          <p className="text-xs sm:text-sm text-slate-400 max-w-2xl leading-relaxed">
            {lesson.purpose}
          </p>
        </div>

        {/* Source Influence Badge */}
        <div className="p-3 bg-slate-900 border border-slate-800 rounded-2xl flex-shrink-0 text-right font-mono text-[11px] text-purple-300 space-y-1">
          <div className="flex items-center justify-end space-x-1.5 text-purple-400 font-bold">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Conceptual Backbone:</span>
          </div>
          <div className="text-slate-300 text-xs font-semibold">{lesson.sourceInfluence}</div>
        </div>
      </div>

      {/* 7-Step Navigation Progress Bar */}
      <div className="grid grid-cols-7 gap-1.5 sm:gap-2 font-mono text-[11px]">
        {[
          { num: 1, label: '1. Objective' },
          { num: 2, label: '2. Theory' },
          { num: 3, label: '3. Real Scenario' },
          { num: 4, label: '4. Practice' },
          { num: 5, label: '5. Quiz' },
          { num: 6, label: '6. Traps' },
          { num: 7, label: '7. Mastery' }
        ].map(step => (
          <button
            key={step.num}
            onClick={() => handleStepChange(step.num)}
            className={`py-2 px-1 rounded-xl text-center transition flex flex-col items-center justify-center ${
              activeStep === step.num
                ? 'bg-trade-accent text-white font-bold shadow-lg'
                : activeStep > step.num
                ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/30'
                : 'bg-slate-900 text-slate-400 hover:text-white border border-slate-800'
            }`}
          >
            <span className="hidden sm:inline">{step.label}</span>
            <span className="sm:hidden">{step.num}</span>
          </button>
        ))}
      </div>

      {/* STEP 1: OBJECTIVE & WHY IT MATTERS */}
      {activeStep === 1 && (
        <div className="space-y-6 animate-fadeIn">
          <div className="p-6 rounded-2xl bg-slate-900 border border-slate-800 space-y-3">
            <h3 className="text-sm font-bold text-white uppercase tracking-wider font-mono flex items-center space-x-2">
              <Target className="w-4 h-4 text-emerald-400" />
              <span>Core Learning Objective</span>
            </h3>
            <p className="text-base text-slate-200 leading-relaxed font-medium">
              {lesson.lessonContent.learningObjective}
            </p>
          </div>

          <div className="p-6 rounded-2xl bg-amber-500/10 border border-amber-500/30 space-y-3 text-amber-200">
            <h3 className="text-sm font-bold text-amber-400 uppercase tracking-wider font-mono flex items-center space-x-2">
              <AlertCircle className="w-4 h-4 text-amber-400" />
              <span>Why This Matters (Risk of Ignorance)</span>
            </h3>
            <p className="text-sm leading-relaxed text-amber-100">
              {lesson.lessonContent.whyThisMatters}
            </p>
          </div>

          <div className="space-y-3">
            <h4 className="text-xs font-mono font-bold text-slate-400 uppercase tracking-wider">Key Objectives:</h4>
            <ul className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {lesson.objectives.map((obj, i) => (
                <li key={i} className="p-3.5 rounded-xl bg-slate-900 border border-slate-800 text-xs text-slate-300 flex items-start space-x-2.5">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 flex-shrink-0 mt-0.5" />
                  <span>{obj}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      )}

      {/* STEP 2: SIMPLE & TECHNICAL THEORY */}
      {activeStep === 2 && (
        <div className="space-y-6 animate-fadeIn">
          <div className="p-6 rounded-2xl bg-slate-900 border border-slate-800 space-y-3">
            <div className="flex items-center space-x-2 text-xs font-mono font-bold text-purple-400 uppercase tracking-wider">
              <BookOpen className="w-4 h-4" />
              <span>The Simple Analogy</span>
            </div>
            <p className="text-base text-slate-200 leading-relaxed">
              {lesson.lessonContent.simpleExplanation}
            </p>
          </div>

          <div className="p-6 rounded-2xl bg-slate-900/90 border border-slate-800 space-y-3">
            <div className="flex items-center space-x-2 text-xs font-mono font-bold text-sky-400 uppercase tracking-wider">
              <FileCode2 className="w-4 h-4" />
              <span>Institutional Technical Mechanics</span>
            </div>
            <p className="text-sm text-slate-300 leading-relaxed font-mono">
              {lesson.lessonContent.technicalExplanation}
            </p>
          </div>

          <div className="p-4 rounded-xl bg-slate-950 border border-slate-800 flex items-center justify-between text-xs font-mono">
            <span className="text-slate-400">Core Concepts:</span>
            <div className="flex flex-wrap gap-2">
              {lesson.concepts.map((c, i) => (
                <span key={i} className="px-2.5 py-1 rounded-lg bg-slate-900 border border-slate-800 text-slate-300">
                  {c}
                </span>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* STEP 3: REAL-WORLD SCENARIO */}
      {activeStep === 3 && (
        <div className="space-y-6 animate-fadeIn">
          <div className="p-6 rounded-2xl bg-gradient-to-r from-slate-900 to-slate-850 border border-slate-800 space-y-4">
            <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-emerald-500/10 text-emerald-400 text-xs font-mono font-bold border border-emerald-500/20">
              <Sparkles className="w-3.5 h-3.5" />
              <span>{lesson.lessonContent.realWorldScenario.headline}</span>
            </div>

            <div className="space-y-2 text-sm text-slate-200 leading-relaxed">
              <p><strong>Context:</strong> {lesson.lessonContent.realWorldScenario.context}</p>
              <p><strong>Decision Point:</strong> {lesson.lessonContent.realWorldScenario.decisionPoint}</p>
            </div>

            <div className="p-4 rounded-xl bg-slate-950 border border-slate-800 text-xs text-emerald-300 font-mono">
              <strong>Key Institutional Takeaway:</strong> {lesson.lessonContent.realWorldScenario.takeaway}
            </div>
          </div>

          <div className="p-6 rounded-2xl bg-slate-900 border border-slate-800 space-y-2 font-mono text-xs">
            <h4 className="text-white font-bold">{lesson.lessonContent.visualExampleTitle}</h4>
            <p className="text-slate-400 leading-relaxed">{lesson.lessonContent.visualExampleDescription}</p>
          </div>
        </div>
      )}

      {/* STEP 4: GUIDED PRACTICE / SIMULATOR HOOK */}
      {activeStep === 4 && (
        <div className="space-y-6 animate-fadeIn">
          {/* Interactive Learning Engine */}
          <div className="space-y-4">
            <InteractiveLearningEngine
              lessonId={lesson.lessonId}
              lessonTitle={lesson.title}
              identification={lesson.identificationExercise}
              decisionScenario={lesson.decisionScenario || {
                headline: `${lesson.title}: Execution Decision`,
                context: lesson.lessonContent.realWorldScenario.context || lesson.lessonContent.learningObjective,
                marketState: 'Active Structural Test',
                keyLevel: 22450,
                invalidationStop: 22390,
                riskRewardRatio: '1:2.0',
                availableActions: ['BUY', 'SELL', 'WAIT', 'NO_TRADE'],
                idealAction: (lesson.chartTrainingConfig?.idealAction || 'WAIT') as any,
                explanation: lesson.chartTrainingConfig?.reasoningCriteria?.[0] || lesson.lessonContent.realWorldScenario.takeaway || 'Discipline requires waiting for confirmed candle closes before risking capital.'
              }}
              justification={lesson.justificationExercise || {
                question: 'Select the professional rationale supporting your trading decision:',
                rationales: [
                  { id: 'r1', text: 'Confirmed structural invalidation stop provides an asymmetric risk-to-reward ratio.' },
                  { id: 'r2', text: 'Market price moved quickly in one direction so it must continue (Momentum bias).' },
                  { id: 'r3', text: 'The trade has no planned exit; I will evaluate after execution.' }
                ],
                correctRationaleId: 'r1',
                feedbackExplanation: 'Rule compliance and pre-calculated invalidation levels are non-negotiable for positive statistical expectancy.'
              }}
              hiddenFuture={lesson.hiddenFutureExercise}
              remediation={lesson.remediationConfig || {
                misconceptionExplanation: lesson.commonMisconceptions[0]?.myth || 'Acting on unconfirmed impulses or feelings leads to repeated stop-outs.',
                simplifiedExample: lesson.lessonContent.simpleExplanation,
                actionableCorrection: lesson.commonMisconceptions[0]?.reality || 'Always wait for candle closure and risk no more than 1% of equity.'
              }}
              onExerciseComplete={() => {
                handleChecklistToggle('practiceAttempted', true);
              }}
            />
          </div>

          <div className="p-6 rounded-2xl bg-slate-900 border border-slate-800 space-y-4">
            <div className="flex items-center space-x-2 text-xs font-mono font-bold text-trade-accent uppercase tracking-wider">
              <Crosshair className="w-4 h-4" />
              <span>Guided Practice Instruction</span>
            </div>
            <p className="text-sm text-slate-200 leading-relaxed">
              {lesson.lessonContent.guidedPracticeInstruction}
            </p>

            <div className="p-4 rounded-xl bg-slate-950 border border-slate-800 space-y-2">
              <h5 className="text-xs font-mono font-bold text-white">Application Task:</h5>
              <p className="text-xs text-slate-400 leading-relaxed">{lesson.lessonContent.applicationExercise}</p>
            </div>

            <div className="flex flex-wrap items-center gap-4 pt-2">
              {lesson.chartTrainingConfig && onOpenChartTraining && (
                <button
                  onClick={() => onOpenChartTraining(lesson.chartTrainingConfig?.scenarioId)}
                  className="px-4 py-2.5 rounded-xl bg-purple-600 hover:bg-purple-500 text-white font-mono font-bold text-xs flex items-center space-x-2 shadow-md transition"
                >
                  <Eye className="w-4 h-4" />
                  <span>Launch Chart Training: {lesson.chartTrainingConfig.title}</span>
                </button>
              )}

              {lesson.paperTradingConfig && onOpenPaperTrading && (
                <button
                  onClick={onOpenPaperTrading}
                  className="px-4 py-2.5 rounded-xl bg-trade-green hover:bg-emerald-500 text-slate-950 font-mono font-bold text-xs flex items-center space-x-2 shadow-md transition"
                >
                  <Crosshair className="w-4 h-4" />
                  <span>Practice in Paper Trading Simulator</span>
                </button>
              )}
            </div>
          </div>
        </div>
      )}

      {/* STEP 5: VALIDATED MCQS */}
      {activeStep === 5 && (
        <div className="space-y-6 animate-fadeIn font-mono">
          <div className="flex items-center justify-between border-b border-slate-800 pb-3">
            <h3 className="text-sm font-bold text-white uppercase tracking-wider flex items-center space-x-2">
              <HelpCircle className="w-4 h-4 text-sky-400" />
              <span>Validated Knowledge Check ({lesson.mcqs.length} Questions)</span>
            </h3>
            {mcqSubmitted && (
              <span className={`text-xs font-bold px-3 py-1 rounded-full border ${
                mcqScorePercent >= (lesson.masteryEvidence.requiredMcqScorePercent || 80)
                  ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/30'
                  : 'bg-rose-500/10 text-rose-400 border-rose-500/30'
              }`}>
                Score: {mcqScorePercent}%
              </span>
            )}
          </div>

          <div className="space-y-6">
            {lesson.mcqs.map((q, idx) => {
              const selectedOpt = mcqAnswers[q.id];
              const isCorrect = selectedOpt === q.correctOptionId;

              return (
                <div key={q.id} className="p-6 rounded-2xl bg-slate-900 border border-slate-800 space-y-4">
                  <div className="text-sm text-white font-medium">
                    <span className="text-trade-accent font-bold">Q{idx + 1}: </span>
                    {q.question}
                  </div>

                  <div className="grid grid-cols-1 gap-2.5">
                    {q.options.map(opt => {
                      const isSelected = selectedOpt === opt.id;
                      let btnStyle = 'bg-slate-950 border-slate-800 text-slate-300 hover:border-slate-700';

                      if (isSelected) {
                        btnStyle = 'bg-trade-accent/20 border-trade-accent text-white font-bold';
                      }
                      if (mcqSubmitted) {
                        if (opt.id === q.correctOptionId) {
                          btnStyle = 'bg-emerald-500/20 border-emerald-500 text-emerald-300 font-bold';
                        } else if (isSelected && !isCorrect) {
                          btnStyle = 'bg-rose-500/20 border-rose-500 text-rose-300';
                        }
                      }

                      return (
                        <button
                          key={opt.id}
                          disabled={mcqSubmitted}
                          onClick={() => handleSelectOption(q.id, opt.id)}
                          className={`w-full p-3 rounded-xl border text-left text-xs transition flex items-start space-x-3 ${btnStyle}`}
                        >
                          <span className="w-5 h-5 rounded-md bg-slate-900 border border-slate-700 flex items-center justify-center flex-shrink-0 font-bold">
                            {opt.id}
                          </span>
                          <span className="flex-1">{opt.text}</span>
                        </button>
                      );
                    })}
                  </div>

                  {mcqSubmitted && (
                    <div className="p-3.5 rounded-xl bg-slate-950 border border-slate-800 text-xs text-slate-300 space-y-1">
                      <div className="font-bold text-sky-400">Explanation:</div>
                      <p className="leading-relaxed">{q.explanation}</p>
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          <div className="flex justify-end pt-2">
            {!mcqSubmitted ? (
              <button
                onClick={handleSubmitQuiz}
                disabled={Object.keys(mcqAnswers).length < lesson.mcqs.length}
                className="px-6 py-2.5 rounded-xl bg-trade-green hover:bg-emerald-500 disabled:opacity-50 text-slate-950 font-bold text-xs shadow-md transition"
              >
                Submit Answers & Validate
              </button>
            ) : (
              <button
                onClick={() => {
                  setMcqAnswers({});
                  setMcqSubmitted(false);
                }}
                className="px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-xs text-white border border-slate-700 flex items-center space-x-2 font-mono"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>Retry Quiz</span>
              </button>
            )}
          </div>
        </div>
      )}

      {/* STEP 6: COMMON PITFALLS & MISCONCEPTIONS */}
      {activeStep === 6 && (
        <div className="space-y-6 animate-fadeIn font-sans">
          <div className="p-4 bg-rose-500/10 border border-rose-500/20 rounded-2xl flex items-center space-x-3 text-rose-300 text-xs font-mono">
            <AlertCircle className="w-5 h-5 flex-shrink-0 text-rose-400" />
            <span>5 Critical Beginner Misconceptions to unlearn immediately.</span>
          </div>

          <div className="space-y-4">
            {lesson.commonMisconceptions.map((item, idx) => (
              <div key={idx} className="p-6 rounded-2xl bg-slate-900 border border-slate-800 space-y-3 text-xs">
                <div className="flex items-center space-x-2 text-rose-400 font-bold font-mono">
                  <span>❌ Myth:</span>
                  <span className="text-slate-300 font-normal">"{item.myth}"</span>
                </div>
                <div className="flex items-center space-x-2 text-emerald-400 font-bold font-mono">
                  <span>✓ Reality:</span>
                  <span className="text-slate-200 font-normal">{item.reality}</span>
                </div>
                <div className="pt-2 border-t border-slate-800/80 text-slate-400 font-mono text-[11px]">
                  <strong>Why It Matters:</strong> {item.whyItMatters}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* STEP 7: MASTERY VERIFICATION */}
      {activeStep === 7 && (
        <div className="space-y-6 animate-fadeIn font-sans">
          <div className="p-6 rounded-2xl bg-gradient-to-r from-slate-900 to-slate-850 border border-slate-800 space-y-4 text-center">
            <div className="w-14 h-14 rounded-2xl bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center mx-auto text-emerald-400">
              <Award className="w-7 h-7" />
            </div>

            <div className="space-y-1">
              <h3 className="text-xl font-extrabold text-white">Mastery Verification</h3>
              <p className="text-xs text-slate-400 max-w-md mx-auto">
                Demonstrate process adherence. Passing unlocks the subsequent lesson; full mastery awards skill tree points.
              </p>
            </div>

            {/* Checklist */}
            <div className="max-w-md mx-auto text-left space-y-2 font-mono text-xs pt-2">
              <label className="flex items-center space-x-2.5 p-2 rounded-xl bg-slate-950 border border-slate-800 cursor-pointer">
                <input
                  type="checkbox"
                  checked={checklistItems.objectiveReviewed}
                  onChange={(e) => handleChecklistToggle('objectiveReviewed', e.target.checked)}
                  className="rounded text-emerald-500"
                />
                <span>Reviewed Learning Objectives & Why It Matters</span>
              </label>

              <label className="flex items-center space-x-2.5 p-2 rounded-xl bg-slate-950 border border-slate-800 cursor-pointer">
                <input
                  type="checkbox"
                  checked={checklistItems.conceptUnderstood}
                  onChange={(e) => handleChecklistToggle('conceptUnderstood', e.target.checked)}
                  className="rounded text-emerald-500"
                />
                <span>Understood Simple & Technical Explanations</span>
              </label>

              <label className="flex items-center space-x-2.5 p-2 rounded-xl bg-slate-950 border border-slate-800 cursor-pointer">
                <input
                  type="checkbox"
                  checked={checklistItems.practiceAttempted}
                  onChange={(e) => handleChecklistToggle('practiceAttempted', e.target.checked)}
                  className="rounded text-emerald-500"
                />
                <span>Completed Guided Practice / Simulator Exercise</span>
              </label>

              <label className="flex items-center space-x-2.5 p-2 rounded-xl bg-slate-950 border border-slate-800 cursor-pointer">
                <input
                  type="checkbox"
                  checked={checklistItems.mcqValidated}
                  onChange={(e) => handleChecklistToggle('mcqValidated', e.target.checked)}
                  className="rounded text-emerald-500"
                />
                <span>Validated MCQs with ≥ 80% passing score</span>
              </label>
            </div>

            {masteryResult && (
              <div className={`p-4 rounded-2xl border text-xs font-mono max-w-md mx-auto animate-fadeIn ${
                masteryResult.isProficient
                  ? 'bg-emerald-500/10 border-emerald-500/30 text-emerald-300'
                  : 'bg-amber-500/10 border-amber-500/30 text-amber-300'
              }`}>
                <div className="font-bold text-sm">
                  {masteryResult.isMastered ? '🌟 MASTERED STATUS EARNED' : masteryResult.isProficient ? '✓ PROFICIENT STATUS CONFIRMED' : 'PRACTICING'}
                </div>
                <p className="mt-1">
                  {masteryResult.isProficient
                    ? 'Congratulations! You have unlocked the next lesson in the curriculum. Next lesson is now available.'
                    : 'Review the theory and retake the quiz to achieve Proficient status.'}
                </p>
              </div>
            )}

            <div className="pt-4 flex items-center justify-center space-x-4">
              <button
                onClick={handleVerifyMastery}
                disabled={isSubmittingMastery}
                className="px-6 py-3 rounded-xl bg-trade-green hover:bg-emerald-500 text-slate-950 font-mono font-bold text-xs shadow-lg shadow-emerald-500/20 transition flex items-center space-x-2"
              >
                <ShieldCheck className="w-4 h-4" />
                <span>{isSubmittingMastery ? 'Verifying...' : 'Verify Mastery & Record Progress'}</span>
              </button>

              {masteryResult?.isProficient && onNextLesson && (
                <button
                  onClick={handleNextLessonWrapper}
                  className="px-6 py-3 rounded-xl bg-trade-accent hover:bg-blue-500 text-white font-mono font-bold text-xs shadow-lg transition flex items-center space-x-2"
                >
                  <span>Proceed to Next Lesson</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              )}
            </div>

          </div>
        </div>
      )}

      {/* Navigation Footer */}
      <div className="border-t border-slate-800 pt-6 flex items-center justify-between font-mono text-xs">
        <button
          disabled={activeStep === 1}
          onClick={() => handleStepChange(Math.max(1, activeStep - 1))}
          className="px-4 py-2 rounded-xl border border-slate-800 text-slate-300 hover:bg-slate-800 disabled:opacity-30 transition flex items-center space-x-1.5"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Previous Step</span>
        </button>

        <span className="text-slate-500">
          Step {activeStep} of 7
        </span>

        <button
          disabled={activeStep === 7}
          onClick={() => handleStepChange(Math.min(7, activeStep + 1))}
          className="px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-750 text-white border border-slate-700 disabled:opacity-30 transition flex items-center space-x-1.5"
        >
          <span>Next Step</span>
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>

    </div>
  );
};

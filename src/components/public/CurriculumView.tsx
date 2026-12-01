import React, { useState, useEffect } from 'react';
import { BEGINNER_CURRICULUM, CurriculumLesson } from '../../data/learningCurriculum';
import { 
  BookOpen, 
  CheckCircle2, 
  ArrowRight, 
  ArrowLeft,
  HelpCircle, 
  AlertTriangle, 
  Lightbulb, 
  Play, 
  Zap, 
  Award,
  Sparkles,
  RotateCcw,
  Check
} from 'lucide-react';
import { useTradeStore } from '../../store/tradeStore';

export const CurriculumView: React.FC<{ onOpenApp?: () => void }> = ({ onOpenApp }) => {
  const store = useTradeStore();
  const [selectedLessonId, setSelectedLessonId] = useState<number>(1);
  const [languageMode, setLanguageMode] = useState<'bilingual' | 'en' | 'hi'>('bilingual');
  const [quizSelected, setQuizSelected] = useState<number | null>(null);
  const [quizRevealed, setQuizRevealed] = useState<boolean>(false);
  const [completedLessonIds, setCompletedLessonIds] = useState<number[]>(() => {
    try {
      const saved = localStorage.getItem('lpu_tradelearn_completed_academy_lessons');
      return saved ? JSON.parse(saved) : [1];
    } catch {
      return [1];
    }
  });

  const lesson = BEGINNER_CURRICULUM.find(l => l.id === selectedLessonId) || BEGINNER_CURRICULUM[0];

  useEffect(() => {
    try {
      localStorage.setItem('lpu_tradelearn_completed_academy_lessons', JSON.stringify(completedLessonIds));
    } catch {
      // safe fallback
    }
  }, [completedLessonIds]);

  const handleLessonChange = (id: number) => {
    setSelectedLessonId(id);
    setQuizSelected(null);
    setQuizRevealed(false);
  };

  const handleNextLesson = () => {
    if (selectedLessonId < BEGINNER_CURRICULUM.length) {
      handleLessonChange(selectedLessonId + 1);
    }
  };

  const handlePrevLesson = () => {
    if (selectedLessonId > 1) {
      handleLessonChange(selectedLessonId - 1);
    }
  };

  const handleMarkCompleted = (id: number) => {
    if (!completedLessonIds.includes(id)) {
      setCompletedLessonIds(prev => [...prev, id]);
    }
  };

  const isCurrentCompleted = completedLessonIds.includes(lesson.id);
  const progressPercent = Math.round((completedLessonIds.length / BEGINNER_CURRICULUM.length) * 100);

  return (
    <div className="space-y-8 animate-fadeIn max-w-6xl mx-auto">
      {/* Header */}
      <div className="text-center max-w-3xl mx-auto space-y-3">
        <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-blue-500/10 text-blue-400 font-mono text-xs font-semibold border border-blue-500/20">
          <BookOpen className="w-3.5 h-3.5" />
          <span>Official 9-Category Educational Academy</span>
        </div>
        <h1 className="text-3xl sm:text-4xl font-black text-white tracking-tight">
          Structured Financial Market Curriculum
        </h1>
        <p className="text-slate-400 text-sm leading-relaxed">
          From central limit order book mechanics and technical price action to financial valuation ratios, 
          derivatives, and mathematical risk management in English & हिन्दी.
        </p>

        {/* Global Progress Bar */}
        <div className="max-w-md mx-auto pt-2 space-y-1.5">
          <div className="flex justify-between items-center text-xs">
            <span className="text-slate-400 font-mono">Academy Progress</span>
            <span className="text-blue-400 font-bold font-mono">
              {completedLessonIds.length} / {BEGINNER_CURRICULUM.length} Modules ({progressPercent}%)
            </span>
          </div>
          <div className="w-full h-2 bg-slate-900 rounded-full overflow-hidden border border-slate-800">
            <div 
              className="h-full bg-gradient-to-r from-blue-500 to-emerald-400 transition-all duration-500"
              style={{ width: `${progressPercent}%` }}
            />
          </div>
        </div>
      </div>

      {/* Language Selector */}
      <div className="flex justify-center">
        <div className="flex items-center bg-slate-900 border border-slate-800 rounded-xl p-1 text-xs">
          <button
            onClick={() => setLanguageMode('bilingual')}
            className={`px-3 py-1.5 rounded-lg transition ${
              languageMode === 'bilingual' ? 'bg-blue-600 text-white font-bold' : 'text-slate-400 hover:text-white'
            }`}
          >
            Bilingual (द्विभाषी)
          </button>
          <button
            onClick={() => setLanguageMode('en')}
            className={`px-3 py-1.5 rounded-lg transition ${
              languageMode === 'en' ? 'bg-blue-600 text-white font-bold' : 'text-slate-400 hover:text-white'
            }`}
          >
            English Only
          </button>
          <button
            onClick={() => setLanguageMode('hi')}
            className={`px-3 py-1.5 rounded-lg transition ${
              languageMode === 'hi' ? 'bg-blue-600 text-white font-bold' : 'text-slate-400 hover:text-white'
            }`}
          >
            हिन्दी (Hindi)
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Navigation Sidebar: 9 Categories */}
        <div className="lg:col-span-4 bg-slate-900/80 border border-slate-800 rounded-2xl p-3 sm:p-4 space-y-1.5 h-fit max-h-[750px] overflow-y-auto shadow-sm">
          <div className="px-2 py-1 text-xs font-mono text-slate-400 uppercase tracking-wider font-semibold border-b border-slate-800 pb-2 mb-2 flex justify-between items-center">
            <span>Academy Modules</span>
            <span className="text-[10px] text-blue-400 font-bold">9 Levels</span>
          </div>

          {BEGINNER_CURRICULUM.map((item) => {
            const isSelected = item.id === selectedLessonId;
            const isDone = completedLessonIds.includes(item.id);

            return (
              <button
                key={item.id}
                onClick={() => handleLessonChange(item.id)}
                className={`w-full text-left p-3 rounded-xl transition flex items-center justify-between text-xs ${
                  isSelected
                    ? 'bg-blue-600 text-white font-bold shadow-md'
                    : 'bg-slate-950/60 text-slate-300 hover:bg-slate-800/80 hover:text-white border border-slate-800/60'
                }`}
              >
                <div className="flex items-center space-x-2.5 truncate">
                  <span className={`w-5 h-5 rounded-full flex items-center justify-center font-mono text-[10px] shrink-0 ${
                    isDone 
                      ? isSelected ? 'bg-emerald-400 text-slate-900 font-bold' : 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/40'
                      : isSelected ? 'bg-white text-blue-600 font-bold' : 'bg-slate-800 text-slate-400'
                  }`}>
                    {isDone ? <Check className="w-3 h-3 stroke-[3]" /> : item.id}
                  </span>
                  <div className="truncate">
                    <div className="truncate font-semibold">{item.title}</div>
                    <div className={`text-[10px] truncate ${isSelected ? 'text-blue-100' : 'text-slate-400'}`}>
                      {item.hindiTitle}
                    </div>
                  </div>
                </div>

                <span className={`text-[10px] font-mono shrink-0 ml-2 ${isSelected ? 'text-blue-100' : 'text-slate-400'}`}>
                  {item.readTime}
                </span>
              </button>
            );
          })}
        </div>

        {/* Lesson Content Area */}
        <div className="lg:col-span-8 bg-slate-900/60 border border-slate-800 rounded-2xl p-6 sm:p-8 space-y-6 shadow-sm">
          {/* Top Meta Bar */}
          <div className="border-b border-slate-800 pb-4 space-y-2">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center space-x-2 text-xs text-blue-400 font-mono">
                <span>Module {lesson.id} of {BEGINNER_CURRICULUM.length}</span>
                <span>•</span>
                <span>{lesson.category}</span>
                <span>•</span>
                <span>{lesson.readTime} read</span>
              </div>

              {isCurrentCompleted ? (
                <span className="inline-flex items-center space-x-1 px-2.5 py-1 rounded-full bg-emerald-500/20 text-emerald-400 border border-emerald-500/40 text-xs font-semibold">
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  <span>Module Mastered (+50 XP)</span>
                </span>
              ) : (
                <button
                  onClick={() => handleMarkCompleted(lesson.id)}
                  className="inline-flex items-center space-x-1.5 px-3 py-1 rounded-xl bg-slate-800 hover:bg-emerald-600 text-slate-300 hover:text-white border border-slate-700 text-xs font-medium transition"
                >
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  <span>Mark Complete</span>
                </button>
              )}
            </div>

            {/* Titles */}
            <div className="space-y-1">
              {(languageMode === 'bilingual' || languageMode === 'en') && (
                <h2 className="text-2xl sm:text-3xl font-black text-white">{lesson.title}</h2>
              )}
              {(languageMode === 'bilingual' || languageMode === 'hi') && (
                <h3 className="text-base sm:text-lg font-bold text-blue-400">{lesson.hindiTitle}</h3>
              )}
              {(languageMode === 'bilingual' || languageMode === 'en') && (
                <p className="text-slate-300 text-xs sm:text-sm">{lesson.subtitle}</p>
              )}
              {(languageMode === 'bilingual' || languageMode === 'hi') && (
                <p className="text-slate-400 text-xs sm:text-sm font-sans">{lesson.hindiSubtitle}</p>
              )}
            </div>
          </div>

          {/* Explanations */}
          <div className="space-y-4 text-xs sm:text-sm leading-relaxed">
            {lesson.explanation.map((para, i) => (
              <div key={i} className="space-y-1">
                {(languageMode === 'bilingual' || languageMode === 'en') && (
                  <p className="text-slate-300">{para}</p>
                )}
                {(languageMode === 'bilingual' || languageMode === 'hi') && (
                  <p className="text-slate-400 font-sans">{lesson.hindiExplanation[i]}</p>
                )}
              </div>
            ))}
          </div>

          {/* Formula Display if present */}
          {lesson.formula && (
            <div className="p-4 bg-blue-500/10 border border-blue-500/30 rounded-xl space-y-1">
              <span className="text-[10px] font-mono uppercase text-blue-300 font-bold block">
                Mathematical Formula:
              </span>
              <div className="font-mono text-white text-sm sm:text-base font-bold">
                {lesson.formula}
              </div>
            </div>
          )}

          {/* Practical Real-World Example */}
          <div className="bg-slate-950/70 p-4 rounded-xl border border-slate-800 space-y-1.5">
            <div className="flex items-center space-x-1.5 text-xs font-bold text-emerald-400">
              <Lightbulb className="w-4 h-4" />
              <span>Real-World Indian Market Application:</span>
            </div>
            {(languageMode === 'bilingual' || languageMode === 'en') && (
              <p className="text-xs text-slate-300 leading-relaxed">{lesson.practicalExample}</p>
            )}
            {(languageMode === 'bilingual' || languageMode === 'hi') && (
              <p className="text-xs text-slate-400 leading-relaxed font-sans">{lesson.hindiPracticalExample}</p>
            )}
          </div>

          {/* Common Mistakes Warning */}
          <div className="bg-rose-500/10 p-4 rounded-xl border border-rose-500/30 space-y-2">
            <div className="flex items-center space-x-1.5 text-xs font-bold text-rose-400">
              <AlertTriangle className="w-4 h-4" />
              <span>Common Beginner Pitfalls:</span>
            </div>
            <ul className="list-disc list-inside space-y-1.5 text-xs text-slate-300">
              {lesson.commonMistakes.map((mistake, idx) => (
                <li key={idx} className="space-y-0.5">
                  {(languageMode === 'bilingual' || languageMode === 'en') && (
                    <span>{mistake}</span>
                  )}
                  {(languageMode === 'bilingual' || languageMode === 'hi') && (
                    <span className="block text-slate-400 pl-4 font-sans">{lesson.hindiCommonMistakes[idx]}</span>
                  )}
                </li>
              ))}
            </ul>
          </div>

          {/* Mini-Quiz Verification Box */}
          <div className="p-5 bg-slate-950/80 rounded-xl border border-slate-800 space-y-4">
            <div className="flex items-center justify-between border-b border-slate-800/80 pb-2">
              <div className="flex items-center space-x-2 text-xs font-bold text-amber-400">
                <HelpCircle className="w-4 h-4" />
                <span>Knowledge Check: Mini-Quiz</span>
              </div>
              <span className="text-[10px] font-mono text-slate-400">+25 XP for correct answer</span>
            </div>

            <div className="space-y-1">
              {(languageMode === 'bilingual' || languageMode === 'en') && (
                <div className="text-xs sm:text-sm font-semibold text-white">{lesson.miniQuiz.question}</div>
              )}
              {(languageMode === 'bilingual' || languageMode === 'hi') && lesson.miniQuiz.hindiQuestion && (
                <div className="text-xs font-medium text-blue-400 font-sans">{lesson.miniQuiz.hindiQuestion}</div>
              )}
            </div>

            <div className="space-y-2">
              {lesson.miniQuiz.options.map((option, idx) => {
                const isSelected = quizSelected === idx;
                const isCorrect = lesson.miniQuiz.correctIndex === idx;

                let btnClass = 'border-slate-800 bg-slate-900/60 text-slate-300 hover:border-slate-700';
                if (isSelected) {
                  btnClass = 'border-blue-500 bg-blue-500/15 text-white font-semibold';
                }

                if (quizRevealed) {
                  if (isCorrect) {
                    btnClass = 'border-emerald-500 bg-emerald-500/20 text-white font-bold';
                  } else if (isSelected && !isCorrect) {
                    btnClass = 'border-rose-500 bg-rose-500/20 text-white line-through';
                  }
                }

                return (
                  <button
                    key={idx}
                    disabled={quizRevealed}
                    onClick={() => setQuizSelected(idx)}
                    className={`w-full text-left p-3 rounded-lg border text-xs transition flex flex-col space-y-0.5 ${btnClass}`}
                  >
                    {(languageMode === 'bilingual' || languageMode === 'en') && (
                      <span>{option}</span>
                    )}
                    {(languageMode === 'bilingual' || languageMode === 'hi') && lesson.miniQuiz.hindiOptions && (
                      <span className="text-[11px] text-slate-400 font-sans">{lesson.miniQuiz.hindiOptions[idx]}</span>
                    )}
                  </button>
                );
              })}
            </div>

            <div className="flex items-center justify-between pt-1">
              {!quizRevealed ? (
                <button
                  disabled={quizSelected === null}
                  onClick={() => {
                    setQuizRevealed(true);
                    if (quizSelected === lesson.miniQuiz.correctIndex) {
                      handleMarkCompleted(lesson.id);
                    }
                  }}
                  className="px-4 py-1.5 rounded-lg bg-blue-600 hover:bg-blue-500 disabled:opacity-40 text-white font-bold text-xs transition"
                >
                  Verify Answer
                </button>
              ) : (
                <div className="text-xs space-y-1">
                  <div className={`font-bold ${quizSelected === lesson.miniQuiz.correctIndex ? 'text-emerald-400' : 'text-rose-400'}`}>
                    {quizSelected === lesson.miniQuiz.correctIndex ? 'Correct! Well done.' : 'Incorrect. Review explanation below.'}
                  </div>
                  <p className="text-slate-400 text-[11px]">{lesson.miniQuiz.explanation}</p>
                </div>
              )}
            </div>
          </div>

          {/* Action Navigation Footer */}
          <div className="pt-4 border-t border-slate-800 flex items-center justify-between">
            <button
              onClick={handlePrevLesson}
              disabled={selectedLessonId === 1}
              className="px-3.5 py-1.5 rounded-xl bg-slate-900 border border-slate-800 hover:bg-slate-800 disabled:opacity-40 text-slate-300 text-xs font-medium flex items-center space-x-1.5 transition"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Previous Lesson</span>
            </button>

            <button
              onClick={handleNextLesson}
              disabled={selectedLessonId === BEGINNER_CURRICULUM.length}
              className="px-4 py-1.5 rounded-xl bg-blue-600 hover:bg-blue-500 disabled:opacity-40 text-white text-xs font-bold flex items-center space-x-1.5 transition shadow-sm"
            >
              <span>Next Lesson</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

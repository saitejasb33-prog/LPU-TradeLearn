import React, { useState } from 'react';
import { 
  Sprout, 
  TrendingUp, 
  Award, 
  HelpCircle, 
  ArrowRight, 
  ShieldCheck, 
  CheckCircle2 
} from 'lucide-react';
import { useTradeStore } from '../../store/tradeStore';
import { useTranslation } from '../../context/ThemeLanguageContext';
import { V4LevelOption } from '../../types';

interface ExperienceLevelViewProps {
  onSelectKnownLevel: (level: 'BEGINNER' | 'INTERMEDIATE' | 'ADVANCED') => void;
  onSelectUnknownLevel: () => void;
}

export const ExperienceLevelView: React.FC<ExperienceLevelViewProps> = ({
  onSelectKnownLevel,
  onSelectUnknownLevel
}) => {
  const store = useTradeStore();
  const { t } = useTranslation();
  const [selectedOption, setSelectedOption] = useState<V4LevelOption | null>(null);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  // PRD V24.0 Section 3 & 4 & V41 Multi-language
  const levelCards: {
    id: V4LevelOption;
    title: string;
    subtitle: string;
    description: string;
    badge: string;
    icon: any;
    color: string;
    borderActive: string;
    bgActive: string;
  }[] = [
    {
      id: 'BEGINNER',
      title: t('onboarding_beginnerTitle', 'BEGINNER'),
      subtitle: 'New to trading or just starting.',
      description: t('onboarding_beginnerDesc', 'I am new to trading or have very little experience.'),
      badge: 'Starting Path',
      icon: Sprout,
      color: 'text-emerald-400',
      borderActive: 'border-emerald-500 shadow-emerald-500/10',
      bgActive: 'bg-emerald-500/10'
    },
    {
      id: 'INTERMEDIATE',
      title: t('onboarding_intermediateTitle', 'INTERMEDIATE'),
      subtitle: 'Know the basics and have some experience.',
      description: t('onboarding_intermediateDesc', 'I understand the basics and have some trading experience.'),
      badge: 'Basics Understood',
      icon: TrendingUp,
      color: 'text-sky-400',
      borderActive: 'border-sky-500 shadow-sky-500/10',
      bgActive: 'bg-sky-500/10'
    },
    {
      id: 'ADVANCED',
      title: t('onboarding_advancedTitle', 'ADVANCED'),
      subtitle: 'Comfortable with trading concepts.',
      description: t('onboarding_advancedDesc', 'I already understand trading concepts and want advanced training.'),
      badge: 'Advanced Concepts',
      icon: Award,
      color: 'text-purple-400',
      borderActive: 'border-purple-500 shadow-purple-500/10',
      bgActive: 'bg-purple-500/10'
    },
    {
      id: 'I_DONT_KNOW',
      title: t('onboarding_dontKnowTitle', "I DON'T KNOW MY LEVEL"),
      subtitle: 'Take a short assessment.',
      description: t('onboarding_dontKnowDesc', 'Take a quick 5-minute placement assessment to determine your verified skill level.'),
      badge: 'Diagnostic Assessment',
      icon: HelpCircle,
      color: 'text-amber-400',
      borderActive: 'border-amber-500 shadow-amber-500/10',
      bgActive: 'bg-amber-500/10'
    }
  ];

  // PRD V24.0 Section 5: Validate before continuing
  const handleSubmit = () => {
    if (!selectedOption) {
      setErrorMessage("Please select your trading experience level.");
      return;
    }
    setErrorMessage(null);

    if (selectedOption === 'I_DONT_KNOW') {
      store.startDiagnosticFlow();
      onSelectUnknownLevel();
    } else {
      store.selectKnownLevel(selectedOption);
      onSelectKnownLevel(selectedOption);
    }
  };

  const isUnknown = selectedOption === 'I_DONT_KNOW';

  return (
    <div className="max-w-3xl mx-auto px-4 py-8 sm:py-12 animate-fadeIn">
      {/* Header (PRD V24.0 Section 4) */}
      <div className="text-center mb-8">
        <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-slate-900 border border-slate-800 text-xs text-slate-400 mb-3 font-mono">
          <ShieldCheck className="w-3.5 h-3.5 text-trade-accent" />
          <span>Mandatory Onboarding • Step 1 of 1</span>
        </div>
        <h1 className="text-2xl sm:text-4xl font-black text-white tracking-tight">
          {t('onboarding_levelTitle', "What's your trading level?")}
        </h1>
        <p className="mt-2 text-xs sm:text-sm text-slate-400 max-w-lg mx-auto">
          {t('onboarding_levelSubtitle', 'Choose the option that best describes your current experience.')}
        </p>
      </div>

      {/* Validation Error Banner (PRD V24.0 Section 5) */}
      {errorMessage && (
        <div className="mb-6 p-3 rounded-xl bg-rose-500/10 border border-rose-500/30 text-rose-400 text-xs text-center font-semibold animate-shake">
          {errorMessage}
        </div>
      )}

      {/* 4 Cards Grid (PRD V24.0 Section 4) */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
        {levelCards.map((card) => {
          const Icon = card.icon;
          const isSelected = selectedOption === card.id;

          return (
            <div
              key={card.id}
              onClick={() => {
                setSelectedOption(card.id);
                setErrorMessage(null);
              }}
              className={`p-5 rounded-2xl border-2 transition-all cursor-pointer relative flex flex-col justify-between ${
                isSelected
                  ? `${card.borderActive} ${card.bgActive} shadow-xl scale-[1.01]`
                  : 'bg-background-card border-slate-800/80 hover:border-slate-700 hover:bg-slate-900/50'
              }`}
            >
              <div>
                <div className="flex items-center justify-between mb-3">
                  <div className={`p-2.5 rounded-xl bg-slate-900 border border-slate-800 ${card.color}`}>
                    <Icon className="w-5 h-5" />
                  </div>
                  <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-slate-900 text-slate-400 border border-slate-800">
                    {card.badge}
                  </span>
                </div>

                <h3 className="text-base font-bold text-white mb-0.5 flex items-center justify-between font-mono">
                  <span>[ {card.title} ]</span>
                  {isSelected && <CheckCircle2 className={`w-4 h-4 ${card.color}`} />}
                </h3>
                <p className="text-xs text-slate-300 font-semibold mt-1 mb-1">{card.subtitle}</p>
                <p className="text-xs text-slate-400 leading-relaxed italic">{card.description}</p>
              </div>

              {card.id !== 'I_DONT_KNOW' && (
                <div className="mt-4 pt-3 border-t border-slate-800/60 text-[11px] font-mono text-emerald-400 flex items-center space-x-1">
                  <span>✓ Starts path immediately • 0% progress</span>
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Primary CTA (PRD V24.0 Section 5) */}
      <div className="flex flex-col items-center space-y-3">
        <button
          onClick={handleSubmit}
          className={`w-full sm:w-auto min-w-[280px] px-8 py-3.5 rounded-xl font-mono font-bold text-sm flex items-center justify-center space-x-2 transition-all shadow-xl ${
            selectedOption
              ? 'bg-trade-green hover:bg-emerald-500 text-slate-950 shadow-emerald-500/20 transform hover:-translate-y-0.5'
              : 'bg-slate-800 hover:bg-slate-750 text-slate-400 border border-slate-700'
          }`}
        >
          <span>{isUnknown ? 'Take Short Assessment →' : `${t('onboarding_continueBtn', 'Continue')} →`}</span>
          <ArrowRight className="w-4 h-4" />
        </button>

        <p className="text-[11px] text-slate-500 font-mono">
          {selectedOption && !isUnknown
            ? 'Saves your level to your profile and opens your personalized trading dashboard.'
            : isUnknown
            ? 'Launches a placement quiz to determine your recommended starting curriculum.'
            : 'Please select an option to proceed.'}
        </p>
      </div>
    </div>
  );
};

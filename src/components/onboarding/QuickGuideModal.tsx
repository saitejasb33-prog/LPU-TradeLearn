import React, { useState } from 'react';
import { 
  BookOpen, 
  Crosshair, 
  LineChart, 
  TrendingUp, 
  Bot, 
  ShieldAlert, 
  ArrowRight, 
  ArrowLeft, 
  X, 
  CheckCircle2, 
  Sparkles 
} from 'lucide-react';

interface QuickGuideModalProps {
  isOpen: boolean;
  onClose: () => void;
  onFinish: () => void;
  isRevisit?: boolean;
}

export const QuickGuideModal: React.FC<QuickGuideModalProps> = ({
  isOpen,
  onClose,
  onFinish,
  isRevisit = false
}) => {
  const [currentStep, setCurrentStep] = useState(0);

  if (!isOpen) return null;

  const cards = [
    {
      id: 'learn',
      title: '1. Learn',
      heading: 'Structured Step-by-Step Curriculum',
      description: 'Master trading concepts progressively, from exchange mechanics and candlestick anatomy to advanced market structure, order flow, and risk sizing.',
      icon: BookOpen,
      color: 'text-trade-accent',
      bg: 'bg-trade-accent/10 border-trade-accent/20',
      badge: 'Competency-Based Learning',
    },
    {
      id: 'practice',
      title: '2. Practice',
      heading: 'Historical Chart Replay & Decision Testing',
      description: 'Practice identifying trends, support/resistance flips, and breakout pullbacks on genuine historical candles with future price action strictly hidden.',
      icon: Crosshair,
      color: 'text-trade-green',
      bg: 'bg-trade-green/10 border-trade-green/20',
      badge: 'Zero-Risk Muscle Memory',
    },
    {
      id: 'charts',
      title: '3. Charts',
      heading: 'Real Interactive Financial Charting',
      description: 'Analyze real OHLCV data using professional candlestick, bar, and Heikin-Ashi charts equipped with multiple timeframes, drawing tools, EMAs, VWAP, and oscillators.',
      icon: LineChart,
      color: 'text-sky-400',
      bg: 'bg-sky-500/10 border-sky-500/20',
      badge: 'Professional Trading Terminal',
    },
    {
      id: 'paper-trade',
      title: '4. Paper Trade',
      heading: 'Simulated Execution with ₹1,00,000 Virtual Capital',
      description: 'Execute realistic paper orders (Market, Limit, Stop) with dynamic pre-trade risk calculations and simulated transaction costs without risking real money.',
      icon: TrendingUp,
      color: 'text-amber-400',
      bg: 'bg-amber-500/10 border-amber-500/20',
      badge: '100% Virtual Capital Simulation',
    },
    {
      id: 'journal-coach',
      title: '5. Journal & AI Coach',
      heading: 'Trade Journaling & Pedagogical AI Mentor',
      description: 'Log trade psychology and mistakes in your personal journal. Consult the AI Coach to review invalidation rules and enforce strict 1% risk discipline.',
      icon: Bot,
      color: 'text-purple-400',
      bg: 'bg-purple-500/10 border-purple-500/20',
      badge: 'Discipline & Process Review',
    },
  ];

  const activeCard = cards[currentStep];
  const Icon = activeCard.icon;
  const isLast = currentStep === cards.length - 1;

  const handleNext = () => {
    if (isLast) {
      onFinish();
    } else {
      setCurrentStep(prev => prev + 1);
    }
  };

  const handlePrev = () => {
    if (currentStep > 0) {
      setCurrentStep(prev => prev - 1);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-sm animate-fadeIn">
      <div className="relative w-full max-w-lg bg-background-card border border-slate-800 rounded-2xl shadow-2xl p-6 sm:p-8 text-slate-100 font-sans flex flex-col justify-between min-h-[480px]">
        {/* Top Header Bar */}
        <div>
          <div className="flex items-center justify-between pb-3 border-b border-slate-800">
            <div className="flex items-center space-x-2">
              <span className="w-2 h-2 rounded-full bg-trade-green"></span>
              <span className="text-xs font-mono font-bold text-slate-300">Quick Guide • {currentStep + 1} of 5</span>
            </div>

            <div className="flex items-center space-x-2">
              {!isLast && (
                <button
                  onClick={onFinish}
                  className="text-xs text-slate-400 hover:text-white px-2 py-1 rounded hover:bg-slate-800 transition font-mono"
                >
                  Skip
                </button>
              )}
              {isRevisit && (
                <button
                  onClick={onClose}
                  className="p-1 text-slate-400 hover:text-white rounded-lg hover:bg-slate-800 transition"
                >
                  <X className="w-5 h-5" />
                </button>
              )}
            </div>
          </div>

          {/* Educational Disclaimer Pill (PRD Section 6) */}
          <div className="mt-3 py-1 px-2.5 rounded-md bg-amber-500/10 border border-amber-500/20 text-amber-400 text-[11px] font-mono flex items-center space-x-1.5">
            <ShieldAlert className="w-3.5 h-3.5 flex-shrink-0" />
            <span>Paper Trading & Educational Platform • No Real Money Involved</span>
          </div>

          {/* Main Card Content (PRD Section 5) */}
          <div className="mt-6 text-center sm:text-left">
            <div className={`w-14 h-14 rounded-2xl ${activeCard.bg} ${activeCard.color} flex items-center justify-center mb-4 mx-auto sm:mx-0 shadow-lg`}>
              <Icon className="w-7 h-7" />
            </div>

            <div className="inline-block px-2.5 py-0.5 rounded-full text-[10px] font-mono font-bold bg-slate-800 text-slate-300 border border-slate-700 mb-2">
              {activeCard.badge}
            </div>

            <h2 className="text-xl sm:text-2xl font-extrabold text-white tracking-tight mb-2">
              {activeCard.heading}
            </h2>

            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed max-w-md">
              {activeCard.description}
            </p>
          </div>
        </div>

        {/* Bottom Navigation & Progress Dots */}
        <div className="pt-6 border-t border-slate-800 mt-6 space-y-4">
          {/* Progress Dots */}
          <div className="flex items-center justify-center space-x-1.5">
            {cards.map((_, idx) => (
              <div
                key={idx}
                className={`h-1.5 rounded-full transition-all duration-300 ${
                  currentStep === idx
                    ? 'w-6 bg-trade-green'
                    : idx < currentStep
                    ? 'w-1.5 bg-slate-600'
                    : 'w-1.5 bg-slate-800'
                }`}
              />
            ))}
          </div>

          <div className="flex items-center justify-between">
            <button
              onClick={handlePrev}
              disabled={currentStep === 0}
              className={`flex items-center space-x-1.5 px-4 py-2 rounded-xl text-xs font-semibold transition ${
                currentStep === 0
                  ? 'opacity-30 cursor-not-allowed text-slate-600'
                  : 'text-slate-300 hover:bg-slate-800 hover:text-white'
              }`}
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Back</span>
            </button>

            <button
              onClick={handleNext}
              className="px-6 py-2.5 rounded-xl font-bold font-mono text-xs bg-trade-green hover:bg-emerald-500 text-slate-950 shadow-lg shadow-emerald-500/20 flex items-center space-x-2 transition transform hover:-translate-y-0.5"
            >
              <span>{isLast ? 'Start LPU TradeLearn' : 'Next'}</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

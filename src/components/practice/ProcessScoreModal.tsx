import React from 'react';
import { Award, CheckCircle2, AlertTriangle, X, ShieldAlert, TrendingUp } from 'lucide-react';
import { ProcessScore } from '../../types';

interface ProcessScoreModalProps {
  isOpen: boolean;
  score: ProcessScore;
  onClose: () => void;
  onNextScenario: () => void;
}

export const ProcessScoreModal: React.FC<ProcessScoreModalProps> = ({
  isOpen,
  score,
  onClose,
  onNextScenario
}) => {
  if (!isOpen) return null;

  const isGradeA = score.overallScore >= 80;
  const isGradeB = score.overallScore >= 60 && score.overallScore < 80;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-sm animate-fadeIn">
      <div className="relative w-full max-w-lg bg-background-card border border-slate-800 rounded-2xl shadow-2xl p-6 text-slate-100 font-sans">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-slate-800 pb-3 mb-4">
          <div className="flex items-center space-x-2">
            <div className={`p-2.5 rounded-xl border ${
              isGradeA ? 'bg-emerald-500/20 text-emerald-400 border-emerald-500/30' : 'bg-amber-500/20 text-amber-400 border-amber-500/30'
            }`}>
              <Award className="w-6 h-6" />
            </div>
            <div>
              <h3 className="font-extrabold text-white text-lg font-mono">
                Process-Based Scorecard
              </h3>
              <p className="text-xs text-slate-400 font-mono">Decision Quality Review (PRD Section 10)</p>
            </div>
          </div>

          <button onClick={onClose} className="p-1 text-slate-400 hover:text-white rounded-lg">
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Process Principle Alert (PRD Section 10) */}
        <div className="p-3 bg-slate-900 border border-slate-800 rounded-xl text-xs text-slate-300 font-mono space-y-1 mb-4">
          <span className="text-[10px] text-trade-accent font-bold uppercase tracking-wider block">
            Core Trading Rule:
          </span>
          <p className="font-sans text-slate-300 text-xs">
            "A winning trade with poor risk management is a bad trade. A losing trade taken with structural invalidation and sound R:R is a professional trade."
          </p>
        </div>

        {/* Score Breakdown Bars */}
        <div className="grid grid-cols-2 gap-3 mb-4 font-mono text-xs">
          <div className="p-3 bg-slate-950 rounded-xl border border-slate-800">
            <div className="flex justify-between mb-1">
              <span className="text-slate-400 text-[10px]">Structure Reading</span>
              <span className="font-bold text-white">{score.structureScore}/25</span>
            </div>
            <div className="h-1.5 bg-slate-850 rounded-full overflow-hidden">
              <div className="h-full bg-trade-accent" style={{ width: `${(score.structureScore / 25) * 100}%` }} />
            </div>
          </div>

          <div className="p-3 bg-slate-950 rounded-xl border border-slate-800">
            <div className="flex justify-between mb-1">
              <span className="text-slate-400 text-[10px]">Logical Stop Loss</span>
              <span className="font-bold text-white">{score.invalidationScore}/25</span>
            </div>
            <div className="h-1.5 bg-slate-850 rounded-full overflow-hidden">
              <div className="h-full bg-rose-400" style={{ width: `${(score.invalidationScore / 25) * 100}%` }} />
            </div>
          </div>

          <div className="p-3 bg-slate-950 rounded-xl border border-slate-800">
            <div className="flex justify-between mb-1">
              <span className="text-slate-400 text-[10px]">R:R Asymmetry</span>
              <span className="font-bold text-white">{score.riskRewardScore}/25</span>
            </div>
            <div className="h-1.5 bg-slate-850 rounded-full overflow-hidden">
              <div className="h-full bg-emerald-400" style={{ width: `${(score.riskRewardScore / 25) * 100}%` }} />
            </div>
          </div>

          <div className="p-3 bg-slate-950 rounded-xl border border-slate-800">
            <div className="flex justify-between mb-1">
              <span className="text-slate-400 text-[10px]">Risk Discipline</span>
              <span className="font-bold text-white">{score.disciplineScore}/25</span>
            </div>
            <div className="h-1.5 bg-slate-850 rounded-full overflow-hidden">
              <div className="h-full bg-purple-400" style={{ width: `${(score.disciplineScore / 25) * 100}%` }} />
            </div>
          </div>
        </div>

        {/* Overall Score Banner */}
        <div className="p-3.5 rounded-xl bg-slate-900 border border-slate-800 flex items-center justify-between mb-4">
          <div>
            <span className="text-[10px] font-mono text-slate-400 block">Overall Process Score</span>
            <span className={`text-2xl font-black font-mono ${
              isGradeA ? 'text-trade-green' : isGradeB ? 'text-sky-400' : 'text-amber-400'
            }`}>
              {score.overallScore} / 100
            </span>
          </div>
          <div className="text-right">
            <span className="text-[10px] font-mono text-slate-400 block">Outcome</span>
            <span className={`text-xs font-bold font-mono px-2 py-0.5 rounded ${
              score.isTradeWon ? 'bg-emerald-500/20 text-emerald-400' : 'bg-rose-500/20 text-rose-400'
            }`}>
              {score.isTradeWon ? 'Target Hit ✓' : 'Stopped Out ✕'}
            </span>
          </div>
        </div>

        {/* Feedback Text */}
        <div className="p-3 bg-slate-950 rounded-xl border border-slate-800 text-xs space-y-1 mb-5">
          <strong className="text-white block font-mono font-bold">{score.feedbackTitle}</strong>
          <p className="text-slate-300 font-sans leading-relaxed">{score.feedbackText}</p>
        </div>

        {/* Buttons */}
        <div className="flex items-center justify-end space-x-3">
          <button
            onClick={onClose}
            className="px-4 py-2.5 rounded-xl bg-slate-850 text-slate-300 text-xs font-mono hover:text-white"
          >
            Review Chart
          </button>
          <button
            onClick={onNextScenario}
            className="px-5 py-2.5 rounded-xl font-bold bg-trade-green hover:bg-emerald-500 text-slate-950 text-xs font-mono shadow-md"
          >
            Next Practice Scenario
          </button>
        </div>
      </div>
    </div>
  );
};

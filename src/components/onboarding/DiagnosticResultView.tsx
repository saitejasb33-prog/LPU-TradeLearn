import React, { useEffect } from 'react';
import { 
  Award, 
  TrendingUp, 
  AlertTriangle, 
  CheckCircle2, 
  ArrowRight, 
  BarChart2, 
  Sparkles,
  ShieldCheck 
} from 'lucide-react';
import confetti from 'canvas-confetti';
import { useTradeStore } from '../../store/tradeStore';

interface DiagnosticResultViewProps {
  onBuildPlan: () => void;
}

export const DiagnosticResultView: React.FC<DiagnosticResultViewProps> = ({ onBuildPlan }) => {
  const store = useTradeStore();
  const result = store.diagnosticResult;

  useEffect(() => {
    try {
      confetti({
        particleCount: 50,
        spread: 60,
        origin: { y: 0.7 }
      });
    } catch {
      // ignore
    }
  }, []);

  if (!result) return null;

  const breakdownItems = [
    { label: 'Market Basics', score: result.breakdown.marketBasics, color: 'bg-emerald-500' },
    { label: 'Chart Reading', score: result.breakdown.chartReading, color: 'bg-sky-500' },
    { label: 'Market Structure', score: result.breakdown.marketStructure, color: 'bg-indigo-500' },
    { label: 'Risk Management', score: result.breakdown.riskManagement, color: 'bg-amber-500' },
    { label: 'Trade Planning', score: result.breakdown.tradePlanning, color: 'bg-purple-500' },
  ];

  return (
    <div className="min-h-[85vh] flex items-center justify-center p-4 sm:p-6">
      <div className="max-w-2xl w-full bg-background-card border border-slate-800 rounded-2xl shadow-2xl p-6 sm:p-8">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-emerald-500/10 text-emerald-400 text-xs font-semibold mb-3 border border-emerald-500/20">
            <CheckCircle2 className="w-3.5 h-3.5" />
            <span>Diagnostic Assessment Complete</span>
          </div>

          <h1 className="text-3xl font-extrabold text-white tracking-tight">
            Your Trading Skill Assessment
          </h1>
          <p className="text-xs sm:text-sm text-slate-400 mt-1">
            Calculated from 15 institutional price-action and risk metrics.
          </p>
        </div>

        {/* Top Badges: Declared vs Verified (PRD Section 13) */}
        <div className="grid grid-cols-3 gap-3 bg-slate-900/90 p-4 rounded-xl border border-slate-800 text-center mb-6">
          <div className="border-r border-slate-800 pr-2">
            <div className="text-[11px] text-slate-500 uppercase tracking-wider font-semibold">Declared Level</div>
            <div className="text-sm sm:text-base font-bold text-slate-200 mt-1 font-mono">
              {result.declaredLevel}
            </div>
          </div>

          <div className="border-r border-slate-800 pr-2">
            <div className="text-[11px] text-slate-500 uppercase tracking-wider font-semibold">Verified Skill</div>
            <div className="text-sm sm:text-base font-bold text-trade-accent mt-1 font-mono">
              {result.verifiedSkill}
            </div>
          </div>

          <div>
            <div className="text-[11px] text-slate-500 uppercase tracking-wider font-semibold">Overall Score</div>
            <div className="text-sm sm:text-base font-bold text-trade-green mt-1 font-mono">
              {result.overallScore}%
            </div>
          </div>
        </div>

        {/* AI Alignment Rule Callout (PRD Section 9 & 13) */}
        <div className="mb-6 p-4 rounded-xl bg-slate-900/60 border border-slate-700/80 flex items-start space-x-3">
          <Sparkles className="w-5 h-5 text-trade-accent flex-shrink-0 mt-0.5" />
          <div className="text-xs text-slate-300 leading-relaxed">
            <span className="font-semibold text-white block mb-0.5">Assessment Evaluation:</span>
            {result.aiExplanation}
          </div>
        </div>

        {/* Category Breakdown Bars (PRD Section 13) */}
        <div className="space-y-3.5 mb-6">
          <div className="text-xs font-bold text-slate-300 uppercase tracking-wider">Skill Breakdown</div>
          {breakdownItems.map((item, idx) => (
            <div key={idx} className="space-y-1">
              <div className="flex justify-between text-xs font-mono">
                <span className="text-slate-300">{item.label}</span>
                <span className="font-bold text-slate-100">{item.score}%</span>
              </div>
              <div className="w-full h-2 bg-slate-900 rounded-full overflow-hidden border border-slate-800">
                <div
                  className={`h-full ${item.color} transition-all duration-700`}
                  style={{ width: `${item.score}%` }}
                ></div>
              </div>
            </div>
          ))}
        </div>

        {/* Strongest vs Needs Improvement Highlights (PRD Section 13) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-8">
          <div className="p-3.5 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-xs">
            <span className="text-emerald-400 font-bold block mb-1">Your Strongest Area:</span>
            <span className="text-slate-200 font-medium text-sm">{result.strongestArea}</span>
          </div>

          <div className="p-3.5 rounded-xl bg-amber-500/10 border border-amber-500/20 text-xs">
            <span className="text-amber-400 font-bold block mb-1">Needs Improvement:</span>
            <span className="text-slate-200 font-medium text-sm">{result.needsImprovement}</span>
          </div>
        </div>

        {/* Action Button (PRD Section 13) */}
        <button
          onClick={onBuildPlan}
          className="w-full py-3.5 rounded-xl font-bold bg-trade-green hover:bg-emerald-500 text-slate-950 shadow-lg shadow-emerald-500/25 flex items-center justify-center space-x-2 transition transform hover:-translate-y-0.5"
        >
          <span>BUILD MY LEARNING PLAN</span>
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
};

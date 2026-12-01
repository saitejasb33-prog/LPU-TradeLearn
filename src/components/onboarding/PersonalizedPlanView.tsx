import React from 'react';
import { 
  Lock, 
  CheckCircle2, 
  ArrowRight, 
  Compass, 
  Layers, 
  ChevronRight, 
  AlertCircle 
} from 'lucide-react';
import { useTradeStore } from '../../store/tradeStore';

interface PersonalizedPlanViewProps {
  onContinueToAccountSetup: () => void;
}

export const PersonalizedPlanView: React.FC<PersonalizedPlanViewProps> = ({
  onContinueToAccountSetup
}) => {
  const store = useTradeStore();
  const roadmap = store.roadmap;
  const profile = store.profile;

  const currentLevel = profile?.verifiedSkillLevel || 'INTERMEDIATE';
  const targetLevel = 'ADVANCED';

  return (
    <div className="min-h-[85vh] flex items-center justify-center p-4 sm:p-6">
      <div className="max-w-3xl w-full bg-background-card border border-slate-800 rounded-2xl shadow-2xl p-6 sm:p-8">
        {/* Header (PRD Section 14) */}
        <div className="border-b border-slate-800 pb-5 mb-6">
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-trade-accent/10 text-trade-accent text-xs font-semibold mb-3 border border-trade-accent/20">
            <Compass className="w-3.5 h-3.5" />
            <span>Personalized Competency Curriculum</span>
          </div>

          <h1 className="text-3xl font-extrabold text-white tracking-tight">
            Your Personal Trading Roadmap
          </h1>
          <p className="text-xs sm:text-sm text-slate-400 mt-1">
            Tailored progression based on your diagnostic results. Advance by demonstrating mastery.
          </p>

          {/* Level Targets Badge */}
          <div className="mt-4 flex items-center space-x-4 bg-slate-900/90 p-3 rounded-xl border border-slate-800 text-xs font-mono">
            <div>
              <span className="text-slate-500 block text-[10px]">CURRENT LEVEL</span>
              <span className="text-trade-accent font-bold text-sm">{currentLevel}</span>
            </div>
            <ArrowRight className="w-4 h-4 text-slate-600" />
            <div>
              <span className="text-slate-500 block text-[10px]">TARGET LEVEL</span>
              <span className="text-trade-green font-bold text-sm">{targetLevel}</span>
            </div>
          </div>
        </div>

        {/* 7 Levels List (PRD Section 14) */}
        <div className="space-y-3 mb-8">
          {roadmap.map((lvl) => {
            const isCompleted = lvl.progress === 100;
            const isLocked = !lvl.isUnlocked;

            return (
              <div
                key={lvl.id}
                className={`p-4 rounded-xl border transition ${
                  isLocked
                    ? 'bg-slate-950/40 border-slate-800/60 opacity-75'
                    : isCompleted
                    ? 'bg-slate-900/80 border-slate-800 hover:border-slate-700'
                    : 'bg-slate-900/90 border-trade-accent/40 ring-1 ring-trade-accent/20'
                }`}
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-3">
                    <div
                      className={`w-8 h-8 rounded-lg flex items-center justify-center font-mono font-bold text-xs ${
                        isCompleted
                          ? 'bg-emerald-500/20 text-trade-green'
                          : isLocked
                          ? 'bg-slate-800 text-slate-500'
                          : 'bg-trade-accent/20 text-trade-accent'
                      }`}
                    >
                      {lvl.levelNumber}
                    </div>

                    <div>
                      <div className="flex items-center space-x-2">
                        <span className="text-sm font-bold text-white">{lvl.title}</span>
                        {isCompleted && (
                          <span className="text-trade-green font-bold text-xs flex items-center space-x-0.5">
                            <CheckCircle2 className="w-3.5 h-3.5" />
                            <span>Done</span>
                          </span>
                        )}
                        {!isLocked && !isCompleted && (
                          <span className="text-trade-accent font-bold text-xs font-mono">
                            {lvl.progress}%
                          </span>
                        )}
                      </div>
                      <p className="text-xs text-slate-400 mt-0.5">{lvl.description}</p>
                    </div>
                  </div>

                  <div className="flex items-center space-x-3">
                    {isLocked ? (
                      <div className="flex items-center space-x-1.5 text-xs text-slate-500 font-mono">
                        <Lock className="w-3.5 h-3.5 text-slate-500" />
                        <span>Locked</span>
                      </div>
                    ) : (
                      <div className="w-24 h-2 bg-slate-950 rounded-full overflow-hidden border border-slate-800">
                        <div
                          className={`h-full ${
                            isCompleted ? 'bg-trade-green' : 'bg-trade-accent'
                          }`}
                          style={{ width: `${lvl.progress}%` }}
                        ></div>
                      </div>
                    )}
                  </div>
                </div>

                {/* Explicit Reason for Lock (PRD Section 14) */}
                {isLocked && lvl.unlockRequirement && (
                  <div className="mt-2.5 pt-2 border-t border-slate-800/80 flex items-center space-x-1.5 text-[11px] text-amber-400/90 font-mono">
                    <AlertCircle className="w-3 h-3 flex-shrink-0" />
                    <span>{lvl.unlockRequirement}</span>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Action Button */}
        <button
          onClick={onContinueToAccountSetup}
          className="w-full py-3.5 rounded-xl font-bold bg-trade-green hover:bg-emerald-500 text-slate-950 shadow-lg shadow-emerald-500/25 flex items-center justify-center space-x-2 transition transform hover:-translate-y-0.5"
        >
          <span>PROCEED TO PAPER ACCOUNT SETUP</span>
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
};

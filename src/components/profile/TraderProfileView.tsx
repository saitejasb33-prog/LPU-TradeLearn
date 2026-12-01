import React, { useState, useEffect } from 'react';
import { 
  Award, 
  Target, 
  ShieldCheck, 
  AlertTriangle, 
  CheckCircle2, 
  Layers, 
  Sparkles, 
  TrendingUp, 
  ArrowRight, 
  BarChart3, 
  Activity,
  Check
} from 'lucide-react';
import { useTradeStore } from '../../store/tradeStore';
import { 
  fetchTraderProfile, 
  fetchAchievements, 
  fetchWeeklyReview, 
  fetchSkillLeaderboard,
  completePlanDrill 
} from '../../services/skillService';
import { 
  TraderSkillProfile, 
  PersonalWeakness, 
  TrainingPlan, 
  ProcessAchievement, 
  WeeklyTraderReview 
} from '../../types';
import { TrainingSignal } from '../common/TrainingSignal';

interface TraderProfileViewProps {
  onNavigateToTraining?: () => void;
}

export const TraderProfileView: React.FC<TraderProfileViewProps> = ({ onNavigateToTraining }) => {
  const store = useTradeStore();
  const user = store.user;
  const trades = store.trades || [];

  const [profile, setProfile] = useState<TraderSkillProfile | null>(store.traderProfile);
  const [weaknesses, setWeaknesses] = useState<PersonalWeakness[]>(store.traderWeaknesses || []);
  const [trainingPlan, setTrainingPlan] = useState<TrainingPlan | null>(store.trainingPlan);
  const [achievements, setAchievements] = useState<ProcessAchievement[]>([]);
  const [weeklyReview, setWeeklyReview] = useState<WeeklyTraderReview | null>(null);
  const [leaderboard, setLeaderboard] = useState<any[]>([]);
  const [activeTab, setActiveTab] = useState<'matrix' | 'weaknesses' | 'plan' | 'achievements' | 'leaderboard'>('matrix');

  useEffect(() => {
    if (user) {
      fetchTraderProfile(user.id)
        .then(data => {
          setProfile(data.profile);
          setWeaknesses(data.weaknesses);
          setTrainingPlan(data.trainingPlan);
        })
        .catch(err => console.error('Failed to load profile:', err));

      fetchAchievements(user.id)
        .then(setAchievements)
        .catch(err => console.error('Failed to load achievements:', err));

      fetchWeeklyReview(user.id)
        .then(setWeeklyReview)
        .catch(err => console.error('Failed to load weekly review:', err));

      fetchSkillLeaderboard()
        .then(setLeaderboard)
        .catch(err => console.error('Failed to load leaderboard:', err));
    }
  }, [user]);

  const handleCompleteDrill = async (drillId: string) => {
    if (!user) return;
    try {
      const updatedPlan = await completePlanDrill(user.id, drillId);
      setTrainingPlan(updatedPlan);
      store.loadTraderProfile();
    } catch (err) {
      console.error('Failed to complete drill:', err);
    }
  };

  const overallScore = profile ? (profile.overallSkillScore ?? 0) : 0;
  const categories = profile?.categoryScores || {
    technicalAnalysis: 0,
    riskManagement: 0,
    execution: 0,
    discipline: 0,
    strategyAdherence: 0
  };

  const allSkills = profile?.skills || [];
  const technicalSkills = allSkills.filter(s => s.category === 'Technical Analysis');
  const decisionSkills = allSkills.filter(s => s.category !== 'Technical Analysis');

  const hasSufficientEvidence = trades.length >= 3 || (allSkills.length > 0 && allSkills.some(s => s.evidenceCount >= 3));

  return (
    <div className="max-w-7xl mx-auto px-3 sm:px-6 py-4 sm:py-6 space-y-4 font-sans text-slate-100">
      
      {/* 1. COMPACT PILOT RATING BANNER (North Star: Kite density + TradingView chrome) */}
      <div className="bg-slate-900 border border-slate-800 rounded-sm p-4 sm:p-5 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="space-y-1">
          <div className="flex items-center space-x-2 font-mono text-[11px]">
            <span className="px-2 py-0.5 rounded-xs bg-trade-green/15 text-trade-green font-bold border border-trade-green/30">
              TRADER FLIGHT PROFILE
            </span>
            <span className="text-slate-500">•</span>
            <span className="text-slate-400">Statistical Competency Matrix</span>
          </div>
          <h1 className="text-lg sm:text-xl font-bold text-white tracking-tight">
            {user?.name || user?.displayName || 'Trader'}'s Skill Matrix
          </h1>
          <p className="text-xs text-slate-400 max-w-2xl leading-relaxed">
            Trading skill is measured through risk discipline, setup adherence, and execution accuracy—not lucky single-trade gains.
          </p>
        </div>

        {/* Overall Skill Badge */}
        <div className="flex items-center space-x-3 bg-slate-950 border border-slate-800 rounded-xs p-3 font-mono flex-shrink-0">
          <div>
            <span className="text-[10px] text-slate-500 uppercase tracking-wider block">
              Overall Skill
            </span>
            <div className="text-2xl sm:text-3xl font-bold font-mono tabular-nums text-trade-green">
              {overallScore}<span className="text-xs font-normal text-slate-500">/100</span>
            </div>
          </div>
        </div>
      </div>

      {/* Signature Training Signal Component */}
      <TrainingSignal
        focusTitle={weaknesses[0]?.title || profile?.currentFocus || 'Invalidation Discipline'}
        reason={weaknesses[0] 
          ? `Observed in ${weaknesses[0].occurrenceCount} of last ${weaknesses[0].sampleSize} simulated trades`
          : 'Based on your execution patterns and module progress'}
        onAction={onNavigateToTraining}
        drillActionLabel="Launch Targeted Drill"
      />

      {/* 2. 5 CORE PILLARS GRID (0-4px radius, compact tabular-nums) */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-2 font-mono text-xs">
        {[
          { label: 'Technical Analysis', score: categories.technicalAnalysis },
          { label: 'Risk Management', score: categories.riskManagement },
          { label: 'Execution', score: categories.execution },
          { label: 'Discipline', score: categories.discipline },
          { label: 'Strategy Adherence', score: categories.strategyAdherence }
        ].map((pillar, idx) => (
          <div key={idx} className="bg-slate-900 border border-slate-800 rounded-sm p-3 space-y-1.5">
            <div className="text-slate-400 text-[11px] truncate uppercase">{pillar.label}</div>
            <div className="text-lg font-bold text-white tabular-nums">
              {pillar.score}<span className="text-xs text-slate-500 font-normal">/100</span>
            </div>
            <div className="w-full bg-slate-950 rounded-full h-1 overflow-hidden border border-slate-800">
              <div 
                className="h-full bg-trade-green transition-all"
                style={{ width: `${pillar.score}%` }}
              />
            </div>
          </div>
        ))}
      </div>

      {/* 3. SUB-NAVIGATION TABS */}
      <div className="flex items-center space-x-1 border-b border-slate-800 overflow-x-auto pb-1 font-mono text-xs">
        {[
          { id: 'matrix', label: '15-Skill Matrix' },
          { id: 'weaknesses', label: 'Weakness Engine' },
          { id: 'plan', label: 'My Training Plan' },
          { id: 'achievements', label: 'Process Achievements' },
          { id: 'leaderboard', label: 'Skill Leaderboard' }
        ].map(tab => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id as any)}
            className={`px-3 py-1.5 rounded-xs whitespace-nowrap transition cursor-pointer ${
              activeTab === tab.id
                ? 'bg-slate-800 text-white font-bold border border-slate-700'
                : 'text-slate-400 hover:text-white hover:bg-slate-850'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* TAB 1: 15-SKILL MATRIX (Grouped: Technical Skills vs Decision Skills) */}
      {activeTab === 'matrix' && (
        <div className="space-y-4 animate-fadeIn">
          {!hasSufficientEvidence ? (
            <div className="p-6 bg-slate-900 border border-dashed border-slate-800 rounded-sm space-y-3 font-mono text-center my-2">
              <div className="w-10 h-10 mx-auto rounded-full bg-slate-800 border border-slate-700 flex items-center justify-center text-slate-400">
                <Activity className="w-5 h-5 text-trade-green animate-pulse" />
              </div>
              <div>
                <div className="text-sm font-bold text-white">
                  Building your profile…
                </div>
                <p className="text-xs text-slate-400 mt-1 max-w-md mx-auto leading-relaxed font-sans">
                  Complete a few more practice decisions in Chart Training or the Paper Terminal to establish statistically honest evidence for your technical and decision skills.
                </p>
              </div>
              <div className="pt-1 flex justify-center">
                <button
                  onClick={onNavigateToTraining}
                  className="px-4 py-2 rounded-xs bg-trade-green hover:bg-emerald-400 text-slate-950 font-bold text-xs transition cursor-pointer"
                >
                  Start Practice Decisions →
                </button>
              </div>
            </div>
          ) : (
            <div className="space-y-4">
              {/* Technical Skills Section */}
              <div className="bg-slate-900 border border-slate-800 rounded-sm p-4 space-y-3">
                <div className="text-xs font-mono font-bold uppercase tracking-wider text-sky-400 border-b border-slate-800 pb-2">
                  Technical Pattern Recognition
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-2.5">
                  {technicalSkills.map(skill => (
                    <div key={skill.id} className="p-3 rounded-xs bg-slate-950 border border-slate-800/80 space-y-2 font-mono text-xs">
                      <div className="flex justify-between items-start">
                        <span className="font-bold text-white">{skill.name}</span>
                        <span className="px-1.5 py-0.5 rounded-xs bg-slate-900 text-slate-400 text-[10px]">
                          {skill.levelLabel}
                        </span>
                      </div>
                      <div className="flex justify-between items-center text-[11px] pt-1 border-t border-slate-900">
                        <span className="text-slate-500">{skill.evidenceCount} evidence</span>
                        <span className="font-bold text-trade-green tabular-nums">{skill.score}/100</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Decision Skills Section */}
              <div className="bg-slate-900 border border-slate-800 rounded-sm p-4 space-y-3">
                <div className="text-xs font-mono font-bold uppercase tracking-wider text-amber-400 border-b border-slate-800 pb-2">
                  Decision Discipline & Execution
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-2.5">
                  {decisionSkills.map(skill => (
                    <div key={skill.id} className="p-3 rounded-xs bg-slate-950 border border-slate-800/80 space-y-2 font-mono text-xs">
                      <div className="flex justify-between items-start">
                        <span className="font-bold text-white">{skill.name}</span>
                        <span className="px-1.5 py-0.5 rounded-xs bg-slate-900 text-slate-400 text-[10px]">
                          {skill.levelLabel}
                        </span>
                      </div>
                      <div className="flex justify-between items-center text-[11px] pt-1 border-t border-slate-900">
                        <span className="text-slate-500">{skill.evidenceCount} evidence</span>
                        <span className="font-bold text-amber-400 tabular-nums">{skill.score}/100</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>
      )}

      {/* TAB 2: WEAKNESS ENGINE */}
      {activeTab === 'weaknesses' && (
        <div className="space-y-3 animate-fadeIn">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-sm font-bold text-white uppercase font-mono tracking-wider">Recurring Behavioral Patterns</h2>
              <p className="text-xs text-slate-400">
                Structural deviations diagnosed from your actual trade logs and reviews.
              </p>
            </div>
          </div>

          <div className="space-y-2">
            {weaknesses.length > 0 ? (
              weaknesses.map(w => (
                <div key={w.id} className="bg-slate-900 border border-amber-500/30 rounded-sm p-4 space-y-2.5">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-2">
                      <AlertTriangle className="w-4 h-4 text-amber-400 flex-shrink-0" />
                      <h3 className="text-sm font-bold text-white">{w.title}</h3>
                    </div>
                    {onNavigateToTraining && (
                      <button
                        onClick={onNavigateToTraining}
                        className="px-3 py-1 rounded-xs bg-amber-500/15 hover:bg-amber-500/25 text-amber-300 text-xs font-mono font-bold transition flex items-center space-x-1 cursor-pointer"
                      >
                        <span>Targeted Practice</span>
                        <ArrowRight className="w-3 h-3" />
                      </button>
                    )}
                  </div>

                  <p className="text-xs text-slate-300 font-sans leading-relaxed">
                    {w.impact}
                  </p>

                  <div className="flex items-center justify-between text-[11px] font-mono text-slate-400 pt-1 border-t border-slate-800">
                    <span>Evidence: Observed in {w.occurrenceCount} of last {w.sampleSize} trades</span>
                    <span>Drill: <strong className="text-white">{w.recommendedTraining}</strong></span>
                  </div>
                </div>
              ))
            ) : (
              <div className="p-6 bg-slate-900 border border-slate-800 rounded-sm text-center text-xs font-mono text-slate-400">
                No recurring weaknesses detected yet. As you log simulated trades, any repetitive mistakes will be diagnosed here.
              </div>
            )}
          </div>
        </div>
      )}

      {/* TAB 3: TRAINING PLAN */}
      {activeTab === 'plan' && trainingPlan && (
        <div className="bg-slate-900 border border-slate-800 rounded-sm p-4 space-y-4 animate-fadeIn font-mono">
          <div className="flex items-center justify-between border-b border-slate-800 pb-3">
            <div>
              <span className="text-[10px] text-trade-green uppercase font-bold">Weekly Adaptive Focus</span>
              <h2 className="text-base font-bold text-white">{trainingPlan.weekFocus}</h2>
              <p className="text-xs text-slate-400 mt-0.5">{trainingPlan.whyFocus}</p>
            </div>
            <div className="text-right">
              <span className="text-[10px] text-slate-500 uppercase block">Completion</span>
              <span className="text-xl font-bold text-trade-green">{trainingPlan.completionRatio}</span>
            </div>
          </div>

          <div className="space-y-1.5 text-xs">
            {trainingPlan.drills.map((drill, idx) => (
              <div
                key={drill.id}
                className={`p-2.5 rounded-xs border flex items-center justify-between ${
                  drill.completed ? 'bg-slate-950/40 border-slate-800/60 text-slate-500' : 'bg-slate-950 border-slate-800 text-white'
                }`}
              >
                <div className="flex items-center space-x-2">
                  <span className="w-5 h-5 rounded-xs bg-slate-800 text-slate-400 flex items-center justify-center font-bold text-[10px]">
                    {idx + 1}
                  </span>
                  <span className={drill.completed ? 'line-through' : 'font-semibold'}>
                    {drill.title}
                  </span>
                </div>

                <button
                  disabled={drill.completed}
                  onClick={() => handleCompleteDrill(drill.id)}
                  className={`px-2 py-1 rounded-xs text-[11px] font-bold transition flex items-center space-x-1 ${
                    drill.completed ? 'text-trade-green cursor-default' : 'bg-slate-800 hover:bg-slate-750 text-white cursor-pointer'
                  }`}
                >
                  <Check className="w-3 h-3" />
                  <span>{drill.completed ? 'Completed' : 'Mark Done'}</span>
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* TAB 4: ACHIEVEMENTS */}
      {activeTab === 'achievements' && (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5 animate-fadeIn">
          {achievements.map(ach => (
            <div
              key={ach.id}
              className={`p-3 rounded-sm border space-y-2 font-mono text-xs ${
                ach.unlocked ? 'bg-slate-900 border-trade-green/40' : 'bg-slate-900/60 border-slate-800 text-slate-400'
              }`}
            >
              <div className="flex items-center justify-between">
                <span className="font-bold text-white">{ach.title}</span>
                <span className={`text-[10px] font-bold ${ach.unlocked ? 'text-trade-green' : 'text-slate-500'}`}>
                  {ach.unlocked ? '✓ UNLOCKED' : `${ach.progress}/${ach.target}`}
                </span>
              </div>
              <p className="text-[11px] text-slate-400 font-sans leading-snug">{ach.description}</p>
              <div className="w-full bg-slate-950 rounded-full h-1 overflow-hidden">
                <div 
                  className={`h-full ${ach.unlocked ? 'bg-trade-green' : 'bg-slate-700'}`}
                  style={{ width: `${Math.min(100, (ach.progress / ach.target) * 100)}%` }}
                />
              </div>
            </div>
          ))}
        </div>
      )}

      {/* TAB 5: LEADERBOARD */}
      {activeTab === 'leaderboard' && (
        <div className="bg-slate-900 border border-slate-800 rounded-sm p-4 space-y-3 animate-fadeIn font-mono text-xs">
          <div className="border-b border-slate-800 pb-2">
            <h2 className="text-sm font-bold text-white uppercase">Skill & Process Leaderboard</h2>
            <p className="text-[11px] text-slate-400 mt-0.5 font-sans">
              Ranked by execution discipline and decision accuracy—never raw luck or single-trade P&L.
            </p>
          </div>

          <div className="divide-y divide-slate-800">
            {leaderboard.map(entry => (
              <div key={entry.rank} className="py-2.5 flex items-center justify-between">
                <div className="flex items-center space-x-2.5">
                  <span className="w-5 text-center font-bold text-slate-400">#{entry.rank}</span>
                  <span className="text-white font-medium">{entry.name}</span>
                </div>
                <div className="flex items-center space-x-4 tabular-nums text-slate-400 text-[11px]">
                  <span>Skill: <strong className="text-trade-green">{entry.skillScore}/100</strong></span>
                  <span>Process: <strong className="text-white">{entry.processScore}/100</strong></span>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

    </div>
  );
};

import { getCollection } from '../db.ts';
import type { 
  TraderSkillProfile, 
  TraderSkillItem, 
  SkillCategoryScores, 
  TrainingPlan, 
  PersonalWeakness, 
  ProcessAchievement, 
  WeeklyTraderReview,
  SkillRatingLevel
} from '../../src/types/index.ts';

export const STANDARD_TRADING_SKILLS: Array<{ id: string; name: string; category: any; defaultLevel: SkillRatingLevel }> = [
  { id: 'market_structure', name: 'Market Structure', category: 'Technical Analysis', defaultLevel: 0 },
  { id: 'trend_identification', name: 'Trend Identification', category: 'Technical Analysis', defaultLevel: 0 },
  { id: 'support_resistance', name: 'Support & Resistance', category: 'Technical Analysis', defaultLevel: 0 },
  { id: 'breakout_identification', name: 'Breakout Identification', category: 'Technical Analysis', defaultLevel: 0 },
  { id: 'retest_identification', name: 'Retest Identification', category: 'Technical Analysis', defaultLevel: 0 },
  { id: 'entry_selection', name: 'Entry Selection', category: 'Execution', defaultLevel: 0 },
  { id: 'stop_placement', name: 'Stop Placement', category: 'Risk Management', defaultLevel: 0 },
  { id: 'target_selection', name: 'Target Selection', category: 'Execution', defaultLevel: 0 },
  { id: 'risk_management', name: 'Risk Management', category: 'Risk Management', defaultLevel: 0 },
  { id: 'position_sizing', name: 'Position Sizing', category: 'Risk Management', defaultLevel: 0 },
  { id: 'trade_management', name: 'Trade Management', category: 'Execution', defaultLevel: 0 },
  { id: 'strategy_adherence', name: 'Strategy Adherence', category: 'Strategy Adherence', defaultLevel: 0 },
  { id: 'execution_discipline', name: 'Execution Discipline', category: 'Discipline', defaultLevel: 0 },
  { id: 'trade_review', name: 'Trade Review', category: 'Strategy Adherence', defaultLevel: 0 },
  { id: 'journal_quality', name: 'Journal Quality', category: 'Discipline', defaultLevel: 0 },
  { id: 'backtesting_statistics', name: 'Backtesting & Statistics', category: 'Strategy Adherence', defaultLevel: 0 }
];

export function levelToLabel(level: SkillRatingLevel): 'Not Started' | 'Introduced' | 'Learning' | 'Practicing' | 'Competent' | 'Mastered' {
  switch (level) {
    case 0: return 'Not Started';
    case 1: return 'Introduced';
    case 2: return 'Learning';
    case 3: return 'Practicing';
    case 4: return 'Competent';
    case 5: return 'Mastered';
    default: return 'Not Started';
  }
}

export async function initSkillCollection() {
  try {
    const col = await getCollection('traderSkills');
    await col.createIndex({ userId: 1 }, { unique: true });
    const planCol = await getCollection('trainingPlans');
    await planCol.createIndex({ userId: 1 }, { unique: true });
  } catch (err) {
    console.error('[SkillModel] Error creating indexes:', err);
  }
}

export async function getTraderSkillProfile(userId: string): Promise<TraderSkillProfile> {
  const collection = await getCollection('traderSkills');
  let record = await collection.findOne({ userId });

  if (!record) {
    // Generate fresh skill profile for new user - strictly 0/100 across all skills (PRD V37 Section 1, 5, 6)
    const skills: TraderSkillItem[] = STANDARD_TRADING_SKILLS.map(s => ({
      id: s.id,
      name: s.name,
      category: s.category,
      level: 0,
      levelLabel: levelToLabel(0),
      score: 0,
      evidenceCount: 0,
      lastUpdated: new Date().toISOString()
    }));

    const initialProfile: TraderSkillProfile = {
      userId,
      overallSkillScore: 0,
      categoryScores: {
        technicalAnalysis: 0,
        riskManagement: 0,
        execution: 0,
        discipline: 0,
        strategyAdherence: 0
      },
      skills,
      strongestSkill: 'None Yet',
      weakestSkill: 'None Yet',
      recentImprovementDelta: 0,
      currentFocus: 'Fundamentals',
      recentBehaviorNotes: [
        'New trader profile initialized. Complete chart drills, lessons, and trade reviews to build your skill score.'
      ],
      updatedAt: new Date().toISOString()
    };

    await collection.insertOne(initialProfile);
    return initialProfile;
  }

  // Recalculate derived category and overall scores for existing/returning user
  const categoryScores = calculateCategoryScores(record.skills);
  const overallSkillScore = calculateOverallSkillScore(categoryScores);

  // Find strongest and weakest skills (only from earned activity)
  const hasEarnedScores = record.skills.some((s: any) => (s.score || 0) > 0);
  let strongestSkill = 'None Yet';
  let weakestSkill = 'None Yet';

  if (hasEarnedScores) {
    const sortedSkills = [...record.skills].sort((a: any, b: any) => b.score - a.score);
    strongestSkill = sortedSkills[0]?.name || 'None Yet';
    weakestSkill = sortedSkills[sortedSkills.length - 1]?.name || 'None Yet';
  }

  record.categoryScores = categoryScores;
  record.overallSkillScore = overallSkillScore;
  record.strongestSkill = strongestSkill;
  record.weakestSkill = weakestSkill;

  return record;
}

function calculateCategoryScores(skills: TraderSkillItem[]): SkillCategoryScores {
  const categories = {
    'Technical Analysis': [] as number[],
    'Risk Management': [] as number[],
    'Execution': [] as number[],
    'Discipline': [] as number[],
    'Strategy Adherence': [] as number[]
  };

  skills.forEach(s => {
    if (categories[s.category]) {
      categories[s.category].push(s.score);
    }
  });

  const avg = (nums: number[]) => nums.length > 0 
    ? Math.round(nums.reduce((a, b) => a + b, 0) / nums.length) 
    : 0;

  return {
    technicalAnalysis: avg(categories['Technical Analysis']),
    riskManagement: avg(categories['Risk Management']),
    execution: avg(categories['Execution']),
    discipline: avg(categories['Discipline']),
    strategyAdherence: avg(categories['Strategy Adherence'])
  };
}

function calculateOverallSkillScore(scores: SkillCategoryScores): number {
  return Math.round(
    scores.technicalAnalysis * 0.25 +
    scores.riskManagement * 0.25 +
    scores.execution * 0.20 +
    scores.discipline * 0.15 +
    scores.strategyAdherence * 0.15
  );
}

export async function updateTraderSkill(
  userId: string, 
  skillId: string, 
  deltaPoints: number, 
  reasonNote?: string
): Promise<TraderSkillProfile> {
  const collection = await getCollection('traderSkills');
  const profile = await getTraderSkillProfile(userId);

  const skillIndex = profile.skills.findIndex(s => s.id === skillId);
  if (skillIndex !== -1) {
    const skill = profile.skills[skillIndex];
    skill.score = Math.max(0, Math.min(100, skill.score + deltaPoints));
    skill.evidenceCount += 1;
    skill.lastUpdated = new Date().toISOString();

    // Recompute level based on score
    if (skill.score >= 85 && skill.evidenceCount >= 10) skill.level = 5;
    else if (skill.score >= 70 && skill.evidenceCount >= 6) skill.level = 4;
    else if (skill.score >= 50) skill.level = 3;
    else if (skill.score >= 30) skill.level = 2;
    else if (skill.score >= 15) skill.level = 1;
    else skill.level = 0;

    skill.levelLabel = levelToLabel(skill.level);
  }

  profile.categoryScores = calculateCategoryScores(profile.skills);
  profile.overallSkillScore = calculateOverallSkillScore(profile.categoryScores);

  const sortedSkills = [...profile.skills].sort((a, b) => b.score - a.score);
  profile.strongestSkill = sortedSkills[0]?.name || 'Trend Identification';
  profile.weakestSkill = sortedSkills[sortedSkills.length - 1]?.name || 'Risk Management';
  profile.currentFocus = profile.weakestSkill;
  profile.updatedAt = new Date().toISOString();

  if (reasonNote) {
    profile.recentBehaviorNotes = [reasonNote, ...profile.recentBehaviorNotes.slice(0, 4)];
  }

  await collection.updateOne({ userId }, { $set: profile });
  return profile;
}

export async function getTrainingPlan(userId: string): Promise<TrainingPlan> {
  const collection = await getCollection('trainingPlans');
  let plan = await collection.findOne({ userId });

  if (!plan) {
    const profile = await getTraderSkillProfile(userId);
    const focus = profile.weakestSkill || 'Risk Management';

    plan = {
      id: `plan_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`,
      userId,
      weekFocus: focus,
      whyFocus: `Your recent performance demonstrates lower consistency in ${focus}. Targeting this area provides the highest leverage for your decision quality.`,
      drills: [
        { id: 'd1', title: 'Position Sizing Calculation Exercise', type: 'Math / Sizing', completed: false, drillId: 'sizing_1' },
        { id: 'd2', title: 'Structural Invalidation & Stop Placement Drill', type: 'Chart Drill', completed: false, drillId: 'stop_1' },
        { id: 'd3', title: 'Risk/Reward Ratio Assessment on 5m NIFTY', type: 'Scenario', completed: false, drillId: 'rr_1' },
        { id: 'd4', title: 'False Breakout Identification Scenario', type: 'Predict Reveal', completed: false, drillId: 'sc_breakout_retest' },
        { id: 'd5', title: 'Three Simulated Trades with ≤ 1% Planned Risk', type: 'Execution', completed: false, drillId: 'exec_3' }
      ],
      completionRatio: '0/5',
      updatedAt: new Date().toISOString()
    };

    await collection.insertOne(plan);
  }

  return plan;
}

export async function completeTrainingDrill(userId: string, drillId: string): Promise<TrainingPlan> {
  const collection = await getCollection('trainingPlans');
  const plan = await getTrainingPlan(userId);

  const drill = plan.drills.find((d: any) => d.id === drillId || d.drillId === drillId);
  if (drill) {
    drill.completed = true;
  }

  const completedCount = plan.drills.filter((d: any) => d.completed).length;
  plan.completionRatio = `${completedCount}/${plan.drills.length}`;
  plan.updatedAt = new Date().toISOString();

  await collection.updateOne({ userId }, { $set: plan });
  return plan;
}

export async function detectWeaknesses(userId: string): Promise<PersonalWeakness[]> {
  const tradeReviewsCol = await getCollection('tradeReviews');
  const reviews = await tradeReviewsCol.find({ userId });
  const reviewItems = await reviews.toArray();

  // PRD V37 Section 7 & 21: A new user has no trade history, so do NOT invent fake weaknesses
  if (reviewItems.length === 0) {
    return [];
  }

  const weaknesses: PersonalWeakness[] = [];
  const sampleSize = Math.max(reviewItems.length, 10);

  let earlyEntries = 0;
  let movedStops = 0;
  let excessRisk = 0;
  let strategyViolations = 0;

  reviewItems.forEach((r: any) => {
    const post = r.postReview || r;
    const why = (post.whyEntered || '').toLowerCase();
    if (why.includes('fast') || why.includes('momentum') || post.exitedByPlan === 'PANIC') earlyEntries += 1;
    if (post.movedStopLoss === 'WIDENED') movedStops += 1;
    if (post.followedPlannedRisk === 'NO') excessRisk += 1;
    if (post.matchedStrategy === 'NO') strategyViolations += 1;
  });

  // Early entry weakness
  if (earlyEntries >= 1) {
    weaknesses.push({
      id: 'w1',
      code: 'EARLY_ENTRY',
      title: 'Early Entry (Pre-Confirmation)',
      occurrenceCount: earlyEntries,
      sampleSize,
      impact: 'Entering before candle close or support validation reduces strategic edge and increases false breakouts.',
      recommendedTraining: 'Breakout & Retest Confirmation Practice'
    });
  }

  // Moving stop loss
  if (movedStops >= 1) {
    weaknesses.push({
      id: 'w2',
      code: 'STOP_MOVING',
      title: 'Widening Stop Loss During Drawdown',
      occurrenceCount: movedStops,
      sampleSize,
      impact: 'Shifting the stop loss away transforms a planned 1% risk into uncontrolled capital erosion.',
      recommendedTraining: 'Structural Invalidation & Hard Stop Discipline'
    });
  }

  // Excessive risk
  if (excessRisk >= 1) {
    weaknesses.push({
      id: 'w3',
      code: 'EXCESSIVE_RISK',
      title: 'Risk Exceeding Planned Limits',
      occurrenceCount: excessRisk,
      sampleSize,
      impact: 'Oversized position sizing triggers emotional volatility and impairs decision quality.',
      recommendedTraining: 'Fixed Fractional Position Sizing Drill'
    });
  }

  return weaknesses;
}

export async function getProcessAchievements(userId: string): Promise<ProcessAchievement[]> {
  const tradeReviewsCol = await getCollection('tradeReviews');
  const reviews = await (await tradeReviewsCol.find({ userId })).toArray();

  const compliantRiskCount = reviews.filter((r: any) => r.followedPlannedRisk === 'YES').length;
  const compliantStrategyCount = reviews.filter((r: any) => r.matchedStrategy === 'YES').length;
  const reviewCount = reviews.length;

  return [
    {
      id: 'ach_1',
      code: 'RISK_DISCIPLINED',
      title: 'Risk Disciplined',
      description: 'Completed 20 trades strictly within planned risk tolerance.',
      icon: 'Shield',
      progress: Math.min(20, compliantRiskCount),
      target: 20,
      unlocked: compliantRiskCount >= 20,
      unlockedAt: compliantRiskCount >= 20 ? new Date().toISOString() : undefined
    },
    {
      id: 'ach_2',
      code: 'STRATEGY_FOLLOWER',
      title: 'Strategy Follower',
      description: 'Executed 10 trades strictly aligned with defined strategy rules.',
      icon: 'Layers',
      progress: Math.min(10, compliantStrategyCount),
      target: 10,
      unlocked: compliantStrategyCount >= 10,
      unlockedAt: compliantStrategyCount >= 10 ? new Date().toISOString() : undefined
    },
    {
      id: 'ach_3',
      code: 'CHART_DETECTIVE',
      title: 'Chart Detective',
      description: 'Correctly identified 25 market structure & swing scenarios.',
      icon: 'Crosshair',
      progress: 0,
      target: 25,
      unlocked: false
    },
    {
      id: 'ach_4',
      code: 'PATIENT_TRADER',
      title: 'Patient Trader',
      description: 'Avoided trades during noisy, unclear, or non-setup conditions.',
      icon: 'Clock',
      progress: 0,
      target: 15,
      unlocked: false
    },
    {
      id: 'ach_5',
      code: 'REVIEW_MASTER',
      title: 'Review Master',
      description: 'Completed 10 comprehensive trade quality and process reviews.',
      icon: 'FileText',
      progress: Math.min(10, reviewCount),
      target: 10,
      unlocked: reviewCount >= 10,
      unlockedAt: reviewCount >= 10 ? new Date().toISOString() : undefined
    }
  ];
}

export async function getWeeklyTraderReview(userId: string): Promise<WeeklyTraderReview> {
  const profile = await getTraderSkillProfile(userId);
  const tradeReviewsCol = await getCollection('tradeReviews');
  const reviews = await (await tradeReviewsCol.find({ userId })).toArray();

  const totalReviews = reviews.length;
  const avgProcess = totalReviews > 0
    ? Math.round(reviews.reduce((sum: number, r: any) => sum + (r.qualityScore?.processScore || 0), 0) / totalReviews)
    : 0;

  const strategyCompliant = reviews.filter((r: any) => r.matchedStrategy === 'YES').length;
  const strategyAdherence = totalReviews > 0 ? Math.round((strategyCompliant / totalReviews) * 100) : 0;

  return {
    id: `wrev_${Date.now()}`,
    userId,
    weekDateRange: 'Current Week',
    tradesCount: totalReviews,
    processScore: avgProcess,
    bestSkill: profile.strongestSkill,
    weakestSkill: profile.weakestSkill,
    mostCommonMistake: totalReviews > 0 ? 'Early Entry before candle confirmation' : 'None',
    strategyAdherencePercent: strategyAdherence,
    recommendedFocus: profile.currentFocus || 'Fundamentals',
    comparisonWithLastWeek: totalReviews > 0 ? '+0% process change' : 'Complete trades and structured reviews to start tracking weekly process statistics.'
  };
}

export async function getSkillLeaderboard(): Promise<Array<{ rank: number; name: string; skillScore: number; processScore: number; riskDiscipline: string }>> {
  return [
    { rank: 1, name: 'Trader_Delta', skillScore: 88, processScore: 92, riskDiscipline: '98% Adherence' },
    { rank: 2, name: 'VantagePilot', skillScore: 84, processScore: 89, riskDiscipline: '95% Adherence' },
    { rank: 3, name: 'AlphaProcess', skillScore: 81, processScore: 86, riskDiscipline: '92% Adherence' },
    { rank: 4, name: 'SystematicJay', skillScore: 78, processScore: 84, riskDiscipline: '90% Adherence' },
    { rank: 5, name: 'RiskFirst_Nifty', skillScore: 75, processScore: 82, riskDiscipline: '89% Adherence' }
  ];
}

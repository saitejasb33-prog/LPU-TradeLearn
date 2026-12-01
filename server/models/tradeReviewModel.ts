import { getCollection } from '../db.ts';
import type { 
  TradeQualityScore, 
  PreTradePlan, 
  PostTradeReview 
} from '../../src/types/index.ts';
import { updateTraderSkill } from './skillModel.ts';

export async function initTradeReviewCollection() {
  try {
    const col = await getCollection('tradeReviews');
    await col.createIndex({ userId: 1 });
    await col.createIndex({ tradeId: 1, userId: 1 }, { unique: true });
  } catch (err) {
    console.error('[TradeReviewModel] Error initializing collection:', err);
  }
}

export function calculateTradeQualityAndProcessScore(params: {
  tradeResultRupees: number;
  prePlan?: PreTradePlan;
  postReview?: PostTradeReview;
}): TradeQualityScore {
  const { tradeResultRupees, prePlan, postReview } = params;

  let processPoints = 40; // baseline
  let setupQuality: 'EXCELLENT' | 'GOOD' | 'FAIR' | 'POOR' = 'FAIR';
  let entryQuality: 'EXCELLENT' | 'GOOD' | 'FAIR' | 'POOR' = 'GOOD';
  let riskDiscipline: 'EXCELLENT' | 'GOOD' | 'FAIR' | 'POOR' = 'GOOD';
  let strategyAdherence: 'EXCELLENT' | 'GOOD' | 'FAIR' | 'POOR' = 'GOOD';

  const whatYouDidWell: string[] = [];
  const whatNeedsImprovement: string[] = [];
  let skillAffected = 'Trade Management';
  let recommendedPractice = 'Risk Management Drill';

  // 1. Evaluate Pre-trade plan
  if (prePlan) {
    if (prePlan.isComplete) {
      processPoints += 20;
      setupQuality = 'EXCELLENT';
      whatYouDidWell.push('Documented complete trade setup and invalidation level before entry.');
    } else {
      processPoints -= 10;
      setupQuality = 'POOR';
      whatNeedsImprovement.push('Trade executed without a complete pre-trade plan.');
    }

    if (prePlan.plannedRiskPercent && prePlan.plannedRiskPercent <= 1.5) {
      processPoints += 15;
      riskDiscipline = 'EXCELLENT';
      whatYouDidWell.push(`Planned risk disciplined at ${prePlan.plannedRiskPercent}% of equity.`);
    } else if (prePlan.plannedRiskPercent > 3.0) {
      processPoints -= 15;
      riskDiscipline = 'POOR';
      whatNeedsImprovement.push(`Planned risk was excessive (${prePlan.plannedRiskPercent}% of equity).`);
      skillAffected = 'Risk Management';
      recommendedPractice = 'Position Sizing Calculation Drill';
    }
  }

  // 2. Evaluate Post-trade review
  if (postReview) {
    if (postReview.matchedStrategy === 'YES') {
      processPoints += 15;
      strategyAdherence = 'EXCELLENT';
      whatYouDidWell.push('Trade followed predefined strategy rules without deviation.');
    } else if (postReview.matchedStrategy === 'NO') {
      processPoints -= 20;
      strategyAdherence = 'POOR';
      whatNeedsImprovement.push('Trade violated predefined strategy rules.');
      skillAffected = 'Strategy Adherence';
      recommendedPractice = 'Strategy Adherence & Checklist Drill';
    }

    if (postReview.movedStopLoss === 'WIDENED') {
      processPoints -= 25;
      riskDiscipline = 'POOR';
      whatNeedsImprovement.push('Moved stop loss away during adverse price excursion.');
      skillAffected = 'Stop Placement';
      recommendedPractice = 'Structural Invalidation & Hard Stop Discipline';
    } else if (postReview.movedStopLoss === 'NO') {
      processPoints += 10;
      whatYouDidWell.push('Held planned stop loss without emotional tampering.');
    }

    if (postReview.exitedByPlan === 'YES') {
      processPoints += 10;
      whatYouDidWell.push('Exited strictly at target or logical structural invalidation.');
    } else if (postReview.exitedByPlan === 'PANIC') {
      processPoints -= 15;
      whatNeedsImprovement.push('Panic exit triggered by emotional reaction to intra-bar fluctuations.');
      skillAffected = 'Execution Discipline';
      recommendedPractice = 'Market Noise & Emotional Tolerance Drill';
    }
  }

  const finalProcessScore = Math.max(15, Math.min(100, processPoints));
  let processStatus: 'GOOD' | 'MIXED' | 'POOR' = 'MIXED';
  if (finalProcessScore >= 70) processStatus = 'GOOD';
  else if (finalProcessScore < 50) processStatus = 'POOR';

  // PRD Section 8, 9, 23: Crucial differentiation: Process vs Result
  let processBadge = '';
  let resultVsProcess = '';

  const isProfit = tradeResultRupees >= 0;

  if (isProfit && processStatus === 'GOOD') {
    processBadge = 'Positive result, strong process';
    resultVsProcess = 'Well-executed trade where disciplined risk and clean setup delivered an edge-based gain.';
  } else if (isProfit && processStatus !== 'GOOD') {
    processBadge = 'Profit, but poor process';
    resultVsProcess = 'Trade produced a gain, but procedural flaws (excessive risk or rule violations) make this outcome statistically hazardous.';
  } else if (!isProfit && processStatus === 'GOOD') {
    processBadge = 'Loss, but good process';
    resultVsProcess = 'Trade resulted in a loss, but execution was disciplined and risk remained contained. Losses are an expected operational expense in trading.';
  } else {
    processBadge = 'Negative result, weak process';
    resultVsProcess = 'Both the financial result and the decision process were negative. Focus on eliminating rule deviations.';
  }

  return {
    tradeId: postReview?.tradeId || `trd_${Date.now()}`,
    tradeResultRupees,
    overallQualityScore: finalProcessScore,
    processScore: finalProcessScore,
    setupQuality,
    entryQuality,
    riskDiscipline,
    strategyAdherence,
    processBadge,
    processStatus,
    aiCritique: {
      resultVsProcess,
      whatYouDidWell: whatYouDidWell.length > 0 ? whatYouDidWell : ['Maintained active trade logging.'],
      whatNeedsImprovement: whatNeedsImprovement.length > 0 ? whatNeedsImprovement : ['Continue practicing pre-trade invalidation mapping.'],
      skillAffected,
      recommendedPractice
    }
  };
}

export async function saveTradeReview(params: {
  userId: string;
  tradeId: string;
  tradeResultRupees: number;
  prePlan?: PreTradePlan;
  postReview: PostTradeReview;
}): Promise<any> {
  const col = await getCollection('tradeReviews');
  const qualityScore = calculateTradeQualityAndProcessScore({
    tradeResultRupees: params.tradeResultRupees,
    prePlan: params.prePlan,
    postReview: params.postReview
  });

  const reviewDoc = {
    userId: params.userId,
    tradeId: params.tradeId,
    tradeResultRupees: params.tradeResultRupees,
    prePlan: params.prePlan,
    postReview: params.postReview,
    qualityScore,
    createdAt: new Date().toISOString()
  };

  await col.updateOne(
    { userId: params.userId, tradeId: params.tradeId },
    { $set: reviewDoc },
    { upsert: true }
  );

  // Update relevant skill points based on process score
  const scoreDelta = qualityScore.processScore >= 70 ? 6 : qualityScore.processScore >= 50 ? 2 : -2;
  await updateTraderSkill(params.userId, 'risk_management', scoreDelta, `Completed Trade Review for Trade #${params.tradeId.slice(-4)} (Process: ${qualityScore.processScore}/100)`);
  await updateTraderSkill(params.userId, 'trade_review', 5, `Submitted structured trade review.`);

  return reviewDoc;
}

export async function getTradeReview(userId: string, tradeId: string): Promise<any> {
  const col = await getCollection('tradeReviews');
  return await col.findOne({ userId, tradeId });
}

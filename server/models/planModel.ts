import { getCollection } from '../db.ts';
import type { PlanDocument } from '../../src/types/index.ts';

// PRD V27 Section 1 & 5: Authoritative Plan Configuration
export const DEFAULT_PLANS: PlanDocument[] = [
  {
    id: 'plan_free',
    name: 'TRADEMASTER FREE',
    code: 'FREE',
    amount: 0,
    currency: 'INR',
    billingCycle: 'MONTHLY',
    isActive: true,
    features: [
      'Core Trading Academy Curriculum (24 Modules)',
      'Real-Time Paper Trading Terminal with ₹100,000 Starting Cash',
      'Basic Candlestick & Line Charts',
      'Trading Journal & Decision Notes',
      'Personal Dashboard & Learning Roadmap'
    ],
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  },
  {
    id: 'plan_pro_monthly',
    name: 'TRADEMASTER PRO',
    code: 'PRO',
    amount: 40, // PRD V27: Introductory launch price strictly ₹40/month
    currency: 'INR',
    billingCycle: 'MONTHLY',
    isActive: true,
    features: [
      'Advanced AI Trading Coach & Contextual Analysis',
      'Strategy Builder with Custom Automated Signal Testing',
      'Advanced Multi-Timeframe Backtesting Engine',
      'Advanced Analytics & Psychology Win-Loss Metrics',
      'Advanced Risk Analysis & Drawdown Protection Alerts',
      'Detailed Trade Execution Reviews & Screener Insights'
    ],
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  }
];

export async function initPlansCollection(): Promise<void> {
  const collection = await getCollection('plans');
  for (const plan of DEFAULT_PLANS) {
    const existing = await collection.findOne({ code: plan.code });
    if (!existing) {
      await collection.insertOne(plan);
    } else if (existing.code === 'PRO' && existing.amount !== 40) {
      // Ensure launch price is strictly ₹40 (PRD V27 Section 1)
      await collection.updateOne({ code: 'PRO' }, { $set: { amount: 40, updatedAt: new Date().toISOString() } });
    }
  }
}

export async function getActivePlans(): Promise<PlanDocument[]> {
  await initPlansCollection();
  const collection = await getCollection('plans');
  const cursor = await collection.find({ isActive: true });
  return await cursor.toArray();
}

export async function getPlanByCode(code: string): Promise<PlanDocument | null> {
  await initPlansCollection();
  const collection = await getCollection('plans');
  return await collection.findOne({ code: code.toUpperCase() });
}

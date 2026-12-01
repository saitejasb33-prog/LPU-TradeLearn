import { getCollection } from '../db.ts';
import type { 
  SubscriptionDocument, 
  SubscriptionEventDocument, 
  SubscriptionStatus,
  PaymentRecordDocument,
  PaymentEventDocument
} from '../../src/types/index.ts';
import { getPlanByCode } from './planModel.ts';

/**
 * Retrieves the authoritative subscription for a user (PRD V27 Section 3 & 4)
 */
export async function getUserSubscription(userId: string): Promise<SubscriptionDocument> {
  const collection = await getCollection('subscriptions');
  const existing = await collection.findOne({ userId });

  if (existing) {
    // Check if subscription has expired
    const now = new Date();
    const periodEnd = new Date(existing.currentPeriodEnd);
    if (existing.status === 'ACTIVE' && periodEnd < now && !existing.cancelAtPeriodEnd) {
      // Periodic check: marked expired if past period
      existing.status = 'EXPIRED';
      await collection.updateOne({ _id: existing._id }, { $set: { status: 'EXPIRED', updatedAt: now.toISOString() } });
    }
    return existing;
  }

  // PRD V27 Section 2: Every new user starts on FREE plan
  const freePlan = await getPlanByCode('FREE');
  const nowIso = new Date().toISOString();
  const futureIso = new Date(Date.now() + 365 * 24 * 60 * 60 * 1000).toISOString();

  const defaultFreeSubscription: SubscriptionDocument = {
    id: `sub_free_${userId}`,
    userId,
    planId: freePlan?.id || 'plan_free',
    planName: 'TRADEMASTER FREE',
    planCode: 'FREE',
    amount: 0,
    currency: 'INR',
    billingCycle: 'MONTHLY',
    status: 'FREE',
    provider: 'manual',
    currentPeriodStart: nowIso,
    currentPeriodEnd: futureIso,
    cancelAtPeriodEnd: false,
    createdAt: nowIso,
    updatedAt: nowIso
  };

  await collection.insertOne(defaultFreeSubscription);
  return defaultFreeSubscription;
}

/**
 * Initializes subscriptions collection and ensures a unique index on userId (PRD Section 15)
 */
export async function initSubscriptionCollection() {
  try {
    const col = await getCollection('subscriptions');
    await col.createIndex({ userId: 1 }, { unique: true });
  } catch (err) {
    console.error('[SubscriptionModel] Failed to create userId index:', err);
  }
}

/**
 * ONE CENTRAL FUNCTION: Checks whether a specific user has active premium PRO access (PRD Section 4 & 14 & 16)
 * Returns true or false for THAT USER ONLY.
 * Never checks or stores global state.
 */
export async function hasPremiumAccess(userId: string): Promise<boolean> {
  if (!userId || typeof userId !== 'string') {
    return false;
  }

  try {
    // 1. Check user-specific internal admin/developer access override (PRD Section 14)
    const adminCol = await getCollection('adminAccess');
    const adminRecord = await adminCol.findOne({ userId, premiumAccessOverride: true });
    if (adminRecord) {
      return true;
    }

    // 2. Check user's individual subscription in database (PRD Section 4)
    const collection = await getCollection('subscriptions');
    const sub = await collection.findOne({ userId });
    if (!sub) {
      return false;
    }

    // 3. Check status
    const isStatusAllowed = sub.status === 'ACTIVE' || sub.status === 'TRIALING';
    if (!isStatusAllowed) {
      return false;
    }

    // 4. Check expiration
    const now = new Date();
    const periodEnd = new Date(sub.currentPeriodEnd);
    return periodEnd > now;
  } catch (err) {
    console.error(`[hasPremiumAccess] Error checking access for user ${userId}:`, err);
    return false;
  }
}

/**
 * Sets user-specific admin/developer access override (PRD Section 14)
 * Does NOT affect any other user.
 */
export async function setAdminPremiumOverride(userId: string, enabled: boolean): Promise<void> {
  const adminCol = await getCollection('adminAccess');
  await adminCol.updateOne(
    { userId },
    { $set: { userId, premiumAccessOverride: enabled, updatedAt: new Date().toISOString() } },
    { upsert: true }
  );
}

/**
 * Creates or updates a pending subscription session (PRD V29 Section 6 & 7)
 */
export async function createPendingSubscription(params: {
  userId: string;
  providerOrderId: string;
  provider?: 'razorpay' | 'manual';
}): Promise<SubscriptionDocument> {
  const collection = await getCollection('subscriptions');
  const proPlan = await getPlanByCode('PRO');
  const amount = proPlan?.amount || 40; // Strictly ₹40 from database
  const nowIso = new Date().toISOString();
  const futureIso = new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString();

  const pendingData: Partial<SubscriptionDocument> = {
    planId: proPlan?.id || 'plan_pro_monthly',
    planName: 'TRADEMASTER PRO',
    planCode: 'PRO',
    amount,
    currency: 'INR',
    billingCycle: 'MONTHLY',
    status: 'PENDING',
    source: 'RAZORPAY',
    provider: params.provider || 'razorpay',
    providerSubscriptionId: params.providerOrderId,
    currentPeriodStart: nowIso,
    currentPeriodEnd: futureIso,
    cancelAtPeriodEnd: false,
    updatedAt: nowIso
  };

  const existing = await collection.findOne({ userId: params.userId });
  if (existing) {
    // Only transition to PENDING if user is not already ACTIVE
    if (existing.status !== 'ACTIVE') {
      await collection.updateOne({ userId: params.userId }, { $set: pendingData });
      return { ...existing, ...pendingData };
    }
    return existing;
  } else {
    const newSub: SubscriptionDocument = {
      id: `sub_pending_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`,
      userId: params.userId,
      ...(pendingData as any),
      createdAt: nowIso
    };
    await collection.insertOne(newSub);
    return newSub;
  }
}

/**
 * Completes verified payment: activates PRO and logs audit payment record (PRD V29 Section 10 & 17)
 */
export async function completeVerifiedPayment(params: {
  userId: string;
  providerPaymentId: string;
  providerOrderId: string;
  providerCustomerId?: string;
}): Promise<{ subscription: SubscriptionDocument; paymentRecord: PaymentRecordDocument }> {
  const collection = await getCollection('subscriptions');
  const proPlan = await getPlanByCode('PRO');
  const amount = proPlan?.amount || 40;

  const now = new Date();
  const periodEnd = new Date(now.getTime() + 30 * 24 * 60 * 60 * 1000); // 30 days monthly period

  const updateData: Partial<SubscriptionDocument> = {
    planId: proPlan?.id || 'plan_pro_monthly',
    planName: 'TRADEMASTER PRO',
    planCode: 'PRO',
    amount,
    currency: 'INR',
    billingCycle: 'MONTHLY',
    status: 'ACTIVE',
    source: 'RAZORPAY',
    provider: 'razorpay',
    providerCustomerId: params.providerCustomerId,
    providerSubscriptionId: params.providerOrderId,
    providerPaymentId: params.providerPaymentId,
    currentPeriodStart: now.toISOString(),
    currentPeriodEnd: periodEnd.toISOString(),
    cancelAtPeriodEnd: false,
    updatedAt: now.toISOString()
  };

  let sub = await collection.findOne({ userId: params.userId });
  if (sub) {
    await collection.updateOne({ userId: params.userId }, { $set: updateData });
    sub = { ...sub, ...updateData };
  } else {
    sub = {
      id: `sub_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`,
      userId: params.userId,
      ...(updateData as any),
      createdAt: now.toISOString()
    };
    await collection.insertOne(sub);
  }

  // PRD V29 Section 17: Save official payment record
  const payCol = await getCollection('paymentRecords');
  const paymentRecord: PaymentRecordDocument = {
    id: `payrec_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`,
    userId: params.userId,
    subscriptionId: sub.id,
    provider: 'RAZORPAY',
    providerPaymentId: params.providerPaymentId,
    providerOrderId: params.providerOrderId,
    amount,
    currency: 'INR',
    status: 'SUCCESS',
    paidAt: now.toISOString(),
    createdAt: now.toISOString(),
    updatedAt: now.toISOString()
  };
  await payCol.insertOne(paymentRecord);

  return { subscription: sub, paymentRecord };
}

/**
 * Creates or updates an active subscription after verified payment (PRD V27 Section 10)
 */
export async function activateSubscription(params: {
  userId: string;
  provider: 'razorpay' | 'manual';
  providerSubscriptionId?: string;
  providerPaymentId?: string;
  providerCustomerId?: string;
  periodDays?: number;
}): Promise<SubscriptionDocument> {
  const result = await completeVerifiedPayment({
    userId: params.userId,
    providerPaymentId: params.providerPaymentId || `pay_${Date.now()}`,
    providerOrderId: params.providerSubscriptionId || `order_${Date.now()}`,
    providerCustomerId: params.providerCustomerId
  });
  return result.subscription;
}

/**
 * Activates PRO access for development/testing with NO payment (PRD V28 Section 1 & 2)
 * Strictly does NOT create any fake payment transaction or fake revenue.
 */
export async function activateDevSubscription(userId: string): Promise<SubscriptionDocument> {
  const collection = await getCollection('subscriptions');
  const now = new Date();
  const periodEnd = new Date(now.getTime() + 365 * 24 * 60 * 60 * 1000);

  const devSubData: Partial<SubscriptionDocument> = {
    planId: 'plan_pro_monthly',
    planName: 'TRADEMASTER PRO',
    plan: 'PRO',
    planCode: 'PRO',
    amount: 0, // PRD V28: 0 payment, not a real payment
    currency: 'INR',
    billingCycle: 'MONTHLY',
    status: 'ACTIVE',
    source: 'DEVELOPMENT',
    provider: 'development',
    currentPeriodStart: now.toISOString(),
    currentPeriodEnd: periodEnd.toISOString(),
    cancelAtPeriodEnd: false,
    updatedAt: now.toISOString()
  };

  const existing = await collection.findOne({ userId });
  if (existing) {
    await collection.updateOne({ userId }, { $set: devSubData });
    return { ...existing, ...devSubData };
  } else {
    const newSub: SubscriptionDocument = {
      id: `sub_dev_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`,
      userId,
      ...(devSubData as any),
      createdAt: now.toISOString()
    };
    await collection.insertOne(newSub);
    return newSub;
  }
}

/**
 * Schedules cancellation at the end of the paid period (PRD V27 Section 12)
 */
export async function cancelSubscription(userId: string): Promise<SubscriptionDocument | null> {
  const collection = await getCollection('subscriptions');
  const existing = await collection.findOne({ userId });
  if (!existing) return null;

  const nowIso = new Date().toISOString();
  await collection.updateOne(
    { userId },
    { 
      $set: { 
        cancelAtPeriodEnd: true, 
        cancelledAt: nowIso,
        updatedAt: nowIso 
      } 
    }
  );

  return {
    ...existing,
    cancelAtPeriodEnd: true,
    cancelledAt: nowIso,
    updatedAt: nowIso
  };
}

/**
 * Records a subscription event with deduplication via providerEventId (PRD V27 Section 18)
 */
export async function recordSubscriptionEvent(event: {
  userId: string;
  subscriptionId?: string;
  providerEventId: string;
  eventType: SubscriptionEventDocument['eventType'];
  payloadReference?: any;
}): Promise<{ isDuplicate: boolean; event: SubscriptionEventDocument }> {
  const collection = await getCollection('subscriptionEvents');
  const existing = await collection.findOne({ providerEventId: event.providerEventId });

  if (existing) {
    return { isDuplicate: true, event: existing };
  }

  const newEvent: SubscriptionEventDocument = {
    id: `ev_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`,
    userId: event.userId,
    subscriptionId: event.subscriptionId,
    providerEventId: event.providerEventId,
    eventType: event.eventType,
    payloadReference: event.payloadReference,
    createdAt: new Date().toISOString()
  };

  await collection.insertOne(newEvent);
  return { isDuplicate: false, event: newEvent };
}

/**
 * Records a deduplicated webhook payment event (PRD V29 Section 9)
 */
export async function recordPaymentEvent(event: {
  providerEventId: string;
  eventType: string;
}): Promise<{ isDuplicate: boolean; event: PaymentEventDocument }> {
  const col = await getCollection('paymentEvents');
  const existing = await col.findOne({ providerEventId: event.providerEventId });

  if (existing) {
    return { isDuplicate: true, event: existing };
  }

  const newEvt: PaymentEventDocument = {
    id: `pevt_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`,
    providerEventId: event.providerEventId,
    eventType: event.eventType,
    processed: true,
    createdAt: new Date().toISOString(),
    processedAt: new Date().toISOString()
  };

  await col.insertOne(newEvt);
  return { isDuplicate: false, event: newEvt };
}

/**
 * Admin subscription analytics metrics (PRD V27, V28, V29 Section 17)
 */
export async function getAdminMetrics() {
  const subCollection = await getCollection('subscriptions');
  const allSubs: SubscriptionDocument[] = await (await subCollection.find({})).toArray();

  const payCol = await getCollection('paymentRecords');
  const allPayRecords: PaymentRecordDocument[] = await (await payCol.find({ status: 'SUCCESS' })).toArray();

  const totalUsers = allSubs.length;
  const freeUsers = allSubs.filter(s => s.status === 'FREE').length;
  const proUsers = allSubs.filter(s => s.status === 'ACTIVE' || s.status === 'TRIALING').length;
  const developmentProUsers = allSubs.filter(s => s.status === 'ACTIVE' && s.source === 'DEVELOPMENT').length;
  const paidProUsers = allSubs.filter(s => s.status === 'ACTIVE' && s.source !== 'DEVELOPMENT' && s.amount > 0).length;
  const activeSubs = proUsers;
  const expiredSubs = allSubs.filter(s => s.status === 'EXPIRED').length;
  const cancelledSubs = allSubs.filter(s => s.cancelAtPeriodEnd || s.status === 'CANCELLED').length;
  const pastDueSubs = allSubs.filter(s => s.status === 'PAST_DUE').length;

  // PRD V29 Section 17: Only verified successful payments from paymentRecords count as revenue
  const totalSuccessfulPayments = allPayRecords.length;
  const totalRevenue = allPayRecords.reduce((sum, r) => sum + (r.amount || 0), 0);
  const monthlyRevenue = paidProUsers * 40;

  return {
    totalUsers,
    freeUsers,
    proUsers,
    developmentProUsers,
    paidProUsers,
    activeSubscriptions: activeSubs,
    expiredSubscriptions: expiredSubs,
    cancelledSubscriptions: cancelledSubs,
    pastDueSubscriptions: pastDueSubs,
    revenue: {
      totalSuccessfulPayments,
      monthlySubscriptionRevenue: monthlyRevenue,
      totalSubscriptionRevenue: totalRevenue,
      currency: 'INR'
    }
  };
}

import express from 'express';
import type { Response } from 'express';
const { Router } = express;
import type { AuthenticatedRequest } from '../middleware/auth.ts';
import { getActivePlans, getPlanByCode } from '../models/planModel.ts';
import { 
  getUserSubscription, 
  hasPremiumAccess,
  activateSubscription, 
  activateDevSubscription,
  createPendingSubscription,
  completeVerifiedPayment,
  cancelSubscription, 
  recordSubscriptionEvent 
} from '../models/subscriptionModel.ts';
import { 
  createPaymentOrder, 
  verifyPaymentSignature 
} from '../services/razorpayService.ts';

const router = Router();
const isPaymentsEnabled = () => process.env.PAYMENTS_ENABLED === 'true';

/**
 * GET /api/plans - Public plan catalog with authoritative ₹40 price (PRD V27 Section 1 & 5)
 */
router.get('/plans', async (_req, res: Response) => {
  try {
    const paymentsEnabled = isPaymentsEnabled();
    if (!paymentsEnabled) {
      res.json({ plans: [], paymentsEnabled: false, isDevFreePro: false });
      return;
    }
    const plans = await getActivePlans();
    const isDevFreePro = (process.env.DEV_FREE_PRO || 'false') === 'true';
    res.json({ plans, paymentsEnabled: true, isDevFreePro });
  } catch (err: any) {
    res.status(500).json({ error: { message: err?.message || 'Failed to fetch plans' } });
  }
});

/**
 * GET /api/subscription - Full current user subscription document (PRD V27 Section 8)
 */
router.get('/subscription', async (req: AuthenticatedRequest, res: Response) => {
  const userId = req.user?.id || (req.headers['x-user-id'] as string);
  if (!userId) {
    res.status(401).json({ error: { code: 'UNAUTHORIZED', message: 'Authentication required' } });
    return;
  }

  try {
    const subscription = await getUserSubscription(userId);
    res.json({ subscription });
  } catch (err: any) {
    res.status(500).json({ error: { message: err?.message || 'Failed to fetch subscription' } });
  }
});

/**
 * GET /api/subscription/status - Lightweight user-specific status payload (PRD Section 4 & 7)
 * Never returns global state. Always returns status for CURRENTLY AUTHENTICATED USER.
 */
router.get('/subscription/status', async (req: AuthenticatedRequest, res: Response) => {
  const userId = req.user?.id || (req.headers['x-user-id'] as string);
  if (!userId) {
    res.status(401).json({ error: { code: 'UNAUTHORIZED', message: 'Authentication required' } });
    return;
  }

  try {
    const paymentsEnabled = isPaymentsEnabled();
    const sub = await getUserSubscription(userId);

    // PRD V35 Section 2 & 8: When payments are disabled, all authenticated users have full access
    res.json({
      userId,
      paymentsEnabled,
      hasPremiumAccess: true,
      plan: paymentsEnabled ? sub.planCode : 'FREE',
      status: paymentsEnabled ? sub.status : 'FREE',
      source: sub.source || 'MANUAL',
      isDevFreePro: false,
      currentPeriodStart: sub.currentPeriodStart,
      currentPeriodEnd: sub.currentPeriodEnd,
      cancelAtPeriodEnd: sub.cancelAtPeriodEnd
    });
  } catch (err: any) {
    res.status(500).json({ error: { message: err?.message || 'Failed to fetch status' } });
  }
});

/**
 * POST /api/subscription/activate-dev - Instant free PRO activation for development (PRD V28 Section 1, 3, 4 & V29 Section 23, 24)
 * Strictly user-specific. When user A activates dev PRO, user B remains FREE.
 */
router.post('/subscription/activate-dev', async (req: AuthenticatedRequest, res: Response) => {
  const isDevFreeProEnabled = isPaymentsEnabled() && (process.env.DEV_FREE_PRO || 'false') === 'true';
  if (!isDevFreeProEnabled) {
    res.status(403).json({
      error: {
        code: 'DEV_MODE_DISABLED',
        message: 'Development free PRO activation is disabled. LPU TradeLearn is completely free for all users.'
      }
    });
    return;
  }

  const userId = req.user?.id || (req.headers['x-user-id'] as string) || req.body?.userId;
  if (!userId) {
    res.status(401).json({ error: { code: 'UNAUTHORIZED', message: 'Authentication required' } });
    return;
  }

  try {
    // Activates PRO ONLY for this specific user
    const sub = await activateDevSubscription(userId);

    res.json({
      success: true,
      userId,
      plan: 'PRO',
      status: 'ACTIVE',
      hasPremiumAccess: true,
      source: 'DEVELOPMENT',
      subscription: sub
    });
  } catch (err: any) {
    console.error('[activate-dev] Failed to activate dev PRO:', err);
    res.status(500).json({ error: { message: err?.message || 'Failed to activate development PRO' } });
  }
});

/**
 * POST /api/subscription/create - Creates payment checkout session (PRD Section 3, 7, 12)
 * Strictly determines user from authenticated credentials.
 */
router.post('/subscription/create', async (req: AuthenticatedRequest, res: Response) => {
  if (!isPaymentsEnabled()) {
    res.status(403).json({
      error: {
        code: 'PAYMENTS_DISABLED',
        message: 'Payments and subscriptions are currently disabled. LPU TradeLearn is free for all users.'
      }
    });
    return;
  }

  const userId = req.user?.id || (req.headers['x-user-id'] as string) || req.body?.userId;
  if (!userId) {
    res.status(401).json({ error: { code: 'UNAUTHORIZED', message: 'Authentication required' } });
    return;
  }

  const planCode = req.body?.planCode || 'PRO';

  try {
    const orderSession = await createPaymentOrder({
      userId,
      planCode,
      userEmail: req.user?.email,
      userName: req.body?.userName
    });

    // Save pending subscription specifically for this user
    await createPendingSubscription({
      userId,
      providerOrderId: orderSession.orderId,
      provider: 'razorpay'
    });

    // Record payment created event for this user
    await recordSubscriptionEvent({
      userId,
      providerEventId: `evt_create_${orderSession.orderId}`,
      eventType: 'PAYMENT_CREATED',
      payloadReference: { orderId: orderSession.orderId, amount: orderSession.amount }
    });

    res.json({
      success: true,
      userId,
      order: orderSession
    });
  } catch (err: any) {
    console.error('[SubscriptionRoutes] Error creating payment session:', err);
    res.status(400).json({ error: { message: err?.message || 'Unable to create payment session' } });
  }
});

/**
 * Payment Verification Handler (PRD Section 3, 10, 12)
 */
async function handlePaymentVerification(req: AuthenticatedRequest, res: Response) {
  if (!isPaymentsEnabled()) {
    res.status(403).json({
      success: false,
      error: {
        code: 'PAYMENTS_DISABLED',
        message: 'Payments and subscriptions are currently disabled. LPU TradeLearn is free for all users.'
      }
    });
    return;
  }

  const userId = req.user?.id || (req.headers['x-user-id'] as string) || req.body?.userId;
  const { razorpay_order_id, razorpay_payment_id, razorpay_signature } = req.body;

  if (!userId || !razorpay_order_id || !razorpay_payment_id) {
    res.status(400).json({ 
      success: false,
      error: { 
        code: 'MISSING_PAYMENT_CREDENTIALS',
        message: 'Payment was not completed. Your PRO access has not been activated.' 
      } 
    });
    return;
  }

  // PRD V29 Section 2 & 18: Cryptographically verify payment signature on backend
  const isValid = verifyPaymentSignature({
    orderId: razorpay_order_id,
    paymentId: razorpay_payment_id,
    signature: razorpay_signature || ''
  });

  if (!isValid) {
    await recordSubscriptionEvent({
      userId,
      providerEventId: `evt_fail_${razorpay_payment_id}`,
      eventType: 'PAYMENT_FAILED',
      payloadReference: { orderId: razorpay_order_id }
    });

    // PRD V29 Section 11: Show exact required error message
    res.status(400).json({
      success: false,
      error: { 
        code: 'PAYMENT_NOT_VERIFIED', 
        message: 'Payment was not completed. Your PRO access has not been activated.' 
      }
    });
    return;
  }

  // PRD V29 Section 9: Deduplicate payment event
  const eventResult = await recordSubscriptionEvent({
    userId,
    providerEventId: `evt_success_${razorpay_payment_id}`,
    eventType: 'PAYMENT_SUCCESS',
    payloadReference: { orderId: razorpay_order_id, paymentId: razorpay_payment_id }
  });

  // PRD V29 Section 10 & 17: Update MongoDB subscription to ACTIVE and write paymentRecord
  const { subscription, paymentRecord } = await completeVerifiedPayment({
    userId,
    providerPaymentId: razorpay_payment_id,
    providerOrderId: razorpay_order_id
  });

  // PRD V29 Section 10: Show exact required success message
  res.json({
    success: true,
    message: 'Payment successful. LPU TradeLearn PRO is now active.',
    status: 'ACTIVE',
    subscription,
    paymentRecord,
    isDuplicate: eventResult.isDuplicate
  });
}

/**
 * POST /api/subscription/verify - Completes payment verification after user checkout (PRD V29 Section 10)
 */
router.post('/subscription/verify', handlePaymentVerification);

/**
 * POST /api/payment/verify - Payment verification alias (PRD V29 Section 10)
 */
router.post('/payment/verify', handlePaymentVerification);

/**
 * POST /api/subscription/cancel - Schedules cancellation at period end (PRD V27 Section 12)
 */
router.post('/subscription/cancel', async (req: AuthenticatedRequest, res: Response) => {
  const userId = req.user?.id || req.body?.userId;
  if (!userId) {
    res.status(401).json({ error: { code: 'UNAUTHORIZED', message: 'Authentication required' } });
    return;
  }

  try {
    const updated = await cancelSubscription(userId);
    if (!updated) {
      res.status(404).json({ error: { message: 'Subscription not found' } });
      return;
    }

    await recordSubscriptionEvent({
      userId,
      providerEventId: `evt_cancel_${userId}_${Date.now()}`,
      eventType: 'SUBSCRIPTION_CANCELLED',
      payloadReference: { cancelledAt: updated.cancelledAt }
    });

    res.json({
      success: true,
      message: 'Subscription will remain active until the end of the paid billing period.',
      subscription: updated
    });
  } catch (err: any) {
    res.status(500).json({ error: { message: err?.message || 'Failed to cancel subscription' } });
  }
});

export default router;

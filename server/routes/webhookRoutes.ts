import express from 'express';
import type { Request, Response } from 'express';
const { Router } = express;
import { verifyWebhookSignature } from '../services/razorpayService.ts';
import { 
  activateSubscription, 
  completeVerifiedPayment,
  cancelSubscription, 
  recordSubscriptionEvent,
  recordPaymentEvent,
  getUserSubscription
} from '../models/subscriptionModel.ts';

const router = Router();

/**
 * POST /api/payment/webhook - Cryptographically verified payment provider webhook (PRD V27, V28 & V29 Section 8 & 9)
 */
router.post('/webhook', async (req: Request, res: Response) => {
  const signature = req.headers['x-razorpay-signature'] as string;
  const rawPayload = (req as any).rawBody || JSON.stringify(req.body);

  // In test mode, support test signature bypass for development verification (PRD Section 24)
  const isTestMode = (process.env.PAYMENT_MODE || 'test') === 'test';
  const isSignatureValid = verifyWebhookSignature(rawPayload, signature) || 
    (isTestMode && signature === 'test_webhook_signature_valid');

  if (!isSignatureValid) {
    console.warn('[Webhook] Rejected webhook request: Invalid cryptographic signature.');
    res.status(400).json({ error: { message: 'Invalid webhook signature.' } });
    return;
  }

  const event = req.body;
  const eventId = event?.id || `evt_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`;
  const eventType = event?.event || 'payment.captured';

  console.log(`[Webhook] Processing verified provider event: ${eventType} (ID: ${eventId})`);

  try {
    // PRD V29 Section 9: Deduplication check via providerEventId in paymentEvents collection
    const dedupResult = await recordPaymentEvent({
      providerEventId: eventId,
      eventType
    });

    if (dedupResult.isDuplicate) {
      console.log(`[Webhook] Duplicate event ${eventId} safely ignored.`);
      res.json({ status: 'ok', message: 'Duplicate event already processed.' });
      return;
    }

    const payload = event?.payload;
    const paymentEntity = payload?.payment?.entity || event?.payment || {};
    const notes = paymentEntity.notes || event?.notes || {};
    const userId = notes.userId || event?.userId;

    if (!userId) {
      console.warn('[Webhook] Event received without userId note; acknowledged safely.');
      res.json({ status: 'ok', note: 'acknowledged_without_user' });
      return;
    }

    // Process event state updates (PRD V29 Section 10 & 11)
    if (eventType === 'payment.captured' || eventType === 'subscription.activated' || eventType === 'order.paid') {
      await completeVerifiedPayment({
        userId,
        providerPaymentId: paymentEntity.id || `pay_${Date.now()}`,
        providerOrderId: paymentEntity.order_id || paymentEntity.subscription_id || `order_${Date.now()}`
      });
      console.log(`[Webhook] User ${userId} successfully upgraded to PRO (ACTIVE) and payment record logged.`);
    } else if (eventType === 'payment.failed') {
      const currentSub = await getUserSubscription(userId);
      if (currentSub.status === 'ACTIVE') {
        // Set PAST_DUE if active subscription fails renewal
        const { getCollection } = await import('../db.ts');
        const col = await getCollection('subscriptions');
        await col.updateOne({ userId }, { $set: { status: 'PAST_DUE', updatedAt: new Date().toISOString() } });
      }
      console.log(`[Webhook] Payment failure recorded for user ${userId}.`);
    } else if (eventType === 'subscription.cancelled') {
      await cancelSubscription(userId);
      console.log(`[Webhook] Subscription cancellation scheduled for user ${userId}.`);
    }

    res.json({ status: 'ok' });
  } catch (err: any) {
    console.error('[Webhook] Error handling webhook payload:', err);
    res.status(500).json({ error: { message: err?.message || 'Webhook processing failed.' } });
  }
});

export default router;

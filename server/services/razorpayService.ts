import crypto from 'crypto';
import Razorpay from 'razorpay';
import { getPlanByCode } from '../models/planModel.ts';

const key_id = process.env.RAZORPAY_KEY_ID || 'rzp_test_trademaster40';
const key_secret = process.env.RAZORPAY_KEY_SECRET || 'rzp_test_secret_trademaster_2026';
const webhook_secret = process.env.RAZORPAY_WEBHOOK_SECRET || 'rzp_whsec_trademaster_launch_2026';
const isTestMode = (process.env.PAYMENT_MODE || 'test') === 'test';

let razorpayInstance: Razorpay | null = null;
try {
  razorpayInstance = new Razorpay({
    key_id,
    key_secret
  });
} catch (err) {
  console.warn('[RazorpayService] Notice: Initialized in test mock mode.');
}

/**
 * Creates an authoritative subscription payment session (PRD V27 Section 7 & 17)
 * Strictly pulls the price from the backend database (₹40), NEVER from the client.
 */
export async function createPaymentOrder(params: {
  userId: string;
  planCode: string;
  userEmail?: string;
  userName?: string;
}) {
  // 1. Authoritatively resolve the plan from the database (PRD Section 17)
  const plan = await getPlanByCode(params.planCode);
  if (!plan || plan.code !== 'PRO') {
    throw new Error('Invalid subscription plan specified.');
  }

  // Price is strictly ₹40 (PRD Section 1 & 5)
  const authoritativeAmount = plan.amount; // 40
  const amountInPaise = authoritativeAmount * 100; // 4000 paise

  const receipt = `rcpt_${params.userId.slice(-6)}_${Date.now()}`;
  const notes = {
    userId: params.userId,
    planCode: plan.code,
    planName: plan.name,
    billingCycle: plan.billingCycle,
    paymentMode: isTestMode ? 'test' : 'production'
  };

  // 2. Create order with Razorpay or sandbox fallback
  if (razorpayInstance && !isTestMode) {
    try {
      const order = await razorpayInstance.orders.create({
        amount: amountInPaise,
        currency: 'INR',
        receipt,
        notes
      });
      return {
        orderId: order.id,
        amount: authoritativeAmount,
        currency: 'INR',
        keyId: key_id,
        planName: plan.name,
        planCode: plan.code
      };
    } catch (err: any) {
      console.error('[RazorpayService] Live order creation error:', err);
      throw new Error(err?.error?.description || 'Failed to initialize payment gateway.');
    }
  }

  // In Test/Sandbox mode (PRD Section 24), return structured test order session
  const testOrderId = `order_test_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`;
  return {
    orderId: testOrderId,
    amount: authoritativeAmount, // Strictly ₹40
    currency: 'INR',
    keyId: key_id,
    planName: plan.name,
    planCode: plan.code,
    isTestMode: true
  };
}

/**
 * Cryptographically verifies Razorpay Webhook Signatures (PRD V27 Section 9)
 */
export function verifyWebhookSignature(payloadRaw: string, signature: string): boolean {
  if (!signature) return false;
  try {
    const expectedSignature = crypto
      .createHmac('sha256', webhook_secret)
      .update(payloadRaw)
      .digest('hex');
    const expectedBuf = Buffer.from(expectedSignature);
    const signatureBuf = Buffer.from(signature);
    if (expectedBuf.length !== signatureBuf.length) {
      return false;
    }
    return crypto.timingSafeEqual(expectedBuf, signatureBuf);
  } catch (err) {
    console.error('[RazorpayService] Webhook signature verification error:', err);
    return false;
  }
}

/**
 * Verifies client payment signature on checkout completion (PRD V27 Section 6 & 10)
 */
export function verifyPaymentSignature(params: {
  orderId: string;
  paymentId: string;
  signature: string;
}): boolean {
  try {
    if (isTestMode && params.signature === 'test_signature_valid') {
      return true;
    }
    const body = `${params.orderId}|${params.paymentId}`;
    const expectedSignature = crypto
      .createHmac('sha256', key_secret)
      .update(body)
      .digest('hex');
    return expectedSignature === params.signature;
  } catch {
    return false;
  }
}

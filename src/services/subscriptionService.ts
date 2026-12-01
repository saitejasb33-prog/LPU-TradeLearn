import { 
  PlanDocument, 
  SubscriptionDocument, 
  SubscriptionStatus,
  RazorpayCheckoutOptions 
} from '../types';

const API_BASE = '/api';

/**
 * Loads the official Razorpay Checkout JavaScript SDK
 */
export function loadRazorpayScript(): Promise<boolean> {
  // PRD V35 Section 6: Razorpay disabled for free release phase
  return Promise.resolve(false);
}

/**
 * Fetches authoritative plan catalog from the backend (PRD V27 Section 1 & 5)
 */
export async function fetchActivePlans(): Promise<PlanDocument[]> {
  try {
    const res = await fetch(`${API_BASE}/plans`);
    if (!res.ok) throw new Error('Failed to load plans');
    const data = await res.json();
    return data.plans || [];
  } catch (err) {
    console.error('[SubscriptionService] fetchActivePlans error:', err);
    // Fallback matching backend authoritative ₹40 launch pricing
    return [
      {
        id: 'plan_pro_monthly',
        name: 'LPU TradeLearn PRO',
        code: 'PRO',
        amount: 40,
        currency: 'INR',
        billingCycle: 'MONTHLY',
        isActive: true,
        features: [
          'Advanced AI Trading Coach & Contextual Analysis',
          'Strategy Builder with Custom Automated Signal Testing',
          'Advanced Multi-Timeframe Backtesting Engine',
          'Advanced Analytics & Psychology Win-Loss Metrics',
          'Advanced Risk Analysis & Drawdown Protection Alerts'
        ],
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString()
      }
    ];
  }
}

/**
 * Fetches authoritative plans and server development flag configuration (PRD V28 & V29)
 */
export async function fetchPlansWithConfig(): Promise<{ plans: PlanDocument[]; isDevFreePro: boolean }> {
  try {
    const res = await fetch(`${API_BASE}/plans`);
    if (!res.ok) throw new Error('Failed to load plans');
    const data = await res.json();
    return {
      plans: data.plans || [],
      isDevFreePro: !!data.isDevFreePro
    };
  } catch (err) {
    console.error('[SubscriptionService] fetchPlansWithConfig error:', err);
    return {
      plans: [],
      isDevFreePro: false
    };
  }
}

export interface SubscriptionStatusResponse {
  userId: string;
  plan: string;
  status: SubscriptionStatus;
  hasPremiumAccess: boolean;
  source?: string;
  isDevFreePro?: boolean;
  currentPeriodStart?: string;
  currentPeriodEnd?: string;
  cancelAtPeriodEnd?: boolean;
}

/**
 * Fetches user-specific status from backend /api/subscription/status (PRD Section 4 & 7)
 */
export async function fetchSubscriptionStatus(userId: string): Promise<SubscriptionStatusResponse> {
  if (!userId) {
    return {
      userId: '',
      plan: 'FREE',
      status: 'FREE',
      hasPremiumAccess: false
    };
  }

  const res = await fetch(`${API_BASE}/subscription/status`, {
    headers: {
      'x-user-id': userId,
      'Authorization': `Bearer ${userId}`
    }
  });

  if (!res.ok) {
    throw new Error('Failed to fetch subscription status');
  }

  return await res.json();
}

/**
 * Fetches the user's current subscription from backend (PRD V27 Section 8)
 */
export async function fetchUserSubscription(userId: string): Promise<SubscriptionDocument | null> {
  if (!userId) return null;
  try {
    const res = await fetch(`${API_BASE}/subscription`, {
      headers: {
        'x-user-id': userId,
        'Authorization': `Bearer ${userId}`
      }
    });
    if (!res.ok) throw new Error('Failed to fetch subscription');
    const data = await res.json();
    return data.subscription || null;
  } catch (err) {
    console.error('[SubscriptionService] fetchUserSubscription error:', err);
    return null;
  }
}

/**
 * Initiates payment session with backend (PRD V27 Section 7 & 17)
 */
export async function initiateSubscriptionCheckout(params: {
  userId: string;
  planCode: string;
  userName?: string;
  userEmail?: string;
}) {
  const res = await fetch(`${API_BASE}/subscription/create`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'x-user-id': params.userId,
      'Authorization': `Bearer ${params.userId}`
    },
    body: JSON.stringify({
      userId: params.userId,
      planCode: params.planCode || 'PRO',
      userName: params.userName
    })
  });

  if (!res.ok) {
    const err = await res.json().catch(() => ({}));
    throw new Error(err?.error?.message || 'Unable to start payment checkout.');
  }

  return await res.json();
}

/**
 * Verifies client payment response with the backend (PRD V27 Section 6 & 10)
 */
export async function verifyPaymentWithBackend(params: {
  userId: string;
  razorpay_order_id: string;
  razorpay_payment_id: string;
  razorpay_signature: string;
}): Promise<{ success: boolean; message?: string; status?: string; subscription: SubscriptionDocument; paymentRecord?: any }> {
  const res = await fetch(`${API_BASE}/subscription/verify`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'x-user-id': params.userId,
      'Authorization': `Bearer ${params.userId}`
    },
    body: JSON.stringify(params)
  });

  if (!res.ok) {
    const err = await res.json().catch(() => ({}));
    throw new Error(err?.error?.message || 'Payment was not completed. Your PRO access has not been activated.');
  }

  return await res.json();
}

/**
 * Requests subscription cancellation at period end (PRD V27 Section 12)
 */
export async function cancelUserSubscription(userId: string): Promise<SubscriptionDocument> {
  const res = await fetch(`${API_BASE}/subscription/cancel`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'x-user-id': userId,
      'Authorization': `Bearer ${userId}`
    },
    body: JSON.stringify({ userId })
  });

  if (!res.ok) {
    const err = await res.json().catch(() => ({}));
    throw new Error(err?.error?.message || 'Failed to cancel subscription.');
  }

  const data = await res.json();
  return data.subscription;
}

/**
 * Fetches admin subscription and revenue analytics (PRD V27 Section 22 & V28 Section 8)
 */
export async function fetchAdminMetrics() {
  const res = await fetch(`${API_BASE}/admin/subscriptions`);
  if (!res.ok) throw new Error('Failed to fetch admin metrics');
  const data = await res.json();
  return data.metrics;
}

/**
 * Activates PRO access directly without payment in development mode (PRD V28 Section 1)
 */
export async function activateDevProSubscription(userId: string): Promise<{
  success: boolean;
  plan: string;
  status: string;
  source: string;
  subscription: SubscriptionDocument;
}> {
  const res = await fetch(`${API_BASE}/subscription/activate-dev`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'x-user-id': userId,
      'Authorization': `Bearer ${userId}`
    },
    body: JSON.stringify({ userId })
  });

  if (!res.ok) {
    const err = await res.json().catch(() => ({}));
    throw new Error(err?.error?.message || 'Failed to activate development PRO');
  }

  return await res.json();
}


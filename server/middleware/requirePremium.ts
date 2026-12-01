import type { Response, NextFunction } from 'express';
import type { AuthenticatedRequest } from './auth.ts';
import { hasPremiumAccess } from '../models/subscriptionModel.ts';

/**
 * Centralized backend premium-access check (PRD Section 4 & 16)
 * Strictly verifies access for req.user.id ONLY.
 */
export async function requirePremium(
  req: AuthenticatedRequest, 
  res: Response, 
  next: NextFunction
): Promise<void> {
  const userId = req.user?.id;

  // 1. Authenticate user strictly
  if (!userId) {
    res.status(401).json({
      error: {
        code: 'UNAUTHORIZED',
        message: 'Authentication required to access this resource.'
      }
    });
    return;
  }

  // PRD V35 Section 4, 18, 19: When payments are disabled, all authenticated users have unconditional access
  const paymentsEnabled = process.env.PAYMENTS_ENABLED === 'true';
  if (!paymentsEnabled) {
    next();
    return;
  }

  try {
    // 2. Authoritative check for THAT SPECIFIC USER ONLY (PRD Section 4 & 16)
    const hasAccess = await hasPremiumAccess(userId);

    if (hasAccess) {
      next();
      return;
    }

    // Gated rejection with strict error contract (PRD Section 16)
    res.status(403).json({
      error: {
        code: 'PREMIUM_REQUIRED',
        message: 'This feature requires LPU TradeLearn PRO.'
      }
    });
  } catch (err: any) {
    console.error(`[requirePremium] Error verifying subscription for user ${userId}:`, err);
    res.status(500).json({
      error: {
        code: 'SUBSCRIPTION_CHECK_FAILED',
        message: 'Unable to verify subscription status.'
      }
    });
  }
}

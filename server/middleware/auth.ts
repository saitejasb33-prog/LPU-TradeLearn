import type { Request, Response, NextFunction } from 'express';

export interface AuthenticatedRequest extends Request {
  user?: {
    id: string;
    email?: string;
  };
}

/**
 * Extracts authenticated user from session, headers, or query parameters
 */
export function authenticateUser(req: AuthenticatedRequest, res: Response, next: NextFunction) {
  // Support custom auth headers, authorization bearer, or query for test requests
  const userIdHeader = req.headers['x-user-id'] as string;
  const userEmailHeader = req.headers['x-user-email'] as string;
  const authHeader = req.headers['authorization'];

  let userId = userIdHeader;
  let email = userEmailHeader;

  if (!userId && authHeader && authHeader.startsWith('Bearer ')) {
    userId = authHeader.substring(7).trim();
  }

  if (!userId && req.query.userId && process.env.NODE_ENV !== 'production') {
    userId = String(req.query.userId);
  }

  if (userId) {
    req.user = {
      id: userId,
      email: email || undefined
    };
  }

  next();
}

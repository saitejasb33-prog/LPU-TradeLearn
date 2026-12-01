import { 
  PreTradePlan, 
  PostTradeReview, 
  TradeQualityScore 
} from '../types';

const API_BASE = '/api';

function getAuthHeaders(userId: string): HeadersInit {
  return {
    'Content-Type': 'application/json',
    'x-user-id': userId,
    'Authorization': `Bearer ${userId}`
  };
}

export async function fetchTradeReview(userId: string, tradeId: string): Promise<any> {
  const res = await fetch(`${API_BASE}/trades/${tradeId}/review`, {
    headers: getAuthHeaders(userId)
  });
  if (!res.ok) throw new Error('Failed to fetch trade review');
  const data = await res.json();
  return data.review;
}

export async function submitTradeReview(params: {
  userId: string;
  tradeId: string;
  tradeResultRupees: number;
  prePlan?: PreTradePlan;
  postReview: PostTradeReview;
}): Promise<{
  success: boolean;
  review: any;
  qualityScore: TradeQualityScore;
}> {
  const res = await fetch(`${API_BASE}/trades/${params.tradeId}/review`, {
    method: 'POST',
    headers: getAuthHeaders(params.userId),
    body: JSON.stringify(params)
  });

  if (!res.ok) {
    const err = await res.json().catch(() => ({}));
    throw new Error(err?.error?.message || 'Failed to submit trade review');
  }

  return await res.json();
}

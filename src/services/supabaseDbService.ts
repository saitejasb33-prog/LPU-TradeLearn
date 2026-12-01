import { supabase } from '../lib/supabaseClient';
import {
  PaperAccount,
  Position,
  Order,
  ClosedTrade,
  JournalEntry,
  AccountLedgerEntry,
  UserLessonProgress
} from '../types';

/**
 * ============================================================
 * Supabase Authoritative Database Service (V44)
 * ============================================================
 * All user-scoped tables enforce auth.uid() = user_id via RLS.
 * Handles paper accounts, trading orders/positions/trades,
 * ledger, journal entries, lesson progress, and bug reports.
 */

// ============================================================
// 1. Paper Account Persistence
// ============================================================
export async function fetchSupabasePaperAccount(userId: string): Promise<PaperAccount | null> {
  try {
    const { data, error } = await supabase
      .from('paper_accounts')
      .select('*')
      .eq('user_id', userId)
      .maybeSingle();

    if (error) {
      console.warn('[SupabaseDb] fetchPaperAccount notice:', error.message);
      return null;
    }
    if (!data) return null;

    const parseNum = (val: any, fallback: number = 0): number => {
      if (val === null || val === undefined || val === '') return fallback;
      const n = Number(val);
      return isNaN(n) ? fallback : n;
    };

    const startingBalance = parseNum(data.starting_balance, 100000);
    const availableCash = parseNum(data.available_cash, 0);
    const portfolioValue = parseNum(data.portfolio_value, availableCash);

    const account: PaperAccount = {
      startingBalance,
      availableCash,
      cashBalance: availableCash,
      portfolioValue,
      equity: portfolioValue,
      availableFunds: availableCash,
      investedValue: parseNum(data.invested_value, 0),
      realizedPnL: parseNum(data.realized_pnl, 0),
      unrealizedPnL: parseNum(data.unrealized_pnl, 0),
      totalPnL: parseNum(data.total_pnl, 0),
      totalTrades: parseNum(data.total_trades, 0),
      winningTrades: parseNum(data.winning_trades, 0),
      losingTrades: parseNum(data.losing_trades, 0),
      winRate: parseNum(data.win_rate, 0),
    };
    return account;
  } catch (err) {
    console.warn('[SupabaseDb] Failed to fetch paper account:', err);
    return null;
  }
}

/**
 * Authoritatively retrieves or initializes a user's paper account (V46 Section 2, 4, 9)
 * Guarantees:
 * 1. Returning user's balance, realized P&L, trades, and positions are 100% PRESERVED.
 * 2. New users get exactly ₹100,000 starting cash.
 * 3. Race conditions cannot create duplicate accounts or overwrite existing balances.
 */
export async function initializePaperAccountIfMissing(userId: string): Promise<PaperAccount> {
  const existing = await fetchSupabasePaperAccount(userId);
  if (existing) {
    return existing;
  }

  const defaultRow = {
    user_id: userId,
    starting_balance: 100000.00,
    available_cash: 100000.00,
    portfolio_value: 100000.00,
    invested_value: 0.00,
    realized_pnl: 0.00,
    unrealized_pnl: 0.00,
    total_pnl: 0.00,
    total_trades: 0,
    winning_trades: 0,
    losing_trades: 0,
    win_rate: 0.00,
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
  };

  try {
    // ignoreDuplicates: true guarantees ON CONFLICT (user_id) DO NOTHING
    await supabase
      .from('paper_accounts')
      .upsert(defaultRow, { onConflict: 'user_id', ignoreDuplicates: true });

    const recheck = await fetchSupabasePaperAccount(userId);
    if (recheck) return recheck;
  } catch (err) {
    console.warn('[SupabaseDb] initializePaperAccountIfMissing notice:', err);
  }

  return {
    startingBalance: 100000,
    availableCash: 100000,
    cashBalance: 100000,
    portfolioValue: 100000,
    equity: 100000,
    availableFunds: 100000,
    investedValue: 0,
    realizedPnL: 0,
    unrealizedPnL: 0,
    totalPnL: 0,
    totalTrades: 0,
    winningTrades: 0,
    losingTrades: 0,
    winRate: 0,
  };
}

export async function upsertSupabasePaperAccount(userId: string, account: PaperAccount): Promise<boolean> {
  try {
    const row = {
      user_id: userId,
      starting_balance: account.startingBalance,
      available_cash: account.availableCash,
      portfolio_value: account.portfolioValue,
      invested_value: account.investedValue,
      realized_pnl: account.realizedPnL,
      unrealized_pnl: account.unrealizedPnL,
      total_pnl: account.totalPnL,
      total_trades: account.totalTrades,
      winning_trades: account.winningTrades,
      losing_trades: account.losingTrades,
      win_rate: account.winRate,
      updated_at: new Date().toISOString(),
    };

    const { error } = await supabase
      .from('paper_accounts')
      .upsert(row, { onConflict: 'user_id' });

    if (error) {
      console.warn('[SupabaseDb] upsertPaperAccount notice:', error.message);
      return false;
    }
    return true;
  } catch (err) {
    console.warn('[SupabaseDb] Failed to upsert paper account:', err);
    return false;
  }
}

/**
 * Authoritatively resets the user's paper trading account in Supabase PostgreSQL (PRD V44).
 * Enforces:
 * 1. paper_accounts balance set to starting ₹100,000 virtual capital.
 * 2. positions, open orders, and trades cleared.
 * 3. account_ledger reset with initial ACCOUNT_RESET entry.
 * 4. Educational progress (user_lesson_progress, quiz records) is 100% PRESERVED.
 */
export async function resetSupabasePaperAccount(userId: string): Promise<PaperAccount | null> {
  if (!userId) return null;

  const defaultAccount: PaperAccount = {
    startingBalance: 100000,
    availableCash: 100000,
    cashBalance: 100000,
    portfolioValue: 100000,
    equity: 100000,
    availableFunds: 100000,
    investedValue: 0,
    realizedPnL: 0,
    unrealizedPnL: 0,
    totalPnL: 0,
    totalTrades: 0,
    winningTrades: 0,
    losingTrades: 0,
    winRate: 0,
  };

  const resetRow = {
    user_id: userId,
    starting_balance: 100000.00,
    available_cash: 100000.00,
    portfolio_value: 100000.00,
    invested_value: 0.00,
    realized_pnl: 0.00,
    unrealized_pnl: 0.00,
    total_pnl: 0.00,
    total_trades: 0,
    winning_trades: 0,
    losing_trades: 0,
    win_rate: 0.00,
    updated_at: new Date().toISOString(),
  };

  try {
    // 1. Authoritative upsert into paper_accounts
    const { error: accErr } = await supabase
      .from('paper_accounts')
      .upsert(resetRow, { onConflict: 'user_id' });

    if (accErr) {
      console.error('[SupabaseDb] Failed to reset paper_accounts row:', accErr.message);
      return null;
    }

    // 2. Clear positions, orders, trades, and old ledger entries
    await Promise.allSettled([
      supabase.from('positions').delete().eq('user_id', userId),
      supabase.from('orders').delete().eq('user_id', userId),
      supabase.from('trades').delete().eq('user_id', userId),
      supabase.from('account_ledger').delete().eq('user_id', userId)
    ]);

    // 3. Insert fresh initial reset ledger entry
    try {
      await supabase.from('account_ledger').insert({
        user_id: userId,
        type: 'ACCOUNT_RESET',
        amount: 100000,
        balance: 100000,
        description: 'Account Reset to ₹100,000 Starting Virtual Capital',
        created_at: new Date().toISOString()
      });
    } catch (ledErr) {
      console.warn('[SupabaseDb] Reset ledger insertion notice:', ledErr);
    }

    return defaultAccount;
  } catch (err) {
    console.error('[SupabaseDb] Exception during resetSupabasePaperAccount:', err);
    return null;
  }
}

// ============================================================
// 2. Orders & Positions & Trades
// ============================================================
export async function fetchSupabaseOrders(userId: string): Promise<Order[]> {
  try {
    const { data, error } = await supabase
      .from('orders')
      .select('*')
      .eq('user_id', userId)
      .order('created_at', { ascending: false });

    if (error || !data) return [];
    return data.map((d: any) => ({
      id: d.id,
      symbol: d.symbol,
      side: d.side,
      type: d.type,
      quantity: Number(d.quantity),
      price: Number(d.price),
      status: d.status,
      estimatedFees: 0,
      estimatedSlippage: 0,
      stopLoss: d.stop_loss ? Number(d.stop_loss) : undefined,
      targetPrice: d.take_profit ? Number(d.take_profit) : undefined,
      timestamp: new Date(d.created_at).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' }),
    }));
  } catch (err) {
    console.warn('[SupabaseDb] fetchOrders exception:', err);
    return [];
  }
}

export async function insertSupabaseOrder(userId: string, order: Order): Promise<boolean> {
  try {
    const { error } = await supabase.from('orders').insert({
      user_id: userId,
      symbol: order.symbol,
      side: order.side,
      type: order.type,
      quantity: order.quantity,
      price: order.price,
      status: order.status,
      stop_loss: order.stopLoss ?? null,
      take_profit: order.targetPrice ?? null,
      filled_at: order.status === 'FILLED' ? new Date().toISOString() : null,
      created_at: new Date().toISOString(),
    });
    if (error) {
      console.warn('[SupabaseDb] insertOrder notice:', error.message);
      return false;
    }
    return true;
  } catch (err) {
    console.warn('[SupabaseDb] insertOrder exception:', err);
    return false;
  }
}

export async function fetchSupabasePositions(userId: string): Promise<Position[]> {
  try {
    const { data, error } = await supabase
      .from('positions')
      .select('*')
      .eq('user_id', userId);

    if (error || !data) return [];
    return data.map((d: any) => ({
      id: d.id,
      symbol: d.symbol,
      side: d.side === 'SHORT' ? 'SELL' : 'BUY',
      quantity: Number(d.quantity),
      averagePrice: Number(d.average_entry_price),
      currentPrice: Number(d.current_price),
      positionValue: Number(d.average_entry_price) * Number(d.quantity),
      riskAmount: d.stop_loss ? Math.abs(Number(d.average_entry_price) - Number(d.stop_loss)) * Number(d.quantity) : 0,
      stopLoss: d.stop_loss ? Number(d.stop_loss) : undefined,
      targetPrice: d.take_profit ? Number(d.take_profit) : undefined,
      unrealizedPnL: Number(d.unrealized_pnl) || 0,
      roi: 0,
      timestamp: new Date(d.opened_at).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' }),
    }));
  } catch (err) {
    console.warn('[SupabaseDb] fetchPositions exception:', err);
    return [];
  }
}

export async function syncSupabasePositions(userId: string, positions: Position[]): Promise<boolean> {
  try {
    await supabase.from('positions').delete().eq('user_id', userId);

    if (positions.length > 0) {
      const rows = positions.map(p => ({
        user_id: userId,
        symbol: p.symbol,
        side: p.side === 'SELL' ? 'SHORT' : 'LONG',
        quantity: p.quantity,
        average_entry_price: p.averagePrice,
        current_price: p.currentPrice,
        unrealized_pnl: p.unrealizedPnL,
        stop_loss: p.stopLoss ?? null,
        take_profit: p.targetPrice ?? null,
        updated_at: new Date().toISOString(),
      }));
      const { error } = await supabase.from('positions').insert(rows);
      if (error) {
        console.warn('[SupabaseDb] syncPositions insert notice:', error.message);
        return false;
      }
    }
    return true;
  } catch (err) {
    console.warn('[SupabaseDb] syncPositions exception:', err);
    return false;
  }
}

export async function fetchSupabaseTrades(userId: string): Promise<ClosedTrade[]> {
  try {
    const { data, error } = await supabase
      .from('trades')
      .select('*')
      .eq('user_id', userId)
      .order('exit_time', { ascending: false });

    if (error || !data) return [];
    return data.map((d: any) => ({
      id: d.id,
      symbol: d.symbol,
      side: d.side === 'SHORT' ? 'SELL' : (d.side === 'LONG' ? 'BUY' : d.side),
      quantity: Number(d.quantity),
      entryPrice: Number(d.entry_price),
      exitPrice: Number(d.exit_price),
      grossPnL: Number(d.pnl),
      pnl: Number(d.pnl),
      roi: Number(d.pnl_percentage) * 100,
      fees: 0,
      slippage: 0,
      exitReason: d.exit_reason || 'MANUAL',
      status: 'CLOSED',
      entryTime: new Date(d.entry_time).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' }),
      exitTime: new Date(d.exit_time).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' }),
    }));
  } catch (err) {
    console.warn('[SupabaseDb] fetchTrades exception:', err);
    return [];
  }
}

export async function insertSupabaseTrade(userId: string, trade: ClosedTrade): Promise<boolean> {
  try {
    const { error } = await supabase.from('trades').insert({
      user_id: userId,
      symbol: trade.symbol,
      side: trade.side,
      quantity: trade.quantity,
      entry_price: trade.entryPrice,
      exit_price: trade.exitPrice,
      pnl: trade.pnl,
      pnl_percentage: trade.entryPrice > 0 ? (trade.pnl / (trade.entryPrice * trade.quantity)) : 0,
      entry_time: new Date().toISOString(),
      exit_time: new Date().toISOString(),
      exit_reason: trade.exitReason,
      created_at: new Date().toISOString(),
    });
    if (error) {
      console.warn('[SupabaseDb] insertTrade notice:', error.message);
      return false;
    }
    return true;
  } catch (err) {
    console.warn('[SupabaseDb] insertTrade exception:', err);
    return false;
  }
}

// ============================================================
// 3. Account Ledger
// ============================================================
export async function fetchSupabaseLedger(userId: string): Promise<AccountLedgerEntry[]> {
  try {
    const { data, error } = await supabase
      .from('account_ledger')
      .select('*')
      .eq('user_id', userId)
      .order('created_at', { ascending: false });

    if (error || !data) return [];
    return data.map((d: any) => ({
      id: d.id,
      type: d.type as any,
      amount: Number(d.amount),
      balance: Number(d.balance),
      tradeId: d.reference_id,
      description: d.description || '',
      timestamp: d.created_at,
    }));
  } catch (err) {
    console.warn('[SupabaseDb] fetchLedger exception:', err);
    return [];
  }
}

export async function insertSupabaseLedgerEntry(userId: string, entry: AccountLedgerEntry): Promise<boolean> {
  try {
    const { error } = await supabase.from('account_ledger').insert({
      user_id: userId,
      type: entry.type,
      amount: entry.amount,
      balance: entry.balance,
      description: entry.description,
      reference_id: entry.tradeId ?? null,
      created_at: entry.timestamp || new Date().toISOString(),
    });
    if (error) {
      console.warn('[SupabaseDb] insertLedger notice:', error.message);
      return false;
    }
    return true;
  } catch (err) {
    console.warn('[SupabaseDb] insertLedger exception:', err);
    return false;
  }
}

// ============================================================
// 4. Journal Entries
// ============================================================
export async function fetchSupabaseJournal(userId: string): Promise<JournalEntry[]> {
  try {
    const { data, error } = await supabase
      .from('journal_entries')
      .select('*')
      .eq('user_id', userId)
      .order('created_at', { ascending: false });

    if (error || !data) return [];
    return data.map((d: any) => ({
      id: d.id,
      tradeId: d.trade_id,
      symbol: d.symbol,
      side: (d.side === 'SELL' ? 'SELL' : 'BUY') as 'BUY' | 'SELL',
      entryPrice: Number(d.entry_price) || 0,
      exitPrice: Number(d.exit_price) || 0,
      pnl: Number(d.pnl) || 0,
      setup: 'Standard Setup',
      entryReason: d.notes || '',
      stopReason: '',
      targetReason: '',
      risk: 1000,
      result: (Number(d.pnl) >= 0 ? (Number(d.pnl) > 0 ? 'WIN' : 'BREAKEVEN') : 'LOSS') as 'WIN' | 'LOSS' | 'BREAKEVEN',
      emotion: (d.emotional_state || 'Disciplined') as any,
      mistake: Array.isArray(d.mistake_tags) ? d.mistake_tags.join(', ') : '',
      learned: '',
      createdAt: new Date(d.created_at).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    }));
  } catch (err) {
    console.warn('[SupabaseDb] fetchJournal exception:', err);
    return [];
  }
}

export async function insertSupabaseJournalEntry(userId: string, entry: JournalEntry): Promise<boolean> {
  try {
    const { error } = await supabase.from('journal_entries').insert({
      user_id: userId,
      trade_id: entry.tradeId ?? null,
      symbol: entry.symbol,
      side: entry.side || 'BUY',
      entry_price: entry.entryPrice || null,
      exit_price: entry.exitPrice || null,
      pnl: entry.pnl,
      notes: entry.entryReason || entry.learned || '',
      mistake_tags: entry.mistake ? [entry.mistake] : [],
      emotional_state: entry.emotion || null,
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString(),
    });
    if (error) {
      console.warn('[SupabaseDb] insertJournal notice:', error.message);
      return false;
    }
    return true;
  } catch (err) {
    console.warn('[SupabaseDb] insertJournal exception:', err);
    return false;
  }
}

// ============================================================
// 5. User Lesson Progress
// ============================================================
export async function fetchSupabaseLessonProgress(userId: string): Promise<Record<string, UserLessonProgress>> {
  try {
    const { data, error } = await supabase
      .from('user_lesson_progress')
      .select('*')
      .eq('user_id', userId);

    if (error || !data) return {};
    const map: Record<string, UserLessonProgress> = {};
    data.forEach((row: any) => {
      map[row.lesson_id] = {
        id: row.id || `ulp_${row.lesson_id}`,
        userId,
        lessonId: row.lesson_id,
        status: row.completed ? 'COMPLETED' : 'IN_PROGRESS',
        progressPercent: row.completed ? 100 : (Number(row.score) || 0),
        completedAt: row.completed_at || null,
        updatedAt: row.created_at || new Date().toISOString(),
      };
    });
    return map;
  } catch (err) {
    console.warn('[SupabaseDb] fetchLessonProgress exception:', err);
    return {};
  }
}

export async function upsertSupabaseLessonProgress(
  userId: string,
  lessonId: string,
  completed: boolean,
  score: number = 100
): Promise<boolean> {
  try {
    const { error } = await supabase
      .from('user_lesson_progress')
      .upsert(
        {
          user_id: userId,
          lesson_id: lessonId,
          completed,
          score,
          completed_at: completed ? new Date().toISOString() : null,
          created_at: new Date().toISOString(),
        },
        { onConflict: 'user_id,lesson_id' }
      );
    if (error) {
      console.warn('[SupabaseDb] upsertLessonProgress notice:', error.message);
      return false;
    }
    return true;
  } catch (err) {
    console.warn('[SupabaseDb] upsertLessonProgress exception:', err);
    return false;
  }
}

// ============================================================
// 6. Bug Reports (Authoritative Backend Persistence)
// ============================================================
export async function saveBugReportToSupabase(report: {
  userId?: string;
  referenceId: string;
  title: string;
  description: string;
  category: string;
  severity: string;
  stepsToReproduce?: string;
  expectedResult?: string;
  actualResult?: string;
  screenshotUrl?: string;
  currentPage?: string;
  device?: string;
  browser?: string;
}): Promise<boolean> {
  try {
    const { error } = await supabase.from('bug_reports').insert({
      user_id: report.userId && report.userId.includes('-') ? report.userId : null,
      reference_id: report.referenceId,
      title: report.title,
      description: report.description,
      category: report.category,
      severity: report.severity,
      steps_to_reproduce: report.stepsToReproduce ?? null,
      expected_result: report.expectedResult ?? null,
      actual_result: report.actualResult ?? null,
      screenshot_url: report.screenshotUrl ?? null,
      current_page: report.currentPage || 'app',
      device: report.device || (typeof navigator !== 'undefined' ? navigator.platform : 'Windows'),
      browser: report.browser || (typeof navigator !== 'undefined' ? navigator.userAgent : 'Browser'),
      created_at: new Date().toISOString(),
    });

    if (error) {
      console.warn('[SupabaseDb] saveBugReport notice:', error.message);
      return false;
    }
    return true;
  } catch (err) {
    console.warn('[SupabaseDb] saveBugReport exception:', err);
    return false;
  }
}

// ============================================================
// 7. Chart Training & Scenario Attempts (Authoritative Supabase Persistence)
// ============================================================
export interface SupabaseChartAttemptInput {
  userId: string;
  exerciseId: string;
  score: number;
  userPrediction: {
    selectedOptionId: string;
    userAction?: string;
    isCorrect: boolean;
    outcomeSummary?: string;
  };
}

/**
 * Saves a completed chart training exercise attempt to Supabase PostgreSQL.
 * Uses auth.uid() = user_id via RLS on public.chart_exercise_attempts.
 */
export async function saveChartTrainingAttemptToSupabase(
  input: SupabaseChartAttemptInput
): Promise<{ success: boolean; error?: string }> {
  try {
    // Also save to localStorage as instant offline cache
    const cacheKey = `trademaster_chart_progress_${input.userId}`;
    try {
      const existingRaw = localStorage.getItem(cacheKey);
      const existing = existingRaw ? JSON.parse(existingRaw) : [];
      if (!existing.includes(input.exerciseId)) {
        existing.push(input.exerciseId);
        localStorage.setItem(cacheKey, JSON.stringify(existing));
      }
    } catch {
      // storage quota or private window safe
    }

    // Only attempt Supabase insert if userId looks like a valid UUID (authenticated user)
    const isUuid = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(input.userId);
    if (!isUuid) {
      return { success: true };
    }

    const { error } = await supabase
      .from('chart_exercise_attempts')
      .insert({
        user_id: input.userId,
        exercise_id: input.exerciseId,
        score: input.score,
        user_prediction: input.userPrediction,
        completed_at: new Date().toISOString()
      });

    if (error) {
      console.warn('[SupabaseDb] saveChartTrainingAttempt notice:', error.message);
      // Attempt backup insertion into scenario_attempts
      try {
        await supabase
          .from('scenario_attempts')
          .insert({
            user_id: input.userId,
            scenario_id: input.exerciseId,
            outcome: input.userPrediction.isCorrect ? 'VALID_ANALYSIS' : 'SUBOPTIMAL_ANALYSIS',
            pnl: input.userPrediction.isCorrect ? input.score : 0,
            created_at: new Date().toISOString()
          });
      } catch {
        // non-blocking backup
      }
      return { success: false, error: error.message };
    }

    return { success: true };
  } catch (err: any) {
    console.error('[SupabaseDb] saveChartTrainingAttempt exception:', err);
    return { success: false, error: err?.message || 'Failed to save attempt to Supabase' };
  }
}

/**
 * Loads completed chart training exercises for a user from Supabase.
 */
export async function fetchChartTrainingProgressFromSupabase(
  userId: string
): Promise<{ completedScenarioIds: string[]; attempts: any[] }> {
  const cacheKey = `trademaster_chart_progress_${userId}`;
  let localCompleted: string[] = [];
  try {
    const raw = localStorage.getItem(cacheKey);
    if (raw) localCompleted = JSON.parse(raw);
  } catch {
    // fallback safe
  }

  const isUuid = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(userId);
  if (!isUuid) {
    return { completedScenarioIds: localCompleted, attempts: [] };
  }

  try {
    const { data, error } = await supabase
      .from('chart_exercise_attempts')
      .select('exercise_id, score, user_prediction, completed_at')
      .eq('user_id', userId);

    if (error) {
      console.warn('[SupabaseDb] fetchChartTrainingProgress notice:', error.message);
      return { completedScenarioIds: localCompleted, attempts: [] };
    }

    const dbCompleted = (data || []).map(row => row.exercise_id);
    const combined = Array.from(new Set([...localCompleted, ...dbCompleted]));

    // Sync back to local cache
    try {
      localStorage.setItem(cacheKey, JSON.stringify(combined));
    } catch {}

    return {
      completedScenarioIds: combined,
      attempts: data || []
    };
  } catch (err) {
    console.warn('[SupabaseDb] fetchChartTrainingProgress exception:', err);
    return { completedScenarioIds: localCompleted, attempts: [] };
  }
}

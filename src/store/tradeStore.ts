import { useState, useEffect } from 'react';
import {
  User,
  Profile,
  ExperienceLevel,
  SkillLevel,
  ProgressiveUiMode,
  MarketMode,
  DeviceViewportMode,
  ChartType,
  ChartLayoutMode,
  DrawingToolType,
  DiagnosticResult,
  PaperAccount,
  AccountLedgerEntry,
  Position,
  Order,
  ClosedTrade,
  JournalEntry,
  Instrument,
  Candle,
  RoadmapLevel,
  AICoachMessage,
  ChartDrawing,
  IndicatorConfig,
  IndicatorSettings,
  V4LevelOption,
  VisualTeachingAidConfig,
  Timeframe,
  SimulationSpeed,
  UserLessonProgress,
  AppTheme,
  UserLanguage,
  ActiveLearningState
} from '../types';
import { INITIAL_INSTRUMENTS, NIFTY_REPLAY_SCENARIO } from '../data/marketData';
import { INITIAL_ROADMAP } from '../data/roadmapData';
import { 
  aggregateCandles, 
  generateBase1mSeries, 
  simulateIntraBarTick, 
  createNext1mCandle,
  ALL_TIMEFRAMES 
} from '../data/timeframeEngine';
import {
  completeLessonApi,
  loadUserLessonProgressFromDb,
  reconcileRoadmapWithProgress,
  saveExperienceLevelApi
} from '../services/learningService';
import {
  findUserByIdentity,
  saveUserToDirectory,
  saveUserComponent,
  loadUserComponent,
  loadFullUserData,
  commitUserData,
  getActiveSessionUserId,
  setActiveSessionUserId
} from '../services/userAccountService';
import {
  fetchCurrentUser,
  apiLoginUser,
  apiSignUpUser,
  apiGoogleAuth,
  apiCompleteOnboarding,
  apiUpdateExperienceLevel
} from '../services/authService';
import { supabase } from '../lib/supabaseClient';
import {
  signInWithGoogleOAuth,
  signOutSupabase,
  getSupabaseSession,
  fetchSupabaseProfile,
  ensureSupabaseProfile,
  saveProfileExperienceLevel,
  saveProfilePreferences,
  SupabaseProfile,
  getPendingAuthIntent,
  clearPendingAuthIntent,
  callAuthIntentRpc
} from '../services/supabaseAuthService';
import {
  fetchSupabasePaperAccount,
  initializePaperAccountIfMissing,
  upsertSupabasePaperAccount,
  resetSupabasePaperAccount,
  fetchSupabasePositions,
  syncSupabasePositions,
  insertSupabaseOrder,
  fetchSupabaseOrders,
  fetchSupabaseTrades,
  insertSupabaseTrade,
  fetchSupabaseLedger,
  insertSupabaseLedgerEntry,
  fetchSupabaseJournal,
  insertSupabaseJournalEntry,
  fetchSupabaseLessonProgress,
  upsertSupabaseLessonProgress
} from '../services/supabaseDbService';
import { 
  fetchActivePlans, 
  fetchPlansWithConfig,
  fetchSubscriptionStatus,
  fetchUserSubscription, 
  initiateSubscriptionCheckout, 
  verifyPaymentWithBackend, 
  cancelUserSubscription,
  activateDevProSubscription,
  loadRazorpayScript
} from '../services/subscriptionService';
import { 
  fetchTraderProfile 
} from '../services/skillService';
import { 
  fetchDailyDrill, 
  submitDailyDrill as apiSubmitDailyDrill 
} from '../services/trainingService';
import { 
  submitTradeReview as apiSubmitTradeReview, 
  fetchTradeReview as apiFetchTradeReview 
} from '../services/tradeReviewService';
import {
  loadActiveLearningState,
  saveActiveLearningState,
  getInitialActiveLearningState
} from '../services/masteryService';
import { 
  PlanDocument, 
  SubscriptionDocument, 
  SubscriptionStatus,
  TraderSkillProfile,
  PersonalWeakness,
  TrainingPlan,
  DailyDrill,
  PreTradePlan,
  PostTradeReview,
  TradeQualityScore
} from '../types';

const STORAGE_KEYS = {
  USER: 'trademaster_user',
  PROFILE: 'trademaster_profile',
  DIAGNOSTIC_RESULT: 'trademaster_diagnostic_result',
  PAPER_ACCOUNT: 'trademaster_paper_account',
  POSITIONS: 'trademaster_positions',
  ORDERS: 'trademaster_orders',
  TRADES: 'trademaster_trades',
  JOURNAL: 'trademaster_journal',
  ROADMAP: 'trademaster_roadmap',
  AI_CHAT: 'trademaster_ai_chat',
  WATCHLIST_SYMBOLS: 'trademaster_watchlist_symbols',
  CHART_SETTINGS: 'trademaster_chart_settings',
  LEDGER: 'trademaster_ledger',
};

export const DEFAULT_PAPER_ACCOUNT: PaperAccount = {
  startingBalance: 100000,
  availableCash: 100000,
  reservedCash: 0,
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
  winRate: 0
};

export const DEFAULT_LEDGER: AccountLedgerEntry[] = [
  {
    id: 'led_init',
    type: 'STARTING_BALANCE',
    amount: 100000,
    balance: 100000,
    description: 'Initial Virtual Capital (PRD V16.0)',
    timestamp: new Date().toISOString()
  }
];

// PRD V19.0 Explicit Authentication State Machine (Section 3)
export type AuthState = 'LOADING' | 'AUTHENTICATED' | 'UNAUTHENTICATED' | 'ERROR';

// V7.0 True Zero-Start: 0 journal entries for new users (PRD Section 2 & 6)
export const INITIAL_JOURNAL_ENTRIES: JournalEntry[] = [];

export const INITIAL_AI_MESSAGES: AICoachMessage[] = [
  {
    id: 'msg-1',
    sender: 'coach',
    text: 'Welcome to LPU TradeLearn. I am your Trading Process & Risk Coach. I do not provide market tips or buy/sell signals. Instead, I help you diagnose trade execution, spot structural flaws, enforce 1% risk discipline, and build professional habits. How can I review your trading today?',
    timestamp: 'Just now'
  }
];

function readStorage<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw);
  } catch {
    return fallback;
  }
}

function writeStorage<T>(key: string, value: T): void {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch (e) {
    console.error('Failed to save to localStorage:', e);
  }
}

export function hasPotentialSupabaseAuth(): boolean {
  if (typeof window === 'undefined') return false;
  try {
    if (window.location.hash?.includes('access_token=') || window.location.search?.includes('code=')) {
      return true;
    }
    for (let i = 0; i < localStorage.length; i++) {
      const key = localStorage.key(i);
      if (key && key.startsWith('sb-') && key.endsWith('-auth-token')) {
        const val = localStorage.getItem(key);
        if (val && val !== 'null' && val !== '{}') return true;
      }
    }
  } catch {
    // fallback safe
  }
  return false;
}

export interface SlTpValidationResult {
  isValid: boolean;
  error?: string;
  sanitizedSl?: number;
  sanitizedTp?: number;
}

/**
 * Institutional SL/TP Validation Engine
 * Validates stop-loss and take-profit levels with respect to trade side and reference price.
 */
export function validateSlTpLevels(
  side: 'BUY' | 'SELL',
  referencePrice: number,
  stopLoss?: number,
  targetPrice?: number
): SlTpValidationResult {
  if (!referencePrice || referencePrice <= 0 || isNaN(referencePrice)) {
    return { isValid: false, error: 'Invalid reference price for SL/TP validation.' };
  }

  let sanitizedSl: number | undefined = undefined;
  if (stopLoss !== undefined && stopLoss !== null && !isNaN(Number(stopLoss))) {
    const numSl = Number(stopLoss);
    if (numSl > 0) {
      if (side === 'BUY' && numSl >= referencePrice) {
        return {
          isValid: false,
          error: `Invalid Stop Loss: For BUY/LONG, Stop Loss (₹${numSl.toFixed(2)}) must be strictly below entry/market price (₹${referencePrice.toFixed(2)}).`
        };
      }
      if (side === 'SELL' && numSl <= referencePrice) {
        return {
          isValid: false,
          error: `Invalid Stop Loss: For SELL/SHORT, Stop Loss (₹${numSl.toFixed(2)}) must be strictly above entry/market price (₹${referencePrice.toFixed(2)}).`
        };
      }
      sanitizedSl = Math.round(numSl * 100) / 100;
    }
  }

  let sanitizedTp: number | undefined = undefined;
  if (targetPrice !== undefined && targetPrice !== null && !isNaN(Number(targetPrice))) {
    const numTp = Number(targetPrice);
    if (numTp > 0) {
      if (side === 'BUY' && numTp <= referencePrice) {
        return {
          isValid: false,
          error: `Invalid Target: For BUY/LONG, Target (₹${numTp.toFixed(2)}) must be strictly above entry/market price (₹${referencePrice.toFixed(2)}).`
        };
      }
      if (side === 'SELL' && numTp >= referencePrice) {
        return {
          isValid: false,
          error: `Invalid Target: For SELL/SHORT, Target (₹${numTp.toFixed(2)}) must be strictly below entry/market price (₹${referencePrice.toFixed(2)}).`
        };
      }
      sanitizedTp = Math.round(numTp * 100) / 100;
    }
  }

  if (sanitizedSl !== undefined && sanitizedTp !== undefined) {
    if (side === 'BUY' && sanitizedSl >= sanitizedTp) {
      return {
        isValid: false,
        error: `Invalid Risk/Reward: For BUY, Stop Loss (₹${sanitizedSl}) cannot be greater than or equal to Target (₹${sanitizedTp}).`
      };
    }
    if (side === 'SELL' && sanitizedSl <= sanitizedTp) {
      return {
        isValid: false,
        error: `Invalid Risk/Reward: For SELL, Stop Loss (₹${sanitizedSl}) cannot be less than or equal to Target (₹${sanitizedTp}).`
      };
    }
  }

  return {
    isValid: true,
    sanitizedSl,
    sanitizedTp
  };
}

class TradeStore {
  authInitPromise: Promise<void> | null = null;
  initializedUserId: string | null = null;
  // V48: true ONLY when Supabase confirmed no profile row existed before this login.
  // Returning users always get false — regardless of experience_level or onboarding_completed values.
  // App.tsx uses this (not field values) to gate the level-selection screen.
  isConfirmedNewUser: boolean = false;
  private simulationInterval: any = null;

  user: User | null = (() => {
    if (!hasPotentialSupabaseAuth()) return null;
    return readStorage<User | null>(STORAGE_KEYS.USER, null);
  })();
  profile: Profile | null = (() => {
    if (!hasPotentialSupabaseAuth()) return null;
    return readStorage<Profile | null>(STORAGE_KEYS.PROFILE, null);
  })();
  diagnosticResult: DiagnosticResult | null = readStorage<DiagnosticResult | null>(STORAGE_KEYS.DIAGNOSTIC_RESULT, null);

  // PRD V25.0 Section 9 & 22: Persist active user data to persistent backend storage
  persistUserData() {
    if (!this.user) return;
    commitUserData(this.user.id, {
      user: this.user,
      profile: this.profile,
      paperAccount: this.paperAccount,
      positions: this.positions,
      orders: this.orders,
      trades: this.trades,
      journal: this.journal,
      ledger: this.ledger
    });
  }

  // PRD V19.0 Explicit Auth Machine & Defensive Guards (Section 3, 4, 18)
  // When opening while logged out, authState starts as 'UNAUTHENTICATED' so the Landing/Login loads immediately
  authState: AuthState = hasPotentialSupabaseAuth() ? 'LOADING' : 'UNAUTHENTICATED';
  authError: string | null = null;
  authLoadingMessage: string = 'Loading your account...';
  authLoadingStep: number = 1;
  paperAccount: PaperAccount = (() => {
    const raw = readStorage<Partial<PaperAccount>>(STORAGE_KEYS.PAPER_ACCOUNT, DEFAULT_PAPER_ACCOUNT);
    const availableCash = raw.availableCash !== undefined ? raw.availableCash : (raw.cashBalance ?? 0);
    const portfolioValue = raw.portfolioValue !== undefined ? raw.portfolioValue : (raw.equity ?? availableCash);
    return {
      ...DEFAULT_PAPER_ACCOUNT,
      ...raw,
      availableCash,
      reservedCash: raw.reservedCash ?? 0,
      cashBalance: availableCash,
      portfolioValue,
      equity: portfolioValue,
      availableFunds: availableCash,
      investedValue: raw.investedValue ?? 0,
      realizedPnL: raw.realizedPnL ?? 0,
      unrealizedPnL: raw.unrealizedPnL ?? 0,
      totalPnL: raw.totalPnL ?? ((raw.realizedPnL ?? 0) + (raw.unrealizedPnL ?? 0)),
      totalTrades: raw.totalTrades ?? 0,
      winningTrades: raw.winningTrades ?? 0,
      losingTrades: raw.losingTrades ?? 0,
      winRate: raw.winRate ?? 0
    };
  })();
  positions: Position[] = readStorage<Position[]>(STORAGE_KEYS.POSITIONS, []);
  orders: Order[] = readStorage<Order[]>(STORAGE_KEYS.ORDERS, []);
  trades: ClosedTrade[] = readStorage<ClosedTrade[]>(STORAGE_KEYS.TRADES, []);
  lastOrderError: string | null = null;
  journal: JournalEntry[] = readStorage<JournalEntry[]>(STORAGE_KEYS.JOURNAL, INITIAL_JOURNAL_ENTRIES);
  roadmap: RoadmapLevel[] = readStorage<RoadmapLevel[]>(STORAGE_KEYS.ROADMAP, INITIAL_ROADMAP);
  aiMessages: AICoachMessage[] = readStorage<AICoachMessage[]>(STORAGE_KEYS.AI_CHAT, INITIAL_AI_MESSAGES);
  ledger: AccountLedgerEntry[] = readStorage<AccountLedgerEntry[]>(STORAGE_KEYS.LEDGER, DEFAULT_LEDGER);

  // PRD V23.0 Authoritative Learning Progress State (Section 6, 9, 23, 24)
  userLessonProgress: Record<string, UserLessonProgress> = {};
  isSavingProgress: boolean = false;
  saveProgressError: string | null = null;
  overallLearningProgress: number = 0;
  completedLessonsCount: number = 0;
  totalLessonsCount: number = 24;
  activeLearningState: ActiveLearningState | null = null;

  // TRADEMASTER V27: Authoritative Backend Subscription State (PRD V27 Section 1, 2, 3, 8)
  subscription: SubscriptionDocument | null = null;
  subscriptionStatus: SubscriptionStatus = 'FREE';
  isPro: boolean = false;
  isUpgradeModalOpen: boolean = false;
  proPlan: PlanDocument | null = null;
  isSubscribing: boolean = false;
  isVerifyingPayment: boolean = false;
  subscriptionError: string | null = null;
  subscriptionSuccessMessage: string | null = null;
  paymentStatusNotice: string | null = null;
  isDevFreePro: boolean = false;

  // TRADEMASTER V31: Trader Skill Engine State (PRD Section 3, 4, 11, 12, 14, 15, 16, 17)
  traderProfile: TraderSkillProfile | null = null;
  isLoadingTraderProfile: boolean = false;
  traderWeaknesses: PersonalWeakness[] = [];
  trainingPlan: TrainingPlan | null = null;
  dailyDrill: DailyDrill | null = null;
  isLoadingDailyDrill: boolean = false;
  lastDrillFetchTime: number = 0;
  isDailyDrillModalOpen: boolean = false;
  activeTradeToReview: ClosedTrade | null = null;
  isPostTradeReviewModalOpen: boolean = false;
  isPreTradeChecklistModalOpen: boolean = false;
  currentPreTradePlan: PreTradePlan | null = null;
  recentTradeQualityScores: Record<string, TradeQualityScore> = {};

  // V3.0 / V4.0 Charting & UI State
  marketMode: MarketMode = 'LIVE_PAPER';
  deviceViewport: DeviceViewportMode = 'RESPONSIVE';
  chartType: ChartType = 'CANDLESTICK';
  chartLayout: ChartLayoutMode = 'SINGLE';
  activeDrawingTool: DrawingToolType = 'NONE';
  isQuickGuideModalOpen: boolean = false;

  // V6.0 Smart Visual Teaching Aids (PRD Section 7)
  visualAids: VisualTeachingAidConfig = {
    showSwingLabels: true,
    showZones: true,
    showRiskBox: true,
    showTrendOverlay: false
  };

  // V5.0 Multi-chart 8-slot symbols (PRD Section 6)
  multiChartSymbols: [string, string, string, string, string, string, string, string] = [
    'NIFTY 50', 'BANKNIFTY', 'RELIANCE', 'HDFCBANK',
    'ICICIBANK', 'TCS', 'INFY', 'TATAMOTORS'
  ];
  
  // Drawings Undo / Redo stack (PRD Section 3)
  drawingHistory: ChartDrawing[][] = [];
  drawingRedoStack: ChartDrawing[][] = [];
  areDrawingsVisible: boolean = true;
  
  instruments: Instrument[] = (() => {
    const savedWatchlist = readStorage<string[]>(STORAGE_KEYS.WATCHLIST_SYMBOLS, ['NIFTY 50', 'BANKNIFTY', 'RELIANCE', 'HDFCBANK', 'TCS', 'INFY']);
    return INITIAL_INSTRUMENTS.map(i => ({
      ...i,
      isWatchlisted: savedWatchlist.includes(i.symbol)
    }));
  })();

  // V10.0 Timeframe System & Dynamic Simulation State (PRD Section 1, 3, 8)
  activeTimeframe: Timeframe = '5m';
  isSimulationRunning: boolean = true;
  simulationSpeed: SimulationSpeed = 1;
  simNotification: string | null = null;
  private tickCounter: number = 0;

  // Base 1-minute resolution series for all instruments (PRD Section 1 & 2)
  base1mCandlesBySymbol: Record<string, Candle[]> = {
    'NIFTY 50': generateBase1mSeries(24362, 360, 0.0009),
    'BANKNIFTY': generateBase1mSeries(51840, 360, 0.0012),
    'FINNIFTY': generateBase1mSeries(23215, 360, 0.0010),
    'RELIANCE': generateBase1mSeries(2984, 360, 0.0011),
    'HDFCBANK': generateBase1mSeries(1642, 360, 0.0008),
    'ICICIBANK': generateBase1mSeries(1215, 360, 0.0009),
    'TCS': generateBase1mSeries(4156, 360, 0.0009),
    'INFY': generateBase1mSeries(1824, 360, 0.0010),
    'TATAMOTORS': generateBase1mSeries(1045, 360, 0.0012)
  };

  // Aggregated candles dynamically rendered on chart for selected timeframe
  candlesBySymbol: Record<string, Candle[]> = (() => {
    const base: Record<string, Candle[]> = {
      'NIFTY 50': generateBase1mSeries(24362, 360, 0.0009),
      'BANKNIFTY': generateBase1mSeries(51840, 360, 0.0012),
      'FINNIFTY': generateBase1mSeries(23215, 360, 0.0010),
      'RELIANCE': generateBase1mSeries(2984, 360, 0.0011),
      'HDFCBANK': generateBase1mSeries(1642, 360, 0.0008),
      'ICICIBANK': generateBase1mSeries(1215, 360, 0.0009),
      'TCS': generateBase1mSeries(4156, 360, 0.0009),
      'INFY': generateBase1mSeries(1824, 360, 0.0010),
      'TATAMOTORS': generateBase1mSeries(1045, 360, 0.0012)
    };
    const agg: Record<string, Candle[]> = {};
    Object.keys(base).forEach(sym => {
      agg[sym] = aggregateCandles(base[sym], '5m');
    });
    return agg;
  })();

  chartDrawings: ChartDrawing[] = [
    { id: 'd-1', type: 'HORIZONTAL', price1: 24310, index1: 0, color: '#10B981', label: 'SUPPORT' },
    { id: 'd-2', type: 'HORIZONTAL', price1: 24410, index1: 0, color: '#EF4444', label: 'RESISTANCE' },
  ];

  indicators: IndicatorConfig = {
    ema20: true,
    ema50: false,
    ema200: false,
    vwap: true,
    bollinger: false,
    volume: true,
    rsi: false,
    macd: false,
    patterns: true,
    supportResistance: false,
    volumeSma: true
  };

  indicatorSettings: IndicatorSettings = {
    ema20Period: 20,
    ema50Period: 50,
    ema200Period: 200,
    rsiPeriod: 14,
    bbPeriod: 20,
    bbStdDev: 2,
    macdFast: 12,
    macdSlow: 26,
    macdSignal: 9,
  };

  replayVisibleCount = NIFTY_REPLAY_SCENARIO.visibleCandles.length;
  replaySpeed: 1 | 2 | 5 = 1;
  isReplayPlaying = false;

  listeners = new Set<() => void>();

  subscribe(listener: () => void) {
    this.listeners.add(listener);
    return () => {
      this.listeners.delete(listener);
    };
  }

  notify() {
    this.listeners.forEach(l => l());
  }

  get watchlist(): Instrument[] {
    return this.instruments.filter(i => i.isWatchlisted);
  }

  toggleWatchlist(symbol: string) {
    this.instruments = this.instruments.map(inst => {
      if (inst.symbol === symbol) {
        return { ...inst, isWatchlisted: !inst.isWatchlisted };
      }
      return inst;
    });
    const activeSymbols = this.instruments.filter(i => i.isWatchlisted).map(i => i.symbol);
    writeStorage(STORAGE_KEYS.WATCHLIST_SYMBOLS, activeSymbols);
    this.notify();
  }

  setMarketMode(mode: MarketMode) {
    this.marketMode = mode;
    this.notify();
  }

  setDeviceViewport(mode: DeviceViewportMode) {
    this.deviceViewport = mode;
    this.notify();
  }

  setChartType(type: ChartType) {
    this.chartType = type;
    this.notify();
  }

  setChartLayout(layout: ChartLayoutMode) {
    this.chartLayout = layout;
    this.notify();
  }

  setActiveDrawingTool(tool: DrawingToolType) {
    this.activeDrawingTool = tool;
    this.notify();
  }

  setMultiChartSymbol(slotIndex: number, symbol: string) {
    const updated = [...this.multiChartSymbols] as [string, string, string, string, string, string, string, string];
    updated[slotIndex] = symbol;
    this.multiChartSymbols = updated;
    this.notify();
  }

  toggleIndicator(indicator: keyof IndicatorConfig) {
    this.indicators = {
      ...this.indicators,
      [indicator]: !this.indicators[indicator]
    };
    this.notify();
  }

  setIndicator(indicator: keyof IndicatorConfig, enabled: boolean) {
    this.indicators = {
      ...this.indicators,
      [indicator]: enabled
    };
    this.notify();
  }

  updateIndicatorSettings(settings: Partial<IndicatorSettings>) {
    this.indicatorSettings = {
      ...this.indicatorSettings,
      ...settings
    };
    this.notify();
  }

  toggleVisualAid(aid: keyof VisualTeachingAidConfig) {
    this.visualAids = {
      ...this.visualAids,
      [aid]: !this.visualAids[aid]
    };
    this.notify();
  }

  addChartDrawing(drawing: Omit<ChartDrawing, 'id'>) {
    this.drawingHistory.push([...this.chartDrawings]);
    this.drawingRedoStack = [];
    this.chartDrawings.push({
      ...drawing,
      id: 'drw_' + Date.now()
    });
    this.notify();
  }

  undoDrawing() {
    if (this.drawingHistory.length > 0) {
      this.drawingRedoStack.push([...this.chartDrawings]);
      this.chartDrawings = this.drawingHistory.pop() || [];
      this.notify();
    }
  }

  redoDrawing() {
    if (this.drawingRedoStack.length > 0) {
      this.drawingHistory.push([...this.chartDrawings]);
      this.chartDrawings = this.drawingRedoStack.pop() || [];
      this.notify();
    }
  }

  toggleDrawingsVisibility() {
    this.areDrawingsVisible = !this.areDrawingsVisible;
    this.notify();
  }

  clearChartDrawings() {
    this.drawingHistory.push([...this.chartDrawings]);
    this.chartDrawings = [];
    this.notify();
  }

  removeChartDrawing(id: string) {
    this.drawingHistory.push([...this.chartDrawings]);
    this.chartDrawings = this.chartDrawings.filter(d => d.id !== id);
    this.notify();
  }

  // On-Chart Draggable SL / Target Modification (PRD Section 4 & 5)
  updatePositionLevels(positionId: string, stopLoss?: number, targetPrice?: number): { success: boolean; error?: string } {
    const pos = this.positions.find(p => p.id === positionId);
    if (!pos) return { success: false, error: 'Position not found' };

    // Validate levels against current market price and average entry price
    const refPrice = pos.currentPrice || pos.averagePrice;
    const validation = validateSlTpLevels(pos.side, refPrice, stopLoss, targetPrice);
    if (!validation.isValid) {
      this.simNotification = `⚠️ Modification Rejected: ${validation.error}`;
      this.notify();
      return { success: false, error: validation.error };
    }

    // Changing SL must never close a position! Ensure current price hasn't already crossed the new level
    if (validation.sanitizedSl !== undefined && validation.sanitizedSl > 0) {
      if (pos.side === 'BUY' && pos.currentPrice <= validation.sanitizedSl) {
        const err = `Invalid Stop Loss: SL (₹${validation.sanitizedSl}) is at or above current market price (₹${pos.currentPrice}).`;
        this.simNotification = `⚠️ Modification Rejected: ${err}`;
        this.notify();
        return { success: false, error: err };
      }
      if (pos.side === 'SELL' && pos.currentPrice >= validation.sanitizedSl) {
        const err = `Invalid Stop Loss: SL (₹${validation.sanitizedSl}) is at or below current market price (₹${pos.currentPrice}).`;
        this.simNotification = `⚠️ Modification Rejected: ${err}`;
        this.notify();
        return { success: false, error: err };
      }
      pos.stopLoss = validation.sanitizedSl;
      pos.riskAmount = Math.round(Math.abs(pos.averagePrice - pos.stopLoss) * pos.quantity * 100) / 100;
    }

    if (validation.sanitizedTp !== undefined) {
      pos.targetPrice = validation.sanitizedTp;
    }

    writeStorage(STORAGE_KEYS.POSITIONS, this.positions);
    this.simNotification = `✓ Updated ${pos.symbol} levels: SL ₹${pos.stopLoss ?? 'None'}, Target ₹${pos.targetPrice ?? 'None'}`;
    this.notify();
    return { success: true };
  }

  setQuickGuideModalOpen(isOpen: boolean) {
    this.isQuickGuideModalOpen = isOpen;
    this.notify();
  }

  forceCompleteLoading() {
    if (this.authState === 'LOADING') {
      this.authState = this.user ? 'AUTHENTICATED' : 'UNAUTHENTICATED';
      this.notify();
    }
  }

  /**
   * Authoritative session and profile initialization (V46).
   * Runs exactly ONCE per authenticated user session.
   * Deduplicates concurrent calls via active promise.
   */
  hydrateAuthAndData(force: boolean = false, explicitSession: any = null): Promise<void> {
    if (this.authInitPromise) {
      return this.authInitPromise;
    }

    this.authInitPromise = this.asyncHydrateAuthAndData(force, explicitSession).finally(() => {
      this.authInitPromise = null;
    });

    return this.authInitPromise;
  }

  async asyncHydrateAuthAndData(force: boolean = false, explicitSession: any = null) {
    try {
      // 1. Authoritative Supabase Session check
      let supabaseSession: any = explicitSession || null;
      if (!supabaseSession) {
        try {
          supabaseSession = await getSupabaseSession();
        } catch (sbErr) {
          console.warn('[TradeStore] Supabase getSession check:', sbErr);
        }
      }

      // If NO session in Supabase, user is unauthenticated
      if (!supabaseSession?.user) {
        this.user = null;
        this.profile = null;
        this.initializedUserId = null;
        this.subscription = null;
        this.subscriptionStatus = 'FREE';
        this.isPro = false;
        this.authState = 'UNAUTHENTICATED';
        this.authError = null;
        this.stopSimulationLoop();
        this.notify();
        return;
      }

      const authUser = supabaseSession.user;
      const userId = authUser.id;

      // Check if already fully initialized for this authenticated user
      if (!force && this.initializedUserId === userId && this.authState === 'AUTHENTICATED' && this.user && this.profile) {
        return;
      }

      // Set loading state only if not yet authenticated
      if (this.authState !== 'AUTHENTICATED') {
        this.authState = 'LOADING';
        this.authLoadingMessage = 'Authenticating session and verifying account...';
        this.notify();
      }
      // ================================================================
      // V50 AUTHORITATIVE INTENT-DRIVEN ACCOUNT CHECK (Google Signup vs Login)
      // The Supabase Auth user ID (auth.users.id) is canonical identity.
      // Intent ('signup' vs 'login') is passed from OAuth flow and validated
      // atomically by the backend RPC.
      // ================================================================
      const pendingIntent = getPendingAuthIntent();
      console.log(`[V50:Auth] ─── AUTH INIT ──────────────────────────`);
      console.log(`[V50:Auth] AUTH USER ID: ${userId}`);
      console.log(`[V50:Auth] PENDING INTENT: ${pendingIntent || 'none (session restore)'}`);

      // Call authoritative atomic RPC (or safe fallback)
      const rpcResult = await callAuthIntentRpc(userId, authUser, pendingIntent || 'default');
      console.log(`[V50:Auth] RPC RESULT:`, rpcResult);

      if (!rpcResult.success) {
        // Enforce strict intent separation:
        // 1. If intent was 'login' and no account found:
        //    DO NOT create an account. Sign user out.
        //    Show: "No LPU TradeLearn account found. Please use Create Account with Google."
        // 2. If intent was 'signup' and account already exists:
        //    DO NOT create duplicate or reset data. Sign user out.
        //    Show: "Account already exists. Please use Log In with Google."
        await signOutSupabase();
        this.user = null;
        this.profile = null;
        this.initializedUserId = null;
        this.isConfirmedNewUser = false;
        this.authState = 'UNAUTHENTICATED';
        this.authError = rpcResult.message || rpcResult.error || 'Authentication failed.';
        this.stopSimulationLoop();
        this.notify();
        return;
      }

      const isConfirmedNewUser = Boolean(rpcResult.is_new_user);
      const profileExistedBeforeLogin = !isConfirmedNewUser;
      const supabaseAvailable = true;

      let sbProfile = rpcResult.profile || (await fetchSupabaseProfile(userId));
      if (!sbProfile) {
        // Fallback default profile if table query is pending
        sbProfile = {
          id: userId,
          email: authUser.email || '',
          display_name: authUser.user_metadata?.full_name || authUser.user_metadata?.name || authUser.email?.split('@')[0] || 'Trader',
          experience_level: null,
          onboarding_completed: false,
          language: 'en',
          theme: 'dark',
          avatar_url: authUser.user_metadata?.avatar_url || authUser.user_metadata?.picture || null,
          created_at: new Date().toISOString(),
          updated_at: new Date().toISOString(),
        };
      }

      // Persist the classification to the class field so App.tsx can read it.
      this.isConfirmedNewUser = isConfirmedNewUser;
      console.log(`[V50:Auth] isConfirmedNewUser: ${isConfirmedNewUser}`);
      console.log(`[V50:Auth] USER TYPE: ${isConfirmedNewUser ? 'NEW' : 'RETURNING'}`);

      // ================================================================
      // Build verified user object
      // ================================================================
      const userLevel = (sbProfile?.experience_level ?? null) as ExperienceLevel | null;
      const isSkillLevel = userLevel === 'BEGINNER' || userLevel === 'INTERMEDIATE' || userLevel === 'ADVANCED';
      const verifiedSkill: SkillLevel | null = isSkillLevel ? (userLevel as SkillLevel) : null;
      const selectedLvl: V4LevelOption | null = userLevel === 'NOT_SURE' ? 'I_DONT_KNOW' : (userLevel as V4LevelOption | null);

      // Section 6: For a returning user, ALWAYS skip onboarding (onboardingCompleted = true).
      // Even if experience_level = NULL, the returning user goes directly to the dashboard.
      // For NEW users, onboardingCompleted starts false (they must select a level first).
      const onboardingCompleted = profileExistedBeforeLogin ? true : Boolean(sbProfile?.onboarding_completed);

      // Section 13: Exact debug logging specifications
      console.log(`[AuthDebug] is_new_user:`, isConfirmedNewUser);
      console.log(`[AuthDebug] onboarding_completed:`, onboardingCompleted);

      const verifiedUser: User = {
        id: userId,
        name: sbProfile?.display_name || authUser.user_metadata?.full_name || 'Trader',
        displayName: sbProfile?.display_name || authUser.user_metadata?.full_name || 'Trader',
        email: authUser.email || '',
        avatar: sbProfile?.avatar_url || authUser.user_metadata?.avatar_url,
        authProvider: 'google',
        providerUserId: authUser.id,
        emailVerified: Boolean(authUser.email_confirmed_at),
        experienceLevel: userLevel,
        onboardingCompleted,
        theme: (sbProfile?.theme?.toUpperCase() as AppTheme) || 'DARK',
        language: (sbProfile?.language || 'en') as UserLanguage,
        createdAt: sbProfile?.created_at || authUser.created_at || new Date().toISOString(),
      };

      this.user = verifiedUser;
      setActiveSessionUserId(userId);
      saveUserToDirectory(verifiedUser);
      writeStorage(STORAGE_KEYS.USER, verifiedUser);

      // ================================================================
      // V47/V51 PAPER ACCOUNT — Never reset. Fetch if returning, preserve always.
      // ================================================================
      if (profileExistedBeforeLogin && supabaseAvailable) {
        // RETURNING USER: fetch existing Supabase account (preserves real balance/P&L/trades)
        const sbAccount = await fetchSupabasePaperAccount(userId).catch(() => null);
        console.log('PAPER ACCOUNT FOUND:', sbAccount !== null);
        if (sbAccount) {
          this.paperAccount = sbAccount;
        }
        // If row is not present yet, preserve existing loaded account without overwriting with defaults
      } else if (!supabaseAvailable) {
        // Supabase down: keep loaded state
        console.log(`[V47:Auth] PAPER ACCOUNT: keeping local value (Supabase unavailable)`);
      } else if (isConfirmedNewUser) {
        // NEW USER ONLY: fetch the newly provisioned ₹100,000 account from ensure_user_account()
        const sbAccount = await fetchSupabasePaperAccount(userId).catch(() => null);
        console.log('PAPER ACCOUNT FOUND:', sbAccount !== null);
        if (sbAccount) {
          this.paperAccount = sbAccount;
        } else {
          this.paperAccount = { ...DEFAULT_PAPER_ACCOUNT };
        }
      }

      // ================================================================
      // V47 ACTIVITY DATA — Load from Supabase if returning.
      // NEVER wipe unless CONFIRMED new user.
      // ================================================================
      if (profileExistedBeforeLogin && supabaseAvailable) {
        // RETURNING USER: load all activity data from Supabase
        const [sbPositions, sbOrders, sbTrades, sbJournal, sbLedger, sbLessonProgress] = await Promise.all([
          fetchSupabasePositions(userId).catch(() => [] as Position[]),
          fetchSupabaseOrders(userId).catch(() => [] as Order[]),
          fetchSupabaseTrades(userId).catch(() => [] as ClosedTrade[]),
          fetchSupabaseJournal(userId).catch(() => [] as JournalEntry[]),
          fetchSupabaseLedger(userId).catch(() => [] as AccountLedgerEntry[]),
          fetchSupabaseLessonProgress(userId).catch(() => ({} as Record<string, UserLessonProgress>))
        ]);

        // Replace with Supabase data only when records exist.
        // Empty arrays = "no activity yet in DB" (don't wipe potentially newer localStorage data)
        if (sbPositions.length > 0) this.positions = sbPositions;
        if (sbOrders.length > 0) this.orders = sbOrders;
        if (sbTrades.length > 0) this.trades = sbTrades;
        if (sbJournal.length > 0) this.journal = sbJournal;
        if (sbLedger.length > 0) this.ledger = sbLedger;

        if (Object.keys(sbLessonProgress).length > 0) {
          this.userLessonProgress = sbLessonProgress;
          const reconciled = reconcileRoadmapWithProgress(userId, sbLessonProgress);
          this.roadmap = reconciled.roadmap;
          this.completedLessonsCount = reconciled.completedCount;
          this.totalLessonsCount = reconciled.totalCount;
          this.overallLearningProgress = reconciled.overallProgressPercent;
        }
      } else if (!supabaseAvailable) {
        // Supabase down: preserve whatever localStorage already has (loaded at module init)
        console.log(`[V47:Auth] ACTIVITY DATA: preserved from localStorage (Supabase unavailable)`);
      } else if (isConfirmedNewUser) {
        // CONFIRMED NEW USER: clean slate
        this.positions = [];
        this.orders = [];
        this.trades = [];
        this.journal = [];
        this.ledger = [DEFAULT_LEDGER[0]];
        this.userLessonProgress = {};
        this.overallLearningProgress = 0;
        this.completedLessonsCount = 0;
      }

      // ================================================================
      // Build profile state object
      // ================================================================
      this.profile = {
        userId,
        experienceLevel: userLevel,
        verifiedSkillLevel: verifiedSkill,
        onboardingCompleted,
        diagnosticCompleted: Boolean(sbProfile?.experience_level),
        paperAccountCreated: true,
        learningPathId: isSkillLevel && userLevel ? `path_${userLevel.toLowerCase()}` : null,
        progressiveUiMode: (isSkillLevel && userLevel ? userLevel : 'BEGINNER') as ProgressiveUiMode,
        updatedAt: sbProfile?.updated_at || new Date().toISOString(),
        onboardingStatus: onboardingCompleted ? 'completed' : 'level_selection',
        selectedLevel: selectedLvl,
        levelSource: isSkillLevel ? 'user_selected' : null,
        quickGuideCompleted: true,
        quickGuideCompletedAt: new Date().toISOString(),
        diagnosticCompletedAt: null,
        currentLearningPathId: isSkillLevel && userLevel ? `path_${userLevel.toLowerCase()}` : null,
      };

      this.persistUserData();
      writeStorage(STORAGE_KEYS.USER, this.user);
      writeStorage(STORAGE_KEYS.PROFILE, this.profile);
      writeStorage(STORAGE_KEYS.PAPER_ACCOUNT, this.paperAccount);
      writeStorage(STORAGE_KEYS.POSITIONS, this.positions);
      writeStorage(STORAGE_KEYS.ORDERS, this.orders);
      writeStorage(STORAGE_KEYS.TRADES, this.trades);
      writeStorage(STORAGE_KEYS.JOURNAL, this.journal);
      writeStorage(STORAGE_KEYS.ROADMAP, this.roadmap);
      writeStorage(STORAGE_KEYS.LEDGER, this.ledger);

      this.initializedUserId = userId;
      this.authState = 'AUTHENTICATED';
      this.authError = null;

      this.subscription = null;
      this.subscriptionStatus = 'FREE';
      this.isPro = false;

      this.startSimulationLoop();

      // Single notification to React
      this.notify();

      // Non-blocking background refreshes
      this.loadPlans().catch(() => {});
      this.refreshSubscription().catch(() => {});
      this.loadTraderProfile().catch(() => {});
      this.loadDailyDrill().catch(() => {});
    } catch (err: any) {
      console.error('Error in hydrateAuthAndData:', err);
      this.authState = 'ERROR';
      this.authError = err?.message || 'Failed to initialize session data.';
      this.notify();
    }
  }
  // V4.0 Authentication & Onboarding Methods (PRD Section 2, 3, 4, 8, 14 & V32)
  async signUp(name: string, email: string) {
    this.authState = 'LOADING';
    this.authLoadingMessage = 'Creating your LPU TradeLearn account...';
    this.subscription = null;
    this.subscriptionStatus = 'FREE';
    this.isPro = false;
    this.subscriptionSuccessMessage = null;
    this.paymentStatusNotice = null;
    this.traderProfile = null;
    this.traderWeaknesses = [];
    this.trainingPlan = null;
    this.dailyDrill = null;
    this.notify();

    try {
      const res = await apiSignUpUser(name, email);
      const apiUser = res.user;

      const newUser: User = {
        id: apiUser.id,
        name: apiUser.displayName || apiUser.name || name,
        displayName: apiUser.displayName || apiUser.name || name,
        email: apiUser.email,
        authProvider: 'email',
        experienceLevel: null,
        onboardingCompleted: false,
        theme: 'LIGHT',
        language: 'en',
        createdAt: apiUser.createdAt || new Date().toISOString()
      };

      const newProfile: Profile = {
        userId: newUser.id,
        experienceLevel: null,
        verifiedSkillLevel: null,
        onboardingCompleted: false,
        diagnosticCompleted: false,
        paperAccountCreated: true,
        learningPathId: null,
        progressiveUiMode: 'BEGINNER',
        updatedAt: new Date().toISOString(),
        onboardingStatus: 'level_selection',
        selectedLevel: null,
        levelSource: null,
        quickGuideCompleted: true,
        quickGuideCompletedAt: new Date().toISOString(),
        diagnosticCompletedAt: null,
        currentLearningPathId: null
      };

      this.resetPaperAccount();
      this.positions = [];
      this.orders = [];
      this.trades = [];
      this.journal = [];
      this.user = newUser;
      this.profile = newProfile;

      saveUserToDirectory(newUser);
      setActiveSessionUserId(newUser.id);
      this.persistUserData();

      writeStorage(STORAGE_KEYS.USER, this.user);
      writeStorage(STORAGE_KEYS.PROFILE, this.profile);

      await this.asyncHydrateAuthAndData();
      return { user: newUser, profile: newProfile, isNewUser: true };
    } catch (err: any) {
      console.error('[TradeStore] Signup error:', err);
      this.authState = 'ERROR';
      this.authError = err?.message || 'Failed to create account.';
      this.notify();
      throw err;
    }
  }

  // V8.0 Allow user to edit their display name anytime (PRD Section 2)
  updateUserName(name: string) {
    if (!this.user) return;
    const cleanName = name.trim();
    if (!cleanName) return;
    this.user = {
      ...this.user,
      name: cleanName,
      displayName: cleanName
    };
    saveUserToDirectory(this.user);
    this.persistUserData();
    writeStorage(STORAGE_KEYS.USER, this.user);
    this.notify();
  }

  async login(email: string) {
    this.authState = 'LOADING';
    this.authLoadingMessage = 'Authenticating and restoring account...';
    this.subscription = null;
    this.subscriptionStatus = 'FREE';
    this.isPro = false;
    this.subscriptionSuccessMessage = null;
    this.paymentStatusNotice = null;
    this.traderProfile = null;
    this.traderWeaknesses = [];
    this.trainingPlan = null;
    this.dailyDrill = null;
    this.notify();

    try {
      const res = await apiLoginUser(email);
      const apiUser = res.user;

      const user: User = {
        id: apiUser.id,
        name: apiUser.displayName || apiUser.name || email.split('@')[0],
        displayName: apiUser.displayName || apiUser.name || email.split('@')[0],
        email: apiUser.email,
        authProvider: apiUser.authProvider || 'email',
        experienceLevel: res.experienceLevel || apiUser.experienceLevel || null,
        onboardingCompleted: res.onboardingCompleted ?? (!!res.experienceLevel),
        theme: apiUser.theme || 'LIGHT',
        language: apiUser.language || 'en',
        createdAt: apiUser.createdAt || new Date().toISOString()
      };

      this.user = user;
      saveUserToDirectory(user);
      setActiveSessionUserId(user.id);

      const userData = loadFullUserData(user.id);
      this.profile = userData.profile;
      this.paperAccount = userData.paperAccount;
      this.positions = userData.positions;
      this.orders = userData.orders;
      this.trades = userData.trades;
      this.journal = userData.journal;
      this.ledger = userData.ledger;
      this.roadmap = userData.roadmap;
      this.completedLessonsCount = userData.completedLessonsCount;
      this.totalLessonsCount = userData.totalLessonsCount;
      this.overallLearningProgress = userData.overallLearningProgress;

      const userLevel = (user.experienceLevel ?? null) as ExperienceLevel | null;
      const isSkillLevel = userLevel === 'BEGINNER' || userLevel === 'INTERMEDIATE' || userLevel === 'ADVANCED';
      const verifiedSkill: SkillLevel | null = isSkillLevel ? (userLevel as SkillLevel) : null;
      const selectedLvl: V4LevelOption | null = userLevel === 'NOT_SURE' ? 'I_DONT_KNOW' : (userLevel as V4LevelOption | null);

      if (!this.profile) {
        this.profile = {
          userId: user.id,
          experienceLevel: userLevel,
          verifiedSkillLevel: verifiedSkill,
          onboardingCompleted: Boolean(user.onboardingCompleted),
          diagnosticCompleted: Boolean(user.experienceLevel),
          paperAccountCreated: true,
          learningPathId: isSkillLevel && userLevel ? `path_${userLevel.toLowerCase()}` : null,
          progressiveUiMode: (isSkillLevel && userLevel ? userLevel : 'BEGINNER') as ProgressiveUiMode,
          updatedAt: new Date().toISOString(),
          onboardingStatus: user.onboardingCompleted ? 'completed' : 'level_selection',
          selectedLevel: selectedLvl,
          levelSource: isSkillLevel ? 'user_selected' : null,
          quickGuideCompleted: true,
          quickGuideCompletedAt: new Date().toISOString(),
          diagnosticCompletedAt: null,
          currentLearningPathId: isSkillLevel && userLevel ? `path_${userLevel.toLowerCase()}` : null
        };
      } else if (user.onboardingCompleted || user.experienceLevel) {
        this.profile.experienceLevel = userLevel || this.profile.experienceLevel;
        this.profile.onboardingCompleted = true;
        this.profile.onboardingStatus = 'completed';
        if (!this.profile.selectedLevel && selectedLvl) {
          this.profile.selectedLevel = selectedLvl;
        }
      } else {
        this.profile.experienceLevel = null;
        this.profile.onboardingCompleted = false;
        this.profile.onboardingStatus = 'level_selection';
      }

      this.persistUserData();
      writeStorage(STORAGE_KEYS.USER, this.user);
      writeStorage(STORAGE_KEYS.PROFILE, this.profile);

      await this.asyncHydrateAuthAndData();
      return { user: this.user, profile: this.profile, isNewUser: !user.onboardingCompleted };
    } catch (err: any) {
      console.error('[TradeStore] Login error:', err);
      this.authState = 'ERROR';
      this.authError = err?.message || 'Login failed';
      this.notify();
      throw err;
    }
  }

  // PRD V17.0 & V32 Real Google Authentication & Identity Linking
  async loginWithGoogle(googleUser: {
    googleId: string;
    email: string;
    name: string;
    avatar?: string;
    emailVerified: boolean;
  }) {
    this.authState = 'LOADING';
    this.authLoadingMessage = 'Verifying Google account and loading data...';
    this.subscription = null;
    this.subscriptionStatus = 'FREE';
    this.isPro = false;
    this.subscriptionSuccessMessage = null;
    this.paymentStatusNotice = null;
    this.traderProfile = null;
    this.traderWeaknesses = [];
    this.trainingPlan = null;
    this.dailyDrill = null;
    this.notify();

    try {
      const res = await apiGoogleAuth(googleUser);
      const apiUser = res.user;

      const user: User = {
        id: apiUser.id,
        name: apiUser.displayName || apiUser.name || googleUser.name,
        displayName: apiUser.displayName || apiUser.name || googleUser.name,
        email: apiUser.email,
        avatar: apiUser.avatar || googleUser.avatar,
        authProvider: 'google',
        providerUserId: googleUser.googleId,
        emailVerified: googleUser.emailVerified,
        experienceLevel: res.experienceLevel || apiUser.experienceLevel || null,
        onboardingCompleted: res.onboardingCompleted ?? (!!res.experienceLevel),
        theme: apiUser.theme || 'LIGHT',
        language: apiUser.language || 'en',
        createdAt: apiUser.createdAt || new Date().toISOString()
      };

      this.user = user;
      saveUserToDirectory(user);
      setActiveSessionUserId(user.id);

      if (!res.isNewUser && user.onboardingCompleted) {
        // RETURNING GOOGLE USER: Restore all progress, paper account, and state
        const userData = loadFullUserData(user.id);
        this.profile = userData.profile;
        this.paperAccount = userData.paperAccount; // 100% PRESERVED
        this.positions = userData.positions;
        this.orders = userData.orders;
        this.trades = userData.trades;
        this.journal = userData.journal;
        this.ledger = userData.ledger;
        this.roadmap = userData.roadmap;
        this.completedLessonsCount = userData.completedLessonsCount;
        this.totalLessonsCount = userData.totalLessonsCount;
        this.overallLearningProgress = userData.overallLearningProgress;

        if (this.profile) {
          this.profile = {
            ...this.profile,
            experienceLevel: user.experienceLevel || this.profile.experienceLevel,
            onboardingCompleted: true,
            onboardingStatus: 'completed'
          };
        }
      } else {
        // BRAND NEW GOOGLE USER
        const existingData = loadFullUserData(user.id);
        if (!existingData.paperAccount || !existingData.paperAccount.portfolioValue) {
          this.resetPaperAccount();
          this.positions = [];
          this.orders = [];
          this.trades = [];
          this.journal = [];
        } else {
          this.paperAccount = existingData.paperAccount;
          this.positions = existingData.positions;
          this.orders = existingData.orders;
          this.trades = existingData.trades;
          this.journal = existingData.journal;
        }

        this.profile = {
          userId: user.id,
          experienceLevel: null,
          verifiedSkillLevel: null,
          onboardingCompleted: false,
          diagnosticCompleted: false,
          paperAccountCreated: true,
          learningPathId: null,
          progressiveUiMode: 'BEGINNER',
          updatedAt: new Date().toISOString(),
          onboardingStatus: 'level_selection',
          selectedLevel: null,
          levelSource: null,
          quickGuideCompleted: true,
          quickGuideCompletedAt: new Date().toISOString(),
          diagnosticCompletedAt: null,
          currentLearningPathId: null
        };
      }

      this.persistUserData();
      writeStorage(STORAGE_KEYS.USER, this.user);
      writeStorage(STORAGE_KEYS.PROFILE, this.profile);

      await this.asyncHydrateAuthAndData();
      return { user: this.user, profile: this.profile, isNewUser: res.isNewUser };
    } catch (err: any) {
      console.error('[TradeStore] Google login error:', err);
      this.authState = 'ERROR';
      this.authError = err?.message || 'Google authentication failed';
      this.notify();
      throw err;
    }
  }

  completeQuickGuide() {
    if (!this.profile) return;
    this.profile = {
      ...this.profile,
      quickGuideCompleted: true,
      quickGuideCompletedAt: new Date().toISOString(),
      onboardingStatus: 'level_selection',
      updatedAt: new Date().toISOString()
    };
    writeStorage(STORAGE_KEYS.PROFILE, this.profile);
    this.notify();
  }

  completePaperAccountSetup() {
    if (!this.profile) return;
    this.profile = {
      ...this.profile,
      paperAccountCreated: true,
      onboardingCompleted: true,
      onboardingStatus: 'completed',
      updatedAt: new Date().toISOString()
    };
    if (this.user && this.profile.experienceLevel) {
      this.user = {
        ...this.user,
        experienceLevel: this.profile.experienceLevel,
        onboardingCompleted: true
      };
      saveUserToDirectory(this.user);
      writeStorage(STORAGE_KEYS.USER, this.user);
      apiCompleteOnboarding(this.user.id, this.profile.experienceLevel as any).catch(console.error);
    }
    writeStorage(STORAGE_KEYS.PROFILE, this.profile);
    this.notify();
  }

  // PRD V24.0 & V32 & Final Spec: Save level, mark onboarding completed in backend, initialize starting path
  selectKnownLevel(level: 'BEGINNER' | 'INTERMEDIATE' | 'ADVANCED' | 'NOT_SURE') {
    if (!this.profile) return;

    // Validate level
    if (!['BEGINNER', 'INTERMEDIATE', 'ADVANCED', 'NOT_SURE'].includes(level)) {
      console.error('Invalid experience level:', level);
      return;
    }

    const effectiveLevel = level === 'NOT_SURE' ? 'BEGINNER' : level;
    const nowIso = new Date().toISOString();
    const hasCompletedLessons = this.roadmap.some(lvl => lvl.modules.some(m => m.status === 'COMPLETED'));

    let updatedRoadmap = this.roadmap;
    if (!hasCompletedLessons) {
      // Clean zero-start account: all progress starts at 0% with 0 completed lessons (PRD Section 11 & 12)
      updatedRoadmap = this.roadmap.map(lvl => ({
        ...lvl,
        progress: 0,
        completedModulesCount: 0,
        modules: lvl.modules.map(m => ({ ...m, completedLessonsCount: 0, status: 'LOCKED' as const }))
      }));

      if (effectiveLevel === 'BEGINNER') {
        updatedRoadmap[0].isUnlocked = true;
        updatedRoadmap[0].modules[0].status = 'IN_PROGRESS';
      } else if (effectiveLevel === 'INTERMEDIATE') {
        updatedRoadmap[0].isUnlocked = true;
        updatedRoadmap[1].isUnlocked = true;
        updatedRoadmap[2].isUnlocked = true;
        updatedRoadmap[2].modules[0].status = 'IN_PROGRESS';
      } else if (effectiveLevel === 'ADVANCED') {
        updatedRoadmap.forEach((lvl, i) => {
          if (i <= 4) lvl.isUnlocked = true;
        });
        updatedRoadmap[4].modules[0].status = 'IN_PROGRESS';
      }
    }

    this.isConfirmedNewUser = false;

    this.profile = {
      ...this.profile,
      selectedLevel: level === 'NOT_SURE' ? 'I_DONT_KNOW' : level,
      experienceLevel: level,
      verifiedSkillLevel: level === 'NOT_SURE' ? null : level,
      levelSource: 'user_selected',
      progressiveUiMode: effectiveLevel,
      onboardingCompleted: true,
      onboardingStatus: 'completed',
      paperAccountCreated: true,
      experienceLevelSelectedAt: nowIso,
      currentLearningPathId: `path_${effectiveLevel.toLowerCase()}`,
      updatedAt: nowIso
    };

    if (this.user) {
      this.user = {
        ...this.user,
        experienceLevel: level,
        onboardingCompleted: true
      };
      saveUserToDirectory(this.user);
      writeStorage(STORAGE_KEYS.USER, this.user);
      saveProfileExperienceLevel(this.user.id, level).catch(console.error);
      apiCompleteOnboarding(this.user.id, level as any).catch(console.error);
      saveExperienceLevelApi(this.user.id, level as any, 'user_selected').catch(console.error);
    }

    this.roadmap = updatedRoadmap;
    writeStorage(STORAGE_KEYS.ROADMAP, this.roadmap);
    writeStorage(STORAGE_KEYS.PROFILE, this.profile);
    this.persistUserData();

    this.notify();
  }

  // TRADEMASTER V33: Real Level Change Sync with 100% History Preservation (PRD V33 Section 10, 11, 12, 13)
  async changeExperienceLevel(
    newLevel: 'BEGINNER' | 'INTERMEDIATE' | 'ADVANCED', 
    source: string = 'PROFILE_SETTINGS'
  ): Promise<{ success: boolean; experienceLevel: ExperienceLevel; previousLevel?: string }> {
    if (!['BEGINNER', 'INTERMEDIATE', 'ADVANCED'].includes(newLevel)) {
      throw new Error(`Invalid trading experience level: ${newLevel}`);
    }

    const previousLevel = this.profile?.experienceLevel || this.user?.experienceLevel || 'BEGINNER';
    const nowIso = new Date().toISOString();

    if (this.user) {
      try {
        // Authoritative backend persistence with audit trail in userLevelHistory (PRD Section 11 & 14)
        const res = await apiUpdateExperienceLevel(this.user.id, newLevel, source);
        if (res.user) {
          this.user = {
            ...this.user,
            experienceLevel: newLevel,
            onboardingCompleted: true
          };
        }
      } catch (err) {
        console.warn('[TradeStore] apiUpdateExperienceLevel error, updating local state:', err);
      }

      this.user.experienceLevel = newLevel;
      this.user.onboardingCompleted = true;
      saveProfileExperienceLevel(this.user.id, newLevel).catch(console.error);
      saveUserToDirectory(this.user);
      writeStorage(STORAGE_KEYS.USER, this.user);
    }

    if (this.profile) {
      this.profile = {
        ...this.profile,
        experienceLevel: newLevel,
        selectedLevel: newLevel,
        verifiedSkillLevel: newLevel,
        progressiveUiMode: newLevel,
        currentLearningPathId: `path_${newLevel.toLowerCase()}`,
        experienceLevelSelectedAt: nowIso,
        updatedAt: nowIso
      };
      writeStorage(STORAGE_KEYS.PROFILE, this.profile);
    }

    // Persist full user data (paperAccount, positions, orders, trades, journal, ledger remain 100% PRESERVED)
    this.persistUserData();

    // Recalibrate Daily Drill for new level immediately
    this.loadDailyDrill();
    this.loadTraderProfile();

    // AI Coach Notification
    const levelChangeNote: AICoachMessage = {
      id: `ai_lvl_${Date.now()}`,
      sender: 'coach',
      text: `🎯 **Trading Level Updated to ${newLevel}**\n\nYour Chart Training Hub exercises and coaching recommendations have been recalibrated to ${newLevel} concepts. All your completed exercises, paper account balance, trade reviews, and journal entries remain completely preserved.`,
      timestamp: nowIso
    };
    this.aiMessages = [...this.aiMessages, levelChangeNote];
    writeStorage(STORAGE_KEYS.AI_CHAT, this.aiMessages);

    this.notify();

    return {
      success: true,
      experienceLevel: newLevel,
      previousLevel: previousLevel as string
    };
  }

  // V16.0 Reset Paper Account with Supabase PostgreSQL Authority (PRD V44)
  async resetPaperAccount(): Promise<boolean> {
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
      winRate: 0
    };

    // 1. Authoritative reset in Supabase PostgreSQL
    if (this.user?.id) {
      const resetResult = await resetSupabasePaperAccount(this.user.id);
      if (!resetResult) {
        console.error('[TradeStore] Failed to authoritatively reset paper account in Supabase');
        return false;
      }
      this.paperAccount = resetResult;
    } else {
      this.paperAccount = defaultAccount;
    }

    // 2. Clear open positions, orders, trades, and reset ledger
    this.positions = [];
    this.orders = [];
    this.trades = [];
    this.ledger = [
      {
        id: 'led_' + Date.now(),
        type: 'ACCOUNT_RESET',
        amount: 100000,
        balance: 100000,
        description: 'Account Reset to ₹100,000 Starting Virtual Capital',
        timestamp: new Date().toISOString()
      }
    ];

    // 3. Sync confirmed result to localStorage
    writeStorage(STORAGE_KEYS.PAPER_ACCOUNT, this.paperAccount);
    writeStorage(STORAGE_KEYS.POSITIONS, this.positions);
    writeStorage(STORAGE_KEYS.ORDERS, this.orders);
    writeStorage(STORAGE_KEYS.TRADES, this.trades);
    writeStorage(STORAGE_KEYS.LEDGER, this.ledger);

    // 4. Notify all UI subscribers
    this.notify();
    return true;
  }

  // V7.0 Complete True Zero-Start Reset (PRD Section 1 & 2)
  resetToTrueZeroState() {
    localStorage.clear();
    this.user = {
      id: 'usr_zero',
      name: 'New Trader',
      email: 'newtrader@example.com',
      createdAt: new Date().toISOString()
    };
    this.profile = {
      userId: 'usr_zero',
      experienceLevel: 'BEGINNER',
      verifiedSkillLevel: null,
      onboardingCompleted: true,
      diagnosticCompleted: false,
      paperAccountCreated: true,
      learningPathId: 'path_beginner',
      progressiveUiMode: 'BEGINNER',
      updatedAt: new Date().toISOString(),
      onboardingStatus: 'completed',
      selectedLevel: 'BEGINNER',
      levelSource: 'user_selected',
      quickGuideCompleted: true,
      quickGuideCompletedAt: new Date().toISOString(),
      diagnosticCompletedAt: null,
      currentLearningPathId: 'path_beginner'
    };
    this.diagnosticResult = null;
    this.paperAccount = {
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
      winRate: 0
    };
    this.positions = [];
    this.orders = [];
    this.trades = [];
    this.journal = [];
    this.ledger = [
      {
        id: 'led_init',
        type: 'STARTING_BALANCE',
        amount: 100000,
        balance: 100000,
        description: 'Initial Virtual Capital (PRD V16.0)',
        timestamp: new Date().toISOString()
      }
    ];
    this.roadmap = INITIAL_ROADMAP.map(lvl => ({
      ...lvl,
      progress: 0,
      completedModulesCount: 0,
      modules: lvl.modules.map(m => ({
        ...m,
        completedLessonsCount: 0,
        status: m.id === 'm1-1' ? 'IN_PROGRESS' : 'LOCKED'
      }))
    }));
    writeStorage(STORAGE_KEYS.USER, this.user);
    writeStorage(STORAGE_KEYS.PROFILE, this.profile);
    writeStorage(STORAGE_KEYS.PAPER_ACCOUNT, this.paperAccount);
    writeStorage(STORAGE_KEYS.POSITIONS, this.positions);
    writeStorage(STORAGE_KEYS.ORDERS, this.orders);
    writeStorage(STORAGE_KEYS.TRADES, this.trades);
    writeStorage(STORAGE_KEYS.JOURNAL, this.journal);
    writeStorage(STORAGE_KEYS.ROADMAP, this.roadmap);
    writeStorage(STORAGE_KEYS.LEDGER, this.ledger);
    this.notify();
  }

  // PRD V23.0 Section 7, 8, 9: Complete Lesson with Backend API & Database Persistence
  async completeLesson(lessonId: string): Promise<boolean> {
    const userId = this.user?.id || 'usr_default';
    this.isSavingProgress = true;
    this.saveProgressError = null;
    this.notify();

    try {
      const response = await completeLessonApi(userId, lessonId);
      this.roadmap = response.updatedRoadmap;
      this.overallLearningProgress = response.overallProgress;
      this.completedLessonsCount = response.completedLessonsCount;
      this.totalLessonsCount = response.totalLessonsCount;
      this.userLessonProgress = loadUserLessonProgressFromDb(userId);
      this.isSavingProgress = false;
      this.saveProgressError = null;

      writeStorage(STORAGE_KEYS.ROADMAP, this.roadmap);
      if (this.user) {
        upsertSupabaseLessonProgress(this.user.id, lessonId, true).catch(console.warn);
      }
      this.notify();
      return true;
    } catch (err: any) {
      console.error(`[TradeStore] Failed to complete lesson ${lessonId}:`, err);
      this.isSavingProgress = false;
      this.saveProgressError = err?.message || 'Unable to save your lesson progress.';
      this.notify();
      return false;
    }
  }

  // Alias for backward-compatibility with existing module calls
  completeModule(moduleId: string) {
    return this.completeLesson(moduleId);
  }

  getActiveLearningState(): ActiveLearningState {
    const userId = this.user?.id || 'guest_trader';
    if (!this.activeLearningState) {
      const completedIds = Object.keys(this.userLessonProgress || {});
      this.activeLearningState = getInitialActiveLearningState(userId, completedIds);
    }
    return this.activeLearningState;
  }

  updateActiveLearningState(partial: Partial<ActiveLearningState>): ActiveLearningState {
    const userId = this.user?.id || 'guest_trader';
    const updated = saveActiveLearningState(userId, partial);
    this.activeLearningState = updated;
    this.notify();
    return updated;
  }

  async syncLearningProgressWithSupabase(): Promise<void> {
    if (!this.user?.id) return;
    try {
      const sbLessonProgress = await fetchSupabaseLessonProgress(this.user.id);
      if (sbLessonProgress && Object.keys(sbLessonProgress).length > 0) {
        this.userLessonProgress = {
          ...this.userLessonProgress,
          ...sbLessonProgress
        };
        const reconciled = reconcileRoadmapWithProgress(this.user.id, this.userLessonProgress);
        this.roadmap = reconciled.roadmap;
        this.completedLessonsCount = reconciled.completedCount;
        this.totalLessonsCount = reconciled.totalCount;
        this.overallLearningProgress = reconciled.overallProgressPercent;
        writeStorage(STORAGE_KEYS.ROADMAP, this.roadmap);
        this.notify();
      }
    } catch (err) {
      console.warn('[TradeStore] syncLearningProgressWithSupabase notice:', err);
    }
  }

  startDiagnosticFlow() {
    if (!this.profile) return;
    this.profile = {
      ...this.profile,
      selectedLevel: 'I_DONT_KNOW',
      onboardingCompleted: false,
      onboardingStatus: 'diagnostic',
      updatedAt: new Date().toISOString()
    };
    writeStorage(STORAGE_KEYS.PROFILE, this.profile);
    this.notify();
  }

  saveDiagnosticResult(result: DiagnosticResult) {
    this.diagnosticResult = result;
    const nowIso = new Date().toISOString();
    if (this.profile) {
      this.profile = {
        ...this.profile,
        verifiedSkillLevel: result.verifiedSkill,
        experienceLevel: result.verifiedSkill,
        selectedLevel: result.verifiedSkill,
        levelSource: 'diagnostic_recommended',
        diagnosticCompleted: true,
        diagnosticCompletedAt: nowIso,
        onboardingCompleted: true,
        onboardingStatus: 'completed',
        paperAccountCreated: true,
        progressiveUiMode: result.verifiedSkill,
        experienceLevelSelectedAt: nowIso,
        currentLearningPathId: `path_${result.verifiedSkill.toLowerCase()}`,
        updatedAt: nowIso
      };
      writeStorage(STORAGE_KEYS.PROFILE, this.profile);

      this.isConfirmedNewUser = false;
      if (this.user) {
        this.user = {
          ...this.user,
          experienceLevel: result.verifiedSkill,
          onboardingCompleted: true
        };
        saveUserToDirectory(this.user);
        writeStorage(STORAGE_KEYS.USER, this.user);
        saveProfileExperienceLevel(this.user.id, result.verifiedSkill).catch(console.error);
        apiCompleteOnboarding(this.user.id, result.verifiedSkill).catch(console.error);
        saveExperienceLevelApi(this.user.id, result.verifiedSkill, 'diagnostic_recommended').catch(console.error);
      }
    }
    writeStorage(STORAGE_KEYS.DIAGNOSTIC_RESULT, result);

    // Update starting point for diagnostic verified skill
    const updatedRoadmap = [...this.roadmap];
    if (result.verifiedSkill === 'ADVANCED') {
      updatedRoadmap.forEach((lvl, i) => {
        if (i <= 4) lvl.isUnlocked = true;
      });
      updatedRoadmap[4].modules[0].status = 'IN_PROGRESS';
    } else if (result.verifiedSkill === 'INTERMEDIATE') {
      updatedRoadmap[0].isUnlocked = true;
      updatedRoadmap[1].isUnlocked = true;
      updatedRoadmap[2].isUnlocked = true;
      updatedRoadmap[2].modules[0].status = 'IN_PROGRESS';
    } else {
      updatedRoadmap[0].isUnlocked = true;
      updatedRoadmap[0].modules[0].status = 'IN_PROGRESS';
    }
    this.roadmap = updatedRoadmap;
    writeStorage(STORAGE_KEYS.ROADMAP, this.roadmap);
    this.notify();
  }

  changeLevel(newLevel: V4LevelOption) {
    if (!this.profile) return;

    if (newLevel === 'I_DONT_KNOW') {
      this.startDiagnosticFlow();
      return;
    }

    this.changeExperienceLevel(newLevel as 'BEGINNER' | 'INTERMEDIATE' | 'ADVANCED', 'PROFILE_SETTINGS');
  }

  logout() {
    // PRD V25.0 Section 4, 11, 22: LOGOUT IS NOT ACCOUNT RESET!
    if (this.user) {
      commitUserData(this.user.id, {
        user: this.user,
        profile: this.profile,
        paperAccount: this.paperAccount,
        positions: this.positions,
        orders: this.orders,
        trades: this.trades,
        journal: this.journal,
        ledger: this.ledger
      });
    }

    try {
      signOutSupabase().catch(err => console.warn('[TradeStore] Supabase signOut notice:', err));
    } catch (e) {
      // noop
    }

    this.stopSimulationLoop();
    this.initializedUserId = null;
    this.authInitPromise = null;
    this.isConfirmedNewUser = false; // V48: reset on logout so re-login re-evaluates correctly
    clearPendingAuthIntent();
    setActiveSessionUserId(null);
    localStorage.removeItem(STORAGE_KEYS.USER);
    localStorage.removeItem(STORAGE_KEYS.PROFILE);
    this.user = null;
    this.profile = null;
    this.paperAccount = { ...DEFAULT_PAPER_ACCOUNT };
    this.positions = [];
    this.orders = [];
    this.trades = [];
    this.journal = [];
    this.ledger = [];
    this.subscription = null;
    this.subscriptionStatus = 'FREE';
    this.isPro = false;
    this.subscriptionSuccessMessage = null;
    this.paymentStatusNotice = null;
    this.isVerifyingPayment = false;
    this.isUpgradeModalOpen = false;
    this.authState = 'UNAUTHENTICATED';
    this.authError = null;

    // PRD V31: Clean state wipe on logout (no cross-user leakage)
    this.traderProfile = null;
    this.traderWeaknesses = [];
    this.trainingPlan = null;
    this.dailyDrill = null;
    this.isDailyDrillModalOpen = false;
    this.activeTradeToReview = null;
    this.isPostTradeReviewModalOpen = false;
    this.isPreTradeChecklistModalOpen = false;
    this.currentPreTradePlan = null;
    this.recentTradeQualityScores = {};

    this.notify();
  }

  // ==========================================
  // TRADEMASTER V27 & V35: Subscription Actions (Disabled for 100% free release)
  // ==========================================
  setUpgradeModalOpen(_isOpen: boolean) {
    // PRD V35 Section 1, 6, 8: Paid system disabled - upgrade modal never opens
    this.isUpgradeModalOpen = false;
    this.notify();
  }

  async loadPlans() {
    try {
      const { plans, isDevFreePro } = await fetchPlansWithConfig();
      const pro = plans.find(p => p.code === 'PRO');
      if (pro) this.proPlan = pro;
      this.isDevFreePro = isDevFreePro;
      this.notify();
    } catch (err) {
      console.error('Failed to load plans:', err);
    }
  }

  async refreshSubscription() {
    if (!this.user) {
      this.subscription = null;
      this.subscriptionStatus = 'FREE';
      this.isPro = false;
      this.notify();
      return;
    }

    const currentUserId = this.user.id;

    try {
      // PRD Section 4 & 7 & 8: Authoritatively check status for this specific user
      const statusData = await fetchSubscriptionStatus(currentUserId);

      // Race-condition protection: ensure active user did not change while network request was in-flight
      if (!this.user || this.user.id !== currentUserId) {
        return;
      }

      this.subscriptionStatus = 'FREE';
      this.isPro = false;

      // Also retrieve full subscription document
      const sub = await fetchUserSubscription(currentUserId);
      if (this.user && this.user.id === currentUserId && sub) {
        this.subscription = sub;
      }
    } catch (err) {
      console.error(`[TradeStore] Failed to refresh subscription for user ${currentUserId}:`, err);
      // Zero-trust fallback: if network error occurs, never leave user as PRO
      if (this.user && this.user.id === currentUserId) {
        this.subscriptionStatus = 'FREE';
        this.isPro = false;
      }
    }
    this.notify();
  }

  /**
   * Real Razorpay Payment Checkout Flow (PRD V29 Section 1, 3, 10, 11, 12, 13)
   */
  async payWithRazorpay(): Promise<boolean> {
    if (!this.user) return false;
    // PRD V35 Section 6: Razorpay payment checkout flow disabled for free release
    console.log('[TradeStore] Payments are disabled. LPU TradeLearn is free for all users.');
    this.subscriptionError = 'Payments are disabled. LPU TradeLearn is free for all users.';
    this.isSubscribing = false;
    this.isVerifyingPayment = false;
    this.isUpgradeModalOpen = false;
    this.notify();
    return false;
  }

  /**
   * Internal Free PRO Activation for Development (PRD V28 & V29 Section 15)
   */
  async activateDevPro(): Promise<boolean> {
    // PRD V35 Section 7: Dev Free PRO activation disabled
    console.log('[TradeStore] Development PRO activation is disabled. LPU TradeLearn is free for all users.');
    this.isSubscribing = false;
    this.isUpgradeModalOpen = false;
    this.notify();
    return false;
  }

  /**
   * Universal upgrade handler
   */
  async upgradeToPro(_useDevBypass: boolean = false): Promise<boolean> {
    // PRD V35 Section 6: Upgrades disabled
    return false;
  }

  async cancelPro(): Promise<boolean> {
    if (!this.user) return false;
    try {
      const updated = await cancelUserSubscription(this.user.id);
      this.subscription = updated;
      this.notify();
      return true;
    } catch (err: any) {
      console.error('Cancellation error:', err);
      return false;
    }
  }

  // ==========================================
  // TRADEMASTER V31: Trader Skill Engine Methods (PRD Section 3, 4, 11, 12, 14, 15, 16, 17)
  // ==========================================
  async loadTraderProfile() {
    if (!this.user) return;
    this.isLoadingTraderProfile = true;
    try {
      const data = await fetchTraderProfile(this.user.id);
      // PRD V37 Section 3, 4, 17: Strict user isolation check
      if (this.user && data.profile && data.profile.userId === this.user.id) {
        this.traderProfile = data.profile;
        this.traderWeaknesses = data.weaknesses || [];
        this.trainingPlan = data.trainingPlan || null;
      }
    } catch (err) {
      console.error('[TradeStore] Failed to load trader profile:', err);
    } finally {
      this.isLoadingTraderProfile = false;
      this.notify();
    }
  }

  recordLearningWeakness(
    code: PersonalWeakness['code'], 
    title: string, 
    impact: string, 
    recommendedTraining: string
  ) {
    const existing = this.traderWeaknesses.find(w => w.code === code);
    if (existing) {
      existing.occurrenceCount += 1;
      existing.sampleSize += 1;
      existing.impact = impact;
      existing.recommendedTraining = recommendedTraining;
    } else {
      this.traderWeaknesses.unshift({
        id: 'pw_' + Date.now(),
        code,
        title,
        occurrenceCount: 1,
        sampleSize: 1,
        impact,
        recommendedTraining
      });
    }
    this.notify();
  }

  async loadDailyDrill() {
    if (this.isLoadingDailyDrill) return;
    const now = Date.now();
    if (this.dailyDrill && now - this.lastDrillFetchTime < 5000) return;

    this.isLoadingDailyDrill = true;
    this.lastDrillFetchTime = now;
    try {
      const uid = this.user?.id || 'guest';
      const uLevel = this.profile?.experienceLevel || this.user?.experienceLevel || 'BEGINNER';
      const drill = await fetchDailyDrill(uid, uLevel);
      this.dailyDrill = drill;
      this.notify();
    } catch (err) {
      console.error('[TradeStore] Failed to load daily drill:', err);
    } finally {
      this.isLoadingDailyDrill = false;
    }
  }

  setDailyDrillModalOpen(isOpen: boolean) {
    this.isDailyDrillModalOpen = isOpen;
    if (isOpen && !this.dailyDrill) {
      this.loadDailyDrill();
    }
    this.notify();
  }

  setPreTradeChecklistModalOpen(isOpen: boolean) {
    this.isPreTradeChecklistModalOpen = isOpen;
    this.notify();
  }

  setPostTradeReviewModalOpen(isOpen: boolean, trade?: ClosedTrade) {
    this.isPostTradeReviewModalOpen = isOpen;
    if (trade) {
      this.activeTradeToReview = trade;
    }
    this.notify();
  }

  savePreTradePlan(plan: PreTradePlan) {
    this.currentPreTradePlan = plan;
    this.notify();
  }

  async submitTradeReview(tradeId: string, postReview: PostTradeReview): Promise<TradeQualityScore | null> {
    if (!this.user) return null;
    const trade = this.trades.find(t => t.id === tradeId) || this.activeTradeToReview;
    const pnl = trade ? trade.pnl : 0;

    try {
      const result = await apiSubmitTradeReview({
        userId: this.user.id,
        tradeId,
        tradeResultRupees: pnl,
        prePlan: this.currentPreTradePlan || undefined,
        postReview
      });

      if (result && result.qualityScore) {
        this.recentTradeQualityScores[tradeId] = result.qualityScore;
      }

      await this.loadTraderProfile();
      this.currentPreTradePlan = null;
      this.notify();
      return result.qualityScore;
    } catch (err) {
      console.error('[TradeStore] Failed to submit trade review:', err);
      return null;
    }
  }

  setProgressiveUiMode(mode: ProgressiveUiMode) {
    if (!this.profile) return;
    this.profile = {
      ...this.profile,
      progressiveUiMode: mode,
      updatedAt: new Date().toISOString()
    };
    writeStorage(STORAGE_KEYS.PROFILE, this.profile);
    this.notify();
  }

  // V16.0 Real-Time Order Execution & Capital Allocation (PRD V16.0 Section 1-7)
  placeOrder(order: Omit<Order, 'id' | 'status' | 'timestamp' | 'estimatedFees' | 'estimatedSlippage'>): Order | null {
    this.lastOrderError = null;

    // Validate inputs
    if (!order.symbol || !order.quantity || order.quantity <= 0 || !order.price || order.price <= 0) {
      this.lastOrderError = 'Invalid order parameters: valid symbol, quantity and price are required';
      console.warn('[tradeStore] placeOrder validation failed:', order);
      return null;
    }

    // Determine current market price for this symbol
    const currentStock = this.instruments.find(i => i.symbol === order.symbol);
    const marketPrice = currentStock?.lastPrice || order.price;

    // Validate Stop-Loss and Target Price directional integrity against reference price
    if ((order.stopLoss !== undefined && order.stopLoss > 0) || (order.targetPrice !== undefined && order.targetPrice > 0)) {
      const refPrice = order.type === 'LIMIT' ? order.price : marketPrice;
      const slTpVal = validateSlTpLevels(order.side, refPrice, order.stopLoss, order.targetPrice);
      if (!slTpVal.isValid) {
        this.lastOrderError = slTpVal.error || 'Invalid Stop-Loss or Target Price levels';
        this.simNotification = `⚠️ Order Rejected: ${this.lastOrderError}`;
        console.warn('[tradeStore] placeOrder SL/TP validation failed:', slTpVal.error);
        this.notify();
        return null;
      }
      order.stopLoss = slTpVal.sanitizedSl;
      order.targetPrice = slTpVal.sanitizedTp;
    }

    // Check if limit or stop order must be queued as PENDING
    let shouldQueuePending = false;
    if (order.type === 'LIMIT') {
      if (order.side === 'BUY' && marketPrice > order.price) {
        shouldQueuePending = true;
      } else if (order.side === 'SELL' && marketPrice < order.price) {
        shouldQueuePending = true;
      }
    } else if (order.type === 'STOP') {
      if (order.side === 'BUY' && marketPrice < order.price) {
        shouldQueuePending = true;
      } else if (order.side === 'SELL' && marketPrice > order.price) {
        shouldQueuePending = true;
      }
    }

    const orderCost = Math.round(order.price * order.quantity * 100) / 100;

    // If order cannot be filled immediately, queue it as PENDING and reserve required cash
    if (shouldQueuePending) {
      if (this.paperAccount.availableCash < orderCost) {
        this.lastOrderError = `Insufficient virtual cash for ${order.type} order! Required: ₹${orderCost.toLocaleString('en-IN', { minimumFractionDigits: 2 })}, Available: ₹${this.paperAccount.availableCash.toLocaleString('en-IN', { minimumFractionDigits: 2 })}`;
        this.simNotification = `⚠️ Order Rejected: ${this.lastOrderError}`;
        console.warn('[tradeStore]', this.lastOrderError);
        this.notify();
        return null;
      }

      // Reserve cash for pending order
      this.paperAccount.availableCash = Math.round((this.paperAccount.availableCash - orderCost) * 100) / 100;
      this.paperAccount.reservedCash = Math.round(((this.paperAccount.reservedCash || 0) + orderCost) * 100) / 100;
      this.paperAccount.cashBalance = this.paperAccount.availableCash;
      this.paperAccount.availableFunds = this.paperAccount.availableCash;

      const pendingOrder: Order = {
        ...order,
        id: 'ord_' + Date.now(),
        status: 'PENDING',
        estimatedFees: 0,
        estimatedSlippage: 0,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' })
      };

      this.orders.unshift(pendingOrder);
      writeStorage(STORAGE_KEYS.ORDERS, this.orders);
      writeStorage(STORAGE_KEYS.PAPER_ACCOUNT, this.paperAccount);
      this.updatePaperAccountEquity();

      this.simNotification = `⏳ ${order.type} Order Placed (PENDING): ${order.side} ${order.quantity} ${order.symbol} @ ₹${order.price.toFixed(2)}`;
      this.notify();
      return pendingOrder;
    }

    // Immediate Execution (Market order or marketable Limit order)
    const executionPrice = order.type === 'MARKET' ? marketPrice : order.price;
    const executionCost = Math.round(executionPrice * order.quantity * 100) / 100;

    let riskViolation: string | undefined;
    if (order.stopLoss) {
      const riskPerShare = Math.abs(executionPrice - order.stopLoss);
      const totalRisk = riskPerShare * order.quantity;
      const maxAllowedRisk = this.paperAccount.portfolioValue * 0.05;
      if (totalRisk > maxAllowedRisk) {
        riskViolation = `Risk ₹${totalRisk.toFixed(0)} exceeds 5% training limit (₹${maxAllowedRisk.toFixed(0)})`;
      }
    }

    const newOrder: Order = {
      ...order,
      price: executionPrice,
      estimatedFees: 0,
      estimatedSlippage: 0,
      riskViolation,
      id: 'ord_' + Date.now(),
      status: 'FILLED',
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' })
    };

    // Check if an existing position exists for this symbol
    const existingIndex = this.positions.findIndex(p => p.symbol === order.symbol);
    const existing = existingIndex >= 0 ? this.positions[existingIndex] : null;
    const isClosingPosition = existing !== null && existing.side !== order.side;

    if (isClosingPosition && existing) {
      // Opposite side trade: Closing or reducing existing position (e.g. SELL to close a BUY position)
      this.orders.unshift(newOrder);
      writeStorage(STORAGE_KEYS.ORDERS, this.orders);

      if (order.quantity >= existing.quantity) {
        // Full close of position
        this.closePosition(existing.id, executionPrice, 'MANUAL');
      } else {
        // Partial close: Return proportionate capital + realized P&L directly to cash
        this.closePosition(existing.id, executionPrice, 'MANUAL', order.quantity);
      }

      this.updatePaperAccountEquity();
      this.persistUserData();
      this.notify();
      return newOrder;
    }

    // New position or adding to position: requires sufficient available cash/margin
    if (this.paperAccount.availableCash < executionCost) {
      this.lastOrderError = `Insufficient virtual cash! Required: ₹${executionCost.toLocaleString('en-IN', { minimumFractionDigits: 2 })}, Available: ₹${this.paperAccount.availableCash.toLocaleString('en-IN', { minimumFractionDigits: 2 })}`;
      console.warn('[tradeStore]', this.lastOrderError);
      return null;
    }

    this.orders.unshift(newOrder);
    writeStorage(STORAGE_KEYS.ORDERS, this.orders);

    // Deduct capital from available cash (PRD V16.0 Section 7)
    this.paperAccount.availableCash = Math.round((this.paperAccount.availableCash - executionCost) * 100) / 100;
    this.paperAccount.cashBalance = this.paperAccount.availableCash;
    this.paperAccount.availableFunds = this.paperAccount.availableCash;
    this.paperAccount.investedValue = Math.round((this.paperAccount.investedValue + executionCost) * 100) / 100;

    if (existing && existing.side === order.side) {
      const totalQty = existing.quantity + order.quantity;
      const totalCost = (existing.averagePrice * existing.quantity) + (executionPrice * order.quantity);
      existing.averagePrice = Math.round((totalCost / totalQty) * 100) / 100;
      existing.quantity = totalQty;
      existing.positionValue = Math.round(existing.averagePrice * totalQty * 100) / 100;
      existing.stopLoss = order.stopLoss || existing.stopLoss;
      existing.targetPrice = order.targetPrice || existing.targetPrice;
    } else {
      const riskAmount = order.stopLoss ? Math.abs(executionPrice - order.stopLoss) * order.quantity : 0;
      const newPos: Position = {
        id: 'pos_' + Date.now(),
        symbol: order.symbol,
        side: order.side,
        quantity: order.quantity,
        averagePrice: executionPrice,
        currentPrice: executionPrice,
        positionValue: executionCost,
        riskAmount: Math.round(riskAmount * 100) / 100,
        stopLoss: order.stopLoss,
        targetPrice: order.targetPrice,
        unrealizedPnL: 0,
        roi: 0,
        timestamp: newOrder.timestamp
      };
      this.positions.push(newPos);
    }

    this.updatePaperAccountEquity();
    this.persistUserData();
    writeStorage(STORAGE_KEYS.POSITIONS, this.positions);
    writeStorage(STORAGE_KEYS.PAPER_ACCOUNT, this.paperAccount);
    if (this.user) {
      insertSupabaseOrder(this.user.id, newOrder).catch(console.warn);
      upsertSupabasePaperAccount(this.user.id, this.paperAccount).catch(console.warn);
      syncSupabasePositions(this.user.id, this.positions).catch(console.warn);
    }
    this.notify();
    return newOrder;
  }

  // Executes filled pending limit or stop order into open positions
  executePendingFill(order: Order, fillPrice: number) {
    const reservedCost = Math.round(order.price * order.quantity * 100) / 100;
    const actualCost = Math.round(fillPrice * order.quantity * 100) / 100;

    // Release reserved cash
    this.paperAccount.reservedCash = Math.max(0, Math.round(((this.paperAccount.reservedCash || 0) - reservedCost) * 100) / 100);

    // If actual fill cost differs from reserved (price improvement), refund difference to available cash
    const cashRefund = Math.round((reservedCost - actualCost) * 100) / 100;
    if (cashRefund !== 0) {
      this.paperAccount.availableCash = Math.round((this.paperAccount.availableCash + cashRefund) * 100) / 100;
      this.paperAccount.cashBalance = this.paperAccount.availableCash;
      this.paperAccount.availableFunds = this.paperAccount.availableCash;
    }

    this.paperAccount.investedValue = Math.round((this.paperAccount.investedValue + actualCost) * 100) / 100;

    const existingIndex = this.positions.findIndex(p => p.symbol === order.symbol);
    const existing = existingIndex >= 0 ? this.positions[existingIndex] : null;

    if (existing && existing.side === order.side) {
      const totalQty = existing.quantity + order.quantity;
      const totalCost = (existing.averagePrice * existing.quantity) + (fillPrice * order.quantity);
      existing.averagePrice = Math.round((totalCost / totalQty) * 100) / 100;
      existing.quantity = totalQty;
      existing.positionValue = Math.round(existing.averagePrice * totalQty * 100) / 100;
      existing.stopLoss = order.stopLoss || existing.stopLoss;
      existing.targetPrice = order.targetPrice || existing.targetPrice;
    } else if (existing && existing.side !== order.side) {
      if (order.quantity >= existing.quantity) {
        this.closePosition(existing.id, fillPrice, 'MANUAL');
      } else {
        this.closePosition(existing.id, fillPrice, 'MANUAL', order.quantity);
      }
    } else {
      const riskAmount = order.stopLoss ? Math.abs(fillPrice - order.stopLoss) * order.quantity : 0;
      const newPos: Position = {
        id: 'pos_' + Date.now(),
        symbol: order.symbol,
        side: order.side,
        quantity: order.quantity,
        averagePrice: fillPrice,
        currentPrice: fillPrice,
        positionValue: actualCost,
        riskAmount: Math.round(riskAmount * 100) / 100,
        stopLoss: order.stopLoss,
        targetPrice: order.targetPrice,
        unrealizedPnL: 0,
        roi: 0,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' })
      };
      this.positions.push(newPos);
    }

    this.updatePaperAccountEquity();
    this.persistUserData();
    writeStorage(STORAGE_KEYS.POSITIONS, this.positions);
    writeStorage(STORAGE_KEYS.PAPER_ACCOUNT, this.paperAccount);
    if (this.user) {
      upsertSupabasePaperAccount(this.user.id, this.paperAccount).catch(console.warn);
      syncSupabasePositions(this.user.id, this.positions).catch(console.warn);
    }
    this.notify();
  }

  // Cancels a pending order and unreserves locked virtual cash
  cancelOrder(orderId: string): { success: boolean; error?: string } {
    const orderIndex = this.orders.findIndex(o => o.id === orderId);
    if (orderIndex === -1) {
      return { success: false, error: 'Order not found' };
    }
    const order = this.orders[orderIndex];
    if (order.status !== 'PENDING') {
      return { success: false, error: `Cannot cancel order with status: ${order.status}` };
    }

    // Release reserved cash back to availableCash
    const orderCost = Math.round(order.price * order.quantity * 100) / 100;
    this.paperAccount.availableCash = Math.round((this.paperAccount.availableCash + orderCost) * 100) / 100;
    this.paperAccount.reservedCash = Math.max(0, Math.round(((this.paperAccount.reservedCash || 0) - orderCost) * 100) / 100);
    this.paperAccount.cashBalance = this.paperAccount.availableCash;
    this.paperAccount.availableFunds = this.paperAccount.availableCash;

    order.status = 'CANCELLED';

    const ledgerEntry: AccountLedgerEntry = {
      id: 'led_' + Date.now(),
      type: 'ORDER_CANCELLED',
      amount: orderCost,
      balance: this.paperAccount.availableCash,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' }),
      description: `Cancelled ${order.type} ${order.side} order for ${order.quantity} ${order.symbol}`
    };
    this.ledger.unshift(ledgerEntry);

    writeStorage(STORAGE_KEYS.ORDERS, this.orders);
    writeStorage(STORAGE_KEYS.PAPER_ACCOUNT, this.paperAccount);
    writeStorage(STORAGE_KEYS.LEDGER, this.ledger);

    this.simNotification = `🚫 Order Cancelled: ${order.side} ${order.quantity} ${order.symbol}. ₹${orderCost.toLocaleString('en-IN')} unreserved.`;
    this.updatePaperAccountEquity();
    this.notify();
    return { success: true };
  }

  // V16.0 Authoritative Trade Settlement Engine (PRD V16.0 Sections 4, 8, 14, 15, 16)
  closePosition(
    positionId: string,
    exitPrice?: number,
    exitReason: 'MANUAL' | 'STOP_LOSS' | 'TAKE_PROFIT' = 'MANUAL',
    quantityToClose?: number
  ) {
    const posIndex = this.positions.findIndex(p => p.id === positionId);
    if (posIndex === -1) return null; // Prevent double settlement (PRD Section 16)

    const pos = this.positions[posIndex];
    const finalExitPrice = exitPrice !== undefined ? exitPrice : pos.currentPrice;
    const isFullClose = quantityToClose === undefined || quantityToClose >= pos.quantity;
    const closedQty = isFullClose ? pos.quantity : Math.max(1, quantityToClose);

    // Directional Gross P&L:
    // Long: (exitPrice - averagePrice) * quantity
    // Short: (averagePrice - exitPrice) * quantity
    const priceDiff = pos.side === 'BUY' ? finalExitPrice - pos.averagePrice : pos.averagePrice - finalExitPrice;
    const grossPnL = Math.round(priceDiff * closedQty * 100) / 100;
    const fees = 0;
    const slippage = 0;
    const netPnL = Math.round((grossPnL - fees - slippage) * 100) / 100;
    const costBasis = Math.round(pos.averagePrice * closedQty * 100) / 100;

    // Safe diagnostic logging (Requirement 0.1)
    console.log('[PaperTradingEngine] Position Exit Settlement:', {
      tradeId: pos.id,
      symbol: pos.symbol,
      side: pos.side,
      entryPrice: pos.averagePrice,
      stopLoss: pos.stopLoss,
      targetPrice: pos.targetPrice,
      exitPrice: finalExitPrice,
      quantity: closedQty,
      isFullClose,
      remainingQuantity: pos.quantity - closedQty,
      exitReason,
      calculatedPnL: netPnL
    });

    // Capital returned to cash = cost basis of closed quantity + net P&L (PRD Section 4 & 8)
    const capitalReturned = Math.round((costBasis + netPnL) * 100) / 100;
    this.paperAccount.availableCash = Math.round((this.paperAccount.availableCash + capitalReturned) * 100) / 100;
    this.paperAccount.cashBalance = this.paperAccount.availableCash;
    this.paperAccount.availableFunds = this.paperAccount.availableCash;
    this.paperAccount.investedValue = Math.max(0, Math.round((this.paperAccount.investedValue - costBasis) * 100) / 100);
    this.paperAccount.realizedPnL = Math.round((this.paperAccount.realizedPnL + netPnL) * 100) / 100;

    if (isFullClose) {
      this.positions.splice(posIndex, 1);
    } else {
      pos.quantity -= closedQty;
      pos.positionValue = Math.round(pos.averagePrice * pos.quantity * 100) / 100;
      if (pos.stopLoss) {
        pos.riskAmount = Math.round(Math.abs(pos.averagePrice - pos.stopLoss) * pos.quantity * 100) / 100;
      }
    }

    // Record Closed Trade (PRD Section 23)
    const closedTrade: ClosedTrade = {
      id: 'trd_' + Date.now(),
      symbol: pos.symbol,
      side: pos.side,
      quantity: closedQty,
      entryPrice: pos.averagePrice,
      exitPrice: finalExitPrice,
      grossPnL,
      pnl: netPnL,
      roi: Math.round((priceDiff / pos.averagePrice) * 10000) / 100,
      fees,
      slippage,
      exitReason,
      status: 'CLOSED',
      entryTime: pos.timestamp,
      exitTime: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' })
    };
    this.trades.unshift(closedTrade);

    // Record Ledger Entry (PRD Section 19)
    const ledgerEntry: AccountLedgerEntry = {
      id: 'led_' + Date.now(),
      type: netPnL >= 0 ? 'TRADE_PROFIT' : 'TRADE_LOSS',
      amount: netPnL,
      balance: this.paperAccount.availableCash,
      tradeId: closedTrade.id,
      description: `${pos.symbol} ${pos.side} (${closedQty} qty) closed @ ₹${finalExitPrice.toFixed(2)} (${exitReason}): ${netPnL >= 0 ? '+' : ''}₹${netPnL.toFixed(2)}`,
      timestamp: new Date().toISOString()
    };
    this.ledger.unshift(ledgerEntry);

    // Update Statistics (PRD Section 24)
    this.paperAccount.totalTrades = this.trades.length;
    const wins = this.trades.filter(t => t.pnl > 0).length;
    const losses = this.trades.filter(t => t.pnl < 0).length;
    this.paperAccount.winningTrades = wins;
    this.paperAccount.losingTrades = losses;
    this.paperAccount.winRate = this.trades.length > 0 ? Math.round((wins / this.trades.length) * 100) : 0;

    // Recalculate portfolio value and persist
    this.updatePaperAccountEquity();
    this.persistUserData();
    writeStorage(STORAGE_KEYS.TRADES, this.trades);
    writeStorage(STORAGE_KEYS.POSITIONS, this.positions);
    writeStorage(STORAGE_KEYS.PAPER_ACCOUNT, this.paperAccount);
    writeStorage(STORAGE_KEYS.LEDGER, this.ledger);

    if (this.user) {
      insertSupabaseTrade(this.user.id, closedTrade).catch(console.warn);
      insertSupabaseLedgerEntry(this.user.id, ledgerEntry).catch(console.warn);
      upsertSupabasePaperAccount(this.user.id, this.paperAccount).catch(console.warn);
      syncSupabasePositions(this.user.id, this.positions).catch(console.warn);
    }

    // PRD V31: Automatically trigger post-trade structured review (Process Score & AI Review)
    this.activeTradeToReview = closedTrade;
    this.isPostTradeReviewModalOpen = true;

    this.notify();

    return closedTrade;
  }

  // V16.0 Live Practice Bridge Methods: Unifies Live Practice with Authoritative Store
  openLivePracticeTrade(trade: {
    symbol?: string;
    side: 'BUY' | 'SELL';
    quantity: number;
    entryPrice: number;
    stopLoss?: number;
    takeProfit?: number;
  }): Position | null {
    const symbol = trade.symbol || 'NIFTY 50 (PRACTICE)';
    const cost = Math.round(trade.entryPrice * trade.quantity * 100) / 100;
    if (this.paperAccount.availableCash < cost) {
      alert(`Insufficient virtual cash! Required: ₹${cost.toFixed(2)}, Available: ₹${this.paperAccount.availableCash.toFixed(2)}`);
      return null;
    }

    this.paperAccount.availableCash = Math.round((this.paperAccount.availableCash - cost) * 100) / 100;
    this.paperAccount.cashBalance = this.paperAccount.availableCash;
    this.paperAccount.availableFunds = this.paperAccount.availableCash;
    this.paperAccount.investedValue = Math.round((this.paperAccount.investedValue + cost) * 100) / 100;

    const newPos: Position = {
      id: 'pos_' + Date.now(),
      symbol,
      side: trade.side,
      quantity: trade.quantity,
      averagePrice: trade.entryPrice,
      currentPrice: trade.entryPrice,
      positionValue: cost,
      riskAmount: trade.stopLoss ? Math.abs(trade.entryPrice - trade.stopLoss) * trade.quantity : 0,
      stopLoss: trade.stopLoss,
      targetPrice: trade.takeProfit,
      unrealizedPnL: 0,
      roi: 0,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' })
    };

    this.positions.push(newPos);
    this.updatePaperAccountEquity();
    writeStorage(STORAGE_KEYS.POSITIONS, this.positions);
    this.notify();
    return newPos;
  }

  updateLivePracticePrice(currentPrice: number, symbol: string = 'NIFTY 50 (PRACTICE)') {
    let hasPositions = false;
    this.positions.forEach(p => {
      if (p.symbol === symbol || p.symbol.includes('NIFTY') || p.symbol.includes('PRACTICE')) {
        hasPositions = true;
        p.currentPrice = currentPrice;
        const diff = p.side === 'BUY' ? currentPrice - p.averagePrice : p.averagePrice - currentPrice;
        p.unrealizedPnL = Math.round(diff * p.quantity * 100) / 100;
        p.roi = Math.round((diff / p.averagePrice) * 10000) / 100;
        p.positionValue = Math.round((p.side === 'BUY' ? currentPrice * p.quantity : (p.averagePrice * p.quantity) + p.unrealizedPnL) * 100) / 100;
      }
    });

    if (hasPositions) {
      this.updatePaperAccountEquity();
      this.notify();
    }
  }

  closeLivePracticeTrade(positionId?: string, exitPrice?: number, reason: 'MANUAL' | 'STOP_LOSS' | 'TAKE_PROFIT' = 'MANUAL') {
    const targetId = positionId || (this.positions.find(p => p.symbol.includes('PRACTICE') || p.symbol.includes('NIFTY'))?.id);
    if (!targetId) return null;
    return this.closePosition(targetId, exitPrice, reason);
  }

  // Recalculates Mark-to-Market Portfolio Value & Total P&L (PRD V16.0 Section 3, 11, 12)
  updatePaperAccountEquity() {
    let totalUnrealized = 0;
    let totalMarketValue = 0;
    this.positions.forEach(p => {
      const diff = p.side === 'BUY' ? p.currentPrice - p.averagePrice : p.averagePrice - p.currentPrice;
      p.unrealizedPnL = Math.round(diff * p.quantity * 100) / 100;
      p.roi = Math.round((diff / p.averagePrice) * 10000) / 100;
      p.positionValue = Math.round((p.side === 'BUY' ? p.currentPrice * p.quantity : (p.averagePrice * p.quantity) + p.unrealizedPnL) * 100) / 100;
      totalUnrealized += p.unrealizedPnL;
      totalMarketValue += p.positionValue;
    });

    const reserved = this.paperAccount.reservedCash || 0;
    this.paperAccount.unrealizedPnL = Math.round(totalUnrealized * 100) / 100;
    this.paperAccount.portfolioValue = Math.round((this.paperAccount.availableCash + reserved + totalMarketValue) * 100) / 100;
    this.paperAccount.equity = this.paperAccount.portfolioValue;
    this.paperAccount.availableFunds = this.paperAccount.availableCash;
    this.paperAccount.totalPnL = Math.round((this.paperAccount.realizedPnL + totalUnrealized) * 100) / 100;
    writeStorage(STORAGE_KEYS.PAPER_ACCOUNT, this.paperAccount);
  }

  // V10.0 Timeframe Switcher (PRD Section 1, 2, 10)
  setTimeframe(tf: Timeframe) {
    this.activeTimeframe = tf;
    // Mathematically re-aggregate candles for all symbols from base 1m series
    Object.keys(this.base1mCandlesBySymbol).forEach(sym => {
      this.candlesBySymbol[sym] = aggregateCandles(this.base1mCandlesBySymbol[sym], tf);
    });
    // Switching timeframe preserves all open positions and orders (PRD Section 10)
    this.notify();
  }

  toggleSimulation() {
    this.isSimulationRunning = !this.isSimulationRunning;
    this.notify();
  }

  setSimulationSpeed(speed: SimulationSpeed) {
    this.simulationSpeed = speed;
    this.startSimulationLoop();
    this.notify();
  }

  clearSimNotification() {
    this.simNotification = null;
    this.notify();
  }

  // V10.0 Randomized Practice Scenario Generator (PRD Section 5)
  generateRandomPracticeScenario(symbol: string = 'NIFTY 50') {
    const inst = this.instruments.find(i => i.symbol === symbol) || this.instruments[0];
    const randomMultiplier = 0.96 + Math.random() * 0.08;
    const newBasePrice = Math.round(inst.lastPrice * randomMultiplier * 100) / 100;
    
    // Generate fresh 1m base candles with varied regime
    this.base1mCandlesBySymbol[symbol] = generateBase1mSeries(newBasePrice, 360, 0.0011);
    this.candlesBySymbol[symbol] = aggregateCandles(this.base1mCandlesBySymbol[symbol], this.activeTimeframe);
    
    inst.lastPrice = newBasePrice;
    this.simNotification = `🎲 New practice scenario loaded for ${symbol} at ₹${newBasePrice.toLocaleString('en-IN')}`;
    this.notify();
  }

  // V10.0 Step One Candle (PRD Section 8)
  stepSimulationCandle(symbol: string = 'NIFTY 50') {
    const baseList = this.base1mCandlesBySymbol[symbol] || [];
    if (baseList.length === 0) return;

    const prevCandle = baseList[baseList.length - 1];
    const nextCandle = createNext1mCandle(prevCandle, 0.0009);
    baseList.push(nextCandle);
    if (baseList.length > 380) baseList.shift();

    this.candlesBySymbol[symbol] = aggregateCandles(baseList, this.activeTimeframe);
    this.checkPositionsAndOrders(symbol, nextCandle.close);
    this.notify();
  }

  // V10.0 Dynamic Practice Simulation Loop (PRD Section 3, 4, 6, 7)
  tickPrices() {
    if (this.marketMode === 'HISTORICAL_REPLAY') {
      if (this.isReplayPlaying) {
        this.stepReplayCandle();
      }
      return;
    }

    if (!this.isSimulationRunning) return;

    this.tickCounter++;
    const isNewCandleTick = this.tickCounter % 6 === 0;

    this.instruments = this.instruments.map(stock => {
      const baseCandles = this.base1mCandlesBySymbol[stock.symbol];
      if (!baseCandles || baseCandles.length === 0) return stock;

      let latestCandle = baseCandles[baseCandles.length - 1];

      if (isNewCandleTick) {
        // Interval completed: append new 1-minute candle
        const newCandle = createNext1mCandle(latestCandle, 0.0008);
        baseCandles.push(newCandle);
        if (baseCandles.length > 380) baseCandles.shift();
        latestCandle = newCandle;
      } else {
        // Intra-bar price movement: price ticks up and down inside candle
        latestCandle = simulateIntraBarTick(latestCandle, 0.0004);
        baseCandles[baseCandles.length - 1] = latestCandle;
      }

      const newPrice = latestCandle.close;
      const change = Math.round((newPrice - stock.prevClose) * 100) / 100;
      const changePercent = Math.round((change / stock.prevClose) * 10000) / 100;

      // Re-aggregate candles for this symbol on the active timeframe
      this.candlesBySymbol[stock.symbol] = aggregateCandles(baseCandles, this.activeTimeframe);

      // Check SL / TP triggers and update position P&L
      this.checkPositionsAndOrders(stock.symbol, newPrice);

      return {
        ...stock,
        lastPrice: newPrice,
        change,
        changePercent,
        high: Math.max(stock.high, newPrice),
        low: Math.min(stock.low, newPrice)
      };
    });

    this.updatePaperAccountEquity();
    this.notify();
  }

  // Automatic SL/TP and Pending Order Execution (PRD Section 6 & 7)
  private checkPositionsAndOrders(symbol: string, currentPrice: number) {
    // 1. Update Open Positions & Check Stop-Loss / Take-Profit
    const openPositions = [...this.positions];
    for (const pos of openPositions) {
      if (pos.symbol !== symbol) continue;

      // Ensure position is still open (idempotency check against duplicate triggers)
      if (!this.positions.some(p => p.id === pos.id)) continue;

      pos.currentPrice = currentPrice;
      const diff = pos.side === 'BUY' ? currentPrice - pos.averagePrice : pos.averagePrice - currentPrice;
      pos.unrealizedPnL = Math.round(diff * pos.quantity * 100) / 100;
      pos.roi = Math.round((diff / pos.averagePrice) * 10000) / 100;
      pos.positionValue = Math.round(currentPrice * pos.quantity * 100) / 100;

      // Check Stop Loss Trigger:
      // Long: triggers when market price reaches or crosses the SL downward (currentPrice <= pos.stopLoss)
      // Short: triggers when market price reaches or crosses the SL upward (currentPrice >= pos.stopLoss)
      if (pos.stopLoss !== undefined && pos.stopLoss > 0) {
        let isSlHit = false;
        let realisticExitPrice = currentPrice;

        if (pos.side === 'BUY') {
          // Valid BUY SL must be strictly below entry price
          if (pos.stopLoss < pos.averagePrice && currentPrice <= pos.stopLoss) {
            isSlHit = true;
            // Simulated fill: if gapped down below SL, exit at current price; otherwise at SL
            realisticExitPrice = Math.min(pos.stopLoss, currentPrice);
          }
        } else if (pos.side === 'SELL') {
          // Valid SELL SL must be strictly above entry price
          if (pos.stopLoss > pos.averagePrice && currentPrice >= pos.stopLoss) {
            isSlHit = true;
            // Simulated fill: if gapped up above SL, exit at current price; otherwise at SL
            realisticExitPrice = Math.max(pos.stopLoss, currentPrice);
          }
        }

        if (isSlHit) {
          console.log('[PaperTradingEngine] Stop Loss Triggered:', {
            tradeId: pos.id,
            symbol: pos.symbol,
            side: pos.side,
            entryPrice: pos.averagePrice,
            stopLoss: pos.stopLoss,
            triggerPrice: currentPrice,
            exitPrice: realisticExitPrice,
            quantity: pos.quantity,
            exitReason: 'STOP_LOSS'
          });

          this.closePosition(pos.id, realisticExitPrice, 'STOP_LOSS');
          this.simNotification = `🛑 Stop Loss Triggered: ${pos.symbol} exited at ₹${realisticExitPrice.toLocaleString('en-IN', { minimumFractionDigits: 2 })} (Paper Execution)`;
          continue;
        }
      }

      // Check Target Price Trigger:
      // Long: triggers when market price reaches or crosses the TP upward (currentPrice >= pos.targetPrice)
      // Short: triggers when market price reaches or crosses the TP downward (currentPrice <= pos.targetPrice)
      if (pos.targetPrice !== undefined && pos.targetPrice > 0) {
        let isTargetHit = false;
        let realisticExitPrice = currentPrice;

        if (pos.side === 'BUY') {
          if (pos.targetPrice > pos.averagePrice && currentPrice >= pos.targetPrice) {
            isTargetHit = true;
            realisticExitPrice = Math.max(pos.targetPrice, currentPrice);
          }
        } else if (pos.side === 'SELL') {
          if (pos.targetPrice < pos.averagePrice && currentPrice <= pos.targetPrice) {
            isTargetHit = true;
            realisticExitPrice = Math.min(pos.targetPrice, currentPrice);
          }
        }

        if (isTargetHit) {
          console.log('[PaperTradingEngine] Target Price Triggered:', {
            tradeId: pos.id,
            symbol: pos.symbol,
            side: pos.side,
            entryPrice: pos.averagePrice,
            targetPrice: pos.targetPrice,
            triggerPrice: currentPrice,
            exitPrice: realisticExitPrice,
            quantity: pos.quantity,
            exitReason: 'TAKE_PROFIT'
          });

          this.closePosition(pos.id, realisticExitPrice, 'TAKE_PROFIT');
          this.simNotification = `🎯 Target Reached! ${pos.symbol} profit captured at ₹${realisticExitPrice.toLocaleString('en-IN', { minimumFractionDigits: 2 })} (Paper Execution)`;
          continue;
        }
      }
    }

    // 2. Check Pending Limit & Stop Orders
    const pendingOrders = this.orders.filter(o => o.status === 'PENDING' && o.symbol === symbol);
    for (const order of pendingOrders) {
      let isFilled = false;
      let fillPrice = currentPrice;

      if (order.type === 'LIMIT') {
        if (order.side === 'BUY' && currentPrice <= order.price) {
          isFilled = true;
          fillPrice = currentPrice; // Price improvement
        } else if (order.side === 'SELL' && currentPrice >= order.price) {
          isFilled = true;
          fillPrice = currentPrice;
        }
      } else if (order.type === 'STOP') {
        if (order.side === 'BUY' && currentPrice >= order.price) {
          isFilled = true;
          fillPrice = currentPrice;
        } else if (order.side === 'SELL' && currentPrice <= order.price) {
          isFilled = true;
          fillPrice = currentPrice;
        }
      }

      if (isFilled) {
        order.status = 'FILLED';
        this.executePendingFill(order, fillPrice);
        order.price = fillPrice;
        writeStorage(STORAGE_KEYS.ORDERS, this.orders);
        this.simNotification = `⚡ Pending ${order.type} order FILLED: ${order.side} ${order.quantity} ${order.symbol} at ₹${fillPrice.toLocaleString('en-IN')}`;
      }
    }
  }

  stepReplayCandle() {
    const totalAvailable = NIFTY_REPLAY_SCENARIO.visibleCandles.length + NIFTY_REPLAY_SCENARIO.hiddenFutureCandles.length;
    if (this.replayVisibleCount < totalAvailable) {
      this.replayVisibleCount++;
      this.notify();
    } else {
      this.isReplayPlaying = false;
      this.notify();
    }
  }

  resetReplay() {
    this.replayVisibleCount = NIFTY_REPLAY_SCENARIO.visibleCandles.length;
    this.isReplayPlaying = false;
    this.notify();
  }

  toggleReplayPlay() {
    this.isReplayPlaying = !this.isReplayPlaying;
    this.notify();
  }

  setReplaySpeed(speed: 1 | 2 | 5) {
    this.replaySpeed = speed;
    this.notify();
  }

  addJournalEntry(entry: Omit<JournalEntry, 'id' | 'createdAt'>) {
    const newEntry: JournalEntry = {
      ...entry,
      id: 'j_' + Date.now(),
      createdAt: 'Just now'
    };
    this.journal.unshift(newEntry);
    this.persistUserData();
    writeStorage(STORAGE_KEYS.JOURNAL, this.journal);
    if (this.user) {
      insertSupabaseJournalEntry(this.user.id, newEntry).catch(console.warn);
    }
    this.notify();
  }

  sendCoachMessage(userText: string, customLang?: string) {
    const userMsg: AICoachMessage = {
      id: 'msg_' + Date.now(),
      sender: 'user',
      text: userText,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };
    this.aiMessages.push(userMsg);

    setTimeout(() => {
      const reply = this.generateCoachAdvice(userText, undefined, customLang);
      const coachMsg: AICoachMessage = {
        id: 'msg_' + (Date.now() + 1),
        sender: 'coach',
        text: reply,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };
      this.aiMessages.push(coachMsg);
      writeStorage(STORAGE_KEYS.AI_CHAT, this.aiMessages);
      this.notify();
    }, 600);

    this.notify();
  }

  generateCoachAdvice(query: string, customName?: string, customLang?: string): string {
    const q = (query || '').toLowerCase();
    const name = customName || this.user?.name || 'Trader';
    const rawLang = customLang || this.user?.language || 'EN';
    const lang = String(rawLang).toUpperCase();

    if (lang === 'HI') {
      if (q.includes('buy now') || q.includes('should i buy') || q.includes('target for tomorrow') || q.includes('prediction') || q.includes('खरीदें') || q.includes('सिग्नल')) {
        return `${name}, आपके LPU TradeLearn एआई कोच के रूप में, मैं टिप्स या बाय/सेल सिग्नल प्रदान नहीं करता। पेशेवर ट्रेडिंग एक परखी हुई प्रक्रिया और रिस्क-टू-रिवॉर्ड पर आधारित होती है। यह पूछने के बजाय कि क्या खरीदें, विश्लेषण करें: 1) हायर टाइमफ्रेम मार्केट स्ट्रक्चर क्या है? 2) आपका इनवैलिडेशन स्तर (Stop Loss) कहाँ है? 3) क्या आपका जोखिम कुल पूंजी के 1% तक सीमित है?`;
      }

      if (q.includes('why did this trade fail') || q.includes('failed trade') || q.includes('stopped out') || q.includes('फेल') || q.includes('नुकसान')) {
        return `${name}, आपका ट्रेड ब्रेकआउट के बाद लिया गया था, लेकिन स्विंग स्ट्रक्चर ने निरंतरता की पुष्टि नहीं की थी। आपका स्टॉप भी स्विंग पिवट के बजाय हालिया अस्थिरता रेंज के अंदर रखा गया था। मुख्य सबक: स्ट्रक्चरल पुष्टि की प्रतीक्षा करें और एंट्री से पहले स्पष्ट इनवैलिडेशन स्तर तय करें।`;
      }

      if (q.includes('risk') || q.includes('position size') || q.includes('lot size') || q.includes('जोखिम') || q.includes('पोजीशन')) {
        return `${name}, ऑर्डर लगाने से पहले हमेशा स्थिति के आकार की गणना करें: Quantity = (खाता पूंजी × जोखिम %) ÷ स्टॉप दूरी। ₹1,00,000 के खाते पर 1% जोखिम का मतलब है कि यदि Stop Loss हिट होता है तो नुकसान ₹1,000 से अधिक नहीं होना चाहिए। स्टॉप लॉस को बड़ा करने के बजाय हमेशा पोजीशन साइज को चार्ट संरचना के अनुसार समायोजित करें।`;
      }

      if (q.includes('weakness') || q.includes('leak') || q.includes('कमजोरी')) {
        const topWeakness = this.traderWeaknesses[0]?.title || 'FOMO Chasing & Impulsive Breakouts';
        return `${name}, हमारे डायग्नोस्टिक इंजन के अनुसार आपकी सक्रिय ट्रेडिंग कमजोरी "${topWeakness}" है। इस पर काबू पाने के लिए: 1) Pillar 3 (Risk & Expectancy) के पाठों का अभ्यास करें, 2) Today's Drill में अपनी गलतियों का विश्लेषण करें, और 3) ट्रेड लेने से पहले अपनी चेकलिस्ट पूरी करें।`;
      }

      if (q.includes('rule drift') || q.includes('drift') || q.includes('नियम')) {
        return `${name}, रूल ड्रिफ्ट तब होता है जब कोई ट्रेडर परिणाम देखकर अपनी स्ट्रेटेजी बदल देता है। यदि आपने हाल ही में कोई नियम बदला है, तो Strategy Builder में इसका स्पष्ट कारण दर्ज करें ताकि भावनाओं के बजाय डेटा के आधार पर निर्णय लिए जा सकें।`;
      }

      if (q.includes('fomo') || q.includes('emotion') || q.includes('revenge') || q.includes('डर') || q.includes('गुस्सा')) {
        return `${name}, FOMO या रिवेंज ट्रेडिंग जैसी भावनाएं किसी एक ट्रेड को व्यक्तिगत मानने से पैदा होती हैं। याद रखें: किसी भी एकल ट्रेड का परिणाम यादृच्छिक हो सकता है, लेकिन आपकी रणनीति 100 ट्रेड्स के वितरण में बढ़त देती है। यदि उत्तेजना या गुस्सा महसूस हो, तो स्क्रीन से ब्रेक लें।`;
      }

      return `${name}, परिणाम के बजाय प्रक्रिया पर ध्यान केंद्रित करें। जर्नल में अपने हालिया ट्रेड्स की समीक्षा करें: क्या आपने अपने सेटअप नियमों का पालन किया था या जल्दबाजी में एंट्री ली थी? किसी विशिष्ट एंट्री, स्टॉप या जोखिम गणना की समीक्षा के लिए मुझसे पूछें।`;
    }

    if (lang === 'HINGLISH') {
      if (q.includes('buy now') || q.includes('should i buy') || q.includes('target for tomorrow') || q.includes('prediction') || q.includes('buy') || q.includes('signal')) {
        return `${name}, aapke LPU TradeLearn AI Coach ke roop me, mai market predictions, tips ya buy/sell signals nahi deta. Professional trading ek validated process aur asymmetric risk-to-reward pe chalti hai. Ye poochne ke bajaye ki kya buy karein, ye evaluate karo: 1) Higher timeframe structure kya hai? 2) Stop Loss level kahan hai? 3) Kya risk strictly 1% limit me hai?`;
      }

      if (q.includes('why did this trade fail') || q.includes('failed trade') || q.includes('stopped out') || q.includes('fail')) {
        return `${name}, aapki entry breakout ke baad thi, par nearby swing structure ne continuation confirm nahi kiya tha. Stop loss bhi swing pivot ke bajaye range ke andar tha. Primary lesson: structural confirmation ka wait karo aur entry se pehle clear invalidation define karo.`;
      }

      if (q.includes('risk') || q.includes('position size') || q.includes('lot size')) {
        return `${name}, order place karne se pehle hamesha position size formula use karo: Quantity = (Account Equity × Risk %) ÷ Stop Distance. ₹1,00,000 account pe 1% risk ka matlab maximum ₹1,000 loss per trade. Badi position lene ke liye stop loss mat badlo—chart structure ke according position size adjust karo.`;
      }

      if (q.includes('weakness') || q.includes('leak') || q.includes('kamzori')) {
        const topWeakness = this.traderWeaknesses[0]?.title || 'FOMO Chasing & Impulsive Breakouts';
        return `${name}, aapki current weakness detection engine ne "${topWeakness}" identify kiya hai. Isko fix karne ke liye Pillar 3 ke modules complete karo aur Today's Drill me deliberate practice karo.`;
      }

      if (q.includes('rule drift') || q.includes('drift')) {
        return `${name}, rule drift tab hota hai jab aap bina 30-50 trades test kiye outcomes dekhkar parameters alter karte ho. Strategy Specification modal me revision notes zaroor record karo.`;
      }

      if (q.includes('fomo') || q.includes('emotion') || q.includes('revenge')) {
        return `${name}, FOMO aur revenge trading tab hoti hai jab aap ek single trade ko personal le lete ho. Ek trade ka outcome random ho sakta hai, par aapka edge 100 trades ke sample se aata hai. Adrenaline ya frustration feel ho toh terminal se break lo.`;
      }

      return `${name}, process pe focus karo, outcome pe nahi. Journal me recent trades review karo: kya setup rules follow kiye the ya impulsive entry thi? Specific entry ya risk calculation discuss karne ke liye pooch sakte ho.`;
    }

    // Default English
    if (q.includes('buy now') || q.includes('should i buy') || q.includes('target for tomorrow') || q.includes('prediction')) {
      return `${name}, as your LPU TradeLearn AI Coach, I do not provide market predictions, tips, or buy/sell signals. Professional trading is about executing a validated process with asymmetric risk-to-reward. Rather than asking what to buy, evaluate: 1) What is the higher-timeframe market structure? 2) Where is your invalidation level (stop loss)? 3) Is your risk strictly capped at 1% of equity?`;
    }

    if (q.includes('why did this trade fail') || q.includes('failed trade') || q.includes('stopped out')) {
      return `${name}, your entry was taken after the breakout, but the nearby swing structure had not confirmed continuation. Your stop was also placed inside the recent volatility range rather than below the invalidating swing pivot. The primary lesson: wait for structural confirmation and define clear invalidation before entering.`;
    }

    if (q.includes('risk') || q.includes('position size') || q.includes('lot size')) {
      return `${name}, always calculate position size before placing orders using the formula: Quantity = (Account Equity × Risk %) ÷ Stop Distance. On a ₹1,00,000 account, risking 1% means you must not lose more than ₹1,000 if your stop is triggered. Never adjust your stop loss to fit a larger position size—always adjust position size to respect the chart's structural invalidation.`;
    }

    if (q.includes('weakness') || q.includes('leak') || q.includes('flaw')) {
      const topWeakness = this.traderWeaknesses[0]?.title || 'FOMO Chasing / Invalidation Neglect';
      return `${name}, based on your trading logs and quiz evaluations, your primary detected weakness is "${topWeakness}". I recommend targeting this directly: 1) Review Pillar 3 Module 4 (Trading Psychology & Behavioral Signals), 2) Complete Today's Drill on that exact setup, and 3) Require a signed checklist before executing your next paper trade.`;
    }

    if (q.includes('rule drift') || q.includes('drift') || q.includes('strategy')) {
      return `${name}, rule drift occurs when you tweak entry rules or stop distances immediately after a win or loss without statistical verification. In LPU TradeLearn, our Strategy Specifications track this drift. When modifying rules, always record your reason in the hypothesis revision log before trading the modified setup.`;
    }

    if (q.includes('curriculum') || q.includes('pillar') || q.includes('progression')) {
      return `${name}, our 3-Pillar curriculum is built on institutional pedagogy (Elder, Murphy, and Tharp). Achieving 80% (Proficient) on any lesson unlocks the subsequent lesson. Mastered status (100% MCQ + Chart verification) grants skill-tree honors and never blocks progression.`;
    }

    if (q.includes('fomo') || q.includes('emotion') || q.includes('revenge')) {
      return `${name}, emotional impulses like FOMO or revenge trading stem from treating a single trade as personal. Remember: any single trade outcome is random, but your 100-trade distribution delivers your edge. If you feel adrenaline or anger, activate your daily circuit breaker and step away from the terminal.`;
    }

    return `${name}, focus on process over outcome. Review your recent trades in the Journal: were you following your setup rules, or taking impulsive entries? Let me know if you would like me to review a specific entry, stop placement, or risk calculation.`;
  }

  // Acceptance Test Helpers (PRD Section 16 & 19)
  resetForTestA_NewUser() {
    localStorage.clear();
    this.user = null;
    this.profile = null;
    this.diagnosticResult = null;
    this.paperAccount = { ...DEFAULT_PAPER_ACCOUNT };
    this.positions = [];
    this.orders = [];
    this.trades = [];
    this.journal = [...INITIAL_JOURNAL_ENTRIES];
    this.roadmap = [...INITIAL_ROADMAP];
    this.aiMessages = [...INITIAL_AI_MESSAGES];
    this.marketMode = 'LIVE_PAPER';
    this.chartLayout = 'SINGLE';
    this.notify();
  }

  setForTestB_ReturningUser() {
    this.user = {
      id: 'usr_returning',
      name: 'Arjun Verma',
      email: 'arjun@trademaster.io',
      createdAt: '2026-08-15'
    };
    this.profile = {
      userId: 'usr_returning',
      experienceLevel: 'INTERMEDIATE',
      verifiedSkillLevel: 'INTERMEDIATE',
      onboardingCompleted: true,
      diagnosticCompleted: true,
      paperAccountCreated: true,
      learningPathId: 'path_intermediate',
      progressiveUiMode: 'INTERMEDIATE',
      updatedAt: new Date().toISOString(),

      onboardingStatus: 'completed',
      selectedLevel: 'INTERMEDIATE',
      levelSource: 'user_selected',
      quickGuideCompleted: true,
      quickGuideCompletedAt: '2026-08-15T10:00:00Z',
      diagnosticCompletedAt: null,
      currentLearningPathId: 'path_intermediate'
    };
    writeStorage(STORAGE_KEYS.USER, this.user);
    writeStorage(STORAGE_KEYS.PROFILE, this.profile);
    this.notify();
  }

  setForTestC_UnknownLevel() {
    this.signUp('Sneha Roy', 'sneha@example.com');
    this.completeQuickGuide();
    this.startDiagnosticFlow();
    this.notify();
  }

  stopSimulationLoop() {
    if (this.simulationInterval) {
      clearInterval(this.simulationInterval);
      this.simulationInterval = null;
    }
  }

  startSimulationLoop() {
    if (typeof window === 'undefined') return;
    this.stopSimulationLoop();

    // Run simulation tick loop only if authenticated
    if (this.authState !== 'AUTHENTICATED' && !this.user) {
      return;
    }

    const delayMs = Math.max(250, Math.floor(1000 / Math.max(1, this.simulationSpeed)));
    this.simulationInterval = setInterval(() => {
      if (this.isSimulationRunning && (this.authState === 'AUTHENTICATED' || this.user)) {
        this.tickPrices();
      }
    }, delayMs);
  }
}

export const tradeStore = new TradeStore();
export const store = tradeStore;

if (typeof window !== 'undefined') {
  // Only trigger initial hydration if there is a potential Supabase session token or OAuth redirect
  if (hasPotentialSupabaseAuth()) {
    tradeStore.hydrateAuthAndData();
  }

  try {
    supabase.auth.onAuthStateChange((event, session) => {
      if (event === 'SIGNED_IN' && session?.user) {
        // V47: Prevent duplicate initialization.
        // Skip only if: same user ID, already AUTHENTICATED, and user object is present.
        // This handles token refreshes (Supabase fires SIGNED_IN every ~30min) safely.
        const alreadyInitialized =
          tradeStore.initializedUserId === session.user.id &&
          tradeStore.authState === 'AUTHENTICATED' &&
          tradeStore.user?.id === session.user.id;

        if (!alreadyInitialized) {
          tradeStore.hydrateAuthAndData();
        }
      } else if (event === 'SIGNED_OUT') {
        if (tradeStore.user || tradeStore.authState !== 'UNAUTHENTICATED') {
          tradeStore.logout();
        }
      } else if (event === 'TOKEN_REFRESHED' && session?.user) {
        // Token refresh: only re-init if not already authenticated for this user
        const stillSameUser =
          tradeStore.initializedUserId === session.user.id &&
          tradeStore.authState === 'AUTHENTICATED';
        if (!stillSameUser) {
          tradeStore.hydrateAuthAndData();
        }
      }
    });
  } catch (err) {
    console.warn('[TradeStore] onAuthStateChange setup notice:', err);
  }
}

export function useTradeStore() {
  const [, setTick] = useState(0);

  useEffect(() => {
    const unsubscribe = tradeStore.subscribe(() => {
      setTick(t => t + 1);
    });
    return unsubscribe;
  }, []);

  return tradeStore;
}

export function generateCoachAdvice(query: string, userName?: string, userLanguage?: string): string {
  return tradeStore.generateCoachAdvice(query, userName, userLanguage);
}

if (typeof window !== 'undefined') {
  (window as any).__tradeStore = tradeStore;
}

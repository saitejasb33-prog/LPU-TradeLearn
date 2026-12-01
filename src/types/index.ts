export * from './curriculum';

export type ExperienceLevel = 'BEGINNER' | 'INTERMEDIATE' | 'ADVANCED' | 'NOT_SURE';
export type SkillLevel = 'BEGINNER' | 'INTERMEDIATE' | 'ADVANCED';
export type ProgressiveUiMode = 'BEGINNER' | 'INTERMEDIATE' | 'ADVANCED';
export type MarketMode = 'LIVE_PAPER' | 'HISTORICAL_REPLAY';
export type DeviceViewportMode = 'RESPONSIVE' | 'DESKTOP' | 'TABLET' | 'MOBILE';

export type Timeframe = 
  | '1m' 
  | '2m' 
  | '3m' 
  | '5m' 
  | '10m' 
  | '15m' 
  | '30m' 
  | '45m' 
  | '1H' 
  | '2H' 
  | '4H' 
  | '6H' 
  | '12H' 
  | '1D' 
  | '1W' 
  | '1M';

export type SimulationSpeed = 1 | 2 | 5 | 10 | 25 | 50;

export type ChartType = 
  | 'CANDLESTICK' 
  | 'HOLLOW_CANDLES' 
  | 'HEIKIN_ASHI' 
  | 'BARS' 
  | 'LINE' 
  | 'AREA' 
  | 'BASELINE';

export type ChartLayoutMode = 'SINGLE' | 'DUAL' | 'QUAD' | 'OCTA';

export type DrawingToolType = 
  | 'NONE' 
  | 'TRENDLINE' 
  | 'HORIZONTAL' 
  | 'VERTICAL' 
  | 'RECTANGLE' 
  | 'MEASURE'
  | 'FIBONACCI' 
  | 'CHANNEL' 
  | 'RAY';

export type OnboardingStatus = 'not_started' | 'quick_guide' | 'level_selection' | 'diagnostic' | 'completed';
export type LevelSource = 'user_selected' | 'diagnostic_recommended';
export type V4LevelOption = 'BEGINNER' | 'INTERMEDIATE' | 'ADVANCED' | 'I_DONT_KNOW';

// V6.0 Realistic Market-Motion Engine & Regimes (PRD Section 3 & 4)
export type MarketRegime = 
  | 'STRONG_UPTREND' 
  | 'STRONG_DOWNTREND' 
  | 'RANGE_BOUND' 
  | 'BREAKOUT_EXPANSION' 
  | 'BREAKOUT_RETEST' 
  | 'TREND_REVERSAL' 
  | 'FAKEOUT_FAILED_SETUP' 
  | 'HIGH_VOLATILITY';

export type PracticeDifficulty = 'EASY' | 'NORMAL' | 'HARD' | 'EXPERT';

export interface SwingPivot {
  index: number;
  type: 'HH' | 'HL' | 'LH' | 'LL';
  price: number;
  time: string;
}

export interface PriceZone {
  label: string;
  type: 'SUPPORT' | 'RESISTANCE';
  topPrice: number;
  bottomPrice: number;
}

// V6.0 Smart Visual Teaching Aids (PRD Section 7)
export interface VisualTeachingAidConfig {
  showSwingLabels: boolean;
  showZones: boolean;
  showRiskBox: boolean;
  showTrendOverlay: boolean;
}

// V6.0 Practice Scenario (PRD Section 9)
export interface PracticeScenario {
  id: string;
  title: string;
  description: string;
  regime: MarketRegime;
  difficulty: PracticeDifficulty;
  symbol: string;
  timeframe: string;
  visibleCandles: Candle[];
  hiddenFutureCandles: Candle[];
  swingPivots: SwingPivot[];
  zones: PriceZone[];
  idealAction: 'BUY' | 'SELL' | 'WAIT';
  logicalStopPrice: number;
  logicalTargetPrice: number;
  idealRR: number;
  teachingNote: string;
}

// V6.0 Process-Based Scoring (PRD Section 10)
export interface ProcessScore {
  overallScore: number; // 0-100
  structureScore: number; // 0-25
  invalidationScore: number; // 0-25
  riskRewardScore: number; // 0-25
  disciplineScore: number; // 0-25
  feedbackTitle: string;
  feedbackText: string;
  isTradeWon: boolean;
}

export interface AuthIdentity {
  id: string;
  userId: string;
  provider: 'google' | 'email';
  providerUserId: string;
  createdAt: string;
}

export type AppTheme = 'LIGHT' | 'DARK' | 'NIGHT';
export type AppLanguage = 'EN' | 'HI' | 'HINGLISH';
export type UserLanguage = AppLanguage | 'en' | 'hi' | 'hinglish';

export interface User {
  id: string;
  name: string;
  displayName?: string;
  email: string;
  avatar?: string;
  authProvider?: 'email' | 'google';
  providerUserId?: string;
  emailVerified?: boolean;
  experienceLevel?: ExperienceLevel | null;
  onboardingCompleted?: boolean;
  theme?: AppTheme;
  language?: UserLanguage;
  createdAt: string;
  updatedAt?: string;
  lastLoginAt?: string;
}

export interface Profile {
  userId: string;
  experienceLevel: ExperienceLevel | null;
  verifiedSkillLevel: SkillLevel | null;
  onboardingCompleted: boolean;
  diagnosticCompleted: boolean;
  paperAccountCreated: boolean;
  learningPathId: string | null;
  progressiveUiMode: ProgressiveUiMode;
  updatedAt: string;

  onboardingStatus: OnboardingStatus;
  selectedLevel: V4LevelOption | null;
  levelSource: LevelSource | null;
  quickGuideCompleted: boolean;
  quickGuideCompletedAt: string | null;
  diagnosticCompletedAt: string | null;
  experienceLevelSelectedAt?: string | null;
  currentLearningPathId: string | null;
}

export interface DiagnosticQuestion {
  id: number;
  category: 'Fundamentals' | 'Chart Reading' | 'Risk Management' | 'Practical Chart';
  categoryLabel: string;
  question: string;
  chartData?: Candle[];
  chartContext?: string;
  options: string[];
  correctIndex: number;
  explanation: string;
  isPracticalChart?: boolean;
  recommendedAction?: 'BUY' | 'SELL' | 'WAIT';
  idealEntry?: number;
  idealStop?: number;
  idealTarget?: number;
}

export interface DiagnosticAnswer {
  questionId: number;
  selectedIndex: number;
  action?: 'BUY' | 'SELL' | 'WAIT';
  entry?: number;
  stop?: number;
  target?: number;
  isCorrect: boolean;
}

export interface DiagnosticResult {
  declaredLevel: ExperienceLevel;
  verifiedSkill: SkillLevel;
  overallScore: number;
  breakdown: {
    marketBasics: number;
    chartReading: number;
    marketStructure: number;
    riskManagement: number;
    tradePlanning: number;
  };
  strongestArea: string;
  needsImprovement: string;
  aiExplanation: string;
  completedAt: string;
}

export interface RoadmapLevel {
  id: number;
  levelNumber: number;
  title: string;
  description: string;
  progress: number;
  isUnlocked: boolean;
  unlockRequirement?: string;
  modulesCount: number;
  completedModulesCount: number;
  modules: RoadmapModule[];
}

export type LessonStatus = 'NOT_STARTED' | 'IN_PROGRESS' | 'COMPLETED' | 'LOCKED';

export interface UserLessonProgress {
  id: string;
  userId: string;
  lessonId: string;
  status: LessonStatus;
  progressPercent: number;
  completedAt: string | null;
  updatedAt: string;
}

export interface CompleteLessonResponse {
  lessonId: string;
  status: 'COMPLETED';
  progressPercent: number;
  nextLessonId: string | null;
  nextLessonStatus: 'UNLOCKED' | 'COMPLETED';
  moduleProgress: number;
  overallProgress: number;
  completedLessonsCount: number;
  totalLessonsCount: number;
  updatedRoadmap: RoadmapLevel[];
}

export interface RoadmapModule {
  id: string;
  title: string;
  duration: string;
  lessonsCount: number;
  completedLessonsCount: number;
  status: 'COMPLETED' | 'IN_PROGRESS' | 'LOCKED';
  summary: string;
  content?: string;
  interactiveType?: 'reading' | 'quiz' | 'chart_practice';
}

export interface Candle {
  time: string | number;
  open: number;
  high: number;
  low: number;
  close: number;
  volume: number;
}

export interface Instrument {
  symbol: string;
  name: string;
  category: 'Index' | 'Banking' | 'Energy' | 'Technology' | 'Auto';
  lastPrice: number;
  change: number;
  changePercent: number;
  open: number;
  high: number;
  low: number;
  prevClose: number;
  volume: string;
  lotSize: number;
  isWatchlisted: boolean;
}

export type WatchlistStock = Instrument;

export interface ChartDrawing {
  id: string;
  type: 'HORIZONTAL' | 'VERTICAL' | 'TRENDLINE' | 'RECTANGLE' | 'MEASURE' | 'FIBONACCI' | 'CHANNEL' | 'RAY';
  price1: number;
  price2?: number;
  index1: number;
  index2?: number;
  color: string;
  label?: string;
}

export interface IndicatorSettings {
  ema20Period: number;
  ema50Period: number;
  ema200Period: number;
  rsiPeriod: number;
  bbPeriod: number;
  bbStdDev: number;
  macdFast: number;
  macdSlow: number;
  macdSignal: number;
}

export interface IndicatorConfig {
  ema20: boolean;
  ema50: boolean;
  ema200: boolean;
  vwap: boolean;
  bollinger: boolean;
  volume: boolean;
  rsi: boolean;
  macd: boolean;
  sma20?: boolean;
  sma50?: boolean;
  volumeSma?: boolean;
  obv?: boolean;
  patterns?: boolean;
  supportResistance?: boolean;
}

export interface MarketDepthEntry {
  orders: number;
  quantity: number;
  price: number;
}

export interface MarketDepthData {
  symbol: string;
  lastPrice: number;
  bids: MarketDepthEntry[];
  asks: MarketDepthEntry[];
  totalBuyQty: number;
  totalSellQty: number;
  spread: number;
}

export interface OptionStrike {
  strikePrice: number;
  isATM: boolean;
  call: {
    ltp: number;
    change: number;
    volume: number;
    oi: number;
    iv: number;
  };
  put: {
    ltp: number;
    change: number;
    volume: number;
    oi: number;
    iv: number;
  };
}

export interface OptionChainData {
  underlyingSymbol: string;
  underlyingPrice: number;
  expiryDate: string;
  strikes: OptionStrike[];
}

export interface Order {
  id: string;
  symbol: string;
  side: 'BUY' | 'SELL';
  type: 'MARKET' | 'LIMIT' | 'STOP';
  quantity: number;
  price: number;
  stopLoss?: number;
  targetPrice?: number;
  status: 'FILLED' | 'PENDING' | 'CANCELLED' | 'REJECTED';
  estimatedFees: number;
  estimatedSlippage: number;
  riskViolation?: string;
  timestamp: string;
}

export interface Position {
  id: string;
  symbol: string;
  side: 'BUY' | 'SELL';
  quantity: number;
  averagePrice: number;
  currentPrice: number;
  stopLoss?: number;
  targetPrice?: number;
  unrealizedPnL: number;
  roi: number;
  positionValue: number;
  riskAmount: number;
  timestamp: string;
}

export interface ClosedTrade {
  id: string;
  symbol: string;
  side: 'BUY' | 'SELL';
  quantity: number;
  entryPrice: number;
  exitPrice: number;
  grossPnL?: number;
  pnl: number; // Net P&L after fees and slippage
  roi: number;
  fees: number;
  slippage?: number;
  exitReason?: 'MANUAL' | 'STOP_LOSS' | 'TAKE_PROFIT';
  status?: 'CLOSED';
  entryTime: string;
  exitTime: string;
}

export interface AccountLedgerEntry {
  id: string;
  type: 'STARTING_BALANCE' | 'TRADE_PROFIT' | 'TRADE_LOSS' | 'FEES' | 'ACCOUNT_RESET' | 'ORDER_RESERVE' | 'ORDER_CANCELLED';
  amount: number;
  balance: number;
  tradeId?: string;
  description: string;
  timestamp: string;
}

export interface PaperAccount {
  startingBalance: number;
  availableCash: number; // Virtual money available for trading (PRD V16.0 Section 1-3)
  reservedCash?: number; // Cash reserved for pending limit orders
  cashBalance: number;   // Backward compatibility
  portfolioValue: number; // Available Cash + Market Value of Open Positions (PRD V16.0 Section 3)
  equity: number;        // Backward compatibility
  availableFunds: number; // Backward compatibility
  investedValue: number;  // Cost basis of open positions (PRD V16.0 Section 2)
  realizedPnL: number;    // Cumulative net P&L from closed trades (PRD V16.0 Section 10)
  unrealizedPnL: number;  // Mark-to-market P&L from open positions (PRD V16.0 Section 7)
  totalPnL: number;       // realizedPnL + unrealizedPnL (PRD V16.0 Section 11)
  totalTrades: number;
  winningTrades: number;
  losingTrades: number;
  winRate: number;
}

export interface JournalEntry {
  id: string;
  tradeId?: string;
  symbol: string;
  side: 'BUY' | 'SELL';
  entryPrice: number;
  exitPrice: number;
  pnl: number;
  setup: string;
  entryReason: string;
  stopReason: string;
  targetReason: string;
  risk: number;
  result: 'WIN' | 'LOSS' | 'BREAKEVEN';
  emotion: 'Calm' | 'Disciplined' | 'FOMO' | 'Greedy' | 'Fearful' | 'Revenge';
  mistake: string;
  learned: string;
  createdAt: string;
}

export interface AICoachMessage {
  id: string;
  sender: 'user' | 'coach';
  text: string;
  timestamp: string;
  contextTag?: string;
}

// ==========================================
// TRADEMASTER V27: ₹40 PREMIUM SUBSCRIPTION TYPES
// ==========================================

export type SubscriptionStatus = 
  | 'FREE' 
  | 'PENDING'
  | 'TRIALING' 
  | 'ACTIVE' 
  | 'PAST_DUE' 
  | 'CANCELLED' 
  | 'EXPIRED';

export type PlanCode = 'FREE' | 'PRO';

export interface PlanDocument {
  _id?: string;
  id: string;
  name: string;
  code: PlanCode;
  amount: number; // ₹40 for PRO, ₹0 for FREE
  currency: string; // 'INR'
  billingCycle: 'MONTHLY';
  isActive: boolean;
  features: string[];
  createdAt: string;
  updatedAt: string;
}

export interface SubscriptionDocument {
  _id?: string;
  id: string;
  userId: string;
  planId: string;
  plan?: string;
  planName?: string;
  planCode: PlanCode;
  amount: number;
  currency: string;
  billingCycle: 'MONTHLY';
  status: SubscriptionStatus;
  source?: 'DEVELOPMENT' | 'RAZORPAY' | 'MANUAL';
  provider: 'razorpay' | 'manual' | 'development';
  providerCustomerId?: string;
  providerSubscriptionId?: string;
  providerPaymentId?: string;
  currentPeriodStart: string;
  currentPeriodEnd: string;
  cancelAtPeriodEnd: boolean;
  cancelledAt?: string | null;
  createdAt: string;
  updatedAt: string;
}

export interface SubscriptionEventDocument {
  _id?: string;
  id: string;
  userId: string;
  subscriptionId?: string;
  providerEventId: string;
  eventType: 
    | 'PAYMENT_CREATED' 
    | 'PAYMENT_SUCCESS' 
    | 'PAYMENT_FAILED' 
    | 'SUBSCRIPTION_ACTIVATED' 
    | 'SUBSCRIPTION_RENEWED' 
    | 'SUBSCRIPTION_CANCELLED' 
    | 'SUBSCRIPTION_EXPIRED' 
    | 'SUBSCRIPTION_PAST_DUE';
  payloadReference?: any;
  createdAt: string;
}

// PRD V29 Section 9: Deduplicated Webhook Payment Events
export interface PaymentEventDocument {
  _id?: string;
  id: string;
  providerEventId: string;
  eventType: string;
  processed: boolean;
  createdAt: string;
  processedAt?: string;
}

// PRD V29 Section 17: Authoritative Audit Payment Records
export interface PaymentRecordDocument {
  _id?: string;
  id: string;
  userId: string;
  subscriptionId?: string;
  provider: 'RAZORPAY' | 'MANUAL';
  providerPaymentId: string;
  providerOrderId: string;
  providerSubscriptionId?: string;
  amount: number;
  currency: string;
  status: 'SUCCESS' | 'FAILED';
  paidAt: string;
  createdAt: string;
  updatedAt: string;
}

export interface RazorpayCheckoutOptions {
  key: string;
  amount: number;
  currency: string;
  name: string;
  description: string;
  order_id?: string;
  subscription_id?: string;
  prefill?: {
    name?: string;
    email?: string;
    contact?: string;
  };
  theme?: {
    color?: string;
  };
  handler?: (response: {
    razorpay_payment_id?: string;
    razorpay_order_id?: string;
    razorpay_signature?: string;
    razorpay_subscription_id?: string;
  }) => void;
  modal?: {
    ondismiss?: () => void;
  };
}

// ============================================================
// TRADEMASTER V31 — DIFFERENTIATION & TRADING SKILL ENGINE TYPES
// ============================================================

export type SkillRatingLevel = 0 | 1 | 2 | 3 | 4 | 5;

export type SkillCategory = 
  | 'Technical Analysis' 
  | 'Risk Management' 
  | 'Execution' 
  | 'Discipline' 
  | 'Strategy Adherence';

export interface TraderSkillItem {
  id: string;
  name: string;
  category: SkillCategory;
  level: SkillRatingLevel;
  levelLabel: 'Not Started' | 'Introduced' | 'Learning' | 'Practicing' | 'Competent' | 'Mastered';
  score: number; // 0 - 100
  evidenceCount: number;
  lastUpdated: string;
}

export interface SkillCategoryScores {
  technicalAnalysis: number;
  riskManagement: number;
  execution: number;
  discipline: number;
  strategyAdherence: number;
}

export interface TraderSkillProfile {
  userId: string;
  overallSkillScore: number; // 0 - 100
  categoryScores: SkillCategoryScores;
  skills: TraderSkillItem[];
  strongestSkill: string;
  weakestSkill: string;
  recentImprovementDelta: number;
  currentFocus: string;
  recentBehaviorNotes: string[];
  updatedAt: string;
}

export type ScenarioCategory = 
  | 'TRENDING' 
  | 'RANGING' 
  | 'BREAKOUT' 
  | 'REVERSAL' 
  | 'VOLATILITY' 
  | 'MISTAKE_LAB' 
  | 'BOSS_CHALLENGE';

export type ScenarioDifficulty = 'BEGINNER' | 'INTERMEDIATE' | 'ADVANCED' | 'EXPERT';

export interface TrainingScenario {
  id: string;
  title: string;
  level: 'BEGINNER' | 'INTERMEDIATE' | 'ADVANCED';
  skill: string;
  difficultyLevel?: number;
  category: ScenarioCategory;
  subCategory: string;
  difficulty: ScenarioDifficulty;
  description: string;
  symbol: string;
  timeframe: string;
  visibleCandles: Candle[];
  hiddenFutureCandles: Candle[];
  questionPrompt: string;
  options: { id: string; label: string; explanation?: string }[];
  correctOptionId: string;
  invalidationPrice?: number;
  idealAction?: 'BUY' | 'SELL' | 'WAIT';
  idealEntryPrice?: number;
  idealStopPrice?: number;
  idealTargetPrice?: number;
  teachingNote: string;
  isPro?: boolean;
  isBossChallenge?: boolean;
}

export interface ScenarioAttempt {
  id: string;
  userId: string;
  scenarioId: string;
  selectedOptionId: string;
  isCorrect: boolean;
  userAction?: 'BUY' | 'SELL' | 'WAIT';
  userEntryPrice?: number;
  userStopPrice?: number;
  userTargetPrice?: number;
  outcomeSummary: string;
  processScore: number;
  awardedSkillPoints: number;
  createdAt: string;
}

export interface DailyDrill {
  id: string;
  date: string;
  level?: 'BEGINNER' | 'INTERMEDIATE' | 'ADVANCED';
  title: string;
  description?: string;
  skill?: string;
  difficulty?: number;
  isBossChallenge?: boolean;
  category: ScenarioCategory;
  scenario: TrainingScenario;
  completed: boolean;
  userScore?: number;
}

export interface PreTradePlan {
  setupType: 'Breakout' | 'Retest' | 'Trend continuation' | 'Reversal' | 'Range' | 'Other';
  confirmationTrigger: string;
  invalidationLevel: number;
  plannedRiskPercent: number;
  plannedRiskRupees: number;
  strategyId?: string;
  strategyName?: string;
  checklist: {
    trendIdentified: boolean;
    structureIdentified: boolean;
    setupIdentified: boolean;
    confirmationIdentified: boolean;
    stopDefined: boolean;
    targetDefined: boolean;
    riskCalculated: boolean;
    riskRewardChecked: boolean;
    strategySelected: boolean;
  };
  isComplete: boolean;
}

export interface PostTradeReview {
  tradeId: string;
  userId: string;
  whyEntered: string;
  matchedStrategy: 'YES' | 'PARTIAL' | 'NO';
  followedPlannedRisk: 'YES' | 'NO';
  movedStopLoss: 'NO' | 'TIGHTENED' | 'WIDENED';
  exitedByPlan: 'YES' | 'EARLY' | 'LATE' | 'PANIC';
  whatToChange: string;
  submittedAt: string;
}

export interface TradeQualityScore {
  tradeId: string;
  tradeResultRupees: number;
  overallQualityScore: number; // 0 - 100
  processScore: number; // 0 - 100
  setupQuality: 'EXCELLENT' | 'GOOD' | 'FAIR' | 'POOR';
  entryQuality: 'EXCELLENT' | 'GOOD' | 'FAIR' | 'POOR';
  riskDiscipline: 'EXCELLENT' | 'GOOD' | 'FAIR' | 'POOR';
  strategyAdherence: 'EXCELLENT' | 'GOOD' | 'FAIR' | 'POOR';
  processBadge: string; // e.g. "Loss, but good process" or "Profit, but poor process"
  processStatus: 'GOOD' | 'MIXED' | 'POOR';
  aiCritique: {
    resultVsProcess: string;
    whatYouDidWell: string[];
    whatNeedsImprovement: string[];
    skillAffected: string;
    recommendedPractice: string;
  };
}

export interface PersonalWeakness {
  id: string;
  code: 'EARLY_ENTRY' | 'STOP_MOVING' | 'EXCESSIVE_RISK' | 'PREMATURE_EXIT' | 'CHASING_BREAKOUTS' | 'NO_SETUP' | 'STRATEGY_VIOLATION';
  title: string;
  occurrenceCount: number;
  sampleSize: number;
  impact: string;
  recommendedTraining: string;
}

export interface TrainingPlanDrill {
  id: string;
  title: string;
  type: string;
  completed: boolean;
  drillId?: string;
}

export interface TrainingPlan {
  id: string;
  userId: string;
  weekFocus: string;
  whyFocus: string;
  drills: TrainingPlanDrill[];
  completionRatio: string;
  updatedAt: string;
}

export interface ProcessAchievement {
  id: string;
  code: string;
  title: string;
  description: string;
  icon: string;
  progress: number;
  target: number;
  unlocked: boolean;
  unlockedAt?: string;
}

export interface WeeklyTraderReview {
  id: string;
  userId: string;
  weekDateRange: string;
  tradesCount: number;
  processScore: number;
  bestSkill: string;
  weakestSkill: string;
  mostCommonMistake: string;
  strategyAdherencePercent: number;
  recommendedFocus: string;
  comparisonWithLastWeek: string;
}

declare global {
  interface Window {
    Razorpay?: new (options: RazorpayCheckoutOptions) => {
      open: () => void;
      on: (event: string, handler: Function) => void;
    };
  }
}

// ==========================================
// BUG REPORTING SYSTEM TYPES (TRADEMASTER)
// ==========================================
export const BUG_CATEGORIES = [
  'LOGIN / AUTHENTICATION',
  'GOOGLE LOGIN',
  'DASHBOARD',
  'LEARNING',
  'CHARTS',
  'CHART TRAINING',
  'LIVE PRACTICE',
  'PAPER TRADING',
  'ORDERS',
  'POSITIONS',
  'P&L / BALANCE',
  'PORTFOLIO',
  'JOURNAL',
  'STRATEGIES',
  'BACKTESTING',
  'ANALYTICS',
  'AI COACH',
  'PROFILE',
  'LANGUAGE',
  'THEME',
  'RESPONSIVE / MOBILE',
  'UI / DESIGN',
  'PERFORMANCE',
  'OTHER'
] as const;

export type BugCategory = (typeof BUG_CATEGORIES)[number];

export type BugSeverity = 'LOW' | 'MEDIUM' | 'HIGH' | 'CRITICAL';

export type BugStatus = 
  | 'OPEN' 
  | 'IN_REVIEW' 
  | 'IN_PROGRESS' 
  | 'RESOLVED' 
  | 'CLOSED' 
  | 'DUPLICATE' 
  | 'WONT_FIX';

export interface BugReport {
  _id: string;
  referenceId: string;
  userId: string;
  userEmail?: string;
  userName?: string;
  title: string;
  description: string;
  category: BugCategory;
  severity: BugSeverity;
  stepsToReproduce?: string;
  expectedResult?: string;
  actualResult?: string;
  screenshotUrl?: string;
  currentPage: string;
  device: string;
  browser: string;
  operatingSystem: string;
  screenWidth: number;
  screenHeight: number;
  language: string;
  theme: string;
  experienceLevel: string;
  appVersion: string;
  errorId?: string;
  errorStack?: string;
  status: BugStatus;
  adminNotes?: string;
  emailSent?: boolean;
  emailSentAt?: string;
  emailError?: string;
  createdAt: string;
  updatedAt: string;
  resolvedAt?: string;
}

export interface BugReportResponse {
  success: boolean;
  emailSent: boolean;
  message: string;
  bugReport: BugReport;
}

export interface CreateBugReportInput {
  title: string;
  description: string;
  category: BugCategory;
  severity: BugSeverity;
  stepsToReproduce?: string;
  expectedResult?: string;
  actualResult?: string;
  screenshotUrl?: string;
  currentPage?: string;
  device?: string;
  browser?: string;
  operatingSystem?: string;
  screenWidth?: number;
  screenHeight?: number;
  language?: string;
  theme?: string;
  experienceLevel?: string;
  appVersion?: string;
  errorId?: string;
  errorStack?: string;
}

export interface BugReportStats {
  total: number;
  open: number;
  inReview: number;
  inProgress: number;
  resolved: number;
  closed: number;
  duplicate: number;
  wontFix: number;
  critical: number;
  high: number;
}

export interface BugReportFilterOptions {
  status?: BugStatus | 'ALL';
  category?: BugCategory | 'ALL';
  severity?: BugSeverity | 'ALL';
  search?: string;
  page?: number;
  limit?: number;
}

export * from './curriculum';


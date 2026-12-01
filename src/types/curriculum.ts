// src/types/curriculum.ts
// Authoritative curriculum schema for LPU TradeLearn 3-Pillar Educational Architecture
// Conceptual backbone: Elder (Foundations/Psychology), Murphy (Technical Systems), Tharp (Risk/Expectancy)

export type PillarId = 'pillar-1' | 'pillar-2' | 'pillar-3';

export type MasteryStatus = 'START' | 'DEVELOPING' | 'PRACTICING' | 'PROFICIENT' | 'MASTERED';

export type LessonDifficulty = 'BEGINNER' | 'INTERMEDIATE' | 'ADVANCED';

export interface ValidatedOption {
  id: string; // e.g., 'A', 'B', 'C', 'D'
  text: string;
}

export interface ValidatedMCQ {
  id: string;
  question: string;
  options: [ValidatedOption, ValidatedOption, ValidatedOption, ValidatedOption]; // strictly 4 options
  correctOptionId: string;
  explanation: string;
  difficulty: LessonDifficulty;
  conceptTested: string;
}

export interface CommonMisconception {
  myth: string;
  reality: string;
  whyItMatters: string;
}

export interface ScenarioRubricItem {
  score: 0 | 1 | 2 | 3 | 4;
  label: string;
  description: string;
  criteria: string;
}

export interface LessonChartTrainingConfig {
  scenarioId: string;
  title: string;
  prompt: string;
  idealAction: 'BUY' | 'SELL' | 'WAIT' | 'NO_TRADE';
  reasoningCriteria: string[];
}

export interface LessonPaperTradingConfig {
  task: string;
  targetMetric: string;
  maxRiskPerTradePercent: number;
}

export interface TodaysDrillConfig {
  drillTitle: string;
  prompt: string;
  drillType: 'SCENARIO' | 'CALCULATION' | 'CHART_INSPECTION';
  targetSkillId: string;
}

export type TradingDecision = 'BUY' | 'SELL' | 'WAIT' | 'EXIT' | 'NO_TRADE';

export interface InteractiveCandle {
  time?: string;
  open: number;
  high: number;
  low: number;
  close: number;
  volume: number;
  label?: string;
  annotation?: string;
  isKeySwing?: 'HH' | 'HL' | 'LH' | 'LL' | 'SWING_HIGH' | 'SWING_LOW' | 'BREAKOUT';
}

export interface IdentificationExercise {
  id?: string;
  title?: string;
  prompt: string;
  type?: 'TREND_CLASSIFICATION' | 'SWING_POINTS' | 'BREAKOUT_CONFIRMATION' | 'INVALIDATION_LEVEL' | 'ZONE_DETECTION';
  candles?: InteractiveCandle[];
  options: {
    id: string;
    label: string;
    sublabel?: string;
    isCorrect?: boolean;
    explanation?: string;
  }[];
  correctOptionId?: string;
  explanation?: string;
  hint?: string;
  pedagogicalTakeaway?: string;
  overlayLines?: Array<{ price: number; label: string; color: string }>;
  highlightedCandleIndices?: number[];
}

export interface DecisionScenario {
  id?: string;
  title?: string;
  headline?: string;
  context?: string;
  marketContext?: string;
  marketState?: string;
  timeframe?: string;
  candles?: InteractiveCandle[];
  availableActions: TradingDecision[];
  idealAction?: TradingDecision;
  correctAction?: TradingDecision;
  keyLevel?: number;
  invalidationStop?: number;
  riskRewardRatio?: string;
  explanation?: string;
  weaknessTrigger?: 'CHASING_BREAKOUTS' | 'NO_SETUP' | 'EARLY_ENTRY' | 'STOP_MOVING' | 'EXCESSIVE_RISK' | 'PREMATURE_EXIT' | 'STRATEGY_VIOLATION';
  decisionCriteria?: {
    ruleAwareness?: string;
    riskAwareness?: string;
    confirmationFilter?: string;
    invalidationPrice?: number;
  };
  outcomeFeedback?: {
    actionTaken: TradingDecision;
    isProcessSound: boolean;
    rationale: string;
  }[];
}

export interface JustificationExercise {
  question?: string;
  prompt?: string;
  rationales?: Array<{ id: string; text: string }>;
  options?: {
    id: string;
    label: string;
    isProcessSound?: boolean;
    points?: number;
    explanation?: string;
  }[];
  correctRationaleId?: string;
  feedbackExplanation?: string;
}

export interface HiddenFutureExercise {
  id?: string;
  title?: string;
  prompt?: string;
  setupDescription?: string;
  symbol?: string;
  timeframe?: string;
  visibleCandles: InteractiveCandle[];
  futureCandles?: InteractiveCandle[];
  hiddenFutureCandles?: InteractiveCandle[];
  decisionPrompt?: string;
  availableDecisions?: TradingDecision[];
  soundDecisions?: TradingDecision[];
  idealAction?: TradingDecision;
  outcomeResult?: 'WIN' | 'LOSS';
  postMortem?: string;
  invalidationPrice?: number;
  targetPrice?: number;
  historicalMovementDescription?: string;
  overlayLines?: Array<{ price: number; label: string; color: string }>;
  processAnalysis?: {
    ifCorrectDecision: string;
    ifFlawedDecision: string;
    corePedagogicalLesson: string;
  };
}

export interface RemediationConfig {
  weaknessCode?: 'EARLY_ENTRY' | 'STOP_MOVING' | 'EXCESSIVE_RISK' | 'PREMATURE_EXIT' | 'CHASING_BREAKOUTS' | 'NO_SETUP' | 'STRATEGY_VIOLATION';
  misconceptionExplanation: string;
  simplifiedExample?: string;
  simplifiedAnalogy?: string;
  actionableCorrection?: string;
  retestQuestion?: ValidatedMCQ;
  recommendedDrillId?: string;
}

export interface LessonContent {
  learningObjective: string;
  whyThisMatters: string;
  simpleExplanation: string;
  technicalExplanation: string;
  visualExampleTitle: string;
  visualExampleDescription: string;
  realWorldScenario: {
    headline: string;
    context: string;
    decisionPoint: string;
    takeaway: string;
  };
  guidedPracticeInstruction: string;
  applicationExercise: string;
  masteryCheckSummary: string;
}

export interface CurriculumLesson {
  lessonId: string; // e.g., 'p1-m1-l01'
  moduleId: string; // e.g., 'p1-m1'
  pillarId: PillarId;
  orderIndex: number;
  title: string;
  purpose: string;
  objectives: string[];
  concepts: string[];
  prerequisites: string[];
  difficulty: LessonDifficulty;
  estimatedTimeMinutes: number;
  sourceInfluence: string; // Elder, Murphy, or Tharp
  lessonContent: LessonContent;
  activityType: 'INTERACTIVE_VISUAL' | 'CALCULATOR' | 'SCENARIO_DECISION' | 'ORDER_SIMULATOR' | 'SPEC_BUILDER';
  chartTrainingConfig?: LessonChartTrainingConfig;
  paperTradingConfig?: LessonPaperTradingConfig;
  identificationExercise?: IdentificationExercise;
  decisionScenario?: DecisionScenario;
  justificationExercise?: JustificationExercise;
  hiddenFutureExercise?: HiddenFutureExercise;
  remediationConfig?: RemediationConfig;
  mcqs: ValidatedMCQ[];
  commonMisconceptions: CommonMisconception[];
  masteryEvidence: {
    requiredMcqScorePercent: number;
    requiredChartScorePercent?: number;
    requiredProcessChecklistCount?: number;
    practicalDemonstration: string;
  };
  skillIds: string[];
  weaknessSignals: string[];
  todaysDrillConfig?: TodaysDrillConfig;
  nextLessonDependency?: string; // lessonId of next required step
}

export interface CurriculumModule {
  moduleId: string; // e.g., 'p1-m1'
  pillarId: PillarId;
  orderIndex: number;
  title: string;
  subtitle: string;
  overview: string;
  lessonsCount: number;
  estimatedHours: number;
  isElective?: boolean;
  lessons: CurriculumLesson[];
}

export interface CurriculumPillar {
  pillarId: PillarId;
  orderIndex: number;
  title: string;
  tagline: string;
  bookInfluence: string;
  focusArea: string;
  modulesCount: number;
  modules: CurriculumModule[];
}

export interface UserLessonMasteryRecord {
  userId: string;
  lessonId: string;
  status: MasteryStatus;
  isProficient: boolean; // Progression Gate: true allows next lesson
  isMastered: boolean;   // Skill Tree depth only: does NOT block progression
  mcqScore: number;
  chartScore?: number;
  processScore?: number;
  completedAt?: string;
  lastAttemptAt: string;
  evidenceNotes?: string[];
}

export interface StrategySpecification {
  id: string;
  userId: string;
  name: string;
  hypothesis: string;
  timeframe: string;
  targetInstrument: string;
  entryRule: string;
  confirmationFilter: string;
  invalidationStop: string;
  exitTarget: string;
  positionSizingConstraint: string; // e.g. Fixed-fractional <= 1%
  recordKeepingProtocol: string;
  testingMethodology: string; // In-sample / Out-of-sample sample size
  isLockedForTesting: boolean;
  ruleDriftHistory: Array<{
    timestamp: string;
    fieldChanged: string;
    previousValue: string;
    newValue: string;
    justification: string;
    flaggedAsHindsight: boolean;
  }>;
  createdAt: string;
  updatedAt: string;
}

export interface ActiveLearningState {
  activeTab: 'CURRICULUM_PILLARS' | 'STRUCTURED_MODULE' | 'SORT_IT' | 'FIX_IT' | 'NEXT_CANDLE';
  selectedPillarId: PillarId;
  selectedCurriculumLessonId: string;
  selectedLevelId: number;
  selectedModuleId: string;
  sectionStep: number;
  tradingBasicsStage?: number;
  stepByLesson?: Record<string, number>;
  mcqAnswersByLesson?: Record<string, Record<string, string>>;
  checklistByLesson?: Record<string, Record<string, boolean>>;
  lastUpdated?: string;
}

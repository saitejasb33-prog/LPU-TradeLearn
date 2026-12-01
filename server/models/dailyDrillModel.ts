import { getCollection } from '../db.ts';
import { findUserById } from './userModel.ts';
import { getTraderSkillProfile, updateTraderSkill, detectWeaknesses } from './skillModel.ts';
import type { Candle, TrainingScenario } from '../../src/types/index.ts';

export interface DailyDrillTemplate {
  id: string;
  level: 'BEGINNER' | 'INTERMEDIATE' | 'ADVANCED';
  title: string;
  description: string;
  skill: string;
  difficulty: number;
  category: string;
  subCategory: string;
  symbol: string;
  timeframe: string;
  visibleCandles: Candle[];
  hiddenFutureCandles: Candle[];
  questionPrompt: string;
  options: { id: string; label: string; explanation: string }[];
  correctOptionId: string;
  idealAction: 'BUY' | 'SELL' | 'WAIT';
  teachingNote: string;
  isBossChallenge?: boolean;
  active: boolean;
}

export interface UserDailyDrillDocument {
  _id?: string;
  userId: string;
  date: string; // YYYY-MM-DD
  level: 'BEGINNER' | 'INTERMEDIATE' | 'ADVANCED';
  drillId: string;
  title: string;
  description: string;
  skill: string;
  difficulty: number;
  category: string;
  scenario: TrainingScenario;
  status: 'NOT_STARTED' | 'COMPLETED';
  score?: number | null;
  completedAt?: string | null;
  selectedOptionId?: string | null;
  explanation?: string | null;
}

function generateCandleRun(
  startPrice: number, 
  moves: number[], 
  startTime: number, 
  stepMinutes: number = 5
): Candle[] {
  let prevClose = startPrice;
  return moves.map((move, i) => {
    const time = new Date(startTime + i * stepMinutes * 60 * 1000).toISOString();
    const open = prevClose;
    const close = Math.round((open + move) * 100) / 100;
    const high = Math.round((Math.max(open, close) + Math.abs(move) * 0.4 + 1.2) * 100) / 100;
    const low = Math.round((Math.min(open, close) - Math.abs(move) * 0.4 - 1.2) * 100) / 100;
    prevClose = close;
    return { time, open, high, low, close, volume: Math.floor(10000 + Math.random() * 20000) };
  });
}

const baseTime = Date.now() - 3600 * 1000 * 4;

export const SEEDED_DAILY_DRILLS: DailyDrillTemplate[] = [
  // =========================================================================
  // 1. BEGINNER DRILLS (10 foundational drills - strictly no Boss Challenges)
  // =========================================================================
  {
    id: 'dd_beg_trend_1',
    level: 'BEGINNER',
    title: 'Identify the Current Trend',
    description: 'Study the chart structure and identify the dominant market direction.',
    skill: 'TREND_IDENTIFICATION',
    difficulty: 1,
    category: 'TRENDING',
    subCategory: 'Trend Identification',
    symbol: 'NIFTY 50',
    timeframe: '5m',
    visibleCandles: generateCandleRun(22400, [15, 20, -8, 25, -6, 22], baseTime),
    hiddenFutureCandles: generateCandleRun(22468, [18, 24, 15, 28], baseTime + 6 * 5 * 60 * 1000),
    questionPrompt: 'What is the dominant trend established by this sequence of price action?',
    options: [
      { id: 'opt_1', label: 'Uptrend: Making a consistent sequence of Higher Highs and Higher Lows', explanation: 'Correct. Consistent higher peaks and troughs define an authoritative uptrend.' },
      { id: 'opt_2', label: 'Downtrend: Sellers are dominating price action', explanation: 'Incorrect. Price is ascending with higher pivots.' },
      { id: 'opt_3', label: 'Sideways Range with no directional bias', explanation: 'Incorrect.' }
    ],
    correctOptionId: 'opt_1',
    idealAction: 'BUY',
    teachingNote: 'An uptrend is structurally defined by consecutive Higher Highs and Higher Lows.',
    active: true
  },
  {
    id: 'dd_beg_support_1',
    level: 'BEGINNER',
    title: 'Find Strongest Support Level',
    description: 'Identify the key horizontal price floor where buyers repeatedly defend value.',
    skill: 'SUPPORT_RESISTANCE',
    difficulty: 1,
    category: 'RANGING',
    subCategory: 'Support Identification',
    symbol: 'BANKNIFTY',
    timeframe: '5m',
    visibleCandles: generateCandleRun(48100, [-30, -25, 45, -40, 48, -42], baseTime),
    hiddenFutureCandles: generateCandleRun(48056, [50, 45, 60, 35], baseTime + 6 * 5 * 60 * 1000),
    questionPrompt: 'Price touches ₹48,050 for the third time and prints rejecting lower shadows. What is this level?',
    options: [
      { id: 'opt_1', label: 'Strong Support: A confirmed price floor where buying demand absorbs selling pressure', explanation: 'Correct. Multiple rejections at a horizontal level establish valid support.' },
      { id: 'opt_2', label: 'Resistance: Sellers will collapse the market', explanation: 'Incorrect. Resistance is a ceiling, not a floor.' },
      { id: 'opt_3', label: 'Random price noise with zero predictive value', explanation: 'Incorrect.' }
    ],
    correctOptionId: 'opt_1',
    idealAction: 'BUY',
    teachingNote: 'Support represents a price zone where demand is strong enough to prevent price from declining further.',
    active: true
  },
  {
    id: 'dd_beg_resistance_1',
    level: 'BEGINNER',
    title: 'Spot the Overhead Resistance',
    description: 'Evaluate where selling pressure creates an upper price ceiling.',
    skill: 'SUPPORT_RESISTANCE',
    difficulty: 1,
    category: 'RANGING',
    subCategory: 'Resistance Identification',
    symbol: 'RELIANCE',
    timeframe: '15m',
    visibleCandles: generateCandleRun(2980, [10, 8, -12, 11, -14, 13], baseTime),
    hiddenFutureCandles: generateCandleRun(2996, [-15, -18, -12, -20], baseTime + 6 * 15 * 60 * 1000),
    questionPrompt: 'Price approaches ₹3,000 and repeatedly stalls with upper wicks. What is this boundary?',
    options: [
      { id: 'opt_1', label: 'Resistance: A ceiling where supply exceeds demand, pausing or reversing upward advances', explanation: 'Correct. Overhead supply prevents upward progression.' },
      { id: 'opt_2', label: 'Support: Buy aggressively at resistance', explanation: 'Incorrect. Buying directly into overhead resistance carries severe risk.' },
      { id: 'opt_3', label: 'Market closure signal', explanation: 'Incorrect.' }
    ],
    correctOptionId: 'opt_1',
    idealAction: 'SELL',
    teachingNote: 'Resistance is an area of concentrated supply where sellers outnumber buyers.',
    active: true
  },
  {
    id: 'dd_beg_swing_pivots_1',
    level: 'BEGINNER',
    title: 'Find Swing High and Swing Low',
    description: 'Learn to pinpoint structural swing pivot points on raw price action.',
    skill: 'MARKET_STRUCTURE',
    difficulty: 1,
    category: 'TRENDING',
    subCategory: 'Swing Pivots',
    symbol: 'HDFCBANK',
    timeframe: '5m',
    visibleCandles: generateCandleRun(1640, [6, 8, 4, -10, -8, 12], baseTime),
    hiddenFutureCandles: generateCandleRun(1652, [10, 14, 8, 12], baseTime + 6 * 5 * 60 * 1000),
    questionPrompt: 'What defines a confirmed Swing High on a chart?',
    options: [
      { id: 'opt_1', label: 'A peak candle flanked by lower highs on both its left and right sides', explanation: 'Correct. A standard 3-bar or 5-bar pivot requires lower highs on both sides.' },
      { id: 'opt_2', label: 'Any red candlestick regardless of surrounding candles', explanation: 'Incorrect. Pivot structure depends on surrounding relative highs.' },
      { id: 'opt_3', label: 'The opening price of the trading day', explanation: 'Incorrect.' }
    ],
    correctOptionId: 'opt_1',
    idealAction: 'BUY',
    teachingNote: 'A structural swing high is confirmed when flanked by lower price peaks on adjacent candles.',
    active: true
  },
  {
    id: 'dd_beg_hammer_1',
    level: 'BEGINNER',
    title: 'Bullish Hammer Identification',
    description: 'Recognize the anatomy and psychological meaning of a bullish hammer candle.',
    skill: 'CANDLESTICK_ANATOMY',
    difficulty: 1,
    category: 'REVERSAL',
    subCategory: 'Candle Anatomy',
    symbol: 'NIFTY 50',
    timeframe: '5m',
    visibleCandles: generateCandleRun(22350, [-12, -15, -10, -18, 4], baseTime),
    hiddenFutureCandles: generateCandleRun(22299, [16, 22, 18, 25], baseTime + 5 * 5 * 60 * 1000),
    questionPrompt: 'After a 4-candle drop, a candle forms with a small upper body and a long lower shadow (2x body). What does it signal?',
    options: [
      { id: 'opt_1', label: 'Bullish Hammer: Intraday sellers were completely rejected by aggressive buyers', explanation: 'Correct. The long bottom wick proves buying demand absorbed all available selling.' },
      { id: 'opt_2', label: 'Bearish Continuation: Sellers will push price to zero', explanation: 'Incorrect. The rejection of lows favors bulls.' },
      { id: 'opt_3', label: 'Neutral noise with no directional clue', explanation: 'Incorrect.' }
    ],
    correctOptionId: 'opt_1',
    idealAction: 'BUY',
    teachingNote: 'A hammer candle reveals that buyers aggressively stepped in at lower prices to push price back near the open.',
    active: true
  },
  {
    id: 'dd_beg_bearish_engulf_1',
    level: 'BEGINNER',
    title: 'Bearish Engulfing Reversal',
    description: 'Identify decisive shifts from buyers to sellers at a session high.',
    skill: 'CANDLESTICK_ANATOMY',
    difficulty: 1,
    category: 'REVERSAL',
    subCategory: 'Candle Anatomy',
    symbol: 'BANKNIFTY',
    timeframe: '5m',
    visibleCandles: generateCandleRun(48300, [15, 20, 18, -42], baseTime),
    hiddenFutureCandles: generateCandleRun(48311, [-28, -35, -25, -40], baseTime + 4 * 5 * 60 * 1000),
    questionPrompt: 'At day highs, a large red candle opens above the prior green candle and closes below its low. What pattern is this?',
    options: [
      { id: 'opt_1', label: 'Bearish Engulfing: Sellers completely swallowed buyer momentum, signaling potential downward reversal', explanation: 'Correct. The red body engulfing the prior green body shows supply overwhelming demand.' },
      { id: 'opt_2', label: 'Bullish Flag continuation', explanation: 'Incorrect. Engulfing red candle indicates high selling pressure.' },
      { id: 'opt_3', label: 'Indecision doji candle', explanation: 'Incorrect.' }
    ],
    correctOptionId: 'opt_1',
    idealAction: 'SELL',
    teachingNote: 'A bearish engulfing pattern occurs when a large red body completely encompasses the prior green body.',
    active: true
  },
  {
    id: 'dd_beg_breakout_1',
    level: 'BEGINNER',
    title: 'Spot the Clean Breakout',
    description: 'Identify when price decisively exits a consolidation range.',
    skill: 'BREAKOUT_IDENTIFICATION',
    difficulty: 2,
    category: 'BREAKOUT',
    subCategory: 'Range Breakout',
    symbol: 'TCS',
    timeframe: '5m',
    visibleCandles: generateCandleRun(3950, [2, -3, 2, -2, 14], baseTime),
    hiddenFutureCandles: generateCandleRun(3963, [8, 12, 10, 15], baseTime + 5 * 5 * 60 * 1000),
    questionPrompt: 'After a 2-hour flat consolidation at ₹3,950, a full-bodied green candle closes above ₹3,960 with high volume. What does this confirm?',
    options: [
      { id: 'opt_1', label: 'Valid Range Breakout: Buyers expanded range beyond resistance with conviction', explanation: 'Correct. A strong close beyond the consolidation boundary confirms breakout.' },
      { id: 'opt_2', label: 'Immediate sell short signal', explanation: 'Incorrect. The breakout is bullish with expanding range.' },
      { id: 'opt_3', label: 'Consolidation continues unchanged', explanation: 'Incorrect.' }
    ],
    correctOptionId: 'opt_1',
    idealAction: 'BUY',
    teachingNote: 'A valid breakout requires price to close outside consolidation with expanding range and volume.',
    active: true
  },
  {
    id: 'dd_beg_stop_placement_1',
    level: 'BEGINNER',
    title: 'Logical Stop-Loss Placement',
    description: 'Learn where to place your stop-loss based on structural invalidation.',
    skill: 'RISK_MANAGEMENT',
    difficulty: 2,
    category: 'TRENDING',
    subCategory: 'Stop-Loss Placement',
    symbol: 'INFY',
    timeframe: '15m',
    visibleCandles: generateCandleRun(1820, [4, 6, -3, 8, -2], baseTime),
    hiddenFutureCandles: generateCandleRun(1833, [6, 10, 8, 12], baseTime + 5 * 15 * 60 * 1000),
    questionPrompt: 'You enter LONG on a pullback at ₹1,833 in an uptrend with the most recent Higher Low at ₹1,822. Where is your logical stop-loss?',
    options: [
      { id: 'opt_1', label: 'Just below ₹1,822: Below the structural Higher Low where your thesis is invalidated', explanation: 'Correct. Stop-loss must be placed where the market structure would be proven wrong.' },
      { id: 'opt_2', label: 'At ₹1,832 (1 rupee away to avoid any loss)', explanation: 'Incorrect. Too tight, normal market noise will trigger your stop.' },
      { id: 'opt_3', label: 'No stop-loss needed if you believe in the stock', explanation: 'Incorrect. Trading without stop-loss guarantees eventual catastrophic drawdown.' }
    ],
    correctOptionId: 'opt_1',
    idealAction: 'BUY',
    teachingNote: 'Stop-loss placement must be based on structural invalidation, never arbitrary rupee amounts.',
    active: true
  },
  {
    id: 'dd_beg_risk_reward_1',
    level: 'BEGINNER',
    title: 'Evaluating Risk-to-Reward Ratio',
    description: 'Master the core mathematical rule of positive trading expectancy.',
    skill: 'RISK_MANAGEMENT',
    difficulty: 2,
    category: 'MISTAKE_LAB',
    subCategory: 'Risk-to-Reward',
    symbol: 'NIFTY 50',
    timeframe: '5m',
    visibleCandles: generateCandleRun(22450, [10, -8, 12, -6, 14], baseTime),
    hiddenFutureCandles: generateCandleRun(22472, [15, 20, 18, 25], baseTime + 5 * 5 * 60 * 1000),
    questionPrompt: 'Setup A risks 20 points for a 50-point target (1:2.5 R:R). Setup B risks 60 points for a 15-point target (4:1 risk:reward). Which trade should you take?',
    options: [
      { id: 'opt_1', label: 'Setup A: Always prioritize asymmetric reward where potential gain is at least 2x risk', explanation: 'Correct. Positive asymmetry ensures long-term profitability even with a 45% win rate.' },
      { id: 'opt_2', label: 'Setup B: Risking 60 points to make 15 points is safer', explanation: 'Incorrect. One loss in Setup B wipes out 4 consecutive winning trades.' },
      { id: 'opt_3', label: 'Neither setup matters in paper trading', explanation: 'Incorrect.' }
    ],
    correctOptionId: 'opt_1',
    idealAction: 'BUY',
    teachingNote: 'Never risk more than your potential reward. Professional traders demand at least 1:2 Risk-to-Reward.',
    active: true
  },
  {
    id: 'dd_beg_false_breakout_1',
    level: 'BEGINNER',
    title: 'Spot the False Breakout Trap',
    description: 'Learn to avoid buying the top when price immediately fails above resistance.',
    skill: 'BREAKOUT_IDENTIFICATION',
    difficulty: 2,
    category: 'BREAKOUT',
    subCategory: 'False Breakout Trap',
    symbol: 'TATAMOTORS',
    timeframe: '5m',
    visibleCandles: generateCandleRun(980, [4, 6, 8, -14], baseTime),
    hiddenFutureCandles: generateCandleRun(984, [-8, -12, -10, -15], baseTime + 4 * 5 * 60 * 1000),
    questionPrompt: 'Price pierced ₹995 resistance on a long upper wick, but closed well below the level back inside the range. What happened?',
    options: [
      { id: 'opt_1', label: 'False Breakout (Bull Trap): Buyers failed to sustain acceptance above resistance; sellers took control', explanation: 'Correct. A wick piercing resistance that closes back inside range traps breakout buyers.' },
      { id: 'opt_2', label: 'Confirmed breakout: Buy immediately with full margin', explanation: 'Incorrect. The candle closed back inside the range with an upper rejection wick.' },
      { id: 'opt_3', label: 'A trendline continuation', explanation: 'Incorrect.' }
    ],
    correctOptionId: 'opt_1',
    idealAction: 'SELL',
    teachingNote: 'A true breakout closes decisively beyond the level. An upper wick rejection is a trap for emotional buyers.',
    active: true
  },

  // =========================================================================
  // 2. INTERMEDIATE DRILLS (10 decision-making drills)
  // =========================================================================
  {
    id: 'dd_int_mtf_breakout_1',
    level: 'INTERMEDIATE',
    title: 'Multi-Timeframe Breakout Confirmation',
    description: 'Align higher timeframe trend bias with lower timeframe execution.',
    skill: 'MULTI_TIMEFRAME',
    difficulty: 3,
    category: 'BREAKOUT',
    subCategory: 'Multi-Timeframe Confluence',
    symbol: 'BANKNIFTY',
    timeframe: '15m',
    visibleCandles: generateCandleRun(48100, [25, 30, -15, 35, 40], baseTime),
    hiddenFutureCandles: generateCandleRun(48215, [45, 60, 50, 70], baseTime + 5 * 15 * 60 * 1000),
    questionPrompt: 'Daily chart is strongly bullish above 20 EMA. 15m chart breaks out of a 2-day ascending triangle. What is the highest probability play?',
    options: [
      { id: 'opt_1', label: 'Enter LONG: Higher timeframe trend aligns with lower timeframe breakout for high-probability continuation', explanation: 'Correct. Aligning lower timeframe execution with higher timeframe momentum produces superior expectancy.' },
      { id: 'opt_2', label: 'Short the breakout because 15m is overbought', explanation: 'Incorrect. Shorting into aligned multi-timeframe trend is low probability.' },
      { id: 'opt_3', label: 'Wait for 1-month chart confirmation', explanation: 'Incorrect. Intraday execution does not wait for monthly bars.' }
    ],
    correctOptionId: 'opt_1',
    idealAction: 'BUY',
    teachingNote: 'Always trade breakouts in the direction of the dominant higher timeframe trend.',
    active: true
  },
  {
    id: 'dd_int_retest_quality_1',
    level: 'INTERMEDIATE',
    title: 'Evaluating Retest Quality',
    description: 'Distinguish between a high-probability low-volume retest and a failed structure breakdown.',
    skill: 'RETEST_VALIDATION',
    difficulty: 3,
    category: 'BREAKOUT',
    subCategory: 'Retest Validation',
    symbol: 'NIFTY 50',
    timeframe: '15m',
    visibleCandles: generateCandleRun(22400, [30, 25, -12, -8, 6], baseTime),
    hiddenFutureCandles: generateCandleRun(22441, [20, 25, 30, 35], baseTime + 5 * 15 * 60 * 1000),
    questionPrompt: 'Price broke out above ₹22,420 resistance and pulls back to retest ₹22,422 on noticeably declining volume with small indecision candles. What does this confirm?',
    options: [
      { id: 'opt_1', label: 'High-Quality Retest: Lack of selling volume shows supply is exhausted; previous resistance now acts as support', explanation: 'Correct. Low volume on a pullback to previous resistance indicates healthy absorption.' },
      { id: 'opt_2', label: 'Failed breakout: Price will drop 200 points', explanation: 'Incorrect. Declining volume on pullback signals lack of aggressive selling.' },
      { id: 'opt_3', label: 'Neutral noise with no statistical relevance', explanation: 'Incorrect.' }
    ],
    correctOptionId: 'opt_1',
    idealAction: 'BUY',
    teachingNote: 'A high-quality retest features diminishing volume and decelerating candle sizes toward prior resistance.',
    active: true
  },
  {
    id: 'dd_int_momentum_conf_1',
    level: 'INTERMEDIATE',
    title: 'Momentum Confirmation vs Exhaustion',
    description: 'Analyze volume and candle expansion to differentiate genuine strength from climatic exhaustion.',
    skill: 'MOMENTUM_ANALYSIS',
    difficulty: 3,
    category: 'TRENDING',
    subCategory: 'Climax Detection',
    symbol: 'RELIANCE',
    timeframe: '15m',
    visibleCandles: generateCandleRun(2960, [15, 20, 28, 45], baseTime),
    hiddenFutureCandles: generateCandleRun(3068, [-25, -30, -15, -20], baseTime + 4 * 15 * 60 * 1000),
    questionPrompt: 'After a 6-candle rally, a massive candle prints with 5x average volume directly into a major weekly resistance, leaving a long upper wick. What is this?',
    options: [
      { id: 'opt_1', label: 'Buying Climax / Exhaustion: Smart money used extreme retail euphoria into resistance to offload inventory', explanation: 'Correct. Parabolic expansion into major resistance with massive volume represents climax exhaustion, not breakout.' },
      { id: 'opt_2', label: 'Healthy continuation: Buy with maximum leverage', explanation: 'Incorrect. Buying the top of a parabolic expansion into weekly resistance leads to severe drawdowns.' },
      { id: 'opt_3', label: 'Neutral consolidation', explanation: 'Incorrect.' }
    ],
    correctOptionId: 'opt_1',
    idealAction: 'SELL',
    teachingNote: 'Unusually massive volume and outsized candle bodies into key structural levels frequently mark terminal buying climaxes.',
    active: true
  },
  {
    id: 'dd_int_trend_continuation_1',
    level: 'INTERMEDIATE',
    title: 'Bull Flag Continuation Pattern',
    description: 'Spot and trade orderly consolidation flags within an established trend.',
    skill: 'TREND_CONTINUATION',
    difficulty: 3,
    category: 'TRENDING',
    subCategory: 'Flag Patterns',
    symbol: 'HDFCBANK',
    timeframe: '15m',
    visibleCandles: generateCandleRun(1630, [15, 20, -4, -3, -4, 8], baseTime),
    hiddenFutureCandles: generateCandleRun(1662, [12, 16, 14, 20], baseTime + 6 * 15 * 60 * 1000),
    questionPrompt: 'A sharp 35-point impulse rally is followed by 3 shallow, overlapping downward candles holding above the 20 EMA. What pattern is forming?',
    options: [
      { id: 'opt_1', label: 'Bull Flag: A shallow consolidation pause before another upward continuation impulse', explanation: 'Correct. Sharp pole followed by shallow diagonal pullback is the quintessential bull flag.' },
      { id: 'opt_2', label: 'Major trend reversal to deep bear market', explanation: 'Incorrect. Shallow 3-bar consolidation does not invalidate a strong impulse.' },
      { id: 'opt_3', label: 'Double Top reversal', explanation: 'Incorrect.' }
    ],
    correctOptionId: 'opt_1',
    idealAction: 'BUY',
    teachingNote: 'A bull flag represents healthy profit-taking where sellers are unable to push price below key moving averages.',
    active: true
  },
  {
    id: 'dd_int_reversal_setup_1',
    level: 'INTERMEDIATE',
    title: 'Head & Shoulders Neckline Breakdown',
    description: 'Execute when a major structural distribution pattern completes.',
    skill: 'REVERSAL_EXECUTION',
    difficulty: 3,
    category: 'REVERSAL',
    subCategory: 'Head & Shoulders',
    symbol: 'TCS',
    timeframe: '15m',
    visibleCandles: generateCandleRun(3960, [15, -12, 22, -24, 10, -22], baseTime),
    hiddenFutureCandles: generateCandleRun(3949, [-18, -25, -20, -30], baseTime + 6 * 15 * 60 * 1000),
    questionPrompt: 'Price prints Left Shoulder at ₹3,975, Head at ₹3,997, Right Shoulder at ₹3,970, and closes decisively below the ₹3,950 neckline. What is the play?',
    options: [
      { id: 'opt_1', label: 'Short the Neckline Breakdown: Structure shifted from Higher Highs to Lower Highs, invalidating the bull trend', explanation: 'Correct. Neckline break completes the distribution pattern with confirmed Lower High.' },
      { id: 'opt_2', label: 'Buy the dip because TCS is a blue-chip company', explanation: 'Incorrect. Fundamental bias should not override clear technical breakdown.' },
      { id: 'opt_3', label: 'Wait for 5 days before taking action', explanation: 'Incorrect.' }
    ],
    correctOptionId: 'opt_1',
    idealAction: 'SELL',
    teachingNote: 'The Head and Shoulders pattern marks the transition from higher highs to lower highs and lower lows.',
    active: true
  },
  {
    id: 'dd_int_volatility_expansion_1',
    level: 'INTERMEDIATE',
    title: 'Volatility Contraction to Expansion',
    description: 'Anticipate explosive directional moves following tight Bollinger squeezes.',
    skill: 'VOLATILITY_EXPANSION',
    difficulty: 3,
    category: 'BREAKOUT',
    subCategory: 'Squeeze Breakout',
    symbol: 'INFY',
    timeframe: '15m',
    visibleCandles: generateCandleRun(1820, [1, -1, 2, -1, 1, 12], baseTime),
    hiddenFutureCandles: generateCandleRun(1834, [10, 15, 12, 18], baseTime + 6 * 15 * 60 * 1000),
    questionPrompt: 'ATR reaches a 10-day low with Bollinger bands pinching tightly. Price breaks out with a wide-range green bar expanding outer bands. What is occurring?',
    options: [
      { id: 'opt_1', label: 'Volatility Expansion: Contraction cycles predictably resolve into explosive directional trend runs', explanation: 'Correct. Low volatility periods precede high volatility trending expansions.' },
      { id: 'opt_2', label: 'Mean reversion: Short immediately because bands expanded', explanation: 'Incorrect. Band walking during expansion produces runaway trends.' },
      { id: 'opt_3', label: 'Market stagnation', explanation: 'Incorrect.' }
    ],
    correctOptionId: 'opt_1',
    idealAction: 'BUY',
    teachingNote: 'Periods of volatility compression lead directly to periods of volatility expansion.',
    active: true
  },
  {
    id: 'dd_int_supply_demand_1',
    level: 'INTERMEDIATE',
    title: 'Fresh Demand Zone Reaction',
    description: 'Trade unmitigated institutional order blocks at fresh demand zones.',
    skill: 'SUPPLY_DEMAND',
    difficulty: 3,
    category: 'RANGING',
    subCategory: 'Demand Zones',
    symbol: 'TATAMOTORS',
    timeframe: '15m',
    visibleCandles: generateCandleRun(970, [15, 12, -8, -10, -6], baseTime),
    hiddenFutureCandles: generateCandleRun(973, [10, 14, 12, 16], baseTime + 5 * 15 * 60 * 1000),
    questionPrompt: 'Price enters an unmitigated fresh demand zone from yesterday and immediately prints a bullish pin bar. How do you respond?',
    options: [
      { id: 'opt_1', label: 'Enter LONG with stop below zone: Fresh demand zones hold institutional resting buy limits', explanation: 'Correct. Fresh zones have the highest probability of reaction because institutional orders remain unfilled.' },
      { id: 'opt_2', label: 'Short because price dropped 3 candles into the zone', explanation: 'Incorrect. Selling into fresh unmitigated demand offers terrible risk-reward.' },
      { id: 'opt_3', label: 'Wait until zone is broken', explanation: 'Incorrect.' }
    ],
    correctOptionId: 'opt_1',
    idealAction: 'BUY',
    teachingNote: 'Fresh, untouched demand zones offer high-asymmetry entries because institutional buy liquidity remains active.',
    active: true
  },
  {
    id: 'dd_int_trade_mgmt_1',
    level: 'INTERMEDIATE',
    title: 'Trade Management: Trailing Stops',
    description: 'Protect accumulated profits without prematurely choking winning trends.',
    skill: 'TRADE_MANAGEMENT',
    difficulty: 3,
    category: 'TRENDING',
    subCategory: 'Trailing Stops',
    symbol: 'NIFTY 50',
    timeframe: '15m',
    visibleCandles: generateCandleRun(22400, [25, 30, -10, 28, -8, 22], baseTime),
    hiddenFutureCandles: generateCandleRun(22487, [15, 20, 18, 25], baseTime + 6 * 15 * 60 * 1000),
    questionPrompt: 'Your LONG trade is up 2.5R. Price just formed a clean Higher Low at ₹22,460. Where should your trailing stop be moved?',
    options: [
      { id: 'opt_1', label: 'Just below the new Higher Low at ₹22,458: Locking in profit while giving the trend breathing room', explanation: 'Correct. Trailing behind structural swing lows preserves accumulated profits while allowing runners to capture trends.' },
      { id: 'opt_2', label: 'Leave stop at original entry price (0R locked in)', explanation: 'Incorrect. Failing to protect open profit against sudden reversals is poor trade management.' },
      { id: 'opt_3', label: 'Exit entire trade at market immediately', explanation: 'Incorrect. Exiting too early truncates positive skew.' }
    ],
    correctOptionId: 'opt_1',
    idealAction: 'BUY',
    teachingNote: 'Trail your stop behind confirmed structural Higher Lows in an uptrend to lock in gains without exiting early.',
    active: true
  },
  {
    id: 'dd_int_entry_confirmation_1',
    level: 'INTERMEDIATE',
    title: 'Comparing Entry Tactics: Anticipation vs Confirmation',
    description: 'Balance entry price advantage against the safety of confirmed closes.',
    skill: 'ENTRY_TACTICS',
    difficulty: 3,
    category: 'BREAKOUT',
    subCategory: 'Entry Confirmation',
    symbol: 'BANKNIFTY',
    timeframe: '5m',
    visibleCandles: generateCandleRun(48200, [20, 25, 15, 30], baseTime),
    hiddenFutureCandles: generateCandleRun(48290, [35, 45, 40, 55], baseTime + 4 * 5 * 60 * 1000),
    questionPrompt: 'Between entering mid-candle as price touches a breakout level vs waiting for the 5-minute candle to close above it, what is the professional rule?',
    options: [
      { id: 'opt_1', label: 'Wait for the candle close: It eliminates wick fakeouts and proves institutional acceptance beyond the level', explanation: 'Correct. The candle close confirms that buying pressure sustained through the timeframe period.' },
      { id: 'opt_2', label: 'Always enter before candle close to save 2 ticks', explanation: 'Incorrect. Entering before the close frequently traps traders in upper wick rejections.' },
      { id: 'opt_3', label: 'Only trade on 1-second candles', explanation: 'Incorrect.' }
    ],
    correctOptionId: 'opt_1',
    idealAction: 'BUY',
    teachingNote: 'A candle close is the definitive proof of market agreement on price beyond a key structural level.',
    active: true
  },
  {
    id: 'dd_int_weak_setup_filter_1',
    level: 'INTERMEDIATE',
    title: 'Filtering Low-Probability Chop Setups',
    description: 'Learn the discipline of saying NO to low-quality, choppy mid-range signals.',
    skill: 'SETUP_SELECTION',
    difficulty: 3,
    category: 'MISTAKE_LAB',
    subCategory: 'Patience & Filtering',
    symbol: 'RELIANCE',
    timeframe: '15m',
    visibleCandles: generateCandleRun(2980, [3, -4, 5, -5, 2, -3], baseTime),
    hiddenFutureCandles: generateCandleRun(2978, [4, -6, 5, -4], baseTime + 6 * 15 * 60 * 1000),
    questionPrompt: 'Price is oscillating in a tight 6-rupee chop in the middle of yesterday\'s range with overlapping wicks. What should a disciplined trader do?',
    options: [
      { id: 'opt_1', label: 'WAIT: No clear edge exists in the middle of a range. Sit on hands and wait for boundaries', explanation: 'Correct. High-performing traders avoid mid-range chop and wait patiently for key perimeter levels.' },
      { id: 'opt_2', label: 'Take 10 scalp trades in both directions', explanation: 'Incorrect. Over-trading in chop generates high friction costs and random chop losses.' },
      { id: 'opt_3', label: 'Assume a breakout will happen in 30 seconds', explanation: 'Incorrect.' }
    ],
    correctOptionId: 'opt_1',
    idealAction: 'WAIT',
    teachingNote: 'Preserve mental capital and virtual equity by refusing to trade in low-volume, mid-range chop.',
    active: true
  },

  // =========================================================================
  // 3. ADVANCED DRILLS (10 institutional / quantitative / risk drills)
  // =========================================================================
  {
    id: 'dd_adv_fvg_mitigation_1',
    level: 'ADVANCED',
    title: 'Fair Value Gap (FVG) Institutional Fill',
    description: 'Trade imbalance re-pricing inside high-timeframe order flow.',
    skill: 'INSTITUTIONAL_ORDERFLOW',
    difficulty: 4,
    category: 'TRENDING',
    subCategory: 'Fair Value Gaps',
    symbol: 'NIFTY 50',
    timeframe: '15m',
    visibleCandles: generateCandleRun(22450, [20, 45, 12, -18, -12], baseTime),
    hiddenFutureCandles: generateCandleRun(22497, [25, 35, 30, 45], baseTime + 5 * 15 * 60 * 1000),
    questionPrompt: 'A large 3-candle displacement left an unmitigated 20-point Fair Value Gap. Price retraces precisely into the 50% Consequent Encroachment of the FVG. What is the institutional thesis?',
    options: [
      { id: 'opt_1', label: 'Enter LONG at FVG: Price re-balanced liquidity imbalance and is ready for directional expansion', explanation: 'Correct. Institutional algorithms frequently re-price back into the FVG before continuing higher.' },
      { id: 'opt_2', label: 'Trend is broken, short the market', explanation: 'Incorrect. FVG mitigations in trend direction are high-expectancy continuation setups.' },
      { id: 'opt_3', label: 'Fair value gaps are an indicator malfunction', explanation: 'Incorrect.' }
    ],
    correctOptionId: 'opt_1',
    idealAction: 'BUY',
    teachingNote: 'Fair Value Gaps represent single-sided liquidity imbalances that algorithmic orders re-visit before expanding.',
    active: true
  },
  {
    id: 'dd_adv_liquidity_sweep_1',
    level: 'ADVANCED',
    title: 'Buy-Side Liquidity (BSL) Sweep',
    description: 'Capitalize on stop runs above equal highs before deep institutional reversals.',
    skill: 'LIQUIDITY_DYNAMICS',
    difficulty: 4,
    category: 'REVERSAL',
    subCategory: 'Liquidity Sweeps',
    symbol: 'BANKNIFTY',
    timeframe: '15m',
    visibleCandles: generateCandleRun(48400, [15, 20, 25, -55], baseTime),
    hiddenFutureCandles: generateCandleRun(48405, [-35, -50, -45, -65], baseTime + 4 * 15 * 60 * 1000),
    questionPrompt: 'Price sweeps previous day high by 8 points on a fast wick, aggressively rejects back under the level, and shifts lower timeframe structure (CHoCH). What just took place?',
    options: [
      { id: 'opt_1', label: 'Liquidity Sweep: Smart money triggered breakout buyers and buy stops to accumulate short inventory', explanation: 'Correct. Wick probes beyond key pivots followed by displacement lower represent classic liquidity engineering.' },
      { id: 'opt_2', label: 'Bullish breakout continuation', explanation: 'Incorrect. The rejection and structural shift prove supply dominance.' },
      { id: 'opt_3', label: 'Ordinary random movement', explanation: 'Incorrect.' }
    ],
    correctOptionId: 'opt_1',
    idealAction: 'SELL',
    teachingNote: 'Institutions require counterparty liquidity to enter large positions; swing highs provide buy stops for short fills.',
    active: true
  },
  {
    id: 'dd_adv_orderflow_absorption_1',
    level: 'ADVANCED',
    title: 'High-Volume Order Flow Absorption',
    description: 'Identify delta divergence when heavy buying fails to push price higher.',
    skill: 'ORDERFLOW_ANALYSIS',
    difficulty: 4,
    category: 'BREAKOUT',
    subCategory: 'Absorption Dynamics',
    symbol: 'TCS',
    timeframe: '15m',
    visibleCandles: generateCandleRun(3970, [8, 6, 2, -2, -12], baseTime),
    hiddenFutureCandles: generateCandleRun(3972, [-18, -25, -20, -35], baseTime + 5 * 15 * 60 * 1000),
    questionPrompt: 'Massive aggressive market buy volume hits the offer at ₹3,980 for 30 minutes, yet price fails to tick higher by even ₹1. What does this signal?',
    options: [
      { id: 'opt_1', label: 'Passive Institutional Absorption: A large institutional seller is absorbing all market buyers with iceberg limit orders', explanation: 'Correct. High volume without price progression is the hallmark of passive limit absorption.' },
      { id: 'opt_2', label: 'Ultra-bullish momentum breakout', explanation: 'Incorrect. If buyers were in control, price would expand upward.' },
      { id: 'opt_3', label: 'Exchange connectivity error', explanation: 'Incorrect.' }
    ],
    correctOptionId: 'opt_1',
    idealAction: 'SELL',
    teachingNote: 'Absorption occurs when large limit orders quietly absorb aggressive market orders without yielding price territory.',
    active: true
  },
  {
    id: 'dd_adv_asymmetric_mgmt_1',
    level: 'ADVANCED',
    title: 'Asymmetric Scaling & Runner Execution',
    description: 'Execute mathematical position management to maximize portfolio return skew.',
    skill: 'ASYMMETRIC_RISK',
    difficulty: 4,
    category: 'TRENDING',
    subCategory: 'Asymmetric Execution',
    symbol: 'RELIANCE',
    timeframe: '15m',
    visibleCandles: generateCandleRun(2980, [15, 25, 20, 18], baseTime),
    hiddenFutureCandles: generateCandleRun(3058, [20, 30, 25, 35], baseTime + 4 * 15 * 60 * 1000),
    questionPrompt: 'You entered LONG at ₹2,980 (risk: ₹15). Price reached ₹3,025 (+3R). How does a professional execute asymmetric trade management?',
    options: [
      { id: 'opt_1', label: 'Scale out 50% at +3R, move stop to breakeven, and let the remaining 50% trail for multi-day expansion', explanation: 'Correct. De-risking capital while retaining open convexity delivers positive mathematical expectancy.' },
      { id: 'opt_2', label: 'Double your position size at +3R without moving stop', explanation: 'Incorrect. Reckless pyramiding without structural defense leads to drawdown wipeouts.' },
      { id: 'opt_3', label: 'Immediately exit 100% of all trades at 1R', explanation: 'Incorrect. Cutting winners short destroys profit factor.' }
    ],
    correctOptionId: 'opt_1',
    idealAction: 'BUY',
    teachingNote: 'Scale partial profits into liquidity, guarantee risk-free status, and allow runners to achieve outlier portfolio gains.',
    active: true
  },
  {
    id: 'dd_adv_position_sizing_1',
    level: 'ADVANCED',
    title: 'Kelly Criterion & Capital Preservation',
    description: 'Protect trading capital from ruin during adverse variance streaks.',
    skill: 'POSITION_SIZING',
    difficulty: 4,
    category: 'MISTAKE_LAB',
    subCategory: 'Ruin Theory',
    symbol: 'NIFTY 50',
    timeframe: '15m',
    visibleCandles: generateCandleRun(22400, [-15, -20, -10, -25], baseTime),
    hiddenFutureCandles: generateCandleRun(22330, [-20, 15, -10, 5], baseTime + 4 * 15 * 60 * 1000),
    questionPrompt: 'After experiencing 4 consecutive losses in a volatile market, what must a quantitative trader adjust?',
    options: [
      { id: 'opt_1', label: 'Reduce risk per trade to 0.5% or take a reset break to protect capital from drawdown compounding', explanation: 'Correct. Professional capital preservation requires downscaling during adverse variance, never revenge sizing.' },
      { id: 'opt_2', label: 'Double position size (Martingale) to recover losses in one trade', explanation: 'Incorrect. Martingale sizing mathematically guarantees total capital ruin.' },
      { id: 'opt_3', label: 'Borrow funds to buy weekly 0DTE options', explanation: 'Incorrect.' }
    ],
    correctOptionId: 'opt_1',
    idealAction: 'WAIT',
    teachingNote: 'Never increase risk to recover losses. Professional money management scales down during drawdown periods.',
    active: true
  },
  {
    id: 'dd_adv_statistical_expectancy_1',
    level: 'ADVANCED',
    title: 'Mathematical Expectancy Across 100 Trades',
    description: 'Understand the relationship between win rate, payoff ratio, and statistical edge.',
    skill: 'STATISTICAL_THINKING',
    difficulty: 5,
    category: 'BOSS_CHALLENGE',
    subCategory: 'Statistical Expectancy',
    symbol: 'HDFCBANK',
    timeframe: '1D',
    visibleCandles: generateCandleRun(1620, [10, -5, 12, -4, 15], baseTime),
    hiddenFutureCandles: generateCandleRun(1648, [8, 12, 10, 16], baseTime + 5 * 24 * 60 * 60 * 1000),
    questionPrompt: 'System A has 40% Win Rate with 1:3 R:R. System B has 75% Win Rate with 1:0.5 R:R. Which system has higher mathematical expectancy per rupee risked?',
    options: [
      { id: 'opt_1', label: 'System A: Expectancy = (0.40 * 3) - (0.60 * 1) = +0.60R per trade vs System B\'s +0.125R per trade', explanation: 'Correct. High payoff ratio systems dramatically outperform high win-rate scalp systems in net long-term edge.' },
      { id: 'opt_2', label: 'System B: 75% win rate is always superior regardless of payoff', explanation: 'Incorrect. High win-rate systems with terrible payoff suffer catastrophic fat-tail wipeouts.' },
      { id: 'opt_3', label: 'Both systems are identical', explanation: 'Incorrect.' }
    ],
    correctOptionId: 'opt_1',
    idealAction: 'BUY',
    teachingNote: 'Trading edge is governed by mathematical expectancy: (Win% x Avg Win) - (Loss% x Avg Loss).',
    active: true
  },
  {
    id: 'dd_adv_market_regime_shift_1',
    level: 'ADVANCED',
    title: 'Market Regime Transition: Low to High Volatility',
    description: 'Adapt trade frequency, target expectations, and stops across regime shifts.',
    skill: 'MARKET_REGIME_ANALYSIS',
    difficulty: 5,
    category: 'TRENDING',
    subCategory: 'Regime Shifts',
    symbol: 'BANKNIFTY',
    timeframe: '15m',
    visibleCandles: generateCandleRun(48000, [45, 60, -80, 110, -95], baseTime),
    hiddenFutureCandles: generateCandleRun(48040, [120, -140, 160, -110], baseTime + 5 * 15 * 60 * 1000),
    questionPrompt: 'India VIX surges from 11.5 to 19.5 within 2 sessions. Daily candle ranges triple. How must an advanced trader adapt?',
    options: [
      { id: 'opt_1', label: 'Widen stops to account for expanded ATR and reduce share size to maintain identical rupee risk', explanation: 'Correct. Risk is measured in currency, not points. When ATR expands, position size must decrease proportionally.' },
      { id: 'opt_2', label: 'Keep identical position size and tighten stops to 10 points', explanation: 'Incorrect. Tight stops in high volatility get whipsawed continuously.' },
      { id: 'opt_3', label: 'Stop trading completely for 6 months', explanation: 'Incorrect.' }
    ],
    correctOptionId: 'opt_1',
    idealAction: 'WAIT',
    teachingNote: 'In high-volatility regimes, widen stops to accommodate expanded ATR and downscale position size to hold rupee risk constant.',
    active: true
  },
  {
    id: 'dd_adv_breaker_block_1',
    level: 'ADVANCED',
    title: 'Bearish Breaker Block Retest',
    description: 'Execute institutional entries at failed demand levels that flipped to dominant supply.',
    skill: 'INSTITUTIONAL_ORDERFLOW',
    difficulty: 5,
    category: 'REVERSAL',
    subCategory: 'Breaker Blocks',
    symbol: 'TCS',
    timeframe: '15m',
    visibleCandles: generateCandleRun(3980, [12, -15, 20, -35, 10], baseTime),
    hiddenFutureCandles: generateCandleRun(3972, [-22, -30, -25, -40], baseTime + 5 * 15 * 60 * 1000),
    questionPrompt: 'An up-move made a higher high, then price aggressively broke below the swing low that formed that high. What did the prior demand block become?',
    options: [
      { id: 'opt_1', label: 'Bearish Breaker Block: Trapped long positions will exit at breakeven, converting the zone into heavy institutional resistance', explanation: 'Correct. A broken demand block that preceded a liquidity sweep becomes an institutional breaker block.' },
      { id: 'opt_2', label: 'Confirmed bull flag', explanation: 'Incorrect. The structural swing low was broken aggressively.' },
      { id: 'opt_3', label: 'Neutral price action', explanation: 'Incorrect.' }
    ],
    correctOptionId: 'opt_1',
    idealAction: 'SELL',
    teachingNote: 'A breaker block occurs when a key swing low is violated with displacement, turning the preceding up-close candle into supply.',
    active: true
  },
  {
    id: 'dd_adv_invalidation_vs_probe_1',
    level: 'ADVANCED',
    title: 'Structural Invalidation vs Wick Probe',
    description: 'Differentiate between real market structure invalidation and liquidity stop extraction.',
    skill: 'MARKET_STRUCTURE',
    difficulty: 5,
    category: 'TRENDING',
    subCategory: 'Structural Invalidation',
    symbol: 'BANKNIFTY',
    timeframe: '15m',
    visibleCandles: generateCandleRun(48300, [-25, -35, -40, -15, 8], baseTime),
    hiddenFutureCandles: generateCandleRun(48193, [35, 50, 45, 65, 80], baseTime + 5 * 15 * 60 * 1000),
    questionPrompt: 'Price pierced the Higher Low by 2 ticks on a wick without closing below it. Did a structural Change of Character (CHoCH) occur?',
    options: [
      { id: 'opt_1', label: 'No: A wick sweep is liquidity extraction; structure is only invalidated when a candle body closes below the pivot', explanation: 'Correct. Institutional algorithms frequently wick-sweep structural stops to trigger liquidity without invalidating trend.' },
      { id: 'opt_2', label: 'Yes: Any single tick breach immediately invalidates all market structure forever', explanation: 'Incorrect retail misconception.' },
      { id: 'opt_3', label: 'Market structure does not apply to BankNifty', explanation: 'Incorrect.' }
    ],
    correctOptionId: 'opt_1',
    idealAction: 'BUY',
    teachingNote: 'Distinguish between a structural candle body break and a liquidity sweep wick probe.',
    active: true
  },
  {
    id: 'dd_adv_boss_challenge_1',
    level: 'ADVANCED',
    title: 'BOSS CHALLENGE: The Institutional Double Sweep',
    description: 'Advanced liquidity engineering: Price sweeps session highs, traps breakout bulls, then sweeps session lows.',
    skill: 'COMPLEX_STRUCTURE',
    difficulty: 5,
    category: 'BOSS_CHALLENGE',
    subCategory: 'Double Liquidity Sweep',
    symbol: 'NIFTY 50',
    timeframe: '15m',
    visibleCandles: generateCandleRun(22500, [25, 30, -60, -40, 20], baseTime),
    hiddenFutureCandles: generateCandleRun(22475, [45, 60, 55, 75], baseTime + 5 * 15 * 60 * 1000),
    questionPrompt: 'Both session high and low stops were swept. Price aggressively reclaims the value area with massive institutional delta expansion. What is the execution?',
    options: [
      { id: 'opt_1', label: 'Enter LONG with stop below swept low: Orderbook is cleansed of weak hands; institutions are positioned for trend run', explanation: 'Correct. A double liquidity sweep clears stops on both sides before a powerful multi-day directional trend.' },
      { id: 'opt_2', label: 'Short with full leverage because low was pierced', explanation: 'Incorrect. The reclaim of value after sweeping both sides confirms stop extraction.' },
      { id: 'opt_3', label: 'Wait for 3 days before acting', explanation: 'Incorrect.' }
    ],
    correctOptionId: 'opt_1',
    idealAction: 'BUY',
    teachingNote: 'A double liquidity sweep cleanses the orderbook of retail stops before an authoritative trend expansion.',
    isBossChallenge: true,
    active: true
  }
];

export function getUserLocalDate(timezone: string = 'Asia/Kolkata'): string {
  try {
    const formatter = new Intl.DateTimeFormat('en-CA', {
      timeZone: timezone,
      year: 'numeric',
      month: '2-digit',
      day: '2-digit'
    });
    return formatter.format(new Date());
  } catch {
    return new Date().toISOString().split('T')[0];
  }
}

export async function initDailyDrillCollection() {
  try {
    const drillsCol = await getCollection('dailyDrills');
    await drillsCol.createIndex({ id: 1 }, { unique: true });
    await drillsCol.createIndex({ level: 1, skill: 1 });
    await drillsCol.createIndex({ level: 1, active: 1 });

    const userDrillsCol = await getCollection('userDailyDrills');
    await userDrillsCol.createIndex({ userId: 1, date: 1 }, { unique: true });
    await userDrillsCol.createIndex({ userId: 1, level: 1 });

    // Seed / Upsert all 30 drills
    for (const drill of SEEDED_DAILY_DRILLS) {
      await drillsCol.updateOne(
        { id: drill.id },
        { $set: drill },
        { upsert: true }
      );
    }
  } catch (err) {
    console.error('[DailyDrillModel] Initialization error:', err);
  }
}

export async function getTodayUserDailyDrill(userId: string): Promise<UserDailyDrillDocument> {
  const user = await findUserById(userId);
  let userLevel: 'BEGINNER' | 'INTERMEDIATE' | 'ADVANCED' = 'BEGINNER';
  if (user?.experienceLevel === 'INTERMEDIATE' || user?.experienceLevel === 'ADVANCED') {
    userLevel = user.experienceLevel;
  }

  const localDate = getUserLocalDate();
  const userDrillsCol = await getCollection('userDailyDrills');

  // Check existing assignment for today
  let existing = await userDrillsCol.findOne({ userId, date: localDate });

  // LEVEL RULE: If an assignment already exists BUT belongs to a different level (due to recent level change), invalidate it!
  if (existing && existing.level !== userLevel) {
    console.log(`[DailyDrill] User ${userId} level changed from ${existing.level} to ${userLevel}. Invalidating today's drill.`);
    await userDrillsCol.deleteOne({ _id: existing._id });
    existing = null;
  }

  if (existing) {
    // Return existing stable drill for today (masked future candles if not completed)
    return {
      ...existing,
      scenario: {
        ...existing.scenario,
        hiddenFutureCandles: existing.status === 'COMPLETED' ? existing.scenario.hiddenFutureCandles : []
      }
    };
  }

  // --- SMART DRILL SELECTION (PRD Section 10, 11, 12) ---
  const drillsCol = await getCollection('dailyDrills');
  const drillsCursor = await drillsCol.find({ level: userLevel, active: true });
  let available: DailyDrillTemplate[] = (await drillsCursor.toArray()) as DailyDrillTemplate[];
  if (available.length === 0) {
    available = SEEDED_DAILY_DRILLS.filter((d: DailyDrillTemplate) => d.level === userLevel && d.active);
  }

  // NEVER assign a Boss Challenge to a Beginner
  if (userLevel === 'BEGINNER') {
    available = available.filter((d: DailyDrillTemplate) => !d.isBossChallenge);
  }

  // Fetch user's recent assigned drills (last 5 days) to avoid immediate repeat
  const recentCursor = await userDrillsCol.find({ userId });
  const recentAssignments = (await recentCursor.sort({ date: -1 }).limit(5).toArray()) as UserDailyDrillDocument[];
  const recentDrillIds = new Set(recentAssignments.map((a: UserDailyDrillDocument) => a.drillId));

  // Candidates not recently completed
  let candidates: DailyDrillTemplate[] = available.filter((d: DailyDrillTemplate) => !recentDrillIds.has(d.id));
  if (candidates.length === 0) {
    candidates = available; // Fallback to full pool if all have been cycled
  }

  // Check user weaknesses to prioritize matching skill
  let selectedTemplate: DailyDrillTemplate = candidates[0];
  try {
    const userWeaknesses = await detectWeaknesses(userId);
    if (userWeaknesses.length > 0) {
      const topWeakness = userWeaknesses[0];
      const weaknessMatch = candidates.find((d: DailyDrillTemplate) => 
        d.skill.toUpperCase().includes(topWeakness.code) || 
        topWeakness.recommendedTraining.toLowerCase().includes(d.skill.toLowerCase())
      );
      if (weaknessMatch) {
        selectedTemplate = weaknessMatch;
      }
    }
  } catch {
    // Fall back to deterministic day rotation
  }

  if (!selectedTemplate) {
    // Deterministic selection based on date + userId to guarantee same drill across refreshes
    const seedString = `${userId}_${localDate}_${userLevel}`;
    let hash = 0;
    for (let i = 0; i < seedString.length; i++) {
      hash = (hash << 5) - hash + seedString.charCodeAt(i);
      hash |= 0;
    }
    const index = Math.abs(hash) % candidates.length;
    selectedTemplate = candidates[index];
  }

  // Create scenario object matching TrainingScenario
  const scenario: TrainingScenario = {
    id: selectedTemplate.id,
    title: selectedTemplate.title,
    level: selectedTemplate.level,
    skill: selectedTemplate.skill,
    difficultyLevel: selectedTemplate.difficulty,
    category: selectedTemplate.category as any,
    subCategory: selectedTemplate.subCategory,
    difficulty: selectedTemplate.level,
    description: selectedTemplate.description,
    symbol: selectedTemplate.symbol,
    timeframe: selectedTemplate.timeframe,
    visibleCandles: selectedTemplate.visibleCandles,
    hiddenFutureCandles: selectedTemplate.hiddenFutureCandles,
    questionPrompt: selectedTemplate.questionPrompt,
    options: selectedTemplate.options,
    correctOptionId: selectedTemplate.correctOptionId,
    idealAction: selectedTemplate.idealAction,
    teachingNote: selectedTemplate.teachingNote
  };

  const newAssignment: UserDailyDrillDocument = {
    userId,
    date: localDate,
    level: userLevel,
    drillId: selectedTemplate.id,
    title: selectedTemplate.title,
    description: selectedTemplate.description,
    skill: selectedTemplate.skill,
    difficulty: selectedTemplate.difficulty,
    category: selectedTemplate.category,
    scenario,
    status: 'NOT_STARTED',
    score: null,
    completedAt: null
  };

  await userDrillsCol.insertOne(newAssignment);

  return {
    ...newAssignment,
    scenario: {
      ...scenario,
      hiddenFutureCandles: [] // Masked until answer is submitted
    }
  };
}

export async function invalidateUserDailyDrillForLevelChange(userId: string, newLevel: string) {
  try {
    const localDate = getUserLocalDate();
    const userDrillsCol = await getCollection('userDailyDrills');
    const existing = await userDrillsCol.findOne({ userId, date: localDate });
    if (existing && existing.level !== newLevel) {
      console.log(`[DailyDrill] Invalidating drill for ${userId} on ${localDate} due to level switch to ${newLevel}.`);
      await userDrillsCol.deleteOne({ _id: existing._id });
    }
  } catch (err) {
    console.error('[DailyDrill] Error invalidating daily drill on level change:', err);
  }
}

export async function submitUserDailyDrill(params: {
  userId: string;
  drillId: string;
  selectedOptionId: string;
}): Promise<{
  isCorrect: boolean;
  score: number;
  explanation: string;
  fullScenario: TrainingScenario;
}> {
  const localDate = getUserLocalDate();
  const userDrillsCol = await getCollection('userDailyDrills');
  let userDrill = await userDrillsCol.findOne({ userId: params.userId, date: localDate });

  if (!userDrill) {
    userDrill = await userDrillsCol.findOne({ userId: params.userId, drillId: params.drillId });
  }

  // Find the template
  let template = SEEDED_DAILY_DRILLS.find(d => d.id === params.drillId);
  if (!template && userDrill) {
    template = SEEDED_DAILY_DRILLS.find(d => d.id === userDrill.drillId);
  }

  if (!template && userDrill) {
    template = userDrill.scenario as any;
  }

  if (!template) {
    throw new Error('Daily drill scenario not found');
  }

  const isCorrect = params.selectedOptionId === template.correctOptionId;
  const score = isCorrect ? 95 : 40;
  const now = new Date().toISOString();

  if (userDrill) {
    await userDrillsCol.updateOne(
      { _id: userDrill._id },
      {
        $set: {
          status: 'COMPLETED',
          score,
          completedAt: now,
          selectedOptionId: params.selectedOptionId,
          explanation: template.teachingNote
        }
      }
    );
  }

  // Award trader skill points
  let targetSkillId = 'market_structure';
  if (template.category === 'TRENDING') targetSkillId = 'trend_identification';
  else if (template.category === 'BREAKOUT') targetSkillId = 'breakout_identification';
  else if (template.category === 'RANGING') targetSkillId = 'support_resistance';
  else if (template.category === 'REVERSAL') targetSkillId = 'market_structure';
  else if (template.category === 'MISTAKE_LAB') targetSkillId = 'risk_management';

  await updateTraderSkill(params.userId, targetSkillId, isCorrect ? 10 : 3, `Completed daily drill "${template.title}" with score ${score}/100.`);

  // Record in userTrainingProgress for 100% preservation
  const progressCol = await getCollection('userTrainingProgress');
  await progressCol.updateOne(
    { userId: params.userId, scenarioId: template.id },
    {
      $set: {
        userId: params.userId,
        scenarioId: template.id,
        level: template.level,
        isCorrect,
        processScore: score,
        awardedSkillPoints: isCorrect ? 10 : 3,
        completedAt: now
      }
    },
    { upsert: true }
  );

  return {
    isCorrect,
    score,
    explanation: template.teachingNote,
    fullScenario: {
      ...template,
      hiddenFutureCandles: template.hiddenFutureCandles
    } as any
  };
}

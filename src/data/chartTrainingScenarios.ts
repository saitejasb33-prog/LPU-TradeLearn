import type { TrainingScenario, Candle } from '../types/index.ts';
import { getValidatedScenarios } from '../utils/questionValidator.ts';

// Helper to build a candle sequence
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

const RAW_SEEDED_SCENARIOS: TrainingScenario[] = [
  {
    id: 'sc_beg_candle_basics',
    title: 'Candlestick Basics: Bullish Hammer Reversal',
    level: 'BEGINNER',
    skill: 'CANDLESTICK_BASICS',
    difficultyLevel: 1,
    category: 'REVERSAL',
    subCategory: 'Candlestick Basics',
    difficulty: 'BEGINNER',
    description: 'After a multi-candle decline, price touches a key support zone and prints a long lower shadow with a small body near the top of the range.',
    symbol: 'NIFTY 50',
    timeframe: '5m',
    visibleCandles: generateCandleRun(22400, [-10, -12, -8, -14, -6, 2], baseTime),
    hiddenFutureCandles: generateCandleRun(22352, [14, 18, 12, 16, 20], baseTime + 6 * 5 * 60 * 1000),
    questionPrompt: 'What does this candlestick with a long bottom shadow (Hammer) signal at support?',
    options: [
      {
            "id": "opt_1",
            "label": "Buyers strongly rejected lower prices, absorbing supply and signaling potential upward bounce",
            "explanation": "Correct. Long lower wick proves sellers pushed price down, but aggressive buyers absorbed supply and closed near the high."
      },
      {
            "id": "opt_2",
            "label": "Sellers remain in complete dominance; expect continuation of the downward trend",
            "explanation": "Incorrect. The long lower shadow proves sellers were unable to keep price down."
      },
      {
            "id": "opt_3",
            "label": "Neutral indecision candle requiring no attention until price makes a 100-point move",
            "explanation": "Incorrect. A hammer at support is an active rejection signal, not pure indecision."
      },
      {
            "id": "opt_4",
            "label": "Immediate signal to place a market short order with stop loss at the low",
            "explanation": "Incorrect. Shorting into a long lower wick at support has negative expectancy."
      }
],
    correctOptionId: 'opt_1',
    idealAction: 'BUY',
    invalidationPrice: 22340,
    idealEntryPrice: 22354,
    idealStopPrice: 22338,
    idealTargetPrice: 22390,
    teachingNote: 'A hammer candle reveals intense buying pressure defending a lower boundary.'
  },
  {
    id: 'sc_beg_bearish_engulfing',
    title: 'Candlestick Basics: Bearish Engulfing Rejection',
    level: 'BEGINNER',
    skill: 'CANDLESTICK_BASICS',
    difficultyLevel: 1,
    category: 'REVERSAL',
    subCategory: 'Candlestick Basics',
    difficulty: 'BEGINNER',
    description: 'Price pushes to a session high, then a large red candle completely engulfs the prior green candle body.',
    symbol: 'BANKNIFTY',
    timeframe: '5m',
    visibleCandles: generateCandleRun(48200, [15, 20, 18, 12, -35], baseTime),
    hiddenFutureCandles: generateCandleRun(48230, [-25, -30, -20, 10, -35], baseTime + 5 * 5 * 60 * 1000),
    questionPrompt: 'What does the large red candle completely engulfing the prior green candle indicate?',
    options: [
      {
            "id": "opt_1",
            "label": "Bullish continuation: Buyers are creating liquidity for a higher rally",
            "explanation": "Incorrect. A red body engulfing the prior green body indicates sudden seller dominance."
      },
      {
            "id": "opt_2",
            "label": "Bearish Engulfing: Sellers completely overwhelmed the buyers and established control",
            "explanation": "Correct. When supply completely swallows previous demand, a downward reversal is probable."
      },
      {
            "id": "opt_3",
            "label": "Low volatility consolidation with zero directional edge",
            "explanation": "Incorrect. Engulfing candles represent high-volatility directional displacement."
      },
      {
            "id": "opt_4",
            "label": "A buy signal because the stock is now temporarily cheaper",
            "explanation": "Incorrect. Buying into an aggressive engulfing candle catches a falling knife."
      }
],
    correctOptionId: 'opt_2',
    idealAction: 'SELL',
    invalidationPrice: 48270,
    idealEntryPrice: 48225,
    idealStopPrice: 48275,
    idealTargetPrice: 48140,
    teachingNote: 'A bearish engulfing candle shows a decisive momentum shift from buyers to aggressive sellers.'
  },
  {
    id: 'sc_beg_swing_high_low',
    title: 'Market Structure: Swing Highs and Swing Lows',
    level: 'BEGINNER',
    skill: 'MARKET_STRUCTURE',
    difficultyLevel: 1,
    category: 'TRENDING',
    subCategory: 'Swing Pivots',
    difficulty: 'BEGINNER',
    description: 'Learn to pinpoint peak turning points (Swing Highs) and trough turning points (Swing Lows) across price cycles.',
    symbol: 'RELIANCE',
    timeframe: '5m',
    visibleCandles: generateCandleRun(2940, [8, 12, 14, -10, -8, 15, 18, -12], baseTime),
    hiddenFutureCandles: generateCandleRun(2977, [16, 20, 14, 18], baseTime + 8 * 5 * 60 * 1000),
    questionPrompt: 'How do you objectively identify a valid Swing High pivot on this chart?',
    options: [
      {
            "id": "opt_1",
            "label": "Any single green candle that appears in the first hour of trading",
            "explanation": "Incorrect. Pivots are structural extremes, not timed candles."
      },
      {
            "id": "opt_2",
            "label": "A peak candle flanked by lower highs on both its left and right sides",
            "explanation": "Correct. A swing high is a local structural high point flanked by lower highs."
      },
      {
            "id": "opt_3",
            "label": "The candle with the highest volume regardless of its high price",
            "explanation": "Incorrect. Volume does not define price peak coordinates."
      },
      {
            "id": "opt_4",
            "label": "The opening price of the daily market session",
            "explanation": "Incorrect. The open is a static price, not a swing high."
      }
],
    correctOptionId: 'opt_2',
    idealAction: 'BUY',
    invalidationPrice: 2950,
    idealEntryPrice: 2975,
    idealStopPrice: 2948,
    idealTargetPrice: 3010,
    teachingNote: 'Identifying swing pivots is the foundation for reading all market structure.'
  },
  {
    id: 'sc_beg_hh_hl_trend',
    title: 'Trend Identification: Higher Highs and Higher Lows',
    level: 'BEGINNER',
    skill: 'TREND_IDENTIFICATION',
    difficultyLevel: 1,
    category: 'TRENDING',
    subCategory: 'Uptrend Structure',
    difficulty: 'BEGINNER',
    description: 'Price advances from ₹2,400 to ₹2,480 forming distinct rising peaks and rising troughs.',
    symbol: 'INFY',
    timeframe: '15m',
    visibleCandles: generateCandleRun(1500, [10, 15, -6, 18, -8, 22], baseTime),
    hiddenFutureCandles: generateCandleRun(1551, [-8, 25, 20, 15], baseTime + 6 * 5 * 60 * 1000),
    questionPrompt: 'Which structural price pattern confirms an active uptrend?',
    options: [
      {
            "id": "opt_1",
            "label": "Consecutive Lower Lows accompanied by falling volume",
            "explanation": "Incorrect. Lower Lows characterize a downtrend."
      },
      {
            "id": "opt_2",
            "label": "Horizontal consolidation confined strictly within a 5-point range",
            "explanation": "Incorrect. That defines a sideways market."
      },
      {
            "id": "opt_3",
            "label": "A sequential series of Higher Highs (HH) and Higher Lows (HL)",
            "explanation": "Correct. Rising peaks and rising troughs are the definition of an uptrend."
      },
      {
            "id": "opt_4",
            "label": "Alternating green and red candles with identical closing prices",
            "explanation": "Incorrect. Alternating colors without price displacement is noise."
      }
],
    correctOptionId: 'opt_3',
    idealAction: 'BUY',
    invalidationPrice: 1530,
    idealEntryPrice: 1545,
    idealStopPrice: 1532,
    idealTargetPrice: 1585,
    teachingNote: 'An uptrend is validated when each pullback terminates above the prior low.'
  },
  {
    id: 'sc_beg_lh_ll_downtrend',
    title: 'Trend Identification: Lower Highs and Lower Lows',
    level: 'BEGINNER',
    skill: 'TREND_IDENTIFICATION',
    difficultyLevel: 1,
    category: 'TRENDING',
    subCategory: 'Downtrend Structure',
    difficulty: 'BEGINNER',
    description: 'Price continually rolls over, with each rally failing below the prior peak and each selloff breaching the prior trough.',
    symbol: 'TCS',
    timeframe: '15m',
    visibleCandles: generateCandleRun(4100, [-15, -20, 10, -25, 8, -30], baseTime),
    hiddenFutureCandles: generateCandleRun(4028, [12, -35, -25, -20], baseTime + 6 * 5 * 60 * 1000),
    questionPrompt: 'How should a disciplined trader interpret a market making Lower Highs and Lower Lows?',
    options: [
      {
            "id": "opt_1",
            "label": "A dominant Downtrend: Prioritize short setups or await structural trend reversal",
            "explanation": "Correct. Trading in alignment with the downtrend provides positive expectancy."
      },
      {
            "id": "opt_2",
            "label": "An aggressive buying opportunity because price is on a steep discount",
            "explanation": "Incorrect. Buying into Lower Lows without reversal confirmation catches falling knives."
      },
      {
            "id": "opt_3",
            "label": "A sign that market volatility has vanished permanently",
            "explanation": "Incorrect. Lower lows indicate high downward momentum."
      },
      {
            "id": "opt_4",
            "label": "A neutral equilibrium market where stop losses are unnecessary",
            "explanation": "Incorrect. Trending markets require disciplined stops."
      }
],
    correctOptionId: 'opt_1',
    idealAction: 'SELL',
    invalidationPrice: 4060,
    idealEntryPrice: 4035,
    idealStopPrice: 4062,
    idealTargetPrice: 3960,
    teachingNote: 'Never fight a downtrend. Wait for price to print a higher low before considering longs.'
  },
  {
    id: 'sc_beg_support_floor',
    title: 'Support Basics: The Institutional Demand Floor',
    level: 'BEGINNER',
    skill: 'SUPPORT_RESISTANCE',
    difficultyLevel: 1,
    category: 'TRENDING',
    subCategory: 'Support Zones',
    difficulty: 'BEGINNER',
    description: 'Price declines to ₹47,200 on three separate occasions and bounces vigorously each time.',
    symbol: 'BANKNIFTY',
    timeframe: '15m',
    visibleCandles: generateCandleRun(47350, [-40, -50, 45, -42, 48, -45], baseTime),
    hiddenFutureCandles: generateCandleRun(47266, [60, 75, 50, 80], baseTime + 6 * 5 * 60 * 1000),
    questionPrompt: 'Why does the ₹47,200 level repeatedly halt the downward price decline?',
    options: [
      {
            "id": "opt_1",
            "label": "Brokers automatically disable sell orders whenever price touches an even round number",
            "explanation": "Incorrect. Exchanges accept all valid orders."
      },
      {
            "id": "opt_2",
            "label": "Concentrated buying interest (Demand) at this price floor absorbs incoming sell supply",
            "explanation": "Correct. Support represents a price zone where institutional buyers perceive value."
      },
      {
            "id": "opt_3",
            "label": "Trading volume drops to exactly zero, freezing the chart",
            "explanation": "Incorrect. Support bounces often feature high volume absorption."
      },
      {
            "id": "opt_4",
            "label": "Sellers have agreed to stop trading until the next morning",
            "explanation": "Incorrect. Buyers simply overwhelm selling pressure."
      }
],
    correctOptionId: 'opt_2',
    idealAction: 'BUY',
    invalidationPrice: 47160,
    idealEntryPrice: 47215,
    idealStopPrice: 47170,
    idealTargetPrice: 47390,
    teachingNote: 'Support is a zone of buyer interest, not an invisible magic line.'
  },
  {
    id: 'sc_beg_resistance_ceiling',
    title: 'Resistance Basics: The Overhead Supply Ceiling',
    level: 'BEGINNER',
    skill: 'SUPPORT_RESISTANCE',
    difficultyLevel: 1,
    category: 'TRENDING',
    subCategory: 'Resistance Zones',
    difficulty: 'BEGINNER',
    description: 'Rallies into the ₹22,600 zone are met with heavy selling wicks, turning price down each time.',
    symbol: 'NIFTY 50',
    timeframe: '5m',
    visibleCandles: generateCandleRun(22520, [25, 30, -20, 28, -25, 26, -28], baseTime),
    hiddenFutureCandles: generateCandleRun(22586, [-35, -40, -30, -25], baseTime + 7 * 5 * 60 * 1000),
    questionPrompt: 'What is the primary risk of buying directly into an established overhead resistance ceiling?',
    options: [
      {
            "id": "opt_1",
            "label": "High probability of price rejection as concentrated supply overwhelms buyer momentum",
            "explanation": "Correct. Buying into resistance offers poor risk-to-reward because sellers defend the ceiling."
      },
      {
            "id": "opt_2",
            "label": "Guaranteed automatic execution at the day's absolute lowest price",
            "explanation": "Incorrect. Buying into resistance fills at the top."
      },
      {
            "id": "opt_3",
            "label": "Your broker will cancel your trading license",
            "explanation": "Incorrect. It is a strategic error, not a legal violation."
      },
      {
            "id": "opt_4",
            "label": "Resistance levels always guarantee a 50% market collapse",
            "explanation": "Incorrect. Resistance can eventually break out; but buying into it is low edge."
      }
],
    correctOptionId: 'opt_1',
    idealAction: 'SELL',
    invalidationPrice: 22620,
    idealEntryPrice: 22590,
    idealStopPrice: 22615,
    idealTargetPrice: 22510,
    teachingNote: 'Buy near support, sell near resistance. Never chase a green candle right into overhead supply.'
  },
  {
    id: 'sc_beg_basic_breakout',
    title: 'Breakout Basics: Decisive Resistance Piercing',
    level: 'BEGINNER',
    skill: 'BREAKOUT_IDENTIFICATION',
    difficultyLevel: 2,
    category: 'BREAKOUT',
    subCategory: 'Resistance Breakout',
    difficulty: 'BEGINNER',
    description: 'After consolidating tightly below ₹1,800, a wide-range green candle closes decisively above ₹1,800 on surging volume.',
    symbol: 'HDFCBANK',
    timeframe: '15m',
    visibleCandles: generateCandleRun(1780, [5, -4, 6, -3, 4, 18], baseTime),
    hiddenFutureCandles: generateCandleRun(1806, [12, 16, 14, 20], baseTime + 6 * 5 * 60 * 1000),
    questionPrompt: 'What confirms that this breakout above ₹1,800 is legitimate rather than a wick trap?',
    options: [
      {
            "id": "opt_1",
            "label": "The candle body closes firmly above resistance with volume expansion well above average",
            "explanation": "Correct. A strong candle body close paired with high volume confirms institutional demand absorption."
      },
      {
            "id": "opt_2",
            "label": "A thin wick pokes above \u20b91,800 by 1 tick while the body closes back below",
            "explanation": "Incorrect. That describes a false breakout / liquidity trap."
      },
      {
            "id": "opt_3",
            "label": "Volume drops to near zero as price crosses the level",
            "explanation": "Incorrect. Low volume breakouts are vulnerable to failure."
      },
      {
            "id": "opt_4",
            "label": "The stock has zero open short interest remaining",
            "explanation": "Incorrect. Breakouts occur with active short covering."
      }
],
    correctOptionId: 'opt_1',
    idealAction: 'BUY',
    invalidationPrice: 1792,
    idealEntryPrice: 1808,
    idealStopPrice: 1794,
    idealTargetPrice: 1845,
    teachingNote: 'Always wait for the candle to close to confirm a breakout above resistance.'
  },
  {
    id: 'sc_beg_basic_retest',
    title: 'Retest Basics: Broken Resistance Becomes New Support',
    level: 'BEGINNER',
    skill: 'RETEST_IDENTIFICATION',
    difficultyLevel: 2,
    category: 'BREAKOUT',
    subCategory: 'Breakout + Retest',
    difficulty: 'BEGINNER',
    description: 'After breaking ₹47,800, price pulls back calmly to ₹47,805 on low volume and prints a small green bounce candle.',
    symbol: 'BANKNIFTY',
    timeframe: '5m',
    visibleCandles: generateCandleRun(47750, [20, 25, 30, -15, -10, 8], baseTime),
    hiddenFutureCandles: generateCandleRun(47808, [22, 35, 40, -15, 45], baseTime + 6 * 5 * 60 * 1000),
    questionPrompt: 'What is the strategic value of waiting for the retest after a resistance breakout?',
    options: [
      {
            "id": "opt_1",
            "label": "It guarantees that the trade can never suffer a loss under any circumstances",
            "explanation": "Incorrect. No setup has 100% win rate."
      },
      {
            "id": "opt_2",
            "label": "It tests whether prior resistance now acts as support, offering a high-probability entry with tight risk",
            "explanation": "Correct. Polarity change (resistance turning to support) offers asymmetric risk-reward."
      },
      {
            "id": "opt_3",
            "label": "It allows other traders to buy ahead of you at higher prices",
            "explanation": "Incorrect. Retest traders enter at better prices."
      },
      {
            "id": "opt_4",
            "label": "It confirms that the stock will move sideways for the rest of the month",
            "explanation": "Incorrect. Retests precede trend continuation."
      }
],
    correctOptionId: 'opt_2',
    idealAction: 'BUY',
    invalidationPrice: 47780,
    idealEntryPrice: 47810,
    idealStopPrice: 47780,
    idealTargetPrice: 47920,
    teachingNote: 'Retests offer much better risk-reward than chasing the initial green breakout candle.'
  },
  {
    id: 'sc_beg_risk_reward_calc',
    title: 'Risk Management: 1:2 Minimum Risk-to-Reward Ratio',
    level: 'BEGINNER',
    skill: 'RISK_MANAGEMENT',
    difficultyLevel: 2,
    category: 'MISTAKE_LAB',
    subCategory: 'Risk / Reward',
    difficulty: 'BEGINNER',
    description: 'You plan to buy at ₹2,000. Your logical stop loss is at ₹1,990 (Risk = ₹10). Target is at ₹2,025 (Reward = ₹25).',
    symbol: 'RELIANCE',
    timeframe: '15m',
    visibleCandles: generateCandleRun(1980, [5, 8, -4, 6, 8, -3], baseTime),
    hiddenFutureCandles: generateCandleRun(2000, [8, 12, 10, 15], baseTime + 6 * 5 * 60 * 1000),
    questionPrompt: 'What is the Risk-to-Reward (R:R) ratio of this trade setup?',
    options: [
      {
            "id": "opt_1",
            "label": "1 : 0.5 \u2014 Risking \u20b92 to make \u20b91",
            "explanation": "Incorrect calculation."
      },
      {
            "id": "opt_2",
            "label": "1 : 1.0 \u2014 Breakeven risk profile",
            "explanation": "Incorrect calculation."
      },
      {
            "id": "opt_3",
            "label": "1 : 2.5 \u2014 Asymmetric setup where potential reward is 2.5x the defined risk",
            "explanation": "Correct. Risk is \u20b910 and reward is \u20b925, yielding a healthy 1:2.5 ratio."
      },
      {
            "id": "opt_4",
            "label": "5 : 1 \u2014 Extreme downside risk with minimal upside",
            "explanation": "Incorrect. Reward exceeds risk."
      }
],
    correctOptionId: 'opt_3',
    idealAction: 'BUY',
    invalidationPrice: 1988,
    idealEntryPrice: 2000,
    idealStopPrice: 1990,
    idealTargetPrice: 2025,
    teachingNote: 'Only take setups offering at least 1:2 R:R so you remain profitable even with a 50% win rate.'
  },
  {
    id: 'sc_int_multi_timeframe',
    title: 'Multi-Timeframe Structure: 1H Trend vs 15m Execution',
    level: 'INTERMEDIATE',
    skill: 'MULTI_TIMEFRAME_ANALYSIS',
    difficultyLevel: 3,
    category: 'TRENDING',
    subCategory: 'Multi-Timeframe Confluence',
    difficulty: 'INTERMEDIATE',
    description: 'Higher Timeframe (1H) is in a strong uptrend above 50 EMA. 15m chart just completed a healthy 3-candle pullback to prior resistance-turned-support.',
    symbol: 'NIFTY 50',
    timeframe: '15m',
    visibleCandles: generateCandleRun(22500, [15, 20, 18, -10, -8, 5], baseTime),
    hiddenFutureCandles: generateCandleRun(22540, [18, 24, 16, 22, 28], baseTime + 6 * 5 * 60 * 1000),
    questionPrompt: 'How should an intermediate trader synthesize the 1H macro trend with the 15m pullback?',
    options: [
      {
            "id": "opt_1",
            "label": "Short the 15m pullback immediately expecting the 1H trend to reverse",
            "explanation": "Incorrect. Counter-trend trading without reversal structure is a frequent intermediate mistake."
      },
      {
            "id": "opt_2",
            "label": "Align with 1H trend: Buy the 15m pullback at structural support with stop below the 15m swing low",
            "explanation": "Correct. Trading in the direction of the higher timeframe trend dramatically boosts win rate and expectancy."
      },
      {
            "id": "opt_3",
            "label": "Wait until price breaks below the 1H 200 EMA before placing any buy orders",
            "explanation": "Incorrect. Price below 200 EMA would indicate trend breakdown, not pullback continuation."
      },
      {
            "id": "opt_4",
            "label": "Ignore higher timeframes and trade solely based on 1-minute stochastic crossovers",
            "explanation": "Incorrect. Lower timeframes without macro context generate false whipsaws."
      }
],
    correctOptionId: 'opt_2',
    idealAction: 'BUY',
    invalidationPrice: 22515,
    idealEntryPrice: 22542,
    idealStopPrice: 22518,
    idealTargetPrice: 22610,
    teachingNote: 'Higher timeframes dictate market bias; lower timeframes provide precise entry execution.'
  },
  {
    id: 'sc_int_breakout_vs_fakeout',
    title: 'Breakout vs False Breakout: Volume & Candle Context',
    level: 'INTERMEDIATE',
    skill: 'BREAKOUT_RETEST',
    difficultyLevel: 3,
    category: 'BREAKOUT',
    subCategory: 'Breakout Quality',
    difficulty: 'INTERMEDIATE',
    description: 'Price breaks out above key resistance with below-average volume and prints an immediate doji followed by a red candle closing back inside the range.',
    symbol: 'BANKNIFTY',
    timeframe: '15m',
    visibleCandles: generateCandleRun(48000, [25, 30, -15, 40, -50], baseTime),
    hiddenFutureCandles: generateCandleRun(48030, [-35, -45, -20, -55], baseTime + 5 * 5 * 60 * 1000),
    questionPrompt: 'What does low breakout volume followed by an immediate close back inside the range indicate?',
    options: [
      {
            "id": "opt_1",
            "label": "False Breakout (Bull Trap): Lack of institutional participation; buyers are now trapped",
            "explanation": "Correct. Closing back inside the range after poking above resistance signals trapped buyers and high probability downward reversal."
      },
      {
            "id": "opt_2",
            "label": "Ultra-bullish confirmation signal: Buy aggressively with market orders",
            "explanation": "Incorrect. Closing back inside range is a clear failure of the breakout."
      },
      {
            "id": "opt_3",
            "label": "Healthy consolidation that guarantees an immediate 500-point upward surge",
            "explanation": "Incorrect. A failure back inside range is bearish, not healthy."
      },
      {
            "id": "opt_4",
            "label": "Indication that all market participants have exited their positions simultaneously",
            "explanation": "Incorrect. Active trapped volume is fighting inside the range."
      }
],
    correctOptionId: 'opt_1',
    idealAction: 'SELL',
    invalidationPrice: 48090,
    idealEntryPrice: 48020,
    idealStopPrice: 48095,
    idealTargetPrice: 47860,
    teachingNote: 'When a breakout fails to hold and falls back into the range, look to trade in the direction of the trap.'
  },
  {
    id: 'sc_int_retest_quality',
    title: 'Retest Quality: Shallow Low Volume vs Heavy Supply Flood',
    level: 'INTERMEDIATE',
    skill: 'RETEST_QUALITY',
    difficultyLevel: 3,
    category: 'BREAKOUT',
    subCategory: 'Retest Quality',
    difficulty: 'INTERMEDIATE',
    description: 'After a legitimate breakout, price pulls back to the retest level with tiny, low-volume candles (shallow correction) rather than aggressive impulsive selling.',
    symbol: 'RELIANCE',
    timeframe: '15m',
    visibleCandles: generateCandleRun(2980, [18, 22, 16, -5, -4, -3, 6], baseTime),
    hiddenFutureCandles: generateCandleRun(3030, [15, 20, 18, 25], baseTime + 7 * 5 * 60 * 1000),
    questionPrompt: 'Why is low volume on a pullback to a breakout level considered high quality?',
    options: [
      {
            "id": "opt_1",
            "label": "Low volume proves that the stock has zero institutional interest and will delist",
            "explanation": "Incorrect. Low volume pullbacks in uptrends are bullish signs of supply exhaustion."
      },
      {
            "id": "opt_2",
            "label": "It signals that buyers have exhausted all purchasing power and cannot buy more",
            "explanation": "Incorrect. Buyers wait for value at the retest."
      },
      {
            "id": "opt_3",
            "label": "It demonstrates absence of aggressive selling pressure; sellers are unwilling to dump shares at lower prices",
            "explanation": "Correct. Shrinking volume on pullbacks indicates lack of active supply, setting up continuation."
      },
      {
            "id": "opt_4",
            "label": "Volume on pullbacks has zero correlation with future price movement",
            "explanation": "Incorrect. Volume-price analysis is foundational to reading supply and demand."
      }
],
    correctOptionId: 'opt_3',
    idealAction: 'BUY',
    invalidationPrice: 3010,
    idealEntryPrice: 3032,
    idealStopPrice: 3008,
    idealTargetPrice: 3090,
    teachingNote: 'A healthy pullback occurs on shrinking volume, demonstrating absence of active supply.'
  },
  {
    id: 'sc_int_ema_dynamic_support',
    title: 'Dynamic Support: Riding 20 & 50 EMA Continuation',
    level: 'INTERMEDIATE',
    skill: 'TREND_CONTINUATION',
    difficultyLevel: 3,
    category: 'TRENDING',
    subCategory: 'Dynamic Moving Averages',
    difficulty: 'INTERMEDIATE',
    description: 'In an active uptrend, price pulls back to the rising 20 EMA, prints a bullish pinbar, and holds above the 50 EMA baseline.',
    symbol: 'TCS',
    timeframe: '5m',
    visibleCandles: generateCandleRun(3980, [8, 12, 10, -6, -5, 4], baseTime),
    hiddenFutureCandles: generateCandleRun(4003, [12, 16, 14, 20], baseTime + 6 * 5 * 60 * 1000),
    questionPrompt: 'How should an intermediate trader treat price testing the rising 20 EMA in an established trend?',
    options: [
      {
            "id": "opt_1",
            "label": "Short immediately because moving averages represent impenetrable overhead walls",
            "explanation": "Incorrect. In an uptrend, moving averages act as dynamic support below price."
      },
      {
            "id": "opt_2",
            "label": "As dynamic support: Look for bullish confirmation candles to enter trend continuation with tight risk",
            "explanation": "Correct. 20 EMA acts as dynamic support in strong institutional trends."
      },
      {
            "id": "opt_3",
            "label": "Wait until price falls 10% below the 20 EMA before considering any action",
            "explanation": "Incorrect. Waiting for deep breakdown misses trend continuation."
      },
      {
            "id": "opt_4",
            "label": "Switch to counter-trend trading because moving averages always trigger reversals",
            "explanation": "Incorrect. Moving averages follow and support the dominant trend."
      }
],
    correctOptionId: 'opt_2',
    idealAction: 'BUY',
    invalidationPrice: 3990,
    idealEntryPrice: 4005,
    idealStopPrice: 3988,
    idealTargetPrice: 4045,
    teachingNote: 'Dynamic EMAs provide trailing value areas in trending market regimes.'
  },
  {
    id: 'sc_int_momentum_divergence',
    title: 'Momentum Divergence: Spotting Exhaustion at Highs',
    level: 'INTERMEDIATE',
    skill: 'MOMENTUM_ANALYSIS',
    difficultyLevel: 3,
    category: 'REVERSAL',
    subCategory: 'RSI Divergence',
    difficulty: 'INTERMEDIATE',
    description: 'Price prints a Higher High on the 15m chart, but RSI (14) prints a decisively Lower High, accompanied by shrinking buying volume.',
    symbol: 'INFY',
    timeframe: '15m',
    visibleCandles: generateCandleRun(1580, [12, 16, -10, 18, 14, -8], baseTime),
    hiddenFutureCandles: generateCandleRun(1622, [-15, -20, -18, -22], baseTime + 6 * 5 * 60 * 1000),
    questionPrompt: 'What does a Higher High in price paired with a Lower High in RSI (Regular Bearish Divergence) indicate?',
    options: [
      {
            "id": "opt_1",
            "label": "The uptrend is gaining infinite acceleration; double your position size",
            "explanation": "Incorrect. Lower RSI highs indicate decaying velocity."
      },
      {
            "id": "opt_2",
            "label": "A technical calculation malfunction by the charting service",
            "explanation": "Incorrect. Momentum divergence is a standard mathematical property."
      },
      {
            "id": "opt_3",
            "label": "Momentum exhaustion: Price pushed higher on weaker buying velocity, warning of impending pullback or reversal",
            "explanation": "Correct. Bearish divergence shows buyers are struggling to maintain upward momentum."
      },
      {
            "id": "opt_4",
            "label": "Proof that volume has permanently departed the equity market",
            "explanation": "Incorrect. Divergence reflects momentum rate of change, not zero market volume."
      }
],
    correctOptionId: 'opt_3',
    idealAction: 'SELL',
    invalidationPrice: 1635,
    idealEntryPrice: 1620,
    idealStopPrice: 1636,
    idealTargetPrice: 1570,
    teachingNote: 'Divergence is an early warning of momentum exhaustion, not a standalone trigger.'
  },
  {
    id: 'sc_int_volatility_squeeze',
    title: 'Volatility Contraction / Squeeze Before Expansion',
    level: 'INTERMEDIATE',
    skill: 'VOLATILITY_ANALYSIS',
    difficultyLevel: 3,
    category: 'BREAKOUT',
    subCategory: 'Volatility Squeeze',
    difficulty: 'INTERMEDIATE',
    description: 'Candle ranges compress dramatically over 8 consecutive periods inside Bollinger Bands that have squeezed to historic narrow widths.',
    symbol: 'NIFTY 50',
    timeframe: '15m',
    visibleCandles: generateCandleRun(22450, [6, -4, 3, -2, 2, -1, 1], baseTime),
    hiddenFutureCandles: generateCandleRun(22455, [25, 35, 40, 30], baseTime + 7 * 5 * 60 * 1000),
    questionPrompt: 'What typically follows an extended period of extreme volatility contraction?',
    options: [
      {
            "id": "opt_1",
            "label": "Permanent continuation of zero-range candles for the next 3 months",
            "explanation": "Incorrect. Volatility is cyclical: contraction always leads to expansion."
      },
      {
            "id": "opt_2",
            "label": "An explosive volatility expansion / directional breakout as energy is released",
            "explanation": "Correct. Markets alternate between contraction and expansion cycles."
      },
      {
            "id": "opt_3",
            "label": "An immediate exchange trading halt due to low volatility",
            "explanation": "Incorrect. Consolidation is standard market behavior."
      },
      {
            "id": "opt_4",
            "label": "An automatic 50% dividend payout by all constituent companies",
            "explanation": "Incorrect."
      }
],
    correctOptionId: 'opt_2',
    idealAction: 'BUY',
    invalidationPrice: 22435,
    idealEntryPrice: 22460,
    idealStopPrice: 22438,
    idealTargetPrice: 22560,
    teachingNote: 'Contraction leads to expansion. Prepare for explosive moves when bands squeeze tightly.'
  },
  {
    id: 'sc_int_sr_strength',
    title: 'Support & Resistance Strength: Frequency of Touches',
    level: 'INTERMEDIATE',
    skill: 'SUPPORT_RESISTANCE',
    difficultyLevel: 3,
    category: 'MISTAKE_LAB',
    subCategory: 'SR Reliability',
    difficulty: 'INTERMEDIATE',
    description: 'A horizontal resistance level at ₹2,500 has been tested 5 times within the last 4 trading hours, with pullbacks becoming increasingly shallow.',
    symbol: 'RELIANCE',
    timeframe: '5m',
    visibleCandles: generateCandleRun(2480, [15, -12, 14, -8, 10, -4, 6], baseTime),
    hiddenFutureCandles: generateCandleRun(2505, [18, 22, 16, 20], baseTime + 7 * 5 * 60 * 1000),
    questionPrompt: 'How does repeated testing of a resistance level with increasingly shallow pullbacks affect its strength?',
    options: [
      {
            "id": "opt_1",
            "label": "The resistance becomes infinitely stronger with each touch and will never break",
            "explanation": "Incorrect. Repeated touches consume limit orders, weakening the level."
      },
      {
            "id": "opt_2",
            "label": "The level is weakening because sellers are exhausted and buyers are buying at higher levels, signaling an impending breakout",
            "explanation": "Correct. Ascending swing lows into resistance signal aggressive accumulation and imminent breakout."
      },
      {
            "id": "opt_3",
            "label": "The level loses its meaning because technical analysis only works on the first touch",
            "explanation": "Incorrect. Structure evolution provides clear directional clues."
      },
      {
            "id": "opt_4",
            "label": "It guarantees that the stock price will drop to \u20b90 immediately",
            "explanation": "Incorrect. Ascending triangle structure is heavily bullish."
      }
],
    correctOptionId: 'opt_2',
    idealAction: 'BUY',
    invalidationPrice: 2490,
    idealEntryPrice: 2504,
    idealStopPrice: 2492,
    idealTargetPrice: 2550,
    teachingNote: 'Repeated touches consume resting limit orders like an axe chopping wood.'
  },
  {
    id: 'sc_int_entry_confirmation',
    title: 'Entry Confirmation: Limit Order vs Rejection Candle Close',
    level: 'INTERMEDIATE',
    skill: 'EXECUTION_QUALITY',
    difficultyLevel: 3,
    category: 'BREAKOUT',
    subCategory: 'Entry Timing',
    difficulty: 'INTERMEDIATE',
    description: 'Price reaches a major support zone. One trader places a blind limit order; another trader waits for a 5m bullish pinbar to close before entering.',
    symbol: 'BANKNIFTY',
    timeframe: '5m',
    visibleCandles: generateCandleRun(48100, [-20, -25, -18, 5, 12], baseTime),
    hiddenFutureCandles: generateCandleRun(48054, [22, 28, 35, 20], baseTime + 5 * 5 * 60 * 1000),
    questionPrompt: 'What is the primary advantage of waiting for confirmation (candle close) over placing a blind limit order at support?',
    options: [
      {
            "id": "opt_1",
            "label": "Blind limit orders are illegal under exchange guidelines",
            "explanation": "Incorrect. Limit orders are completely legal."
      },
      {
            "id": "opt_2",
            "label": "Confirmation proves that buyers are actively defending the level, reducing the risk of catching a falling knife",
            "explanation": "Correct. Waiting for confirmation proves real-time demand presence before capital is risked."
      },
      {
            "id": "opt_3",
            "label": "Confirmation guarantees that the trade will yield a 100% win rate",
            "explanation": "Incorrect. No strategy guarantees 100% wins."
      },
      {
            "id": "opt_4",
            "label": "Confirmation allows you to execute trades with zero broker fees",
            "explanation": "Incorrect."
      }
],
    correctOptionId: 'opt_2',
    idealAction: 'BUY',
    invalidationPrice: 48020,
    idealEntryPrice: 48060,
    idealStopPrice: 48025,
    idealTargetPrice: 48180,
    teachingNote: 'Confirmation sacrifices a few ticks of entry price in exchange for significantly higher probability.'
  },
  {
    id: 'sc_int_trailing_stop',
    title: 'Trailing Stop Loss: Structural Pivots vs Fixed Points',
    level: 'INTERMEDIATE',
    skill: 'TRADE_MANAGEMENT',
    difficultyLevel: 3,
    category: 'TRENDING',
    subCategory: 'Trailing Stop Protocols',
    difficulty: 'INTERMEDIATE',
    description: 'You are in a profitable long trade on NIFTY that has gained 80 points. Price is printing Higher Highs and Higher Lows on the 15m chart.',
    symbol: 'NIFTY 50',
    timeframe: '15m',
    visibleCandles: generateCandleRun(22300, [15, 20, -8, 25, -10, 28], baseTime),
    hiddenFutureCandles: generateCandleRun(22370, [18, 22, 15, 20], baseTime + 6 * 5 * 60 * 1000),
    questionPrompt: 'How should an intermediate trader systematically trail their stop loss in a trending market?',
    options: [
      {
            "id": "opt_1",
            "label": "Move stop loss up 1 point every 30 seconds regardless of chart structure",
            "explanation": "Incorrect. Arbitrary time trailing chokes normal trade breathing room."
      },
      {
            "id": "opt_2",
            "label": "Remove the stop loss completely because the trade is already in profit",
            "explanation": "Incorrect. Removing stops exposes accumulated profits to sudden reversal."
      },
      {
            "id": "opt_3",
            "label": "Trail the stop loss behind each confirmed Higher Low structural pivot as price advances",
            "explanation": "Correct. Structural trailing respects market auction rhythm and lets trends run."
      },
      {
            "id": "opt_4",
            "label": "Keep the stop loss at original entry price indefinitely until the market closes",
            "explanation": "Incorrect. Fails to protect accumulated open gains."
      }
],
    correctOptionId: 'opt_3',
    idealAction: 'BUY',
    invalidationPrice: 22320,
    idealEntryPrice: 22375,
    idealStopPrice: 22335,
    idealTargetPrice: 22460,
    teachingNote: 'Trail stops behind market structure, never behind arbitrary dollar or tick numbers.'
  },
  {
    id: 'sc_int_market_regime',
    title: 'Market Regime Detection: Trending vs Range-Bound',
    level: 'INTERMEDIATE',
    skill: 'REGIME_DETECTION',
    difficultyLevel: 3,
    category: 'TRENDING',
    subCategory: 'Regime Classification',
    difficulty: 'INTERMEDIATE',
    description: '20 EMA is flat, ADX is below 15, and price is oscillating cleanly between ₹48,000 and ₹48,300 with overlapping candles.',
    symbol: 'BANKNIFTY',
    timeframe: '15m',
    visibleCandles: generateCandleRun(48100, [30, -35, 40, -42, 38, -36], baseTime),
    hiddenFutureCandles: generateCandleRun(48095, [25, -30, 20, -25], baseTime + 6 * 5 * 60 * 1000),
    questionPrompt: 'How must your trading strategy adapt when the market regime is classified as Range-Bound?',
    options: [
      {
            "id": "opt_1",
            "label": "Treat every breakout as a massive multi-day trend and buy the high",
            "explanation": "Incorrect. In ranges, breakouts fail 80% of the time."
      },
      {
            "id": "opt_2",
            "label": "Fade the extremes: Sell near range ceiling, buy near range floor, and take quicker profits",
            "explanation": "Correct. Mean-reversion tactics dominate in sideways market regimes."
      },
      {
            "id": "opt_3",
            "label": "Double your position size because sideways markets have zero risk",
            "explanation": "Incorrect. Whipsaws in ranges can chop capital rapidly."
      },
      {
            "id": "opt_4",
            "label": "Disable all indicators and only trade penny stocks",
            "explanation": "Incorrect."
      }
],
    correctOptionId: 'opt_2',
    idealAction: 'SELL',
    invalidationPrice: 48330,
    idealEntryPrice: 48285,
    idealStopPrice: 48335,
    idealTargetPrice: 48040,
    teachingNote: 'Match your strategy to the regime: trend-follow in trends, mean-revert in ranges.'
  },
  {
    id: 'sc_adv_liquidity_sweep_bull_trap',
    title: 'Liquidity Sweep & Bull Trap at Multi-Week Highs',
    level: 'ADVANCED',
    skill: 'LIQUIDITY_ENGINEERING',
    difficultyLevel: 4,
    category: 'REVERSAL',
    subCategory: 'Liquidity Sweep',
    difficulty: 'ADVANCED',
    description: 'Price pushes 15 points above a major swing high, triggers resting Buy Stops, then immediately prints a bearish engulfing candle closing back inside the range.',
    symbol: 'NIFTY 50',
    timeframe: '15m',
    visibleCandles: generateCandleRun(22600, [18, 22, 15, 25, -45], baseTime),
    hiddenFutureCandles: generateCandleRun(22635, [-25, -35, -40, -30], baseTime + 5 * 5 * 60 * 1000),
    questionPrompt: 'How does an advanced institutional trader exploit an executed Buy-Side Liquidity Sweep?',
    options: [
      {
            "id": "opt_1",
            "label": "Buy aggressively because price broke the multi-week high",
            "explanation": "Incorrect. Buying into a failed sweep results in being trapped at the top."
      },
      {
            "id": "opt_2",
            "label": "Short the reclaim: Enter short as price falls back inside range, with stop above the sweep wick",
            "explanation": "Correct. Trapped breakout buyers become forced sellers, fueling downward momentum."
      },
      {
            "id": "opt_3",
            "label": "Wait until price falls 500 points before taking any action",
            "explanation": "Incorrect. Misses the entire asymmetric trap entry."
      },
      {
            "id": "opt_4",
            "label": "Assume the exchange data feed is corrupted",
            "explanation": "Incorrect. Liquidity sweeps are textbook institutional auction behavior."
      }
],
    correctOptionId: 'opt_2',
    idealAction: 'SELL',
    invalidationPrice: 22690,
    idealEntryPrice: 22630,
    idealStopPrice: 22695,
    idealTargetPrice: 22480,
    teachingNote: 'Liquidity sweeps trap breakout traders and provide fuel for sharp reversals.'
  },
  {
    id: 'sc_adv_bear_trap_spring',
    title: 'Sell-Side Liquidity Sweep: The Wyckoff Spring',
    level: 'ADVANCED',
    skill: 'WYCKOFF_ANALYSIS',
    difficultyLevel: 4,
    category: 'REVERSAL',
    subCategory: 'Wyckoff Spring',
    difficulty: 'ADVANCED',
    description: 'Price pierces a long-standing support floor, sweeps sell stops, and immediately rockets back above the floor on heavy volume (Wyckoff Spring).',
    symbol: 'BANKNIFTY',
    timeframe: '15m',
    visibleCandles: generateCandleRun(47500, [-30, -40, -50, 65, 55], baseTime),
    hiddenFutureCandles: generateCandleRun(47500, [45, 60, 50, 75], baseTime + 5 * 5 * 60 * 1000),
    questionPrompt: 'What confirms the structural validity of a Wyckoff Spring at support?',
    options: [
      {
            "id": "opt_1",
            "label": "Price must stay below support for at least two weeks",
            "explanation": "Incorrect. Prolonged time below support indicates real breakdown, not a spring."
      },
      {
            "id": "opt_2",
            "label": "Rapid recovery: Price pierces the low, triggers sell liquidity, and quickly closes back above the support boundary on strong volume",
            "explanation": "Correct. A spring is a fast liquidity probe that fails to find lower sellers."
      },
      {
            "id": "opt_3",
            "label": "Trading volume drops to zero during the entire spring pattern",
            "explanation": "Incorrect. Volume spikes as stops are triggered and absorbed."
      },
      {
            "id": "opt_4",
            "label": "The Federal Reserve must announce an emergency rate cut",
            "explanation": "Incorrect. Wyckoff price action reflects organic auction mechanics."
      }
],
    correctOptionId: 'opt_2',
    idealAction: 'BUY',
    invalidationPrice: 47360,
    idealEntryPrice: 47480,
    idealStopPrice: 47365,
    idealTargetPrice: 47820,
    teachingNote: 'A spring tests the supply floor; when no sellers follow through, the path of least resistance is up.'
  },
  {
    id: 'sc_adv_htf_orderflow',
    title: 'Higher Timeframe Institutional Order Flow Alignment',
    level: 'ADVANCED',
    skill: 'ORDER_FLOW',
    difficultyLevel: 4,
    category: 'TRENDING',
    subCategory: 'Order Flow Confluence',
    difficulty: 'ADVANCED',
    description: 'Daily chart is in an impulsive mark-up phase. 1-Hour chart forms a bullish Fair Value Gap. 5-minute chart prints an internal CHoCH inside that FVG.',
    symbol: 'RELIANCE',
    timeframe: '5m',
    visibleCandles: generateCandleRun(2960, [-8, -10, 4, 12, 16], baseTime),
    hiddenFutureCandles: generateCandleRun(2974, [14, 18, 22, 20], baseTime + 5 * 5 * 60 * 1000),
    questionPrompt: 'Why is this 3-tier confluence (Daily Trend + 1H FVG + 5m CHoCH) considered an institutional A+ setup?',
    options: [
      {
            "id": "opt_1",
            "label": "It guarantees that the trade can never lose money under any circumstances",
            "explanation": "Incorrect. All trading involves probabilistic risk."
      },
      {
            "id": "opt_2",
            "label": "It aligns macro institutional direction with HTF value mitigation and LTF structural confirmation, maximizing win rate and asymmetric R:R",
            "explanation": "Correct. Top-down alignment across three timeframes pools institutional and execution edge."
      },
      {
            "id": "opt_3",
            "label": "It is required by SEBI before executing derivative orders",
            "explanation": "Incorrect. It is a technical analysis discipline, not regulatory."
      },
      {
            "id": "opt_4",
            "label": "It allows trading without using any stop loss",
            "explanation": "Incorrect. Stop loss discipline is always mandatory."
      }
],
    correctOptionId: 'opt_2',
    idealAction: 'BUY',
    invalidationPrice: 2948,
    idealEntryPrice: 2968,
    idealStopPrice: 2950,
    idealTargetPrice: 3020,
    teachingNote: 'Fractal confluence pools buying pressure across macro, intermediate, and intraday horizons.'
  },
  {
    id: 'sc_adv_volatility_regime_shift',
    title: 'Volatility Regime Shift: Adapting Stop Loss Width',
    level: 'ADVANCED',
    skill: 'RISK_ADAPTATION',
    difficultyLevel: 4,
    category: 'VOLATILITY',
    subCategory: 'ATR Volatility Sizing',
    difficulty: 'ADVANCED',
    description: 'India VIX spikes from 11 to 19 overnight due to global geopolitical events. Average True Range (ATR) doubles across all index charts.',
    symbol: 'NIFTY 50',
    timeframe: '15m',
    visibleCandles: generateCandleRun(22300, [25, -35, 45, -50, 30], baseTime),
    hiddenFutureCandles: generateCandleRun(22315, [-40, 55, -45, 60], baseTime + 5 * 5 * 60 * 1000),
    questionPrompt: 'How must an advanced trader adapt position sizing and stop loss distance when ATR and VIX double?',
    options: [
      {
            "id": "opt_1",
            "label": "Keep stop loss and position size identical to low-volatility days",
            "explanation": "Incorrect. Normal volatility swings will prematurely stop you out."
      },
      {
            "id": "opt_2",
            "label": "Double position size to make twice as much money during high volatility",
            "explanation": "Incorrect. Overleveraging in high volatility leads to catastrophic blowup."
      },
      {
            "id": "opt_3",
            "label": "Widen stop loss to accommodate larger ATR swings, and proportionally reduce share size to keep total Rupee risk <= 1%",
            "explanation": "Correct. Volatility-adjusted sizing maintains identical monetary risk while preventing noise stop-outs."
      },
      {
            "id": "opt_4",
            "label": "Delete stop losses completely until VIX drops below 12",
            "explanation": "Incorrect. Unprotected trading in high VIX is financial suicide."
      }
],
    correctOptionId: 'opt_3',
    idealAction: 'BUY',
    invalidationPrice: 22230,
    idealEntryPrice: 22310,
    idealStopPrice: 22235,
    idealTargetPrice: 22520,
    teachingNote: 'Widen stops with ATR, but reduce position size to keep monetary risk constant.'
  },
  {
    id: 'sc_adv_failed_breakout_absorption',
    title: 'Failed Breakout Absorption & Counter-Expansion',
    level: 'ADVANCED',
    skill: 'ORDER_ABSORPTION',
    difficultyLevel: 4,
    category: 'BREAKOUT',
    subCategory: 'Absorption Failure',
    difficulty: 'ADVANCED',
    description: 'After a breakout above ₹4,000, price fails to find follow-through buying. Volume spikes heavily on a down-candle that sinks back into the consolidation block.',
    symbol: 'TCS',
    timeframe: '15m',
    visibleCandles: generateCandleRun(3980, [15, 20, -5, 12, -35], baseTime),
    hiddenFutureCandles: generateCandleRun(3987, [-20, -30, -25, -35], baseTime + 5 * 5 * 60 * 1000),
    questionPrompt: 'What is the strategic implication of high volume failing to produce upward price progress at a breakout?',
    options: [
      {
            "id": "opt_1",
            "label": "Heavy institutional supply is absorbing all retail market buy orders; prepare for counter-expansion downward",
            "explanation": "Correct. High volume without price progress is the classic footprint of institutional distribution."
      },
      {
            "id": "opt_2",
            "label": "Ultra-bullish confirmation proving the stock will never trade below \u20b94,000 again",
            "explanation": "Incorrect. Re-entering the range confirms breakout failure."
      },
      {
            "id": "opt_3",
            "label": "A signal to hold through any drawdown hoping for a bounce",
            "explanation": "Incorrect. Hope is not a risk protocol."
      },
      {
            "id": "opt_4",
            "label": "A technical glitch in the broker order routing engine",
            "explanation": "Incorrect."
      }
],
    correctOptionId: 'opt_1',
    idealAction: 'SELL',
    invalidationPrice: 4030,
    idealEntryPrice: 3985,
    idealStopPrice: 4032,
    idealTargetPrice: 3890,
    teachingNote: 'Effort versus Result: High volume with no progress reveals massive absorption.'
  },
  {
    id: 'sc_adv_asymmetric_trade_mgmt',
    title: 'Asymmetric Trade Management: Partial Profits & Runners',
    level: 'ADVANCED',
    skill: 'TRADE_MANAGEMENT',
    difficultyLevel: 4,
    category: 'TRENDING',
    subCategory: 'Scaling & Trailing',
    difficulty: 'ADVANCED',
    description: 'You are long 200 shares from ₹1,000 with stop at ₹980 (Risk = ₹20). Price reaches ₹1,040 (+2R).',
    symbol: 'INFY',
    timeframe: '15m',
    visibleCandles: generateCandleRun(998, [10, 15, -6, 18, 5], baseTime),
    hiddenFutureCandles: generateCandleRun(1042, [12, 18, 20, 25], baseTime + 5 * 5 * 60 * 1000),
    questionPrompt: 'What is the optimal trade management action at +2R to achieve asymmetric performance?',
    options: [
      {
            "id": "opt_1",
            "label": "Close 100% of the position and celebrate",
            "explanation": "Incorrect. Closing entirely prevents capturing explosive +5R to +10R trend runners."
      },
      {
            "id": "opt_2",
            "label": "Sell 50% of the position (+2R locked in), move stop on remaining 50% to entry breakeven (\u20b91,000), and trail the runner",
            "explanation": "Correct. Creates a risk-free trade while preserving unlimited upside on the remaining position."
      },
      {
            "id": "opt_3",
            "label": "Double your position size and widen the stop loss to \u20b9900",
            "explanation": "Incorrect. Increasing risk on winning trades violates capital protection."
      },
      {
            "id": "opt_4",
            "label": "Keep full position and leave stop loss at \u20b9980",
            "explanation": "Incorrect. Fails to protect accumulated gains."
      }
],
    correctOptionId: 'opt_2',
    idealAction: 'BUY',
    invalidationPrice: 996,
    idealEntryPrice: 1040,
    idealStopPrice: 1000,
    idealTargetPrice: 1100,
    teachingNote: 'Taking partial profits de-risks the trade psychologically and financially.'
  },
  {
    id: 'sc_adv_regime_position_sizing',
    title: 'Regime-Based Position Sizing: Choppy vs Trending Markets',
    level: 'ADVANCED',
    skill: 'REGIME_SIZING',
    difficultyLevel: 4,
    category: 'VOLATILITY',
    subCategory: 'Regime Capital Allocation',
    difficulty: 'ADVANCED',
    description: 'Market breadth is 50-50, index is trapped inside a multi-day range with low volume, and false breakouts are frequent.',
    symbol: 'BANKNIFTY',
    timeframe: '15m',
    visibleCandles: generateCandleRun(47800, [18, -22, 20, -18, 15, -16], baseTime),
    hiddenFutureCandles: generateCandleRun(47797, [10, -15, 12, -14], baseTime + 6 * 5 * 60 * 1000),
    questionPrompt: 'How should an advanced trader adjust capital allocation during a proven choppy/sideways regime?',
    options: [
      {
            "id": "opt_1",
            "label": "Trade 5x larger size to make up for smaller price moves",
            "explanation": "Incorrect. Oversizing in choppy regimes accelerates account drawdown."
      },
      {
            "id": "opt_2",
            "label": "Scale down risk to 0.5% per trade, take quick profits at range boundaries, and be selective",
            "explanation": "Correct. Preserving capital in hostile regimes ensures you are fully capitalized when trending regimes return."
      },
      {
            "id": "opt_3",
            "label": "Hold positions through multi-day drawdowns without stops",
            "explanation": "Incorrect. Trading without stops is always forbidden."
      },
      {
            "id": "opt_4",
            "label": "Trade only illiquid penny stocks instead",
            "explanation": "Incorrect."
      }
],
    correctOptionId: 'opt_2',
    idealAction: 'SELL',
    invalidationPrice: 47880,
    idealEntryPrice: 47830,
    idealStopPrice: 47885,
    idealTargetPrice: 47680,
    teachingNote: 'Capital preservation in choppy markets is what makes annual outperformance possible.'
  },
  {
    id: 'sc_adv_statistical_expectancy',
    title: 'Quantifying Edge: Expectancy Modeling Across Drawdowns',
    level: 'ADVANCED',
    skill: 'EXPECTANCY_MODELING',
    difficultyLevel: 5,
    category: 'MISTAKE_LAB',
    subCategory: 'Expectancy Math',
    difficulty: 'ADVANCED',
    description: 'Your backtested system has a 42% win rate, average win of +2.6R, and average loss of -1.0R. You experience 5 consecutive losses.',
    symbol: 'NIFTY 50',
    timeframe: '15m',
    visibleCandles: generateCandleRun(22400, [-10, -12, -8, -14, -6], baseTime),
    hiddenFutureCandles: generateCandleRun(22350, [22, 28, 35, 40], baseTime + 5 * 5 * 60 * 1000),
    questionPrompt: 'What is the expected mathematical outcome of this system over 100 trades despite the 5-trade losing streak?',
    options: [
      {
            "id": "opt_1",
            "label": "Guaranteed total bankruptcy because 5 consecutive losses prove the system is broken",
            "explanation": "Incorrect. A 42% win rate system routinely experiences 5-7 consecutive losses as normal distribution."
      },
      {
            "id": "opt_2",
            "label": "Strong positive expectancy: Expectancy = (0.42 \u00d7 2.6R) \u2212 (0.58 \u00d7 1.0R) = +0.512R per trade (+51.2R over 100 trades)",
            "explanation": "Correct. Mathematical expectancy confirms strong long-term profitability despite normal short-term losing streaks."
      },
      {
            "id": "opt_3",
            "label": "A breakeven system that barely covers transaction taxes",
            "explanation": "Incorrect. +0.512R per trade is elite institutional performance."
      },
      {
            "id": "opt_4",
            "label": "Negative expectancy requiring immediate abandonment of technical analysis",
            "explanation": "Incorrect."
      }
],
    correctOptionId: 'opt_2',
    idealAction: 'BUY',
    invalidationPrice: 22330,
    idealEntryPrice: 22355,
    idealStopPrice: 22335,
    idealTargetPrice: 22460,
    teachingNote: 'Think in sets of 100 trades. Individual trade outcomes are random; 100-trade sets reflect true expectancy.'
  },
  {
    id: 'sc_adv_boss_institutional_trap',
    title: 'Master Synthesis: Institutional Trap & FVG Retest',
    level: 'ADVANCED',
    skill: 'MASTER_SYNTHESIS',
    difficultyLevel: 5,
    category: 'REVERSAL',
    subCategory: 'Boss Synthesis',
    difficulty: 'ADVANCED',
    description: 'Bank Nifty sweeps equal highs at 48,500, crashes 250 points, leaves a 15m Fair Value Gap between 48,350 and 48,410, and pulls back into the FVG.',
    symbol: 'BANKNIFTY',
    timeframe: '15m',
    visibleCandles: generateCandleRun(48250, [40, 50, -80, -90, 45], baseTime),
    hiddenFutureCandles: generateCandleRun(48365, [-60, -75, -50, -80], baseTime + 5 * 5 * 60 * 1000),
    questionPrompt: 'Synthesizing Liquidity Sweeps, BOS, and FVGs, what is the institutional execution plan?',
    options: [
      {
            "id": "opt_1",
            "label": "Buy aggressively because price pulled back to 48,365",
            "explanation": "Incorrect. Buying into a confirmed liquidity trap and bearish FVG is counter to institutional order flow."
      },
      {
            "id": "opt_2",
            "label": "Short inside the FVG (48,380-48,410), placing stop loss just above the sweep high (48,515), targeting prior range lows",
            "explanation": "Correct. Textbook institutional execution: liquidity swept, structure broken, entering on mitigation of the imbalance."
      },
      {
            "id": "opt_3",
            "label": "Wait until price breaks 50,000 before deciding",
            "explanation": "Incorrect. Misses the entire high-conviction setup."
      },
      {
            "id": "opt_4",
            "label": "Close your trading account and delete the charts",
            "explanation": "Incorrect."
      }
],
    correctOptionId: 'opt_2',
    idealAction: 'SELL',
    invalidationPrice: 48515,
    idealEntryPrice: 48390,
    idealStopPrice: 48520,
    idealTargetPrice: 47950,
    teachingNote: 'Master synthesis combines liquidity sweep + displacement + FVG mitigation for asymmetric execution.'
  },
  {
    id: 'sc_adv_hidden_future_decision',
    title: 'The Blind Decision: Hidden Candle Execution Under Pressure',
    level: 'ADVANCED',
    skill: 'BLIND_EXECUTION',
    difficultyLevel: 5,
    category: 'BREAKOUT',
    subCategory: 'Execution Under Pressure',
    difficulty: 'ADVANCED',
    description: 'Price tests a major confluence zone (200 EMA + Daily Support + Bullish Engulfing). Future candles are completely hidden. Make your decision.',
    symbol: 'NIFTY 50',
    timeframe: '15m',
    visibleCandles: generateCandleRun(22350, [-15, -20, -10, 8, 22], baseTime),
    hiddenFutureCandles: generateCandleRun(22335, [25, 30, 35, 40], baseTime + 5 * 5 * 60 * 1000),
    questionPrompt: 'Evaluating confluence, market structure, and risk-to-reward under incomplete information, what is your trade execution?',
    options: [
      {
            "id": "opt_1",
            "label": "Short with market order expecting support to fail without any reversal signal",
            "explanation": "Incorrect. Shorting directly into daily 200 EMA support has negative expectancy."
      },
      {
            "id": "opt_2",
            "label": "Buy with stop below the confluence low (22,310) and minimum 1:2.5 target at 22,440",
            "explanation": "Correct. Confluence of Daily support, 200 EMA, and bullish engulfing offers asymmetric R:R."
      },
      {
            "id": "opt_3",
            "label": "Freeze and do nothing because you cannot see future candles",
            "explanation": "Incorrect. Professional trading is about executing probabilities under uncertainty."
      },
      {
            "id": "opt_4",
            "label": "Place both buy and sell orders simultaneously with zero stops",
            "explanation": "Incorrect. Hedging without direction guarantees commission loss."
      }
],
    correctOptionId: 'opt_2',
    idealAction: 'BUY',
    invalidationPrice: 22310,
    idealEntryPrice: 22340,
    idealStopPrice: 22310,
    idealTargetPrice: 22440,
    teachingNote: 'Trading is decision-making under uncertainty. Trust your edge, define risk, and execute without hesitation.'
  }
];

// Fallback scenario guaranteed to pass validation
const FALLBACK_SCENARIO: TrainingScenario = RAW_SEEDED_SCENARIOS[0];

// Export validated scenarios pipeline preventing any broken or invalid questions from reaching the user
export const SEEDED_SCENARIOS: TrainingScenario[] = getValidatedScenarios(
  RAW_SEEDED_SCENARIOS,
  FALLBACK_SCENARIO
);

export const CHART_TRAINING_SCENARIOS = SEEDED_SCENARIOS;

export function getScenariosByLevel(level: string): TrainingScenario[] {
  return SEEDED_SCENARIOS.filter(s => s.level === level);
}

export function getChartTrainingScenarioById(id: string): TrainingScenario | undefined {
  return SEEDED_SCENARIOS.find(s => s.id === id);
}

export function getNextChartTrainingScenario(currentId: string, level?: string): TrainingScenario | undefined {
  const pool = level ? getScenariosByLevel(level) : SEEDED_SCENARIOS;
  const currentIndex = pool.findIndex(s => s.id === currentId);
  if (currentIndex === -1 || currentIndex === pool.length - 1) {
    return pool[0];
  }
  return pool[currentIndex + 1];
}

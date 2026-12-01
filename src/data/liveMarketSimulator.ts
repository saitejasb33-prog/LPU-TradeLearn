import { Candle } from '../types';
import { aggregateCandles } from './timeframeEngine';

export type LivePracticeScenario = 'UPTREND' | 'DOWNTREND' | 'RANGE' | 'BREAKOUT' | 'REVERSAL' | 'RANDOM';
export type PracticeDifficulty = 'EASY' | 'MEDIUM' | 'HARD' | 'EXPERT';
export type PracticeTimeframe = 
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

export type SimulationSpeed = 0.5 | 1 | 2 | 5 | 10 | 25 | 50;

export interface SwingMarker {
  candleIndex: number;
  type: 'HH' | 'HL' | 'LH' | 'LL';
  price: number;
  label: string;
  explanation: string;
  isConfirmed: boolean;
}

export interface PracticeTrade {
  id: string;
  tradeNumber: number;
  side: 'BUY' | 'SELL';
  quantity: number;
  entryPrice: number;
  exitPrice?: number;
  stopLoss?: number;
  takeProfit?: number;
  pnl?: number;
  roi?: number;
  status: 'OPEN' | 'CLOSED';
  exitReason?: 'MANUAL' | 'STOP_LOSS' | 'TAKE_PROFIT';
  scenario: LivePracticeScenario;
  entryTime: string;
  exitTime?: string;
}

/**
 * Seeded Mulberry32 Pseudo-Random Number Generator (PRD Section 17)
 */
export function createPRNG(seed: number) {
  let s = seed >>> 0;
  return function () {
    s = (s + 0x6d2b79f5) | 0;
    let t = Math.imul(s ^ (s >>> 15), 1 | s);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export type MarketBehavior = 'RANDOM' | 'UP_TREND' | 'DOWN_TREND' | 'RANGE' | 'VOLATILE' | 'CUSTOM';
export type CustomTrendBias = 'STRONG_DOWN' | 'DOWN' | 'NEUTRAL' | 'UP' | 'STRONG_UP';
export type CustomVolatility = 'LOW' | 'MEDIUM' | 'HIGH';
export type CustomRegimeType = 'TRENDING' | 'RANGING' | 'MIXED';

export interface PracticeInstrumentConfig {
  id: string;
  symbol: string;
  name: string;
  category: 'Stock' | 'Index';
  label: 'SIMULATED DATA' | 'PRACTICE DATA';
  basePriceRange: {
    min: number;
    max: number;
  };
  lotSize: number;
}

export const PRACTICE_INSTRUMENTS: PracticeInstrumentConfig[] = [
  {
    id: 'SIMULATED_STOCK_A',
    symbol: 'STOCK A (SIMULATED)',
    name: 'Simulated Stock A',
    category: 'Stock',
    label: 'SIMULATED DATA',
    basePriceRange: { min: 80, max: 300 },
    lotSize: 50
  },
  {
    id: 'SIMULATED_STOCK_B',
    symbol: 'STOCK B (SIMULATED)',
    name: 'Simulated Stock B',
    category: 'Stock',
    label: 'SIMULATED DATA',
    basePriceRange: { min: 300, max: 800 },
    lotSize: 25
  },
  {
    id: 'NIFTY_50_SIM',
    symbol: 'NIFTY 50 (SIMULATED)',
    name: 'NIFTY 50 Simulated Index',
    category: 'Index',
    label: 'SIMULATED DATA',
    basePriceRange: { min: 23800, max: 24800 },
    lotSize: 25
  },
  {
    id: 'BANKNIFTY_SIM',
    symbol: 'BANKNIFTY (SIMULATED)',
    name: 'Bank Nifty Simulated Index',
    category: 'Index',
    label: 'SIMULATED DATA',
    basePriceRange: { min: 50500, max: 52500 },
    lotSize: 15
  },
  {
    id: 'RELIANCE_SIM',
    symbol: 'RELIANCE (SIMULATED)',
    name: 'Reliance Simulated Equity',
    category: 'Stock',
    label: 'SIMULATED DATA',
    basePriceRange: { min: 2800, max: 3150 },
    lotSize: 20
  }
];

/**
 * Generates a randomized starting price within the instrument's reference bounds.
 */
export function generateRandomStartingPrice(
  instrument: PracticeInstrumentConfig = PRACTICE_INSTRUMENTS[0],
  rng: () => number = Math.random
): number {
  const { min, max } = instrument.basePriceRange;
  const rawPrice = min + rng() * (max - min);
  return Math.round(rawPrice * 100) / 100;
}

export interface CustomBehaviorSettings {
  trendBias: CustomTrendBias;
  volatility: CustomVolatility;
  regimeType: CustomRegimeType;
}

/**
 * Generates dynamic, connected price delta (PRD V15.0 & V39 User-Controlled Live Market Simulation)
 * Produces unmistakable, sustained price action scaled to the instrument's price level.
 */
export function generateNextPriceTick(
  prevPrice: number,
  regime: LivePracticeScenario,
  difficulty: PracticeDifficulty,
  stepIndex: number,
  behavior: MarketBehavior = 'RANDOM',
  customSettings?: CustomBehaviorSettings,
  rangeCenter?: number
): { newPrice: number; delta: number } {
  const center = rangeCenter && rangeCenter > 0 ? rangeCenter : prevPrice;
  const priceScale = Math.max(1.0, prevPrice);

  // 1. Determine Volatility Multiplier
  let volMult = difficulty === 'EASY' ? 0.90 : difficulty === 'MEDIUM' ? 1.15 : difficulty === 'HARD' ? 1.45 : 1.80;
  let isSurge = Math.random() < 0.16;

  if (behavior === 'VOLATILE') {
    volMult *= 2.8;
    isSurge = Math.random() < 0.35;
  } else if (behavior === 'CUSTOM' && customSettings) {
    if (customSettings.volatility === 'LOW') volMult *= 0.60;
    else if (customSettings.volatility === 'HIGH') volMult *= 2.6;
  }

  // Relative tick magnitude scaled proportionally to price level
  const baseStep = isSurge
    ? Math.max(0.12, (0.0014 + Math.random() * 0.0022) * priceScale) * volMult
    : Math.max(0.04, (0.0004 + Math.random() * 0.0008) * priceScale) * volMult;

  let direction = 1;

  if (behavior === 'UP_TREND') {
    // NET MARKET DIRECTION = UPWARD BIAS (PRD V15.0 Section 5)
    // 75% upward thrust, 25% shallow pullback
    const isPullback = Math.random() < 0.25;
    if (isPullback) {
      direction = -1;
      const delta = Math.round(-1 * Math.max(0.02, baseStep * 0.55) * 100) / 100;
      let newPrice = Math.round((prevPrice + delta) * 100) / 100;
      if (newPrice === prevPrice) newPrice = Math.round((prevPrice - 0.02) * 100) / 100;
      return { newPrice: Math.max(1.0, newPrice), delta: Math.round((newPrice - prevPrice) * 100) / 100 };
    } else {
      direction = 1;
      const delta = Math.round(Math.max(0.04, baseStep) * 100) / 100;
      let newPrice = Math.round((prevPrice + delta) * 100) / 100;
      if (newPrice === prevPrice) newPrice = Math.round((prevPrice + 0.04) * 100) / 100;
      return { newPrice: Math.max(1.0, newPrice), delta: Math.round((newPrice - prevPrice) * 100) / 100 };
    }
  } else if (behavior === 'DOWN_TREND') {
    // NET MARKET DIRECTION = DOWNWARD BIAS (PRD V15.0 Section 6)
    // 75% downward slide, 25% shallow relief bounce
    const isBounce = Math.random() < 0.25;
    if (isBounce) {
      direction = 1;
      const delta = Math.round(Math.max(0.02, baseStep * 0.55) * 100) / 100;
      let newPrice = Math.round((prevPrice + delta) * 100) / 100;
      if (newPrice === prevPrice) newPrice = Math.round((prevPrice + 0.02) * 100) / 100;
      return { newPrice: Math.max(1.0, newPrice), delta: Math.round((newPrice - prevPrice) * 100) / 100 };
    } else {
      direction = -1;
      const delta = Math.round(-1 * Math.max(0.04, baseStep) * 100) / 100;
      let newPrice = Math.round((prevPrice + delta) * 100) / 100;
      if (newPrice === prevPrice) newPrice = Math.round((prevPrice - 0.04) * 100) / 100;
      return { newPrice: Math.max(1.0, newPrice), delta: Math.round((newPrice - prevPrice) * 100) / 100 };
    }
  } else if (behavior === 'RANGE') {
    // DYNAMIC SIDEWAYS RANGE (PRD V15.0 Section 7)
    const rangeBuffer = center * 0.018; // ~1.8% channel around center
    const upperWall = center + rangeBuffer;
    const lowerWall = center - rangeBuffer;
    const triggerDist = rangeBuffer * 0.15;

    if (prevPrice >= upperWall - triggerDist) {
      direction = Math.random() < 0.85 ? -1 : 1;
    } else if (prevPrice <= lowerWall + triggerDist) {
      direction = Math.random() < 0.85 ? 1 : -1;
    } else {
      const wave = Math.floor(stepIndex / 6) % 2;
      direction = wave === 0 ? 1 : -1;
    }
  } else if (behavior === 'VOLATILE') {
    // VIOLENT SWINGS (PRD V15.0 Section 8)
    const wave = Math.floor(stepIndex / 4) % 2;
    direction = wave === 0 ? (Math.random() < 0.7 ? 1 : -1) : (Math.random() < 0.7 ? -1 : 1);
  } else if (behavior === 'CUSTOM' && customSettings) {
    let upProb = 0.5;
    if (customSettings.trendBias === 'STRONG_UP') upProb = 0.85;
    else if (customSettings.trendBias === 'UP') upProb = 0.70;
    else if (customSettings.trendBias === 'NEUTRAL') upProb = 0.50;
    else if (customSettings.trendBias === 'DOWN') upProb = 0.30;
    else if (customSettings.trendBias === 'STRONG_DOWN') upProb = 0.15;

    if (customSettings.regimeType === 'RANGING') {
      const customBuffer = center * 0.018;
      const upper = center + customBuffer;
      const lower = center - customBuffer;
      if (prevPrice >= upper) upProb = 0.15;
      else if (prevPrice <= lower) upProb = 0.85;
    }
    direction = Math.random() < upProb ? 1 : -1;
  } else {
    // RANDOM: Cycles through realistic regimes (PRD V15.0 Section 4)
    const macroRegime = Math.floor(stepIndex / 32) % 4;
    if (macroRegime === 0) {
      direction = Math.random() < 0.70 ? 1 : -1;
    } else if (macroRegime === 1) {
      direction = Math.random() < 0.50 ? 1 : -1;
    } else if (macroRegime === 2) {
      direction = Math.random() < 0.30 ? 1 : -1;
    } else {
      direction = Math.random() < 0.75 ? 1 : -1;
    }
  }

  const delta = Math.round(direction * Math.max(0.02, baseStep) * 100) / 100;
  let newPrice = Math.round((prevPrice + delta) * 100) / 100;
  if (newPrice === prevPrice) {
    const fallbackTick = Math.max(0.02, Math.round(priceScale * 0.0003 * 100) / 100);
    newPrice = Math.round((prevPrice + (direction >= 0 ? fallbackTick : -fallbackTick)) * 100) / 100;
  }

  return {
    newPrice: Math.max(1.0, newPrice),
    delta: Math.round((newPrice - prevPrice) * 100) / 100
  };
}

export interface CompareSwingResult {
  swingKind: 'HIGH' | 'LOW';
  prevIndex: number;
  newIndex: number;
  prevPrice: number;
  newPrice: number;
  correctAnswer: 'HH' | 'HL' | 'LH' | 'LL';
  explanation: string;
}

/**
 * Finds the two latest swing peaks or troughs in the visible candles for the AI Coach
 */
export function findLatestSwingsToCompare(candles: Candle[], preferKind?: 'HIGH' | 'LOW'): CompareSwingResult | null {
  if (!candles || candles.length < 6) return null;

  const swingHighs: { index: number; price: number }[] = [];
  const swingLows: { index: number; price: number }[] = [];

  // Identify local extrema with 2-candle window on either side
  for (let i = 2; i < candles.length - 2; i++) {
    const c = candles[i];
    const prev2 = candles[i - 2];
    const prev1 = candles[i - 1];
    const next1 = candles[i + 1];
    const next2 = candles[i + 2];

    if (c.high >= prev2.high && c.high >= prev1.high && c.high >= next1.high && c.high >= next2.high) {
      swingHighs.push({ index: i, price: c.high });
    }
    if (c.low <= prev2.low && c.low <= prev1.low && c.low <= next1.low && c.low <= next2.low) {
      swingLows.push({ index: i, price: c.low });
    }
  }

  const kind = preferKind || (swingHighs.length >= 2 ? 'HIGH' : 'LOW');

  if (kind === 'HIGH' && swingHighs.length >= 2) {
    const prev = swingHighs[swingHighs.length - 2];
    const curr = swingHighs[swingHighs.length - 1];
    const isHigher = curr.price > prev.price;
    const answer = isHigher ? 'HH' : 'LH';
    return {
      swingKind: 'HIGH',
      prevIndex: prev.index,
      newIndex: curr.index,
      prevPrice: prev.price,
      newPrice: curr.price,
      correctAnswer: answer,
      explanation: isHigher
        ? `Peak #${curr.index + 1} (₹${curr.price.toFixed(2)}) is HIGHER than Peak #${prev.index + 1} (₹${prev.price.toFixed(2)}). That makes it a Higher High (HH)!`
        : `Peak #${curr.index + 1} (₹${curr.price.toFixed(2)}) is LOWER than Peak #${prev.index + 1} (₹${prev.price.toFixed(2)}). That makes it a Lower High (LH)!`
    };
  }

  if (swingLows.length >= 2) {
    const prev = swingLows[swingLows.length - 2];
    const curr = swingLows[swingLows.length - 1];
    const isHigher = curr.price > prev.price;
    const answer = isHigher ? 'HL' : 'LL';
    return {
      swingKind: 'LOW',
      prevIndex: prev.index,
      newIndex: curr.index,
      prevPrice: prev.price,
      newPrice: curr.price,
      correctAnswer: answer,
      explanation: isHigher
        ? `Trough #${curr.index + 1} (₹${curr.price.toFixed(2)}) is HIGHER than Trough #${prev.index + 1} (₹${prev.price.toFixed(2)}). That makes it a Higher Low (HL)!`
        : `Trough #${curr.index + 1} (₹${curr.price.toFixed(2)}) is LOWER than Trough #${prev.index + 1} (₹${prev.price.toFixed(2)}). That makes it a Lower Low (LL)!`
    };
  }

  return null;
}

/**
 * Generates an underlying 1-minute base market stream and aggregates it mathematically (PRD V13.0 Section 4 & 7)
 */
export function generateScenarioEnvironment(params: {
  scenario: LivePracticeScenario;
  difficulty: PracticeDifficulty;
  timeframe: PracticeTimeframe;
  seed: number;
  basePrice?: number;
  baseCandleCount?: number;
}) {
  const { 
    scenario, 
    difficulty, 
    timeframe, 
    seed, 
    basePrice = generateRandomStartingPrice(PRACTICE_INSTRUMENTS[0]), 
    baseCandleCount = 240 
  } = params;
  const rng = createPRNG(seed);

  // Resolve random scenario
  const effectiveScenario: LivePracticeScenario = scenario === 'RANDOM'
    ? (['UPTREND', 'DOWNTREND', 'RANGE', 'BREAKOUT', 'REVERSAL'] as const)[Math.floor(rng() * 5)]
    : scenario;

  const base1mCandles: Candle[] = [];
  let currentPrice = basePrice;
  const now = Date.now();
  const oneMinMs = 60 * 1000;

  for (let i = 0; i < baseCandleCount; i++) {
    const progress = i / baseCandleCount;
    let bias = 0;

    if (effectiveScenario === 'UPTREND') {
      const cycle = i % 8;
      bias = cycle <= 2 ? -0.35 : 0.7;
    } else if (effectiveScenario === 'DOWNTREND') {
      const cycle = i % 8;
      bias = cycle <= 2 ? 0.35 : -0.7;
    } else if (effectiveScenario === 'RANGE') {
      const sine = Math.sin(progress * Math.PI * 8);
      bias = -sine * 0.75;
    } else if (effectiveScenario === 'BREAKOUT') {
      bias = progress < 0.55 ? (rng() - 0.5) * 0.25 : 0.88;
    } else if (effectiveScenario === 'REVERSAL') {
      bias = progress < 0.45 ? 0.65 : progress < 0.55 ? -0.1 : -0.8;
    }

    const priceScale = Math.max(1.0, currentPrice);
    const relStep = (0.0006 + rng() * 0.0016) * priceScale;
    const step = relStep * (bias + (rng() - 0.5) * 0.6);
    const open = Math.round(currentPrice * 100) / 100;
    const close = Math.max(1.0, Math.round((open + step) * 100) / 100);
    const upperWick = rng() * 0.0012 * priceScale;
    const lowerWick = rng() * 0.0012 * priceScale;
    const high = Math.round((Math.max(open, close) + upperWick) * 100) / 100;
    const low = Math.max(0.5, Math.round((Math.min(open, close) - lowerWick) * 100) / 100);
    const volume = Math.floor(rng() * 35000) + 8000;
    const time = new Date(now - (baseCandleCount - i) * oneMinMs).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });

    base1mCandles.push({
      time,
      open,
      high,
      low,
      close,
      volume
    });

    currentPrice = close;
  }

  // Anchor historical candles so the final candle seamlessly lands on the target basePrice (PRD V39 Section 8 & 14)
  if (base1mCandles.length > 0) {
    const finalClose = base1mCandles[base1mCandles.length - 1].close;
    const shift = Math.round((basePrice - finalClose) * 100) / 100;
    for (const c of base1mCandles) {
      c.open = Math.round((c.open + shift) * 100) / 100;
      c.high = Math.round((c.high + shift) * 100) / 100;
      c.low = Math.max(0.5, Math.round((c.low + shift) * 100) / 100);
      c.close = Math.round((c.close + shift) * 100) / 100;
    }
    base1mCandles[base1mCandles.length - 1].close = basePrice;
    currentPrice = basePrice;
  }

  // Mathematically aggregate to selected timeframe
  const candles = aggregatePracticeTimeframe(base1mCandles, timeframe);

  // Detect Swing Points on the aggregated series
  const swings = detectSwings(candles, effectiveScenario);

  return {
    base1mCandles,
    candles,
    effectiveScenario,
    swings,
    endingPrice: currentPrice
  };
}

export interface PracticeSessionState {
  sessionId: string;
  seed: number;
  instrument: PracticeInstrumentConfig;
  startingPrice: number;
  currentPrice: number;
  candles: Candle[];
  base1mCandles: Candle[];
  swings: SwingMarker[];
  marketBehavior: MarketBehavior;
  volatility: PracticeDifficulty;
}

/**
 * Authoritative factory function for a new Live Practice Session (PRD V39 Section 14)
 */
export function createPracticeSession(params?: {
  instrument?: PracticeInstrumentConfig;
  scenario?: LivePracticeScenario;
  difficulty?: PracticeDifficulty;
  timeframe?: PracticeTimeframe;
  seed?: number;
  userStartingPrice?: number;
}): PracticeSessionState {
  const instrument = params?.instrument || PRACTICE_INSTRUMENTS[0];
  const seed = params?.seed ?? (Math.floor(Math.random() * 900000) + 100000);
  const scenario = params?.scenario || 'RANDOM';
  const difficulty = params?.difficulty || 'MEDIUM';
  const timeframe = params?.timeframe || '5m';

  const rng = createPRNG(seed);
  const startingPrice = params?.userStartingPrice ?? generateRandomStartingPrice(instrument, rng);

  const env = generateScenarioEnvironment({
    scenario,
    difficulty,
    timeframe,
    seed,
    basePrice: startingPrice,
    baseCandleCount: 240
  });

  const base1m = env.base1mCandles;
  const last1m = base1m[base1m.length - 1];
  const activeCurrentPrice = last1m ? last1m.close : startingPrice;

  return {
    sessionId: `session_${seed}_${Date.now()}`,
    seed,
    instrument,
    startingPrice: activeCurrentPrice,
    currentPrice: activeCurrentPrice,
    candles: env.candles,
    base1mCandles: env.base1mCandles,
    swings: env.swings,
    marketBehavior: 'RANDOM',
    volatility: difficulty
  };
}

/**
 * Aggregates 1-minute base candles to any practice timeframe using standard OHLCV rules (PRD Section 4)
 */
export function aggregatePracticeTimeframe(base1mCandles: Candle[], timeframe: PracticeTimeframe): Candle[] {
  return aggregateCandles(base1mCandles, timeframe as any);
}

/**
 * Identifies local peaks and troughs in the series and tags them as HH, HL, LH, LL
 */
export function detectSwings(candles: Candle[], scenario: LivePracticeScenario): SwingMarker[] {
  const swings: SwingMarker[] = [];
  const lookback = 3;

  for (let i = lookback; i < candles.length - lookback; i++) {
    const currentHigh = candles[i].high;
    const currentLow = candles[i].low;

    let isPeak = true;
    let isTrough = true;

    for (let j = i - lookback; j <= i + lookback; j++) {
      if (j === i) continue;
      if (candles[j].high >= currentHigh) isPeak = false;
      if (candles[j].low <= currentLow) isTrough = false;
    }

    if (isPeak) {
      const prevPeak = swings.filter(s => s.type === 'HH' || s.type === 'LH').pop();
      let type: 'HH' | 'LH' = 'HH';
      let explanation = `New swing high formed at ₹${currentHigh.toFixed(2)}.`;

      if (prevPeak) {
        if (currentHigh > prevPeak.price) {
          type = 'HH';
          explanation = `Higher High (HH): This high (₹${currentHigh.toFixed(2)}) is higher than the previous high (₹${prevPeak.price.toFixed(2)}).`;
        } else {
          type = 'LH';
          explanation = `Lower High (LH): This high (₹${currentHigh.toFixed(2)}) stopped below the previous high (₹${prevPeak.price.toFixed(2)}), signaling weakness.`;
        }
      } else {
        type = scenario === 'DOWNTREND' ? 'LH' : 'HH';
      }

      swings.push({
        candleIndex: i,
        type,
        price: currentHigh,
        label: type,
        explanation,
        isConfirmed: true
      });
    } else if (isTrough) {
      const prevTrough = swings.filter(s => s.type === 'HL' || s.type === 'LL').pop();
      let type: 'HL' | 'LL' = 'HL';
      let explanation = `New swing low formed at ₹${currentLow.toFixed(2)}.`;

      if (prevTrough) {
        if (currentLow > prevTrough.price) {
          type = 'HL';
          explanation = `Higher Low (HL): Buyers defended higher at ₹${currentLow.toFixed(2)} compared to the old low (₹${prevTrough.price.toFixed(2)}).`;
        } else {
          type = 'LL';
          explanation = `Lower Low (LL): Price broke below the previous low (₹${prevTrough.price.toFixed(2)}) to reach ₹${currentLow.toFixed(2)}, continuing bearish flow.`;
        }
      } else {
        type = scenario === 'DOWNTREND' ? 'LL' : 'HL';
      }

      swings.push({
        candleIndex: i,
        type,
        price: currentLow,
        label: type,
        explanation,
        isConfirmed: true
      });
    }
  }

  return swings;
}

/**
 * Starts a new forming candle continuing from the exact previous close (PRD Section 5)
 */
export function startNewCandle(prevCandle: Candle, timeframeLabel: string = '00:00'): Candle {
  return {
    time: timeframeLabel,
    open: prevCandle.close,
    high: prevCandle.close,
    low: prevCandle.close,
    close: prevCandle.close,
    volume: 80
  };
}

export function getTimeframeMinutes(tf: PracticeTimeframe): number {
  switch (tf) {
    case '1m': return 1;
    case '2m': return 2;
    case '3m': return 3;
    case '5m': return 5;
    case '10m': return 10;
    case '15m': return 15;
    case '30m': return 30;
    case '45m': return 45;
    case '1H': return 60;
    case '2H': return 120;
    case '4H': return 240;
    case '6H': return 360;
    case '12H': return 720;
    case '1D': return 1440;
    case '1W': return 10080;
    case '1M': return 43200;
    default: return 5;
  }
}

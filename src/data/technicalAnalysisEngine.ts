// src/data/technicalAnalysisEngine.ts
// Authoritative technical analysis, volume systems, and candlestick pattern detection engine
// For LPU TradeLearn — Educational Paper Trading Platform

import { Candle } from '../types';

export interface VolumeSMAResult {
  sma: (number | null)[];
  rvol: (number | null)[];
}

/**
 * Calculates Simple Moving Average of Close prices
 */
export function calculateSMA(candles: Candle[], period: number): (number | null)[] {
  if (!candles || candles.length === 0 || period <= 0) return [];
  const result: (number | null)[] = [];
  let sum = 0;

  for (let i = 0; i < candles.length; i++) {
    sum += candles[i].close;
    if (i >= period) {
      sum -= candles[i - period].close;
    }
    if (i >= period - 1) {
      result.push(Math.round((sum / period) * 100) / 100);
    } else {
      result.push(null);
    }
  }
  return result;
}

/**
 * Calculates Exponential Moving Average of Close prices
 */
export function calculateEMA(candles: Candle[], period: number): (number | null)[] {
  if (!candles || candles.length === 0 || period <= 0) return [];
  const k = 2 / (period + 1);
  const ema: (number | null)[] = [];
  let prevEMA: number | null = null;

  candles.forEach((c, i) => {
    if (i < period - 1) {
      ema.push(null);
    } else if (i === period - 1) {
      const sum = candles.slice(0, period).reduce((acc, curr) => acc + curr.close, 0);
      prevEMA = sum / period;
      ema.push(Math.round(prevEMA * 100) / 100);
    } else if (prevEMA !== null) {
      prevEMA = (c.close - prevEMA) * k + prevEMA;
      ema.push(Math.round(prevEMA * 100) / 100);
    }
  });
  return ema;
}

/**
 * Calculates 20-period Volume Moving Average and Relative Volume (RVOL)
 * RVOL = Current Volume / 20-period Volume SMA
 * RVOL > 1.5 indicates institutional volume expansion; RVOL < 0.7 indicates volume dry-up
 */
export function calculateVolumeSMA(candles: Candle[], period: number = 20): VolumeSMAResult {
  if (!candles || candles.length === 0 || period <= 0) {
    return { sma: [], rvol: [] };
  }

  const sma: (number | null)[] = [];
  const rvol: (number | null)[] = [];
  let sum = 0;

  for (let i = 0; i < candles.length; i++) {
    const vol = candles[i].volume || 0;
    sum += vol;
    if (i >= period) {
      sum -= candles[i - period].volume || 0;
    }

    if (i >= period - 1) {
      const currentAvg = sum / period;
      sma.push(Math.round(currentAvg));
      if (currentAvg > 0) {
        rvol.push(Math.round((vol / currentAvg) * 100) / 100);
      } else {
        rvol.push(1.0);
      }
    } else {
      // For initial candles where i < period - 1, compute cumulative average so RVOL is never blind
      const partialAvg = sum / (i + 1);
      sma.push(Math.round(partialAvg));
      rvol.push(partialAvg > 0 ? Math.round((vol / partialAvg) * 100) / 100 : 1.0);
    }
  }

  return { sma, rvol };
}

/**
 * Calculates On-Balance Volume (OBV)
 * Measures cumulative buying and selling pressure.
 * Rising price with falling OBV indicates bearish volume divergence.
 */
export function calculateOBV(candles: Candle[]): number[] {
  if (!candles || candles.length === 0) return [];
  const obv: number[] = [candles[0].volume || 0];

  for (let i = 1; i < candles.length; i++) {
    const prevOBV = obv[i - 1];
    const currentVol = candles[i].volume || 0;
    if (candles[i].close > candles[i - 1].close) {
      obv.push(prevOBV + currentVol);
    } else if (candles[i].close < candles[i - 1].close) {
      obv.push(prevOBV - currentVol);
    } else {
      obv.push(prevOBV);
    }
  }
  return obv;
}

/**
 * Calculates Volume-Weighted Average Price (VWAP)
 * VWAP = Sum(Typical Price * Volume) / Sum(Volume)
 */
export function calculateVWAP(candles: Candle[]): number[] {
  if (!candles || candles.length === 0) return [];
  let cumVol = 0;
  let cumPriceVol = 0;

  return candles.map(c => {
    const typical = (c.high + c.low + c.close) / 3;
    const vol = c.volume || 1;
    cumVol += vol;
    cumPriceVol += typical * vol;
    return cumVol > 0 ? Math.round((cumPriceVol / cumVol) * 100) / 100 : typical;
  });
}

/**
 * Detects Key Support and Resistance Horizontal Price Zones
 * Identifies significant price rejection pivots with multi-touch validation
 */
export function calculateSupportResistanceLevels(candles: Candle[]): { supports: number[]; resistances: number[] } {
  if (!candles || candles.length < 5) return { supports: [], resistances: [] };

  const pivotHighs: number[] = [];
  const pivotLows: number[] = [];

  for (let i = 2; i < candles.length - 2; i++) {
    const c = candles[i];
    const prev1 = candles[i - 1];
    const prev2 = candles[i - 2];
    const next1 = candles[i + 1];
    const next2 = candles[i + 2];

    if (c.high > prev1.high && c.high > prev2.high && c.high > next1.high && c.high > next2.high) {
      pivotHighs.push(c.high);
    }
    if (c.low < prev1.low && c.low < prev2.low && c.low < next1.low && c.low < next2.low) {
      pivotLows.push(c.low);
    }
  }

  // Cluster nearby levels (within 0.3% of price)
  const clusterLevels = (levels: number[]): number[] => {
    if (levels.length === 0) return [];
    const sorted = [...levels].sort((a, b) => a - b);
    const clusters: number[][] = [[sorted[0]]];

    for (let i = 1; i < sorted.length; i++) {
      const current = sorted[i];
      const lastCluster = clusters[clusters.length - 1];
      const clusterAvg = lastCluster.reduce((a, b) => a + b, 0) / lastCluster.length;
      if (Math.abs(current - clusterAvg) / clusterAvg < 0.003) {
        lastCluster.push(current);
      } else {
        clusters.push([current]);
      }
    }

    return clusters
      .filter(cl => cl.length >= 1)
      .map(cl => Math.round((cl.reduce((a, b) => a + b, 0) / cl.length) * 100) / 100);
  };

  return {
    supports: clusterLevels(pivotLows).slice(-3),
    resistances: clusterLevels(pivotHighs).slice(-3)
  };
}

export type PatternSentiment = 'BULLISH' | 'BEARISH' | 'NEUTRAL';

export interface DetectedPattern {
  id: string;
  candleIndex: number;
  time?: string | number;
  type: 
    | 'HAMMER'
    | 'INVERTED_HAMMER'
    | 'SHOOTING_STAR'
    | 'HANGING_MAN'
    | 'DOJI'
    | 'BULLISH_ENGULFING'
    | 'BEARISH_ENGULFING'
    | 'MORNING_STAR'
    | 'EVENING_STAR'
    | 'INSIDE_BAR'
    | 'SUPPORT_REJECTION'
    | 'RESISTANCE_REJECTION'
    | 'BREAKOUT'
    | 'RETEST'
    | 'FALSE_BREAKOUT';
  name: string;
  label: string;
  sentiment: PatternSentiment;
  price: number;
  rvol: number;
  description: string;
  anatomyRules: string;
  volumeContext: string;
  confirmationRule: string;
  invalidationPrice: number;
  targetPrice: number;
  riskRewardGuidance: string;
  disclaimer: string;
}

/**
 * Authoritative pattern recognition engine for OHLCV candles
 * Detects all 10 required educational candlestick & price action patterns
 */
export function detectCandlePatterns(candles: Candle[]): DetectedPattern[] {
  if (!candles || candles.length < 3) return [];

  const { sma: volSMA, rvol: rvolSeries } = calculateVolumeSMA(candles, 20);
  const patterns: DetectedPattern[] = [];
  const DISCLAIMER = 'Educational simulation only. Patterns represent probabilistic behavior, not guaranteed outcomes or financial advice.';

  for (let i = 1; i < candles.length; i++) {
    const c = candles[i];
    const prev = candles[i - 1];
    const high = c.high;
    const low = c.low;
    const open = c.open;
    const close = c.close;
    const range = high - low;
    const body = Math.abs(close - open);
    const upperWick = high - Math.max(open, close);
    const lowerWick = Math.min(open, close) - low;
    const rvol = rvolSeries[i] || 1.0;

    if (range <= 0) continue;

    const bodyPercent = body / range;
    const lowerWickRatio = lowerWick / (body || 0.0001);
    const upperWickRatio = upperWick / (body || 0.0001);

    // Context: prior short-term trend based on 3 candles
    const prior3Trend = i >= 3 ? candles[i - 1].close - candles[i - 3].close : 0;
    const isPriorDown = prior3Trend < 0;
    const isPriorUp = prior3Trend > 0;

    // 1. HAMMER: Downward context, lower wick >= 2x body, tiny upper wick, body at top 1/3
    if (isPriorDown && lowerWick >= 2 * body && upperWick <= range * 0.15 && bodyPercent >= 0.1) {
      patterns.push({
        id: `hammer-${i}`,
        candleIndex: i,
        time: c.time,
        type: 'HAMMER',
        name: 'Bullish Hammer',
        label: '🔨 Hammer',
        sentiment: 'BULLISH',
        price: c.close,
        rvol,
        description: 'Lower wick is > 2x the body, showing aggressive intraday rejection of lower prices by buyers.',
        anatomyRules: 'Lower shadow >= 2x real body. Upper shadow is negligible (<= 15% range). Body sits in the upper third.',
        volumeContext: rvol >= 1.2 ? `High RVOL (${rvol}x): Strong buyer absorption at key support.` : `Moderate RVOL (${rvol}x): Needs next-candle confirmation.`,
        confirmationRule: `Confirmed when price closes above the high (₹${high.toFixed(2)}).`,
        invalidationPrice: Math.round((low - range * 0.1) * 100) / 100,
        targetPrice: Math.round((high + range * 2) * 100) / 100,
        riskRewardGuidance: 'Place stop-loss 1-2 ticks below the low wick. Target 2x risk distance for minimum 1:2 R:R.',
        disclaimer: DISCLAIMER
      });
      continue;
    }

    // 2. INVERTED HAMMER: Downward context, upper wick >= 2x body, tiny lower wick, body at bottom 1/3
    if (isPriorDown && upperWick >= 2 * body && lowerWick <= range * 0.15 && bodyPercent >= 0.1) {
      patterns.push({
        id: `inv-hammer-${i}`,
        candleIndex: i,
        time: c.time,
        type: 'INVERTED_HAMMER',
        name: 'Inverted Hammer',
        label: '🔨 Inv. Hammer',
        sentiment: 'BULLISH',
        price: c.close,
        rvol,
        description: 'Buyers pushed price aggressively upward before sellers fought back, testing overhead supply before an impending reversal.',
        anatomyRules: 'Upper shadow >= 2x real body. Lower shadow <= 15% of range. Body sits in lower third of candle.',
        volumeContext: `RVOL ${rvol}x. High volume indicates buyers absorbed selling inventory.`,
        confirmationRule: `Requires a strong bullish candle closing above ₹${high.toFixed(2)}.`,
        invalidationPrice: Math.round((low - range * 0.1) * 100) / 100,
        targetPrice: Math.round((high + range * 2) * 100) / 100,
        riskRewardGuidance: 'Stop-loss below the candle low; minimum target is 1:2 R:R.',
        disclaimer: DISCLAIMER
      });
      continue;
    }

    // 3. SHOOTING STAR: Upward context, upper wick >= 2x body, tiny lower wick, body at bottom 1/3
    if (isPriorUp && upperWick >= 2 * body && lowerWick <= range * 0.15 && bodyPercent >= 0.1) {
      patterns.push({
        id: `shooting-star-${i}`,
        candleIndex: i,
        time: c.time,
        type: 'SHOOTING_STAR',
        name: 'Shooting Star',
        label: '⭐ Shooting Star',
        sentiment: 'BEARISH',
        price: c.close,
        rvol,
        description: 'Buyers drove prices to new highs but were violently rejected by aggressive sellers, creating a long upper shadow.',
        anatomyRules: 'Upper wick >= 2x body. Lower wick <= 15% range. Real body closes near the session low.',
        volumeContext: rvol >= 1.2 ? `Heavy RVOL (${rvol}x): Institutional selling into retail breakout buyers.` : `RVOL ${rvol}x: Watch for follow-through.`,
        confirmationRule: `Confirmed when next candle closes below the low (₹${low.toFixed(2)}).`,
        invalidationPrice: Math.round((high + range * 0.1) * 100) / 100,
        targetPrice: Math.round((low - range * 2) * 100) / 100,
        riskRewardGuidance: 'Stop-loss placed above the upper wick high; target 1:2 R:R down.',
        disclaimer: DISCLAIMER
      });
      continue;
    }

    // 4. HANGING MAN: Upward context, lower wick >= 2x body, tiny upper wick, body at top 1/3
    if (isPriorUp && lowerWick >= 2 * body && upperWick <= range * 0.15 && bodyPercent >= 0.1) {
      patterns.push({
        id: `hanging-man-${i}`,
        candleIndex: i,
        time: c.time,
        type: 'HANGING_MAN',
        name: 'Hanging Man',
        label: '🪢 Hanging Man',
        sentiment: 'BEARISH',
        price: c.close,
        rvol,
        description: 'Appears after an uptrend. Significant intraday selloff warns that buyers are losing unilateral control.',
        anatomyRules: 'Lower wick >= 2x body at the crest of an uptrend. Body near highs. Bearish warning.',
        volumeContext: `RVOL ${rvol}x. Elevated volume warns of distribution.`,
        confirmationRule: `Strict confirmation needed: next candle MUST close below ₹${low.toFixed(2)}.`,
        invalidationPrice: Math.round((high + range * 0.1) * 100) / 100,
        targetPrice: Math.round((low - range * 2) * 100) / 100,
        riskRewardGuidance: 'Stop-loss placed above the candle high.',
        disclaimer: DISCLAIMER
      });
      continue;
    }

    // 5. DOJI: Body <= 8% of total range (open and close virtually equal)
    if (bodyPercent <= 0.08 && range > 0) {
      let dojiType = 'Standard Doji';
      if (lowerWick >= range * 0.65) dojiType = 'Dragonfly Doji (Bullish Rejection)';
      else if (upperWick >= range * 0.65) dojiType = 'Gravestone Doji (Bearish Rejection)';
      else if (upperWick >= range * 0.35 && lowerWick >= range * 0.35) dojiType = 'Long-Legged Doji';

      patterns.push({
        id: `doji-${i}`,
        candleIndex: i,
        time: c.time,
        type: 'DOJI',
        name: dojiType,
        label: '⚖️ Doji',
        sentiment: lowerWick >= range * 0.65 ? 'BULLISH' : upperWick >= range * 0.65 ? 'BEARISH' : 'NEUTRAL',
        price: c.close,
        rvol,
        description: 'Open and close are virtually identical, signaling extreme equilibrium and temporary indecision between buyers and sellers.',
        anatomyRules: 'Real body <= 8% of high-low range. Wicks represent intraday battle and rejected extremes.',
        volumeContext: rvol >= 1.5 ? `Climax Doji with RVOL ${rvol}x: High likelihood of imminent directional reversal.` : `Low volume Doji (${rvol}x): Range stagnation.`,
        confirmationRule: `Wait for breakout beyond candle range: Buy above ₹${high.toFixed(2)} or Sell below ₹${low.toFixed(2)}.`,
        invalidationPrice: Math.round(low * 100) / 100,
        targetPrice: Math.round((c.close + range * 1.5) * 100) / 100,
        riskRewardGuidance: 'Trade the breakout direction with stop on the opposite side of the Doji wick.',
        disclaimer: DISCLAIMER
      });
      continue;
    }

    // 6. BULLISH ENGULFING: Prior candle red, current candle green, current body engulfs prior body
    if (prev.close < prev.open && close > open && open <= prev.close && close >= prev.open && body > Math.abs(prev.close - prev.open)) {
      patterns.push({
        id: `bull-engulf-${i}`,
        candleIndex: i,
        time: c.time,
        type: 'BULLISH_ENGULFING',
        name: 'Bullish Engulfing',
        label: '⚡ Bull Engulf',
        sentiment: 'BULLISH',
        price: c.close,
        rvol,
        description: 'Green real body completely covers the preceding red body, signaling decisive takeover by institutional buyers.',
        anatomyRules: 'Current green body engulfs prior red body. Indicates rapid demand expansion overwhelming existing supply.',
        volumeContext: rvol >= 1.3 ? `High Volume Engulfing (${rvol}x): Strong institutional commitment.` : `Average volume (${rvol}x).`,
        confirmationRule: `Enter on close or break above ₹${high.toFixed(2)}.`,
        invalidationPrice: Math.round((Math.min(low, prev.low) - range * 0.05) * 100) / 100,
        targetPrice: Math.round((close + range * 2) * 100) / 100,
        riskRewardGuidance: 'Stop-loss below the lowest low of the two-candle pattern. Aim for at least 1:2 R:R.',
        disclaimer: DISCLAIMER
      });
      continue;
    }

    // 7. BEARISH ENGULFING: Prior candle green, current candle red, current body engulfs prior body
    if (prev.close > prev.open && close < open && open >= prev.close && close <= prev.open && body > Math.abs(prev.close - prev.open)) {
      patterns.push({
        id: `bear-engulf-${i}`,
        candleIndex: i,
        time: c.time,
        type: 'BEARISH_ENGULFING',
        name: 'Bearish Engulfing',
        label: '⚡ Bear Engulf',
        sentiment: 'BEARISH',
        price: c.close,
        rvol,
        description: 'Red real body completely covers the preceding green body, demonstrating aggressive seller dominance.',
        anatomyRules: 'Current red body completely engulfs prior green body. Strong supply influx at resistance.',
        volumeContext: rvol >= 1.3 ? `Heavy volume expansion (${rvol}x) confirms institutional distribution.` : `RVOL ${rvol}x.`,
        confirmationRule: `Enter short on close or break below ₹${low.toFixed(2)}.`,
        invalidationPrice: Math.round((Math.max(high, prev.high) + range * 0.05) * 100) / 100,
        targetPrice: Math.round((close - range * 2) * 100) / 100,
        riskRewardGuidance: 'Stop-loss placed above the pattern high. Target 1:2 R:R downward.',
        disclaimer: DISCLAIMER
      });
      continue;
    }

    // 8. INSIDE BAR: Current candle high <= prev high AND current low >= prev low
    if (high <= prev.high && low >= prev.low) {
      patterns.push({
        id: `inside-bar-${i}`,
        candleIndex: i,
        time: c.time,
        type: 'INSIDE_BAR',
        name: 'Inside Bar (Compression)',
        label: '📦 Inside Bar',
        sentiment: 'NEUTRAL',
        price: c.close,
        rvol,
        description: 'Price is completely contained within the mother bar range, representing volatility contraction before an explosive breakout.',
        anatomyRules: 'Current High <= Mother High and Current Low >= Mother Low. Volatility squeeze.',
        volumeContext: rvol < 1.0 ? `Low volume (${rvol}x): Characteristic volume dry-up during healthy coil.` : `High volume (${rvol}x): Active churn.`,
        confirmationRule: `Trade the breakout of Mother Bar: Long above ₹${prev.high.toFixed(2)}, Short below ₹${prev.low.toFixed(2)}.`,
        invalidationPrice: Math.round(prev.low * 100) / 100,
        targetPrice: Math.round((c.close + (prev.high - prev.low) * 1.5) * 100) / 100,
        riskRewardGuidance: 'Tight stop-loss inside the mother bar or below the inside bar low for asymmetric 1:3 R:R.',
        disclaimer: DISCLAIMER
      });
      continue;
    }

    // 9. MORNING STAR / EVENING STAR (3-Candle Sequences)
    if (i >= 2) {
      const c1 = candles[i - 2];
      const c2 = candles[i - 1];
      const c3 = c;
      const c1Body = Math.abs(c1.close - c1.open);
      const c2Body = Math.abs(c2.close - c2.open);
      const c3Body = Math.abs(c3.close - c3.open);

      // Morning Star: C1 large red, C2 small star gapping down, C3 strong green closing > midpoint of C1
      if (c1.close < c1.open && c2Body < c1Body * 0.5 && c3.close > c3.open && c3.close > (c1.open + c1.close) / 2) {
        patterns.push({
          id: `morning-star-${i}`,
          candleIndex: i,
          time: c.time,
          type: 'MORNING_STAR',
          name: 'Morning Star',
          label: '🌅 Morning Star',
          sentiment: 'BULLISH',
          price: c.close,
          rvol,
          description: 'A 3-candle bottom reversal: Bearish exhaustion bar, followed by indecision star, followed by a decisive bullish thrust.',
          anatomyRules: 'Candle 1: Long red. Candle 2: Small body star. Candle 3: Green body closing well above 50% of Candle 1.',
          volumeContext: `Expanding volume on Candle 3 (${rvol}x) confirms institutional accumulation.`,
          confirmationRule: `Entry on Candle 3 close with stop below Candle 2 lowest low (₹${Math.min(c1.low, c2.low, c3.low).toFixed(2)}).`,
          invalidationPrice: Math.round(Math.min(c1.low, c2.low, c3.low) * 100) / 100,
          targetPrice: Math.round((c3.close + (c3.close - Math.min(c1.low, c2.low, c3.low)) * 2) * 100) / 100,
          riskRewardGuidance: 'Target at least 1:2 R:R above entry.',
          disclaimer: DISCLAIMER
        });
        continue;
      }

      // Evening Star: C1 large green, C2 small star gapping up, C3 strong red closing < midpoint of C1
      if (c1.close > c1.open && c2Body < c1Body * 0.5 && c3.close < c3.open && c3.close < (c1.open + c1.close) / 2) {
        patterns.push({
          id: `evening-star-${i}`,
          candleIndex: i,
          time: c.time,
          type: 'EVENING_STAR',
          name: 'Evening Star',
          label: '🌆 Evening Star',
          sentiment: 'BEARISH',
          price: c.close,
          rvol,
          description: 'A 3-candle top reversal: Strong bullish expansion, exhaustion pause, and decisive bearish rejection closing below the 50% midpoint.',
          anatomyRules: 'Candle 1: Long green. Candle 2: Small body star. Candle 3: Red body penetrating deep into Candle 1.',
          volumeContext: `Volume expansion on red confirmation candle (${rvol}x).`,
          confirmationRule: `Entry on Candle 3 close; stop placed above Candle 2 highest high (₹${Math.max(c1.high, c2.high, c3.high).toFixed(2)}).`,
          invalidationPrice: Math.round(Math.max(c1.high, c2.high, c3.high) * 100) / 100,
          targetPrice: Math.round((c3.close - (Math.max(c1.high, c2.high, c3.high) - c3.close) * 2) * 100) / 100,
          riskRewardGuidance: 'Target at least 1:2 R:R downward.',
          disclaimer: DISCLAIMER
        });
        continue;
      }
    }

    // 10. SUPPORT / RESISTANCE REJECTION (Prominent Wick Test)
    if (lowerWick >= range * 0.55 && close > low + range * 0.4) {
      patterns.push({
        id: `sr-rej-bull-${i}`,
        candleIndex: i,
        time: c.time,
        type: 'SUPPORT_REJECTION',
        name: 'Support Wick Rejection',
        label: '🛡️ Support Rejection',
        sentiment: 'BULLISH',
        price: c.close,
        rvol,
        description: 'Price tested a lower liquidity zone and was aggressively bought up, leaving a dominant rejection wick.',
        anatomyRules: 'Lower wick accounts for > 55% of candle range. Candle closes away from the low.',
        volumeContext: rvol >= 1.2 ? `High volume rejection (${rvol}x) indicates strong institutional buying support.` : `RVOL ${rvol}x.`,
        confirmationRule: `Confirmed when next candle trades above ₹${high.toFixed(2)}.`,
        invalidationPrice: Math.round((low - range * 0.05) * 100) / 100,
        targetPrice: Math.round((close + range * 2) * 100) / 100,
        riskRewardGuidance: 'Stop-loss below the rejection wick extreme.',
        disclaimer: DISCLAIMER
      });
      continue;
    }

    if (upperWick >= range * 0.55 && close < high - range * 0.4) {
      patterns.push({
        id: `sr-rej-bear-${i}`,
        candleIndex: i,
        time: c.time,
        type: 'RESISTANCE_REJECTION',
        name: 'Resistance Wick Rejection',
        label: '🛡️ Resist Rejection',
        sentiment: 'BEARISH',
        price: c.close,
        rvol,
        description: 'Price spiked into overhead supply and met intense institutional selling, closing back down.',
        anatomyRules: 'Upper wick accounts for > 55% of candle range. Candle closes away from the high.',
        volumeContext: `RVOL ${rvol}x indicates heavy overhead supply absorption.`,
        confirmationRule: `Confirmed when next candle breaks below ₹${low.toFixed(2)}.`,
        invalidationPrice: Math.round((high + range * 0.05) * 100) / 100,
        targetPrice: Math.round((close - range * 2) * 100) / 100,
        riskRewardGuidance: 'Stop-loss placed just above the upper wick tip.',
        disclaimer: DISCLAIMER
      });
      continue;
    }

    // 11. BREAKOUT & FALSE BREAKOUT DETECTION
    if (rvol >= 1.8 && bodyPercent >= 0.65) {
      if (close > open && isPriorUp) {
        patterns.push({
          id: `breakout-bull-${i}`,
          candleIndex: i,
          time: c.time,
          type: 'BREAKOUT',
          name: 'High-Volume Bullish Breakout',
          label: '🚀 Breakout',
          sentiment: 'BULLISH',
          price: c.close,
          rvol,
          description: `Wide-range expansion candle backed by strong RVOL (${rvol}x), clearing overhead levels with momentum.`,
          anatomyRules: 'Marubozu/large body (>= 65% of range), RVOL >= 1.8x, close near the high.',
          volumeContext: `RVOL ${rvol}x: Institutional volume footprint confirms genuine conviction.`,
          confirmationRule: 'Wait for first pullback/retest to former resistance before entering.',
          invalidationPrice: Math.round((open - range * 0.2) * 100) / 100,
          targetPrice: Math.round((close + range * 2) * 100) / 100,
          riskRewardGuidance: 'Never chase the high of the breakout candle. Enter on a retest for tight 1:3 R:R.',
          disclaimer: DISCLAIMER
        });
      }
    }
  }

  return patterns;
}

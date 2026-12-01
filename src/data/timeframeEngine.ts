import { Candle, Timeframe } from '../types';

export const TIMEFRAME_MINUTES: Record<Timeframe, number> = {
  '1m': 1,
  '2m': 2,
  '3m': 3,
  '5m': 5,
  '10m': 10,
  '15m': 15,
  '30m': 30,
  '45m': 45,
  '1H': 60,
  '2H': 120,
  '4H': 240,
  '6H': 360,
  '12H': 720,
  '1D': 1440,
  '1W': 10080,
  '1M': 43200
};

export const ALL_TIMEFRAMES: Timeframe[] = [
  '1m',
  '2m',
  '3m',
  '5m',
  '10m',
  '15m',
  '30m',
  '45m',
  '1H',
  '2H',
  '4H',
  '6H',
  '12H',
  '1D',
  '1W',
  '1M'
];

/**
 * Mathematically aggregates 1-minute base candles into any specified timeframe (PRD V10.0 Section 2)
 * OHLCV Standard Rules:
 * - Open = first underlying candle open
 * - High = highest underlying high
 * - Low = lowest underlying low
 * - Close = last underlying candle close
 * - Volume = sum of underlying volume
 * - Time = timestamp of the beginning of the interval
 */
export function aggregateCandles(base1mCandles: Candle[], timeframe: Timeframe): Candle[] {
  if (!base1mCandles || base1mCandles.length === 0) return [];
  if (timeframe === '1m') return base1mCandles;

  const intervalMinutes = TIMEFRAME_MINUTES[timeframe] || 5;
  const aggregated: Candle[] = [];

  // Group 1m candles into chunks of length `intervalMinutes`
  for (let i = 0; i < base1mCandles.length; i += intervalMinutes) {
    const chunk = base1mCandles.slice(i, i + intervalMinutes);
    if (chunk.length === 0) continue;

    const open = chunk[0].open;
    const close = chunk[chunk.length - 1].close;
    let high = -Infinity;
    let low = Infinity;
    let volume = 0;

    for (const c of chunk) {
      if (c.high > high) high = c.high;
      if (c.low < low) low = c.low;
      volume += c.volume || 0;
    }

    aggregated.push({
      time: chunk[0].time,
      open: Math.round(open * 100) / 100,
      high: Math.round(high * 100) / 100,
      low: Math.round(low * 100) / 100,
      close: Math.round(close * 100) / 100,
      volume: Math.round(volume)
    });
  }

  // Ensure we display at least 25 candles even on higher timeframes
  if (aggregated.length < 25 && base1mCandles.length > 0) {
    // If higher timeframe has few candles from raw 1m data, interpolate backwards realistically
    return expandAggregatedSeries(aggregated, timeframe);
  }

  return aggregated;
}

/**
 * Ensures high timeframes (like 1D, 1W) have sufficient historical context for charting
 */
function expandAggregatedSeries(aggregated: Candle[], timeframe: Timeframe): Candle[] {
  if (aggregated.length >= 35) return aggregated;
  
  const result = [...aggregated];
  const targetCount = 45;
  const needed = targetCount - result.length;
  if (needed <= 0) return result;

  let currentPrice = result[0].open;
  const prefixCandles: Candle[] = [];
  const intervalMins = TIMEFRAME_MINUTES[timeframe];

  for (let i = needed; i >= 1; i--) {
    const change = (Math.random() - 0.49) * currentPrice * 0.012;
    const open = currentPrice;
    const close = Math.round((open + change) * 100) / 100;
    const high = Math.round((Math.max(open, close) + Math.random() * currentPrice * 0.008) * 100) / 100;
    const low = Math.round((Math.min(open, close) - Math.random() * currentPrice * 0.008) * 100) / 100;
    const volume = Math.floor(Math.random() * 800000) + 150000;

    prefixCandles.unshift({
      time: `T-${i * intervalMins}m`,
      open,
      high,
      low,
      close,
      volume
    });

    currentPrice = open;
  }

  return [...prefixCandles, ...result];
}

/**
 * Generates initial high-resolution 1-minute historical series
 */
export function generateBase1mSeries(
  basePrice: number,
  count: number = 360,
  volatility: number = 0.0009
): Candle[] {
  const candles: Candle[] = [];
  let currentPrice = basePrice;
  const now = Date.now();
  const oneMinuteMs = 60 * 1000;

  // Simulate market swings (Uptrend with pullbacks, range, and breakout)
  let trendPhase = 0; // 0: Uptrend, 1: Pullback, 2: Consolidation, 3: Expansion

  for (let i = count - 1; i >= 0; i--) {
    const time = new Date(now - i * oneMinuteMs).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    
    // Cycle trend phases every 40-60 minutes
    if (i % 50 === 0) {
      trendPhase = (trendPhase + 1) % 4;
    }

    let drift = 0;
    if (trendPhase === 0) drift = 0.0003; // Bullish drift
    else if (trendPhase === 1) drift = -0.00025; // Pullback drift
    else if (trendPhase === 2) drift = 0; // Tight sideways range
    else if (trendPhase === 3) drift = 0.00045; // Breakout expansion

    const change = (Math.random() - 0.48 + drift) * currentPrice * volatility;
    const open = currentPrice;
    const close = Math.round((open + change) * 100) / 100;
    const upperWick = Math.random() * currentPrice * volatility * 0.6;
    const lowerWick = Math.random() * currentPrice * volatility * 0.6;
    const high = Math.round((Math.max(open, close) + upperWick) * 100) / 100;
    const low = Math.round((Math.min(open, close) - lowerWick) * 100) / 100;
    const volume = Math.floor(Math.random() * 35000) + 8000;

    candles.push({
      time,
      open,
      high,
      low,
      close,
      volume
    });

    currentPrice = close;
  }

  return candles;
}

/**
 * Simulates a single real-time intra-bar price tick on the latest candle (PRD Section 3)
 */
export function simulateIntraBarTick(latestCandle: Candle, volatility: number = 0.0004): Candle {
  const delta = (Math.random() - 0.49) * latestCandle.close * volatility;
  const newClose = Math.round((latestCandle.close + delta) * 100) / 100;
  const newHigh = Math.round(Math.max(latestCandle.high, newClose) * 100) / 100;
  const newLow = Math.round(Math.min(latestCandle.low, newClose) * 100) / 100;
  const newVolume = (latestCandle.volume || 1000) + Math.floor(Math.random() * 400) + 50;

  return {
    ...latestCandle,
    high: newHigh,
    low: newLow,
    close: newClose,
    volume: newVolume
  };
}

/**
 * Appends a fresh 1-minute candle when the interval closes
 */
export function createNext1mCandle(prevCandle: Candle, volatility: number = 0.0008): Candle {
  const open = prevCandle.close;
  const delta = (Math.random() - 0.48) * open * volatility;
  const close = Math.round((open + delta) * 100) / 100;
  const upperWick = Math.random() * open * volatility * 0.6;
  const lowerWick = Math.random() * open * volatility * 0.6;
  const high = Math.round((Math.max(open, close) + upperWick) * 100) / 100;
  const low = Math.round((Math.min(open, close) - lowerWick) * 100) / 100;
  const volume = Math.floor(Math.random() * 25000) + 6000;
  const time = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });

  return {
    time,
    open,
    high,
    low,
    close,
    volume
  };
}

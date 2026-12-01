import { Instrument, Candle } from '../types';

export const INITIAL_INSTRUMENTS: Instrument[] = [
  {
    symbol: 'NIFTY 50',
    name: 'NIFTY 50 Index',
    category: 'Index',
    lastPrice: 24362.50,
    change: 142.30,
    changePercent: 0.59,
    open: 24240.00,
    high: 24410.00,
    low: 24220.10,
    prevClose: 24220.20,
    volume: '18.4M',
    lotSize: 25,
    isWatchlisted: true
  },
  {
    symbol: 'BANKNIFTY',
    name: 'NIFTY Bank Index',
    category: 'Index',
    lastPrice: 51840.75,
    change: 385.20,
    changePercent: 0.75,
    open: 51520.00,
    high: 52020.00,
    low: 51410.50,
    prevClose: 51455.55,
    volume: '12.1M',
    lotSize: 15,
    isWatchlisted: true
  },
  {
    symbol: 'FINNIFTY',
    name: 'NIFTY Financial Services',
    category: 'Index',
    lastPrice: 23215.40,
    change: 110.80,
    changePercent: 0.48,
    open: 23120.00,
    high: 23280.00,
    low: 23090.00,
    prevClose: 23104.60,
    volume: '8.2M',
    lotSize: 40,
    isWatchlisted: false
  },
  {
    symbol: 'RELIANCE',
    name: 'Reliance Industries Ltd',
    category: 'Energy',
    lastPrice: 2984.60,
    change: -12.40,
    changePercent: -0.41,
    open: 3000.00,
    high: 3012.00,
    low: 2970.20,
    prevClose: 2997.00,
    volume: '4.8M',
    lotSize: 250,
    isWatchlisted: true
  },
  {
    symbol: 'HDFCBANK',
    name: 'HDFC Bank Ltd',
    category: 'Banking',
    lastPrice: 1642.35,
    change: 18.90,
    changePercent: 1.16,
    open: 1625.00,
    high: 1655.00,
    low: 1622.50,
    prevClose: 1623.45,
    volume: '7.9M',
    lotSize: 550,
    isWatchlisted: true
  },
  {
    symbol: 'ICICIBANK',
    name: 'ICICI Bank Ltd',
    category: 'Banking',
    lastPrice: 1215.80,
    change: 14.50,
    changePercent: 1.21,
    open: 1205.00,
    high: 1222.00,
    low: 1202.00,
    prevClose: 1201.30,
    volume: '6.4M',
    lotSize: 700,
    isWatchlisted: false
  },
  {
    symbol: 'TCS',
    name: 'Tata Consultancy Services',
    category: 'Technology',
    lastPrice: 4156.80,
    change: 32.10,
    changePercent: 0.78,
    open: 4130.00,
    high: 4180.00,
    low: 4120.00,
    prevClose: 4124.70,
    volume: '2.1M',
    lotSize: 175,
    isWatchlisted: true
  },
  {
    symbol: 'INFY',
    name: 'Infosys Ltd',
    category: 'Technology',
    lastPrice: 1824.50,
    change: -8.60,
    changePercent: -0.47,
    open: 1835.00,
    high: 1845.00,
    low: 1815.20,
    prevClose: 1833.10,
    volume: '5.3M',
    lotSize: 400,
    isWatchlisted: true
  },
  {
    symbol: 'TATAMOTORS',
    name: 'Tata Motors Ltd',
    category: 'Auto',
    lastPrice: 1045.20,
    change: 22.80,
    changePercent: 2.23,
    open: 1024.00,
    high: 1052.00,
    low: 1021.50,
    prevClose: 1022.40,
    volume: '9.8M',
    lotSize: 500,
    isWatchlisted: false
  }
];

export const INITIAL_WATCHLIST = INITIAL_INSTRUMENTS.filter(i => i.isWatchlisted);

export function generateCandlestickSeries(
  basePrice: number,
  count: number = 65,
  volatility: number = 0.002
): Candle[] {
  const candles: Candle[] = [];
  let currentPrice = basePrice;
  const now = Date.now();
  const fiveMinutesMs = 5 * 60 * 1000;

  for (let i = count - 1; i >= 0; i--) {
    const time = new Date(now - i * fiveMinutesMs).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    const change = (Math.random() - 0.48) * currentPrice * volatility;
    const open = currentPrice;
    const close = Math.round((open + change) * 100) / 100;
    const high = Math.round((Math.max(open, close) + Math.random() * currentPrice * volatility * 0.8) * 100) / 100;
    const low = Math.round((Math.min(open, close) - Math.random() * currentPrice * volatility * 0.8) * 100) / 100;
    const volume = Math.floor(Math.random() * 45000) + 12000;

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

// Convert regular candles to Heikin-Ashi (PRD Section 10)
export function convertToHeikinAshi(candles: Candle[]): Candle[] {
  if (candles.length === 0) return [];

  const haCandles: Candle[] = [];
  let prevHaOpen = candles[0].open;
  let prevHaClose = candles[0].close;

  candles.forEach((c, idx) => {
    const haClose = (c.open + c.high + c.low + c.close) / 4;
    const haOpen = idx === 0 ? (c.open + c.close) / 2 : (prevHaOpen + prevHaClose) / 2;
    const haHigh = Math.max(c.high, haOpen, haClose);
    const haLow = Math.min(c.low, haOpen, haClose);

    haCandles.push({
      time: c.time,
      open: Math.round(haOpen * 100) / 100,
      high: Math.round(haHigh * 100) / 100,
      low: Math.round(haLow * 100) / 100,
      close: Math.round(haClose * 100) / 100,
      volume: c.volume
    });

    prevHaOpen = haOpen;
    prevHaClose = haClose;
  });

  return haCandles;
}

// Calculate Relative Strength Index (RSI 14) (PRD Section 12)
export function calculateRSI(candles: Candle[], period: number = 14): (number | null)[] {
  if (candles.length <= period) return candles.map(() => null);

  const rsiValues: (number | null)[] = [];
  let gains = 0;
  let losses = 0;

  for (let i = 1; i <= period; i++) {
    const diff = candles[i].close - candles[i - 1].close;
    if (diff >= 0) gains += diff;
    else losses += Math.abs(diff);
  }

  let avgGain = gains / period;
  let avgLoss = losses / period;
  let rs = avgLoss === 0 ? 100 : avgGain / avgLoss;
  let rsi = 100 - (100 / (1 + rs));

  for (let i = 0; i < period; i++) {
    rsiValues.push(null);
  }
  rsiValues.push(Math.round(rsi * 10) / 10);

  for (let i = period + 1; i < candles.length; i++) {
    const diff = candles[i].close - candles[i - 1].close;
    const gain = diff > 0 ? diff : 0;
    const loss = diff < 0 ? Math.abs(diff) : 0;

    avgGain = (avgGain * (period - 1) + gain) / period;
    avgLoss = (avgLoss * (period - 1) + loss) / period;

    rs = avgLoss === 0 ? 100 : avgGain / avgLoss;
    rsi = 100 - (100 / (1 + rs));
    rsiValues.push(Math.round(rsi * 10) / 10);
  }

  return rsiValues;
}

// Calculate MACD (12, 26, 9) (PRD Section 12)
export interface MACDResult {
  macdLine: (number | null)[];
  signalLine: (number | null)[];
  histogram: (number | null)[];
}

export function calculateMACD(
  candles: Candle[], 
  fast: number = 12, 
  slow: number = 26, 
  signal: number = 9
): MACDResult {
  if (candles.length === 0) {
    return { macdLine: [], signalLine: [], histogram: [] };
  }

  const calculateEMA = (period: number): number[] => {
    const k = 2 / (period + 1);
    const ema: number[] = [];
    let prev = candles[0].close;
    candles.forEach((c, idx) => {
      if (idx === 0) {
        ema.push(c.close);
      } else {
        prev = (c.close - prev) * k + prev;
        ema.push(prev);
      }
    });
    return ema;
  };

  const emaFast = calculateEMA(fast);
  const emaSlow = calculateEMA(slow);

  const macdLine = candles.map((_, i) => emaFast[i] - emaSlow[i]);

  // Signal line (N-period EMA of MACD line)
  const kSignal = 2 / (signal + 1);
  const signalLine: (number | null)[] = [];
  let prevSignal = macdLine[0];

  macdLine.forEach((val, idx) => {
    if (idx < signal - 1) {
      signalLine.push(null);
    } else if (idx === signal - 1) {
      const avg = macdLine.slice(0, signal).reduce((a, b) => a + b, 0) / signal;
      prevSignal = avg;
      signalLine.push(avg);
    } else {
      prevSignal = (val - prevSignal) * kSignal + prevSignal;
      signalLine.push(prevSignal);
    }
  });

  const histogram = macdLine.map((val, i) => {
    const sig = signalLine[i];
    return sig !== null ? Math.round((val - sig) * 100) / 100 : null;
  });

  return { macdLine, signalLine, histogram };
}

// Calculate Bollinger Bands (Configurable period, standard deviations) (PRD Section 12)
export interface BollingerBandsResult {
  upper: (number | null)[];
  middle: (number | null)[];
  lower: (number | null)[];
}

export function calculateBollingerBands(
  candles: Candle[], 
  period: number = 20, 
  stdDevMult: number = 2
): BollingerBandsResult {
  const upper: (number | null)[] = [];
  const middle: (number | null)[] = [];
  const lower: (number | null)[] = [];

  for (let i = 0; i < candles.length; i++) {
    if (i < period - 1) {
      upper.push(null);
      middle.push(null);
      lower.push(null);
    } else {
      const slice = candles.slice(i - period + 1, i + 1);
      const mean = slice.reduce((sum, c) => sum + c.close, 0) / period;
      const variance = slice.reduce((sum, c) => sum + Math.pow(c.close - mean, 2), 0) / period;
      const stdDev = Math.sqrt(variance);

      middle.push(Math.round(mean * 100) / 100);
      upper.push(Math.round((mean + stdDevMult * stdDev) * 100) / 100);
      lower.push(Math.round((mean - stdDevMult * stdDev) * 100) / 100);
    }
  }

  return { upper, middle, lower };
}

export interface ReplayScenario {
  id: string;
  symbol: string;
  timeframe: string;
  sessionDate: string;
  scenarioTitle: string;
  description: string;
  visibleCandles: Candle[];
  hiddenFutureCandles: Candle[];
  idealAction: 'BUY' | 'SELL' | 'WAIT';
  idealEntry: number;
  idealStop: number;
  idealTarget: number;
  keyLevels: {
    support: number;
    resistance: number;
  };
}

export const NIFTY_REPLAY_SCENARIO: ReplayScenario = {
  id: 'nifty-orb-breakout',
  symbol: 'NIFTY 50',
  timeframe: '5 MIN',
  sessionDate: 'Historical Session — Aug 24',
  scenarioTitle: 'Morning Trend Continuation & VWAP Bounce',
  description: 'After a 120-point opening rally, NIFTY 50 pulls back to the rising 20 EMA and VWAP at 24,310. It prints a hammer candle with drying volume on the pullback. Formulate your trade plan before the next candle opens.',
  keyLevels: {
    support: 24295,
    resistance: 24360
  },
  idealAction: 'BUY',
  idealEntry: 24325,
  idealStop: 24290,
  idealTarget: 24410,
  visibleCandles: [
    { time: '09:15', open: 24200, high: 24260, low: 24190, close: 24250, volume: 48000 },
    { time: '09:20', open: 24250, high: 24310, low: 24240, close: 24300, volume: 54000 },
    { time: '09:25', open: 24300, high: 24360, low: 24290, close: 24345, volume: 62000 },
    { time: '09:30', open: 24345, high: 24370, low: 24330, close: 24355, volume: 41000 },
    { time: '09:35', open: 24355, high: 24360, low: 24320, close: 24325, volume: 29000 },
    { time: '09:40', open: 24325, high: 24330, low: 24295, close: 24305, volume: 22000 },
    { time: '09:45', open: 24305, high: 24328, low: 24295, close: 24322, volume: 38000 }
  ],
  hiddenFutureCandles: [
    { time: '09:50', open: 24322, high: 24355, low: 24318, close: 24350, volume: 51000 },
    { time: '09:55', open: 24350, high: 24395, low: 24345, close: 24390, volume: 68000 },
    { time: '10:00', open: 24390, high: 24420, low: 24385, close: 24415, volume: 72000 },
    { time: '10:05', open: 24415, high: 24430, low: 24400, close: 24410, volume: 39000 },
    { time: '10:10', open: 24410, high: 24425, low: 24390, close: 24400, volume: 31000 },
    { time: '10:15', open: 24400, high: 24440, low: 24395, close: 24435, volume: 44000 },
    { time: '10:20', open: 24435, high: 24460, low: 24420, close: 24450, volume: 49000 }
  ]
};

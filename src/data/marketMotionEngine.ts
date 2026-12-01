import { Candle, MarketRegime } from '../types';

export interface MotionEngineParams {
  basePrice: number;
  count?: number;
  regime: MarketRegime;
  volatilityScale?: number;
  seedTime?: string;
}

export function generateRealisticRegimeSeries(params: MotionEngineParams): {
  candles: Candle[];
  supportLevel: number;
  resistanceLevel: number;
} {
  const { basePrice, count = 45, regime, volatilityScale = 1.0 } = params;
  const candles: Candle[] = [];
  let currentPrice = basePrice;
  const now = Date.now();
  const fiveMinMs = 5 * 60 * 1000;

  let supportLevel = Math.round((basePrice * 0.992) * 10) / 10;
  let resistanceLevel = Math.round((basePrice * 1.008) * 10) / 10;

  for (let i = count - 1; i >= 0; i--) {
    const timeStr = new Date(now - i * fiveMinMs).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    const stepRatio = (count - i) / count;

    let bias = 0; // -1 to +1
    let localVol = 0.0018 * volatilityScale;

    if (regime === 'STRONG_UPTREND') {
      // 70% up candles, orderly 2-candle pullbacks
      const pullbackCycle = i % 5;
      bias = pullbackCycle <= 1 ? -0.35 : 0.65;
    } else if (regime === 'STRONG_DOWNTREND') {
      // 70% down candles, weak 1-2 candle relief rallies
      const rallyCycle = i % 5;
      bias = rallyCycle <= 1 ? 0.35 : -0.65;
    } else if (regime === 'RANGE_BOUND') {
      // Oscillates around basePrice between support and resistance
      const sineWave = Math.sin((stepRatio * Math.PI * 4));
      bias = -sineWave * 0.7;
    } else if (regime === 'BREAKOUT_EXPANSION') {
      // First 60% compressed inside bar, last 40% explosive expansion
      if (stepRatio < 0.6) {
        localVol = 0.0008; // tight compression
        bias = (Math.random() - 0.5) * 0.2;
      } else {
        localVol = 0.0035; // explosive expansion
        bias = 0.85;
      }
    } else if (regime === 'BREAKOUT_RETEST') {
      // 0-40% below resistance, 40-60% breakout above, 60-80% retest down to resistance, 80-100% continuation
      if (stepRatio < 0.4) {
        bias = 0.2;
      } else if (stepRatio < 0.6) {
        bias = 0.9; // breakout
      } else if (stepRatio < 0.8) {
        bias = -0.5; // orderly retest to level
      } else {
        bias = 0.8; // continuation
      }
    } else if (regime === 'FAKEOUT_FAILED_SETUP') {
      // 0-60% strong rally breaking resistance (baiting buyers), 60-100% sudden violent selloff trapping longs
      if (stepRatio < 0.6) {
        bias = 0.75;
      } else {
        localVol = 0.004;
        bias = -0.95; // catastrophic rejection
      }
    } else if (regime === 'TREND_REVERSAL') {
      // 0-50% strong uptrend, 50% blow-off top wick, 50-100% downtrend with lower highs
      bias = stepRatio < 0.5 ? 0.7 : -0.8;
    } else if (regime === 'HIGH_VOLATILITY') {
      localVol = 0.0045;
      bias = (Math.random() - 0.5) * 0.8;
    }

    const priceChange = (bias + (Math.random() - 0.5) * 0.8) * currentPrice * localVol;
    const open = currentPrice;
    const close = Math.round((open + priceChange) * 100) / 100;
    const isBull = close >= open;

    // Realistic wicks based on regime
    const highPad = (isBull ? 0.3 : 0.8) * currentPrice * localVol * Math.random();
    const lowPad = (isBull ? 0.8 : 0.3) * currentPrice * localVol * Math.random();

    const high = Math.round((Math.max(open, close) + highPad) * 100) / 100;
    const low = Math.round((Math.min(open, close) - lowPad) * 100) / 100;

    // Volume surges with strong directional moves
    const baseVol = 25000;
    const volMultiplier = Math.abs(priceChange) / (currentPrice * 0.001);
    const volume = Math.floor(baseVol * Math.max(0.6, volMultiplier) + Math.random() * 8000);

    candles.push({
      time: timeStr,
      open,
      high,
      low,
      close,
      volume
    });

    currentPrice = close;
  }

  return { candles, supportLevel, resistanceLevel };
}

// src/data/practiceScenarios.ts
// Interactive Chart Practice Scenarios for LPU TradeLearn

import { PracticeScenario } from '../types';

export const PRACTICE_SCENARIOS: PracticeScenario[] = [
  {
    id: 'scen-nifty-pullback',
    title: 'NIFTY 50 — Morning Pullback to Rising 20 EMA',
    description: 'After a 140-point opening drive, NIFTY 50 pulls back with drying volume directly into the rising 20 EMA and VWAP confluence at ₹24,310. A hammer candle forms at the previous swing high.',
    regime: 'STRONG_UPTREND',
    difficulty: 'EASY',
    symbol: 'NIFTY 50',
    timeframe: '5m',
    idealAction: 'BUY',
    logicalStopPrice: 24285,
    logicalTargetPrice: 24410,
    idealRR: 2.5,
    teachingNote: 'In a strong uptrend, buying orderly pullbacks to the rising 20 EMA offers asymmetric risk:reward. Stop loss is placed strictly below the swing low at 24,285.',
    swingPivots: [
      { index: 2, type: 'HH', price: 24340, time: '09:25' },
      { index: 5, type: 'HL', price: 24295, time: '09:40' },
      { index: 9, type: 'HH', price: 24365, time: '10:00' }
    ],
    zones: [
      { label: 'Demand / 20 EMA Zone', type: 'SUPPORT', topPrice: 24315, bottomPrice: 24295 },
      { label: 'Day High Resistance', type: 'RESISTANCE', topPrice: 24415, bottomPrice: 24400 }
    ],
    visibleCandles: [
      { time: '09:15', open: 24210, high: 24270, low: 24200, close: 24265, volume: 45000 },
      { time: '09:20', open: 24265, high: 24320, low: 24255, close: 24310, volume: 52000 },
      { time: '09:25', open: 24310, high: 24345, low: 24300, close: 24340, volume: 61000 },
      { time: '09:30', open: 24340, high: 24350, low: 24310, close: 24320, volume: 32000 },
      { time: '09:35', open: 24320, high: 24330, low: 24295, close: 24305, volume: 24000 },
      { time: '09:40', open: 24305, high: 24325, low: 24295, close: 24320, volume: 29000 },
      { time: '09:45', open: 24320, high: 24355, low: 24315, close: 24350, volume: 48000 },
      { time: '09:50', open: 24350, high: 24370, low: 24340, close: 24365, volume: 54000 },
      { time: '09:55', open: 24365, high: 24368, low: 24330, close: 24335, volume: 21000 },
      { time: '10:00', open: 24335, high: 24340, low: 24308, close: 24315, volume: 19000 }
    ],
    hiddenFutureCandles: [
      { time: '10:05', open: 24315, high: 24355, low: 24310, close: 24350, volume: 59000 },
      { time: '10:10', open: 24350, high: 24390, low: 24345, close: 24385, volume: 68000 },
      { time: '10:15', open: 24385, high: 24415, low: 24380, close: 24410, volume: 74000 },
      { time: '10:20', open: 24410, high: 24430, low: 24400, close: 24425, volume: 49000 }
    ]
  },
  {
    id: 'scen-hammer-support',
    title: 'HDFCBANK — Bullish Hammer Defense at Key Support',
    description: 'HDFC Bank drops 25 points into round-number demand zone ₹1,640. It forms a textbook Bullish Hammer with a lower wick > 3x the body on 2.2x 20-period volume average (RVOL 2.2x).',
    regime: 'TREND_REVERSAL',
    difficulty: 'EASY',
    symbol: 'HDFCBANK',
    timeframe: '5m',
    idealAction: 'BUY',
    logicalStopPrice: 1634,
    logicalTargetPrice: 1665,
    idealRR: 2.8,
    teachingNote: 'Valid Hammer at tested support with 2.2x RVOL proves institutional buyer absorption. Enter above hammer high with stop 1 tick below wick low (₹1,634).',
    swingPivots: [
      { index: 0, type: 'LH', price: 1660, time: '10:00' },
      { index: 3, type: 'LL', price: 1635, time: '10:15' }
    ],
    zones: [
      { label: 'Tested Horizontal Support', type: 'SUPPORT', topPrice: 1642, bottomPrice: 1636 },
      { label: 'Overhead Resistance', type: 'RESISTANCE', topPrice: 1668, bottomPrice: 1662 }
    ],
    visibleCandles: [
      { time: '10:00', open: 1658, high: 1660, low: 1652, close: 1654, volume: 22000 },
      { time: '10:05', open: 1654, high: 1655, low: 1645, close: 1646, volume: 28000 },
      { time: '10:10', open: 1646, high: 1648, low: 1640, close: 1642, volume: 31000 },
      { time: '10:15', open: 1642, high: 1644, low: 1635, close: 1643, volume: 68000 } // Bullish Hammer!
    ],
    hiddenFutureCandles: [
      { time: '10:20', open: 1643, high: 1652, low: 1642, close: 1650, volume: 54000 },
      { time: '10:25', open: 1650, high: 1659, low: 1649, close: 1658, volume: 62000 },
      { time: '10:30', open: 1658, high: 1666, low: 1656, close: 1665, volume: 71000 }
    ]
  },
  {
    id: 'scen-shooting-star-res',
    title: 'BANKNIFTY — Shooting Star at Multi-Day Resistance',
    description: 'Bank Nifty rallies 400 points into major overhead resistance 52,000. It spikes to 52,060 before violently collapsing to close at 51,920, leaving a 140-point upper wick on heavy volume.',
    regime: 'TREND_REVERSAL',
    difficulty: 'NORMAL',
    symbol: 'BANKNIFTY',
    timeframe: '5m',
    idealAction: 'SELL',
    logicalStopPrice: 52075,
    logicalTargetPrice: 51650,
    idealRR: 2.3,
    teachingNote: 'Shooting star with an upper wick > 2x the body at major resistance signals smart money distribution. Enter short below the low with stop above the wick tip.',
    swingPivots: [
      { index: 0, type: 'HL', price: 51790, time: '11:15' },
      { index: 2, type: 'HH', price: 52060, time: '11:25' }
    ],
    zones: [
      { label: '52,000 Major Supply Zone', type: 'RESISTANCE', topPrice: 52060, bottomPrice: 51980 },
      { label: 'Interday Support', type: 'SUPPORT', topPrice: 51680, bottomPrice: 51630 }
    ],
    visibleCandles: [
      { time: '11:15', open: 51800, high: 51880, low: 51790, close: 51870, volume: 38000 },
      { time: '11:20', open: 51870, high: 51950, low: 51860, close: 51940, volume: 44000 },
      { time: '11:25', open: 51940, high: 52060, low: 51910, close: 51920, volume: 92000 } // Shooting Star!
    ],
    hiddenFutureCandles: [
      { time: '11:30', open: 51920, high: 51930, low: 51820, close: 51830, volume: 76000 },
      { time: '11:35', open: 51830, high: 51840, low: 51740, close: 51750, volume: 68000 },
      { time: '11:40', open: 51750, high: 51760, low: 51640, close: 51650, volume: 82000 }
    ]
  },
  {
    id: 'scen-bull-engulfing',
    title: 'TCS — Bullish Engulfing with 2.4x Volume Expansion',
    description: 'After a 3-day pullback into ₹4,120 support, TCS prints a decisive green engulfing candle that completely envelopes the prior red body on 2.4x volume average.',
    regime: 'BREAKOUT_EXPANSION',
    difficulty: 'NORMAL',
    symbol: 'TCS',
    timeframe: '15m',
    idealAction: 'BUY',
    logicalStopPrice: 4110,
    logicalTargetPrice: 4195,
    idealRR: 2.6,
    teachingNote: 'Bullish engulfing with volume expansion confirms that institutional buyers have overwhelmed previous session sellers. Stop-loss goes below the pattern low.',
    swingPivots: [
      { index: 0, type: 'LL', price: 4120, time: '13:00' },
      { index: 1, type: 'HH', price: 4158, time: '13:15' }
    ],
    zones: [
      { label: 'Demand Zone', type: 'SUPPORT', topPrice: 4125, bottomPrice: 4115 },
      { label: 'Prior Swing High', type: 'RESISTANCE', topPrice: 4200, bottomPrice: 4190 }
    ],
    visibleCandles: [
      { time: '13:00', open: 4145, high: 4148, low: 4120, close: 4125, volume: 18000 },
      { time: '13:15', open: 4123, high: 4158, low: 4120, close: 4155, volume: 44000 } // Bullish Engulfing!
    ],
    hiddenFutureCandles: [
      { time: '13:30', open: 4155, high: 4175, low: 4150, close: 4172, volume: 38000 },
      { time: '13:45', open: 4172, high: 4198, low: 4170, close: 4195, volume: 51000 }
    ]
  },
  {
    id: 'scen-inside-bar',
    title: 'TATAMOTORS — Inside Bar Compression at 20 EMA',
    description: 'Tata Motors is trending higher. At ₹950, it pauses and prints an Inside Bar completely contained within the mother bar range. Volume dries up by 60%, showing a classic volatility squeeze.',
    regime: 'RANGE_BOUND',
    difficulty: 'NORMAL',
    symbol: 'TATAMOTORS',
    timeframe: '5m',
    idealAction: 'BUY',
    logicalStopPrice: 944,
    logicalTargetPrice: 968,
    idealRR: 3.1,
    teachingNote: 'Inside bars offer tight risk stops for high R-multiple trades. A buy-stop above the mother bar high with stop below inside bar low yields asymmetric 1:3+ R:R.',
    swingPivots: [
      { index: 0, type: 'HL', price: 945, time: '09:45' },
      { index: 2, type: 'HH', price: 955, time: '09:55' }
    ],
    zones: [
      { label: 'Dynamic 20 EMA Support', type: 'SUPPORT', topPrice: 950, bottomPrice: 945 }
    ],
    visibleCandles: [
      { time: '10:00', open: 942, high: 954, low: 941, close: 952, volume: 35000 }, // Mother Bar
      { time: '10:05', open: 951, high: 953, low: 947, close: 949, volume: 14000 }  // Inside Bar!
    ],
    hiddenFutureCandles: [
      { time: '10:10', open: 949, high: 960, low: 948, close: 958, volume: 48000 },
      { time: '10:15', open: 958, high: 969, low: 956, close: 968, volume: 52000 }
    ]
  },
  {
    id: 'scen-infy-bull-trap',
    title: 'INFY — Failed Breakout / Bull Trap (Critical Risk Lesson)',
    description: 'INFY surges through ₹1,835 resistance with a wide green candle. Impulsive buyers chase at ₹1,840. Next candle immediately prints a massive red engulfing bar with surging volume.',
    regime: 'FAKEOUT_FAILED_SETUP',
    difficulty: 'EXPERT',
    symbol: 'INFY',
    timeframe: '5m',
    idealAction: 'WAIT',
    logicalStopPrice: 1845,
    logicalTargetPrice: 1815,
    idealRR: 1.8,
    teachingNote: 'Failed breakouts are the #1 account killer for beginners. When a breakout immediately engulfs back below resistance, the setup is dead. Discipline requires exiting immediately or waiting for retest confirmation.',
    swingPivots: [
      { index: 2, type: 'HH', price: 1835, time: '13:30' },
      { index: 5, type: 'HL', price: 1822, time: '14:00' }
    ],
    zones: [
      { label: 'Fakeout Level', type: 'RESISTANCE', topPrice: 1838, bottomPrice: 1834 }
    ],
    visibleCandles: [
      { time: '13:50', open: 1825, high: 1828, low: 1824, close: 1826, volume: 9000 },
      { time: '13:55', open: 1826, high: 1832, low: 1825, close: 1830, volume: 14000 },
      { time: '14:00', open: 1830, high: 1842, low: 1829, close: 1840, volume: 42000 }, // Breakout bar!
      { time: '14:05', open: 1840, high: 1842, low: 1828, close: 1830, volume: 56000 }  // Trap reversal!
    ],
    hiddenFutureCandles: [
      { time: '14:10', open: 1830, high: 1832, low: 1818, close: 1820, volume: 62000 },
      { time: '14:15', open: 1820, high: 1822, low: 1812, close: 1814, volume: 45000 }
    ]
  }
];

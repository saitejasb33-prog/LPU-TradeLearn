import { DiagnosticQuestion } from '../types';

export const DIAGNOSTIC_QUESTIONS: DiagnosticQuestion[] = [
  // Category 1: Trading Fundamentals (4 questions)
  {
    id: 1,
    category: 'Fundamentals',
    categoryLabel: 'Market Basics',
    question: 'What is a stock (equity share)?',
    options: [
      'A guaranteed fixed-deposit loan given to a company',
      'A fractional ownership unit in a publicly traded corporation',
      'An option contract that expires at the end of the month',
      'A currency issued by the central bank'
    ],
    correctIndex: 1,
    explanation: 'A stock represents fractional ownership in a corporation, entitling the owner to proportional corporate earnings and voting rights.'
  },
  {
    id: 2,
    category: 'Fundamentals',
    categoryLabel: 'Market Basics',
    question: 'What is the primary role of a stock exchange (such as NSE or BSE)?',
    options: [
      'To lend money to individual traders for intraday leverage',
      'To predict whether the market will go up or down tomorrow',
      'To provide a centralized, regulated marketplace for buyers and sellers to trade securities',
      'To purchase all unsold shares from public companies'
    ],
    correctIndex: 2,
    explanation: 'A stock exchange serves as a centralized, regulated infrastructure ensuring liquidity, price discovery, and transparent settlement between buyers and sellers.'
  },
  {
    id: 3,
    category: 'Fundamentals',
    categoryLabel: 'Market Basics',
    question: 'What is a stockbroker?',
    options: [
      'A licensed intermediary registered with SEBI that executes orders on behalf of clients',
      'A trader who guarantees a 20% monthly return on investments',
      'A government employee who fixes share prices at 9:15 AM',
      'An algorithm that executes arbitrage between banks'
    ],
    correctIndex: 0,
    explanation: 'A stockbroker is a licensed and regulated financial intermediary authorized to route and execute orders on market exchanges on behalf of retail and institutional clients.'
  },
  {
    id: 4,
    category: 'Fundamentals',
    categoryLabel: 'Market Basics',
    question: 'What distinguishes a "Market Order" from a "Limit Order"?',
    options: [
      'A market order guarantees immediate execution at the best available current price; a limit order specifies a maximum buy or minimum sell price',
      'A market order can only be executed during post-market hours',
      'A limit order guarantees execution regardless of liquidity or price',
      'A market order never incurs brokerage fees'
    ],
    correctIndex: 0,
    explanation: 'Market orders prioritize immediate execution over price certainty, whereas Limit orders prioritize execution price over execution guarantee.'
  },

  // Category 2: Chart Reading & Technical Analysis (4 questions)
  {
    id: 5,
    category: 'Chart Reading',
    categoryLabel: 'Chart Reading',
    question: 'What does a candlestick with a long lower shadow (pin bar / hammer) and a small upper body typically indicate?',
    options: [
      'Strong institutional selling pressure throughout the session',
      'Rejection of lower prices where buyers stepped in aggressively before the close',
      'A market that is in consolidation with zero volume',
      'An immediate requirement for a short position'
    ],
    correctIndex: 1,
    explanation: 'A long lower shadow indicates that sellers drove prices down, but buyers overwhelmed sellers and rejected lower price levels, closing near the top of the range.'
  },
  {
    id: 6,
    category: 'Chart Reading',
    categoryLabel: 'Market Structure',
    question: 'How is a classic healthy uptrend structurally defined in price action?',
    options: [
      'Continuous red candles with increasing volatility',
      'A succession of Higher Highs (HH) and Higher Lows (HL)',
      'A series of Lower Highs (LH) followed by Lower Lows (LL)',
      'Horizontal flat candles bouncing between fixed levels'
    ],
    correctIndex: 1,
    explanation: 'An uptrend is characterized by price creating higher swing highs followed by higher swing pullbacks (HLs), showing dominant demand.'
  },
  {
    id: 7,
    category: 'Chart Reading',
    categoryLabel: 'Chart Reading',
    question: 'What defines a genuine Swing High on a candlestick chart?',
    options: [
      'Any green candle that opens higher than the previous close',
      'A high peak preceded by lower highs and followed by lower highs',
      'A high that crosses the 200 EMA regardless of candle pattern',
      'The highest price of the entire financial year'
    ],
    correctIndex: 1,
    explanation: 'A swing high is a localized price peak bounded on both sides by lower high candles, forming a clear structural pivot.'
  },
  {
    id: 8,
    category: 'Chart Reading',
    categoryLabel: 'Market Structure',
    question: 'When a strong horizontal resistance level is convincingly broken to the upside with volume, what role does that level commonly adopt?',
    options: [
      'It immediately becomes invalid and should be deleted',
      'It flips to act as potential support on subsequent pullbacks (Role Reversal)',
      'It forces an immediate market circuit breaker',
      'It guarantees a 1,000-point rally without retracement'
    ],
    correctIndex: 1,
    explanation: 'Under the principle of polarity (role reversal), once resistance is broken, previous sellers who missed out and new buyers view that level as value, turning it into support.'
  },

  // Category 3: Risk Management & Position Sizing (4 questions)
  {
    id: 9,
    category: 'Risk Management',
    categoryLabel: 'Risk Management',
    question: 'What is the primary purpose of an initial Stop Loss (SL)?',
    options: [
      'To ensure your broker makes a profit on every order',
      'To pre-define the price point where your trade thesis is invalidated and cap financial loss',
      'To automatically double your position if price drops',
      'To lock in profits when a stock reaches target'
    ],
    correctIndex: 1,
    explanation: 'A stop loss protects trading capital by systematically closing a losing trade at a pre-calculated invalidation point before catastrophic losses occur.'
  },
  {
    id: 10,
    category: 'Risk Management',
    categoryLabel: 'Risk Management',
    question: 'With a ₹1,00,000 account, you adhere to the standard 1% maximum risk rule. If buying RELIANCE at ₹2,500 with a Stop Loss at ₹2,450 (₹50 risk/share), how many shares should you buy?',
    options: [
      '40 shares (₹2,000 risk)',
      '20 shares (₹1,000 risk = 1% of ₹1,00,000)',
      '10 shares (₹500 risk)',
      '100 shares (₹5,000 risk)'
    ],
    correctIndex: 1,
    explanation: 'Max Allowed Risk = 1% of ₹1,00,000 = ₹1,000. Risk per share = ₹2,500 - ₹2,450 = ₹50. Quantity = ₹1,000 / ₹50 = 20 shares.'
  },
  {
    id: 11,
    category: 'Risk Management',
    categoryLabel: 'Trade Planning',
    question: 'If you enter a trade at ₹500, with a stop loss at ₹480 and a profit target at ₹560, what is the Risk-to-Reward (R:R) ratio?',
    options: [
      '1 : 1',
      '1 : 2',
      '1 : 3',
      '2 : 1'
    ],
    correctIndex: 2,
    explanation: 'Risk = ₹500 - ₹480 = ₹20. Reward = ₹560 - ₹500 = ₹60. The ratio is ₹20 : ₹60, which simplifies to 1 : 3.'
  },
  {
    id: 12,
    category: 'Risk Management',
    categoryLabel: 'Risk Management',
    question: 'Why is risking 10% to 20% of account equity on a single trade considered lethal to long-term trader survival?',
    options: [
      'Because SEBI penalizes high-margin accounts with higher taxes',
      'Because a losing streak of just 4-5 trades causes a 50%+ drawdown requiring a 100%+ gain simply to break even',
      'Because brokers will reject the withdrawal of high-risk profits',
      'Because technical indicators stop functioning above 10% risk'
    ],
    correctIndex: 1,
    explanation: 'The mathematics of drawdowns dictates that a 50% loss requires a 100% gain to recover. Risking 10-20% per trade leads to ruin during inevitable variance streaks.'
  },

  // Category 4: Practical Interactive Chart Scenarios (3 questions)
  {
    id: 13,
    category: 'Practical Chart',
    categoryLabel: 'Trade Planning',
    isPracticalChart: true,
    question: 'NIFTY 50 (5m Chart): Price has formed a textbook Bull Flag consolidation above the morning VWAP & 20 EMA following a 150-point impulse rally. What is your trade decision?',
    chartContext: 'Impulse move up from 24,180 to 24,350 -> Healthy 3-candle tight pullback consolidating at 24,310 support.',
    options: [
      'BUY — Wait for breakout candle above 24,320, Stop below swing low at 24,290, Target 24,400 (R:R 1:2.6)',
      'SELL — Short immediately anticipating trend exhaustion back to open',
      'WAIT — Do nothing, never trade breakouts or pullbacks'
    ],
    correctIndex: 0,
    recommendedAction: 'BUY',
    idealEntry: 24320,
    idealStop: 24290,
    idealTarget: 24400,
    explanation: 'Trend continuation setup: strong impulse + low-volume flag consolidation holding above dynamic moving averages. Buying the break with defined stop below consolidation base gives asymmetric risk-reward.'
  },
  {
    id: 14,
    category: 'Practical Chart',
    categoryLabel: 'Chart Reading',
    isPracticalChart: true,
    question: 'BANKNIFTY (15m Chart): Price drops aggressively into a major multi-day key support level (51,200) and prints a high-volume bullish pin bar with a 120-point lower wick rejection. What is your plan?',
    chartContext: 'Price tests 51,200 multi-day support. Massive wick forms on volume spike. Next candle confirms green.',
    options: [
      'SELL — Price fell fast, so short into support expecting a breakdown',
      'BUY — Long at 51,280 on confirmation, Stop below wick low at 51,180 (100 pts), Target 51,550 previous swing high (270 pts)',
      'WAIT — Ignore the rejection and wait for price to reach all-time highs'
    ],
    correctIndex: 1,
    recommendedAction: 'BUY',
    idealEntry: 51280,
    idealStop: 51180,
    idealTarget: 51550,
    explanation: 'Support rejection with clear liquidity absorption. Selling into proven support is a rookie mistake. A long entry on pin bar confirmation with stop below the tail gives a solid 1:2.7 R:R.'
  },
  {
    id: 15,
    category: 'Practical Chart',
    categoryLabel: 'Market Structure',
    isPracticalChart: true,
    question: 'RELIANCE (5m Chart): Stock is up 3.8% intraday without pullbacks. Price enters heavy daily overhead resistance (₹3,020) and forms an extreme blow-off candle with an RSI of 84 and huge upper wick rejection. What is the prudent professional decision?',
    chartContext: 'Parabolic move into critical ₹3,020 resistance. Exhaustion wick rejected 3 times with volume divergence.',
    options: [
      'BUY — Buy at market with maximum leverage expecting a vertical breakout',
      'SELL / SHORT OR WAIT FOR PULLBACK — Do not buy into resistance; look for mean-reversion short or wait for clean re-accumulation structure',
      'BUY — Double down because RSI is high and that means price only goes higher'
    ],
    correctIndex: 1,
    recommendedAction: 'WAIT',
    idealEntry: 2995,
    idealStop: 3025,
    idealTarget: 2930,
    explanation: 'Buying parabolic climaxes into overhead resistance is one of the most common causes of capital destruction. Waiting or taking a disciplined short with stop above the rejection high protects capital.'
  }
];

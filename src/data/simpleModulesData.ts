import { Candle } from '../types';

export interface SimpleModuleContent {
  id: string;
  title: string;
  subtitle: string;
  conceptWord: string;
  simpleMeaning: string;
  coreConceptSummary: string; // Professional plain-language summary (PRD V17.0 Section 2)
  eli10Summary?: string;
  
  // 16-Part Required Structure (PRD V17.0 Section 2)
  whatYouWillLearn: string;
  whyItMatters: string;
  beforeYouStart: string;
  realLifeExample: {
    headline: string;
    story: string;
    icon: string;
  };
  simpleExplanation: string[];
  visualExample: {
    title: string;
    description: string;
    diagramType: 'TREND' | 'FLOOR_CEILING' | 'TUG_OF_WAR' | 'HELMET_EXIT' | 'RUNNER_TAPE';
  };
  stepByStep: string[];
  tryItYourself: {
    instruction: string;
    options: { id: string; label: string; isCorrect: boolean; feedback: string }[];
  };
  quickQuestion: {
    question: string;
    options: { text: string; correct: boolean; explanation: string }[];
  };
  commonMistake: {
    mistakeTitle: string;
    description: string;
    fixAdvice: string;
  };
  miniChallenge: {
    scenario: string;
    question: string;
    choices: { text: string; correct: boolean; feedback: string }[];
  };
  explainItBack: {
    prompt: string;
    options: { text: string; isBest: boolean; comment: string }[];
  };
  summaryPoints: string[];
  masteryCheck: {
    question: string;
    options: { text: string; correct: boolean }[];
    practicalTask: string;
  };
  nextStep: {
    title: string;
    description: string;
  };
  
  // Interactive Chart Configuration
  basePrice: number;
  chartZoneLabel?: string;
  chartPivots?: { index: number; type: string; price: number }[];
  swings?: ModuleSwingPoint[];
}

export interface ModuleSwingPoint {
  candleIndex: number;
  type: 'HH' | 'HL' | 'LH' | 'LL' | 'SUPPORT' | 'RESISTANCE' | 'BREAKOUT';
  label: string;
  price: number;
  compareWithIndex?: number;
  explanation: string;
  hint: string;
}

export const SIMPLE_MODULES: Record<string, SimpleModuleContent> = {
  'm1-1': {
    id: 'm1-1',
    title: 'Market Structure & Price Trends',
    subtitle: 'Identify whether price is developing an uptrend, downtrend, or trading range.',
    conceptWord: 'Trend',
    simpleMeaning: 'The general directional movement of price over time.',
    coreConceptSummary: 'An uptrend means price is generally making higher highs and higher lows (e.g. ₹100 → ₹105 → ₹102 → ₹110 → ₹106 → ₹115). This shows buyers are generally pushing price higher while pullbacks remain above previous key lows. A downtrend makes lower lows and lower highs, while a range oscillates horizontally between defined boundaries.',
    eli10Summary: 'An uptrend means price makes higher highs and higher lows as buyers absorb supply. A downtrend makes lower lows. A range moves sideways between fixed boundaries.',
    
    whatYouWillLearn: 'In this module, you will learn to systematically identify market direction using swing highs and swing lows across live price action.',
    whyItMatters: 'Trading in alignment with the dominant trend provides positive expectancy and reduces trade invalidation risk.',
    beforeYouStart: 'Price movements reflect continuous auction dynamics: when aggregate demand exceeds supply, price rises; when supply exceeds demand, price falls.',
    
    realLifeExample: {
      headline: 'Institutional Order Flow & Pullbacks',
      story: 'Large institutional buyers execute orders in waves. As initial buying pushes price from ₹100 to ₹105, minor profit-taking creates a brief pullback to ₹102. When buyers re-enter and push price to ₹110, the market confirms that demand remains dominant above the previous ₹100 base.',
      icon: 'trending-up'
    },
    
    simpleExplanation: [
      'An Uptrend is characterized by Higher Highs (HH) and Higher Lows (HL).',
      'A Downtrend is characterized by Lower Lows (LL) and Lower Highs (LH).',
      'A Sideways Range forms when price oscillates between horizontal support and resistance boundaries without directional breakout.'
    ],
    
    visualExample: {
      title: 'Three Primary Market Environments',
      description: 'Green ascending staircase (Uptrend), Red descending staircase (Downtrend), Blue horizontal channel (Trading Range).',
      diagramType: 'TREND'
    },
    
    stepByStep: [
      'Step 1: Scan the chart from left to right across the relevant timeframe.',
      'Step 2: Check if swing highs are progressively rising (Higher Highs). If yes, price is in an UPTREND.',
      'Step 3: Check if swing lows are progressively falling (Lower Lows). If yes, price is in a DOWNTREND.',
      'Step 4: If highs and lows remain confined between parallel boundaries, classify the market as a RANGE.'
    ],
    
    tryItYourself: {
      instruction: 'Price started at 24,200, pulled back to 24,220, rallied to 24,340, tested 24,285, and advanced to 24,410. How is this market structured?',
      options: [
        { id: 'A', label: 'Uptrend (Higher Highs & Higher Lows)', isCorrect: true, feedback: 'Correct. Each swing high and swing low printed higher than the prior benchmark.' },
        { id: 'B', label: 'Downtrend (Lower Lows & Lower Highs)', isCorrect: false, feedback: 'Notice that swing lows are rising, indicating persistent buyer demand.' },
        { id: 'C', label: 'Sideways Trading Range', isCorrect: false, feedback: 'Price has advanced over 200 points with clear upward directional displacement.' }
      ]
    },
    
    quickQuestion: {
      question: 'If a single red candle appears during an established uptrend, does it invalidate the trend?',
      options: [
        { text: 'Yes, exit immediately on the first red bar', correct: false, explanation: 'Incorrect. Trends frequently experience retracements without structural invalidation.' },
        { text: 'No, small pullbacks are normal retracements within an ongoing uptrend.', correct: true, explanation: 'Correct. As long as price remains above previous key swing lows, the uptrend remains structurally intact.' }
      ]
    },
    
    commonMistake: {
      mistakeTitle: 'Confusing Intraday Retracements with Structural Reversals',
      description: 'Inexperienced traders often panic at the first counter-trend candle and prematurely exit well-positioned trend trades.',
      fixAdvice: 'Always assess the broader market structure (Higher Highs and Higher Lows) before concluding that a trend has reversed.'
    },
    
    miniChallenge: {
      scenario: 'NIFTY rallied from 24,250 to 24,320, pulled back to 24,290, and broke out to 24,370. A minor 5-minute red candle now prints.',
      question: 'What is the disciplined analytical action?',
      choices: [
        { text: 'Hold position: the structural higher low at 24,290 remains fully protected.', correct: true, feedback: 'Correct discipline. Buyers maintain control until a key swing low is breached.' },
        { text: 'Initiate a short position against the dominant trend.', correct: false, feedback: 'Counter-trend shorting into established momentum carries high failure rates.' }
      ]
    },
    
    explainItBack: {
      prompt: 'Which definition best captures market trend for a professional trading desk?',
      options: [
        { text: 'A trend is the directional momentum of price action—forming higher highs and higher lows in an uptrend, lower lows in a downtrend, or oscillating within a horizontal range.', isBest: true, comment: 'Clear, accurate, and professional.' },
        { text: 'A trend is an unpredictable line that changes whenever someone buys one share.', isBest: false, comment: 'Inaccurate. Trend reflects institutional order flow continuity.' }
      ]
    },
    
    summaryPoints: [
      'Market trend defines the prevailing direction of price displacement.',
      'Uptrends print sequential Higher Highs and Higher Lows.',
      'Downtrends print sequential Lower Highs and Lower Lows.',
      'Differentiate minor pullbacks from major structural breaks.'
    ],
    
    masteryCheck: {
      question: 'What confirms that an uptrend remains structurally healthy?',
      options: [
        { text: 'Price establishes new Higher Highs and successfully defends prior Higher Lows', correct: true },
        { text: 'Price moves upward without a single red candle ever forming', correct: false },
        { text: 'Social media consensus is bullish', correct: false }
      ],
      practicalTask: 'Verify your structural understanding on the chart below to unlock Module 2.'
    },
    
    nextStep: {
      title: 'Module 2: Support & Resistance',
      description: 'Examine how key demand floors and overhead supply ceilings govern price turns.'
    },
    basePrice: 24200,
    chartZoneLabel: 'Uptrend Channel (HH / HL)',
    swings: [
      {
        candleIndex: 3,
        type: 'HH',
        label: 'High 1 (Benchmark)',
        price: 24265,
        explanation: 'The opening rally creates our first benchmark swing high at ₹24,265.',
        hint: 'Notice where price took its first rest after the morning opening push.'
      },
      {
        candleIndex: 6,
        type: 'HL',
        label: 'Low 1 (Benchmark)',
        price: 24220,
        explanation: 'Price took a small breath and found buyers at ₹24,220.',
        hint: 'Find the lowest dip before the next green push.'
      },
      {
        candleIndex: 10,
        type: 'HH',
        label: 'Higher High (HH)',
        price: 24340,
        compareWithIndex: 3,
        explanation: 'This high (₹24,340) is taller than the old high at ₹24,265. That makes it a HIGHER HIGH (HH)!',
        hint: 'Compare this peak with High 1 at ₹24,265. Is it higher or lower?'
      },
      {
        candleIndex: 14,
        type: 'HL',
        label: 'Higher Low (HL)',
        price: 24285,
        compareWithIndex: 6,
        explanation: 'This dip stopped at ₹24,285, well above the old low at ₹24,220. That makes it a HIGHER LOW (HL)!',
        hint: 'Compare this dip to Low 1 at ₹24,220. Did buyers step in higher this time?'
      },
      {
        candleIndex: 18,
        type: 'HH',
        label: 'Higher High (HH)',
        price: 24410,
        compareWithIndex: 10,
        explanation: 'Price breaks out to ₹24,410, creating another HIGHER HIGH (HH). The uptrend is rock solid!',
        hint: 'Is this new peak above the previous ₹24,340 level?'
      }
    ]
  },

  'm1-2': {
    id: 'm1-2',
    title: 'Support & Resistance (Demand & Supply Zones)',
    subtitle: 'Identify key institutional demand zones and overhead supply barriers.',
    conceptWord: 'Support & Resistance',
    simpleMeaning: 'Support is a price level where buyers halt declines; Resistance is where sellers halt rallies.',
    coreConceptSummary: 'Support is a price level or zone where buying demand is strong enough to overcome selling pressure and halt a decline. Resistance is a price zone where selling supply overcomes buying demand and halts an advance. When support is decisively breached, it frequently flips into new resistance (Role Reversal).',
    eli10Summary: 'Support is a price zone where buyers defend price from dropping. Resistance is a zone where sellers halt further rallies.',
    
    whatYouWillLearn: 'Learn how to identify institutional demand zones (Support) where buyers step in, and overhead supply zones (Resistance) where selling volume halts rallies.',
    whyItMatters: 'Entering trades near validated support allows precise risk definition with tight stop losses and favorable asymmetric reward potential.',
    beforeYouStart: 'Price oscillates in waves between areas of liquidity concentration. We now identify the turning points where supply and demand balance shifts.',
    
    realLifeExample: {
      headline: 'Resting Order Blocks & Liquidity Concentration',
      story: 'When large institutional participants place significant limit buy orders at ₹24,250, any price decline into that zone is absorbed by existing demand, causing price to reverse upward. Conversely, at ₹24,400, institutional profit-taking and fresh short supply create a supply ceiling.',
      icon: 'layers'
    },
    
    simpleExplanation: [
      'SUPPORT represents a Demand Zone: buyers consider the valuation attractive and absorb selling volume, halting further downside.',
      'RESISTANCE represents a Supply Zone: sellers offload inventory or initiate shorts, absorbing incoming buy orders and halting the advance.',
      'Support and Resistance operate as ZONES (liquidity ranges), rather than razor-thin price points.'
    ],
    
    visualExample: {
      title: 'Demand (Support) vs Supply (Resistance) Zones',
      description: 'Green horizontal demand zone at ₹24,250 where price bounces repeatedly. Red overhead supply zone at ₹24,400 where rallies are capped.',
      diagramType: 'FLOOR_CEILING'
    },
    
    stepByStep: [
      'Step 1: Locate swing pivot lows where price halted selling and reversed upward at least twice. Mark this as a Demand Zone (Support).',
      'Step 2: Locate swing pivot highs where price rallied and encountered rejection at least twice. Mark this as a Supply Zone (Resistance).',
      'Step 3: Plan entries near Support with predefined risk just below the zone, targeting overhead Resistance.'
    ],
    
    tryItYourself: {
      instruction: 'Price tested ₹24,250 during the morning session and rallied. At 11:30 AM, price retested ₹24,250 and reversed upward with high volume. What does ₹24,250 represent?',
      options: [
        { id: 'A', label: 'A validated Support / Demand Zone', isCorrect: true, feedback: 'Correct. Institutional demand actively absorbed selling pressure at this level twice.' },
        { id: 'B', label: 'An overhead resistance barrier', isCorrect: false, feedback: 'Resistance lies above current price; this demand zone is underneath price.' },
        { id: 'C', label: 'An insignificant price fluctuation', isCorrect: false, feedback: 'Repeated turns at identical price levels indicate structural liquidity resting there.' }
      ]
    },
    
    quickQuestion: {
      question: 'What commonly occurs after price decisively breaks below a major support level?',
      options: [
        { text: 'The broken support level frequently flips into new resistance on subsequent retests (Role Reversal).', correct: true, explanation: 'Correct. Trapped buyers at broken support look to exit at break-even during retests, turning old support into new overhead supply.' },
        { text: 'Price permanently halts all movement forever.', correct: false, explanation: 'Incorrect. Markets transition into continuation or seek lower liquidity pools.' }
      ]
    },
    
    commonMistake: {
      mistakeTitle: 'Buying Directly Into Overhead Resistance',
      description: 'Novice traders frequently chase green candles directly into major resistance levels, only to suffer immediate pullbacks.',
      fixAdvice: 'Never enter long positions immediately below established resistance. Either enter near support on a pullback or wait for a confirmed breakout and retest above resistance.'
    },
    
    miniChallenge: {
      scenario: 'NIFTY is trading at 24,395. Major daily resistance is located at 24,400. Your trading checklist signals a buy.',
      question: 'What is the disciplined tactical decision?',
      choices: [
        { text: 'Wait: do not buy 5 points below major overhead resistance. Await a clean breakout or buy a pullback to support.', correct: true, feedback: 'Disciplined trade selection. Entering right into resistance offers poor asymmetric risk-to-reward.' },
        { text: 'Execute a maximum-size market buy order immediately.', correct: false, feedback: 'High-risk entry. Buying into overhead supply frequently triggers swift rejections.' }
      ]
    },
    
    explainItBack: {
      prompt: 'How do you characterize Support and Resistance in a trading strategy review?',
      options: [
        { text: 'Support represents institutional demand where buyers reliably absorb supply; Resistance represents overhead supply where selling pressure halts rallies.', isBest: true, comment: 'Precise, objective, and professional.' },
        { text: 'Support is a magic floor and resistance is a ceiling fan.', isBest: false, comment: 'Avoid juvenile analogies; express concepts through supply and demand mechanics.' }
      ]
    },
    
    summaryPoints: [
      'Support zones represent areas of buyer demand that halt downward price progression.',
      'Resistance zones represent areas of seller supply that cap upward price momentum.',
      'Plan entries near support with clear invalidation, targeting resistance.',
      'When support breaks, it frequently transitions into resistance on subsequent retests.'
    ],
    
    masteryCheck: {
      question: 'Why do professional traders prioritize buying near support rather than chasing extended rallies?',
      options: [
        { text: 'Buying near support allows a tight invalidation level just below the zone, maximizing risk-to-reward ratio', correct: true },
        { text: 'Because support levels never fail under any circumstances', correct: false },
        { text: 'Because exchange rules mandate buying only at round numbers', correct: false }
      ],
      practicalTask: 'Verify your demand and supply zone identification on the chart below.'
    },
    
    nextStep: {
      title: 'Module 3: Candlestick Anatomy & Price Discovery',
      description: 'Analyze Open, High, Low, and Close price action to decode market sentiment.'
    },
    
    basePrice: 24250,
    chartZoneLabel: 'Support Floor (₹24,240) & Resistance Ceiling (₹24,390)',
    swings: [
      {
        candleIndex: 4,
        type: 'SUPPORT',
        label: 'Support Floor (Bounce 1)',
        price: 24240,
        explanation: 'Price dropped, hit the floor at ₹24,240, and buyers bounced it straight up.',
        hint: 'Find the lowest point where price stopped dropping and turned upward.'
      },
      {
        candleIndex: 9,
        type: 'RESISTANCE',
        label: 'Resistance Ceiling (Rejection)',
        price: 24390,
        explanation: 'Price smacked into the ceiling at ₹24,390 and sellers pushed it back down.',
        hint: 'Find the roof level where the rally stopped and got rejected.'
      },
      {
        candleIndex: 14,
        type: 'SUPPORT',
        label: 'Support Floor (Bounce 2)',
        price: 24245,
        compareWithIndex: 4,
        explanation: 'The demand zone held again at ₹24,245, confirming institutional buyer defense.',
        hint: 'Compare this second bounce to the first bounce at ₹24,240.'
      },
      {
        candleIndex: 19,
        type: 'BREAKOUT',
        label: 'Breakout Through Resistance!',
        price: 24425,
        compareWithIndex: 9,
        explanation: 'Decisive green expansion candle breaks through the ₹24,390 resistance barrier with institutional momentum!',
        hint: 'Observe whether price respects the resistance barrier or cleanly closes above it.'
      }
    ]
  },

  'm1-3': {
    id: 'm1-3',
    title: 'Candlestick Anatomy & Price Discovery',
    subtitle: 'Analyze Open, High, Low, and Close dynamics to gauge buyer and seller conviction.',
    conceptWord: 'Candlestick',
    simpleMeaning: 'A visual bar displaying the Open, High, Low, and Close over a specific timeframe.',
    coreConceptSummary: 'Each candlestick records market auction data over a fixed timeframe. The candle body displays the net price displacement between the Open and Close (Green = Close > Open, indicating buyer dominance; Red = Close < Open, indicating seller dominance). The upper and lower wicks (shadows) mark intraday extremes and price rejection.',
    eli10Summary: 'A candle shows the Open, High, Low, and Close prices over time. The body shows net change, while wicks show price rejection.',
    
    whatYouWillLearn: 'Learn how to interpret candle bodies and rejection shadows to assess intra-period institutional conviction and exhaustion.',
    whyItMatters: 'Every completed candlestick provides objective feedback on who controlled the auction: aggressive buyers, aggressive sellers, or indecisive participants.',
    beforeYouStart: 'You already understand Trend and Support/Resistance. Now we inspect the micro-structure of individual 5-minute price bars.',
    
    realLifeExample: {
      headline: 'Price Auction & Volume Absorption',
      story: 'During a 5-minute interval, buyers may drive price 30 points higher. If institutional supply steps in and forces price to close near the period low, the resulting long upper wick signals decisive overhead rejection and buyer exhaustion.',
      icon: 'bar-chart-2'
    },
    
    simpleExplanation: [
      'The REAL BODY shows the range between the Opening price and Closing price.',
      'The WICKS (SHADOWS) mark the extreme High and Low reached during the period.',
      'A long lower wick at support indicates sellers attempted to push down, but buyers absorbed the volume and drove price back up (Bullish Pin Bar / Hammer).'
    ],
    
    visualExample: {
      title: 'Candlestick Anatomy: Body and Rejection Shadows',
      description: 'Open, Close, High extreme, Low extreme. Green candle represents bullish close above open; Red candle represents bearish close below open.',
      diagramType: 'TUG_OF_WAR'
    },
    
    stepByStep: [
      'Step 1: Check the color and body size. Large green body = dominant buyer demand. Large red body = dominant seller supply.',
      'Step 2: Check body proportion relative to total candle range. Narrow body with long wicks = indecision or volume absorption.',
      'Step 3: Analyze the wicks. A long tail on the bottom indicates demand absorbing selling pressure.',
      'Step 4: Interpret the candle in structural context at Support or Resistance zones.'
    ],
    
    tryItYourself: {
      instruction: 'A 5-minute candle tests a major Demand Zone, leaves a long lower wick, and closes near its high with a green body. What does this indicate?',
      options: [
        { id: 'A', label: 'Buyers absorbed selling volume and defended support (Bullish Rejection)', isCorrect: true, feedback: 'Correct. Sellers attempted to break support but were absorbed by institutional demand.' },
        { id: 'B', label: 'Sellers maintain total control of the market', isCorrect: false, feedback: 'Incorrect. If sellers were dominant, the candle would close at the period low.' },
        { id: 'C', label: 'No trading activity occurred', isCorrect: false, feedback: 'Active two-sided auction occurred across the entire wick range.' }
      ]
    },
    
    quickQuestion: {
      question: 'What does the uppermost point of an upper wick represent on a candlestick chart?',
      options: [
        { text: 'The Period High (the absolute highest executed price during that timeframe)', correct: true, explanation: 'Correct. The top wick tip indicates the maximum price reached before sellers stepped in.' },
        { text: 'The opening price of the period', correct: false, explanation: 'The open is defined by the top or bottom edge of the candle body, not the wick extreme.' }
      ]
    },
    
    commonMistake: {
      mistakeTitle: 'Executing Trades Before Candle Confirmation',
      description: 'Beginners often jump into trades while a candle is actively forming, only for late-period volume to reverse the candle into a trap.',
      fixAdvice: 'Always wait for the timeframe period to officially CLOSE before executing based on candle pattern confirmation.'
    },
    
    miniChallenge: {
      scenario: 'A strong red candle tests a daily support zone. In the final 30 seconds before closing, buyers surge in, lifting price to close in the upper 25% of the range.',
      question: 'Who controlled the auction outcome at candle close?',
      choices: [
        { text: 'Buyers defended the support level, creating a bullish absorption shadow.', correct: true, feedback: 'Correct analysis. Downside volume was fully absorbed before period close.' },
        { text: 'Sellers achieved a decisive structural breakdown.', correct: false, feedback: 'The support level held firm; sellers were unable to close below the zone.' }
      ]
    },
    
    explainItBack: {
      prompt: 'What is the analytical significance of a long candlestick wick?',
      options: [
        { text: 'A long wick represents price rejection: the market tested an extreme price, but opposing order flow absorbed the advance and pushed price back before period close.', isBest: true, comment: 'Accurate, insightful, and professional.' },
        { text: 'A wick is just a random line that has no meaning in trading.', isBest: false, comment: 'Wicks represent real volume transactions and rejection dynamics.' }
      ]
    },
    
    summaryPoints: [
      'Candlesticks map the continuous auction between buyers and sellers over a defined timeframe.',
      'The body reflects net price change; wicks reflect tested price extremes.',
      'Long wicks indicate decisive price rejection at critical levels.',
      'Always wait for candle close to avoid entering on unconfirmed intraday noise.'
    ],
    
    masteryCheck: {
      question: 'When a candle forms a prominent upper wick directly at resistance, what market behavior occurred?',
      options: [
        { text: 'Sellers decisively rejected higher prices, indicating resting supply absorbed buyer momentum', correct: true },
        { text: 'Buyers overwhelmed sellers completely', correct: false }
      ],
      practicalTask: 'Confirm your candlestick analysis on the practice chart.'
    },
    
    nextStep: {
      title: 'Module 4: Risk Management & The 1% Rule',
      description: 'Master capital preservation, invalidation levels, and disciplined position sizing.'
    },
    
    basePrice: 24300
  },

  'm1-4': {
    id: 'm1-4',
    title: 'Risk Management & Capital Preservation (The 1% Rule)',
    subtitle: 'Protect your portfolio by predefining trade invalidation and strictly capping loss per trade.',
    conceptWord: 'Stop Loss',
    simpleMeaning: 'An automatic exit order that terminates a losing trade at a predetermined invalidation price.',
    coreConceptSummary: 'A stop loss is an automatic risk-containment order placed at the exact price where your trade thesis is invalidated. By strictly risking no more than 1% of total portfolio equity on any single trade, a trader can sustain normal losing streaks without impairing capital survivability.',
    eli10Summary: 'A stop loss is an automatic exit order that protects your account by capping maximum loss to 1% of total capital on every trade.',
    
    whatYouWillLearn: 'Learn how to calculate maximum permissible risk per trade (The 1% Rule) and why predefined invalidation separates professional traders from gamblers.',
    whyItMatters: 'Without a stop loss, an adverse market move can destroy account equity. With disciplined risk containment, losses remain negligible and recovery is swift.',
    beforeYouStart: 'Professional traders operate with win rates between 45% and 60%. Edge stems from keeping losses small and asymmetric wins substantial.',
    
    realLifeExample: {
      headline: 'Asymmetric Risk Management & Capital Allocation',
      story: 'Professional proprietary desks calculate order size using strict risk math: Quantity = (Portfolio Equity × 1%) ÷ (Entry Price - Stop Loss Price). If the setup is invalidated, the trade exits automatically, preserving 99% of capital for the next opportunity.',
      icon: 'shield'
    },
    
    simpleExplanation: [
      'A STOP LOSS is an automatic order placed with your broker that exits the position if market price hits your invalidation level.',
      'THE 1% RULE dictates that on a ₹100,000 account, total loss on any single trade cannot exceed ₹1,000 under any circumstances.',
      'Position sizing must be calculated dynamically based on stop distance, never by arbitrary lot size.'
    ],
    
    visualExample: {
      title: 'Portfolio Capital Preservation Model',
      description: 'Account ₹100,000. Risk ceiling strictly capped at ₹1,000 (1%). Invalidation stop loss marked below support.',
      diagramType: 'HELMET_EXIT'
    },
    
    stepByStep: [
      'Step 1: Identify your structural entry level (e.g. ₹24,300).',
      'Step 2: Determine your structural invalidation level below support (e.g. ₹24,280 = 20 points risk).',
      'Step 3: Calculate position size: Max risk ₹1,000 ÷ 20 points risk = 50 shares maximum.',
      'Step 4: Submit your order with your stop loss actively linked in the execution engine.'
    ],
    
    tryItYourself: {
      instruction: 'On an account with ₹100,000 in virtual capital, following the 1% risk rule, what is the maximum loss you should accept on a single trade?',
      options: [
        { id: 'A', label: '₹1,000 (1% of ₹100,000)', isCorrect: true, feedback: 'Correct. Even 5 consecutive losses reduce account equity by less than 5% total.' },
        { id: 'B', label: '₹10,000 (10%)', isCorrect: false, feedback: 'Excessive risk. Consecutive losses would cause catastrophic account drawdown.' },
        { id: 'C', label: 'Entire ₹100,000 balance', isCorrect: false, feedback: 'Uncontrolled risk leads to total account failure.' }
      ]
    },
    
    quickQuestion: {
      question: 'Should a disciplined trader ever widen their Stop Loss when market price approaches the stop level?',
      options: [
        { text: 'Never. Moving a stop loss exposes capital to uncontrolled risk and violates trading rules.', correct: true, explanation: 'Correct. Accept the defined 1% loss and wait for the next validated trade setup.' },
        { text: 'Yes, widen the stop by 100 points and hope for a rebound', correct: false, explanation: 'Hoping against price action is the leading cause of retail portfolio blowups.' }
      ]
    },
    
    commonMistake: {
      mistakeTitle: 'Trading Without a Predefined Invalidation Level',
      description: 'Traders enter positions hoping price will rise without determining where their thesis is wrong, turning a small loss into a major drawdown.',
      fixAdvice: 'Always define and place your stop loss order simultaneously with your entry order. If the required risk exceeds 1%, adjust size or pass on the trade.'
    },
    
    miniChallenge: {
      scenario: 'You buy NIFTY at 24,350 with a stop loss at 24,330 (20 pts). Price drops to 24,330 and your stop triggers for a -₹1,000 loss.',
      question: 'What is the professional, disciplined response?',
      choices: [
        { text: 'Accept the 1% loss as a standard cost of doing business, log the trade in your journal, and maintain discipline.', correct: true, feedback: 'Professional mindset. You protected 99% of your capital according to plan.' },
        { text: 'Double position size and execute an immediate revenge trade.', correct: false, feedback: 'Emotional revenge trading compounds drawdowns.' }
      ]
    },
    
    explainItBack: {
      prompt: 'How do you define the function of a Stop Loss in portfolio risk management?',
      options: [
        { text: 'A stop loss enforces predetermined trade invalidation, ensuring single-trade losses are strictly capped and account survivability is guaranteed.', isBest: true, comment: 'Exemplary risk management definition.' },
        { text: 'A stop loss is an annoying feature that makes trades lose money.', isBest: false, comment: 'A stop loss is the foundation of capital longevity.' }
      ]
    },
    
    summaryPoints: [
      'A stop loss guarantees capital preservation by capping maximum downside.',
      'Never risk more than 1% of portfolio equity on any single position.',
      'Derive position size mathematically from stop loss distance.',
      'Never move or cancel an active stop loss order during an open trade.'
    ],
    
    masteryCheck: {
      question: 'Why is limiting single-trade risk to 1% essential for long-term trading survival?',
      options: [
        { text: 'Because you can endure normal distribution drawdowns and retain capital to execute future winning trades', correct: true },
        { text: 'Because 1% risk guarantees immediate 100% returns tomorrow', correct: false }
      ],
      practicalTask: 'Confirm your risk management calculation on the practice terminal.'
    },
    
    nextStep: {
      title: 'Module 5: Breakouts & Liquidity Traps',
      description: 'Learn to distinguish institutional momentum breakouts from false breakout liquidity traps.'
    },
    
    basePrice: 24350
  }
};

/**
 * Returns clean deterministic candlestick series tailored for visual concept playback (PRD V11.0 Section 2, 4)
 */
export function getModuleDeterministicCandles(moduleId: string): Candle[] {
  const times = [
    '09:15', '09:20', '09:25', '09:30', '09:35', '09:40', '09:45', '09:50',
    '09:55', '10:00', '10:05', '10:10', '10:15', '10:20', '10:25', '10:30',
    '10:35', '10:40', '10:45', '10:50', '10:55', '11:00'
  ];

  if (moduleId === 'm1-1') {
    // Uptrend with distinct Higher Highs (HH) and Higher Lows (HL)
    // Swings: Index 3 (H1: 24265), Index 6 (L1: 24220), Index 10 (HH: 24340), Index 14 (HL: 24285), Index 18 (HH: 24410)
    const ohlc = [
      { o: 24200, h: 24230, l: 24195, c: 24225, v: 34000 },
      { o: 24225, h: 24250, l: 24215, c: 24245, v: 41000 },
      { o: 24245, h: 24260, l: 24235, c: 24255, v: 38000 },
      { o: 24255, h: 24265, l: 24240, c: 24262, v: 49000 }, // #3 H1
      { o: 24260, h: 24262, l: 24235, c: 24240, v: 28000 },
      { o: 24240, h: 24245, l: 24225, c: 24228, v: 25000 },
      { o: 24228, h: 24232, l: 24220, c: 24222, v: 22000 }, // #6 L1
      { o: 24222, h: 24260, l: 24220, c: 24255, v: 52000 },
      { o: 24255, h: 24290, l: 24250, c: 24285, v: 58000 },
      { o: 24285, h: 24320, l: 24280, c: 24315, v: 64000 },
      { o: 24315, h: 24340, l: 24310, c: 24335, v: 71000 }, // #10 HH
      { o: 24335, h: 24338, l: 24305, c: 24310, v: 31000 },
      { o: 24310, h: 24315, l: 24290, c: 24295, v: 29000 },
      { o: 24295, h: 24300, l: 24288, c: 24290, v: 21000 },
      { o: 24290, h: 24295, l: 24285, c: 24288, v: 26000 }, // #14 HL
      { o: 24288, h: 24335, l: 24285, c: 24330, v: 62000 },
      { o: 24330, h: 24370, l: 24325, c: 24365, v: 69000 },
      { o: 24365, h: 24400, l: 24360, c: 24395, v: 76000 },
      { o: 24395, h: 24410, l: 24390, c: 24408, v: 82000 }, // #18 HH
      { o: 24408, h: 24412, l: 24385, c: 24390, v: 34000 },
      { o: 24390, h: 24430, l: 24388, c: 24425, v: 55000 },
      { o: 24425, h: 24440, l: 24415, c: 24435, v: 48000 }
    ];

    return ohlc.map((item, idx) => ({
      time: times[idx] || `T+${idx}`,
      open: item.o,
      high: item.h,
      low: item.l,
      close: item.c,
      volume: item.v
    }));
  }

  // Default / Module 2 Support & Resistance with Floor Bounces and Breakout
  const srOhlc = [
    { o: 24300, h: 24315, l: 24280, c: 24285, v: 32000 },
    { o: 24285, h: 24290, l: 24255, c: 24260, v: 37000 },
    { o: 24260, h: 24265, l: 24242, c: 24245, v: 42000 },
    { o: 24245, h: 24250, l: 24238, c: 24242, v: 29000 },
    { o: 24242, h: 24275, l: 24240, c: 24270, v: 61000 }, // #4 Support Bounce 1
    { o: 24270, h: 24310, l: 24265, c: 24305, v: 48000 },
    { o: 24305, h: 24350, l: 24300, c: 24345, v: 52000 },
    { o: 24345, h: 24380, l: 24340, c: 24375, v: 59000 },
    { o: 24375, h: 24390, l: 24365, c: 24388, v: 44000 }, // #8 Pre-ceiling
    { o: 24388, h: 24392, l: 24350, c: 24355, v: 51000 }, // #9 Resistance Rejection
    { o: 24355, h: 24360, l: 24315, c: 24320, v: 36000 },
    { o: 24320, h: 24325, l: 24280, c: 24285, v: 39000 },
    { o: 24285, h: 24290, l: 24250, c: 24255, v: 43000 },
    { o: 24255, h: 24260, l: 24242, c: 24248, v: 28000 },
    { o: 24248, h: 24285, l: 24245, c: 24280, v: 68000 }, // #14 Support Bounce 2
    { o: 24280, h: 24325, l: 24275, c: 24320, v: 56000 },
    { o: 24320, h: 24365, l: 24315, c: 24360, v: 63000 },
    { o: 24360, h: 24390, l: 24355, c: 24385, v: 67000 },
    { o: 24385, h: 24400, l: 24380, c: 24395, v: 72000 },
    { o: 24395, h: 24430, l: 24390, c: 24425, v: 95000 }, // #19 Breakout!
    { o: 24425, h: 24450, l: 24420, c: 24445, v: 88000 },
    { o: 24445, h: 24460, l: 24435, c: 24455, v: 74000 }
  ];

  return srOhlc.map((item, idx) => ({
    time: times[idx] || `T+${idx}`,
    open: item.o,
    high: item.h,
    low: item.l,
    close: item.c,
    volume: item.v
  }));
}

export { getLessonContent, getLocalizedModuleContent } from './localizedModulesData';


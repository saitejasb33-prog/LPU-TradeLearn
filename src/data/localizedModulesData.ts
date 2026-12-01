// src/data/localizedModulesData.ts
// Centralized Decoupled Multilingual Content Store for TRADEMASTER Learn Academy
// Supports EN, HI, HINGLISH with automatic fallback and missing key warnings.

import { AppLanguage } from '../types';
import { SimpleModuleContent } from './simpleModulesData';
import { COMPREHENSIVE_MODULES } from './comprehensiveCurriculumData';

export const LOCALIZED_MODULES: Record<AppLanguage, Record<string, SimpleModuleContent>> = {
  EN: {
    ...COMPREHENSIVE_MODULES,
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
  },

  HI: {
    'm1-1': {
      id: 'm1-1',
      title: 'मार्केट स्ट्रक्चर और प्राइस ट्रेंड्स',
      subtitle: 'पहचानें कि क्या कीमत एक अपट्रेंड, डाउनट्रेंड या ट्रेडिंग रेंज विकसित कर रही है।',
      conceptWord: 'ट्रेंड (Trend)',
      simpleMeaning: 'समय के साथ कीमत की सामान्य दिशात्मक गति।',
      coreConceptSummary: 'एक अपट्रेंड का मतलब है कि कीमत लगातार हायर हाई (Higher Highs) और हायर लो (Higher Lows) बना रही है (उदा. ₹100 → ₹105 → ₹102 → ₹110 → ₹106 → ₹115)। यह दर्शाता है कि खरीदार कीमत को ऊपर धकेल रहे हैं और पुलबैक पिछले निचले स्तरों के ऊपर बने हुए हैं। एक डाउनट्रेंड लोअर लो और लोअर हाई बनाता है, जबकि एक रेंज दो क्षैतिज सीमाओं के बीच दोलन करती है।',
      eli10Summary: 'अपट्रेंड का अर्थ है कि खरीदार सप्लाई को सोखते हुए हायर हाई और हायर लो बनाते हैं। डाउनट्रेंड लोअर लो बनाता है और साइडवेज रेंज एक निश्चित दायरे में घूमती है।',
      whatYouWillLearn: 'इस मॉड्यूल में, आप लाइव प्राइस एक्शन पर स्विंग हाई और स्विंग लो का उपयोग करके व्यवस्थित रूप से मार्केट की दिशा की पहचान करना सीखेंगे।',
      whyItMatters: 'मुख्य ट्रेंड की दिशा में ट्रेड करने से सकारात्मक प्रत्याशा (Positive Expectancy) मिलती है और ट्रेड फेल होने का जोखिम घटता है।',
      beforeYouStart: 'कीमत की गति निरंतर नीलामी प्रक्रिया को दर्शाती है: जब कुल मांग (Demand) आपूर्ति (Supply) से अधिक होती है, कीमत बढ़ती है; जब आपूर्ति मांग से अधिक होती है, कीमत गिरती है।',
      realLifeExample: {
        headline: 'संस्थागत ऑर्डर फ्लो और पुलबैक',
        story: 'बड़े संस्थागत खरीदार लहरों में ऑर्डर निष्पादित करते हैं। जैसे ही शुरुआती खरीदारी कीमत को ₹100 से ₹105 पर ले जाती है, थोड़ा मुनाफावसूली ₹102 तक संक्षिप्त पुलबैक लाती है। जब खरीदार दोबारा प्रवेश कर कीमत को ₹110 पर ले जाते हैं, तो यह पुष्टि होती है कि डिमांड पिछले ₹100 के आधार से काफी मजबूत बनी हुई है।',
        icon: 'trending-up'
      },
      simpleExplanation: [
        'एक अपट्रेंड की पहचान हायर हाई (HH) और हायर लो (HL) से होती है।',
        'एक डाउनट्रेंड की पहचान लोअर लो (LL) और लोअर हाई (LH) से होती है।',
        'एक साइडवेज रेंज तब बनती है जब कीमत किसी दिशात्मक ब्रेकआउट के बिना क्षैतिज सपोर्ट और रेजिस्टेंस के बीच घूमती है।'
      ],
      visualExample: {
        title: 'तीन प्राथमिक बाज़ार वातावरण',
        description: 'हरी चढ़ती सीढ़ियाँ (अपट्रेंड), लाल उतरती सीढ़ियाँ (डाउनट्रेंड), नीला क्षैतिज चैनल (ट्रेडिंग रेंज)।',
        diagramType: 'TREND'
      },
      stepByStep: [
        'कदम 1: संबंधित टाइमफ्रेम पर चार्ट को बाएं से दाएं ध्यान से देखें।',
        'कदम 2: जांचें कि क्या स्विंग हाई लगातार ऊपर बढ़ रहे हैं (हायर हाई)। यदि हाँ, तो मार्केट अपट्रेंड में है।',
        'कदम 3: जांचें कि क्या स्विंग लो लगातार नीचे गिर रहे हैं (लोअर लो)। यदि हाँ, तो मार्केट डाउनट्रेंड में है।',
        'कदम 4: यदि हाई और लो समानांतर सीमाओं के भीतर सीमित हैं, तो मार्केट को साइडवेज रेंज वर्गीकृत करें।'
      ],
      tryItYourself: {
        instruction: 'कीमत 24,200 से शुरू हुई, 24,220 तक पुलबैक किया, 24,340 तक उछली, 24,285 का परीक्षण किया और 24,410 तक पहुंची। यह मार्केट कैसे संरचित है?',
        options: [
          { id: 'A', label: 'अपट्रेंड (हायर हाई और हायर लो)', isCorrect: true, feedback: 'बिल्कुल सही। प्रत्येक स्विंग हाई और स्विंग लो पिछले बेंचमार्क से ऊपर बना है।' },
          { id: 'B', label: 'डाउनट्रेंड (लोअर लो और लोअर हाई)', isCorrect: false, feedback: 'ध्यान दें कि स्विंग लो ऊपर बढ़ रहे हैं, जो खरीदारों की मजबूत मांग को दर्शाता है।' },
          { id: 'C', label: 'साइडवेज ट्रेडिंग रेंज', isCorrect: false, feedback: 'कीमत ने स्पष्ट ऊपर की दिशा में 200 से अधिक अंकों की बढ़त हासिल की है।' }
        ]
      },
      quickQuestion: {
        question: 'यदि किसी स्थापित अपट्रेंड के दौरान एक अकेली लाल कैंडल बनती है, तो क्या यह ट्रेंड को अमान्य करती है?',
        options: [
          { text: 'हाँ, पहली लाल कैंडल पर तुरंत बाहर निकलें', correct: false, explanation: 'गलत। ट्रेंड्स संरचनात्मक अमान्यता के बिना अक्सर सामान्य रिट्रेसमेंट लेते हैं।' },
          { text: 'नहीं, छोटे पुलबैक चालू अपट्रेंड के भीतर सामान्य रिट्रेसमेंट हैं।', correct: true, explanation: 'सही। जब तक कीमत पिछले प्रमुख स्विंग लो के ऊपर बनी रहती है, अपट्रेंड बरकरार रहता है।' }
        ]
      },
      commonMistake: {
        mistakeTitle: 'इंट्राडे रिट्रेसमेंट को ट्रेंड रिवर्सल समझने की भूल',
        description: 'अनुभवहीन ट्रेडर्स पहली विपरीत कैंडल देखकर घबरा जाते हैं और सही ट्रेंड वाले ट्रेड्स से समय से पहले बाहर निकल जाते हैं।',
        fixAdvice: 'यह निष्कर्ष निकालने से पहले कि ट्रेंड पलट गया है, हमेशा व्यापक मार्केट स्ट्रक्चर (हायर हाई और हायर लो) का आकलन करें।'
      },
      miniChallenge: {
        scenario: 'NIFTY 24,250 से 24,320 तक चढ़ा, 24,290 तक पुलबैक किया और 24,370 पर ब्रेकआउट दिया। अब 5-मिनट की एक छोटी लाल कैंडल बन रही है।',
        question: 'अनुशासित विश्लेषणात्मक कार्रवाई क्या है?',
        choices: [
          { text: 'पोजीशन बनाए रखें: 24,290 पर बना संरचनात्मक हायर लो पूरी तरह सुरक्षित है।', correct: true, feedback: 'सही अनुशासन। जब तक पिछला स्विंग लो नहीं टूटता, खरीदार नियंत्रण में हैं।' },
          { text: 'मुख्य ट्रेंड के विपरीत तुरंत शॉर्ट पोजीशन बनाएं।', correct: false, feedback: 'मजबूत मोमेंटम के खिलाफ ट्रेंड-विरोधी शॉर्टिंग में असफलता की संभावना बहुत अधिक होती है।' }
        ]
      },
      explainItBack: {
        prompt: 'कौन सी परिभाषा पेशेवर ट्रेडिंग डेस्क के लिए मार्केट ट्रेंड को सबसे अच्छी तरह व्यक्त करती है?',
        options: [
          { text: 'ट्रेंड प्राइस एक्शन का दिशात्मक संवेग है—अपट्रेंड में हायर हाई और हायर लो, डाउनट्रेंड में लोअर लो, या एक क्षैतिज रेंज में दोलन करना।', isBest: true, comment: 'स्पष्ट, सटीक और पेशेवर व्याख्या।' },
          { text: 'ट्रेंड एक अप्रत्याशित रेखा है जो किसी के एक शेयर खरीदने पर बदल जाती है।', isBest: false, comment: 'गलत। ट्रेंड संस्थागत ऑर्डर फ्लो की निरंतरता को दर्शाता है।' }
        ]
      },
      summaryPoints: [
        'मार्केट ट्रेंड कीमत के विस्थापन की मुख्य दिशा को परिभाषित करता है।',
        'अपट्रेंड क्रमिक रूप से हायर हाई और हायर लो बनाते हैं।',
        'डाउनट्रेंड क्रमिक रूप से लोअर हाई और लोअर लो बनाते हैं।',
        'मामूली पुलबैक और वास्तविक संरचनात्मक ब्रेक के बीच अंतर पहचानें।'
      ],
      masteryCheck: {
        question: 'क्या पुष्टि करता है कि एक अपट्रेंड संरचनात्मक रूप से स्वस्थ है?',
        options: [
          { text: 'कीमत नए हायर हाई बनाती है और पिछले हायर लो की सफलतापूर्वक रक्षा करती है', correct: true },
          { text: 'बिना किसी लाल कैंडल के कीमत लगातार ऊपर जाती रहे', correct: false },
          { text: 'सोशल मीडिया पर सभी लोग बुलिश हों', correct: false }
        ],
        practicalTask: 'मॉड्यूल 2 अनलॉक करने के लिए नीचे दिए गए चार्ट पर अपनी समझ की पुष्टि करें।'
      },
      nextStep: {
        title: 'मॉड्यूल 2: सपोर्ट और रेजिस्टेंस',
        description: 'जांचें कि प्रमुख डिमांड फ्लोर्स और ओवरहेड सप्लाई सीलिंग्स कीमत के मोड़ों को कैसे नियंत्रित करते हैं।'
      },
      basePrice: 24200,
      chartZoneLabel: 'अपट्रेंड चैनल (HH / HL)',
      swings: [
        {
          candleIndex: 3,
          type: 'HH',
          label: 'हाई 1 (बेंचमार्क)',
          price: 24265,
          explanation: 'शुरुआती बढ़त ने ₹24,265 पर हमारा पहला बेंचमार्क स्विंग हाई बनाया।',
          hint: 'देखें कि सुबह के शुरुआती उछाल के बाद कीमत ने पहली बार कहाँ विराम लिया।'
        },
        {
          candleIndex: 6,
          type: 'HL',
          label: 'लो 1 (बेंचमार्क)',
          price: 24220,
          explanation: 'कीमत ने थोड़ा सांस लिया और ₹24,220 पर खरीदार मिले।',
          hint: 'अगले हरे उछाल से पहले सबसे निचला डिप खोजें।'
        },
        {
          candleIndex: 10,
          type: 'HH',
          label: 'हायर हाई (HH)',
          price: 24340,
          compareWithIndex: 3,
          explanation: 'यह हाई (₹24,340) पिछले ₹24,265 के हाई से ऊंचा है। इसे हायर हाई (HH) कहते हैं!',
          hint: 'इस चोटी की तुलना ₹24,265 के हाई 1 से करें। क्या यह ऊंचा है या नीचा?'
        },
        {
          candleIndex: 14,
          type: 'HL',
          label: 'हायर लो (HL)',
          price: 24285,
          compareWithIndex: 6,
          explanation: 'यह डिप ₹24,285 पर रुका, जो पुराने लो ₹24,220 से काफी ऊपर है। यह हायर लो (HL) है!',
          hint: 'इस डिप की तुलना पुराने ₹24,220 से करें। क्या खरीदार इस बार ऊपर आए?'
        },
        {
          candleIndex: 18,
          type: 'HH',
          label: 'हायर हाई (HH)',
          price: 24410,
          compareWithIndex: 10,
          explanation: 'कीमत ₹24,410 पर ब्रेकआउट करती है, एक और हायर हाई (HH) बनाती है। अपट्रेंड बेहद मजबूत है!',
          hint: 'क्या यह नया पीक पिछले ₹24,340 स्तर से ऊपर है?'
        }
      ]
    },
    'm1-2': {
      id: 'm1-2',
      title: 'सपोर्ट और रेजिस्टेंस (डिमांड और सप्लाई ज़ोन)',
      subtitle: 'प्रमुख संस्थागत डिमांड ज़ोन और ओवरहेड सप्लाई बाधाओं की पहचान करें।',
      conceptWord: 'सपोर्ट और रेजिस्टेंस',
      simpleMeaning: 'सपोर्ट वह स्तर है जहाँ खरीदार गिरावट को रोकते हैं; रेजिस्टेंस वह स्तर है जहाँ विक्रेता रैली को रोकते हैं।',
      coreConceptSummary: 'सपोर्ट एक ऐसा मूल्य स्तर या ज़ोन है जहाँ खरीदारी की मांग बिकवाली के दबाव को दूर करने और गिरावट को रोकने के लिए पर्याप्त मजबूत होती है। रेजिस्टेंस एक ऐसा क्षेत्र है जहाँ बिकवाली की आपूर्ति खरीदारी की मांग पर हावी हो जाती है। जब सपोर्ट निर्णायक रूप से टूट जाता है, तो यह अक्सर नए रेजिस्टेंस में बदल जाता है (रोल रिवर्सल)।',
      eli10Summary: 'सपोर्ट एक ऐसा ज़ोन है जहाँ खरीदार कीमत को गिरने से बचाते हैं। रेजिस्टेंस एक ऐसा ज़ोन है जहाँ विक्रेता कीमत को आगे बढ़ने से रोकते हैं।',
      whatYouWillLearn: 'सीखें कि संस्थागत डिमांड ज़ोन (सपोर्ट) की पहचान कैसे करें जहाँ खरीदार आते हैं, और सप्लाई ज़ोन (रेजिस्टेंस) जहाँ बिकवाली वॉल्यूम रैलियों को रोकती है।',
      whyItMatters: 'सत्यापित सपोर्ट के पास ट्रेड में प्रवेश करने से तंग स्टॉप लॉस और अनुकूल रिस्क-रिवॉर्ड अनुपात के साथ सटीक जोखिम प्रबंधन संभव होता है।',
      beforeYouStart: 'कीमत लिक्विडिटी एकाग्रता के क्षेत्रों के बीच तरंगों में चलती है। अब हम उन मोड़ बिंदुओं की पहचान करते हैं जहाँ आपूर्ति और मांग संतुलन बदलता है।',
      realLifeExample: {
        headline: 'ऑर्डर ब्लॉक और लिक्विडिटी एकाग्रता',
        story: 'जब बड़े संस्थागत भागीदार ₹24,250 पर बड़े लिमिट बाय ऑर्डर रखते हैं, तो उस ज़ोन में आने वाली किसी भी गिरावट को मांग द्वारा सोख लिया जाता है, जिससे कीमत ऊपर पलट जाती है। इसके विपरीत, ₹24,400 पर संस्थागत मुनाफावसूली सप्लाई सीलिंग बनाती है।',
        icon: 'layers'
      },
      simpleExplanation: [
        'सपोर्ट (SUPPORT) एक डिमांड ज़ोन है: खरीदार मूल्यांकन को आकर्षक मानते हैं और बिकवाली को सोख लेते हैं, जिससे गिरावट रुक जाती है।',
        'रेजिस्टेंस (RESISTANCE) एक सप्लाई ज़ोन है: विक्रेता इन्वेंट्री बेचते हैं या शॉर्ट्स शुरू करते हैं, जिससे बढ़त रुक जाती है।',
        'सपोर्ट और रेजिस्टेंस पतले मूल्य बिंदुओं के बजाय ज़ोन (परिसर) के रूप में कार्य करते हैं।'
      ],
      visualExample: {
        title: 'डिमांड (सपोर्ट) बनाम सप्लाई (रेजिस्टेंस) ज़ोन',
        description: '₹24,250 पर हरा क्षैतिज डिमांड ज़ोन जहाँ कीमत बार-बार उछलती है। ₹24,400 पर लाल सप्लाई ज़ोन जहाँ बढ़त रुक जाती है।',
        diagramType: 'FLOOR_CEILING'
      },
      stepByStep: [
        'कदम 1: उन स्विंग पिवट लो का पता लगाएं जहाँ कीमत ने बिकवाली रोकी और कम से कम दो बार ऊपर पलटी। इसे डिमांड ज़ोन (सपोर्ट) चिह्नित करें।',
        'कदम 2: उन स्विंग पिवट हाई का पता लगाएं जहाँ कीमत ने रैली की और कम से कम दो बार अस्वीकृति का सामना किया। इसे सप्लाई ज़ोन (रेजिस्टेंस) चिह्नित करें।',
        'कदम 3: सपोर्ट के पास प्रवेश की योजना बनाएं, जिसमें ज़ोन के ठीक नीचे पूर्वनिर्धारित स्टॉप लॉस हो और लक्ष्य रेजिस्टेंस हो।'
      ],
      tryItYourself: {
        instruction: 'कीमत ने सुबह ₹24,250 का परीक्षण किया और उछली। 11:30 बजे, कीमत ने फिर से ₹24,250 का परीक्षण किया और भारी वॉल्यूम के साथ ऊपर पलटी। ₹24,250 क्या दर्शाता है?',
        options: [
          { id: 'A', label: 'एक मान्य सपोर्ट / डिमांड ज़ोन', isCorrect: true, feedback: 'सही। संस्थागत मांग ने इस स्तर पर बिकवाली के दबाव को दो बार सक्रिय रूप से सोख लिया।' },
          { id: 'B', label: 'एक ओवरहेड रेजिस्टेंस बाधा', isCorrect: false, feedback: 'रेजिस्टेंस वर्तमान कीमत से ऊपर होता है; यह डिमांड ज़ोन कीमत के नीचे स्थित है।' },
          { id: 'C', label: 'एक महत्वहीन मूल्य उतार-चढ़ाव', isCorrect: false, feedback: 'समान मूल्य स्तरों पर बार-बार मुड़ना वहाँ लिक्विडिटी की उपस्थिति को दर्शाता है।' }
        ]
      },
      quickQuestion: {
        question: 'जब कीमत किसी बड़े सपोर्ट स्तर से निर्णायक रूप से नीचे टूट जाती है तो आमतौर पर क्या होता है?',
        options: [
          { text: 'टूटा हुआ सपोर्ट स्तर बाद के रीटेस्ट पर नए रेजिस्टेंस में बदल जाता है (रोल रिवर्सल)।', correct: true, explanation: 'सही। टूटे सपोर्ट पर फंसे खरीदार रीटेस्ट के दौरान बराबर पर निकलने की कोशिश करते हैं, जिससे पुराना सपोर्ट नया रेजिस्टेंस बन जाता है।' },
          { text: 'कीमत हमेशा के लिए स्थायी रूप से रुक जाती है।', correct: false, explanation: 'गलत। मार्केट गति जारी रखता है या निचले लिक्विडिटी पूल की तलाश करता है।' }
        ]
      },
      commonMistake: {
        mistakeTitle: 'रेजिस्टेंस के ठीक नीचे सीधे खरीदारी करना',
        description: 'नौसिखिए ट्रेडर्स अक्सर प्रमुख रेजिस्टेंस स्तरों के ठीक नीचे हरी कैंडल्स के पीछे भागते हैं, जिससे उन्हें तत्काल नुकसान उठाना पड़ता है।',
        fixAdvice: 'स्थापित रेजिस्टेंस के ठीक नीचे कभी भी लॉन्ग पोजीशन न लें। या तो सपोर्ट पर पुलबैक पर प्रवेश करें या ब्रेकआउट और रीटेस्ट की प्रतीक्षा करें।'
      },
      miniChallenge: {
        scenario: 'NIFTY 24,395 पर ट्रेड कर रहा है। प्रमुख दैनिक रेजिस्टेंस 24,400 पर स्थित है। आपकी चेकलिस्ट खरीदारी का संकेत देती है।',
        question: 'अनुशासित सामरिक निर्णय क्या है?',
        choices: [
          { text: 'प्रतीक्षा करें: प्रमुख ओवरहेड रेजिस्टेंस से 5 अंक नीचे न खरीदें। एक साफ ब्रेकआउट या सपोर्ट पर पुलबैक का इंतज़ार करें।', correct: true, feedback: 'अनुशासित निर्णय। रेजिस्टेंस के ठीक नीचे प्रवेश करने पर खराब रिस्क-रिवॉर्ड मिलता है।' },
          { text: 'तुरंत अधिकतम आकार का मार्केट बाय ऑर्डर निष्पादित करें।', correct: false, feedback: 'उच्च जोखिम वाला प्रवेश। ओवरहेड सप्लाई में खरीदने से तुरंत रिजेक्शन मिलता है।' }
        ]
      },
      explainItBack: {
        prompt: 'आप ट्रेडिंग रणनीति समीक्षा में सपोर्ट और रेजिस्टेंस को कैसे वर्णित करते हैं?',
        options: [
          { text: 'सपोर्ट संस्थागत मांग का प्रतिनिधित्व करता है जहाँ खरीदार आपूर्ति को सोखते हैं; रेजिस्टेंस ओवरहेड आपूर्ति का प्रतिनिधित्व करता है जहाँ बिकवाली रैलियों को रोकती है।', isBest: true, comment: 'सटीक, वस्तुनिष्ठ और पेशेवर।' },
          { text: 'सपोर्ट एक जादुई फर्श है और रेजिस्टेंस छत का पंखा है।', isBest: false, comment: 'अपरिपक्व उपमाओं से बचें; अवधारणाओं को आपूर्ति और मांग के रूप में व्यक्त करें।' }
        ]
      },
      summaryPoints: [
        'सपोर्ट ज़ोन खरीदार मांग के क्षेत्रों का प्रतिनिधित्व करते हैं जो गिरावट को रोकते हैं।',
        'रेजिस्टेंस ज़ोन विक्रेता आपूर्ति के क्षेत्रों का प्रतिनिधित्व करते हैं जो बढ़त को रोकते हैं।',
        'स्पष्ट अमान्यता के साथ सपोर्ट के पास प्रवेश की योजना बनाएं, लक्ष्य रेजिस्टेंस रखें।',
        'जब सपोर्ट टूटता है, तो यह अक्सर बाद के रीटेस्ट पर रेजिस्टेंस में बदल जाता है।'
      ],
      masteryCheck: {
        question: 'पेशेवर ट्रेडर्स रैलियों का पीछा करने के बजाय सपोर्ट के पास खरीदने को प्राथमिकता क्यों देते हैं?',
        options: [
          { text: 'सपोर्ट के पास खरीदने से ज़ोन के ठीक नीचे एक तंग स्टॉप लॉस मिलता है, जिससे रिस्क-रिवॉर्ड अनुपात अधिकतम होता है', correct: true },
          { text: 'क्योंकि सपोर्ट स्तर कभी भी किसी भी परिस्थिति में विफल नहीं होते हैं', correct: false },
          { text: 'क्योंकि एक्सचेंज के नियम केवल गोल संख्याओं पर खरीदने का आदेश देते हैं', correct: false }
        ],
        practicalTask: 'नीचे दिए गए चार्ट पर अपनी डिमांड और सप्लाई ज़ोन पहचान की पुष्टि करें।'
      },
      nextStep: {
        title: 'मॉड्यूल 3: कैंडलस्टिक एनाटॉमी और मूल्य खोज',
        description: 'मार्केट भावना को डिकोड करने के लिए ओपन, हाई, लो और क्लोज प्राइस एक्शन का विश्लेषण करें।'
      },
      basePrice: 24250,
      chartZoneLabel: 'सपोर्ट फ्लोर (₹24,240) और रेजिस्टेंस सीलिंग (₹24,390)',
      swings: [
        {
          candleIndex: 4,
          type: 'SUPPORT',
          label: 'सपोर्ट फ्लोर (बाउंस 1)',
          price: 24240,
          explanation: 'कीमत गिरी, ₹24,240 पर सपोर्ट से टकराई, और खरीदारों ने इसे सीधे ऊपर उछाल दिया।',
          hint: 'वह सबसे निचला बिंदु खोजें जहाँ कीमत गिरना बंद हुई और ऊपर मुड़ी।'
        },
        {
          candleIndex: 9,
          type: 'RESISTANCE',
          label: 'रेजिस्टेंस सीलिंग (रिजेक्शन)',
          price: 24390,
          explanation: 'कीमत ₹24,390 पर छत से टकराई और विक्रेताओं ने इसे वापस नीचे धकेल दिया।',
          hint: 'वह उच्चतम स्तर खोजें जहाँ रैली रुकी और अस्वीकृत हुई।'
        },
        {
          candleIndex: 14,
          type: 'SUPPORT',
          label: 'सपोर्ट फ्लोर (बाउंस 2)',
          price: 24245,
          compareWithIndex: 4,
          explanation: 'डिमांड ज़ोन ₹24,245 पर फिर से रुका, संस्थागत खरीदार सुरक्षा की पुष्टि करता है।',
          hint: 'इस दूसरे बाउंस की तुलना ₹24,240 के पहले बाउंस से करें।'
        },
        {
          candleIndex: 19,
          type: 'BREAKOUT',
          label: 'रेजिस्टेंस के पार ब्रेकआउट!',
          price: 24425,
          compareWithIndex: 9,
          explanation: 'निर्णायक हरी कैंडल संस्थागत मोमेंटम के साथ ₹24,390 के रेजिस्टेंस को तोड़ती है!',
          hint: 'देखें कि क्या कीमत रेजिस्टेंस का सम्मान करती है या इसके ऊपर मजबूती से बंद होती है।'
        }
      ]
    },
    'm1-3': {
      id: 'm1-3',
      title: 'कैंडलस्टिक एनाटॉमी और प्राइस डिस्कवरी',
      subtitle: 'खरीदार और विक्रेता के इरादे का आकलन करने के लिए ओपन, हाई, लो और क्लोज गतिशीलता का विश्लेषण करें।',
      conceptWord: 'कैंडलस्टिक (Candlestick)',
      simpleMeaning: 'एक निश्चित समय-सीमा में ओपन, हाई, लो और क्लोज प्रदर्शित करने वाला एक विजुअल बार।',
      coreConceptSummary: 'प्रत्येक कैंडलस्टिक एक निश्चित समय-सीमा में बाज़ार नीलामी डेटा रिकॉर्ड करती है। कैंडल की बॉडी ओपन और क्लोज के बीच शुद्ध मूल्य अंतर को प्रदर्शित करती है (हरी = क्लोज > ओपन, खरीदार प्रभुत्व; लाल = क्लोज < ओपन, विक्रेता प्रभुत्व)। ऊपरी और निचली बत्तियां (Wicks) चरम कीमतों और मूल्य अस्वीकृति को दर्शाती हैं।',
      eli10Summary: 'एक कैंडल समय के साथ ओपन, हाई, लो और क्लोज कीमतें दिखाती है। बॉडी बदलाव दिखाती है और विक्स रिजेक्शन दिखाती हैं।',
      whatYouWillLearn: 'संस्थागत दृढ़ विश्वास और थकावट का आकलन करने के लिए कैंडल बॉडी और रिजेक्शन शैडोज़ की व्याख्या करना सीखें।',
      whyItMatters: 'प्रत्येक पूर्ण कैंडलस्टिक इस बात पर वस्तुनिष्ठ प्रतिक्रिया देती है कि नीलामी पर किसका नियंत्रण था: आक्रामक खरीदार, आक्रामक विक्रेता, या अनिर्णायक प्रतिभागी।',
      beforeYouStart: 'आप पहले से ही ट्रेंड और सपोर्ट/रेजिस्टेंस को समझते हैं। अब हम व्यक्तिगत 5-मिनट के प्राइस बार्स का सूक्ष्म निरीक्षण करते हैं।',
      realLifeExample: {
        headline: 'प्राइस ऑक्शन और वॉल्यूम अवशोषण',
        story: '5-मिनट के अंतराल में, खरीदार कीमत को 30 अंक ऊपर ले जा सकते हैं। यदि संस्थागत आपूर्ति कदम रखती है और कीमत को अवधि के निचले स्तर के पास बंद होने पर मजबूर करती है, तो परिणामी लंबी ऊपरी विक निर्णायक अस्वीकृति का संकेत देती है।',
        icon: 'bar-chart-2'
      },
      simpleExplanation: [
        'रियल बॉडी (Real Body) ओपनिंग और क्लोजिंग मूल्य के बीच की सीमा दिखाती है।',
        'विक्स या शैडोज़ (Wicks/Shadows) उस अवधि के दौरान पहुंचे चरम हाई और लो को चिह्नित करती हैं।',
        'सपोर्ट पर एक लंबी निचली विक दर्शाती है कि विक्रेताओं ने नीचे धकेलने का प्रयास किया, लेकिन खरीदारों ने वॉल्यूम को सोख लिया और कीमत को वापस ऊपर कर दिया (बुलिश पिन बार / हैमर)।'
      ],
      visualExample: {
        title: 'कैंडलस्टिक एनाटॉमी: बॉडी और रिजेक्शन शैडोज़',
        description: 'ओपन, क्लोज, हाई चरम, लो चरम। हरी कैंडल ओपन से ऊपर क्लोज का प्रतिनिधित्व करती है; लाल कैंडल ओपन से नीचे क्लोज का प्रतिनिधित्व करती है।',
        diagramType: 'TUG_OF_WAR'
      },
      stepByStep: [
        'कदम 1: रंग और बॉडी का आकार जांचें। बड़ी हरी बॉडी = खरीदार मांग हावी। बड़ी लाल बॉडी = विक्रेता आपूर्ति हावी।',
        'कदम 2: कुल कैंडल रेंज के सापेक्ष बॉडी अनुपात जांचें। लंबी विक्स वाली संकीर्ण बॉडी = अनिर्णय या वॉल्यूम अवशोषण।',
        'कदम 3: विक्स का विश्लेषण करें। नीचे एक लंबी पूंछ बिकवाली के दबाव को सोखने वाली मांग का संकेत देती है।',
        'कदम 4: सपोर्ट या रेजिस्टेंस ज़ोन पर संरचनात्मक संदर्भ में कैंडल की व्याख्या करें।'
      ],
      tryItYourself: {
        instruction: 'एक 5-मिनट की कैंडल प्रमुख डिमांड ज़ोन का परीक्षण करती है, एक लंबी निचली विक छोड़ती है, और हरी बॉडी के साथ अपने हाई के पास बंद होती है। यह क्या दर्शाता है?',
        options: [
          { id: 'A', label: 'खरीदारों ने बिकवाली वॉल्यूम को सोख लिया और सपोर्ट की रक्षा की (बुलिश रिजेक्शन)', isCorrect: true, feedback: 'सही। विक्रेताओं ने सपोर्ट तोड़ने का प्रयास किया लेकिन संस्थागत मांग द्वारा सोख लिए गए।' },
          { id: 'B', label: 'विक्रेताओं का बाज़ार पर पूर्ण नियंत्रण बना हुआ है', isCorrect: false, feedback: 'गलत। यदि विक्रेता हावी होते, तो कैंडल अवधि के निचले स्तर पर बंद होती।' },
          { id: 'C', label: 'कोई व्यापारिक गतिविधि नहीं हुई', isCorrect: false, feedback: 'पूरी विक रेंज में सक्रिय दोतरफा नीलामी हुई।' }
        ]
      },
      quickQuestion: {
        question: 'कैंडलस्टिक चार्ट पर ऊपरी विक का सबसे ऊपरी सिरा क्या दर्शाता है?',
        options: [
          { text: 'अवधि का उच्चतम मूल्य (उस समय-सीमा के दौरान निष्पादित सबसे ऊंचा मूल्य)', correct: true, explanation: 'सही। शीर्ष विक टिप विक्रेताओं के आने से पहले पहुंची अधिकतम कीमत को दर्शाती है।' },
          { text: 'उस अवधि का ओपनिंग मूल्य', correct: false, explanation: 'ओपन कैंडल बॉडी के किनारे से तय होता है, विक के छोर से नहीं।' }
        ]
      },
      commonMistake: {
        mistakeTitle: 'कैंडल बंद होने से पहले ट्रेड लेना',
        description: 'शुरुआती ट्रेडर्स अक्सर कैंडल बनते समय ट्रेड में कूद पड़ते हैं, जिससे अंतिम सेकंड में वॉल्यूम कैंडल को पलट देता है और वे ट्रैप हो जाते हैं।',
        fixAdvice: 'कैंडलस्टिक पैटर्न की पुष्टि के आधार पर निष्पादन करने से पहले हमेशा उस अवधि के आधिकारिक तौर पर क्लोज होने की प्रतीक्षा करें।'
      },
      miniChallenge: {
        scenario: 'एक मजबूत लाल कैंडल दैनिक सपोर्ट ज़ोन का परीक्षण करती है। क्लोजिंग से 30 सेकंड पहले खरीदार आते हैं और कीमत को ऊपरी 25% रेंज में बंद कराते हैं।',
        question: 'कैंडल क्लोज पर नीलामी परिणाम को किसने नियंत्रित किया?',
        choices: [
          { text: 'खरीदारों ने सपोर्ट की रक्षा की, जिससे एक बुलिश अवशोषण विक बनी।', correct: true, feedback: 'सही विश्लेषण। अवधि समाप्त होने से पहले गिरावट के वॉल्यूम को पूरी तरह से सोख लिया गया था।' },
          { text: 'विक्रेताओं ने एक निर्णायक संरचनात्मक ब्रेकडाउन हासिल किया।', correct: false, feedback: 'सपोर्ट स्तर मजबूती से रुका रहा; विक्रेता ज़ोन के नीचे बंद होने में असमर्थ रहे।' }
        ]
      },
      explainItBack: {
        prompt: 'एक लंबी कैंडलस्टिक विक का विश्लेषणात्मक महत्व क्या है?',
        options: [
          { text: 'एक लंबी विक मूल्य अस्वीकृति (Price Rejection) का प्रतिनिधित्व करती है: बाज़ार ने चरम मूल्य का परीक्षण किया, लेकिन विपरीत ऑर्डर फ्लो ने उसे वापस धकेल दिया।', isBest: true, comment: 'सटीक, व्यावहारिक और पेशेवर।' },
          { text: 'विक सिर्फ एक यादृच्छिक रेखा है जिसका ट्रेडिंग में कोई मतलब नहीं है।', isBest: false, comment: 'विक्स वास्तविक लेन-देन और अस्वीकृति की गतिशीलता का प्रतिनिधित्व करती हैं।' }
        ]
      },
      summaryPoints: [
        'कैंडलस्टिक एक निश्चित समय में खरीदारों और विक्रेताओं के बीच नीलामी का नक्शा बनाती है।',
        'बॉडी शुद्ध मूल्य परिवर्तन दर्शाती है; विक्स परीक्षण किए गए चरम स्तरों को दर्शाती हैं।',
        'लंबी विक्स महत्वपूर्ण स्तरों पर निर्णायक मूल्य अस्वीकृति का संकेत देती हैं।',
        'अपुष्ट शोर पर प्रवेश करने से बचने के लिए हमेशा कैंडल क्लोज होने की प्रतीक्षा करें।'
      ],
      masteryCheck: {
        question: 'जब एक कैंडल सीधे रेजिस्टेंस पर एक प्रमुख ऊपरी विक बनाती है, तो कौन सा बाज़ार व्यवहार हुआ?',
        options: [
          { text: 'विक्रेताओं ने निर्णायक रूप से उच्च कीमतों को अस्वीकार कर दिया, यह दर्शाता है कि आपूर्ति ने गति को रोक दिया', correct: true },
          { text: 'खरीदारों ने विक्रेताओं को पूरी तरह से अभिभूत कर दिया', correct: false }
        ],
        practicalTask: 'अभ्यास चार्ट पर अपने कैंडलस्टिक विश्लेषण की पुष्टि करें।'
      },
      nextStep: {
        title: 'मॉड्यूल 4: रिस्क मैनेजमेंट और 1% नियम',
        description: 'पूंजी संरक्षण, अमान्यता स्तर और अनुशासित पोजीशन साइजिंग में महारत हासिल करें।'
      },
      basePrice: 24300
    },
    'm1-4': {
      id: 'm1-4',
      title: 'रिस्क मैनेजमेंट और पूंजी संरक्षण (1% नियम)',
      subtitle: 'ट्रेड अमान्यता को पहले से तय करके और प्रति ट्रेड नुकसान को सीमित करके अपने पोर्टफोलियो की रक्षा करें।',
      conceptWord: 'स्टॉप लॉस (Stop Loss)',
      simpleMeaning: 'एक स्वचालित निकास आदेश जो पूर्वनिर्धारित अमान्यता मूल्य पर घाटे वाले ट्रेड को समाप्त करता है।',
      coreConceptSummary: 'एक स्टॉप लॉस एक स्वचालित जोखिम-नियंत्रण आदेश है जिसे उस सटीक मूल्य पर रखा जाता है जहाँ आपका ट्रेड विचार गलत साबित होता है। किसी भी एकल ट्रेड पर कुल पूंजी के 1% से अधिक का जोखिम न उठाकर, एक ट्रेडर अपनी उत्तरजीविता को नुकसान पहुँचाए बिना सामान्य नुकसान की लकीरों को सहन कर सकता है।',
      eli10Summary: 'स्टॉप लॉस एक स्वचालित सुरक्षा आदेश है जो हर ट्रेड पर अधिकतम नुकसान को कुल पूंजी के 1% तक सीमित रखता है।',
      whatYouWillLearn: 'सीखें कि प्रति ट्रेड अधिकतम अनुमेय जोखिम की गणना कैसे करें (1% नियम) और पूर्व-निर्धारित अमान्यता पेशेवर ट्रेडर्स को जुआरियों से कैसे अलग करती है।',
      whyItMatters: 'स्टॉप लॉस के बिना, एक प्रतिकूल बाज़ार चाल खाते की पूंजी को नष्ट कर सकती है। अनुशासित जोखिम नियंत्रण के साथ नुकसान नगण्य रहते हैं और रिकवरी त्वरित होती है।',
      beforeYouStart: 'पेशेवर ट्रेडर्स 45% से 60% के बीच की जीत दर के साथ काम करते हैं। बढ़त नुकसान को छोटा रखने और जीत को बड़ा रखने से आती है।',
      realLifeExample: {
        headline: 'असममित जोखिम प्रबंधन और पूंजी आवंटन',
        story: 'पेशेवर डेस्क सख्त गणित का उपयोग करके ऑर्डर आकार की गणना करते हैं: मात्रा = (पोर्टफोलियो पूंजी × 1%) ÷ (प्रवेश मूल्य - स्टॉप लॉस मूल्य)। यदि सेटअप विफल होता है, तो ट्रेड स्वचालित रूप से कट जाता है, जिससे अगले अवसर के लिए 99% पूंजी सुरक्षित रहती है।',
        icon: 'shield'
      },
      simpleExplanation: [
        'स्टॉप लॉस (STOP LOSS) ब्रोकर के पास रखा गया एक स्वचालित आदेश है जो बाज़ार मूल्य द्वारा अमान्यता स्तर को छूने पर पोजीशन काट देता है।',
        '1% नियम यह तय करता है कि ₹100,000 के खाते पर किसी भी स्थिति में एकल ट्रेड पर कुल नुकसान ₹1,000 से अधिक नहीं हो सकता।',
        'पोजीशन साइजिंग की गणना हमेशा स्टॉप दूरी के आधार पर गतिशील रूप से की जानी चाहिए, मनमाने लॉट साइज से नहीं।'
      ],
      visualExample: {
        title: 'पोर्टफोलियो पूंजी संरक्षण मॉडल',
        description: 'खाता ₹100,000। जोखिम की सीमा सख्ती से ₹1,000 (1%) पर तय। सपोर्ट के नीचे स्टॉप लॉस चिह्नित।',
        diagramType: 'HELMET_EXIT'
      },
      stepByStep: [
        'कदम 1: अपने संरचनात्मक प्रवेश स्तर की पहचान करें (उदा. ₹24,300)।',
        'कदम 2: सपोर्ट के नीचे अपने अमान्यता स्तर का निर्धारण करें (उदा. ₹24,280 = 20 अंक जोखिम)।',
        'कदम 3: पोजीशन आकार की गणना करें: अधिकतम जोखिम ₹1,000 ÷ 20 अंक जोखिम = अधिकतम 50 शेयर।',
        'कदम 4: निष्पादन इंजन में सक्रिय रूप से जुड़े अपने स्टॉप लॉस के साथ अपना ऑर्डर सबमिट करें।'
      ],
      tryItYourself: {
        instruction: '₹100,000 वर्चुअल पूंजी वाले खाते पर, 1% जोखिम नियम का पालन करते हुए, एकल ट्रेड पर अधिकतम कितना नुकसान स्वीकार करना चाहिए?',
        options: [
          { id: 'A', label: '₹1,000 (₹100,000 का 1%)', isCorrect: true, feedback: 'सही। लगातार 5 नुकसान भी खाते की पूंजी को कुल मिलाकर 5% से कम कम करते हैं।' },
          { id: 'B', label: '₹10,000 (10%)', isCorrect: false, feedback: 'अत्यधिक जोखिम। लगातार नुकसान से खाते में भारी गिरावट आएगी।' },
          { id: 'C', label: 'पूरा ₹100,000 बैलेंस', isCorrect: false, feedback: 'अनियंत्रित जोखिम से खाता पूरी तरह खाली हो जाता है।' }
        ]
      },
      quickQuestion: {
        question: 'क्या किसी अनुशासित ट्रेडर को बाज़ार मूल्य स्टॉप स्तर के करीब पहुंचने पर अपना स्टॉप लॉस चौड़ा करना चाहिए?',
        options: [
          { text: 'कभी नहीं। स्टॉप लॉस को हटाना या बढ़ाना पूंजी को अनियंत्रित जोखिम में डालता है और नियमों का उल्लंघन करता है।', correct: true, explanation: 'सही। परिभाषित 1% नुकसान स्वीकार करें और अगले सेटअप की प्रतीक्षा करें।' },
          { text: 'हाँ, स्टॉप को 100 अंक बढ़ाएं और उछाल की उम्मीद करें', correct: false, explanation: 'प्राइस एक्शन के खिलाफ उम्मीद करना खाते के बर्बाद होने का प्रमुख कारण है।' }
        ]
      },
      commonMistake: {
        mistakeTitle: 'बिना पूर्व-निर्धारित अमान्यता स्तर के ट्रेड करना',
        description: 'ट्रेडर्स यह तय किए बिना पोजीशन में प्रवेश करते हैं कि उनका विचार कहाँ गलत साबित होगा, जिससे एक छोटा नुकसान भारी गिरावट में बदल जाता है।',
        fixAdvice: 'हमेशा अपने एंट्री ऑर्डर के साथ ही अपने स्टॉप लॉस ऑर्डर को परिभाषित और प्लेस करें। यदि आवश्यक जोखिम 1% से अधिक है, तो आकार घटाएं या ट्रेड छोड़ दें।'
      },
      miniChallenge: {
        scenario: 'आपने 24,330 पर स्टॉप लॉस (20 अंक) के साथ 24,350 पर निफ्टी खरीदा। कीमत 24,330 तक गिरती है और आपका स्टॉप -₹1,000 के नुकसान पर ट्रिगर होता है।',
        question: 'पेशेवर, अनुशासित प्रतिक्रिया क्या है?',
        choices: [
          { text: '1% के नुकसान को ट्रेडिंग की सामान्य लागत के रूप में स्वीकार करें, जर्नल में दर्ज करें, और अनुशासन बनाए रखें।', correct: true, feedback: 'पेशेवर मानसिकता। आपने योजना के अनुसार अपनी 99% पूंजी सुरक्षित रखी।' },
          { text: 'पोजीशन का आकार दोगुना करें और तुरंत रिवेंज ट्रेड लें।', correct: false, feedback: 'भावनात्मक रिवेंज ट्रेडिंग से नुकसान और अधिक बढ़ जाता है।' }
        ]
      },
      explainItBack: {
        prompt: 'आप पोर्टफोलियो जोखिम प्रबंधन में स्टॉप लॉस के कार्य को कैसे परिभाषित करते हैं?',
        options: [
          { text: 'एक स्टॉप लॉस पूर्वनिर्धारित ट्रेड अमान्यता लागू करता है, यह सुनिश्चित करता है कि नुकसान सख्ती से सीमित रहें और खाते की उत्तरजीविता की गारंटी हो।', isBest: true, comment: 'सर्वश्रेष्ठ जोखिम प्रबंधन परिभाषा।' },
          { text: 'स्टॉप लॉस एक परेशान करने वाली सुविधा है जो ट्रेड्स में पैसे गंवाती है।', isBest: false, comment: 'स्टॉप लॉस पूंजी की दीर्घायु का आधार है।' }
        ]
      },
      summaryPoints: [
        'स्टॉप लॉस अधिकतम गिरावट को सीमित करके पूंजी संरक्षण की गारंटी देता है।',
        'किसी भी एकल स्थिति पर पोर्टफोलियो पूंजी के 1% से अधिक का जोखिम कभी न लें।',
        'स्टॉप लॉस दूरी से गणितीय रूप से पोजीशन आकार प्राप्त करें।',
        'खुले ट्रेड के दौरान कभी भी सक्रिय स्टॉप लॉस ऑर्डर को न हटाएं या रद्द न करें।'
      ],
      masteryCheck: {
        question: 'दीर्घकालिक ट्रेडिंग उत्तरजीविता के लिए एकल-ट्रेड जोखिम को 1% तक सीमित करना क्यों आवश्यक है?',
        options: [
          { text: 'क्योंकि आप सामान्य नुकसान की लकीरों को सहन कर सकते हैं और भविष्य के ट्रेडों के लिए पूंजी बनाए रख सकते हैं', correct: true },
          { text: 'क्योंकि 1% जोखिम कल तुरंत 100% रिटर्न की गारंटी देता है', correct: false }
        ],
        practicalTask: 'प्रैक्टिस टर्मिनल पर अपने रिस्क मैनेजमेंट कैलकुलेशन की पुष्टि करें।'
      },
      nextStep: {
        title: 'मॉड्यूल 5: ब्रेकआउट और लिक्विडिटी ट्रैप',
        description: 'संस्थागत मोमेंटम ब्रेकआउट और झूठे ब्रेकआउट लिक्विडिटी ट्रैप के बीच अंतर करना सीखें।'
      },
      basePrice: 24350
    }
  },

  HINGLISH: {
    'm1-1': {
      id: 'm1-1',
      title: 'Market Structure & Price Trends',
      subtitle: 'Pehchano ki price Uptrend, Downtrend ya Sideways Range mein move kar raha hai.',
      conceptWord: 'Trend',
      simpleMeaning: 'Time ke saath price ki overall directional movement.',
      coreConceptSummary: 'Ek Uptrend ka matlab hota hai ki price Higher Highs aur Higher Lows bana raha hai (jaise ₹100 → ₹105 → ₹102 → ₹110 → ₹106 → ₹115). Iska matlab buyers price ko continuously push kar rahe hain aur pullbacks previous lows ke upar hold kar rahe hain. Downtrend mein Lower Lows aur Lower Highs bante hain, aur Range mein price sideways oscillate karta hai.',
      eli10Summary: 'Uptrend matlab price Higher Highs aur Higher Lows banata hai kyunki buyers supply absorb kar rahe hain. Downtrend mein Lower Lows bante hain aur Range mein sideways move hota hai.',
      whatYouWillLearn: 'Is module mein aap swing highs aur swing lows ko dekhkar market ka dominant trend aur structure identify karna seekhoge.',
      whyItMatters: 'Dominant trend ke saath trade karne se high probability aur positive expectancy milti hai, jabki trend ke against trade karne par stop loss hit hone ka risk badh jata hai.',
      beforeYouStart: 'Price auction dynamics par chalta hai: jab overall buyer demand supply se zyada hoti hai, price badhta hai; jab selling supply demand se zyada hoti hai, price girta hai.',
      realLifeExample: {
        headline: 'Institutional Order Flow & Healthy Pullbacks',
        story: 'Big institutional buyers orders ko waves mein execute karte hain. Jab initial buying price ko ₹100 se ₹105 push karti hai, tab minor profit taking se price ₹102 tak dip hota hai. Fir jab buyers aggressive hokar price ko ₹110 par le jaate hain, market confirm karta hai ki demand ₹100 base ke upar dominant hai.',
        icon: 'trending-up'
      },
      simpleExplanation: [
        'Uptrend ki pehchan Higher Highs (HH) aur Higher Lows (HL) se hoti hai.',
        'Downtrend ki pehchan Lower Lows (LL) aur Lower Highs (LH) se hoti hai.',
        'Sideways Range tab banti hai jab price kisi clear breakout ke bina horizontal support aur resistance ke beech oscillate kare.'
      ],
      visualExample: {
        title: 'Teen Main Market Environments',
        description: 'Green upar jaati stairs (Uptrend), Red niche aati slides (Downtrend), Blue horizontal channel (Sideways Range).',
        diagramType: 'TREND'
      },
      stepByStep: [
        'Step 1: Chart ko left se right across active timeframe carefully scan karo.',
        'Step 2: Dekho kya swing peaks progressively rise ho rahe hain (Higher Highs). Agar haan, toh market UPTREND mein hai.',
        'Step 3: Dekho kya swing dips progressively drop ho rahe hain (Lower Lows). Agar haan, toh market DOWNTREND mein hai.',
        'Step 4: Agar highs aur lows do parallel levels ke beech trapped hain, toh ye SIDEWAYS RANGE hai.'
      ],
      tryItYourself: {
        instruction: 'Price ₹24,200 se shuru hua, ₹24,220 tak pullback kiya, ₹24,340 tak rally di, ₹24,285 test kiya aur ₹24,410 tak advance hua. Market structure kaisa hai?',
        options: [
          { id: 'A', label: 'Uptrend (Higher Highs & Higher Lows)', isCorrect: true, feedback: 'Correct. Har swing high aur swing low previous point se upar print hua hai.' },
          { id: 'B', label: 'Downtrend (Lower Lows & Lower Highs)', isCorrect: false, feedback: 'Notice karo ki dips rise ho rahe hain, jo aggressive buyers ko show karta hai.' },
          { id: 'C', label: 'Sideways Trading Range', isCorrect: false, feedback: 'Price 200+ points upar move hua hai clear bullish structure ke saath.' }
        ]
      },
      quickQuestion: {
        question: 'Agar established uptrend ke dauraan ek red candle ban jaaye, kya trend invalidate ho jata hai?',
        options: [
          { text: 'Haan, pehli red candle bante hi trade se exit kar do', correct: false, explanation: 'Galat. Uptrend mein healthy pullbacks aana bilkul normal market behavior hai.' },
          { text: 'Nahi, small pullbacks continuous uptrend ke andar normal retracements hote hain.', correct: true, explanation: 'Correct. Jab tak price previous structural Higher Low ke upar hai, uptrend fully intact rehta hai.' }
        ]
      },
      commonMistake: {
        mistakeTitle: 'Minor Retracement ko Trend Reversal Samajh Lena',
        description: 'Beginner traders pehli counter-trend candle dekhkar panic kar jaate hain aur ache running trend trade se jaldi bahar nikal jaate hain.',
        fixAdvice: 'Trend reverse hua hai ye bolne se pehle broader market structure (HH aur HL) check karo.'
      },
      miniChallenge: {
        scenario: 'NIFTY 24,250 se 24,320 tak rally kiya, 24,290 tak dip hua aur 24,370 par breakout diya. Ab ek minor 5-min red candle print ho rahi hai.',
        question: 'Disciplined action kya hona chahiye?',
        choices: [
          { text: 'Position hold karo: 24,290 ka structural higher low fully safe hai.', correct: true, feedback: 'Disciplined mindset. Buyers tab tak control mein hain jab tak key swing low break na ho.' },
          { text: 'Trend ke opposite fast short trade le lo.', correct: false, feedback: 'Strong uptrend ke samne short karne par stop loss hit hone ke chances high hote hain.' }
        ]
      },
      explainItBack: {
        prompt: 'Trading desk ke point of view se Trend ki sabse accurate definition kya hai?',
        options: [
          { text: 'Trend price action ka directional flow hai—uptrend mein higher highs aur higher lows, downtrend mein lower lows, ya horizontal range mein sideways bounce.', isBest: true, comment: 'Clear, accurate aur professional trading concept.' },
          { text: 'Trend ek random line hai jo kisi ke ek share lene se badal jaati hai.', isBest: false, comment: 'Incorrect. Trend institutional money flow ko represent karta hai.' }
        ]
      },
      summaryPoints: [
        'Market trend price displacement ki direction decide karta hai.',
        'Uptrend mein sequential Higher Highs aur Higher Lows bante hain.',
        'Downtrend mein sequential Lower Highs aur Lower Lows bante hain.',
        'Normal pullback aur actual structural breakdown ke beech ka difference pehchano.'
      ],
      masteryCheck: {
        question: 'Kya confirm karta hai ki uptrend structurally healthy hai?',
        options: [
          { text: 'Price new Higher Highs bana raha hai aur previous Higher Lows ko successfully defend kar raha hai', correct: true },
          { text: 'Price bina kisi red candle ke direct vertical shoot kare', correct: false },
          { text: 'Social media par sabhi log bullish commentary de rahe hain', correct: false }
        ],
        practicalTask: 'Module 2 unlock karne ke liye chart par swing points verify karo.'
      },
      nextStep: {
        title: 'Module 2: Support & Resistance',
        description: 'Seekho kaise institutional demand floors aur supply ceilings price turns govern karte hain.'
      },
      basePrice: 24200,
      chartZoneLabel: 'Uptrend Channel (HH / HL)',
      swings: [
        {
          candleIndex: 3,
          type: 'HH',
          label: 'High 1 (Benchmark)',
          price: 24265,
          explanation: 'Morning rally ne ₹24,265 par pehla swing high banaya.',
          hint: 'Check karo price ne morning push ke baad pehli baar kahan rest liya.'
        },
        {
          candleIndex: 6,
          type: 'HL',
          label: 'Low 1 (Benchmark)',
          price: 24220,
          explanation: 'Price ne thoda breath liya aur ₹24,220 par buyers enter huye.',
          hint: 'Next green surge se pehle lowest dip dhoondo.'
        },
        {
          candleIndex: 10,
          type: 'HH',
          label: 'Higher High (HH)',
          price: 24340,
          compareWithIndex: 3,
          explanation: 'Ye high (₹24,340) purane high ₹24,265 se bada hai. Isliye ye HIGHER HIGH (HH) ban gaya!',
          hint: 'Is peak ko High 1 se compare karo. Upar hai ya neeche?'
        },
        {
          candleIndex: 14,
          type: 'HL',
          label: 'Higher Low (HL)',
          price: 24285,
          compareWithIndex: 6,
          explanation: 'Ye dip ₹24,285 par ruk gaya, jo purane low ₹24,220 se kafi upar hai. Ye HIGHER LOW (HL) hai!',
          hint: 'Is dip ko Low 1 se compare karo. Kya buyers pehle se higher point par step-in kiye?'
        },
        {
          candleIndex: 18,
          type: 'HH',
          label: 'Higher High (HH)',
          price: 24410,
          compareWithIndex: 10,
          explanation: 'Price ₹24,410 par breakout karke ek aur HIGHER HIGH (HH) create karta hai. Uptrend crystal clear hai!',
          hint: 'Kya ye new peak previous ₹24,340 ke upar hai?'
        }
      ]
    },
    'm1-2': {
      id: 'm1-2',
      title: 'Support & Resistance (Demand & Supply Zones)',
      subtitle: 'Institutional demand zones aur overhead supply barriers identify karo.',
      conceptWord: 'Support & Resistance',
      simpleMeaning: 'Support wo level hai jahan buyers decline rok dete hain; Resistance wo level hai jahan sellers rally ko rokte hain.',
      coreConceptSummary: 'Support ek aisa price zone hai jahan buying demand itni strong hoti hai ki selling pressure ko overcome karke price drop ko rok leti hai. Resistance ek aisa price zone hai jahan selling supply incoming demand ko exhaust karke price rise ko rok leti hai. Jab support decisively break ho jata hai, toh wo retest par new resistance ban jata hai (Role Reversal).',
      eli10Summary: 'Support wo area hai jahan buyers price ko drop hone se bachate hain. Resistance wo area hai jahan sellers further rally ko cap kar dete hain.',
      whatYouWillLearn: 'Seekho kaise institutional demand zones (Support) identify karein jahan buyers enter hote hain, aur overhead supply zones (Resistance) jahan profit-taking aur fresh selling aati hai.',
      whyItMatters: 'Validated support ke paas trade enter karne se tight stop loss milta hai aur favorable asymmetric risk-reward ratio achieve hota hai.',
      beforeYouStart: 'Price liquidity zones ke beech mein waves mein move karta hai. Ab hum turning points identify karte hain jahan demand aur supply shift hoti hai.',
      realLifeExample: {
        headline: 'Resting Order Blocks & Liquidity Concentration',
        story: 'Jab big institutional traders ₹24,250 par heavy limit buy orders place karte hain, toh wahan aane wali selling instantly absorb ho jaati hai aur price bounce karta hai. Similarly, ₹24,400 par profit-taking aur fresh shorts ek strong supply ceiling banate hain.',
        icon: 'layers'
      },
      simpleExplanation: [
        'SUPPORT ek Demand Zone represent karta hai: buyers ko price attractive lagti hai aur wo selling absorb karke bounce karate hain.',
        'RESISTANCE ek Supply Zone represent karta hai: sellers inventory unload karte hain aur incoming buy orders ko block kar dete hain.',
        'Support aur Resistance razor-thin line nahi, balki Liquidity ZONES (ranges) hote hain.'
      ],
      visualExample: {
        title: 'Demand (Support) vs Supply (Resistance) Zones',
        description: '₹24,250 par green horizontal demand floor jahan se price repeatedly bounce karta hai. ₹24,400 par red overhead ceiling jahan rally reject hoti hai.',
        diagramType: 'FLOOR_CEILING'
      },
      stepByStep: [
        'Step 1: Un swing pivot lows ko dhoondo jahan price girna band hokar kam se kam do baar reverse hua. Ise Demand Zone (Support) mark karo.',
        'Step 2: Un swing pivot highs ko dhoondo jahan rally reject hokar kam se kam do baar turn hui. Ise Supply Zone (Resistance) mark karo.',
        'Step 3: Support ke paas entry plan karo, predefined stop loss zone ke niche rakho aur resistance ko target karo.'
      ],
      tryItYourself: {
        instruction: 'Price ne morning mein ₹24,250 test karke rally di. 11:30 AM par dobara ₹24,250 retest karke heavy volume ke saath bounce kiya. ₹24,250 kya represent karta hai?',
        options: [
          { id: 'A', label: 'Ek validated Support / Demand Zone', isCorrect: true, feedback: 'Correct. Institutional demand ne is level par selling pressure ko do baar absorb kiya.' },
          { id: 'B', label: 'Ek overhead resistance barrier', isCorrect: false, feedback: 'Resistance current price ke upar hota hai; ye demand zone price ke niche hai.' },
          { id: 'C', label: 'Ek insignificant price noise', isCorrect: false, feedback: 'Same price level se repeated strong turns wahan institutional liquidity show karte hain.' }
        ]
      },
      quickQuestion: {
        question: 'Jab price kisi major support level ko decisively breakdown kar deta hai, toh mostly kya hota hai?',
        options: [
          { text: 'Broken support level subsequent retests par new resistance ban jata hai (Role Reversal).', correct: true, explanation: 'Correct. Trapped buyers break-even par exit hone ki koshish karte hain, jisse old support ab supply ban jati hai.' },
          { text: 'Market permanently freeze ho jata hai.', correct: false, explanation: 'Incorrect. Price lower liquidity pools ki taraf search continue karta hai.' }
        ]
      },
      commonMistake: {
        mistakeTitle: 'Direct Resistance ke neeche Buying karna',
        description: 'Beginner traders major resistance ke bilkul niche green candles dekhkar buy kar lete hain, aur turant sharp pullback ka shikar ban jaate hain.',
        fixAdvice: 'Established resistance ke theek niche long entry mat lo. Ya toh support par pullback ka wait karo ya confirmed breakout & retest ke baad trade lo.'
      },
      miniChallenge: {
        scenario: 'NIFTY 24,395 par trade kar raha hai. Major daily resistance 24,400 par hai. Aapka checklist buy signal de raha hai.',
        question: 'Disciplined trading decision kya hoga?',
        choices: [
          { text: 'Wait karo: overhead resistance se sirf 5 pts niche buy mat karo. Clean breakout ya pullback ka wait karo.', correct: true, feedback: 'Disciplined trade selection. Resistance ke theek samne enter karne se risk-reward kharab hota hai.' },
          { text: 'Immediately maximum lot size ke saath market buy order laga do.', correct: false, feedback: 'High risk entry. Resistance ke pass buying fast rejection trigger kar sakti hai.' }
        ]
      },
      explainItBack: {
        prompt: 'Professional trading review mein Support aur Resistance ko kaise define karoge?',
        options: [
          { text: 'Support institutional demand hai jahan buyers supply absorb karte hain; Resistance overhead supply hai jahan sellers rally cap kar dete hain.', isBest: true, comment: 'Precise, objective aur professional definition.' },
          { text: 'Support ek magic floor hai aur resistance ceiling fan hai.', isBest: false, comment: 'Juvenile analogies avoid karo; demand aur supply mechanics use karo.' }
        ]
      },
      summaryPoints: [
        'Support zones buyers ki demand ko reflect karte hain jo price drop rokti hai.',
        'Resistance zones sellers ki supply ko reflect karte hain jo rally halt karti hai.',
        'Support ke paas tight stop loss ke saath entry plan karo aur resistance target karo.',
        'Support break hone par retest par resistance mein convert ho jata hai.'
      ],
      masteryCheck: {
        question: 'Professional traders rally chase karne ke bajaye support ke paas buy karna kyun prefer karte hain?',
        options: [
          { text: 'Support ke paas tight stop loss milta hai jisse asymmetric risk-to-reward ratio maximum rehta hai', correct: true },
          { text: 'Kyunki support level kabhi bhi fail nahi ho sakta', correct: false },
          { text: 'Kyunki exchange ka rule hai sirf round numbers par buy karne ka', correct: false }
        ],
        practicalTask: 'Niche diye gaye practice chart par demand aur supply zones verify karo.'
      },
      nextStep: {
        title: 'Module 3: Candlestick Anatomy & Price Discovery',
        description: 'Open, High, Low aur Close dynamics analyze karke market sentiment decode karo.'
      },
      basePrice: 24250,
      chartZoneLabel: 'Support Floor (₹24,240) & Resistance Ceiling (₹24,390)',
      swings: [
        {
          candleIndex: 4,
          type: 'SUPPORT',
          label: 'Support Floor (Bounce 1)',
          price: 24240,
          explanation: 'Price drop hua, ₹24,240 floor par hit hua aur buyers ne bounce kara diya.',
          hint: 'Lowest point dhoondo jahan price girna band hua aur upar turn hua.'
        },
        {
          candleIndex: 9,
          type: 'RESISTANCE',
          label: 'Resistance Ceiling (Rejection)',
          price: 24390,
          explanation: 'Price ceiling ₹24,390 par strike hua aur sellers ne drop kar diya.',
          hint: 'Top level dhoondo jahan rally reject ho gayi.'
        },
        {
          candleIndex: 14,
          type: 'SUPPORT',
          label: 'Support Floor (Bounce 2)',
          price: 24245,
          compareWithIndex: 4,
          explanation: 'Demand zone ₹24,245 par dobara hold hua, buyer defense confirm hua.',
          hint: 'Is second bounce ko pehle bounce ₹24,240 se compare karo.'
        },
        {
          candleIndex: 19,
          type: 'BREAKOUT',
          label: 'Breakout Through Resistance!',
          price: 24425,
          compareWithIndex: 9,
          explanation: 'Strong green candle ne ₹24,390 resistance barrier ko institutional momentum se break kar diya!',
          hint: 'Observe karo kya price ceiling ko respect kar raha hai ya clearly break kar gaya.'
        }
      ]
    },
    'm1-3': {
      id: 'm1-3',
      title: 'Candlestick Anatomy & Price Discovery',
      subtitle: 'Buyer aur seller conviction samajhne ke liye Open, High, Low aur Close dynamics analyze karo.',
      conceptWord: 'Candlestick',
      simpleMeaning: 'Specific timeframe ka Open, High, Low aur Close display karne wala visual bar.',
      coreConceptSummary: 'Har candlestick specific time period ka auction data show karti hai. Candle ki Real Body Open aur Close ke beech ka net move show karti hai (Green = Close > Open, buyer control; Red = Close < Open, seller control). Upper aur Lower Wicks intra-period extremes aur price rejection show karti hain.',
      eli10Summary: 'Candle Open, High, Low aur Close price show karti hai. Body net change show karti hai aur wicks price rejection.',
      whatYouWillLearn: 'Candle bodies aur rejection wicks read karke institutional conviction aur momentum exhaustion identify karna seekhoge.',
      whyItMatters: 'Har completed candlestick clear feedback deti hai ki us timeframe mein aggressive buyers ka control tha ya aggressive sellers ka.',
      beforeYouStart: 'Trend aur Support/Resistance aap seekh chuke ho. Ab hum individual 5-minute price candles ko deeply inspect karte hain.',
      realLifeExample: {
        headline: 'Price Auction & Volume Absorption',
        story: '5-minute interval mein buyers price ko 30 points push kar sakte hain. Lekin agar institutional supply enter hokar candle ko bottom par close kara de, toh resulting long upper wick strong rejection aur buyer exhaustion indicate karti hai.',
        icon: 'bar-chart-2'
      },
      simpleExplanation: [
        'REAL BODY Opening price aur Closing price ke beech ki range hoti hai.',
        'WICKS (SHADOWS) period ke dauraan touch kiye gaye extreme High aur Low ko mark karti hain.',
        'Support par long lower wick show karti hai ki sellers ne drop karne ki koshish ki, par buyers ne sara volume absorb karke price upar close karaya (Bullish Pin Bar / Hammer).'
      ],
      visualExample: {
        title: 'Candlestick Anatomy: Body & Rejection Wicks',
        description: 'Open, Close, High extreme, Low extreme. Green candle bullish close show karti hai, Red candle bearish close show karti hai.',
        diagramType: 'TUG_OF_WAR'
      },
      stepByStep: [
        'Step 1: Color aur body size check karo. Big green body = strong buyer demand. Big red body = heavy seller supply.',
        'Step 2: Total candle range ke comparison mein body proportion dekho. Small body with long wicks = indecision ya volume absorption.',
        'Step 3: Wicks analyze karo. Bottom par long tail selling pressure absorption indicate karti hai.',
        'Step 4: Candle ko Support ya Resistance zone ke context mein evaluate karo.'
      ],
      tryItYourself: {
        instruction: '5-minute candle major Demand Zone test karti hai, long lower wick chhodti hai aur high ke paas green body ke saath close hoti hai. Ye kya indicate karta hai?',
        options: [
          { id: 'A', label: 'Buyers ne selling volume absorb kiya aur support defend kiya (Bullish Rejection)', isCorrect: true, feedback: 'Correct. Sellers ne breakdown try kiya par institutional buyers ne absorb kar liya.' },
          { id: 'B', label: 'Sellers market ko full control kar rahe hain', isCorrect: false, feedback: 'Incorrect. Agar sellers dominant hote toh candle low par close hoti.' },
          { id: 'C', label: 'Koi trading activity nahi hui', isCorrect: false, feedback: 'Active two-sided auction hua pure wick range ke dauraan.' }
        ]
      },
      quickQuestion: {
        question: 'Candlestick par upper wick ka top-most tip kya represent karta hai?',
        options: [
          { text: 'Period High (us timeframe ka absolute highest traded price)', correct: true, explanation: 'Correct. Top wick tip maximum price represent karta hai jahan sellers ne step-in kiya.' },
          { text: 'Period ka opening price', correct: false, explanation: 'Opening price candle body ke edge se determine hota hai, wick ke tip se nahi.' }
        ]
      },
      commonMistake: {
        mistakeTitle: 'Candle Close hone se pehle Trade lena',
        description: 'Beginners candle form hote waqt hi jump kar jaate hain, aur last 30 seconds mein candle reverse hokar trap ban jaati hai.',
        fixAdvice: 'Pattern confirmation par trade lene se pehle hamesha active candle ke officially CLOSE hone ka wait karo.'
      },
      miniChallenge: {
        scenario: 'Strong red candle daily support test karti hai. Close se 30 seconds pehle aggressive buyers aate hain aur price upper 25% range mein close hota hai.',
        question: 'Candle close par auction ka control kiske paas tha?',
        choices: [
          { text: 'Buyers ne support defend kiya, creating bullish absorption shadow.', correct: true, feedback: 'Correct analysis. Selling volume fully absorb ho chuka tha close se pehle.' },
          { text: 'Sellers ne successful breakdown achieve kiya.', correct: false, feedback: 'Support hold hua; sellers zone ke niche close nahi kara paaye.' }
        ]
      },
      explainItBack: {
        prompt: 'Long candlestick wick ki analytical value kya hoti hai?',
        options: [
          { text: 'Long wick price rejection show karti hai: market ne extreme level test kiya par opposite orders ne price wapis push kar diya.', isBest: true, comment: 'Accurate, insightful aur professional answer.' },
          { text: 'Wick bas ek random line hoti hai jiska koi meaning nahi hai.', isBest: false, comment: 'Wicks real orders aur volume rejection represent karti hain.' }
        ]
      },
      summaryPoints: [
        'Candlestick buyers aur sellers ke continuous auction ka map hoti hai.',
        'Body net price change reflect karti hai; wicks extreme prices show karti hain.',
        'Long wicks decisive price rejection signal karti hain.',
        'Noise se bachne ke liye hamesha candle close ka wait karo.'
      ],
      masteryCheck: {
        question: 'Jab resistance par candle prominent upper wick banaye, toh market mein kya hua?',
        options: [
          { text: 'Sellers ne higher prices decisively reject kiye, indicating resting supply ne momentum absorb kar liya', correct: true },
          { text: 'Buyers ne sellers ko completely wipeout kar diya', correct: false }
        ],
        practicalTask: 'Practice chart par candlestick rejection verify karo.'
      },
      nextStep: {
        title: 'Module 4: Risk Management & The 1% Rule',
        description: 'Capital preservation, invalidation levels aur position sizing master karo.'
      },
      basePrice: 24300
    },
    'm1-4': {
      id: 'm1-4',
      title: 'Risk Management & Capital Preservation (The 1% Rule)',
      subtitle: 'Har trade ka invalidation level pehle define karke max 1% loss limit set karo.',
      conceptWord: 'Stop Loss',
      simpleMeaning: 'Automatic exit order jo losing trade ko predetermined price par cut kar deta hai.',
      coreConceptSummary: 'Stop loss ek automatic risk-containment order hota hai jo exact us price par lagaya jata hai jahan aapka trade thesis wrong prove ho jaye. Har single trade par total portfolio equity ka maximum 1% risk karke, trader normal losing streaks survive kar sakta hai bina capital lose kiye.',
      eli10Summary: 'Stop loss ek safety order hai jo har trade par aapka loss max 1% tak limit rakhta hai taaki account safe rahe.',
      whatYouWillLearn: 'Seekho maximum permissible risk calculate karna (The 1% Rule) aur kyun predefined invalidation professional traders ko gamblers se alag karta hai.',
      whyItMatters: 'Bina stop loss ke ek adverse move pura trading account blow-up kar sakta hai. Disciplined risk ke saath loss negligible rehta hai aur recovery fast hoti hai.',
      beforeYouStart: 'Professional traders 45% se 60% win rate ke saath operate karte hain. Edge tab banta hai jab losses small aur winning trades bade hon.',
      realLifeExample: {
        headline: 'Asymmetric Risk Management & Capital Allocation',
        story: 'Professional prop desks strict risk formula se quantity calculate karte hain: Quantity = (Portfolio Equity × 1%) ÷ (Entry Price - Stop Loss Price). Agar setup fail hota hai, trade automatically exit hota hai aur 99% capital agle opportunity ke liye fully protected rehta hai.',
        icon: 'shield'
      },
      simpleExplanation: [
        'STOP LOSS broker terminal par laga automatic order hota hai jo invalidation level hit hone par position exit kar deta hai.',
        '1% RULE ke mutabiq ₹100,000 ke account par single trade ka loss kisi bhi halat mein ₹1,000 se zyada nahi hona chahiye.',
        'Position sizing hamesha stop loss distance se derive hoti hai, kabhi random lot size se nahi.'
      ],
      visualExample: {
        title: 'Portfolio Capital Preservation Model',
        description: 'Account ₹100,000. Risk ceiling strictly capped at ₹1,000 (1%). Invalidation stop loss marked below support.',
        diagramType: 'HELMET_EXIT'
      },
      stepByStep: [
        'Step 1: Structural entry level identify karo (jaise ₹24,300).',
        'Step 2: Support ke niche invalidation level mark karo (jaise ₹24,280 = 20 points risk).',
        'Step 3: Position size calculate karo: Max risk ₹1,000 ÷ 20 points risk = 50 shares maximum.',
        'Step 4: Stop loss actively link karke order submit karo.'
      ],
      tryItYourself: {
        instruction: '₹100,000 account balance par 1% risk rule follow karte huye, single trade par max kitna loss accept karna chahiye?',
        options: [
          { id: 'A', label: '₹1,000 (₹100,000 ka 1%)', isCorrect: true, feedback: 'Correct. 5 consecutive losses ke baad bhi account equity sirf 5% drop hogi.' },
          { id: 'B', label: '₹10,000 (10%)', isCorrect: false, feedback: 'Excessive risk. Consecutive losses se account catastrophically drawdown mein chala jayega.' },
          { id: 'C', label: 'Entire ₹100,000 balance', isCorrect: false, feedback: 'Uncontrolled risk lene se account zero ho jata hai.' }
        ]
      },
      quickQuestion: {
        question: 'Kya disciplined trader ko market price stop ke paas aane par Stop Loss widen karna chahiye?',
        options: [
          { text: 'Kabhi nahi. Stop loss move karna capital ko uncontrolled risk mein daal deta hai aur trading rules violate karta hai.', correct: true, explanation: 'Correct. Planned 1% loss accept karo aur agle validated setup ka wait karo.' },
          { text: 'Haan, stop 100 points aur bada kar do aur bounce ki umeed karo', correct: false, explanation: 'Hoping against market reality retail portfolios blow-up karne ka biggest reason hai.' }
        ]
      },
      commonMistake: {
        mistakeTitle: 'Bina Predefined Invalidation Level ke Trade karna',
        description: 'Traders bina ye soche enter kar jaate hain ki wo setup KAHAN galat hoga, aur chota sa pullback huge drawdown ban jata hai.',
        fixAdvice: 'Entry ke waqt hi stop loss order fix karo. Agar required risk 1% se zyada hai toh quantity reduce karo ya trade avoid karo.'
      },
      miniChallenge: {
        scenario: 'Aapne NIFTY 24,350 par buy kiya with stop loss at 24,330 (20 pts). Price drop hokar 24,330 trigger karta hai aur ₹1,000 ka loss ho jata hai.',
        question: 'Disciplined aur professional response kya hai?',
        choices: [
          { text: '1% loss ko cost of doing business samajh kar accept karo, journal mein log karo aur discipline maintain karo.', correct: true, feedback: 'Professional mindset. Aapne apne plan ke mutabiq 99% capital protect kiya.' },
          { text: 'Double lot size ke saath revenge trade open karo.', correct: false, feedback: 'Emotional revenge trading losses ko multiply kar deti hai.' }
        ]
      },
      explainItBack: {
        prompt: 'Risk management review mein Stop Loss ka role kaise define karoge?',
        options: [
          { text: 'Stop loss trade invalidation enforce karta hai, single-trade risk ko strictly 1% par cap karta hai aur account survivability guarantee karta hai.', isBest: true, comment: 'Exemplary risk management definition.' },
          { text: 'Stop loss bas ek irritating feature hai jo loss kara deta hai.', isBest: false, comment: 'Stop loss capital longevity ka foundation hai.' }
        ]
      },
      summaryPoints: [
        'Stop loss maximum downside cap karke account equity preserve karta hai.',
        'Single trade par kabhi bhi portfolio ka 1% se zyada risk mat lo.',
        'Position size mathematically stop distance se calculate karo.',
        'Live running trade ke dauraan active stop loss ko kabhi cancel ya move mat karo.'
      ],
      masteryCheck: {
        question: 'Long-term trading survival ke liye single-trade risk 1% limit karna kyun essential hai?',
        options: [
          { text: 'Kyunki aap normal drawdown streaks endure kar sakte ho aur capital intact rehta hai winning trades lene ke liye', correct: true },
          { text: 'Kyunki 1% risk lene se kal guaranteed 100% profit ban jayega', correct: false }
        ],
        practicalTask: 'Practice terminal par apna position sizing calculate karke verify karo.'
      },
      nextStep: {
        title: 'Module 5: Breakouts & Liquidity Traps',
        description: 'Institutional momentum breakouts aur false liquidity traps ke beech difference samjho.'
      },
      basePrice: 24350
    }
  }
};

/**
 * Loads lesson content by language with automatic fallback to English and warning.
 */
export function getLessonContent(lessonId: string, lang: AppLanguage = 'EN'): SimpleModuleContent {
  const langDict = LOCALIZED_MODULES[lang];
  if (langDict && langDict[lessonId]) {
    return langDict[lessonId];
  }
  
  if (lang !== 'EN') {
    console.warn(`[MISSING_TRANSLATION] lessonId: ${lessonId}, lang: ${lang}`);
  }
  
  const enDict = LOCALIZED_MODULES['EN'];
  if (enDict && enDict[lessonId]) {
    return enDict[lessonId];
  }

  if (COMPREHENSIVE_MODULES && COMPREHENSIVE_MODULES[lessonId]) {
    return COMPREHENSIVE_MODULES[lessonId];
  }

  // Final fallback to m1-1 in EN
  return enDict['m1-1'] || COMPREHENSIVE_MODULES['m1-1'];
}

export const getLocalizedModuleContent = getLessonContent;

/**
 * Returns localized Level metadata (Title and Description)
 */
export function getLocalizedLevelInfo(levelNumber: number, defaultTitle: string, defaultDesc: string, lang: AppLanguage | string = 'EN'): { title: string; description: string } {
  const cleanLang = (lang ? String(lang).toUpperCase().trim() : 'EN') as 'EN' | 'HI' | 'HINGLISH';
  if (cleanLang === 'EN') return { title: defaultTitle, description: defaultDesc };

  const levelMap: Record<number, { HI: { title: string; desc: string }; HINGLISH: { title: string; desc: string } }> = {
    1: {
      HI: { title: 'मार्केट की बुनियादी बातें', desc: 'एक्सचेंज मैकेनिक्स, ऑर्डर प्रकार, बिड-आस्क डायनेमिक्स और बाज़ार प्रतिभागियों में महारत हासिल करें।' },
      HINGLISH: { title: 'Market Foundations', desc: 'Exchange mechanics, order types, bid-ask dynamics aur market participants master karo.' }
    },
    2: {
      HI: { title: 'चार्ट रीडिंग और तकनीकी विश्लेषण', desc: 'कैंडलस्टिक्स की एनाटॉमी, मल्टी-टाइमफ्रेम दृष्टिकोण और प्राइस एक्शन संकेतक।' },
      HINGLISH: { title: 'Chart Reading', desc: 'Candlesticks anatomy, multi-timeframe perspective aur price action indicators.' }
    },
    3: {
      HI: { title: 'मार्केट स्ट्रक्चर और प्राइस एक्शन', desc: 'स्ट्रक्चर का टूटना (BOS), करैक्टर में बदलाव (CHoCH), लिक्विडिटी स्वीप और फेयर वैल्यू गैप्स।' },
      HINGLISH: { title: 'Market Structure & Price Action', desc: 'Break of Structure (BOS), Change of Character (CHoCH), liquidity sweeps aur fair value gaps.' }
    },
    4: {
      HI: { title: 'रिस्क मैनेजमेंट और पोजीशन साइजिंग', desc: 'ट्रेडिंग अस्तित्व का गणित: 1% नियम, असममित R:R, और ड्रॉडाउन नियंत्रण।' },
      HINGLISH: { title: 'Risk Management & Position Sizing', desc: 'Trading survival ka math: 1% rule, asymmetric R:R aur drawdown control.' }
    },
    5: {
      HI: { title: 'ट्रेडिंग मनोविज्ञान और निष्पादन अनुशासन', desc: 'संज्ञानात्मक पूर्वाग्रह, FOMO से बचाव, रिवेंज ट्रेडिंग की रोकथाम और जर्नल फीडबैक।' },
      HINGLISH: { title: 'Trading Psychology & Discipline', desc: 'Trading emotions, FOMO mitigation, revenge trade prevention aur trade journaling.' }
    },
    6: {
      HI: { title: 'उन्नत प्लेबुक्स और रणनीति बैकटेस्टिंग', desc: 'सांख्यिकीय बढ़त का मापन, उम्मीद मॉडलिंग, मोंटे कार्लो सिमुलेशन और स्केलिंग।' },
      HINGLISH: { title: 'Advanced Playbooks & Backtesting', desc: 'Statistical edge quantification, expectancy modeling aur systematic scaling.' }
    }
  };

  const entry = levelMap[levelNumber];
  if (entry && entry[cleanLang]) {
    return { title: entry[cleanLang].title, description: entry[cleanLang].desc };
  }
  return { title: defaultTitle, description: defaultDesc };
}

/**
 * Returns localized Module metadata (Title and Summary)
 */
export function getLocalizedModuleMeta(moduleId: string, defaultTitle: string, defaultSummary: string, lang: AppLanguage | string = 'EN'): { title: string; summary: string } {
  const cleanLang = (lang ? String(lang).toUpperCase().trim() : 'EN') as 'EN' | 'HI' | 'HINGLISH';
  if (cleanLang === 'EN') return { title: defaultTitle, summary: defaultSummary };

  const metaMap: Record<string, { HI: { title: string; summary: string }; HINGLISH: { title: string; summary: string } }> = {
    'm1-1': {
      HI: { title: 'स्टॉक एक्सचेंज और ब्रोकर कैसे काम करते हैं (NSE और BSE)', summary: 'क्लियरिंग कॉरपोरेशन, ऑर्डर मैचिंग इंजन और सेबी के सुरक्षा उपायों को समझें।' },
      HINGLISH: { title: 'Stock Exchanges & Brokers Kaise Kaam Karte Hain (NSE & BSE)', summary: 'Clearing corporations, order matching engines aur SEBI regulatory safeguards samjho.' }
    },
    'm1-2': {
      HI: { title: 'ऑर्डर प्रकार: मार्केट, लिमिट, SL और SL-मार्केट', summary: 'स्लिपेज से बचने के लिए लिमिट ऑर्डर का उपयोग कब और क्यों करें, और ट्रिगर मूल्य कैसे काम करते हैं।' },
      HINGLISH: { title: 'Order Types: Market, Limit, SL, & SL-Market', summary: 'Slippage avoid karne ke liye Limit orders kab aur kyun use karein, aur Trigger price kaise kaam karta hai.' }
    },
    'm1-3': {
      HI: { title: 'बाज़ार प्रतिभागी: FII, DII, रिटेल और प्रॉप डेस्क', summary: 'कीमतें कौन चलाता है, बल्क वॉल्यूम कहाँ से आता है, और संस्थागत फुटप्रिंट की पहचान।' },
      HINGLISH: { title: 'Market Participants: FIIs, DIIs, Retail & Prop Desks', summary: 'Prices kaun move karta hai, bulk volume kahan originate hota hai aur institutional footprint pehchano.' }
    },
    'm1-4': {
      HI: { title: 'सूचकांक और उपकरण: NIFTY 50, इक्विटी और फ्यूचर्स', summary: 'इंडेक्स गणना, लॉट साइज़, अनुबंध समाप्ति और लिक्विडिटी स्तर।' },
      HINGLISH: { title: 'Indices & Instruments: NIFTY 50, Equities & Futures', summary: 'Index calculation, lot sizes, contract expiries aur liquidity tiers.' }
    }
  };

  const entry = metaMap[moduleId];
  if (entry && entry[cleanLang]) {
    return { title: entry[cleanLang].title, summary: entry[cleanLang].summary };
  }
  return { title: defaultTitle, summary: defaultSummary };
}

/**
 * Localized Sort It mini-game cards
 */
export function getLocalizedSortItCards(lang: AppLanguage | string = 'EN'): Array<{ id: number; title: string; type: 'UPTREND' | 'DOWNTREND' | 'SIDEWAYS' }> {
  const cleanLang = (lang ? String(lang).toUpperCase().trim() : 'EN') as 'EN' | 'HI' | 'HINGLISH';
  if (cleanLang === 'HI') {
    return [
      { id: 1, title: 'हायर हाई + हायर लो (Higher Highs + Higher Lows)', type: 'UPTREND' },
      { id: 2, title: 'क्षैतिज सीमाओं के बीच दोलन करती कीमत (Sideways Range)', type: 'SIDEWAYS' },
      { id: 3, title: 'लोअर लो + लोअर हाई (Lower Lows + Lower Highs)', type: 'DOWNTREND' },
      { id: 4, title: 'बढ़ते वॉल्यूम के साथ ऊपर चढ़ता चैनल (Ascending Channel)', type: 'UPTREND' },
      { id: 5, title: 'भारी बिकवाली के साथ सपोर्ट के नीचे ब्रेकडाउन (Support Breakdown)', type: 'DOWNTREND' }
    ];
  }
  if (cleanLang === 'HINGLISH') {
    return [
      { id: 1, title: 'Higher Highs + Higher Lows Series', type: 'UPTREND' },
      { id: 2, title: 'Price Horizontal Boundaries ke beech oscillate kar raha hai', type: 'SIDEWAYS' },
      { id: 3, title: 'Lower Lows + Lower Highs Sequence', type: 'DOWNTREND' },
      { id: 4, title: 'Ascending Channel With Rising Buyer Volume', type: 'UPTREND' },
      { id: 5, title: 'Heavy Selling ke saath Support Breakdown', type: 'DOWNTREND' }
    ];
  }
  return [
    { id: 1, title: 'Higher Highs + Higher Lows', type: 'UPTREND' },
    { id: 2, title: 'Price Oscillating Between Horizontal Boundaries', type: 'SIDEWAYS' },
    { id: 3, title: 'Lower Lows + Lower Highs', type: 'DOWNTREND' },
    { id: 4, title: 'Ascending Channel With Rising Volume', type: 'UPTREND' },
    { id: 5, title: 'Breakdown Below Support With Heavy Selling', type: 'DOWNTREND' }
  ];
}

/**
 * Localized Next Candle mini-game options
 */
export function getLocalizedNextCandleScenarios(lang: AppLanguage | string = 'EN'): Array<{ id: string; label: string; desc: string }> {
  const cleanLang = (lang ? String(lang).toUpperCase().trim() : 'EN') as 'EN' | 'HI' | 'HINGLISH';
  if (cleanLang === 'HI') {
    return [
      { id: 'BOUNCE', label: 'सपोर्ट फ्लोर से हरा बाउंस (Green Bounce)', desc: 'खरीदार सपोर्ट स्तर की रक्षा करते हैं' },
      { id: 'BREAKDOWN', label: 'सपोर्ट के पार लाल ब्रेकडाउन (Red Breakdown)', desc: 'विक्रेता सपोर्ट को तोड़कर नीचे ले जाते हैं' }
    ];
  }
  if (cleanLang === 'HINGLISH') {
    return [
      { id: 'BOUNCE', label: 'Floor se Green Bounce (Defend)', desc: 'Buyers support defend karte hain' },
      { id: 'BREAKDOWN', label: 'Floor ke niche Red Breakdown', desc: 'Sellers floor todkar niche le jaate hain' }
    ];
  }
  return [
    { id: 'BOUNCE', label: 'Green Bounce Off the Floor', desc: 'Buyers defend the floor' },
    { id: 'BREAKDOWN', label: 'Red Breakdown Through Floor', desc: 'Sellers smash through the floor' }
  ];
}

// src/data/curriculum/pillar1Data.ts
// Pillar 1: Foundations
// Conceptual Backbone: Alexander Elder (Trading for a Living) — Mind, Method, Money, Trading Process

import { CurriculumModule } from '../../types/curriculum';
import { CANDLESTICK_PATTERNS_MODULE } from './candlestickPatternLessons';

export const PILLAR_1_MODULES: CurriculumModule[] = [
  {
    moduleId: 'p1-m1',
    pillarId: 'pillar-1',
    orderIndex: 1,
    title: 'P1-M1 — Chart Foundations',
    subtitle: 'Price Representation, Timeframes, and Order Book Matching Mechanics',
    overview: 'Understand market plumbing, central limit order books, bid-ask spread, candlestick anatomy, and multi-timeframe aggregation without counterparty illusion.',
    lessonsCount: 5,
    estimatedHours: 2.5,
    lessons: [
      {
        lessonId: 'p1-m1-l01',
        moduleId: 'p1-m1',
        pillarId: 'pillar-1',
        orderIndex: 1,
        title: 'Exchange Mechanics & The Order Book',
        purpose: 'Master how orders match at the exchange level so you never misjudge slippage, execution speed, or liquidity traps.',
        objectives: [
          'Differentiate between Last Traded Price (LTP) and executable bid/ask quotes',
          'Understand continuous double auction and price-time priority',
          'Evaluate order book depth to determine market impact before order submission'
        ],
        concepts: ['Continuous Double Auction', 'Bid-Ask Spread', 'Price-Time Priority', 'Market Depth (DOM)'],
        prerequisites: [],
        difficulty: 'BEGINNER',
        estimatedTimeMinutes: 25,
        sourceInfluence: 'Alexander Elder — Market participants, buyers, sellers, and the mechanics of financial transactions',
        lessonContent: {
          learningObjective: 'Analyze how market orders consume liquidity across order book levels and how limit orders add liquidity.',
          whyThisMatters: 'Retail beginners assume the LTP is a guaranteed transaction price. In reality, large market orders sweep multiple price levels, causing unexpected slippage.',
          simpleExplanation: 'Think of an order book like an electronic auction hall where buyers shout the highest price they will pay (bids) and sellers shout the lowest price they will accept (asks).',
          technicalExplanation: 'The Central Limit Order Book (CLOB) matches incoming market orders against the top-of-book passive limit orders strictly by price priority, then time priority. Novation by clearing houses eliminates counterparty default risk.',
          visualExampleTitle: '5-Level Market Depth & Best Bid/Ask Spread',
          visualExampleDescription: 'Best Bid: ₹2,500.00 (100 qty) | Best Ask: ₹2,501.50 (40 qty). A market buy of 100 shares consumes 40 shares at ₹2,501.50 and 60 shares at ₹2,502.00.',
          realWorldScenario: {
            headline: 'Illiquid Smallcap Slippage Shock',
            context: 'A trader hits "Market Buy" for 5,000 shares of a low-volume stock with LTP showing ₹150.00.',
            decisionPoint: 'The order sweeps ask depth from ₹150.00 all the way up to ₹154.50.',
            takeaway: 'Average fill was ₹152.80 (1.87% worse than expected LTP). Always use Limit Orders in non-benchmark equities.'
          },
          guidedPracticeInstruction: 'Inspect the live simulated order book. Calculate the weighted average fill price for an incoming 50-share market buy.',
          applicationExercise: 'Submit a Limit Buy at Best Bid and observe whether passive queue priority changes without execution.',
          masteryCheckSummary: 'Demonstrate calculation of weighted fill price across multi-tier asks.'
        },
        activityType: 'ORDER_SIMULATOR',
        mcqs: [
          {
            id: 'p1-m1-l01-q1',
            question: 'What guarantees that settled equity delivery shares remain safe if your brokerage firm goes bankrupt?',
            options: [
              { id: 'A', text: 'Shares are held centrally in your name at a government-regulated depository (CDSL/NSDL)' },
              { id: 'B', text: 'The broker stores your share certificates in their corporate vault' },
              { id: 'C', text: 'Shares are stored locally on your desktop trading terminal' },
              { id: 'D', text: 'The exchange holds cash reserves to repurchase your shares upon bankruptcy' }
            ],
            correctOptionId: 'A',
            explanation: 'Demat shares are registered directly under your unique Beneficial Owner ID (BOID) at central depositories (CDSL or NSDL), completely separate from the broker’s operational assets.',
            difficulty: 'BEGINNER',
            conceptTested: 'Depository Safety'
          },
          {
            id: 'p1-m1-l01-q2',
            question: 'If the Best Bid is ₹99.50 (500 shares) and Best Ask is ₹100.00 (100 shares), what is the immediate execution price of a Market Buy for 100 shares?',
            options: [
              { id: 'A', text: '₹99.50' },
              { id: 'B', text: '₹100.00' },
              { id: 'C', text: '₹99.75' },
              { id: 'D', text: '₹100.50' }
            ],
            correctOptionId: 'B',
            explanation: 'A Market Buy order crosses the spread to match immediately with the lowest available seller quote, which is the Best Ask at ₹100.00.',
            difficulty: 'BEGINNER',
            conceptTested: 'Bid-Ask Matching'
          }
        ],
        commonMisconceptions: [
          {
            myth: 'LTP (Last Traded Price) represents the exact price you will get when you place a market order.',
            reality: 'LTP is historical data from the previous match. Your market order executes against the current Best Ask (if buying) or Best Bid (if selling).',
            whyItMatters: 'Believing LTP is guaranteed leads to unexpected slippage and immediate negative P&L upon fill.'
          }
        ],
        masteryEvidence: {
          requiredMcqScorePercent: 100,
          practicalDemonstration: 'Accurately route both Limit and Market orders in the interactive order book simulator.'
        },
        skillIds: ['market_structure', 'entry_selection'],
        weaknessSignals: ['Slippage Ignorance', 'Market Order Overreliance']
      },
      {
        lessonId: 'p1-m1-l02',
        moduleId: 'p1-m1',
        pillarId: 'pillar-1',
        orderIndex: 2,
        title: 'Candlestick Anatomy: OHLC & Buyer/Seller Balance',
        purpose: 'Deconstruct candlesticks as visual battlegrounds between buyers and sellers rather than mystical shapes.',
        objectives: [
          'Identify Open, High, Low, Close (OHLC) across bullish and bearish candles',
          'Interpret wick rejections as aggressive counterparty order absorption',
          'Evaluate real body size relative to range as conviction evidence'
        ],
        concepts: ['OHLC', 'Wick Rejection', 'Body-to-Wick Ratio', 'Range Expansion'],
        prerequisites: ['p1-m1-l01'],
        difficulty: 'BEGINNER',
        estimatedTimeMinutes: 25,
        sourceInfluence: 'Alexander Elder — Price as a momentary consensus of value among market participants',
        lessonContent: {
          learningObjective: 'Read buyer vs seller aggression by analyzing where the candle closed relative to its extreme high and low.',
          whyThisMatters: 'Recognizing wicks as rejections prevents buying at the absolute top of an exhausted move.',
          simpleExplanation: 'The candle body shows who won between the open and close. The wicks (shadows) show how far the losing side pushed before getting driven back.',
          technicalExplanation: 'A wide-range green candle closing near the high reflects unabsorbed buying volume. A long upper wick reflects limit selling or aggressive short participation absorbing all incoming bids.',
          visualExampleTitle: 'Anatomy of Bullish Pin Bar vs Bearish Engulfing',
          visualExampleDescription: 'Upper wick rejection of resistance zone indicates institutional supply overhang.',
          realWorldScenario: {
            headline: 'Chasing the Breakout Wick',
            context: 'Trader buys stock after seeing green candle break above resistance with 1 minute remaining.',
            decisionPoint: 'In the final 30 seconds, heavy selling pushes price down, leaving a giant upper shadow.',
            takeaway: 'The closed candle was an inverted hammer/shooting star. Wait for candle closure before confirming breakout intent.'
          },
          guidedPracticeInstruction: 'Examine 5 sample candles and categorize each into Buyer Dominance, Seller Dominance, or Indecision.',
          applicationExercise: 'Spot a long bottoming wick in Chart Training and formulate an invalidation stop below the wick low.',
          masteryCheckSummary: 'Correctly identify the four OHLC coordinates and explain why upper wicks represent supply.'
        },
        activityType: 'INTERACTIVE_VISUAL',
        chartTrainingConfig: {
          scenarioId: 'sc_candlestick_anatomy',
          title: 'Candlestick Wick Rejection Analysis',
          prompt: 'Assess the newly formed rejection wick at key daily level.',
          idealAction: 'WAIT',
          reasoningCriteria: ['Wick indicates strong selling', 'Wait for next bar confirmation']
        },
        identificationExercise: {
          prompt: 'Analyze Candle 4 (highlighted with yellow border) featuring the long upper shadow extending to ₹2,510. What does this price action reveal about the buyer/seller balance?',
          candles: [
            { open: 2400, high: 2432, low: 2395, close: 2430, volume: 15000, annotation: 'Base' },
            { open: 2430, high: 2458, low: 2428, close: 2455, volume: 18000 },
            { open: 2455, high: 2468, low: 2450, close: 2465, volume: 12000, annotation: 'Slowing' },
            { open: 2465, high: 2510, low: 2450, close: 2458, volume: 34000, annotation: 'Wick Rejection' },
            { open: 2458, high: 2462, low: 2425, close: 2430, volume: 22000, annotation: 'Supply Follow-through' }
          ],
          highlightedCandleIndices: [3],
          overlayLines: [
            { price: 2500, label: 'Key Daily Resistance', color: '#38bdf8' },
            { price: 2450, label: 'Close / Rejection Level', color: '#f43f5e' }
          ],
          options: [
            { id: 'opt_1', label: 'Institutional Supply Overhang', sublabel: 'Sellers heavily absorbed all incoming bids at ₹2,510 and drove price to close near the low.' },
            { id: 'opt_2', label: 'Extreme Buyer Aggression', sublabel: 'Reaching ₹2,510 proves buyers have total control and price will immediately surge.' },
            { id: 'opt_3', label: 'Pure Market Indecision', sublabel: 'Upper wicks indicate zero participants care about this price level.' },
            { id: 'opt_4', label: 'Broker Terminal Data Error', sublabel: 'Wicks only occur due to delayed network transmissions.' }
          ],
          correctOptionId: 'opt_1',
          explanation: 'The upper shadow represents the distance between the session high (₹2,510) and the close (₹2,458). A massive upper wick into resistance proves that limit sellers and profit-takers overwhelmed market buyers, marking aggressive supply.'
        },
        decisionScenario: {
          headline: 'Chasing the Intraday Breakout Wick',
          context: 'Stock XYZ rallied for 3 consecutive bars directly into daily resistance at ₹2,500. Bar 4 poked above ₹2,500 to ₹2,510, but closed back at ₹2,458, leaving a 52-point rejection wick on 2x average volume.',
          marketState: 'Momentum Exhaustion at Overhead Resistance',
          timeframe: '15m',
          keyLevel: 2500,
          invalidationStop: 2515,
          riskRewardRatio: '1:2.8',
          availableActions: ['BUY', 'SELL', 'WAIT', 'NO_TRADE'],
          idealAction: 'WAIT',
          explanation: 'Buying immediately after an upper wick rejection at resistance carries negative expectancy—you are buying where institutional sellers just liquidated. Waiting for structure to digest or break cleanly protects your capital.',
          weaknessTrigger: 'CHASING_BREAKOUTS',
          candles: [
            { open: 2410, high: 2435, low: 2408, close: 2432, volume: 16000 },
            { open: 2432, high: 2460, low: 2430, close: 2458, volume: 19000 },
            { open: 2458, high: 2470, low: 2455, close: 2468, volume: 14000 },
            { open: 2468, high: 2510, low: 2452, close: 2458, volume: 38000, annotation: 'Exhaustion Wick' }
          ]
        },
        justificationExercise: {
          question: 'What is the professional justification for your decision?',
          rationales: [
            { id: 'r1', text: 'Wait for structural resolution; entering long into a long upper wick at resistance violates asymmetric risk principles.' },
            { id: 'r2', text: 'Buy now with market order because price reached ₹2,510 and green candles must eventually continue.' },
            { id: 'r3', text: 'Short sell immediately with no stop loss because every upper wick guarantees a crash.' }
          ],
          correctRationaleId: 'r1',
          feedbackExplanation: 'Professional risk management requires buying strength at support or waiting for confirmed breakout retests—never chasing exhausted wicks into supply.'
        },
        hiddenFutureExercise: {
          prompt: 'Candle 4 printed an aggressive upper wick rejection at ₹2,500 resistance. Commit your action, then reveal what happened next.',
          visibleCandles: [
            { open: 2410, high: 2435, low: 2408, close: 2432, volume: 16000 },
            { open: 2432, high: 2460, low: 2430, close: 2458, volume: 19000 },
            { open: 2458, high: 2470, low: 2455, close: 2468, volume: 14000 },
            { open: 2468, high: 2510, low: 2452, close: 2458, volume: 38000, annotation: 'Rejection' }
          ],
          futureCandles: [
            { open: 2458, high: 2460, low: 2420, close: 2425, volume: 28000, annotation: 'Drop' },
            { open: 2425, high: 2430, low: 2390, close: 2395, volume: 32000, annotation: 'Support Test' },
            { open: 2395, high: 2415, low: 2390, close: 2410, volume: 20000, annotation: 'Base Formed' }
          ],
          idealAction: 'WAIT',
          outcomeResult: 'WIN',
          postMortem: 'Traders who chased the breakout wick at ₹2,500 were immediately trapped and stopped out as price slid to ₹2,395. By waiting, disciplined traders preserved capital and avoided the false breakout trap.',
          overlayLines: [
            { price: 2500, label: 'Resistance Zone', color: '#f43f5e' },
            { price: 2395, label: 'Support Re-test', color: '#10b981' }
          ]
        },
        remediationConfig: {
          misconceptionExplanation: 'Novice traders equate a candle high with bullish momentum. In reality, an extreme high that fails to close near that level proves buyers were thoroughly overpowered.',
          simplifiedExample: 'Think of an auction where someone bids ₹2,510, but immediately 50 sellers dump inventory at ₹2,458 to get out. The market rejected ₹2,510 as overpriced.',
          actionableCorrection: 'Always check the Close-to-High ratio. If upper wick > 50% of the entire candle range at resistance, DO NOT BUY.'
        },
        mcqs: [
          {
            id: 'p1-m1-l02-q1',
            question: 'What does a long upper shadow (wick) on a candlestick indicate during an intraday rally?',
            options: [
              { id: 'A', text: 'Buyers drove prices higher, but strong selling pressure forced the close back down' },
              { id: 'B', text: 'Buyers maintained total control and pushed prices to close at the high' },
              { id: 'C', text: 'The exchange experienced a momentary network outage' },
              { id: 'D', text: 'The market was completely closed during that period' }
            ],
            correctOptionId: 'A',
            explanation: 'The upper shadow represents the distance between the high of the session and the close; a long shadow proves sellers overcame buyer aggression and drove price downward before the close.',
            difficulty: 'BEGINNER',
            conceptTested: 'Wick Rejection'
          },
          {
            id: 'p1-m1-l02-q2',
            question: 'When analyzing a candlestick, what provides the strongest evidence of high directional conviction?',
            options: [
              { id: 'A', text: 'A large real body closing very near the extreme of its total high-low range' },
              { id: 'B', text: 'A tiny real body with equal long wicks on both sides (doji)' },
              { id: 'C', text: 'A candle that opens and closes at the exact midpoint' },
              { id: 'D', text: 'Low overall volume during a wide holiday session' }
            ],
            correctOptionId: 'A',
            explanation: 'A large body closing near the extreme confirms that the initiating side held control through the entire session close with minimal pushback.',
            difficulty: 'BEGINNER',
            conceptTested: 'Conviction Evidence'
          }
        ],
        commonMisconceptions: [
          {
            myth: 'A green candle always means buyers were in control throughout the entire session.',
            reality: 'A green candle with a 70% upper wick closed higher than it opened, but buyers were decisively defeated at higher levels.',
            whyItMatters: 'Failing to analyze wicks leads traders into traps near key resistance levels.'
          }
        ],
        masteryEvidence: {
          requiredMcqScorePercent: 100,
          practicalDemonstration: 'Identify wick rejection on a live chart and locate structural invalidation.'
        },
        skillIds: ['market_structure', 'trend_identification'],
        weaknessSignals: ['Premature Breakout Entry', 'Ignoring Wick Rejections']
      },
      {
        lessonId: 'p1-m1-l03',
        moduleId: 'p1-m1',
        pillarId: 'pillar-1',
        orderIndex: 3,
        title: 'Timeframe Aggregation: 1m, 5m, 15m, 1D',
        purpose: 'Understand how lower timeframe noise aggregates into higher timeframe structure.',
        objectives: [
          'Explain how three 5m candles form one 15m candle',
          'Identify why lower timeframe signals produce higher false breakout rates',
          'Select appropriate execution timeframes aligned with trading style'
        ],
        concepts: ['Timeframe Fractal Nature', 'Signal-to-Noise Ratio', 'Execution Timeframe'],
        prerequisites: ['p1-m1-l02'],
        difficulty: 'BEGINNER',
        estimatedTimeMinutes: 20,
        sourceInfluence: 'Alexander Elder — Triple Screen Trading System (analyzing market tides, waves, and ripples)',
        lessonContent: {
          learningObjective: 'Master the relationship between micro-ripples (1m/5m) and macro-tides (1H/1D).',
          whyThisMatters: 'Trading solely on a 1-minute chart is like navigating a ship by looking only at waves hitting the bow instead of ocean currents.',
          simpleExplanation: 'A single daily candle represents thousands of 1-minute trades. The higher the timeframe, the higher the significance of support and resistance.',
          technicalExplanation: 'Aggregating OHLC across periods filters high-frequency microstructure noise. Institutional order blocks show clearest clarity on 1H, 4H, and 1D charts.',
          visualExampleTitle: '15m Bullish Hammer Decomposed into Three 5m Candles',
          visualExampleDescription: '5m #1 drops, 5m #2 pauses, 5m #3 rallies sharply to close at high, resulting in a single 15m pin bar.',
          realWorldScenario: {
            headline: '1-Minute Head-and-Shoulders Trap',
            context: 'Scalper spots a breakdown pattern on a 1-minute chart and shorts aggressively.',
            decisionPoint: 'The 1-minute breakdown bounces directly off the rising 20 EMA on the 15-minute chart.',
            takeaway: 'Higher timeframe trends override lower timeframe patterns in over 70% of instances.'
          },
          guidedPracticeInstruction: 'Switch between 1m, 5m, and 1D charts on NIFTY 50 and compare trend clarity.',
          applicationExercise: 'Identify the prevailing daily trend before selecting intraday 5m setups.',
          masteryCheckSummary: 'Synthesize multiple timeframes and explain why higher timeframe levels take precedence.'
        },
        activityType: 'INTERACTIVE_VISUAL',
        mcqs: [
          {
            id: 'p1-m1-l03-q1',
            question: 'Why do support and resistance levels on a Daily (1D) chart carry significantly more statistical validity than levels on a 1-Minute chart?',
            options: [
              { id: 'A', text: 'Daily levels represent accumulated capital commitments from institutional participants over millions of transactions' },
              { id: 'B', text: 'Brokers manually enforce daily levels by setting exchange limiters' },
              { id: 'C', text: 'The SEBI exchange server only calculates charts once per day at 3:30 PM' },
              { id: 'D', text: '1-Minute charts are simulated by algorithmic retail brokers rather than real trades' }
            ],
            correctOptionId: 'A',
            explanation: 'Higher timeframes aggregate much greater volume and institutional decision-making, giving those price levels far greater weight and self-fulfilling market memory.',
            difficulty: 'BEGINNER',
            conceptTested: 'Timeframe Significance'
          },
          {
            id: 'p1-m1-l03-q2',
            question: 'If a 15-minute candle has an Open of 500, High of 520, Low of 490, and Close of 515, which of the following is true regarding its constituent three 5-minute candles?',
            options: [
              { id: 'A', text: 'The first 5m candle opened at 500, and the third 5m candle closed at 515' },
              { id: 'B', text: 'All three 5m candles must have closed at 515' },
              { id: 'C', text: 'The second 5m candle had to open at 520' },
              { id: 'D', text: 'None of the 5m candles could have dipped below 500' }
            ],
            correctOptionId: 'A',
            explanation: 'The open of the first sub-period always equals the open of the aggregate candle, and the close of the final sub-period equals the aggregate close.',
            difficulty: 'BEGINNER',
            conceptTested: 'Candlestick Decomposition'
          }
        ],
        commonMisconceptions: [
          {
            myth: 'Fast traders should only look at 1-minute charts to get early entries.',
            reality: 'Trading purely on 1m charts without higher timeframe perspective leads to excessive trading fees, whip-saws, and trading against institutional order flow.',
            whyItMatters: 'Context protects against false breakouts.'
          }
        ],
        masteryEvidence: {
          requiredMcqScorePercent: 100,
          practicalDemonstration: 'Demonstrate multi-timeframe alignment across 15m and 5m charts.'
        },
        skillIds: ['market_structure', 'trend_identification'],
        weaknessSignals: ['Timeframe Myopia', 'Overtrading on 1m']
      },
      {
        lessonId: 'p1-m1-l04',
        moduleId: 'p1-m1',
        pillarId: 'pillar-1',
        orderIndex: 4,
        title: 'Order Types: Market, Limit, Stop, SL-M',
        purpose: 'Select the precise order type required for each execution context without incurring avoidable execution drag.',
        objectives: [
          'Choose between Limit and Market orders based on execution urgency vs price certainty',
          'Configure Stop-Loss (SL) and Stop-Loss Market (SL-M) with proper trigger prices',
          'Avoid catastrophic slippage during volatile event windows'
        ],
        concepts: ['Limit Order', 'Market Order', 'Trigger Price', 'Stop-Loss Limit'],
        prerequisites: ['p1-m1-l01'],
        difficulty: 'BEGINNER',
        estimatedTimeMinutes: 25,
        sourceInfluence: 'Alexander Elder — Discipline in execution and avoiding emotional impulsive market orders',
        lessonContent: {
          learningObjective: 'Understand the mechanics of trigger prices and execution buffers.',
          whyThisMatters: 'During gap downs or high-volatility releases, an SL-Market order can fill 3% below your intended risk threshold.',
          simpleExplanation: 'A Limit order says "buy at ₹100 or cheaper". A Market order says "buy whatever is available right now at any price". A Stop order sleeps until a trigger price is touched, then activates.',
          technicalExplanation: 'A Stop-Loss Limit sends a limit order into the book once the trigger price is breached. If the limit price is too close to the trigger during a crash, the order may not fill.',
          visualExampleTitle: 'Stop Loss Trigger vs Limit Price Gap',
          visualExampleDescription: 'Trigger: ₹2,450 | Limit: ₹2,445. Gives a ₹5 buffer to ensure execution in fast markets.',
          realWorldScenario: {
            headline: 'The RBI Policy Rate Announcement Spike',
            context: 'Trader holds Bank Nifty options with an SL-M order set at ₹100 during rate announcement.',
            decisionPoint: 'Liquidity vanishes for 200 milliseconds as market tanks.',
            takeaway: 'The SL-M order filled at ₹72 instead of ₹100 because of zero bids on the top 4 levels. Use SL-Limit with appropriate buffer.'
          },
          guidedPracticeInstruction: 'Configure an entry with an attached Stop-Loss Limit order specifying trigger and limit prices.',
          applicationExercise: 'Execute an order in the Paper Trading Terminal with predefined stop loss.',
          masteryCheckSummary: 'Explain why a trigger price is not the execution price.'
        },
        activityType: 'ORDER_SIMULATOR',
        mcqs: [
          {
            id: 'p1-m1-l04-q1',
            question: 'What is the primary operational difference between an SL (Stop-Loss Limit) order and an SL-M (Stop-Loss Market) order?',
            options: [
              { id: 'A', text: 'SL sends a Limit order with a defined minimum price once triggered, while SL-M sends a Market order executed at any available price' },
              { id: 'B', text: 'SL is only used for profit taking, while SL-M is strictly for buying stocks' },
              { id: 'C', text: 'SL orders are canceled automatically after 5 minutes, while SL-M orders stay open forever' },
              { id: 'D', text: 'SL-M orders guarantee that your fill price will be exactly equal to your trigger price' }
            ],
            correctOptionId: 'A',
            explanation: 'When the trigger price is hit, an SL order places a Limit order into the book to avoid selling below your floor price, whereas an SL-M executes immediately across whatever liquidity exists.',
            difficulty: 'BEGINNER',
            conceptTested: 'Order Execution Types'
          },
          {
            id: 'p1-m1-l04-q2',
            question: 'Why might an SL-Limit sell order fail to execute during a sudden, severe market crash?',
            options: [
              { id: 'A', text: 'The market price gapped down completely below both the trigger and limit price with no bids remaining' },
              { id: 'B', text: 'The broker shuts down all trading servers whenever a stock falls more than 1%' },
              { id: 'C', text: 'Limit orders are illegal during market downturns under SEBI regulations' },
              { id: 'D', text: 'The clearing house converts all sell orders into long investments' }
            ],
            correctOptionId: 'A',
            explanation: 'If price gaps or plunges past your limit price before matching occurs, the order sits unfilled in the book as an ask waiting for a buyer at a price higher than current market value.',
            difficulty: 'BEGINNER',
            conceptTested: 'Limit Order Risk'
          }
        ],
        commonMisconceptions: [
          {
            myth: 'Setting a Stop-Loss at ₹100 guarantees you will lose no more than your planned amount at ₹100.',
            reality: 'In fast-moving or gapping markets, your fill may occur lower (with SL-M) or fail to execute entirely (with SL-Limit if price gaps below your limit).',
            whyItMatters: 'Position sizing must account for gap risk and overnight exposure.'
          }
        ],
        masteryEvidence: {
          requiredMcqScorePercent: 100,
          practicalDemonstration: 'Place an SL-Limit order with appropriate trigger and limit buffers in paper trading.'
        },
        skillIds: ['execution_discipline', 'stop_placement'],
        weaknessSignals: ['Slippage Neglect', 'Missing Stop Losses']
      },
      {
        lessonId: 'p1-m1-l05',
        moduleId: 'p1-m1',
        pillarId: 'pillar-1',
        orderIndex: 5,
        title: 'Bid-Ask Spread, Liquidity, & Execution Drag',
        purpose: 'Quantify transaction costs, spread friction, and execution drag on long-term trading expectancy.',
        objectives: [
          'Calculate total friction: Bid-Ask Spread + Brokerage + STT + Exchange Turnover Charges',
          'Identify the impact of wide spreads on scalping and short-term systems',
          'Screen for high-liquidity trading instruments to protect execution quality'
        ],
        concepts: ['Bid-Ask Friction', 'STT & Turnover Charges', 'Slippage Drag', 'Liquidity Screening'],
        prerequisites: ['p1-m1-l04'],
        difficulty: 'BEGINNER',
        estimatedTimeMinutes: 25,
        sourceInfluence: 'Alexander Elder — The financial friction of trading (brokers, slippage, and taxes taking bites out of your account)',
        lessonContent: {
          learningObjective: 'Calculate total transaction friction per trade and determine required minimum win sizes to achieve breakeven.',
          whyThisMatters: 'Traders who take 20 trades a day on small moves often find that even with a 60% win rate, broker commissions, taxes, and spreads wipe out all profits.',
          simpleExplanation: 'Trading is not free. Every time you cross the spread or pay exchange taxes, you start the trade with an immediate handicap.',
          technicalExplanation: 'Total Friction = (Half-Spread × 2) + Exchange Fees + Securities Transaction Tax (STT) + GST + Brokerage. High turnover trading demands minimum average trade gains > 3x total round-trip friction.',
          visualExampleTitle: 'Transaction Cost Drag on ₹1,00,000 Capital',
          visualExampleDescription: '100 intraday trades with ₹40 average round-trip cost = ₹4,000 friction (4% of total capital) before factoring in trading P&L.',
          realWorldScenario: {
            headline: 'The High-Frequency Overtrader',
            context: 'Beginner makes 30 trades a day aiming for ₹0.50 gains on a ₹200 stock.',
            decisionPoint: 'Gross profit at end of week is +₹1,200.',
            takeaway: 'Net profit after STT, turnover fees, and brokerage is -₹2,800. Trade setups must offer sufficient R-multiples to absorb friction.'
          },
          guidedPracticeInstruction: 'Calculate the total round-trip friction for buying and selling 100 shares of Reliance at ₹2,500.',
          applicationExercise: 'Examine your Account Ledger and compare gross P&L vs net settled balance.',
          masteryCheckSummary: 'Demonstrate calculation of net expectancy after subtracting all friction.'
        },
        activityType: 'CALCULATOR',
        mcqs: [
          {
            id: 'p1-m1-l05-q1',
            question: 'If a stock trades with a Best Bid of ₹499.00 and Best Ask of ₹501.00, what is the percentage cost of the bid-ask spread to enter and exit immediately via market orders?',
            options: [
              { id: 'A', text: '0.40% (₹2.00 spread on ₹500 price)' },
              { id: 'B', text: '0.04%' },
              { id: 'C', text: '4.00%' },
              { id: 'D', text: '0.00% because market orders carry zero friction' }
            ],
            correctOptionId: 'A',
            explanation: 'Buying at ₹501.00 and immediately selling at ₹499.00 incurs an immediate ₹2 loss. (2 / 500) × 100 = 0.40%, which is a significant handicap that must be overcome by the trade.',
            difficulty: 'BEGINNER',
            conceptTested: 'Spread Friction Math'
          },
          {
            id: 'p1-m1-l05-q2',
            question: 'Why is high turnover scalping (e.g. targeting 0.2% price moves) exceptionally difficult for retail traders to sustain profitably?',
            options: [
              { id: 'A', text: 'Fixed brokerage fees, bid-ask spread, and statutory taxes (STT, GST) consume a disproportionate percentage of small target profits' },
              { id: 'B', text: 'Exchanges prohibit retail traders from making more than 3 trades per day' },
              { id: 'C', text: 'Stock charts only update once every five minutes on retail screens' },
              { id: 'D', text: 'Retail stop-loss orders are automatically disabled during scalping' }
            ],
            correctOptionId: 'A',
            explanation: 'When profit targets are very small, friction costs represent 30%–80% of expected gains, creating negative statistical expectancy over large sample sizes.',
            difficulty: 'BEGINNER',
            conceptTested: 'Execution Friction'
          }
        ],
        commonMisconceptions: [
          {
            myth: 'Discount brokers make trading virtually free.',
            reality: 'Even with ₹20 brokerage, Securities Transaction Tax (STT), exchange turnover fees, GST, SEBI charges, stamp duty, and the bid-ask spread create real friction.',
            whyItMatters: 'Every trade taken must have sufficient structural potential to justify the entry cost.'
          }
        ],
        masteryEvidence: {
          requiredMcqScorePercent: 100,
          practicalDemonstration: 'Audit trade ledger and calculate exact cost per trade.'
        },
        skillIds: ['risk_management', 'trade_management'],
        weaknessSignals: ['Overtrading', 'Spread Friction Ignorance']
      }
    ]
  },
  {
    moduleId: 'p1-m2',
    pillarId: 'pillar-1',
    orderIndex: 2,
    title: 'P1-M2 — Understanding Trend',
    subtitle: 'Dow Theory, Swing Pivots, Trendlines, and Phase Identification',
    overview: 'Classify market regimes objectively through higher highs/higher lows, identify trend exhaustion, and distinguish healthy pullbacks from genuine structural reversals.',
    lessonsCount: 4,
    estimatedHours: 2.0,
    lessons: [
      {
        lessonId: 'p1-m2-l01',
        moduleId: 'p1-m2',
        pillarId: 'pillar-1',
        orderIndex: 1,
        title: 'Dow Theory & Structural Swing Pivots (HH, HL, LH, LL)',
        purpose: 'Define trends through objective swing pivots rather than subjective visual opinions.',
        objectives: [
          'Identify valid Swing Highs and Swing Lows based on 3-candle pivot rules',
          'Define an uptrend as a sequence of Higher Highs (HH) and Higher Lows (HL)',
          'Define a downtrend as a sequence of Lower Highs (LH) and Lower Lows (LL)'
        ],
        concepts: ['Dow Theory', 'Swing High', 'Swing Low', 'Structural Invalidation'],
        prerequisites: ['p1-m1-l05'],
        difficulty: 'BEGINNER',
        estimatedTimeMinutes: 25,
        sourceInfluence: 'Alexander Elder & Charles Dow — Market trend classification through empirical swing highs and lows',
        lessonContent: {
          learningObjective: 'Classify any chart as Uptrend, Downtrend, or Sideways range based strictly on swing pivot sequences.',
          whyThisMatters: 'Taking long trades in a confirmed downtrend reduces win rate to under 35%. Trading with the structural trend is your primary edge.',
          simpleExplanation: 'Imagine climbing stairs: as long as each step is higher than the last (Higher Lows), you are ascending. If a step breaks below the previous one, the staircase has broken.',
          technicalExplanation: 'A valid swing high requires at least one candle with a lower high to its left and right. An uptrend remains valid until the most recent higher low is broken on a closing basis.',
          visualExampleTitle: 'Uptrend Structure vs Change of Character',
          visualExampleDescription: 'HH1 -> HL1 -> HH2 -> HL2 -> Lower Low (trend invalidation).',
          realWorldScenario: {
            headline: 'Buying the Falling Knife',
            context: 'Stock has fallen 20% and makes a green daily candle.',
            decisionPoint: 'Trader buys assuming "it is cheap" despite the chart printing consecutive Lower Highs and Lower Lows.',
            takeaway: 'A green candle in a downtrend is just a pullback to a Lower High until the prior swing high is breached.'
          },
          guidedPracticeInstruction: 'Mark all swing highs and lows on the practice chart and classify the current regime.',
          applicationExercise: 'Filter trade setups to only execute in the direction of the dominant swing structure.',
          masteryCheckSummary: 'Accurately label 4 consecutive swing pivots and state the exact price level that invalidates the trend.'
        },
        activityType: 'INTERACTIVE_VISUAL',
        chartTrainingConfig: {
          scenarioId: 'sc_trend_structure',
          title: 'Dow Theory Structural Trend Identification',
          prompt: 'Price is testing previous higher low. Determine trend status.',
          idealAction: 'WAIT',
          reasoningCriteria: ['Evaluate support hold', 'Check if lower low forms']
        },
        identificationExercise: {
          prompt: 'Examine the swing sequence on this chart. Swing Low 1 formed at ₹22,100, Swing High 1 at ₹22,350, Swing Low 2 at ₹22,220, and the latest candle reached ₹22,480. Identify the market regime and the exact structural invalidation level.',
          candles: [
            { open: 22100, high: 22180, low: 22090, close: 22170, volume: 18000, annotation: 'HL1 (₹22,100)' },
            { open: 22170, high: 22290, low: 22160, close: 22280, volume: 22000 },
            { open: 22280, high: 22360, low: 22270, close: 22350, volume: 31000, annotation: 'HH1 (₹22,350)' },
            { open: 22350, high: 22360, low: 22220, close: 22230, volume: 19000, annotation: 'HL2 (₹22,220)' },
            { open: 22230, high: 22390, low: 22225, close: 22380, volume: 28000 },
            { open: 22380, high: 22490, low: 22370, close: 22480, volume: 35000, annotation: 'HH2 (₹22,480)' }
          ],
          highlightedCandleIndices: [3, 5],
          overlayLines: [
            { price: 22220, label: 'Trend Invalidation (HL2)', color: '#f43f5e' },
            { price: 22350, label: 'Prior Breakout Pivot', color: '#38bdf8' }
          ],
          options: [
            { id: 'opt_1', label: 'Confirmed Uptrend (HH/HL Sequence)', sublabel: 'Invalidated only if price closes below the Higher Low at ₹22,220.' },
            { id: 'opt_2', label: 'Confirmed Downtrend', sublabel: 'Price has made Lower Lows and sellers are dominant.' },
            { id: 'opt_3', label: 'Sideways Trading Range', sublabel: 'No direction can be established until price moves 1,000 points.' },
            { id: 'opt_4', label: 'Instant Reversal Imminent', sublabel: 'Green candles automatically trigger an immediate crash.' }
          ],
          correctOptionId: 'opt_1',
          explanation: 'Classical Dow Theory defines an uptrend by higher highs and higher lows. The uptrend remains structurally sound until the market violates the most recent Higher Low (₹22,220) on a closing basis.'
        },
        decisionScenario: {
          headline: 'Orderly Pullback into Prior Structural Resistance',
          context: 'NIFTY printed HH2 at ₹22,480 and pulled back toward the prior breakout level at ₹22,350. A bullish hammer candle has formed with a long lower wick rejecting ₹22,340. The structural Higher Low at ₹22,220 is intact.',
          marketState: 'Healthy Pullback in Confirmed Uptrend',
          timeframe: '15m',
          keyLevel: 22350,
          invalidationStop: 22215,
          riskRewardRatio: '1:2.4',
          availableActions: ['BUY', 'SELL', 'WAIT', 'NO_TRADE'],
          idealAction: 'BUY',
          explanation: 'Entering long on a confirmed pullback to prior resistance (now support) with an invalidation stop below the recent swing low provides positive mathematical expectancy. You are aligning with the institutional trend.',
          weaknessTrigger: 'NO_SETUP',
          candles: [
            { open: 22220, high: 22390, low: 22215, close: 22380, volume: 24000 },
            { open: 22380, high: 22490, low: 22370, close: 22480, volume: 32000, annotation: 'HH2' },
            { open: 22480, high: 22485, low: 22390, close: 22400, volume: 17000 },
            { open: 22400, high: 22410, low: 22340, close: 22365, volume: 29000, annotation: 'Hammer at Support' }
          ]
        },
        justificationExercise: {
          question: 'What is your core rule-based rationale for executing this trade?',
          rationales: [
            { id: 'r1', text: 'Align with dominant trend: Buying a confirmed Higher Low test with stop protected beneath structural swing pivot (₹22,215).' },
            { id: 'r2', text: 'Counter-trend fade: Short sell because price is above ₹22,000 and round numbers always reverse.' },
            { id: 'r3', text: 'No plan: Enter 5x normal quantity without stop loss because NIFTY always recovers eventually.' }
          ],
          correctRationaleId: 'r1',
          feedbackExplanation: 'Following trend continuity with asymmetric stop-loss placement is the cornerstone of professional trade execution.'
        },
        hiddenFutureExercise: {
          prompt: 'You enter a Long position at ₹22,370, Stop Loss at ₹22,215 (-155 pts), Target at ₹22,680 (+310 pts, 1:2 R:R). Reveal the future candles to evaluate discipline.',
          visibleCandles: [
            { open: 22220, high: 22390, low: 22215, close: 22380, volume: 24000 },
            { open: 22380, high: 22490, low: 22370, close: 22480, volume: 32000 },
            { open: 22480, high: 22485, low: 22390, close: 22400, volume: 17000 },
            { open: 22400, high: 22410, low: 22340, close: 22365, volume: 29000, annotation: 'Entry Bar' }
          ],
          futureCandles: [
            { open: 22365, high: 22460, low: 22355, close: 22450, volume: 26000 },
            { open: 22450, high: 22560, low: 22440, close: 22550, volume: 34000 },
            { open: 22550, high: 22690, low: 22530, close: 22685, volume: 42000, annotation: 'Target Reached (+2R)' }
          ],
          idealAction: 'BUY',
          outcomeResult: 'WIN',
          postMortem: 'The pullback held above the Higher Low, and the dominant institutional trend carried price directly to the +2R target at ₹22,685. Adhering to the swing structure protected the trade from normal intraday noise.',
          overlayLines: [
            { price: 22215, label: 'Stop Loss (Structure Low)', color: '#f43f5e' },
            { price: 22680, label: 'Target Exit (+2R)', color: '#10b981' }
          ]
        },
        remediationConfig: {
          misconceptionExplanation: 'Novice traders mistakenly believe that waiting for a pullback means a trend is over, or they try to guess where a falling market will stop.',
          simplifiedExample: 'Think of an escalator going up. If someone steps down two steps, the escalator is still carrying them higher. Only if the escalator engine reverses does the direction change.',
          actionableCorrection: 'Always locate the prior Higher Low. As long as price remains above it, only look for long setups.'
        },
        mcqs: [
          {
            id: 'p1-m2-l01-q1',
            question: 'Under classical Dow Theory, what must occur for an ongoing uptrend to be officially considered invalidated?',
            options: [
              { id: 'A', text: 'Price breaks and closes below the most recent Higher Low (HL) swing pivot' },
              { id: 'B', text: 'A single red candle appears on a 5-minute chart' },
              { id: 'C', text: 'The RSI indicator drops below 50' },
              { id: 'D', text: 'Volume declines for two consecutive trading hours' }
            ],
            correctOptionId: 'A',
            explanation: 'An uptrend is defined as a series of Higher Highs and Higher Lows. When price closes below the most recent Higher Low, the structural continuity of the uptrend is broken.',
            difficulty: 'BEGINNER',
            conceptTested: 'Dow Theory Invalidation'
          },
          {
            id: 'p1-m2-l01-q2',
            question: 'If a stock makes a new High of ₹1,050, pulls back to ₹1,010, rallies to ₹1,030, and then breaks below ₹1,010, what structural sequence has just formed?',
            options: [
              { id: 'A', text: 'Lower High (₹1,030) followed by a Lower Low (below ₹1,010) signaling a potential trend reversal' },
              { id: 'B', text: 'Strong uptrend continuation with higher buying pressure' },
              { id: 'C', text: 'Consolidation box with guaranteed upside breakout' },
              { id: 'D', text: 'Exchange technical error in price print' }
            ],
            correctOptionId: 'A',
            explanation: 'The failure to exceed ₹1,050 created a Lower High (LH at ₹1,030), and the subsequent break below ₹1,010 created a Lower Low (LL), completing a classic bearish trend reversal pattern.',
            difficulty: 'BEGINNER',
            conceptTested: 'Swing Pivot Sequence'
          }
        ],
        commonMisconceptions: [
          {
            myth: 'A stock that has dropped 30% is "oversold" and must bounce soon.',
            reality: 'In a persistent downtrend, stocks continue forming Lower Highs and Lower Lows regardless of how low they have already fallen.',
            whyItMatters: 'Never catch falling knives without confirmed structural reversal.'
          }
        ],
        masteryEvidence: {
          requiredMcqScorePercent: 100,
          practicalDemonstration: 'Correctly label HH/HL/LH/LL on 10 historical chart segments.'
        },
        skillIds: ['trend_identification', 'market_structure'],
        weaknessSignals: ['Counter-Trend Premature Entries', 'Ignoring Structure Breaks']
      },
      {
        lessonId: 'p1-m2-l02',
        moduleId: 'p1-m2',
        pillarId: 'pillar-1',
        orderIndex: 2,
        title: 'Trendlines & Channels: Construction & Validation',
        purpose: 'Draw objective trendlines connecting validated swing points and identify channel boundaries.',
        objectives: [
          'Construct valid trendlines requiring at least 3 confirmed touchpoints',
          'Differentiate between steep unsustainable trendlines and sustainable institutional trendlines',
          'Use channel parallel lines to forecast potential pullback and profit-taking zones'
        ],
        concepts: ['Trendline Rules', '3-Touch Rule', 'Ascending Channel', 'Slope Sustainability'],
        prerequisites: ['p1-m2-l01'],
        difficulty: 'BEGINNER',
        estimatedTimeMinutes: 20,
        sourceInfluence: 'Alexander Elder — Channels as boundaries of normal market optimism and pessimism',
        lessonContent: {
          learningObjective: 'Construct objective trendlines that provide repeatable support and resistance references.',
          whyThisMatters: 'Subjective trendlines drawn through random candle wicks create imaginary support levels that institutions ignore.',
          simpleExplanation: 'A trendline connects the valleys in an uptrend or the peaks in a downtrend. Two points establish a tentative line; a third touch confirms it.',
          technicalExplanation: 'A valid ascending trendline connects confirmed swing lows. When prices touch the line a third time with volume deceleration, it indicates institutional defense of the trend angle.',
          visualExampleTitle: '3-Point Validated Trendline vs False Breakout',
          visualExampleDescription: 'Touch 1 (Origin) -> Touch 2 (Slope defined) -> Touch 3 (Confirmed test and bounce).',
          realWorldScenario: {
            headline: 'The 80-Degree Parabolic Slope',
            context: 'Stock rallies vertically for 4 days, trader draws a steep 80-degree trendline.',
            decisionPoint: 'Price breaks the steep line, causing panic among retail buyers.',
            takeaway: 'Steep trendlines reflect unsustainable momentum, not stable support. Expect a retest of the sustainable baseline.'
          },
          guidedPracticeInstruction: 'Connect valid swing lows on the chart to establish an ascending trendline.',
          applicationExercise: 'Formulate a trade entry upon the 3rd touch of an ascending channel boundary.',
          masteryCheckSummary: 'Explain why two points make a tentative line, but three are required for confirmation.'
        },
        activityType: 'INTERACTIVE_VISUAL',
        mcqs: [
          {
            id: 'p1-m2-l02-q1',
            question: 'How many confirmed swing pivot touches are required to consider a trendline mathematically validated for high-conviction trade setups?',
            options: [
              { id: 'A', text: 'At least 3 confirmed touches' },
              { id: 'B', text: 'Exactly 1 touch' },
              { id: 'C', text: 'Any 2 random candle closes' },
              { id: 'D', text: 'At least 15 touches within one trading day' }
            ],
            correctOptionId: 'A',
            explanation: 'Two points define a geometric line in space; only a third test that bounces validates that other market participants are respecting that slope as support or resistance.',
            difficulty: 'BEGINNER',
            conceptTested: 'Trendline Validation'
          },
          {
            id: 'p1-m2-l02-q2',
            question: 'What happens when a stock rallying at an unsustainable 75-degree angle breaks below its steep trendline?',
            options: [
              { id: 'A', text: 'It frequently experiences a sharp corrective pullback toward its longer-term, sustainable moving average or baseline' },
              { id: 'B', text: 'The stock is permanently delisted by the exchange' },
              { id: 'C', text: 'It proves the stock will immediately go to zero' },
              { id: 'D', text: 'Buyers are legally required to double their position size' }
            ],
            correctOptionId: 'A',
            explanation: 'Parabolic slopes are unsustainable. Breaking a steep trendline signals exhaustion of hyper-momentum and typically triggers mean reversion to normal trend channels.',
            difficulty: 'BEGINNER',
            conceptTested: 'Slope Sustainability'
          }
        ],
        commonMisconceptions: [
          {
            myth: 'You can draw a trendline across any two high points and trade it as major resistance.',
            reality: 'Any two points can connect a line. Without a 3rd touch confirming reaction, the line is subjective noise.',
            whyItMatters: 'Avoid trading based on unverified lines.'
          }
        ],
        masteryEvidence: {
          requiredMcqScorePercent: 100,
          practicalDemonstration: 'Draw and validate a 3-point trendline on a historical NIFTY chart.'
        },
        skillIds: ['trend_identification', 'support_resistance'],
        weaknessSignals: ['Subjective Line Drawing', 'Trading 2-Point Lines']
      },
      {
        lessonId: 'p1-m2-l03',
        moduleId: 'p1-m2',
        pillarId: 'pillar-1',
        orderIndex: 3,
        title: 'Support & Resistance: Historical Memory Zones',
        purpose: 'Transform thin arbitrary support lines into realistic supply and demand zones.',
        objectives: [
          'Identify horizontal support and resistance zones using previous swing highs and lows',
          'Explain the principle of Role Reversal (former resistance becomes support)',
          'Assess zone strength based on recency, volume at price, and number of tests'
        ],
        concepts: ['Support Zones', 'Resistance Zones', 'Role Reversal (Polarity)', 'Zone Degradation'],
        prerequisites: ['p1-m2-l01'],
        difficulty: 'BEGINNER',
        estimatedTimeMinutes: 25,
        sourceInfluence: 'Alexander Elder — Support is a price level where buying is strong enough to interrupt a decline; resistance interrupts a rally',
        lessonContent: {
          learningObjective: 'Plot price zones based on where buyers and sellers committed substantial volume in the past.',
          whyThisMatters: 'Treating support as an exact penny price causes traders to get stopped out by normal wick fluctuations.',
          simpleExplanation: 'Support is a floor where buyers step in. Resistance is a ceiling where sellers step in. When a ceiling is broken, it becomes the new floor.',
          technicalExplanation: 'Support represents an area of concentrated limit bids and short-covering interest. Once resistance breaks, former short-sellers looking to exit at breakeven and sidelined buyers create demand on retests (Polarity Principle).',
          visualExampleTitle: 'Role Reversal: Old Resistance Becomes New Support',
          visualExampleDescription: 'Resistance at ₹2,500 broken on high volume -> Pullback to ₹2,500 retested and rejected upward.',
          realWorldScenario: {
            headline: 'The Breakout Retest Bounce',
            context: 'Stock battles ₹800 resistance for 3 weeks before breaking out to ₹830.',
            decisionPoint: 'Price pulls back to ₹802 with declining volume.',
            takeaway: 'Institutions who missed the original breakout buy the retest of the old resistance, providing support.'
          },
          guidedPracticeInstruction: 'Draw horizontal zones encompassing both candle bodies and wicks at major historical pivots.',
          applicationExercise: 'Locate a role reversal setup in Chart Training and place an entry order at the retest zone.',
          masteryCheckSummary: 'Explain why a broken resistance level frequently becomes support.'
        },
        activityType: 'INTERACTIVE_VISUAL',
        chartTrainingConfig: {
          scenarioId: 'sc_support_resistance_zones',
          title: 'Role Reversal Support & Resistance',
          prompt: 'Assess whether prior resistance acts as confirmed support on retest.',
          idealAction: 'BUY',
          reasoningCriteria: ['Polarity hold confirmed', 'Volume dried up on pullback']
        },
        identificationExercise: {
          prompt: 'Observe the price action around the horizontal level at ₹800. Price touched ₹800 twice and was rejected, broke out with high volume to ₹830, and is now re-testing ₹802 with contracting volume. Identify this technical structure.',
          candles: [
            { open: 785, high: 800, low: 782, close: 792, volume: 15000, annotation: 'Test 1' },
            { open: 792, high: 801, low: 788, close: 795, volume: 17000, annotation: 'Test 2 (Supply)' },
            { open: 795, high: 832, low: 794, close: 830, volume: 45000, annotation: 'Breakout (3x Vol)' },
            { open: 830, high: 832, low: 814, close: 816, volume: 16000 },
            { open: 816, high: 818, low: 798, close: 804, volume: 12000, annotation: 'Retest (Vol Dry)' }
          ],
          highlightedCandleIndices: [2, 4],
          overlayLines: [
            { price: 800, label: 'Role Reversal (Old Res / New Supp)', color: '#38bdf8' },
            { price: 792, label: 'Invalidation Stop', color: '#f43f5e' }
          ],
          options: [
            { id: 'opt_1', label: 'Role Reversal (Polarity Principle)', sublabel: 'Prior resistance broken on volume flipping into high-expectancy support.' },
            { id: 'opt_2', label: 'Bearish Breakdown Trap', sublabel: 'The entire move was fabricated and price is going to zero.' },
            { id: 'opt_3', label: 'Exhausted Liquidity Vacuum', sublabel: 'Zero institutional participation at the retest level.' },
            { id: 'opt_4', label: 'Symmetric Triangle Pattern', sublabel: 'Price action reflects consolidation without support or resistance.' }
          ],
          correctOptionId: 'opt_1',
          explanation: 'The Principle of Polarity states that once a key resistance zone is breached with institutional volume, it shifts to becoming a primary support zone as sidelined buyers and trapped sellers seek fills at the breakout price.'
        },
        decisionScenario: {
          headline: 'Buying the Retest of Broken Resistance',
          context: 'Stock XYZ broke through multi-week resistance at ₹800 on 3x volume. It has pulled back to ₹802 on very light volume, and candle 5 printed a rejection wick down to ₹798, closing at ₹804.',
          marketState: 'Low-Volume Pullback into Major Polarity Level',
          timeframe: '15m',
          keyLevel: 800,
          invalidationStop: 792,
          riskRewardRatio: '1:3.2',
          availableActions: ['BUY', 'SELL', 'WAIT', 'NO_TRADE'],
          idealAction: 'BUY',
          explanation: 'Buying the first test of a broken resistance level with low pullback volume provides exceptional risk-to-reward. Stop is placed just below the structural wick at ₹792.',
          weaknessTrigger: 'CHASING_BREAKOUTS',
          candles: [
            { open: 790, high: 802, low: 788, close: 796, volume: 18000 },
            { open: 796, high: 832, low: 795, close: 830, volume: 44000, annotation: 'Breakout' },
            { open: 830, high: 831, low: 812, close: 815, volume: 15000 },
            { open: 815, high: 818, low: 798, close: 804, volume: 11000, annotation: 'Retest Pin' }
          ]
        },
        justificationExercise: {
          question: 'What is the rationale for your decision?',
          rationales: [
            { id: 'r1', text: 'Enter Long: High-volume breakout followed by low-volume retest holding above broken resistance (₹800) with clear invalidation at ₹792.' },
            { id: 'r2', text: 'Enter Short: Price dropped from ₹830 to ₹804, so momentum is downward and it will collapse.' },
            { id: 'r3', text: 'No Trade: Never trade any stock that has moved more than 2% in a week.' }
          ],
          correctRationaleId: 'r1',
          feedbackExplanation: 'Rule compliance: Waiting for the retest allows tight stop-loss definition and aligns entry with institutional accumulation.'
        },
        hiddenFutureExercise: {
          prompt: 'You execute a Buy at ₹805 with stop loss at ₹792 (-₹13) and target at ₹844 (+₹39, 1:3 R:R). Reveal the future candles to evaluate process vs outcome.',
          visibleCandles: [
            { open: 790, high: 802, low: 788, close: 796, volume: 18000 },
            { open: 796, high: 832, low: 795, close: 830, volume: 44000 },
            { open: 830, high: 831, low: 812, close: 815, volume: 15000 },
            { open: 815, high: 818, low: 798, close: 804, volume: 11000, annotation: 'Retest' }
          ],
          futureCandles: [
            { open: 804, high: 820, low: 802, close: 818, volume: 22000 },
            { open: 818, high: 835, low: 816, close: 832, volume: 29000 },
            { open: 832, high: 846, low: 830, close: 845, volume: 38000, annotation: 'Target Hit (+3R)' }
          ],
          idealAction: 'BUY',
          outcomeResult: 'WIN',
          postMortem: 'The ₹800 role reversal level acted as strong institutional support. Buyers defended the level, driving price into target for a +3R gain. Notice how much safer this was than buying at the very peak of the initial breakout at ₹830.',
          overlayLines: [
            { price: 792, label: 'Stop Loss', color: '#f43f5e' },
            { price: 844, label: 'Target (+3R)', color: '#10b981' }
          ]
        },
        remediationConfig: {
          misconceptionExplanation: 'Impulsive traders FOMO-buy the top of the breakout candle and get stopped out when price naturally pulls back to retest the level.',
          simplifiedExample: 'Buying the breakout is like jumping onto a moving train. Waiting for the retest is like boarding when it pauses at the station.',
          actionableCorrection: 'Let breakouts happen. Mark the breakout level and set an alert for the retest.'
        },
        mcqs: [
          {
            id: 'p1-m2-l03-q1',
            question: 'What is the "Principle of Polarity" (Role Reversal) in technical market structure?',
            options: [
              { id: 'A', text: 'Once a resistance zone is broken significantly to the upside, it tends to act as support on future pullbacks' },
              { id: 'B', text: 'Bullish traders become bearish exactly every 30 trading days' },
              { id: 'C', text: 'Volume on green candles must equal volume on red candles' },
              { id: 'D', text: 'Stock prices can only trade at prices ending in 0 or 5' }
            ],
            correctOptionId: 'A',
            explanation: 'When resistance is breached, market psychology shifts: participants who sold regret their sale and look to buy back at breakeven, and sidelined traders step in on pullbacks, transforming the ceiling into a floor.',
            difficulty: 'BEGINNER',
            conceptTested: 'Role Reversal'
          },
          {
            id: 'p1-m2-l03-q2',
            question: 'Why is it more effective to treat support and resistance as "zones" rather than exact single-digit price points?',
            options: [
              { id: 'A', text: 'Institutional orders are distributed across price ranges and volatility wicks frequently probe past exact levels before closing back inside' },
              { id: 'B', text: 'Exchange computers do not have sufficient precision to calculate exact numbers' },
              { id: 'C', text: 'Brokers round all execution prices to the nearest ₹10' },
              { id: 'D', text: 'Single prices are forbidden under trading regulations' }
            ],
            correctOptionId: 'A',
            explanation: 'Large institutional limit orders are placed across bands of prices (liquidity pools), and normal market fluctuation causes wicks to probe slightly past prior highs/lows without invalidating the zone.',
            difficulty: 'BEGINNER',
            conceptTested: 'Support Zones'
          }
        ],
        commonMisconceptions: [
          {
            myth: 'The more times a support level is tested, the stronger it becomes.',
            reality: 'Each test absorbs available limit buy orders. Repeated tests with weakening bounces usually precede a decisive breakdown.',
            whyItMatters: 'Do not buy a support level on its 5th consecutive test without strong rejection confirmation.'
          }
        ],
        masteryEvidence: {
          requiredMcqScorePercent: 100,
          practicalDemonstration: 'Accurately plot support and resistance zones on 5 charts.'
        },
        skillIds: ['support_resistance', 'market_structure'],
        weaknessSignals: ['Exact-Price Rigidity', 'Over-Reliance on Worn Support']
      },
      {
        lessonId: 'p1-m2-l04',
        moduleId: 'p1-m2',
        pillarId: 'pillar-1',
        orderIndex: 4,
        title: 'Trend Health & Exhaustion Signals',
        purpose: 'Spot early structural warnings that an established trend is running out of fuel.',
        objectives: [
          'Recognize momentum divergence between price and candle progression',
          'Identify shallow pullbacks vs deep retracements as trend vitality indicators',
          'Detect climax volume and buying climaxes that precede sharp trend reversals'
        ],
        concepts: ['Trend Exhaustion', 'Buying Climax', 'Momentum Deceleration', 'Distribution'],
        prerequisites: ['p1-m2-l03'],
        difficulty: 'BEGINNER',
        estimatedTimeMinutes: 20,
        sourceInfluence: 'Alexander Elder — Recognizing when the market crowd is exhausted and smart money begins taking profits',
        lessonContent: {
          learningObjective: 'Recognize the transition from strong trend continuation to momentum exhaustion before a breakdown occurs.',
          whyThisMatters: 'Entering an old trend right at its parabolic climax leads to buying the absolute top.',
          simpleExplanation: 'When a runner sprints up a hill, their strides get shorter before they stop and turn around. Similarly, candle ranges and follow-through shrink as trends exhaust.',
          technicalExplanation: 'In a healthy trend, each successive impulse leg covers significant price distance with strong closes. In an exhausting trend, price makes nominal new highs with smaller bodies and deep overlapping pullbacks.',
          visualExampleTitle: 'Healthy Impulse Progression vs Climax Exhaustion',
          visualExampleDescription: 'Wide-range candles with huge volume gap at the top of a 20-day trend often mark an exhaustion gap rather than a fresh breakout.',
          realWorldScenario: {
            headline: 'The Euphoric Climax Top',
            context: 'Tech stock rallies 50% in 3 weeks, gap opens +6% on morning news.',
            decisionPoint: 'Massive retail buying sweeps the open, but the day ends as a massive red shooting star on record volume.',
            takeaway: 'Institutions used the retail liquidity surge to distribute all remaining inventory. Classic buying climax.'
          },
          guidedPracticeInstruction: 'Compare the momentum of the first impulse leg vs the third impulse leg on a trending chart.',
          applicationExercise: 'Tighten trailing stops when two consecutive trend exhaustion signals appear.',
          masteryCheckSummary: 'List three objective signs that a trend is losing momentum.'
        },
        activityType: 'INTERACTIVE_VISUAL',
        chartTrainingConfig: {
          scenarioId: 'sc_trend_exhaustion',
          title: 'Climax Volume & Exhaustion Recognition',
          prompt: 'Assess the massive volume spike and upper rejection at the top of the trend.',
          idealAction: 'WAIT',
          reasoningCriteria: ['Climax volume indicates distribution', 'Do not chase parabolic move']
        },
        identificationExercise: {
          prompt: 'Observe the 5-candle progression at the end of a multi-day rally. Candle 5 opened with an aggressive gap to ₹22,600, traded on 3.5x average volume, but failed to hold and closed with a long upper wick at ₹22,520. Identify the market regime.',
          candles: [
            { open: 22250, high: 22340, low: 22240, close: 22330, volume: 18000, annotation: 'Leg 1 (Healthy)' },
            { open: 22330, high: 22420, low: 22320, close: 22410, volume: 21000 },
            { open: 22410, high: 22490, low: 22390, close: 22470, volume: 19000, annotation: 'Slowing Strides' },
            { open: 22470, high: 22530, low: 22460, close: 22510, volume: 24000 },
            { open: 22510, high: 22620, low: 22505, close: 22520, volume: 68000, annotation: 'Climax Top (3.5x Vol)' }
          ],
          highlightedCandleIndices: [4],
          overlayLines: [
            { price: 22600, label: 'Climax Supply Level', color: '#f43f5e' },
            { price: 22400, label: 'Mean Reversion Target', color: '#38bdf8' }
          ],
          options: [
            { id: 'opt_1', label: 'Buying Climax & Institutional Distribution', sublabel: 'Massive volume into an exhausted upper wick signals smart money liquidating into retail buyers.' },
            { id: 'opt_2', label: 'Fresh High-Conviction Breakout', sublabel: 'Extreme volume means price will immediately double.' },
            { id: 'opt_3', label: 'Healthy Baseline Consolidation', sublabel: 'Normal low-volatility pause with no danger.' },
            { id: 'opt_4', label: 'Exchange Order Router Malfunction', sublabel: 'Volume spikes only occur during software bugs.' }
          ],
          correctOptionId: 'opt_1',
          explanation: 'Alexander Elder defines a buying climax as an explosion of volume after an extended trend where prices fail to make substantial progress. Smart money sells into retail euphoria, exhausting available buying power.'
        },
        decisionScenario: {
          headline: 'Parabolic Climax into Overnight Gap',
          context: 'NIFTY has advanced 800 points over 5 consecutive days without testing its 20 EMA. Today, it gap-opened to ₹22,600, surged to ₹22,620 on record volume, and immediately stalled, leaving a rejection shadow.',
          marketState: 'Parabolic Overextension / Climax Distribution',
          timeframe: '15m',
          keyLevel: 22600,
          invalidationStop: 22630,
          riskRewardRatio: '1:3.0',
          availableActions: ['BUY', 'SELL', 'WAIT', 'NO_TRADE'],
          idealAction: 'WAIT',
          explanation: 'Never enter long at the top of a parabolic climax. Even if the trend continues later, the immediate risk of a severe mean-reversion drop back to the moving average is over 75%.',
          weaknessTrigger: 'CHASING_BREAKOUTS',
          candles: [
            { open: 22400, high: 22480, low: 22390, close: 22470, volume: 18000 },
            { open: 22470, high: 22530, low: 22460, close: 22510, volume: 22000 },
            { open: 22510, high: 22620, low: 22505, close: 22520, volume: 64000, annotation: 'Climax' }
          ]
        },
        justificationExercise: {
          question: 'What is your disciplined process rationale for this decision?',
          rationales: [
            { id: 'r1', text: 'Wait / Avoid Longs: Buying into an overextended climax candle violates risk-to-reward; wait for mean reversion or structural base.' },
            { id: 'r2', text: 'Market Buy: Fear of missing out (FOMO) because it might go to 23,000 without me.' },
            { id: 'r3', text: 'Buy now and double stop loss size so I do not get stopped out.' }
          ],
          correctRationaleId: 'r1',
          feedbackExplanation: 'Capital preservation rule: Waiting for low-risk entry points near structural support or value baselines is how professional longevity is built.'
        },
        hiddenFutureExercise: {
          prompt: 'You resist FOMO and commit to WAIT rather than buying the climax at ₹22,600. Unveil the next 4 bars to inspect the market resolution.',
          visibleCandles: [
            { open: 22400, high: 22480, low: 22390, close: 22470, volume: 18000 },
            { open: 22470, high: 22530, low: 22460, close: 22510, volume: 22000 },
            { open: 22510, high: 22620, low: 22505, close: 22520, volume: 64000, annotation: 'Climax' }
          ],
          futureCandles: [
            { open: 22520, high: 22525, low: 22440, close: 22450, volume: 38000, annotation: 'Rollover' },
            { open: 22450, high: 22460, low: 22370, close: 22380, volume: 32000, annotation: 'Mean Reversion' },
            { open: 22380, high: 22395, low: 22340, close: 22350, volume: 26000, annotation: '20 EMA Test' }
          ],
          idealAction: 'WAIT',
          outcomeResult: 'WIN',
          postMortem: 'Price suffered a sharp -270 point drop back to the 20 EMA at ₹22,350. Traders who chased at ₹22,600 suffered catastrophic losses. Your discipline in waiting preserved 100% of your capital for a high-quality setup at value.',
          overlayLines: [
            { price: 22620, label: 'Climax High', color: '#f43f5e' },
            { price: 22350, label: '20 EMA Value Support', color: '#10b981' }
          ]
        },
        remediationConfig: {
          misconceptionExplanation: 'FOMO creates a false sense of urgency when markets move vertically. The emotional urge to buy is highest when the technical risk is at its absolute peak.',
          simplifiedExample: 'Buying after 5 vertical green candles is like sprinting into a burning building because you saw someone walk out with a dollar.',
          actionableCorrection: 'Measure distance from the 20 EMA. If price is extended > 3 standard deviations from value, DO NOT BUY.'
        },
        mcqs: [
          {
            id: 'p1-m2-l04-q1',
            question: 'What is a "Buying Climax" in the context of an extended bullish uptrend?',
            options: [
              { id: 'A', text: 'A sudden surge in volume and price acceleration after a long advance, followed by price failing to hold higher levels as institutions distribute' },
              { id: 'B', text: 'The moment when all buyers in the world decide to stop trading forever' },
              { id: 'C', text: 'A technical indicator calculation error on moving averages' },
              { id: 'D', text: 'A guaranteed signal that price will double within the next 24 hours' }
            ],
            correctOptionId: 'A',
            explanation: 'A buying climax occurs when late retail traders rush in on fear of missing out (FOMO), creating immense volume that institutional holders use to unload their positions, resulting in a sudden top.',
            difficulty: 'BEGINNER',
            conceptTested: 'Buying Climax'
          },
          {
            id: 'p1-m2-l04-q2',
            question: 'When an uptrend makes a new high by only a few cents after a laborious struggle, followed immediately by deep retracement into the prior range, what does this indicate?',
            options: [
              { id: 'A', text: 'Buyer exhaustion and lack of aggressive follow-through demand at higher prices' },
              { id: 'B', text: 'Accelerating institutional accumulation' },
              { id: 'C', text: 'The beginning of a massive uninterrupted bull market' },
              { id: 'D', text: 'Exchange matching algorithms malfunctioning' }
            ],
            correctOptionId: 'A',
            explanation: 'Nominal new highs with overlapping corrections reveal that buyers are no longer willing to bid aggressively above previous resistance, setting up a potential failure.',
            difficulty: 'BEGINNER',
            conceptTested: 'Momentum Exhaustion'
          }
        ],
        commonMisconceptions: [
          {
            myth: 'High volume on a massive green candle at new all-time highs is always a buy signal.',
            reality: 'After an extended run, giant volume with minimal price progress or long upper wicks indicates heavy institutional distribution.',
            whyItMatters: 'Differentiate between breakout volume at the start of a trend and climax volume at the end.'
          }
        ],
        masteryEvidence: {
          requiredMcqScorePercent: 100,
          practicalDemonstration: 'Identify a buying climax pattern on historical chart replay.'
        },
        skillIds: ['trend_identification', 'market_structure'],
        weaknessSignals: ['FOMO at Tops', 'Ignoring Exhaustion Signals']
      }
    ]
  },
  {
    moduleId: 'p1-m3',
    pillarId: 'pillar-1',
    orderIndex: 3,
    title: 'P1-M3 — Core Indicators I',
    subtitle: 'Moving Averages (EMA 20/50), Volume, VWAP, and RSI Foundations',
    overview: 'Use indicators as objective decision filters and confirming context rather than magical standalone trigger systems.',
    lessonsCount: 4,
    estimatedHours: 2.0,
    lessons: [
      {
        lessonId: 'p1-m3-l01',
        moduleId: 'p1-m3',
        pillarId: 'pillar-1',
        orderIndex: 1,
        title: 'Moving Averages: 20 EMA & 50 EMA as Dynamic Value',
        purpose: 'Use exponential moving averages to quantify trend direction and dynamic value zones.',
        objectives: [
          'Differentiate between Simple Moving Average (SMA) and Exponential Moving Average (EMA)',
          'Identify dynamic support/resistance zones at the 20 EMA in strong trends',
          'Avoid taking trades when price is overextended far away from the 20 EMA'
        ],
        concepts: ['EMA vs SMA', '20 EMA Value Zone', 'Overextension (Rubber Band Effect)', 'Slope as Trend Filter'],
        prerequisites: ['p1-m2-l04'],
        difficulty: 'BEGINNER',
        estimatedTimeMinutes: 25,
        sourceInfluence: 'Alexander Elder — Moving averages as a measure of the average consensus of value over time',
        lessonContent: {
          learningObjective: 'Evaluate whether a market is at fair value (near the 20 EMA) or overextended (far above/below the 20 EMA).',
          whyThisMatters: 'Buying when price is stretched 5% above the 20 EMA exposes you to sharp mean-reverting pullbacks.',
          simpleExplanation: 'A moving average shows the average price paid over the last N periods. The 20 EMA acts like a rubber band: when price stretches too far away, it snaps back.',
          technicalExplanation: 'The Exponential Moving Average weights recent price data more heavily than older data: EMA = (Price × k) + (Previous EMA × (1 - k)). The slope of the 20 EMA defines short-term momentum bias.',
          visualExampleTitle: '20 EMA Pullback Entry vs Overextended Trap',
          visualExampleDescription: 'Price pulls back to test rising 20 EMA, prints bullish rejection hammer, then resumes rally.',
          realWorldScenario: {
            headline: 'The Rubber Band Snapback',
            context: 'Stock rallies 12 candles in a row with zero pauses, standing 8% above the 20 EMA.',
            decisionPoint: 'Trader enters Long at the high.',
            takeaway: 'Price immediately pulls back 4% to tag the 20 EMA, hitting the trader’s stop-loss before continuing upward. Buy pullbacks to value, never overextensions.'
          },
          guidedPracticeInstruction: 'Add the 20 EMA and 50 EMA to your chart. Verify that the 20 EMA is above the 50 EMA in uptrends.',
          applicationExercise: 'Filter trade entries in paper trading to only enter when price is within 1 ATR of the 20 EMA.',
          masteryCheckSummary: 'Explain why the 20 EMA acts as a dynamic value benchmark in trending markets.'
        },
        activityType: 'INTERACTIVE_VISUAL',
        mcqs: [
          {
            id: 'p1-m3-l01-q1',
            question: 'Why does an Exponential Moving Average (EMA) respond to recent price changes faster than a Simple Moving Average (SMA) of the same period?',
            options: [
              { id: 'A', text: 'The EMA applies a mathematically higher weighting multiplier to the most recent price bars' },
              { id: 'B', text: 'The EMA deletes older candles from history completely' },
              { id: 'C', text: 'The EMA uses volume instead of price to plot points' },
              { id: 'D', text: 'The SMA only updates once a week, while the EMA updates continuously' }
            ],
            correctOptionId: 'A',
            explanation: 'The mathematical formula for an EMA gives exponential weight to the latest data points, reducing lag compared to an SMA which weights all historical bars equally.',
            difficulty: 'BEGINNER',
            conceptTested: 'EMA Mathematics'
          },
          {
            id: 'p1-m3-l01-q2',
            question: 'What is the primary risk of entering a long trade when the current price is extended far above a rising 20 EMA?',
            options: [
              { id: 'A', text: 'The market is prone to mean-reversion pullbacks toward the average, resulting in an unfavorable risk-to-reward ratio' },
              { id: 'B', text: 'The exchange will automatically reject any buy order placed above a moving average' },
              { id: 'C', text: 'The moving average will immediately crash to zero' },
              { id: 'D', text: 'Moving averages are illegal to use in trending equities' }
            ],
            correctOptionId: 'A',
            explanation: 'Markets act like rubber bands stretched away from consensus value; buying at extreme distance from the 20 EMA forces your stop-loss to be excessively wide or risks an immediate pullback.',
            difficulty: 'BEGINNER',
            conceptTested: 'Mean Reversion Risk'
          }
        ],
        commonMisconceptions: [
          {
            myth: 'A moving average crossover (like 20 EMA crossing 50 EMA) is an instant buy or sell signal.',
            reality: 'Crossovers lag significantly and produce continuous whip-saws in sideways ranging markets. Use moving averages as trend filters, not standalone mechanical triggers.',
            whyItMatters: 'Avoid mechanical crossover systems in low-volatility ranges.'
          }
        ],
        masteryEvidence: {
          requiredMcqScorePercent: 100,
          practicalDemonstration: 'Identify value pullback zones at the 20 EMA across 5 historical charts.'
        },
        skillIds: ['indicator_interpretation', 'trend_identification'],
        weaknessSignals: ['Chasing Extended Prices', 'Mechanical Crossover Trading']
      },
      {
        lessonId: 'p1-m3-l02',
        moduleId: 'p1-m3',
        pillarId: 'pillar-1',
        orderIndex: 2,
        title: 'Volume & Institutional Footprint Confirmation',
        purpose: 'Use volume to distinguish between institutional commitment and retail participation.',
        objectives: [
          'Interpret volume as the fuel of price movements',
          'Identify genuine breakouts confirmed by volume exceeding 1.5x average',
          'Detect low-volume pullbacks that confirm healthy trend digestion'
        ],
        concepts: ['Volume Confirmation', 'Relative Volume (RVOL)', 'Volume Dry-Up', 'Institutional Footprint'],
        prerequisites: ['p1-m3-l01'],
        difficulty: 'BEGINNER',
        estimatedTimeMinutes: 20,
        sourceInfluence: 'Alexander Elder — Volume reflects the degree of emotional and financial commitment of market participants',
        lessonContent: {
          learningObjective: 'Validate whether price movements are supported by institutional volume.',
          whyThisMatters: 'A breakout on low volume is the classic retail trap engineered to trigger false breakouts.',
          simpleExplanation: 'Price shows what happened; volume shows how much effort was spent. High volume on a breakout proves big money is backing the move.',
          technicalExplanation: 'Relative Volume (RVOL) compares current bar volume to the historical average for that specific time of day. High RVOL (>2.0) on a resistance break confirms institutional participation.',
          visualExampleTitle: 'High-Volume Breakout vs Low-Volume Fakeout',
          visualExampleDescription: 'Breakout candle displays 2.5x 20-period volume average, proving institutional accumulation.',
          realWorldScenario: {
            headline: 'The Low-Volume Midday Breakout',
            context: 'At 12:30 PM (lunch lull), stock breaks above morning high on 30% of average volume.',
            decisionPoint: 'Trader buys the breakout immediately.',
            takeaway: 'Lack of institutional backing allows light selling to immediately collapse price back into the range. False breakout.'
          },
          guidedPracticeInstruction: 'Compare the volume on impulse legs versus pullback legs on the practice chart.',
          applicationExercise: 'Reject any breakout trade where volume does not exceed the 20-period moving average of volume.',
          masteryCheckSummary: 'Explain why volume should expand on breakouts and contract on pullbacks.'
        },
        activityType: 'INTERACTIVE_VISUAL',
        mcqs: [
          {
            id: 'p1-m3-l02-q1',
            question: 'During a healthy uptrend, what volume behavior is typically observed during corrective pullbacks?',
            options: [
              { id: 'A', text: 'Volume contracts and dries up, indicating a lack of aggressive institutional selling pressure' },
              { id: 'B', text: 'Volume explodes to historic record highs on every red candle' },
              { id: 'C', text: 'Volume goes to exactly zero for the entire trading session' },
              { id: 'D', text: 'Volume behavior has zero relationship to trend health' }
            ],
            correctOptionId: 'A',
            explanation: 'Healthy pullbacks represent temporary profit-taking rather than aggressive dumping; contracting volume proves institutions are holding their core positions rather than distributing.',
            difficulty: 'BEGINNER',
            conceptTested: 'Volume Contraction on Pullback'
          },
          {
            id: 'p1-m3-l02-q2',
            question: 'What is the primary danger of buying a stock that breaks above a major resistance level on below-average volume?',
            options: [
              { id: 'A', text: 'The breakout lacks institutional sponsorship and is highly susceptible to failing as a false breakout (bull trap)' },
              { id: 'B', text: 'The stock will be immediately split 10-for-1 by the exchange' },
              { id: 'C', text: 'Low-volume breakouts are automatically cancelled by SEBI regulations' },
              { id: 'D', text: 'Low volume guarantees the stock will rally 50% without pausing' }
            ],
            correctOptionId: 'A',
            explanation: 'True institutional order flow generates noticeable volume expansion; low volume indicates retail speculation or lack of sellers rather than real buying commitment.',
            difficulty: 'BEGINNER',
            conceptTested: 'Low-Volume Breakout Danger'
          }
        ],
        commonMisconceptions: [
          {
            myth: 'Price movement is all that matters; volume is an unnecessary indicator.',
            reality: 'Price without volume is an incomplete signal. Volume provides the conviction and fuel measurement behind price changes.',
            whyItMatters: 'Ignoring volume leaves traders vulnerable to low-liquidity manipulation.'
          }
        ],
        masteryEvidence: {
          requiredMcqScorePercent: 100,
          practicalDemonstration: 'Identify 3 valid high-volume breakouts and 3 low-volume false breakouts.'
        },
        skillIds: ['indicator_interpretation', 'breakout_identification'],
        weaknessSignals: ['Volume Ignorance', 'Buying Low-Volume Breakouts']
      },
      {
        lessonId: 'p1-m3-l03',
        moduleId: 'p1-m3',
        pillarId: 'pillar-1',
        orderIndex: 3,
        title: 'VWAP (Volume-Weighted Average Price): The Institutional Benchmark',
        purpose: 'Use VWAP to align with institutional execution algorithms and avoid buying above average daily consensus.',
        objectives: [
          'Understand how institutional algorithms execute orders benchmarked against VWAP',
          'Use VWAP as an intraday trend filter (above VWAP = bullish bias; below VWAP = bearish bias)',
          'Identify intraday mean-reversion bounces when price retests VWAP from above'
        ],
        concepts: ['VWAP Calculation', 'Institutional Algorithm Benchmark', 'Intraday Bias Filter', 'VWAP Retest'],
        prerequisites: ['p1-m3-l02'],
        difficulty: 'BEGINNER',
        estimatedTimeMinutes: 25,
        sourceInfluence: 'Alexander Elder — The true benchmark price paid by institutional market participants throughout the trading day',
        lessonContent: {
          learningObjective: 'Use VWAP as your intraday anchor to assess whether you are buying at a premium or discount.',
          whyThisMatters: 'Mutual funds and pension desks are evaluated by whether they buy below VWAP. Taking intraday longs when price is below VWAP puts you in opposition to institutional algorithmic flow.',
          simpleExplanation: 'VWAP is the average price of every share traded today, weighted by how much volume was transacted at each price. It resets every morning.',
          technicalExplanation: 'VWAP = Sum(Typical Price × Volume) / Sum(Volume). Unlike moving averages, VWAP resets at market open and cannot be distorted by low-volume extreme wicks.',
          visualExampleTitle: 'Intraday VWAP Defense',
          visualExampleDescription: 'Price opens, rallies, pulls back to test the VWAP line at ₹2,510, holds, and prints a bullish reversal bar.',
          realWorldScenario: {
            headline: 'Fighting the Institutional Benchmark',
            context: 'Intraday trader buys a stock at 1:00 PM while price has traded under VWAP all day.',
            decisionPoint: 'Trader expects an afternoon rally.',
            takeaway: 'Institutions looking to sell throughout the day unload inventory whenever price touches VWAP from below. Stock gets rejected immediately.'
          },
          guidedPracticeInstruction: 'Add VWAP to your 5m intraday chart. Observe price reactions when it touches the line.',
          applicationExercise: 'Implement a rule: No intraday long entries if price is trading below daily VWAP.',
          masteryCheckSummary: 'Explain why mutual fund execution desks use VWAP as their performance metric.'
        },
        activityType: 'INTERACTIVE_VISUAL',
        mcqs: [
          {
            id: 'p1-m3-l03-q1',
            question: 'Why do institutional execution algorithms frequently buy when price pulls back to the VWAP line during an intraday uptrend?',
            options: [
              { id: 'A', text: 'Institutional execution performance is judged against VWAP; buying at or below VWAP satisfies their mandate to achieve superior execution prices' },
              { id: 'B', text: 'The exchange halts all selling whenever price touches VWAP' },
              { id: 'C', text: 'VWAP is calculated by the central government and guarantees profits' },
              { id: 'D', text: 'Institutions are required by law to close all positions at VWAP' }
            ],
            correctOptionId: 'A',
            explanation: 'Traders at large asset management firms are measured against VWAP. If they buy below or at VWAP, their execution is rated positive, making VWAP a natural zone of institutional bid replenishment.',
            difficulty: 'BEGINNER',
            conceptTested: 'VWAP Institutional Role'
          },
          {
            id: 'p1-m3-l03-q2',
            question: 'Unlike a 20 EMA, how does the intraday VWAP handle the start of a new trading session?',
            options: [
              { id: 'A', text: 'VWAP resets completely at the start of each new trading day to calculate volume and price exclusively for that session' },
              { id: 'B', text: 'VWAP carries over data from the past 200 calendar days uninterrupted' },
              { id: 'C', text: 'VWAP only updates on the final Friday of each month' },
              { id: 'D', text: 'VWAP remains fixed at the opening tick for the entire day' }
            ],
            correctOptionId: 'A',
            explanation: 'Standard intraday VWAP resets every morning at market open (9:15 AM IST for NSE), aggregating only the volume and price transacted during the current session.',
            difficulty: 'BEGINNER',
            conceptTested: 'VWAP Reset Mechanics'
          }
        ],
        commonMisconceptions: [
          {
            myth: 'VWAP can be used on daily and weekly swing charts the exact same way as on a 5m chart.',
            reality: 'Standard VWAP is an intraday indicator that resets daily. For swing trading, anchored VWAPs from major swing lows or events must be used.',
            whyItMatters: 'Applying standard intraday VWAP to multi-day swing holding periods produces irrelevant lines.'
          }
        ],
        masteryEvidence: {
          requiredMcqScorePercent: 100,
          practicalDemonstration: 'Demonstrate intraday trend alignment using VWAP on 3 trading days.'
        },
        skillIds: ['indicator_interpretation', 'entry_selection'],
        weaknessSignals: ['Trading Against VWAP', 'Ignoring Institutional Benchmarks']
      },
      {
        lessonId: 'p1-m3-l04',
        moduleId: 'p1-m3',
        pillarId: 'pillar-1',
        orderIndex: 4,
        title: 'RSI Foundations: Momentum & Relative Strength',
        purpose: 'Use the Relative Strength Index (RSI) to measure velocity and spot exhaustion rather than treating 70/30 as simple buy/sell triggers.',
        objectives: [
          'Understand how the RSI formula calculates internal strength over 14 periods',
          'Explain why RSI can remain above 70 for weeks in powerful bull runs',
          'Identify momentum divergence (price makes higher high, RSI makes lower high)'
        ],
        concepts: ['RSI Formula', 'Bullish Range (40-80)', 'Bearish Range (20-60)', 'Momentum Divergence'],
        prerequisites: ['p1-m3-l01'],
        difficulty: 'BEGINNER',
        estimatedTimeMinutes: 25,
        sourceInfluence: 'Alexander Elder — Oscillators as tools to measure market speed and detect underlying divergence',
        lessonContent: {
          learningObjective: 'Use RSI to identify momentum divergence at key support and resistance zones.',
          whyThisMatters: 'Selling short simply because RSI reaches 70 in a strong uptrend is a guaranteed way to blow up accounts.',
          simpleExplanation: 'RSI measures the speed of price movement on a scale of 0 to 100. In strong trends, RSI lives in the upper range (40 to 80); in downtrends, it lives in the lower range (20 to 60).',
          technicalExplanation: 'RSI = 100 - [100 / (1 + RS)], where RS = Average Gain / Average Loss over 14 periods. A bearish divergence occurs when price prints a higher high but RSI prints a lower high, signaling that buying velocity is slowing.',
          visualExampleTitle: 'Classic Bearish RSI Divergence at Resistance',
          visualExampleDescription: 'Price High 1 (₹500, RSI 74) -> Price High 2 (₹515, RSI 63). Momentum deceleration confirms exhaustion.',
          realWorldScenario: {
            headline: 'The "Overbought" Short Trap',
            context: 'Stock breaks out of a 6-month base. Day 2 of breakout pushes RSI to 72.',
            decisionPoint: 'Trader shorts stock because "RSI > 70 is overbought".',
            takeaway: 'Stock rallies another 35% with RSI staying between 70 and 85. In strong trends, overbought means strong momentum, not an instant sell.'
          },
          guidedPracticeInstruction: 'Inspect the RSI indicator during a trending market and identify its support floor (typically 40).',
          applicationExercise: 'Locate a valid RSI divergence on Chart Training and formulate a confirmed reversal entry.',
          masteryCheckSummary: 'Explain why RSI 70 is not an automatic short signal in trending markets.'
        },
        activityType: 'INTERACTIVE_VISUAL',
        mcqs: [
          {
            id: 'p1-m3-l04-q1',
            question: 'In a powerful, institutional bull market, how does the RSI indicator typically behave?',
            options: [
              { id: 'A', text: 'It oscillates in a bullish regime (mostly between 40 and 80), frequently reaching 70+ without signaling a major reversal' },
              { id: 'B', text: 'It stays strictly pinned below 20 at all times' },
              { id: 'C', text: 'It fluctuates randomly between 0 and 10 on every candle' },
              { id: 'D', text: 'It turns completely off during market rallies' }
            ],
            correctOptionId: 'A',
            explanation: 'Andrew Cardwell’s RSI range rules show that in strong uptrends, RSI shifts into a 40–80 regime; readings above 70 reflect strong upward momentum rather than an immediate shorting opportunity.',
            difficulty: 'BEGINNER',
            conceptTested: 'RSI Regime Behavior'
          },
          {
            id: 'p1-m3-l04-q2',
            question: 'What constitutes a valid Bearish Momentum Divergence on the RSI indicator?',
            options: [
              { id: 'A', text: 'Price prints a Higher High (HH) at a resistance zone, but the RSI prints a Lower High (LH)' },
              { id: 'B', text: 'Both price and RSI make simultaneous new highs on record volume' },
              { id: 'C', text: 'Price drops 5% while RSI stays completely horizontal' },
              { id: 'D', text: 'RSI crosses above 50 during market open' }
            ],
            correctOptionId: 'A',
            explanation: 'When price makes a new price peak but the oscillator fails to exceed its prior peak, it reveals that the underlying rate of price change is weakening, warning of an impending pullback.',
            difficulty: 'BEGINNER',
            conceptTested: 'Bearish Divergence'
          }
        ],
        commonMisconceptions: [
          {
            myth: 'Always buy when RSI drops below 30 and sell when RSI rises above 70.',
            reality: 'In a persistent bear market, RSI can stay below 30 for weeks while price drops another 50%. Blindly buying RSI 30 leads to severe losses.',
            whyItMatters: 'RSI must always be combined with market structure and price action confirmation.'
          }
        ],
        masteryEvidence: {
          requiredMcqScorePercent: 100,
          practicalDemonstration: 'Identify 2 valid divergences on historical charts and verify subsequent price action.'
        },
        skillIds: ['indicator_interpretation', 'trend_identification'],
        weaknessSignals: ['Shorting Strong Momentum', 'Blind Overbought/Oversold Trading']
      }
    ]
  },
  {
    moduleId: 'p1-m4',
    pillarId: 'pillar-1',
    orderIndex: 4,
    title: 'P1-M4 — Trading Psychology I',
    subtitle: 'Scenario-Based Cognitive Biases & The 0–4 Process Reasoning Rubric',
    overview: 'Identify destructive emotional impulses, eliminate FOMO and revenge trading, and develop structured scenario reasoning calibrated by the 0–4 decision quality rubric.',
    lessonsCount: 4,
    estimatedHours: 2.0,
    lessons: [
      {
        lessonId: 'p1-m4-l01',
        moduleId: 'p1-m4',
        pillarId: 'pillar-1',
        orderIndex: 1,
        title: 'FOMO & Chasing: Recognizing the Emotional Impulse',
        purpose: 'Recognize the biochemical impulse to chase moving prices and substitute structured rule-based waiting.',
        objectives: [
          'Identify physiological and psychological triggers of Fear Of Missing Out (FOMO)',
          'Evaluate the negative mathematical expectancy of chasing extended breakouts',
          'Apply the 0–4 reasoning rubric to assess decision quality'
        ],
        concepts: ['FOMO Mechanics', 'Biochemical Adrenaline Surge', 'Chasing Expectancy', '0-4 Rubric'],
        prerequisites: ['p1-m3-l04'],
        difficulty: 'BEGINNER',
        estimatedTimeMinutes: 25,
        sourceInfluence: 'Alexander Elder — Individual psychology, emotional trading, and crowd behavior',
        lessonContent: {
          learningObjective: 'Master impulse recognition and replace compulsive chasing with disciplined pullback criteria.',
          whyThisMatters: 'Chasing an extended candle satisfies an emotional craving to be part of the action, but guarantees an unfavorable risk-to-reward ratio.',
          simpleExplanation: 'When you see a stock rocket upward, your brain releases adrenaline and screams "Buy before you miss out!" Professional traders do the opposite: they wait for the crowd to exhaust themselves.',
          technicalExplanation: 'Entering after 3 consecutive expansion bars far from structural support forces the stop-loss to be placed far below current price, resulting in a risk-reward ratio often worse than 1:0.5.',
          visualExampleTitle: 'The FOMO Entry Cycle',
          visualExampleDescription: 'Hesitation at base -> Surge -> Parabolic spike -> Retail FOMO Buy at peak -> Immediate institutional profit taking.',
          realWorldScenario: {
            headline: 'The Morning Gapper Frenzy',
            context: 'A stock gaps up 8% on news and sprints another 4% in the first 3 minutes.',
            decisionPoint: 'Trader clicks "Market Buy" with zero defined stop-loss or planned risk.',
            takeaway: 'Price peaks 10 seconds after fill, reversing into an intraday consolidation that stops the trader out. Recognize the impulse before clicking.'
          },
          guidedPracticeInstruction: 'Evaluate a trading scenario using the approved 0–4 rubric: from impulse to rule-based alternative.',
          applicationExercise: 'Log any impulse urge in the Trader Journal and measure whether you maintained discipline.',
          masteryCheckSummary: 'Demonstrate application of the 0–4 rubric to a real-market scenario.'
        },
        activityType: 'SCENARIO_DECISION',
        mcqs: [
          {
            id: 'p1-m4-l01-q1',
            question: 'Under the LPU TradeLearn 0–4 Decision Quality Rubric, which response earns a full score of 4 regarding a missed breakout trade?',
            options: [
              { id: 'A', text: 'Identifies the FOMO impulse, calculates that chasing creates an invalid 1:0.6 R:R, and defines an explicit rule-based retest entry with pre-calculated position size' },
              { id: 'B', text: 'Immediately buys with double size because the stock is moving fast' },
              { id: 'C', text: 'Identifies that the stock is moving up but has no opinion on risk' },
              { id: 'D', text: 'Shuts down the computer and never trades again' }
            ],
            correctOptionId: 'A',
            explanation: 'Score 4 requires identifying the impulse, understanding the adverse mathematical consequence, formulating a rule-based alternative, and executing process-quality reasoning.',
            difficulty: 'BEGINNER',
            conceptTested: '0-4 Decision Rubric'
          },
          {
            id: 'p1-m4-l01-q2',
            question: 'What is the primary psychological driver behind "FOMO" (Fear Of Missing Out) when viewing a rapidly rising stock chart?',
            options: [
              { id: 'A', text: 'A cognitive bias combining social comparison, loss aversion (fear of missing future gain), and an impulsive desire to relieve emotional tension by acting' },
              { id: 'B', text: 'An objective mathematical calculation that probability is 100%' },
              { id: 'C', text: 'A SEBI regulatory mandate to participate in liquid stocks' },
              { id: 'D', text: 'A technical indicator calculation error on moving averages' }
            ],
            correctOptionId: 'A',
            explanation: 'FOMO is rooted in the cognitive pain of watching others profit while you sit on the sidelines, prompting traders to abandon trading plans to relieve internal emotional tension.',
            difficulty: 'BEGINNER',
            conceptTested: 'FOMO Psychology'
          }
        ],
        commonMisconceptions: [
          {
            myth: 'Great traders never feel the urge to chase or experience FOMO.',
            reality: 'Every trader experiences emotional impulses; elite traders have developed the self-awareness and rules to acknowledge the urge without acting on it.',
            whyItMatters: 'Discipline is not the absence of emotion, but adherence to rules in the presence of emotion.'
          }
        ],
        masteryEvidence: {
          requiredMcqScorePercent: 100,
          practicalDemonstration: 'Score 4/4 on 2 scenario-based psychological reasoning evaluations.'
        },
        skillIds: ['execution_discipline', 'risk_management'],
        weaknessSignals: ['FOMO Chasing', 'Emotional Entries']
      },
      {
        lessonId: 'p1-m4-l02',
        moduleId: 'p1-m4',
        pillarId: 'pillar-1',
        orderIndex: 2,
        title: 'Revenge Trading & Tilt Management',
        purpose: 'Halt the destructive escalation of position size and impulsive trading following consecutive losses.',
        objectives: [
          'Recognize "tilt" and emotional retaliation against the market',
          'Implement daily loss ceiling circuit-breakers (e.g., stop trading after 3 consecutive losses)',
          'Separate outcome variance from decision quality'
        ],
        concepts: ['Tilt Recognition', 'Circuit Breakers', 'Revenge Trading Dynamics', 'Loss Ceiling'],
        prerequisites: ['p1-m4-l01'],
        difficulty: 'BEGINNER',
        estimatedTimeMinutes: 20,
        sourceInfluence: 'Alexander Elder — Dealing with losing streaks, avoiding catastrophic self-sabotage, and setting strict loss limits',
        lessonContent: {
          learningObjective: 'Establish personal circuit-breakers to completely eliminate revenge trading.',
          whyThisMatters: 'Over 80% of catastrophic trading account blowouts happen not on normal trading days, but during 2-hour revenge trading spirals.',
          simpleExplanation: 'When you lose money, your pride feels attacked. Trying to make it back immediately by doubling your size is like betting all your money on red after losing on black.',
          technicalExplanation: 'Revenge trading triggers cognitive impairment: amygdala hijack overrides the prefrontal cortex, leading traders to increase position size, eliminate stop-losses, and overtrade.',
          visualExampleTitle: 'The Revenge Spiral vs The Circuit Breaker',
          visualExampleDescription: 'Loss 1 (₹1,000) -> Anger -> Double size -> Loss 2 (₹2,000) -> Tilt -> Loss 3 (₹8,000). Total: -11% in 45 minutes.',
          realWorldScenario: {
            headline: 'The Post-Loss Escalation Spiral',
            context: 'Trader gets stopped out on a clean setup for a planned ₹1,000 loss.',
            decisionPoint: 'Furious at the market, trader re-enters with 3x quantity on an unconfirmed setup.',
            takeaway: 'The unconfirmed trade loses ₹3,000. Total loss is 4x the original plan. Enforce a mandatory 15-minute screen walk-away after any loss.'
          },
          guidedPracticeInstruction: 'Set up an automated or written daily loss ceiling in your trading plan.',
          applicationExercise: 'Examine past trade history in your journal to identify if multiple rapid losses clustered together.',
          masteryCheckSummary: 'Formulate an explicit rule that shuts down trading for the day when triggered.'
        },
        activityType: 'SCENARIO_DECISION',
        mcqs: [
          {
            id: 'p1-m4-l02-q1',
            question: 'What is the most effective operational mechanism to protect capital against an emotional revenge trading spiral?',
            options: [
              { id: 'A', text: 'An explicit daily loss ceiling rule (e.g. 2% max account loss or 3 consecutive losses) that mandates shutting down trading terminals for the day' },
              { id: 'B', text: 'Doubling position size on the next trade to quickly recover the deficit' },
              { id: 'C', text: 'Switching to 1-minute charts to find faster trade setups' },
              { id: 'D', text: 'Borrowing additional leverage from brokers to increase firepower' }
            ],
            correctOptionId: 'A',
            explanation: 'When emotional tilt begins, self-control is compromised. Having a strict, pre-committed daily loss limit removes decision-making from the emotional state and preserves capital for another day.',
            difficulty: 'BEGINNER',
            conceptTested: 'Circuit Breaker Rules'
          },
          {
            id: 'p1-m4-l02-q2',
            question: 'Why is experiencing a string of 3 or 4 consecutive losses completely normal even in an exceptionally profitable trading system?',
            options: [
              { id: 'A', text: 'In any probabilistic system with a 50%–60% win rate, random distribution produces streaks of losses over any 100-trade sample' },
              { id: 'B', text: 'The exchange algorithm deliberately targets traders who win two days in a row' },
              { id: 'C', text: 'Consecutive losses prove the strategy has permanently stopped working' },
              { id: 'D', text: 'Profitable systems never experience more than one single loss' }
            ],
            correctOptionId: 'A',
            explanation: 'Even a 60% win rate system has a >95% probability of experiencing 4 consecutive losses during a 100-trade sequence due to basic statistical distribution.',
            difficulty: 'BEGINNER',
            conceptTested: 'Probabilistic Distribution'
          }
        ],
        commonMisconceptions: [
          {
            myth: 'If I just trade one more time, I can get back to breakeven before market close.',
            reality: 'Trading to get back to breakeven is motivated by ego, not edge. It almost always results in larger losses.',
            whyItMatters: 'Accepting a loss for the day is a hallmark of professional risk management.'
          }
        ],
        masteryEvidence: {
          requiredMcqScorePercent: 100,
          practicalDemonstration: 'Define an explicit circuit-breaker rule and demonstrate adherence in paper trading.'
        },
        skillIds: ['execution_discipline', 'risk_management'],
        weaknessSignals: ['Revenge Trading', 'Loss Escalation']
      },
      {
        lessonId: 'p1-m4-l03',
        moduleId: 'p1-m4',
        pillarId: 'pillar-1',
        orderIndex: 3,
        title: 'Moving Stops & The Pain of Invalidation',
        purpose: 'Eliminate the fatal error of moving stop-loss orders away from incoming market prices.',
        objectives: [
          'Understand the psychology of loss aversion and why traders move stops to avoid realizing a loss',
          'Calculate the catastrophic mathematical impact of "widening" a stop-loss during a trade',
          'Commit to the inviolable rule: Stops may only be trailed in the direction of the trade, NEVER widened'
        ],
        concepts: ['Loss Aversion', 'Stop Widening Hazard', 'Invalidation Acceptance', 'Trailing Stop Discipline'],
        prerequisites: ['p1-m4-l02'],
        difficulty: 'BEGINNER',
        estimatedTimeMinutes: 20,
        sourceInfluence: 'Alexander Elder — Discipline in cutting losses short and letting winners run',
        lessonContent: {
          learningObjective: 'Ingrain the rule that a stop-loss represents objective structural invalidation and must never be widened.',
          whyThisMatters: 'Widening a stop transforms a controlled 1% risk trade into an uncontrolled 10% account catastrophe.',
          simpleExplanation: 'When you place a stop-loss, you decided with a clear mind where your idea was proven wrong. Moving it when price gets close is like ignoring a fire alarm because you don’t want to leave the building.',
          technicalExplanation: 'Loss aversion (Kahneman & Tversky) causes the pain of a loss to feel twice as intense as the pleasure of an equal gain. Traders widen stops in a desperate gamble that price will turn around, destroying expectancy.',
          visualExampleTitle: 'The Widened Stop Catastrophe',
          visualExampleDescription: 'Initial Stop at ₹980 (Risk ₹1,000) -> Moved to ₹960 (Risk ₹3,000) -> Moved to ₹920 (Risk ₹7,000). Total ruin.',
          realWorldScenario: {
            headline: 'The "Just Give It Room" Trap',
            context: 'Trader buys stock at ₹500 with planned stop at ₹490 (₹1,000 risk).',
            decisionPoint: 'As price hits ₹491, trader cancels stop and replaces it with a stop at ₹475.',
            takeaway: 'Stock plummets to ₹460 on heavy volume. Trader loses ₹4,000 instead of ₹1,000. Never move a stop to avoid taking a loss.'
          },
          guidedPracticeInstruction: 'Evaluate a scenario where price approaches your stop. Practice the mental ritual of accepting invalidation.',
          applicationExercise: 'Verify in Paper Trading that every position has an active stop that is never moved backward.',
          masteryCheckSummary: 'Articulate why widening a stop destroys long-term trading survival.'
        },
        activityType: 'SCENARIO_DECISION',
        mcqs: [
          {
            id: 'p1-m4-l03-q1',
            question: 'Under what circumstances is a trader permitted to move their existing stop-loss order to increase the distance from current market price?',
            options: [
              { id: 'A', text: 'Never — moving a stop backward increases risk beyond the planned threshold and destroys system expectancy' },
              { id: 'B', text: 'Whenever they feel strongly that the stock will bounce back' },
              { id: 'C', text: 'Whenever their friends on social media recommend holding the stock' },
              { id: 'D', text: 'Only during earnings announcements' }
            ],
            correctOptionId: 'A',
            explanation: 'The initial stop-loss defines the price where the hypothesis is invalidated. Moving it backward increases risk beyond pre-calculated boundaries and is the single most common cause of catastrophic losses.',
            difficulty: 'BEGINNER',
            conceptTested: 'Stop Discipline Rule'
          },
          {
            id: 'p1-m4-l03-q2',
            question: 'What psychological phenomenon explains why traders often freeze and move their stop-loss away when price approaches it?',
            options: [
              { id: 'A', text: 'Loss aversion — the cognitive pain of realizing a guaranteed loss causes irrational risk-seeking behavior' },
              { id: 'B', text: 'Overconfidence in the broker’s clearing speed' },
              { id: 'C', text: 'A mathematical proof that stops are unnecessary' },
              { id: 'D', text: 'Regulatory compliance with SEBI portfolio limits' }
            ],
            correctOptionId: 'A',
            explanation: 'Loss aversion causes humans to gamble on larger potential losses rather than accept a small, certain loss. In trading, this instinct is lethal.',
            difficulty: 'BEGINNER',
            conceptTested: 'Loss Aversion'
          }
        ],
        commonMisconceptions: [
          {
            myth: 'Giving a trade "breathing room" by lowering your stop is a sign of patience.',
            reality: 'Breathing room must be calculated BEFORE entering the trade. Widening a stop after entry is emotional denial.',
            whyItMatters: 'Position size must be small enough that the initial stop needs no modification.'
          }
        ],
        masteryEvidence: {
          requiredMcqScorePercent: 100,
          practicalDemonstration: 'Demonstrate zero instances of stop-widening across 20 consecutive paper trades.'
        },
        skillIds: ['stop_placement', 'execution_discipline'],
        weaknessSignals: ['Moving Stops', 'Loss Aversion']
      },
      {
        lessonId: 'p1-m4-l04',
        moduleId: 'p1-m4',
        pillarId: 'pillar-1',
        orderIndex: 4,
        title: 'Outcome Bias vs Process Quality',
        purpose: 'Separate the outcome of an individual trade from whether the trade was well-executed.',
        objectives: [
          'Differentiate between a "Good Trade" (rules followed) and a "Winning Trade" (made money)',
          'Identify "Bad Wins" (breaking rules, taking excessive risk, but getting lucky)',
          'Commit to judging trading performance strictly by process adherence rather than short-term P&L'
        ],
        concepts: ['Outcome Bias', 'Good Trade vs Winning Trade', 'The Bad Win Hazard', 'Process Scoring'],
        prerequisites: ['p1-m4-l03'],
        difficulty: 'BEGINNER',
        estimatedTimeMinutes: 20,
        sourceInfluence: 'Alexander Elder — Measuring success by adherence to trading rules rather than the outcome of any single bet',
        lessonContent: {
          learningObjective: 'Judge your trading success by process quality and execution adherence rather than individual trade P&L.',
          whyThisMatters: 'A trader who breaks rules and gets lucky develops bad habits that lead to total ruin on trade #10.',
          simpleExplanation: 'If you run a red light and don’t get hit by a truck, was it a good decision? No, it was a terrible decision with a lucky outcome. Running red lights repeatedly guarantees a crash.',
          technicalExplanation: 'Outcome bias is the tendency to judge a decision based on its eventual outcome rather than the quality of the decision at the time it was made. In probabilistic environments, bad decisions can win and good decisions can lose.',
          visualExampleTitle: 'The 2x2 Trade Matrix: Process vs Outcome',
          visualExampleDescription: 'Good Process + Win = Deserved Win | Good Process + Loss = Normal Cost of Business | Bad Process + Win = Dangerous Habit | Bad Process + Loss = Deserved Punishment.',
          realWorldScenario: {
            headline: 'The Catastrophic "Bad Win"',
            context: 'Trader risks 30% of account on an unconfirmed tip and doubles their money.',
            decisionPoint: 'Trader feels like a genius and repeats the exact same gamble on the next trade.',
            takeaway: 'The second trade wipes out 60% of their total capital. The "win" reinforced fatal behavior.'
          },
          guidedPracticeInstruction: 'Review your last 3 trades and score each based purely on process adherence, ignoring P&L.',
          applicationExercise: 'Log every trade in your Trade Journal with a mandatory Process Adherence Score (1–5).',
          masteryCheckSummary: 'Explain why a losing trade where rules were followed is considered a "Good Trade".'
        },
        activityType: 'SCENARIO_DECISION',
        mcqs: [
          {
            id: 'p1-m4-l04-q1',
            question: 'Why is a "Bad Win" (a trade where the trader violated all risk rules but made money by luck) considered more dangerous to a beginner than a small, disciplined loss?',
            options: [
              { id: 'A', text: 'It reinforces destructive, high-risk habits through dopamine, encouraging the trader to repeat the fatal behavior until total ruin occurs' },
              { id: 'B', text: 'The broker will confiscate the profits under exchange auditing rules' },
              { id: 'C', text: 'A bad win increases exchange transaction taxes by 500%' },
              { id: 'D', text: 'Bad wins are automatically converted into short positions' }
            ],
            correctOptionId: 'A',
            explanation: 'Winning while breaking rules teaches the brain that risk management is unnecessary. When that reckless behavior is repeated in an adverse market, it leads to rapid account liquidation.',
            difficulty: 'BEGINNER',
            conceptTested: 'The Danger of Bad Wins'
          },
          {
            id: 'p1-m4-l04-q2',
            question: 'If a trader executes a trade strictly according to their written rules, risks exactly 1%, and gets stopped out for a loss, how should this trade be evaluated?',
            options: [
              { id: 'A', text: 'As a high-quality "Good Trade" representing the normal, expected probabilistic cost of operating a trading business' },
              { id: 'B', text: 'As an absolute failure proving the trader has zero trading skill' },
              { id: 'C', text: 'As proof that technical analysis does not work' },
              { id: 'D', text: 'As an emergency requiring changing the entire trading plan immediately' }
            ],
            correctOptionId: 'A',
            explanation: 'In trading, losses are simply the cost of doing business. If the plan was executed flawlessly, the trade is a success in terms of process quality regardless of whether that specific coin flip was a loss.',
            difficulty: 'BEGINNER',
            conceptTested: 'Process Quality Over P&L'
          }
        ],
        commonMisconceptions: [
          {
            myth: 'If a trade makes money, it was automatically a good trade.',
            reality: 'A winning trade with oversized risk, no stop-loss, and emotional chasing is a terrible trade that will eventually destroy the account.',
            whyItMatters: 'Evaluate process, not P&L.'
          }
        ],
        masteryEvidence: {
          requiredMcqScorePercent: 100,
          practicalDemonstration: 'Complete 5 post-trade reviews scoring process quality independently of outcome.'
        },
        skillIds: ['strategy_adherence', 'trade_review'],
        weaknessSignals: ['Outcome Bias', 'Celebrating Bad Wins']
      }
    ]
  },
  {
    moduleId: 'p1-m5',
    pillarId: 'pillar-1',
    orderIndex: 5,
    title: 'P1-M5 — Building a Trading Plan',
    subtitle: 'Checklists, Pre-Market Routines, Trade Journaling, and Rule Adherence',
    overview: 'Synthesize Foundations into an actionable trading routine. Construct pre-market checklists, post-trade audit routines, and execution protocols.',
    lessonsCount: 4,
    estimatedHours: 2.0,
    lessons: [
      {
        lessonId: 'p1-m5-l01',
        moduleId: 'p1-m5',
        pillarId: 'pillar-1',
        orderIndex: 1,
        title: 'The Pre-Trade Execution Checklist',
        purpose: 'Construct an objective checklist that must be satisfied before any order ticket is submitted.',
        objectives: [
          'Formulate a 5-point non-negotiable pre-trade checklist',
          'Verify higher-timeframe trend alignment, key levels, and risk-to-reward ratio before entry',
          'Eliminate impulsive, spur-of-the-moment entries'
        ],
        concepts: ['Pre-Trade Checklist', 'Execution Discipline', 'Minimum 1:2 R:R Constraint'],
        prerequisites: ['p1-m4-l04'],
        difficulty: 'BEGINNER',
        estimatedTimeMinutes: 25,
        sourceInfluence: 'Alexander Elder — The pilot’s checklist approach to flying and trading safely',
        lessonContent: {
          learningObjective: 'Build and enforce a pre-trade checklist that turns trading into a systematic routine.',
          whyThisMatters: 'Surgeons and airline pilots never rely on memory or momentary mood; they follow checklists. Traders who trade on mood suffer predictable failure.',
          simpleExplanation: 'Before a pilot takes off, they inspect fuel, flaps, and engines. Before you enter a trade, you must inspect trend, key level, stop price, target price, and risk amount.',
          technicalExplanation: 'A checklist filters out low-quality setups by verifying: 1) Macro trend alignment, 2) Structural setup trigger, 3) Defined invalidation point, 4) Risk ≤ 1% of equity, 5) Potential reward ≥ 2x risk.',
          visualExampleTitle: '5-Point Pre-Trade Checklist',
          visualExampleDescription: '[✓] Daily Trend Aligned | [✓] Key Level Retest | [✓] Stop Defined | [✓] Risk ≤ ₹1,000 | [✓] R:R ≥ 1:2.5.',
          realWorldScenario: {
            headline: 'The Skipped Checklist Disaster',
            context: 'Trader sees stock moving fast and clicks buy without checking news calendar.',
            decisionPoint: '30 seconds later, earnings report comes out, stock plunges 12%.',
            takeaway: 'Step 1 of the checklist was "Check Economic & Earnings Calendar". Skipping the checklist proved fatal.'
          },
          guidedPracticeInstruction: 'Complete the pre-trade checklist modal in the Trading Terminal before placing a paper order.',
          applicationExercise: 'Refuse to enter any trade where fewer than 5 of 5 checklist items are verified.',
          masteryCheckSummary: 'Formulate an individualized 5-point checklist suitable for your trading style.'
        },
        activityType: 'SCENARIO_DECISION',
        mcqs: [
          {
            id: 'p1-m5-l01-q1',
            question: 'Why do professional institutions and disciplined retail traders mandate a pre-flight execution checklist before entering any position?',
            options: [
              { id: 'A', text: 'To remove subjective emotional impulses and ensure all mandatory criteria (trend, risk, stop, R:R) are verified prior to capital commitment' },
              { id: 'B', text: 'Because brokers provide cash bonuses to traders who complete forms' },
              { id: 'C', text: 'To delay the trade so the exchange can collect more interest' },
              { id: 'D', text: 'Checklists are strictly required by income tax departments' }
            ],
            correctOptionId: 'A',
            explanation: 'Checklists create a cognitive barrier between emotional impulse and order execution, ensuring that risk parameters and setup criteria are objectively verified in advance.',
            difficulty: 'BEGINNER',
            conceptTested: 'Pre-Trade Checklist Function'
          },
          {
            id: 'p1-m5-l01-q2',
            question: 'If a trade setup satisfies your trend alignment and entry trigger, but the distance to the nearest major resistance gives only a 1:0.8 Risk-to-Reward ratio, what does a disciplined trading plan dictate?',
            options: [
              { id: 'A', text: 'Pass on the trade — do not execute setups that fail to meet your minimum required risk-to-reward ratio' },
              { id: 'B', text: 'Execute the trade anyway but double your leverage' },
              { id: 'C', text: 'Artificially move your profit target far past resistance into unrealistic territory' },
              { id: 'D', text: 'Remove your stop-loss completely so there is no risk calculation' }
            ],
            correctOptionId: 'A',
            explanation: 'A trading plan requires positive asymmetry. Taking trades with insufficient reward potential relative to structural risk reduces long-term expectancy below breakeven.',
            difficulty: 'BEGINNER',
            conceptTested: 'R:R Discipline'
          }
        ],
        commonMisconceptions: [
          {
            myth: 'Checklists slow you down and cause you to miss great moves.',
            reality: 'Checklists slow down impulsiveness and prevent catastrophic mistakes. The setups worth trading give plenty of time to verify criteria.',
            whyItMatters: 'Speed is the enemy of discipline.'
          }
        ],
        masteryEvidence: {
          requiredMcqScorePercent: 100,
          practicalDemonstration: 'Complete pre-trade checklists on 10 consecutive simulated trades.'
        },
        skillIds: ['execution_discipline', 'strategy_adherence'],
        weaknessSignals: ['Impulsive Entries', 'Skipping Checklists']
      },
      {
        lessonId: 'p1-m5-l02',
        moduleId: 'p1-m5',
        pillarId: 'pillar-1',
        orderIndex: 2,
        title: 'Pre-Market Preparation & Daily Routine',
        purpose: 'Establish a structured 30-minute pre-market analysis routine before the opening bell.',
        objectives: [
          'Conduct global market and index context analysis prior to 9:00 AM',
          'Identify key levels on NIFTY 50 and sector leaders before market open',
          'Formulate an "If-Then" scenario gameplan rather than predicting exact prices'
        ],
        concepts: ['Pre-Market Routine', 'If-Then Scenario Planning', 'Sector Relative Strength'],
        prerequisites: ['p1-m5-l01'],
        difficulty: 'BEGINNER',
        estimatedTimeMinutes: 20,
        sourceInfluence: 'Alexander Elder — Organizing the trader’s work day, homework, and preparation routines',
        lessonContent: {
          learningObjective: 'Structure your pre-market preparation into an objective 30-minute routine.',
          whyThisMatters: 'Traders who turn on screens at 9:14 AM and start clicking buttons at 9:15 AM are donating their money to prepared market participants.',
          simpleExplanation: 'Preparation turns chaotic market action into predictable scenarios. Instead of wondering what to do, you simply execute pre-planned "If-Then" branches.',
          technicalExplanation: 'The pre-market routine checks: 1) Overnight global indices, 2) India VIX volatility regime, 3) Key daily support/resistance on NIFTY 50, 4) Top 3 watchlist stocks with established catalysts and clean structure.',
          visualExampleTitle: 'If-Then Gameplan Architecture',
          visualExampleDescription: 'IF NIFTY opens flat and breaks above ₹24,500 with volume -> THEN look for pullback longs. IF it gaps down below ₹24,350 -> THEN look for rejection shorts.',
          realWorldScenario: {
            headline: 'The Unprepared 9:15 AM Panic',
            context: 'Trader logs in at 9:14 AM, sees green numbers flashing, buys randomly.',
            decisionPoint: 'Market immediately reverses within 4 minutes as pre-market opening auction orders settle.',
            takeaway: 'Preparation provides emotional calmness. Unpreparedness breeds reactive panic.'
          },
          guidedPracticeInstruction: 'Draft an "If-Then" scenario sheet for tomorrow’s trading session.',
          applicationExercise: 'Review sector indices before market open and select the strongest sector for long candidates.',
          masteryCheckSummary: 'Outline your daily pre-market preparation routine step-by-step.'
        },
        activityType: 'SCENARIO_DECISION',
        mcqs: [
          {
            id: 'p1-m5-l02-q1',
            question: 'What is the primary benefit of formulating "If-Then" scenario gameplans before the trading session starts?',
            options: [
              { id: 'A', text: 'It pre-computes decisions so that you execute planned responses rather than reacting emotionally to rapid price fluctuations' },
              { id: 'B', text: 'It guarantees that one of the scenarios will make a 100% profit' },
              { id: 'C', text: 'It forces market prices to conform to your written plan' },
              { id: 'D', text: 'It exempts the trader from paying brokerage charges' }
            ],
            correctOptionId: 'A',
            explanation: 'Scenario planning eliminates decision paralysis and emotional panic; when an anticipated condition occurs, execution becomes an automatic mechanical response.',
            difficulty: 'BEGINNER',
            conceptTested: 'Scenario Planning'
          },
          {
            id: 'p1-m5-l02-q2',
            question: 'What should a disciplined trader do if the market opens in high volatility and fails to present any setup that aligns with their pre-market gameplan?',
            options: [
              { id: 'A', text: 'Exercise patience, wait on the sidelines in cash, and take zero trades' },
              { id: 'B', text: 'Invent a new trading rule on the spot and trade anyway' },
              { id: 'C', text: 'Trade random smallcap stocks to avoid being bored' },
              { id: 'D', text: 'Submit market orders continuously until a profit appears' }
            ],
            correctOptionId: 'A',
            explanation: 'Cash is a valid and powerful position. Protecting capital by taking zero trades when market conditions are chaotic or unaligned with your setup is a core professional skill.',
            difficulty: 'BEGINNER',
            conceptTested: 'Cash as a Position'
          }
        ],
        commonMisconceptions: [
          {
            myth: 'Professional traders make money every single day, so you must trade every day.',
            reality: 'Elite traders often sit on their hands for hours or days waiting for their high-conviction setup to appear.',
            whyItMatters: 'Overtrading during non-ideal conditions gives back hard-earned profits.'
          }
        ],
        masteryEvidence: {
          requiredMcqScorePercent: 100,
          practicalDemonstration: 'Document 3 completed pre-market gameplans with subsequent execution review.'
        },
        skillIds: ['strategy_adherence', 'market_structure'],
        weaknessSignals: ['Unprepared Trading', 'Boredom Trading']
      },
      {
        lessonId: 'p1-m5-l03',
        moduleId: 'p1-m5',
        pillarId: 'pillar-1',
        orderIndex: 3,
        title: 'Trade Journaling & The Feedback Loop',
        purpose: 'Transform the trade journal from a passive logbook into an active weakness-detection engine.',
        objectives: [
          'Capture essential trade data: Entry, Stop, Target, Risk Rupees, Emotional State, and Mistake Tags',
          'Audit trades weekly to detect recurring leakage patterns (e.g., chasing, widening stops)',
          'Measure long-term progress using process score averages alongside financial P&L'
        ],
        concepts: ['Active Journaling', 'Mistake Tagging', 'Weekly Audit Loop', 'Leakage Detection'],
        prerequisites: ['p1-m5-l02'],
        difficulty: 'BEGINNER',
        estimatedTimeMinutes: 20,
        sourceInfluence: 'Alexander Elder — Keeping good records, trade diaries, and learning from your own past trades',
        lessonContent: {
          learningObjective: 'Use your trade journal as a mirror to diagnose and eliminate recurring behavioral mistakes.',
          whyThisMatters: 'A trader who does not journal has 10 years of experience making the exact same beginner mistakes for 10 years.',
          simpleExplanation: 'Your journal is your trading flight recorder. When a plane crashes, investigators examine the black box. When a trade loses, your journal reveals whether you followed procedure.',
          technicalExplanation: 'Every journal entry must record: 1) Chart screenshot with setup markings, 2) Initial risk in currency, 3) Actual R-multiple achieved, 4) Emotional state (Disciplined, Anxious, Impulsive), 5) Mistake tags (Chased, Moved Stop, Took Profit Early).',
          visualExampleTitle: 'LPU TradeLearn Active Journal Card',
          visualExampleDescription: 'Trade #42: NIFTY Long | R:R 1:2.4 | P&L: +₹2,400 | Emotion: Disciplined | Process Score: 5/5.',
          realWorldScenario: {
            headline: 'The Discovery in the Journal',
            context: 'Trader reviews 50 trades and notices that 80% of all losses occurred on Thursday afternoons.',
            decisionPoint: 'Trader investigates why Thursday afternoons were so unprofitable.',
            takeaway: 'Trader realized they were forcing trades before weekly options expiry. Banning Thursday afternoon trading immediately boosted overall profitability by 25%.'
          },
          guidedPracticeInstruction: 'Add an entry into the LPU TradeLearn Journal with emotional state and mistake tags.',
          applicationExercise: 'Perform an audit of your last 10 paper trades in the Journal view.',
          masteryCheckSummary: 'Explain why tagging emotions and mistakes is essential for trader evolution.'
        },
        activityType: 'SCENARIO_DECISION',
        mcqs: [
          {
            id: 'p1-m5-l03-q1',
            question: 'Why is tagging your emotional state (e.g., Disciplined, FOMO, Anxious, Revenge) in your trade journal essential for improving long-term performance?',
            options: [
              { id: 'A', text: 'It allows you to identify which specific emotional states correlate with your largest losses so you can create rules to prevent trading under those conditions' },
              { id: 'B', text: 'It provides mandatory compliance data required by tax authorities' },
              { id: 'C', text: 'It causes the broker to refund losses taken while anxious' },
              { id: 'D', text: 'It automatically alters past trade execution prices' }
            ],
            correctOptionId: 'A',
            explanation: 'Tracking emotional states reveals patterns of self-sabotage that technical indicators cannot show. Most traders discover that 90% of their catastrophic losses occur under just one or two emotional states.',
            difficulty: 'BEGINNER',
            conceptTested: 'Journaling Emotional States'
          },
          {
            id: 'p1-m5-l03-q2',
            question: 'What is the primary function of a weekly trading review?',
            options: [
              { id: 'A', text: 'To aggregate process adherence scores, measure rule compliance, and identify the single biggest recurring mistake to target in next week’s practice' },
              { id: 'B', text: 'To brag about winning trades on social media' },
              { id: 'C', text: 'To reset your paper trading balance back to ₹1,00,000' },
              { id: 'D', text: 'To delete all losing trades from your historical records' }
            ],
            correctOptionId: 'A',
            explanation: 'The weekly review closes the feedback loop. By identifying the primary leak in your process, you can direct deliberate practice (like Today’s Drill) toward fixing that specific weakness.',
            difficulty: 'BEGINNER',
            conceptTested: 'Weekly Review Loop'
          }
        ],
        commonMisconceptions: [
          {
            myth: 'Journaling is just recording your entry price, exit price, and whether you made money.',
            reality: 'A spreadsheet of numbers is an accounting log, not a trader journal. A real journal captures the reasoning, psychological state, and process adherence behind the trade.',
            whyItMatters: 'Numbers tell you what happened; notes tell you why it happened.'
          }
        ],
        masteryEvidence: {
          requiredMcqScorePercent: 100,
          practicalDemonstration: 'Complete 10 detailed journal entries with tags and reflection notes.'
        },
        skillIds: ['journal_quality', 'trade_review'],
        weaknessSignals: ['Empty Journal', 'Ignoring Mistake Patterns']
      },
      {
        lessonId: 'p1-m5-l04',
        moduleId: 'p1-m5',
        pillarId: 'pillar-1',
        orderIndex: 4,
        title: 'Weekly Performance Audits & Deliberate Practice',
        purpose: 'Conduct structured weekly reviews that translate journal data into targeted practice drills.',
        objectives: [
          'Calculate weekly process score averages and rule adherence percentages',
          'Identify your single highest-leverage weakness for the upcoming week',
          'Use deliberate practice drills (Chart Training & Today’s Drill) to eliminate targeted leaks'
        ],
        concepts: ['Weekly Audit', 'Process Adherence Metric', 'Deliberate Practice Loop'],
        prerequisites: ['p1-m5-l03'],
        difficulty: 'BEGINNER',
        estimatedTimeMinutes: 20,
        sourceInfluence: 'Alexander Elder — Continuous self-improvement and graduation from beginner to competent trader',
        lessonContent: {
          learningObjective: 'Establish a recurring weekend review protocol that drives continuous trading skill evolution.',
          whyThisMatters: 'Top athletes spend 90% of their time practicing and 10% competing. Amateur traders spend 100% of their time live trading and 0% practicing.',
          simpleExplanation: 'Every weekend, review your trades like a football team reviews game film. Find out where you fumbled, and design drills for the next week to fix that specific mistake.',
          technicalExplanation: 'The Weekly Audit calculates: 1) Total trades, 2) Win rate, 3) Realized Payoff Ratio, 4) Expectancy in R, 5) Process Adherence % (Trades following 100% of rules / Total trades). If adherence < 85%, reduce size.',
          visualExampleTitle: 'Weekly Audit Feedback Architecture',
          visualExampleDescription: 'Weekly Review -> Weakness Identified (e.g., Chasing Breakouts) -> Intervention Selected -> Chart Drill Completed -> Verified Improvement.',
          realWorldScenario: {
            headline: 'From Randomness to Consistency',
            context: 'Trader struggles with break-even results for 6 months.',
            decisionPoint: 'Institutes mandatory Sunday 1-hour audit and completes 5 Chart Training drills per week targeting identified flaws.',
            takeaway: 'Rule adherence rises from 62% to 94%. Performance stabilizes and equity curve trends steadily upward.'
          },
          guidedPracticeInstruction: 'Inspect the Weekly Review view in LPU TradeLearn and assess current focus areas.',
          applicationExercise: 'Select one weakness detected by the engine and complete the recommended drill.',
          masteryCheckSummary: 'Conduct a complete weekly audit and define your primary focus for next week.'
        },
        activityType: 'SCENARIO_DECISION',
        mcqs: [
          {
            id: 'p1-m5-l04-q1',
            question: 'If a trader’s weekly audit shows a 90% rule adherence rate with a small financial loss due to unfavorable market conditions, what is the proper action for the following week?',
            options: [
              { id: 'A', text: 'Maintain the exact same discipline and process, recognizing that normal variance will resolve in positive expectancy over a larger sample size' },
              { id: 'B', text: 'Immediately abandon the trading system and buy a new indicator online' },
              { id: 'C', text: 'Triple position sizing to make back the lost money on Monday morning' },
              { id: 'D', text: 'Stop using stop-losses to prevent taking losses' }
            ],
            correctOptionId: 'A',
            explanation: 'High process adherence proves the trader is executing with excellence. Short-term losses in a validated system are simply statistical variance and should never trigger strategy abandonment.',
            difficulty: 'BEGINNER',
            conceptTested: 'Auditing Discipline'
          },
          {
            id: 'p1-m5-l04-q2',
            question: 'What distinguishes "deliberate practice" (such as targeted Chart Training scenarios with hidden future candles) from simply watching live market prices all day?',
            options: [
              { id: 'A', text: 'Deliberate practice isolates specific decision skills, provides immediate feedback, allows repeated rapid execution, and eliminates outcome bias' },
              { id: 'B', text: 'Deliberate practice guarantees that you will never lose money again' },
              { id: 'C', text: 'Watching live screens all day is proven to be the only way to learn trading' },
              { id: 'D', text: 'Deliberate practice is only used by academic economists' }
            ],
            correctOptionId: 'A',
            explanation: 'Deliberate practice compresses months of market experience into focused sessions where you make specific decisions, receive immediate feedback on your process, and refine neural pathways.',
            difficulty: 'BEGINNER',
            conceptTested: 'Deliberate Practice'
          }
        ],
        commonMisconceptions: [
          {
            myth: 'You only learn to trade by putting real money on the line.',
            reality: 'Putting money on the line without basic competency triggers emotional panic that prevents learning. Flight simulators train pilots to handle turbulence before carrying passengers.',
            whyItMatters: 'Use simulation to master process before risking financial capital.'
          }
        ],
        masteryEvidence: {
          requiredMcqScorePercent: 100,
          practicalDemonstration: 'Complete a full weekly review audit in the Trader Profile view.'
        },
        skillIds: ['trade_review', 'journal_quality', 'execution_discipline'],
        weaknessSignals: ['Inconsistent Practice', 'Skipping Weekly Audits']
      }
    ]
  },
  CANDLESTICK_PATTERNS_MODULE
];

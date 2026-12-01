// src/data/curriculum/candlestickPatternLessons.ts
// Authoritative curriculum module: P1-M6 Candlestick Patterns, Volume Systems & Price Action Mastery
// Strictly compliant with LPU TradeLearn 7-step pedagogical architecture and financial disclaimers

import { CurriculumModule, CurriculumLesson } from '../../types/curriculum';

export const CANDLESTICK_PATTERNS_MODULE: CurriculumModule = {
  moduleId: 'p1-m6',
  pillarId: 'pillar-1',
  orderIndex: 6,
  title: 'P1-M6 — Candlestick & Volume Pattern Systems',
  subtitle: 'Objective Anatomy Rules, Contextual Filtering, Volume Confirmation, and Risk-Defined Execution',
  overview: 'Master the 10 foundational candlestick formations, volume footprint confirmation rules, and price action setups. Learn objective criteria for entry, stop-loss calculation, position sizing, and false breakout defense without counterparty illusion.',
  lessonsCount: 10,
  estimatedHours: 4.5,
  lessons: [
    // -------------------------------------------------------------
    // LESSON 1: Hammer & Inverted Hammer
    // -------------------------------------------------------------
    {
      lessonId: 'p1-m6-l01',
      moduleId: 'p1-m6',
      pillarId: 'pillar-1',
      orderIndex: 1,
      title: 'Hammer & Inverted Hammer: Bullish Rejection Mechanics',
      purpose: 'Learn objective mathematical rules to identify Hammers and Inverted Hammers, verify institutional absorption with volume moving averages, and execute risk-defined reversals at key support.',
      objectives: [
        'Apply the 2:1 lower shadow ratio and small body rule for valid Hammer classification',
        'Filter patterns by prior downtrend context and support confluence (never trade in isolation)',
        'Compare volume with the 20-period volume SMA (require RVOL >= 1.2x)',
        'Calculate stop-loss placement below wick lows with asymmetric 1:2+ R:R sizing'
      ],
      concepts: ['Hammer Anatomy', 'Inverted Hammer', 'RVOL Confirmation', 'Rejection Wick Sizing', 'Support Confluence'],
      prerequisites: ['p1-m1-l02', 'p1-m2-l03'],
      difficulty: 'BEGINNER',
      estimatedTimeMinutes: 25,
      sourceInfluence: 'Steve Nison & Alexander Elder — Candlestick charting techniques and buyer rejection dynamics',
      lessonContent: {
        learningObjective: 'Identify valid Hammer and Inverted Hammer patterns at horizontal support and enter only upon closing confirmation above the high.',
        whyThisMatters: 'Retail beginners jump into every candle with a wick, mistaking mid-range noise for reversals. Objective anatomy and volume rules eliminate up to 70% of false signals.',
        simpleExplanation: 'Imagine sellers driving price off a cliff during the morning, but eager buyers rushing in with suitcases of cash and shoving price back up to where it started before the bell rings.',
        technicalExplanation: `1. Candle Anatomy:
- Lower Shadow: Must be at least 2.0x the real body height.
- Upper Shadow: Negligible (less than 15% of the total high-to-low range).
- Real Body: Located in the upper 33% of the candle range. Body color can be green or red, but green indicates stronger buying pressure.
- Inverted Hammer: Upper shadow >= 2x real body, lower shadow <= 15% of range, real body in lower 33%.

2. Context & Location:
- Requires a preceding swing downtrend or an immediate pullback into an established Support Zone or rising 20/50 EMA. A hammer in the middle of a consolidating range has zero statistical edge.

3. Volume Confirmation:
- Compare volume directly to the 20-period Volume Simple Moving Average (SMA). A valid setup demands Relative Volume (RVOL) >= 1.2x to prove institutional inventory absorption, not retail hesitation.

4. Confirmation & Invalidation:
- Confirmation Trigger: Next candle must close decisively above the high of the Hammer candle.
- Invalidation Level: If subsequent price breaches the lowest point of the Hammer wick, the bullish thesis is void.

5. Risk Management:
- Stop-Loss: Placed 1-2 buffer ticks below the low wick (₹low - 0.05% of price).
- Position Sizing: Risk exactly 1% of virtual paper trading capital (₹1,000 on a ₹1,00,000 account). Qty = Risk Amount / (Entry Price - Stop Price).
- Risk-Reward: Target minimum 1:2 R:R towards the nearest prior swing high resistance.

*Disclaimer: Candlestick patterns represent probabilistic price behavior, never guaranteed signals or financial advice.`,
        visualExampleTitle: 'Anatomy of a Bullish Hammer at Support',
        visualExampleDescription: 'Stock drops 4 sessions into ₹2,400 support. Prints Hammer with 14-point lower wick, 3-point body, and zero upper wick on 1.6x 20-period volume average.',
        realWorldScenario: {
          headline: 'Reliance Industries ₹2,850 Support Defense vs Mid-Range Trap',
          context: 'Trader A spots a hammer forming at tested ₹2,850 horizontal support with RVOL 1.8x. Trader B spots a hammer forming in mid-air at ₹2,910 with declining RVOL 0.6x.',
          decisionPoint: 'Trader A waits for the next candle to close above ₹2,865 and buys with a stop at ₹2,842. Trader B buys immediately at market.',
          takeaway: 'Trader A achieves a clean +2.6R target hit as buyers defend key support. Trader B is stopped out within 2 candles because there was no structural support or volume backing the wick.'
        },
        guidedPracticeInstruction: 'Inspect the chart candles below. Verify that the lower shadow is at least double the body and that volume exceeds the 20-period average.',
        applicationExercise: 'Locate 3 historical hammers on the paper trading terminal and calculate the exact position size for ₹1,000 risk.',
        masteryCheckSummary: 'State the 2:1 shadow-to-body rule and explain why volume must exceed the 20-period average.'
      },
      activityType: 'INTERACTIVE_VISUAL',
      identificationExercise: {
        id: 'id-hammer-01',
        title: 'Hammer Anatomy & Volume Inspection',
        prompt: 'Examine the 4-candle sequence ending at horizontal support ₹1,500. Which candle represents a technically validated Hammer setup?',
        candles: [
          { time: '10:00', open: 1520, high: 1522, low: 1505, close: 1508, volume: 22000, label: 'Bearish Impulse' },
          { time: '10:05', open: 1508, high: 1510, low: 1495, close: 1498, volume: 25000, label: 'Push into Support' },
          { time: '10:10', open: 1498, high: 1502, low: 1475, close: 1501, volume: 55000, label: 'Wick Rejection', annotation: 'Lower wick 26 pts, Body 3 pts' },
          { time: '10:15', open: 1501, high: 1515, low: 1500, close: 1514, volume: 48000, label: 'Confirmation Bar' }
        ],
        options: [
          { id: 'A', label: 'Candle 3 (10:10) — Lower wick is 8x the body with 55,000 volume (2.2x 20-vol average)', isCorrect: true, explanation: 'Correct! Candle 3 meets all objective criteria: lower shadow > 2x body, tiny upper shadow, at support, and volume is more than double the prior baseline.' },
          { id: 'B', label: 'Candle 1 (10:00) — It is red and closed near the lows', isCorrect: false, explanation: 'Incorrect. Candle 1 is a regular bearish impulse candle with a large body, not a hammer.' },
          { id: 'C', label: 'Candle 2 (10:05) — It made a new low', isCorrect: false, explanation: 'Incorrect. Candle 2 closed near its lows without a significant rejection wick.' },
          { id: 'D', label: 'Any candle as long as its color is green', isCorrect: false, explanation: 'Incorrect. Color alone is irrelevant without shadow proportions, context, and volume.' }
        ],
        correctOptionId: 'A',
        explanation: 'A true Hammer requires a lower wick at least twice the length of the real body, formed after a decline at key support, supported by above-average volume.',
        pedagogicalTakeaway: 'Always measure the wick-to-body ratio before calling a candle a hammer.'
      },
      decisionScenario: {
        id: 'sc-hammer-01',
        title: 'Executing the Hammer Reversal',
        headline: 'NIFTY 50 Tests Key Daily Demand Zone at 24,200',
        context: 'NIFTY 50 has dropped 180 points over 3 sessions. At 24,200, it prints a bullish hammer with a 35-point lower wick on 1.7x average volume. The next 15m candle closes at 24,235.',
        availableActions: ['BUY', 'SELL', 'WAIT'],
        idealAction: 'BUY',
        keyLevel: 24200,
        invalidationStop: 24160,
        riskRewardRatio: '1:2.4',
        explanation: 'Valid hammer at high-conviction daily demand zone, backed by 1.7x RVOL and confirmed by a higher close. Enter at 24,235 with stop at 24,160 (75 pts risk) and target 24,415 (180 pts reward).'
      },
      mcqs: [
        {
          id: 'p1-m6-l01-q1',
          question: 'What is the objective mathematical requirement for the lower shadow of a valid Hammer candlestick?',
          options: [
            { id: 'A', text: 'The lower shadow must be at least twice (2.0x) the length of the real body' },
            { id: 'B', text: 'The lower shadow must equal exactly 50% of the upper shadow' },
            { id: 'C', text: 'The lower shadow must be shorter than the real body' },
            { id: 'D', text: 'The candle must not have any wick whatsoever' }
          ],
          correctOptionId: 'A',
          explanation: 'Classical Japanese candlestick technical analysis dictates that the lower shadow must be at least twice the height of the real body to indicate significant rejection of lower prices.',
          difficulty: 'BEGINNER',
          conceptTested: 'Hammer Anatomy'
        },
        {
          id: 'p1-m6-l01-q2',
          question: 'Why is a Hammer candle that forms on low Relative Volume (e.g. RVOL 0.5x) considered unreliable?',
          options: [
            { id: 'A', text: 'Low volume indicates lack of institutional buying interest; the price move was likely just retail noise rather than true absorption' },
            { id: 'B', text: 'Low volume guarantees the market will immediately hit upper circuit' },
            { id: 'C', text: 'Brokers do not allow trades on low volume candles' },
            { id: 'D', text: 'Hammer candles only work when volume is exactly zero' }
          ],
          correctOptionId: 'A',
          explanation: 'Volume represents institutional footprint. A hammer formed on low volume shows that large buyers did not actively defend the level, leaving price vulnerable to renewed selling.',
          difficulty: 'BEGINNER',
          conceptTested: 'Volume Confirmation'
        }
      ],
      commonMisconceptions: [
        {
          myth: 'A hammer candle means you should buy immediately at the market before it closes.',
          reality: 'An unconfirmed hammer frequently turns into a continuation breakdown. Professional traders wait for the candle to close and enter only when price trades above the hammer high.',
          whyItMatters: 'Buying mid-candle exposes you to severe slippage and unfinished candle shapes.'
        }
      ],
      masteryEvidence: {
        requiredMcqScorePercent: 100,
        practicalDemonstration: 'Identify 5 hammers with lower shadow >= 2x body and RVOL >= 1.2x at validated support.'
      },
      skillIds: ['candlestick_analysis', 'reversal_identification'],
      weaknessSignals: ['Premature Hammer Entry', 'Ignoring Downtrend Context']
    },

    // -------------------------------------------------------------
    // LESSON 2: Shooting Star & Hanging Man
    // -------------------------------------------------------------
    {
      lessonId: 'p1-m6-l02',
      moduleId: 'p1-m6',
      pillarId: 'pillar-1',
      orderIndex: 2,
      title: 'Shooting Star & Hanging Man: Bearish Exhaustion Patterns',
      purpose: 'Identify bearish exhaustion wicks at resistance, distinguish Shooting Stars from Hanging Men, and execute short positions or long profit taking with strict invalidation rules.',
      objectives: [
        'Recognize Shooting Star geometry: upper shadow >= 2x body, tiny lower shadow, at resistance',
        'Analyze Hanging Man psychology: lower wick in an uptrend signaling initial structural fragility',
        'Verify institutional selling using high RVOL and volume divergence',
        'Place protective stop-loss orders above the pattern wick high'
      ],
      concepts: ['Shooting Star', 'Hanging Man', 'Bearish Exhaustion', 'Resistance Trap', 'Liquidity Sweep'],
      prerequisites: ['p1-m6-l01'],
      difficulty: 'BEGINNER',
      estimatedTimeMinutes: 25,
      sourceInfluence: 'Steve Nison & John J. Murphy — Reversal candles and overhead supply rejection',
      lessonContent: {
        learningObjective: 'Differentiate Shooting Stars from Hanging Men and formulate short trade setups with stops above the wick high.',
        whyThisMatters: 'Traders often buy the breakout of a resistance level just as a Shooting Star prints, becoming trapped liquidity for smart money distributing inventory.',
        simpleExplanation: 'Buyers pushed price to a new high like a rocket, but ran out of fuel; sellers overwhelmed them and crashed the price back down to the ground before the close.',
        technicalExplanation: `1. Candle Anatomy:
- Shooting Star: Upper shadow >= 2.0x real body, lower shadow <= 15% range, body in lower 33%.
- Hanging Man: Lower shadow >= 2.0x real body, upper shadow <= 15% range, body in upper 33%, but appears at the CREST of an uptrend.

2. Context & Structure:
- Must occur after an extended uptrend or into a major horizontal Resistance Zone / descending trendline.

3. Volume Footprint:
- High RVOL (>= 1.3x 20-period average) indicates aggressive institutional selling into retail market buy orders (liquidity sweep).

4. Confirmation & Invalidation:
- Confirmation: Next candle closes below the low of the Shooting Star or Hanging Man.
- Invalidation: Price breaks and closes above the highest point of the upper wick.

5. Risk Management:
- Stop-Loss: Placed 1-2 ticks above the highest wick tip.
- Target: 2x the stop distance down to the nearest support.

*Disclaimer: Probabilistic technical pattern. Not financial advice.`,
        visualExampleTitle: 'Shooting Star Rejection at All-Time High Resistance',
        visualExampleDescription: 'Stock rallies 6 consecutive sessions to ₹3,500 resistance. Spikes to ₹3,540, then collapses to close at ₹3,505 on 2.1x 20-period volume.',
        realWorldScenario: {
          headline: 'Bank Nifty 52,000 Resistance Rejection',
          context: 'Bank Nifty rallies into round-number resistance 52,000. Prints a Shooting Star with a 240-point upper wick on huge 2.4x volume.',
          decisionPoint: 'Breakout scalpers bought the initial high at 52,180. Disciplined swing traders waited for the candle close and shorted on the next bar break below 51,950.',
          takeaway: 'Breakout buyers were stopped out for heavy losses. The disciplined short achieved 1:3 R:R down to 51,300.'
        },
        guidedPracticeInstruction: 'Measure the upper wick of the candidate candle. Confirm it is at least double the body size and located at overhead resistance.',
        applicationExercise: 'Identify a Shooting Star setup and establish stop-loss coordinates strictly above the upper wick high.',
        masteryCheckSummary: 'Explain why a Shooting Star must form after an uptrend to be considered valid.'
      },
      activityType: 'INTERACTIVE_VISUAL',
      identificationExercise: {
        id: 'id-shooting-star-01',
        title: 'Shooting Star vs Bullish Expansion',
        prompt: 'Which candle at resistance ₹3,000 represents a textbook Shooting Star?',
        candles: [
          { time: '14:00', open: 2950, high: 2980, low: 2948, close: 2978, volume: 30000 },
          { time: '14:15', open: 2978, high: 3005, low: 2975, close: 3000, volume: 38000 },
          { time: '14:30', open: 3000, high: 3035, low: 2995, close: 3002, volume: 82000, label: 'Upper Wick Rejection', annotation: 'Upper wick 33 pts, Body 2 pts, RVOL 2.3x' },
          { time: '14:45', open: 3002, high: 3005, low: 2970, close: 2975, volume: 65000, label: 'Bearish Follow-Through' }
        ],
        options: [
          { id: 'A', label: 'Candle 3 (14:30) — 33-point upper wick (16x body) with 2.3x volume expansion at resistance', isCorrect: true, explanation: 'Correct! Candle 3 spiked to 3,035 but closed right at 3,002 with heavy volume, proving massive seller supply.' },
          { id: 'B', label: 'Candle 2 (14:15) — It reached ₹3,000 first', isCorrect: false, explanation: 'Incorrect. Candle 2 closed near its high with a solid green body.' },
          { id: 'C', label: 'Candle 4 (14:45) — It is red', isCorrect: false, explanation: 'Incorrect. Candle 4 is the confirmation candle, not the shooting star itself.' },
          { id: 'D', label: 'None of the above', isCorrect: false, explanation: 'Incorrect. Candle 3 is a textbook shooting star.' }
        ],
        correctOptionId: 'A',
        explanation: 'The long upper wick relative to the body at resistance on high volume confirms the Shooting Star setup.',
        pedagogicalTakeaway: 'Look for long upper wicks at resistance backed by heavy volume.'
      },
      mcqs: [
        {
          id: 'p1-m6-l02-q1',
          question: 'What is the primary psychological meaning behind a Shooting Star candlestick at resistance?',
          options: [
            { id: 'A', text: 'Buyers attempted to break out, but were completely rejected and overwhelmed by aggressive institutional selling before the close' },
            { id: 'B', text: 'Buyers have total control and price will gap up tomorrow' },
            { id: 'C', text: 'Trading was halted by the exchange' },
            { id: 'D', text: 'Market makers are running out of shares to sell' }
          ],
          correctOptionId: 'A',
          explanation: 'The long upper shadow demonstrates that although buyers pushed price to new highs intraday, sellers entered with overwhelming supply and forced the close near the session low.',
          difficulty: 'BEGINNER',
          conceptTested: 'Shooting Star Psychology'
        },
        {
          id: 'p1-m6-l02-q2',
          question: 'Where should your protective stop-loss be placed when trading a confirmed Shooting Star short setup?',
          options: [
            { id: 'A', text: '1-2 buffer ticks above the high of the Shooting Star upper wick' },
            { id: 'B', text: 'Exactly at the candle opening price' },
            { id: 'C', text: '100 points below the candle low' },
            { id: 'D', text: 'No stop loss is needed because Shooting Stars are 100% accurate' }
          ],
          correctOptionId: 'A',
          explanation: 'If price trades above the highest point of the upper wick, the bearish thesis is invalidated because buyers have successfully absorbed all overhead supply.',
          difficulty: 'BEGINNER',
          conceptTested: 'Stop Loss Placement'
        }
      ],
      commonMisconceptions: [
        {
          myth: 'A Hanging Man has the same lower wick as a Hammer, so it must be a bullish buying signal.',
          reality: 'Context defines meaning. When a long lower wick appears at the top of an uptrend (Hanging Man), it reveals that sellers were able to push price down significantly for the first time in the trend, signaling emerging weakness.',
          whyItMatters: 'Always evaluate where the candle appears in the broader trend structure.'
        }
      ],
      masteryEvidence: {
        requiredMcqScorePercent: 100,
        practicalDemonstration: 'Identify 5 Shooting Stars and formulate short trade setups with stops above wick highs.'
      },
      skillIds: ['candlestick_analysis', 'reversal_identification'],
      weaknessSignals: ['Ignoring Resistance Zones', 'Buying Exhaustion Spikes']
    },

    // -------------------------------------------------------------
    // LESSON 3: Doji Variations
    // -------------------------------------------------------------
    {
      lessonId: 'p1-m6-l03',
      moduleId: 'p1-m6',
      pillarId: 'pillar-1',
      orderIndex: 3,
      title: 'Doji Variations: Standard, Dragonfly, Gravestone, & Long-Legged Indecision',
      purpose: 'Master the 4 primary Doji variations, understand the equilibrium between supply and demand, and trade breakouts from Doji ranges with volume confirmation.',
      objectives: [
        'Recognize Doji anatomy: real body <= 8% of candle range (open equals close)',
        'Classify Standard, Dragonfly (bullish wick), Gravestone (bearish wick), and Long-Legged Doji',
        'Identify Climax Dojis formed on extreme volume (> 2.0x RVOL) as major turning points',
        'Execute range-break entries with stops placed at the opposite wick extreme'
      ],
      concepts: ['Standard Doji', 'Dragonfly Doji', 'Gravestone Doji', 'Long-Legged Doji', 'Climax Volume', 'Equilibrium'],
      prerequisites: ['p1-m6-l01', 'p1-m6-l02'],
      difficulty: 'BEGINNER',
      estimatedTimeMinutes: 25,
      sourceInfluence: 'Steve Nison — The Japanese candlestick charting guide to Doji patterns',
      lessonContent: {
        learningObjective: 'Classify the 4 Doji variations and trade directional breaks from Doji high/low extremes.',
        whyThisMatters: 'A Doji indicates an exact standoff between buyers and sellers. Trading inside a Doji range results in whipsaws; trading the breakout offers defined risk.',
        simpleExplanation: 'Two equally matched sumo wrestlers pushing against each other with maximum strength, staying locked in the exact center of the ring.',
        technicalExplanation: `1. Candle Anatomy:
- Real Body: <= 8% of the candle's total high-low range (open and close are virtually identical).
- Standard Doji: Upper and lower shadows are roughly equal.
- Dragonfly Doji: Long lower shadow (>= 65% of range), open and close at or near the absolute high. Bullish rejection.
- Gravestone Doji: Long upper shadow (>= 65% of range), open and close at or near the absolute low. Bearish rejection.
- Long-Legged Doji: Prominent shadows in both directions, reflecting wild volatility settling back to equilibrium.

2. Contextual Filtering:
- A Doji during a tight trading range is meaningless noise.
- A Doji after a prolonged directional trend or at a key support/resistance level signals momentum stalling.

3. Volume Interpretation:
- Low-volume Doji: Market indifference/lack of participation.
- High-volume Doji (RVOL >= 2.0x): Known as a "Climax Doji" or "Churning Bar", where massive institutional buying meets massive institutional selling. The breakout direction dictates the next major trend.

4. Confirmation & Execution:
- Bullish Trigger: Buy on a close above the Doji high. Stop-loss below Doji low.
- Bearish Trigger: Short on a close below the Doji low. Stop-loss above Doji high.

*Disclaimer: Probabilistic technical setup. Not financial advice.`,
        visualExampleTitle: 'Dragonfly Doji at Weekly Trendline Support',
        visualExampleDescription: 'Price plunges 50 points into weekly trendline, absorbs heavy selling, and closes 1 tick from its high with an 80% lower wick.',
        realWorldScenario: {
          headline: 'TCS Earnings Climax Doji at ₹4,100',
          context: 'TCS rallies 300 points into quarterly earnings. On earnings morning, it forms a massive Long-Legged Doji between ₹4,050 and ₹4,180 with RVOL 3.2x.',
          decisionPoint: 'Trader A enters immediately at the close of the Doji. Trader B marks the high (₹4,180) and low (₹4,050) and waits for a directional daily close.',
          takeaway: 'Next session, TCS breaks below ₹4,050. Trader B enters short and captures a 250-point decline with a safe stop above ₹4,185. Trader A was whipsawed multiple times.'
        },
        guidedPracticeInstruction: 'Examine candidate candles. Verify that the open and close are within 8% of the total range and classify the Doji type.',
        applicationExercise: 'Identify a Gravestone Doji at resistance and calculate entry and stop levels.',
        masteryCheckSummary: 'Differentiate Dragonfly Doji from Gravestone Doji and explain how to trade the breakout.'
      },
      activityType: 'INTERACTIVE_VISUAL',
      identificationExercise: {
        id: 'id-doji-01',
        title: 'Classifying Doji Types',
        prompt: 'Candle prints: Open: ₹2,500.00, High: ₹2,502.00, Low: ₹2,460.00, Close: ₹2,500.50. Which Doji variation is this?',
        candles: [
          { time: '09:15', open: 2530, high: 2535, low: 2500, close: 2505, volume: 40000 },
          { time: '09:30', open: 2500, high: 2502, low: 2460, close: 2500.5, volume: 85000, label: 'Dragonfly Doji', annotation: 'Lower wick 40.5 pts, Body 0.5 pts' },
          { time: '09:45', open: 2501, high: 2530, low: 2498, close: 2528, volume: 60000 }
        ],
        options: [
          { id: 'A', label: 'Dragonfly Doji — Long lower shadow (95% of range) with open and close right at the high', isCorrect: true, explanation: 'Correct! The 40.5-point lower wick with open and close within 0.5 points of the high is a textbook Dragonfly Doji.' },
          { id: 'B', label: 'Gravestone Doji', isCorrect: false, explanation: 'Incorrect. A Gravestone Doji has a long upper shadow, not a lower shadow.' },
          { id: 'C', label: 'Standard Bearish Marubozu', isCorrect: false, explanation: 'Incorrect. A Marubozu has a large real body with minimal wicks.' },
          { id: 'D', label: 'Inside Bar', isCorrect: false, explanation: 'Incorrect. The candle broke below the prior low.' }
        ],
        correctOptionId: 'A',
        explanation: 'A Dragonfly Doji is characterized by an open and close at the high with an extended lower shadow indicating bullish rejection.',
        pedagogicalTakeaway: 'Dragonfly = rejection of lows; Gravestone = rejection of highs.'
      },
      mcqs: [
        {
          id: 'p1-m6-l03-q1',
          question: 'What defines a candlestick as a Doji under standard technical rules?',
          options: [
            { id: 'A', text: 'The open and close prices are virtually identical (real body <= 8% of high-low range)' },
            { id: 'B', text: 'The candle has no high and no low' },
            { id: 'C', text: 'The volume is higher than the price' },
            { id: 'D', text: 'The candle must always be green' }
          ],
          correctOptionId: 'A',
          explanation: 'A Doji forms when the opening and closing prices are virtually equal, reflecting complete equilibrium between buyers and sellers during that timeframe.',
          difficulty: 'BEGINNER',
          conceptTested: 'Doji Definition'
        },
        {
          id: 'p1-m6-l03-q2',
          question: 'What does a high-volume "Climax Doji" at the end of an extended uptrend indicate?',
          options: [
            { id: 'A', text: 'Massive institutional battle where sellers met buyers with equal force, signaling the uptrend is stalling and vulnerable to reversal' },
            { id: 'B', text: 'Guaranteed continuation of the rally for 10 more sessions' },
            { id: 'C', text: 'Zero trading took place on the stock' },
            { id: 'D', text: 'The broker cancelled all pending orders' }
          ],
          correctOptionId: 'A',
          explanation: 'When huge volume produces virtually zero net price progress (Doji), it reveals that intense institutional selling absorbed all incoming buying demand.',
          difficulty: 'BEGINNER',
          conceptTested: 'Climax Doji Volume'
        }
      ],
      commonMisconceptions: [
        {
          myth: 'A Doji always means an immediate reversal is guaranteed.',
          reality: 'A Doji indicates indecision, not an automatic reversal. The trend frequently pauses and then continues in its original direction. Always wait for the confirmation breakout.',
          whyItMatters: 'Anticipating reversals on every Doji leads to severe over-trading.'
        }
      ],
      masteryEvidence: {
        requiredMcqScorePercent: 100,
        practicalDemonstration: 'Identify the 4 Doji variations and set proper breakout triggers.'
      },
      skillIds: ['candlestick_analysis', 'trend_identification'],
      weaknessSignals: ['Trading Unconfirmed Dojis', 'Neglecting Market Indecision']
    },

    // -------------------------------------------------------------
    // LESSON 4: Bullish & Bearish Engulfing
    // -------------------------------------------------------------
    {
      lessonId: 'p1-m6-l04',
      moduleId: 'p1-m6',
      pillarId: 'pillar-1',
      orderIndex: 4,
      title: 'Bullish & Bearish Engulfing: Decisive Momentum Shifts',
      purpose: 'Identify two-candle engulfing patterns, verify institutional volume expansion over the prior bar, and formulate high-probability reversal and continuation setups.',
      objectives: [
        'Recognize Engulfing rules: Candle 2 real body completely covers Candle 1 real body',
        'Verify volume expansion: Candle 2 volume must exceed Candle 1 and the 20-period volume SMA',
        'Filter false engulfing patterns occurring in low-liquidity consolidations',
        'Calculate stop-loss below the pattern extreme and project minimum 1:2 R:R targets'
      ],
      concepts: ['Bullish Engulfing', 'Bearish Engulfing', 'Two-Candle Reversal', 'Volume Expansion', 'Supply/Demand Shift'],
      prerequisites: ['p1-m6-l01', 'p1-m6-l02'],
      difficulty: 'BEGINNER',
      estimatedTimeMinutes: 25,
      sourceInfluence: 'Steve Nison & John J. Murphy — Engulfing patterns and directional momentum shifts',
      lessonContent: {
        learningObjective: 'Execute Bullish and Bearish Engulfing setups with volume expansion and protective stops.',
        whyThisMatters: 'Engulfing candles represent the most decisive single-session transfer of power from buyers to sellers (or sellers to buyers) in price action trading.',
        simpleExplanation: 'Yesterday the bears were in charge and marched price down. Today the bulls showed up with twice as much force, completely swallowed yesterday\'s entire move, and kept driving higher.',
        technicalExplanation: `1. Candle Anatomy:
- Bullish Engulfing:
  - Candle 1: Red/bearish body occurring after a decline or pullback.
  - Candle 2: Green/bullish body that opens at or below Candle 1's close, and closes above Candle 1's open. The green body completely envelops/engulfs the red body.
- Bearish Engulfing:
  - Candle 1: Green/bullish body occurring after an advance.
  - Candle 2: Red/bearish body that opens at or above Candle 1's close, and closes below Candle 1's open, completely engulfing the prior green body.

2. Context & Location:
- Highest probability when occurring at key horizontal Support/Resistance, dynamic 20/50 EMA, or after a prolonged swing trend.

3. Volume Footprint:
- Crucial Rule: The engulfing candle (Candle 2) MUST have higher volume than Candle 1 AND exceed the 20-period Volume SMA (RVOL >= 1.3x). An engulfing bar on light volume is often an illiquid head-fake.

4. Confirmation & Execution:
- Bullish: Enter on close of Candle 2 or break of its high. Stop-loss placed below the lowest low of both candles.
- Bearish: Enter on close of Candle 2 or break of its low. Stop-loss placed above the highest high of both candles.
- Target: Minimum 1:2 R:R to the next major opposing liquidity zone.

*Disclaimer: Probabilistic technical setup. Not financial advice.`,
        visualExampleTitle: 'Bullish Engulfing with 2.1x Volume Expansion',
        visualExampleDescription: 'Candle 1: 8-point red candle on 25k volume. Candle 2: 24-point green candle engulfing Candle 1 on 58k volume at ₹1,800 major support.',
        realWorldScenario: {
          headline: 'HDFC Bank ₹1,600 Demand Zone Reversal',
          context: 'HDFC Bank pulls back 40 points into major support ₹1,600. Prints a small red candle at 13:45, followed by a massive green engulfing candle at 14:00 with RVOL 2.4x.',
          decisionPoint: 'Trader A enters at 14:00 close (₹1,614) with stop at ₹1,596 (18 pts risk). Trader B ignores the volume and sells short because the prior trend was down.',
          takeaway: 'HDFC Bank surges 45 points into the close (+2.5R). Volume expansion confirmed that institutional buyers had stepped in.'
        },
        guidedPracticeInstruction: 'Verify that the body of the second candle completely covers the first candle body and that volume expanded significantly.',
        applicationExercise: 'Identify a Bearish Engulfing at resistance and calculate 1:2 R:R trade coordinates.',
        masteryCheckSummary: 'Explain why the engulfing candle must exhibit higher volume than the candle it engulfed.'
      },
      activityType: 'INTERACTIVE_VISUAL',
      identificationExercise: {
        id: 'id-engulf-01',
        title: 'Validating Bullish Engulfing Patterns',
        prompt: 'Which two-candle combination represents a valid high-probability Bullish Engulfing pattern at support ₹800?',
        candles: [
          { time: '11:00', open: 810, high: 812, low: 798, close: 800, volume: 30000, label: 'Bearish Precursor' },
          { time: '11:15', open: 799, high: 822, low: 798, close: 820, volume: 75000, label: 'Engulfing Bar', annotation: 'Body engulfs prior body; Volume 2.5x' }
        ],
        options: [
          { id: 'A', label: 'The 11:15 candle completely engulfs the 11:00 red body with volume expanding from 30k to 75k (2.5x)', isCorrect: true, explanation: 'Correct! The body completely covers the preceding body and volume surged to 2.5x, confirming institutional demand.' },
          { id: 'B', label: 'The candles are invalid because Candle 2 has wicks', isCorrect: false, explanation: 'Incorrect. Engulfing rules pertain to the real body, wicks do not invalidate it.' },
          { id: 'C', label: 'Any two candles of different colors', isCorrect: false, explanation: 'Incorrect. The second candle body must completely cover the first candle body.' },
          { id: 'D', label: 'Only valid if volume decreases', isCorrect: false, explanation: 'Incorrect. Valid engulfing requires volume expansion.' }
        ],
        correctOptionId: 'A',
        explanation: 'A valid Bullish Engulfing requires the green real body to completely cover the preceding red body on expanding volume.',
        pedagogicalTakeaway: 'Always verify body coverage and volume expansion.'
      },
      mcqs: [
        {
          id: 'p1-m6-l04-q1',
          question: 'What is required for a valid Bullish Engulfing pattern under classical technical analysis?',
          options: [
            { id: 'A', text: 'The second candle must be green, and its real body must completely cover the real body of the preceding red candle' },
            { id: 'B', text: 'Both candles must be green and have zero wicks' },
            { id: 'C', text: 'The first candle must be at least 100 points tall' },
            { id: 'D', text: 'The second candle must close lower than the first candle' }
          ],
          correctOptionId: 'A',
          explanation: 'The real body of the second candle must completely envelope the real body of the first candle, demonstrating that buyers have overwhelmed the previous session sellers.',
          difficulty: 'BEGINNER',
          conceptTested: 'Bullish Engulfing Anatomy'
        },
        {
          id: 'p1-m6-l04-q2',
          question: 'Why is volume expansion on Candle 2 essential for high-conviction engulfing setups?',
          options: [
            { id: 'A', text: 'It confirms that the directional move is backed by real institutional capital, rather than low-liquidity retail drift' },
            { id: 'B', text: 'Volume expansion lowers your broker commission' },
            { id: 'C', text: 'It guarantees the stock can never drop below the entry price' },
            { id: 'D', text: 'Volume has no relationship to engulfing patterns' }
          ],
          correctOptionId: 'A',
          explanation: 'Large institutional buying produces expanding volume. An engulfing candle on declining volume indicates a lack of real buyer conviction and frequently leads to bull traps.',
          difficulty: 'BEGINNER',
          conceptTested: 'Engulfing Volume Filter'
        }
      ],
      commonMisconceptions: [
        {
          myth: 'An engulfing pattern requires the wicks of candle 2 to engulf the wicks of candle 1.',
          reality: 'Classical candlestick theory requires only the real bodies to engulf. While an "outside bar" engulfs wicks, a standard engulfing pattern focuses strictly on the open-close bodies.',
          whyItMatters: 'Do not disqualify valid engulfing setups simply because of a small wick on the first candle.'
        }
      ],
      masteryEvidence: {
        requiredMcqScorePercent: 100,
        practicalDemonstration: 'Identify 5 Bullish and 5 Bearish Engulfing patterns with volume expansion.'
      },
      skillIds: ['candlestick_analysis', 'momentum_identification'],
      weaknessSignals: ['Ignoring Low RVOL Engulfings', 'Entering Mid-Range Engulfings']
    },

    // -------------------------------------------------------------
    // LESSON 5: Morning Star & Evening Star
    // -------------------------------------------------------------
    {
      lessonId: 'p1-m6-l05',
      moduleId: 'p1-m6',
      pillarId: 'pillar-1',
      orderIndex: 5,
      title: 'Morning Star & Evening Star: 3-Candle Reversal Sequences',
      purpose: 'Master the 3-candle Morning Star and Evening Star reversal sequences, verify the 50% penetration rule on Candle 3, and trade high-probability trend turning points.',
      objectives: [
        'Recognize Morning Star geometry: Long red (C1), small star/doji (C2), strong green penetrating > 50% of C1 (C3)',
        'Recognize Evening Star geometry: Long green (C1), small star (C2), strong red penetrating > 50% of C1 (C3)',
        'Analyze volume progression across the 3 candles (C1 high, C2 dry-up, C3 expansion)',
        'Establish stop-loss orders beyond Candle 2\'s extreme pivot'
      ],
      concepts: ['Morning Star', 'Evening Star', '3-Candle Reversal', '50% Penetration Rule', 'Volume Progression'],
      prerequisites: ['p1-m6-l03', 'p1-m6-l04'],
      difficulty: 'INTERMEDIATE',
      estimatedTimeMinutes: 25,
      sourceInfluence: 'Steve Nison & Alexander Elder — 3-candle reversal formations and momentum shifts',
      lessonContent: {
        learningObjective: 'Identify valid Morning and Evening Stars and trade the completion of Candle 3 with stops beyond Candle 2.',
        whyThisMatters: 'Single-candle patterns can produce false alarms. The 3-candle Morning and Evening Star sequences provide multi-session confirmation of institutional trend reversals.',
        simpleExplanation: 'Candle 1: Bears attack. Candle 2: Battle stalls in a standoff. Candle 3: Bulls counter-attack decisively and recapture more than half the lost ground.',
        technicalExplanation: `1. Candle Anatomy:
- Morning Star:
  - Candle 1: Tall bearish red body in an existing downtrend.
  - Candle 2: Small body candle (star or doji) that gaps or pushes lower.
  - Candle 3: Strong bullish green body that closes decisively above the 50% midpoint of Candle 1's real body.
- Evening Star:
  - Candle 1: Tall bullish green body in an existing uptrend.
  - Candle 2: Small body candle at the top of the trend.
  - Candle 3: Strong bearish red body that closes decisively below the 50% midpoint of Candle 1's real body.

2. The 50% Penetration Rule:
- Candle 3 MUST close past the midpoint (50%) of Candle 1's real body. If Candle 3 fails to close above 50%, the pattern is unconfirmed and prone to failure.

3. Volume Progression Signature:
- Candle 1: Elevated volume on the final thrust of the old trend.
- Candle 2: Contracting volume (volume dry-up) indicating seller exhaustion.
- Candle 3: Expanding volume (RVOL >= 1.3x) indicating institutional accumulation.

4. Confirmation & Execution:
- Enter on the close of Candle 3.
- Stop-Loss: Placed 1-2 ticks beyond the lowest low (for Morning Star) or highest high (for Evening Star) of the entire 3-candle structure.
- Target: Minimum 1:2 R:R.

*Disclaimer: Probabilistic technical setup. Not financial advice.`,
        visualExampleTitle: 'Textbook Morning Star at Swing Low',
        visualExampleDescription: 'C1: -25 pt red bar (45k vol). C2: 3 pt star bar at ₹2,190 (18k vol). C3: +22 pt green bar closing at ₹2,212 (> 60% of C1) on 52k vol.',
        realWorldScenario: {
          headline: 'NIFTY 50 Morning Star Reversal at 24,000',
          context: 'NIFTY 50 drops 350 points into round-number support 24,000. C1 is a 120-point red candle. C2 is an 18-point doji star at 23,980. C3 is an 85-point green candle closing at 24,075 (well past C1 midpoint 24,060).',
          decisionPoint: 'Trader enters at 24,075 with stop at 23,965 (110 pts risk). Target set to 24,300 (+2.05R).',
          takeaway: 'NIFTY steadily advances to 24,320 over the next 2 sessions. The 3-candle confirmation prevented getting faked out.'
        },
        guidedPracticeInstruction: 'Measure Candle 1\'s real body. Calculate the exact 50% midpoint and check whether Candle 3 closed beyond it.',
        applicationExercise: 'Identify an Evening Star at resistance and calculate entry, stop, and 1:2 target.',
        masteryCheckSummary: 'State the 50% penetration rule and describe the volume progression across the 3 candles.'
      },
      activityType: 'INTERACTIVE_VISUAL',
      identificationExercise: {
        id: 'id-mstar-01',
        title: 'Verifying the 50% Midpoint Penetration',
        prompt: 'Candle 1 opens at ₹1,000 and closes at ₹900 (100 pt body). Candle 2 is a small star at ₹890. What is the minimum closing price Candle 3 must achieve to validate a Morning Star?',
        options: [
          { id: 'A', label: 'Above ₹950.00 — Midpoint of Candle 1 is (1000 + 900) / 2 = 950', isCorrect: true, explanation: 'Correct! The 50% penetration rule requires Candle 3 to close above the midpoint of Candle 1 body.' },
          { id: 'B', label: 'Above ₹910.00', isCorrect: false, explanation: 'Incorrect. ₹910 only penetrates 10% of Candle 1, which represents weak buying.' },
          { id: 'C', label: 'Exactly at ₹900.00', isCorrect: false, explanation: 'Incorrect. That is just the prior close.' },
          { id: 'D', label: 'Above ₹1,200.00', isCorrect: false, explanation: 'Incorrect. While higher is fine, the minimum threshold is 50% (₹950).' }
        ],
        correctOptionId: 'A',
        explanation: 'The Morning Star requires Candle 3 to close well past the 50% midpoint of Candle 1 to demonstrate genuine buyer dominance.',
        pedagogicalTakeaway: 'Always calculate the 50% midpoint of Candle 1.'
      },
      mcqs: [
        {
          id: 'p1-m6-l05-q1',
          question: 'What is the required condition for Candle 3 in a textbook Morning Star pattern?',
          options: [
            { id: 'A', text: 'It must be a strong green candle that closes above the 50% midpoint of Candle 1\'s real body' },
            { id: 'B', text: 'It must be red and close lower than Candle 2' },
            { id: 'C', text: 'It must have zero volume' },
            { id: 'D', text: 'It must open at the exact high of Candle 1' }
          ],
          correctOptionId: 'A',
          explanation: 'Candle 3 must decisively push back into the territory of Candle 1, closing above its 50% midpoint to prove that bulls have regained control.',
          difficulty: 'INTERMEDIATE',
          conceptTested: '50% Penetration Rule'
        },
        {
          id: 'p1-m6-l05-q2',
          question: 'How should volume typically behave across the three candles of a valid Morning Star formation?',
          options: [
            { id: 'A', text: 'Elevated on Candle 1, contracting/drying up on Candle 2 (star), and expanding on Candle 3' },
            { id: 'B', text: 'Volume must be zero on all three candles' },
            { id: 'C', text: 'Highest on Candle 2 and zero on Candle 3' },
            { id: 'D', text: 'Volume has no significance in multi-candle patterns' }
          ],
          correctOptionId: 'A',
          explanation: 'Contracting volume on the middle star shows selling momentum has exhausted; expanding volume on the third candle confirms aggressive institutional accumulation.',
          difficulty: 'INTERMEDIATE',
          conceptTested: 'Morning Star Volume Progression'
        }
      ],
      commonMisconceptions: [
        {
          myth: 'A Morning Star can form anywhere on the chart and still be profitable.',
          reality: 'A Morning Star must form after a sustained downtrend or at major structural support. When formed inside a tight sideways range, it is merely chop.',
          whyItMatters: 'Context is king; never trade patterns without structural support.'
        }
      ],
      masteryEvidence: {
        requiredMcqScorePercent: 100,
        practicalDemonstration: 'Demonstrate calculation of Candle 1 midpoint across 5 historical Morning/Evening Stars.'
      },
      skillIds: ['candlestick_analysis', 'reversal_identification'],
      weaknessSignals: ['Premature Star Entries', 'Ignoring 50% Penetration Rule']
    },

    // -------------------------------------------------------------
    // LESSON 6: Inside Bars
    // -------------------------------------------------------------
    {
      lessonId: 'p1-m6-l06',
      moduleId: 'p1-m6',
      pillarId: 'pillar-1',
      orderIndex: 6,
      title: 'Inside Bars: Volatility Contraction & Range Expansion Breakouts',
      purpose: 'Understand Inside Bar volatility compression, identify high-probability breakout direction in the context of the prevailing trend, and execute tight-risk entries.',
      objectives: [
        'Apply objective Inside Bar rules: High <= Mother High and Low >= Mother Low',
        'Recognize the cycle of Volatility Contraction into Volatility Expansion',
        'Use volume dry-up during the inside bar as evidence of healthy absorption',
        'Formulate breakout entries above/below the Mother Bar with asymmetric 1:3 R:R'
      ],
      concepts: ['Inside Bar', 'Mother Bar', 'Volatility Contraction (VCP)', 'Breakout Trigger', 'Asymmetric Risk-Reward'],
      prerequisites: ['p1-m1-l02', 'p1-m2-l01'],
      difficulty: 'INTERMEDIATE',
      estimatedTimeMinutes: 25,
      sourceInfluence: 'John J. Murphy & Alexander Elder — Volatility contraction principles and breakout mechanics',
      lessonContent: {
        learningObjective: 'Identify Inside Bar compression and trade breakouts of the Mother Bar in the direction of the dominant trend.',
        whyThisMatters: 'Markets alternate between expansion and contraction. Inside bars offer some of the tightest structural stop-loss placements in trading, generating massive asymmetric R-multiples.',
        simpleExplanation: 'Think of compressing a powerful coil spring inside a small box. The tighter it gets squished, the more violent the explosion will be when the box lid pops off.',
        technicalExplanation: `1. Candle Anatomy & Rules:
- Mother Bar: The preceding candle that defines the outer boundary.
- Inside Bar: A candle whose entire high-to-low range is strictly contained within the high and low of the Mother Bar.
  - Objective Rule: Current High <= Mother Bar High AND Current Low >= Mother Bar Low.
  - Multiple Inside Bars (Double/Triple Inside Bar) indicate extreme volatility compression.

2. Market Context:
- Trend Continuation: An Inside Bar forming at the 20 EMA in an established uptrend has an exceptionally high win-rate when breaking in the trend direction.
- Avoid inside bars at the end of parabolic climaxes where false breakouts are rampant.

3. Volume Characteristic:
- Volume should visibly contract during the Inside Bar (RVOL < 0.9x). This proves that supply has dried up and sellers are unwilling to press lower prices.

4. Confirmation & Execution:
- Long Entry: Buy-stop order 1 tick above the Mother Bar High (or above Inside Bar High for aggressive scalpers).
- Short Entry: Sell-stop order 1 tick below the Mother Bar Low.
- Invalidation / Stop-Loss: Placed on the opposite side of the Inside Bar (or Mother Bar for conservative swing trading).
- Risk-Reward: Because the stop distance is compact, target 1:2.5 to 1:4 R:R.

*Disclaimer: Probabilistic technical setup. Not financial advice.`,
        visualExampleTitle: 'Inside Bar Volatility Compression at 20 EMA',
        visualExampleDescription: 'Mother bar: 15 pt range on 40k vol. Inside bar: 6 pt range contained within mother bar on 18k vol (55% drop in volume). Breakout triggers next bar on 65k vol.',
        realWorldScenario: {
          headline: 'Tata Motors 15m Inside Bar Compression',
          context: 'Tata Motors is trending up strongly on the daily chart. On the 15m chart, it pulls back to the rising 20 EMA at ₹950 and forms an Inside Bar between ₹948 and ₹953 (Mother bar ₹946 - ₹955).',
          decisionPoint: 'Trader sets a buy-stop at ₹955.50 with a tight stop at ₹947.50 (Risk ₹8.00). Target set to ₹975 (+2.4R).',
          takeaway: 'Breakout occurs on expanding volume. The tight inside-bar stop enabled a 1:2.4R win with minimal capital at risk.'
        },
        guidedPracticeInstruction: 'Check whether the candle high is lower than the mother high and the candle low is higher than the mother low.',
        applicationExercise: 'Locate an Inside Bar at the 20 EMA on the chart and establish entry and stop parameters.',
        masteryCheckSummary: 'Explain why volume must contract during the inside bar and how tight stops create high R-multiples.'
      },
      activityType: 'INTERACTIVE_VISUAL',
      identificationExercise: {
        id: 'id-ibar-01',
        title: 'Identifying Valid Inside Bars',
        prompt: 'Mother Bar: High ₹500, Low ₹480. Which of the following subsequent candles represents a valid Inside Bar?',
        options: [
          { id: 'A', label: 'Candle A: High ₹496, Low ₹483 — Completely contained within ₹500 and ₹480', isCorrect: true, explanation: 'Correct! Both high and low are strictly within the Mother Bar range.' },
          { id: 'B', label: 'Candle B: High ₹502, Low ₹482', isCorrect: false, explanation: 'Incorrect. High ₹502 breaks above the Mother Bar high.' },
          { id: 'C', label: 'Candle C: High ₹495, Low ₹478', isCorrect: false, explanation: 'Incorrect. Low ₹478 breaks below the Mother Bar low.' },
          { id: 'D', label: 'Candle D: High ₹505, Low ₹475', isCorrect: false, explanation: 'Incorrect. Candle D is an outside bar.' }
        ],
        correctOptionId: 'A',
        explanation: 'An Inside Bar must have a high less than or equal to the mother high, and a low greater than or equal to the mother low.',
        pedagogicalTakeaway: 'Strict containment within the mother bar defines the inside bar.'
      },
      mcqs: [
        {
          id: 'p1-m6-l06-q1',
          question: 'What does an Inside Bar represent in terms of market dynamics?',
          options: [
            { id: 'A', text: 'A temporary pause and volatility contraction where buyers and sellers agree on value before the next expansion' },
            { id: 'B', text: 'A guaranteed market crash' },
            { id: 'C', text: 'An error in the exchange data feed' },
            { id: 'D', text: 'That nobody traded during the session' }
          ],
          correctOptionId: 'A',
          explanation: 'Inside bars represent volatility contraction (equilibrium). Price coils tightly before expanding explosively in the direction of the dominant order flow.',
          difficulty: 'INTERMEDIATE',
          conceptTested: 'Inside Bar Dynamics'
        },
        {
          id: 'p1-m6-l06-q2',
          question: 'What is the primary trading advantage of using an Inside Bar setup compared to trading wide expansion bars?',
          options: [
            { id: 'A', text: 'The compact price range allows for a very tight, well-defined stop-loss, producing high asymmetric Risk-to-Reward ratios' },
            { id: 'B', text: 'Inside bars have a 100% win rate' },
            { id: 'C', text: 'Brokers give cash rebates for inside bar trades' },
            { id: 'D', text: 'Inside bars require zero margin' }
          ],
          correctOptionId: 'A',
          explanation: 'Because the risk distance (stop-loss) is compact inside the contraction, even a modest trend move produces an outsized R-multiple return (e.g. 1:3 or 1:4 R:R).',
          difficulty: 'INTERMEDIATE',
          conceptTested: 'Inside Bar Risk-Reward'
        }
      ],
      commonMisconceptions: [
        {
          myth: 'Inside bars are always continuation patterns in the direction of the previous candle.',
          reality: 'While inside bars in strong trends favor continuation, inside bars at major support/resistance frequently break in the reversal direction. Always trade the breakout of the level, not an assumption.',
          whyItMatters: 'Wait for the break of the mother bar boundary.'
        }
      ],
      masteryEvidence: {
        requiredMcqScorePercent: 100,
        practicalDemonstration: 'Identify 5 Inside Bars and verify that volume contracted relative to the mother bar.'
      },
      skillIds: ['candlestick_analysis', 'breakout_identification'],
      weaknessSignals: ['Over-Leveraging Tight Stops', 'Chasing False Breakouts']
    },

    // -------------------------------------------------------------
    // LESSON 7: Support & Resistance Rejection
    // -------------------------------------------------------------
    {
      lessonId: 'p1-m6-l07',
      moduleId: 'p1-m6',
      pillarId: 'pillar-1',
      orderIndex: 7,
      title: 'Support & Resistance Rejection: Wick Tests & Liquidity Absorption',
      purpose: 'Identify price rejection wicks at major horizontal zones, understand liquidity absorption mechanics, and avoid entering into false breakouts.',
      objectives: [
        'Recognize price rejection wicks: Shadow >= 55% of candle range testing a key level',
        'Differentiate between liquidity absorption and true breakout commitment',
        'Use volume footprint to confirm whether large players absorbed selling at support',
        'Execute rejection trades with stops beyond the wick tip'
      ],
      concepts: ['Support Rejection', 'Resistance Rejection', 'Wick Tests', 'Liquidity Pools', 'Absorption Mechanics'],
      prerequisites: ['p1-m2-l03', 'p1-m6-l01'],
      difficulty: 'INTERMEDIATE',
      estimatedTimeMinutes: 25,
      sourceInfluence: 'Alexander Elder & John J. Murphy — False breakouts, rejection bars, and institutional support defense',
      lessonContent: {
        learningObjective: 'Identify rejection wicks at horizontal zones and execute mean-reversion trades with defined stops.',
        whyThisMatters: 'Beginners see price pierce support and panic sell, or pierce resistance and chase buys. Professional traders wait to see if the pierce was a rejection wick absorbing liquidity.',
        simpleExplanation: 'Testing the temperature of hot water with your toe. Price dips into a support zone, finds it scorching hot with eager buyers, and instantly jerks back up.',
        technicalExplanation: `1. Rejection Wick Anatomy:
- Rejection Shadow: Accounts for at least 55% of the total candle high-low range.
- Candle must close away from the extreme (in the upper half for support rejection, lower half for resistance rejection).

2. Structural Zone Confluence:
- Must intersect a historically validated horizontal Support/Resistance zone (tested at least twice in prior history) or a major VWAP/EMA level.

3. Volume & Absorption:
- High volume on the rejection candle (RVOL >= 1.3x) indicates institutional absorption. Market orders from retail traders getting stopped out are absorbed by passive institutional limit orders.

4. Confirmation & Execution:
- Confirmation: Next candle trades beyond the candle body in the reversal direction.
- Invalidation / Stop-Loss: Placed 1-2 ticks beyond the rejection wick extreme.
- Target: The opposing boundary of the trading range (typically offering 1:2 to 1:3 R:R).

*Disclaimer: Probabilistic technical setup. Not financial advice.`,
        visualExampleTitle: 'Rejection Wick at Historical Double Bottom Support',
        visualExampleDescription: 'Price dips 12 points below ₹1,200 support to sweep stop-loss orders, but violently bounces to close at ₹1,208 with an 18-point lower wick on 2.2x volume.',
        realWorldScenario: {
          headline: 'Infosys ₹1,450 Major Support Liquidity Sweep',
          context: 'Infosys dips below multi-week support ₹1,450 to ₹1,438. Stop-loss market sells trigger. Price immediately closes back at ₹1,454 with a 16-point lower wick on 2.6x volume.',
          decisionPoint: 'Retail traders who sold the breakdown are trapped. Disciplined traders buy at ₹1,455 with stop at ₹1,436 (Risk ₹19).',
          takeaway: 'Infosys short squeeze rallies 55 points to ₹1,510 (+2.8R). Liquidity sweeps at support create explosive moves.'
        },
        guidedPracticeInstruction: 'Inspect candles testing horizontal levels. Measure the wick percentage and verify volume expansion.',
        applicationExercise: 'Identify a resistance rejection setup and set limit entry and stop-loss levels.',
        masteryCheckSummary: 'Explain why rejection wicks with high volume signal institutional liquidity absorption.'
      },
      activityType: 'INTERACTIVE_VISUAL',
      identificationExercise: {
        id: 'id-sr-rej-01',
        title: 'Support Wick Rejection Analysis',
        prompt: 'Key horizontal support sits at ₹2,000. Candle prints: Open: ₹2,010, High: ₹2,012, Low: ₹1,980, Close: ₹2,008. Is this a valid support rejection?',
        options: [
          { id: 'A', label: 'Yes — 28-point lower wick (87.5% of the 32 pt range) rejected lower prices and closed back above ₹2,000', isCorrect: true, explanation: 'Correct! The candle swept below support to 1,980 but buyers absorbed all supply, closing at 2,008.' },
          { id: 'B', label: 'No — It broke below ₹2,000 so it is a confirmed breakdown', isCorrect: false, explanation: 'Incorrect. Closing price matters, not the intraday wick low.' },
          { id: 'C', label: 'No — The candle body is too small', isCorrect: false, explanation: 'Incorrect. Small bodies with massive wicks are the definition of rejection.' },
          { id: 'D', label: 'Invalid because it touched 2,012', isCorrect: false, explanation: 'Incorrect.' }
        ],
        correctOptionId: 'A',
        explanation: 'A candle that spikes through a key level but closes back on the safe side with a long shadow (> 55% of range) confirms a rejection.',
        pedagogicalTakeaway: 'Focus on where the candle closes relative to the level.'
      },
      mcqs: [
        {
          id: 'p1-m6-l07-q1',
          question: 'What occurs mechanically at the order book level during an institutional "liquidity sweep" and support rejection?',
          options: [
            { id: 'A', text: 'Price briefly pierces below support to trigger retail stop-loss sell orders, which large institutions absorb with passive limit buy orders' },
            { id: 'B', text: 'The exchange automatically closes all brokerage accounts' },
            { id: 'C', text: 'All market participants run out of funds simultaneously' },
            { id: 'D', text: 'The stock is permanently removed from the index' }
          ],
          correctOptionId: 'A',
          explanation: 'Large institutional buyers require massive liquidity to fill positions. Piercing support triggers clustered retail stop-loss market sells, providing the exact volume institutions need to buy.',
          difficulty: 'INTERMEDIATE',
          conceptTested: 'Liquidity Absorption'
        },
        {
          id: 'p1-m6-l07-q2',
          question: 'Where is the optimal, structurally protected stop-loss located on a support rejection trade?',
          options: [
            { id: 'A', text: '1-2 buffer ticks below the absolute lowest tip of the rejection wick' },
            { id: 'B', text: 'At the opening price of the candle' },
            { id: 'C', text: '10% above the entry price' },
            { id: 'D', text: 'Stop-losses should never be used at support' }
          ],
          correctOptionId: 'A',
          explanation: 'If price trades below the absolute tip of the rejection wick, the absorption thesis has failed and sellers have established true control.',
          difficulty: 'INTERMEDIATE',
          conceptTested: 'Rejection Stop Placement'
        }
      ],
      commonMisconceptions: [
        {
          myth: 'As soon as price crosses 1 paise below support, you must sell short because support has broken.',
          reality: 'Support is a zone, not a razor-thin line. Intraday wicks frequently test slightly below levels before closing back inside. Wait for a closing bar confirmation.',
          whyItMatters: 'Selling on intraday wick breaches is the #1 way retail traders get trapped.'
        }
      ],
      masteryEvidence: {
        requiredMcqScorePercent: 100,
        practicalDemonstration: 'Identify 5 support and resistance rejection setups with > 55% wick ratios.'
      },
      skillIds: ['support_resistance', 'candlestick_analysis'],
      weaknessSignals: ['Exact-Price Rigidity', 'Shorting into Key Support']
    },

    // -------------------------------------------------------------
    // LESSON 8: Breakouts, Retests and False Breakouts
    // -------------------------------------------------------------
    {
      lessonId: 'p1-m6-l08',
      moduleId: 'p1-m6',
      pillarId: 'pillar-1',
      orderIndex: 8,
      title: 'Breakouts, Retests & False Breakouts: Traps vs Genuine Acceptance',
      purpose: 'Differentiate genuine breakouts from bull/bear traps, identify high-probability retest setups with volume dry-up, and execute asymmetric trend continuation trades.',
      objectives: [
        'Identify genuine breakouts: decisive closing break, body > 65% of range, RVOL >= 1.8x',
        'Recognize False Breakouts (Bull/Bear Traps): immediate failure on next 1-2 bars back into range',
        'Execute the 3-step Breakout-Retest model with volume dry-up (< 0.8x RVOL) on pullback',
        'Place protective stops below the retest swing pivot for asymmetric 1:3 R:R'
      ],
      concepts: ['Breakout Acceptance', 'Retest Setup', 'Bull Trap', 'Bear Trap', 'Volume Squeeze', 'Role Reversal'],
      prerequisites: ['p2-m1-l02', 'p2-m1-l04'],
      difficulty: 'INTERMEDIATE',
      estimatedTimeMinutes: 25,
      sourceInfluence: 'John J. Murphy & Alexander Elder — Breakout filters and testing former resistance as support',
      lessonContent: {
        learningObjective: 'Filter genuine breakouts from false traps and trade confirmed retests with tight risk.',
        whyThisMatters: 'Over 65% of raw breakout attempts in financial markets fail and revert back into the consolidation range. Waiting for the retest turns the odds heavily in your favor.',
        simpleExplanation: 'Instead of trying to catch a speeding train as it blasts out of the station, wait for it to slow down at the first junction (the retest) to let passengers board safely.',
        technicalExplanation: `1. Genuine Breakout Criteria:
- Price Close: Must close DECISIVELY outside the horizontal boundary (not merely a wick spike).
- Candle Range: Wide-range expansion candle with real body >= 65% of the total range.
- Volume Footprint: High Relative Volume (RVOL >= 1.8x 20-period volume SMA).

2. False Breakouts (Bull / Bear Traps):
- Price spikes above resistance on moderate or high volume, but fails to maintain acceptance.
- Within 1-2 candles, price violently plunges back below the broken resistance level, trapping all breakout buyers.

3. The Breakout-Retest Architecture:
- Step 1: Resistance is cleanly broken on expanding volume.
- Step 2: Price pulls back towards the broken resistance level (now acting as new support).
- Step 3: Crucial volume check — pullback volume MUST dry up (RVOL < 0.8x), proving lack of seller interest.
- Step 4: A bullish rejection candle (Hammer or Bullish Engulfing) prints at the retest level.

4. Risk-Reward Mechanics:
- Entry: On the close of the retest confirmation candle.
- Stop-Loss: Placed 1-2 ticks below the retest pivot low (much tighter than a pre-breakout stop!).
- Target: 1:3 R:R towards the measured move projection.

*Disclaimer: Probabilistic technical setup. Not financial advice.`,
        visualExampleTitle: 'Breakout-Retest Sequence at ₹1,500 Resistance',
        visualExampleDescription: 'Breakout bar closes at ₹1,520 (RVOL 2.4x) -> 3-bar gentle pullback to ₹1,502 (RVOL 0.6x) -> Hammer rejection candle prints at ₹1,504 -> Target ₹1,560.',
        realWorldScenario: {
          headline: 'Chasing the Breakout vs Waiting for the Retest: A Math Breakdown',
          context: 'Stock breaks resistance at ₹500. Trader A buys the breakout bar at ₹515 with stop below base at ₹490 (Risk ₹25). Target ₹550 (+1.4R).',
          decisionPoint: 'Trader B waits for pullback to ₹502, enters on hammer close at ₹505 with stop at ₹498 (Risk ₹7). Target ₹550 (+6.4R).',
          takeaway: 'Both traded the exact same stock to the exact same target. Trader B earned 4.5x more profit with 1/3 the dollar risk by demanding a retest.'
        },
        guidedPracticeInstruction: 'Identify the 3 stages: breakout, volume dry-up pullback, and retest confirmation bar.',
        applicationExercise: 'Formulate an order plan for a breakout-retest setup with stop-loss below the retest swing pivot.',
        masteryCheckSummary: 'Explain why pullback volume must contract during a valid retest.'
      },
      activityType: 'INTERACTIVE_VISUAL',
      identificationExercise: {
        id: 'id-brk-01',
        title: 'Breakout vs False Breakout Diagnosis',
        prompt: 'Stock breaks above ₹1,000 resistance with candle closing at ₹1,010. Next candle opens at ₹1,010 and violently crashes to close at ₹985 on heavy volume. What occurred?',
        options: [
          { id: 'A', label: 'A classic Bull Trap (False Breakout) — Breakout buyers were trapped and forced to liquidate', isCorrect: true, explanation: 'Correct! The immediate failure to accept higher prices followed by a collapse back inside the range confirms a bull trap.' },
          { id: 'B', label: 'A normal healthy retest', isCorrect: false, explanation: 'Incorrect. Slicing deeply below the level on heavy volume invalidates the retest.' },
          { id: 'C', label: 'A buying opportunity at a discount', isCorrect: false, explanation: 'Incorrect. Catching a falling knife in a bull trap leads to catastrophic drawdowns.' },
          { id: 'D', label: 'An exchange cancellation', isCorrect: false, explanation: 'Incorrect.' }
        ],
        correctOptionId: 'A',
        explanation: 'When price pierces resistance but immediately collapses back into the prior range on heavy volume, it confirms a false breakout / trap.',
        pedagogicalTakeaway: 'Always respect when price fails to hold above a broken level.'
      },
      mcqs: [
        {
          id: 'p1-m6-l08-q1',
          question: 'What behavior should volume exhibit during the pullback phase of a high-probability Breakout-Retest setup?',
          options: [
            { id: 'A', text: 'Volume should contract noticeably (RVOL < 0.8x), indicating sellers have no aggressive supply' },
            { id: 'B', text: 'Volume should be 10x higher than the breakout bar' },
            { id: 'C', text: 'Volume must be completely zero' },
            { id: 'D', text: 'Volume should be erratic with huge random spikes' }
          ],
          correctOptionId: 'A',
          explanation: 'Contracting volume during a retest proves that the pullback is merely low-conviction profit-taking rather than institutional distribution.',
          difficulty: 'INTERMEDIATE',
          conceptTested: 'Retest Volume Contraction'
        },
        {
          id: 'p1-m6-l08-q2',
          question: 'Why does entering on a confirmed retest produce higher asymmetric Risk-to-Reward than buying the initial breakout bar?',
          options: [
            { id: 'A', text: 'Because your entry price is adjacent to the structural support level, allowing a much tighter stop-loss distance' },
            { id: 'B', text: 'Because retests guarantee you will never experience a losing trade' },
            { id: 'C', text: 'Because the exchange charges zero transaction tax on retests' },
            { id: 'D', text: 'Because the stock price cannot go down after a retest' }
          ],
          correctOptionId: 'A',
          explanation: 'Entering closer to the invalidation pivot dramatically shrinks your risk distance in rupees. A smaller risk denominator with the same target yields a much larger R-multiple.',
          difficulty: 'INTERMEDIATE',
          conceptTested: 'Asymmetric Retest Math'
        }
      ],
      commonMisconceptions: [
        {
          myth: 'If a breakout happens on huge volume, it is 100% guaranteed never to fail.',
          reality: 'High volume can represent retail buying being absorbed by institutional supply (distribution). If higher-timeframe resistance sits directly above, high volume breakouts frequently fail.',
          whyItMatters: 'Always check overhead room-to-run before trading breakouts.'
        }
      ],
      masteryEvidence: {
        requiredMcqScorePercent: 100,
        practicalDemonstration: 'Demonstrate identification of 5 genuine retests and 3 false breakout traps.'
      },
      skillIds: ['breakout_identification', 'risk_management'],
      weaknessSignals: ['FOMO Breakout Buying', 'Ignoring Retest Rejections']
    },

    // -------------------------------------------------------------
    // LESSON 9: Volume Spikes, Relative Volume and Volume Divergence
    // -------------------------------------------------------------
    {
      lessonId: 'p1-m6-l09',
      moduleId: 'p1-m6',
      pillarId: 'pillar-1',
      orderIndex: 9,
      title: 'Volume Spikes, Relative Volume (RVOL) & Volume Divergence',
      purpose: 'Master volume analysis using the 20-period Volume SMA, calculate Relative Volume (RVOL), and identify volume divergence where price advances on drying institutional interest.',
      objectives: [
        'Calculate Relative Volume (RVOL = Current Volume / 20-period Volume SMA)',
        'Differentiate Climax Volume Spikes (RVOL >= 2.5x) from sustainable trend volume',
        'Recognize Bearish Volume Divergence: Price makes higher highs while volume and OBV make lower highs',
        'Filter false indicator signals when volume does not validate the move'
      ],
      concepts: ['Relative Volume (RVOL)', 'Volume SMA', 'Volume Climax', 'Volume Divergence', 'Effort vs Result'],
      prerequisites: ['p1-m3-l02', 'p1-m6-l01'],
      difficulty: 'INTERMEDIATE',
      estimatedTimeMinutes: 25,
      sourceInfluence: 'Richard D. Wyckoff & Alexander Elder — Effort versus Result and institutional volume footprint',
      lessonContent: {
        learningObjective: 'Calculate RVOL and detect volume divergence before market reversals unfold.',
        whyThisMatters: 'Price can be easily manipulated in illiquid moments; volume cannot be hidden. Volume is the fuel of the market engine; when the fuel runs dry, the trend stalls.',
        simpleExplanation: 'Imagine stepping harder and harder on the gas pedal of your car (high volume), but the car is slowing down and not climbing the hill. Something is fundamentally broken under the hood.',
        technicalExplanation: `1. Volume Simple Moving Average (20-period Volume SMA):
- Plotted directly across the volume histogram to establish the rolling baseline of normal trading activity.
- Bars exceeding the SMA represent above-average participation; bars below represent light participation.

2. Relative Volume (RVOL):
- Formula: RVOL = Current Bar Volume / 20-period Volume SMA.
  - RVOL < 0.7: Low Volume (Market apathy, range consolidation, holiday/lunchtime lull).
  - RVOL 0.8 - 1.2: Normal Volume.
  - RVOL 1.3 - 2.0: High Volume (Institutional participation).
  - RVOL > 2.5: Climax Volume Spike (Exhaustion or major news catalyst).

3. Effort vs. Result (The Wyckoff Principle):
- Effort = Volume. Result = Price Progress (Candle Range).
- If Volume is massive (huge effort) but the candle body is tiny with long wicks (zero result), large players are absorbing orders and a reversal is imminent.

4. Volume Divergence:
- Bearish Volume Divergence: Price pushes to a Higher High (HH), but volume on the second impulse is significantly lower than on the first impulse. Buyers are exhausted.
- Bullish Volume Divergence: Price pushes to a Lower Low (LL), but selling volume contracts dramatically, signaling that selling pressure has evaporated.

*Disclaimer: Technical indicator system. Not financial advice.`,
        visualExampleTitle: 'Bearish Volume Divergence at Trend High',
        visualExampleDescription: 'Peak 1: ₹1,000 on 85k volume (RVOL 2.4x). Peak 2: ₹1,030 on 28k volume (RVOL 0.7x). Low volume on new high warns of imminent trend exhaustion.',
        realWorldScenario: {
          headline: 'Reliance Industries ₹3,000 Climax Spike Exhaustion',
          context: 'Reliance rallies 250 points over 2 weeks. On day 10, it gaps up and prints a 45-point candle with RVOL 3.8x (highest volume in 6 months), but closes in the lower half of the range.',
          decisionPoint: 'Retail traders FOMO buy the high volume spike. Professional traders recognize a buying climax and tighten trailing stops or initiate shorts.',
          takeaway: 'Reliance peaked that afternoon and corrected 180 points over the next 8 sessions. Massive volume without closing progress signaled institutional exit.'
        },
        guidedPracticeInstruction: 'Inspect the volume histogram. Compute RVOL by comparing the current bar against the 20-period SMA line.',
        applicationExercise: 'Identify a volume divergence setup where price made a higher high on contracting volume.',
        masteryCheckSummary: 'Define RVOL and explain how Wyckoff\'s "Effort vs Result" law detects turning points.'
      },
      activityType: 'INTERACTIVE_VISUAL',
      identificationExercise: {
        id: 'id-vol-01',
        title: 'Calculating Relative Volume (RVOL)',
        prompt: 'The 20-period Volume SMA is currently 40,000 shares. The current breakout candle has recorded 92,000 shares. What is the RVOL and its technical classification?',
        options: [
          { id: 'A', label: 'RVOL = 92,000 / 40,000 = 2.30x — High Institutional Volume Spike', isCorrect: true, explanation: 'Correct! 92,000 / 40,000 = 2.3x, confirming strong institutional conviction behind the move.' },
          { id: 'B', label: 'RVOL = 0.43x — Low Volume', isCorrect: false, explanation: 'Incorrect. You inverted the division.' },
          { id: 'C', label: 'RVOL = 1.00x — Average Volume', isCorrect: false, explanation: 'Incorrect.' },
          { id: 'D', label: 'RVOL cannot be calculated without price', isCorrect: false, explanation: 'Incorrect. RVOL is purely a volume ratio.' }
        ],
        correctOptionId: 'A',
        explanation: 'RVOL is the ratio of current volume to its rolling average. An RVOL of 2.30x signals substantial institutional presence.',
        pedagogicalTakeaway: 'Always measure volume relative to recent average, not as a raw isolated number.'
      },
      mcqs: [
        {
          id: 'p1-m6-l09-q1',
          question: 'What is indicated when a stock makes a new swing high price, but volume on the breakout candle is noticeably lower than the previous swing high (Volume Divergence)?',
          options: [
            { id: 'A', text: 'Waning institutional participation; fewer buyers are willing to commit capital at higher prices, leaving the trend vulnerable to reversal' },
            { id: 'B', text: 'Guaranteed explosive rally for the next month' },
            { id: 'C', text: 'That the stock exchange has reduced margin requirements' },
            { id: 'D', text: 'That all short sellers have exited their positions' }
          ],
          correctOptionId: 'A',
          explanation: 'Price making higher highs while volume dries up is a classic warning sign of trend exhaustion. The rally is running on thin liquidity rather than aggressive institutional accumulation.',
          difficulty: 'INTERMEDIATE',
          conceptTested: 'Volume Divergence'
        },
        {
          id: 'p1-m6-l09-q2',
          question: 'Under Wyckoff\'s "Effort vs. Result" principle, what does a massive volume spike (extreme effort) paired with a very small candle body (minimal result) indicate?',
          options: [
            { id: 'A', text: 'Heavy absorption — aggressive orders in one direction are being completely absorbed by passive institutional limit orders in the other direction' },
            { id: 'B', text: 'The market data feed has crashed' },
            { id: 'C', text: 'Normal routine trading activity' },
            { id: 'D', text: 'That volatility has permanently ceased' }
          ],
          correctOptionId: 'A',
          explanation: 'When huge effort produces zero progress, an opposing heavyweight entity is absorbing all the order flow. This often marks a major turning point.',
          difficulty: 'INTERMEDIATE',
          conceptTested: 'Effort vs Result'
        }
      ],
      commonMisconceptions: [
        {
          myth: 'Green volume bar means only buyers traded, and red volume bar means only sellers traded.',
          reality: 'Every single transaction requires BOTH a buyer and a seller. Volume bar color simply reflects whether the candle closed above or below its open. A green bar can still contain massive institutional selling.',
          whyItMatters: 'Do not naively assume green volume equals bullish accumulation.'
        }
      ],
      masteryEvidence: {
        requiredMcqScorePercent: 100,
        practicalDemonstration: 'Calculate RVOL across 10 chart candles and detect 2 volume divergence setups.'
      },
      skillIds: ['volume_analysis', 'indicator_interpretation'],
      weaknessSignals: ['Trading Low-Volume New Highs', 'Ignoring Volume Dry-Ups']
    },

    // -------------------------------------------------------------
    // LESSON 10: VWAP, OBV and Volume Moving Averages
    // -------------------------------------------------------------
    {
      lessonId: 'p1-m6-l10',
      moduleId: 'p1-m6',
      pillarId: 'pillar-1',
      orderIndex: 10,
      title: 'VWAP, OBV (On-Balance Volume) & Volume Moving Averages',
      purpose: 'Master the institutional benchmark VWAP, calculate cumulative On-Balance Volume (OBV), and combine volume indicators to trade with the institutional trend.',
      objectives: [
        'Understand VWAP calculation and its role as the primary benchmark for mutual funds and institutional execution algorithms',
        'Calculate On-Balance Volume (OBV) and detect OBV trendline breaks before price breakouts',
        'Use VWAP as dynamic support/resistance and value benchmark (above VWAP = bullish control, below VWAP = bearish control)',
        'Synthesize VWAP, OBV, and Volume SMA into a cohesive volume trading framework'
      ],
      concepts: ['VWAP (Volume-Weighted Average Price)', 'OBV (On-Balance Volume)', 'Institutional Benchmark', 'Value Area', 'Cumulative Volume'],
      prerequisites: ['p1-m3-l03', 'p1-m6-l09'],
      difficulty: 'INTERMEDIATE',
      estimatedTimeMinutes: 25,
      sourceInfluence: 'Joe Granville (OBV) & Institutional VWAP execution architecture',
      lessonContent: {
        learningObjective: 'Utilize VWAP and OBV to determine institutional bias and trade high-probability pullbacks to fair value.',
        whyThisMatters: 'Large institutions (mutual funds, pension funds, hedge funds) are judged against VWAP. If you buy below VWAP when institutions are selling, you are fighting billions of rupees in automated algorithms.',
        simpleExplanation: 'VWAP is the true "average price paid" by everyone today, weighted by how many shares changed hands. It acts like an invisible gravitational magnet for the intraday market.',
        technicalExplanation: `1. Volume-Weighted Average Price (VWAP):
- Formula: VWAP = Sum(Typical Price * Volume) / Sum(Volume), where Typical Price = (High + Low + Close) / 3.
- Resets at the opening bell of every trading session (09:15 AM IST for NSE equities).
- Intraday Bias Rules:
  - Price above VWAP: Institutional buyers are in profit; trend favors longs.
  - Price below VWAP: Institutional buyers are underwater; trend favors shorts.
  - Pullback to VWAP: High-probability entry zone when paired with rejection candlesticks.

2. On-Balance Volume (OBV):
- Formula:
  - If Close > Prev Close: OBV = Prev OBV + Volume
  - If Close < Prev Close: OBV = Prev OBV - Volume
  - If Close == Prev Close: OBV = Prev OBV
- Measures cumulative buying vs selling volume.
- Key Insight: OBV often breaks trendlines or resistance DAYS before price does. When OBV breaks out to new highs while price is still consolidating, smart money is accumulating.

3. Volume Moving Average Synthesis:
- When price pulls back to the rising VWAP on declining volume (below 20-period Volume SMA), and then prints a Hammer or Bullish Engulfing candle on expanding volume (RVOL >= 1.4x), this represents the ultimate institutional confluence setup.

*Disclaimer: Technical indicator system. Not financial advice.`,
        visualExampleTitle: 'VWAP Bounce with OBV Breakout Confluence',
        visualExampleDescription: 'NIFTY 50 rallies 80 points, pulls back to rising VWAP at 24,310 on light volume, prints a hammer candle with OBV breaking to new intraday highs.',
        realWorldScenario: {
          headline: 'Intraday VWAP Defense on State Bank of India (SBIN)',
          context: 'SBIN opens strong and reaches ₹825. At 11:30 AM, it pulls back to the rising VWAP at ₹818. Volume contracts to 0.5x average on the pullback.',
          decisionPoint: 'At ₹818, price prints a bullish hammer candle. Trader enters long at ₹820 with stop at ₹816 (below VWAP and hammer low).',
          takeaway: 'Institutions step in to defend their average fill price. SBIN rallies to ₹832 (+3.0R). VWAP served as the perfect structural trampoline.'
        },
        guidedPracticeInstruction: 'Inspect the chart with VWAP and OBV active. Verify whether price is trading above or below VWAP and check OBV trend direction.',
        applicationExercise: 'Formulate a VWAP pullback trading rule with stop-loss placed 0.2% below VWAP.',
        masteryCheckSummary: 'Explain why large institutions prioritize VWAP and how OBV trendlines foreshadow price breakouts.'
      },
      activityType: 'INTERACTIVE_VISUAL',
      identificationExercise: {
        id: 'id-vwap-01',
        title: 'Evaluating Institutional VWAP Bias',
        prompt: 'Stock opened at ₹500, rallied to ₹530, and is currently trading at ₹515. Intraday VWAP is calculated at ₹522. What is the institutional intraday bias?',
        options: [
          { id: 'A', label: 'Bearish intraday bias — Price is trading below VWAP (₹515 < ₹522), meaning average buyers today are underwater', isCorrect: true, explanation: 'Correct! Trading below VWAP indicates sellers are in control and intraday rallies to VWAP are likely to be sold.' },
          { id: 'B', label: 'Extremely bullish because price is above ₹500', isCorrect: false, explanation: 'Incorrect. Intraday institutional algorithms trade relative to VWAP, not the opening price.' },
          { id: 'C', label: 'Neutral — VWAP has no directional meaning', isCorrect: false, explanation: 'Incorrect. VWAP is the primary benchmark for intraday trend direction.' },
          { id: 'D', label: 'VWAP only applies to options trading', isCorrect: false, explanation: 'Incorrect. VWAP is a universal equities and futures volume benchmark.' }
        ],
        correctOptionId: 'A',
        explanation: 'Price trading below VWAP signifies that the volume-weighted average price paid by participants is higher than current market value, creating overhead supply.',
        pedagogicalTakeaway: 'Respect VWAP as the line in the sand between buyer and seller control.'
      },
      mcqs: [
        {
          id: 'p1-m6-l10-q1',
          question: 'Why is VWAP (Volume-Weighted Average Price) such a critical level in intraday technical trading?',
          options: [
            { id: 'A', text: 'It represents the benchmark execution price used by institutional order algorithms; trading above it confirms institutional buyer profitability' },
            { id: 'B', text: 'It predicts the exact closing price of every stock with 100% precision' },
            { id: 'C', text: 'It is a government mandated price floor under SEBI regulations' },
            { id: 'D', text: 'VWAP is only used by retail scalpers and ignored by institutions' }
          ],
          correctOptionId: 'A',
          explanation: 'Institutions evaluate execution performance against VWAP. If a fund buys below VWAP, it has achieved a good fill; if it buys above, it paid a premium. Hence VWAP acts as a major institutional pivot.',
          difficulty: 'INTERMEDIATE',
          conceptTested: 'VWAP Institutional Role'
        },
        {
          id: 'p1-m6-l10-q2',
          question: 'What occurs when On-Balance Volume (OBV) breaks out to a new high while the price chart is still stuck in a sideways consolidation range?',
          options: [
            { id: 'A', text: 'Bullish Volume Accumulation — Smart money is absorbing shares without driving up the price yet; a price breakout frequently follows' },
            { id: 'B', text: 'It means the OBV indicator has malfunctioned and should be deleted' },
            { id: 'C', text: 'It guarantees the price will immediately collapse to zero' },
            { id: 'D', text: 'It signals that all volume has ceased' }
          ],
          correctOptionId: 'A',
          explanation: 'Joe Granville\'s classic OBV principle states that "volume precedes price." When OBV makes new highs during price consolidation, aggressive accumulation is taking place.',
          difficulty: 'INTERMEDIATE',
          conceptTested: 'OBV Leading Accumulation'
        }
      ],
      commonMisconceptions: [
        {
          myth: 'You should buy immediately every time price touches the VWAP line.',
          reality: 'VWAP is not a magic line. In strong downtrends, price easily slices through VWAP. Only buy at VWAP if price forms a confirmed bullish rejection pattern (like a Hammer or Bullish Engulfing) on expanding volume.',
          whyItMatters: 'Always demand candlestick and volume confirmation at VWAP.'
        }
      ],
      masteryEvidence: {
        requiredMcqScorePercent: 100,
        practicalDemonstration: 'Demonstrate VWAP pullback entries with OBV divergence confirmation.'
      },
      skillIds: ['indicator_interpretation', 'trend_identification'],
      weaknessSignals: ['Trading Against VWAP Trend', 'Ignoring OBV Breakdown']
    }
  ]
};

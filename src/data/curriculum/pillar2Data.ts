// src/data/curriculum/pillar2Data.ts
// Pillar 2: Intermediate Technical Analysis & Systems
// Conceptual Backbone: John J. Murphy (Technical Analysis of the Financial Markets)
// Exactly 21 Lessons across 6 Modules:
// P2-M1: Pattern Recognition (4 lessons)
// P2-M2: Moving-Average Systems (3 lessons)
// P2-M3: Momentum & Oscillators II (4 lessons)
// P2-M4: Multi-Timeframe Confirmation (3 lessons)
// P2-M5: Advanced Pattern Tools — ELECTIVE (3 lessons)
// P2-M6: From Analysis to Rules (4 lessons — creates Strategy Specification artifact)

import { CurriculumModule } from '../../types/curriculum';

export const PILLAR_2_MODULES: CurriculumModule[] = [
  {
    moduleId: 'p2-m1',
    pillarId: 'pillar-2',
    orderIndex: 1,
    title: 'P2-M1 — Pattern Recognition',
    subtitle: 'Consolidation, Continuation, Reversal Geometry & Volume Retest Dynamics',
    overview: 'Identify high-conviction classical chart patterns, measure price targets systematically, differentiate false breakouts from genuine continuation, and trade structured retests.',
    lessonsCount: 4,
    estimatedHours: 2.5,
    lessons: [
      {
        lessonId: 'p2-m1-l01',
        moduleId: 'p2-m1',
        pillarId: 'pillar-2',
        orderIndex: 1,
        title: 'Consolidation Geometry: Rectangles, Flags, & Pennants',
        purpose: 'Identify volatility compression patterns and position for high-probability explosive continuation breaks.',
        objectives: [
          'Recognize consolidation rectangles, bull/bear flags, and pennants',
          'Calculate measured move price targets using prior impulse flagpole length',
          'Identify volume dry-up during consolidation as evidence of healthy absorption'
        ],
        concepts: ['Volatility Contraction', 'Bull/Bear Flag', 'Flagpole Measured Move', 'Volume Symmetry'],
        prerequisites: ['p1-m2-l04', 'p1-m3-l02'],
        difficulty: 'INTERMEDIATE',
        estimatedTimeMinutes: 25,
        sourceInfluence: 'John J. Murphy — Continuation patterns, flag geometry, and measured move objectives',
        lessonContent: {
          learningObjective: 'Trade continuation flags by identifying tight consolidation following a strong directional impulse.',
          whyThisMatters: 'Consolidations represent pauses in dominant trends. Buying flags in an uptrend offers tight invalidation stops and high risk-to-reward ratios.',
          simpleExplanation: 'Imagine a runner sprinting 100 meters (the flagpole), then catching their breath for 30 seconds (the flag) before sprinting another 100 meters.',
          technicalExplanation: 'A bull flag is a shallow, downward-sloping consolidation channel contained between parallel trendlines following a sharp vertical advance. Volume should contract steadily throughout the consolidation.',
          visualExampleTitle: 'Bull Flag Continuation Setup',
          visualExampleDescription: 'Flagpole: ₹100 impulse rally -> Flag: 5-candle tight drift between ₹98 and ₹96 on 40% volume -> Breakout: Expansion above ₹98.50.',
          realWorldScenario: {
            headline: 'The High-Tight Flag on NIFTY Bank',
            context: 'Bank Nifty rallies 800 points in 2 sessions, then forms a 4-candle tight consolidation channel.',
            decisionPoint: 'Trader anticipates breakout and places buy-stop 5 points above flag resistance with stop below flag support.',
            takeaway: 'Breakout triggers and runs 750 points (matching initial flagpole). Tight flag provided a 1:3.2 R:R setup.'
          },
          guidedPracticeInstruction: 'Measure the flagpole on the chart example and project the expected measured move target.',
          applicationExercise: 'Identify a bull flag consolidation in Chart Training and formulate an entry with invalidation below the lowest flag pivot.',
          masteryCheckSummary: 'Demonstrate calculation of a measured move target and explain why volume must contract during the consolidation.'
        },
        activityType: 'INTERACTIVE_VISUAL',
        chartTrainingConfig: {
          scenarioId: 'sc_bull_flag_consolidation',
          title: 'Bull Flag Continuation Pattern',
          prompt: 'Price has consolidated tightly for 4 bars after a strong morning rally. Determine execution plan.',
          idealAction: 'BUY',
          reasoningCriteria: ['Volume dried up during flag', 'Clear invalidation below flag low', 'Measured move offers > 1:2 R:R']
        },
        mcqs: [
          {
            id: 'p2-m1-l01-q1',
            question: 'Under John J. Murphy’s classical chart principles, how is the theoretical price target of a confirmed Bull Flag pattern calculated?',
            options: [
              { id: 'A', text: 'By projecting the vertical height of the preceding flagpole upward from the breakout point of the flag' },
              { id: 'B', text: 'By multiplying the stock’s 52-week low by the current dividend yield' },
              { id: 'C', text: 'By adding 10% to whatever the current price is' },
              { id: 'D', text: 'Price targets cannot be estimated from chart geometry' }
            ],
            correctOptionId: 'A',
            explanation: 'The measured move rule dictates that continuation flags tend to replicate the magnitude of the preceding sharp impulse move (flagpole) once breakout confirmation occurs.',
            difficulty: 'INTERMEDIATE',
            conceptTested: 'Measured Move Calculation'
          },
          {
            id: 'p2-m1-l01-q2',
            question: 'What volume characteristic during the consolidation phase of a flag provides the most reliable evidence that the pattern is a genuine continuation rather than a reversal?',
            options: [
              { id: 'A', text: 'Progressively diminishing and contracting volume, indicating absence of aggressive institutional selling' },
              { id: 'B', text: 'Exploding volume on heavy red down-candles' },
              { id: 'C', text: 'Completely zero volume across all brokers' },
              { id: 'D', text: 'Volume increasing by 500% on every single bar' }
            ],
            correctOptionId: 'A',
            explanation: 'Diminishing volume during the flag proves that participants are unwilling to sell at lower prices and institutional holders are retaining their inventory, setting up supply shortage on the breakout.',
            difficulty: 'INTERMEDIATE',
            conceptTested: 'Flag Volume Symmetry'
          }
        ],
        commonMisconceptions: [
          {
            myth: 'Any random sideways price chop is a bull flag.',
            reality: 'A true bull flag requires an explosive, near-vertical preceding flagpole and tight, orderly boundaries that retrace no more than 38.2% to 50% of the pole.',
            whyItMatters: 'Deep consolidations that retrace 80% are ranges, not flags.'
          }
        ],
        masteryEvidence: {
          requiredMcqScorePercent: 100,
          practicalDemonstration: 'Identify 3 valid flags and project measured move targets accurately.'
        },
        skillIds: ['pattern_recognition', 'breakout_identification'],
        weaknessSignals: ['Confusing Ranges with Flags', 'Chasing Late Flags']
      },
      {
        lessonId: 'p2-m1-l02',
        moduleId: 'p2-m1',
        pillarId: 'pillar-2',
        orderIndex: 2,
        title: 'Breakout Mechanics & Volume Over-Weighting Pitfalls',
        purpose: 'Evaluate breakout validity holistically without overweighting volume while ignoring conflicting market structure.',
        objectives: [
          'Recognize why high volume on a breakout can still fail if context is unfavorable',
          'Identify resistance overhead, higher-timeframe supply zones, and trapped breakout buyers',
          'Formulate objective multi-variable breakout confirmation criteria'
        ],
        concepts: ['Breakout Context', 'Volume Over-Weighting Pitfall', 'Trapped Buyers', 'Structural Overhead'],
        prerequisites: ['p2-m1-l01'],
        difficulty: 'INTERMEDIATE',
        estimatedTimeMinutes: 25,
        sourceInfluence: 'John J. Murphy — Breakout confirmation filters and avoiding false breakout traps',
        lessonContent: {
          learningObjective: 'Prevent the common error of buying breakouts solely because volume is green while ignoring conflicting resistance structure.',
          whyThisMatters: 'Beginner traders frequently rate breakout confidence at 100% just because a candle has high volume, only to get slammed by higher-timeframe resistance immediately above.',
          simpleExplanation: 'A speeding car with lots of horsepower (high volume) will still crash if it drives directly into a concrete wall (higher timeframe weekly resistance).',
          technicalExplanation: 'Breakouts must clear structural boundaries cleanly. High volume into a known liquidity pool often indicates smart-money absorption and exit liquidity creation rather than trend continuation.',
          visualExampleTitle: 'High-Volume Breakout Failure into Higher Timeframe Supply',
          visualExampleDescription: '5m breakout prints 3x volume, but runs directly into an untested 1D supply zone and violently reverses.',
          realWorldScenario: {
            headline: 'The Trapped Breakout at Daily Resistance',
            context: 'Stock breaks morning 15m high on huge volume spike.',
            decisionPoint: 'Trader buys immediately with 100% confidence because "volume is huge".',
            takeaway: 'Trader failed to check the Daily chart, which showed a major multi-month resistance zone ₹1.00 higher. Stock rejected instantly and closed red.'
          },
          guidedPracticeInstruction: 'Evaluate two breakout setups: one with moderate volume into open air vs one with huge volume into heavy resistance.',
          applicationExercise: 'Always verify room-to-run (at least 2x stop distance to next major obstacle) before executing breakouts.',
          masteryCheckSummary: 'Explain why high volume alone does not guarantee breakout success.'
        },
        activityType: 'SCENARIO_DECISION',
        mcqs: [
          {
            id: 'p2-m1-l02-q1',
            question: 'Why can a breakout on massive volume completely fail and reverse within minutes of crossing resistance?',
            options: [
              { id: 'A', text: 'The heavy volume can represent institutional distribution (selling into aggressive retail market buy orders) at a higher timeframe resistance zone' },
              { id: 'B', text: 'Volume on breakouts is purely fictional and generated by brokers' },
              { id: 'C', text: 'The exchange halts all stocks that trade above average volume' },
              { id: 'D', text: 'High volume breaks are illegal under SEBI guidelines' }
            ],
            correctOptionId: 'A',
            explanation: 'Large institutional sellers need massive retail liquidity to exit long positions or initiate short positions without moving the price against themselves. A high-volume breakout at key resistance is the ideal location to absorb retail buyers.',
            difficulty: 'INTERMEDIATE',
            conceptTested: 'Volume Over-Weighting Trap'
          },
          {
            id: 'p2-m1-l02-q2',
            question: 'What structural factor is far more important than raw volume when evaluating whether to trade an upside breakout?',
            options: [
              { id: 'A', text: 'Clear "room to run" with no immediate higher-timeframe structural supply zones directly above the breakout point' },
              { id: 'B', text: 'Whether the CEO of the company posted on Twitter that morning' },
              { id: 'C', text: 'The color of the trader’s chart background' },
              { id: 'D', text: 'Whether the stock has a high PE ratio' }
            ],
            correctOptionId: 'A',
            explanation: 'Even a legitimate breakout will quickly stall if there is a major structural supply zone (overhead resistance) located just above the entry price, destroying the risk-to-reward ratio.',
            difficulty: 'INTERMEDIATE',
            conceptTested: 'Breakout Structural Context'
          }
        ],
        commonMisconceptions: [
          {
            myth: 'If a breakout candle has 3x average volume, the trade is guaranteed to succeed.',
            reality: 'Volume is effort, not guaranteed progress. High volume with a long upper wick or immediately into daily resistance often signals exhaustion absorption.',
            whyItMatters: 'Context and structural room-to-run always supersede raw volume.'
          }
        ],
        masteryEvidence: {
          requiredMcqScorePercent: 100,
          practicalDemonstration: 'Rate breakout confidence accurately across 5 scenarios where volume and context conflict.'
        },
        skillIds: ['breakout_identification', 'market_structure'],
        weaknessSignals: ['Volume Over-Weighting', 'Ignoring Overhead Resistance']
      },
      {
        lessonId: 'p2-m1-l03',
        moduleId: 'p2-m1',
        pillarId: 'pillar-2',
        orderIndex: 3,
        title: 'Reversal Formations: Head & Shoulders, Double Tops & Bottoms',
        purpose: 'Identify major structural reversal formations and calculate neckline invalidation levels.',
        objectives: [
          'Recognize Head and Shoulders (H&S) and Inverse Head and Shoulders patterns',
          'Identify Double Tops (M-patterns) and Double Bottoms (W-patterns)',
          'Trade neckline breaks and retests with objective measured targets'
        ],
        concepts: ['Head and Shoulders', 'Neckline Invalidation', 'Double Top/Bottom', 'Volume Divergence on Shoulders'],
        prerequisites: ['p2-m1-l02'],
        difficulty: 'INTERMEDIATE',
        estimatedTimeMinutes: 25,
        sourceInfluence: 'John J. Murphy — Major reversal patterns, neckline criteria, and measured move objectives',
        lessonContent: {
          learningObjective: 'Identify classical reversal patterns and execute on validated neckline confirmation.',
          whyThisMatters: 'Reversal formations mark the transition from an old trend to a new trend. Early recognition prevents staying long in a collapsing market.',
          simpleExplanation: 'A Head and Shoulders pattern shows buyers trying three times to push higher. The middle peak (head) is highest, but the right shoulder fails to reach it, showing buyers are exhausted.',
          technicalExplanation: 'The pattern consists of Left Shoulder (peak on high volume), Head (higher peak on moderate volume), and Right Shoulder (lower peak on noticeably lighter volume). The neckline connects the intervening troughs; a decisive close below confirms reversal.',
          visualExampleTitle: 'Classic Head & Shoulders Top with Measured Move',
          visualExampleDescription: 'Left Shoulder (₹100) -> Head (₹110) -> Right Shoulder (₹102). Neckline at ₹92. Breakout target: ₹92 - (₹110 - ₹92) = ₹74.',
          realWorldScenario: {
            headline: 'The Premature Head & Shoulders Short',
            context: 'Trader spots price forming what looks like a right shoulder and shorts immediately before neckline breaks.',
            decisionPoint: 'Price bounces and blasts through the head to all-time highs.',
            takeaway: 'A pattern does not exist until its confirmation trigger (neckline break) is broken on a closing basis. Never anticipate reversals prematurely.'
          },
          guidedPracticeInstruction: 'Trace the neckline on a historical Head & Shoulders top and calculate the measured downward target.',
          applicationExercise: 'Wait for a confirmed neckline break and subsequent retest before entering a reversal position.',
          masteryCheckSummary: 'Explain why the right shoulder must exhibit lower volume than the head.'
        },
        activityType: 'INTERACTIVE_VISUAL',
        mcqs: [
          {
            id: 'p2-m1-l03-q1',
            question: 'What is the required confirmation signal that officially validates a Head and Shoulders reversal pattern under classical technical analysis?',
            options: [
              { id: 'A', text: 'A decisive price break and close below the horizontal or upward-sloping neckline connecting the two troughs' },
              { id: 'B', text: 'When the right shoulder first touches the 20 EMA' },
              { id: 'C', text: 'When RSI reaches 50' },
              { id: 'D', text: 'When the market opens on a Monday morning' }
            ],
            correctOptionId: 'A',
            explanation: 'Until the neckline is decisively broken on a closing basis, the formation is merely a potential pattern; anticipating the break before it occurs frequently leads to getting caught in trend continuations.',
            difficulty: 'INTERMEDIATE',
            conceptTested: 'Neckline Confirmation'
          },
          {
            id: 'p2-m1-l03-q2',
            question: 'How does volume typically behave across the three peaks of a classical, high-reliability Head and Shoulders top?',
            options: [
              { id: 'A', text: 'Volume is highest on the Left Shoulder, diminishes on the Head, and contracts significantly on the Right Shoulder' },
              { id: 'B', text: 'Volume is zero on the left shoulder and 100% on the right shoulder' },
              { id: 'C', text: 'Volume must be identical across all three peaks' },
              { id: 'D', text: 'Volume has zero correlation with reversal formations' }
            ],
            correctOptionId: 'A',
            explanation: 'Diminishing volume as prices push higher into the head and right shoulder reflects waning institutional buyer participation, providing strong evidence of underlying momentum divergence.',
            difficulty: 'INTERMEDIATE',
            conceptTested: 'H&S Volume Progression'
          }
        ],
        commonMisconceptions: [
          {
            myth: 'You should short as soon as the right shoulder starts turning down.',
            reality: 'Anticipating patterns before the neckline breaks produces a low win-rate because healthy trends frequently make nominal higher highs without breaking down.',
            whyItMatters: 'Wait for the neckline confirmation.'
          }
        ],
        masteryEvidence: {
          requiredMcqScorePercent: 100,
          practicalDemonstration: 'Identify a confirmed Double Bottom and measure the exact target projection.'
        },
        skillIds: ['pattern_recognition', 'market_structure'],
        weaknessSignals: ['Premature Reversal Anticipation', 'Ignoring Neckline Triggers']
      },
      {
        lessonId: 'p2-m1-l04',
        moduleId: 'p2-m1',
        pillarId: 'pillar-2',
        orderIndex: 4,
        title: 'Retest Discipline: The Breakout-Retest Setup',
        purpose: 'Master the breakout-retest entry model to enter established trends with tight risk rather than chasing breakout momentum.',
        objectives: [
          'Differentiate between an immediate breakout chase and a patient retest entry',
          'Identify the 3 criteria of a high-quality retest: Volume dry-up, rejection wick, and structural hold',
          'Formulate precise stop-loss placement below the retest pivot'
        ],
        concepts: ['Breakout-Retest Model', 'Role Reversal Verification', 'Retest Invalidation Stop'],
        prerequisites: ['p2-m1-l03'],
        difficulty: 'INTERMEDIATE',
        estimatedTimeMinutes: 20,
        sourceInfluence: 'John J. Murphy — Testing former resistance as support; the optimal risk-to-reward entry',
        lessonContent: {
          learningObjective: 'Execute the breakout-retest setup with asymmetric risk-to-reward ratios exceeding 1:2.5.',
          whyThisMatters: 'Buying the initial breakout bar forces you to place your stop-loss far below the pre-breakout base. Waiting for a retest allows a much tighter, structurally protected stop.',
          simpleExplanation: 'Instead of leaping onto a moving train as it speeds out of the station, wait for it to slow down at the first junction to let passengers on.',
          technicalExplanation: 'After breaking resistance, price naturally pulls back as short-term scalpers take profits. If former resistance holds and prints a bullish rejection candle with contracting volume, it confirms that supply has transitioned to demand.',
          visualExampleTitle: 'Breakout-Retest Entry Architecture',
          visualExampleDescription: 'Breakout above ₹500 -> Pullback to ₹501 -> Rejection hammer candle formed -> Enter at ₹503 with stop at ₹498 (5 pt risk) vs Target ₹515 (12 pt reward).',
          realWorldScenario: {
            headline: 'Chasing vs Retest: A Math Comparison',
            context: 'Trader A buys the breakout candle at ₹510 with stop below base at ₹490 (Risk ₹20).',
            decisionPoint: 'Trader B waits for pullback to ₹500, enters at ₹502 with stop at ₹497 (Risk ₹5).',
            takeaway: 'Both trade the same stock to ₹525 target. Trader A made 0.75R. Trader B made 4.6R with 1/4 the capital at risk. Retests generate asymmetric edge.'
          },
          guidedPracticeInstruction: 'Identify the retest level on a historical breakout and mark the exact entry trigger bar.',
          applicationExercise: 'Execute 3 breakout-retest setups in Chart Training, comparing fill quality and R:R.',
          masteryCheckSummary: 'Explain why retests provide superior risk-to-reward ratios compared to initial breakout chasing.'
        },
        activityType: 'INTERACTIVE_VISUAL',
        chartTrainingConfig: {
          scenarioId: 'sc_breakout_retest',
          title: 'Breakout Retest Trade Execution',
          prompt: 'Resistance at ₹2,500 was broken. Price has pulled back and formed a bullish hammer on declining volume. Decide action.',
          idealAction: 'BUY',
          reasoningCriteria: ['Retest confirmed former resistance as support', 'Contracting pullback volume', 'Stop placed below retest wick low']
        },
        mcqs: [
          {
            id: 'p2-m1-l04-q1',
            question: 'Why does waiting for a confirmed retest of a broken resistance level frequently offer a superior trade setup compared to chasing the initial breakout bar?',
            options: [
              { id: 'A', text: 'It allows for a significantly tighter, structurally defined stop-loss just below the retest swing low, resulting in a much higher asymmetric Risk-to-Reward ratio' },
              { id: 'B', text: 'Because retests guarantee a 100% win rate' },
              { id: 'C', text: 'The broker waives all commission fees on retest trades' },
              { id: 'D', text: 'Because retests only take 10 seconds to execute' }
            ],
            correctOptionId: 'A',
            explanation: 'Entering on the retest moves your entry price much closer to the invalidation point. Because the stop distance is compact, your potential R-multiple expands dramatically for the same target price.',
            difficulty: 'INTERMEDIATE',
            conceptTested: 'Retest Asymmetric R:R'
          },
          {
            id: 'p2-m1-l04-q2',
            question: 'What is the proper action if a stock breaks out above resistance, but the subsequent "retest" slices deeply back through the resistance level on heavy expanding volume?',
            options: [
              { id: 'A', text: 'Cancel the setup — the structural failure to hold the retest level confirms a failed breakout (bull trap)' },
              { id: 'B', text: 'Double your buy order because the price is now cheaper' },
              { id: 'C', text: 'Assume the chart is malfunctioning and place a market buy' },
              { id: 'D', text: 'Hold the stock indefinitely until it returns to breakeven' }
            ],
            correctOptionId: 'A',
            explanation: 'A valid retest must respect former resistance as support. Slicing through on heavy volume proves sellers remain in control and the breakout was a trap; disciplined traders immediately invalidate the long thesis.',
            difficulty: 'INTERMEDIATE',
            conceptTested: 'Retest Failure Recognition'
          }
        ],
        commonMisconceptions: [
          {
            myth: 'Every breakout will give you a retest, so you will never miss a move.',
            reality: 'Hyper-powerful breakouts sometimes run without retesting. Accepting that you will miss some moves is the price of demanding high-quality risk-reward setups.',
            whyItMatters: 'Do not chase runners just because they didn’t offer a retest.'
          }
        ],
        masteryEvidence: {
          requiredMcqScorePercent: 100,
          practicalDemonstration: 'Demonstrate retest discipline across 5 historical chart scenarios.'
        },
        skillIds: ['breakout_identification', 'entry_selection', 'retest_identification'],
        weaknessSignals: ['Chasing Initial Bars', 'Impatience with Retests']
      }
    ]
  },
  {
    moduleId: 'p2-m2',
    pillarId: 'pillar-2',
    orderIndex: 2,
    title: 'P2-M2 — Moving-Average Systems',
    subtitle: 'Dual & Triple Systems, Golden/Death Crosses, Dynamic Trailing',
    overview: 'Design rules-based moving average systems using 20, 50, and 200 EMAs. Master trend-following mechanics, optimize crossover filters, and trail stops dynamically.',
    lessonsCount: 3,
    estimatedHours: 2.0,
    lessons: [
      {
        lessonId: 'p2-m2-l01',
        moduleId: 'p2-m2',
        pillarId: 'pillar-2',
        orderIndex: 1,
        title: 'Dual & Triple EMA Systems (20, 50, 200 EMA)',
        purpose: 'Construct an objective trend regime filter combining short, medium, and long-term moving averages.',
        objectives: [
          'Use the 200 EMA as the macro institutional bull/bear regime filter',
          'Use the 20 and 50 EMA spread to measure intermediate trend momentum',
          'Eliminate conflicting trades by trading strictly in alignment with the 20/50/200 EMA stack'
        ],
        concepts: ['Triple Moving Average Stack', '200 EMA Macro Regime', 'Trend Alignment Criteria'],
        prerequisites: ['p2-m1-l04'],
        difficulty: 'INTERMEDIATE',
        estimatedTimeMinutes: 25,
        sourceInfluence: 'John J. Murphy — Moving average combinations, dual crossovers, and trend filtering',
        lessonContent: {
          learningObjective: 'Formulate an objective trend alignment rule using the 20/50/200 EMA stack.',
          whyThisMatters: 'Trading long when price is below a falling 200 EMA puts you in direct opposition to institutional pension fund models.',
          simpleExplanation: 'Think of the 200 EMA as the tide, the 50 EMA as the wave, and the 20 EMA as the ripple. You only want to surf when all three are pointing in the same direction.',
          technicalExplanation: 'Full bullish alignment: Price > 20 EMA > 50 EMA > 200 EMA, with all three curves sloping upward. This filter immediately eliminates over 70% of low-conviction counter-trend trades.',
          visualExampleTitle: 'Bullish Stack vs Bearish Compression',
          visualExampleDescription: 'Clean fan: 20 EMA (top) > 50 EMA (middle) > 200 EMA (bottom). Expansion of the fan reflects accelerating momentum.',
          realWorldScenario: {
            headline: 'The 200 EMA Ceiling Defense',
            context: 'Stock in a 1-year bear market rallies 15% and approaches the descending 200 EMA.',
            decisionPoint: 'Retail traders buy because of the fast rally.',
            takeaway: 'Institutions use the 200 EMA test to initiate fresh short positions. Stock crashes 25%. Respect the macro filter.'
          },
          guidedPracticeInstruction: 'Add the 20, 50, and 200 EMAs to your chart. Identify the historical point where full bullish alignment occurred.',
          applicationExercise: 'Filter all watchlists to only consider stocks trading above their upward-sloping 200 EMA.',
          masteryCheckSummary: 'Explain why the 200 EMA is considered the benchmark of institutional trend health.'
        },
        activityType: 'INTERACTIVE_VISUAL',
        mcqs: [
          {
            id: 'p2-m2-l01-q1',
            question: 'What defines a "Full Bullish Alignment" in a triple moving average system using the 20, 50, and 200 EMAs?',
            options: [
              { id: 'A', text: 'Price is above the 20 EMA, the 20 EMA is above the 50 EMA, the 50 EMA is above the 200 EMA, and all three are sloping upward' },
              { id: 'B', text: 'The 200 EMA is crossing above the 20 EMA while price is crashing' },
              { id: 'C', text: 'All three moving averages are completely tangled horizontally' },
              { id: 'D', text: 'Price has fallen 50% below the 200 EMA' }
            ],
            correctOptionId: 'A',
            explanation: 'Full bullish alignment proves that short-term, intermediate-term, and long-term participants are all buying at progressively higher prices, confirming strong systemic trend momentum.',
            difficulty: 'INTERMEDIATE',
            conceptTested: 'Triple EMA Alignment'
          },
          {
            id: 'p2-m2-l01-q2',
            question: 'Why do quantitative hedge funds and mutual funds pay extraordinary attention to the Daily 200 EMA / 200 SMA?',
            options: [
              { id: 'A', text: 'It is the universally accepted benchmark separating long-term secular bull markets from bear markets across global equity institutions' },
              { id: 'B', text: 'It is required by government exchange algorithms' },
              { id: 'C', text: 'It predicts corporate earnings reports with 100% precision' },
              { id: 'D', text: 'It is the only technical indicator permitted under international law' }
            ],
            correctOptionId: 'A',
            explanation: 'The 200-day moving average is the most widely monitored long-term trend indicator in the financial world; institutional capital allocation mandates frequently prohibit buying equities trading below their 200-day average.',
            difficulty: 'INTERMEDIATE',
            conceptTested: '200 EMA Institutional Benchmark'
          }
        ],
        commonMisconceptions: [
          {
            myth: 'You should buy immediately when the 20 EMA crosses the 50 EMA.',
            reality: 'Mechanical crossovers lag significantly and produce continuous whip-saws in non-trending markets. Use moving averages as trend filters, then enter on structural pullbacks.',
            whyItMatters: 'Separate trend direction filters from execution triggers.'
          }
        ],
        masteryEvidence: {
          requiredMcqScorePercent: 100,
          practicalDemonstration: 'Classify 10 chart segments into Bullish Stack, Bearish Stack, or Choppy Range.'
        },
        skillIds: ['indicator_interpretation', 'trend_identification'],
        weaknessSignals: ['Trading Against the 200 EMA', 'Blind Crossover Entries']
      },
      {
        lessonId: 'p2-m2-l02',
        moduleId: 'p2-m2',
        pillarId: 'pillar-2',
        orderIndex: 2,
        title: 'Golden Cross & Death Cross: Contextual Filtering',
        purpose: 'Separate the popular media hype of Golden/Death Crosses from actual statistical edge through contextual filtering.',
        objectives: [
          'Understand the definition of a Golden Cross (50 EMA crosses above 200 EMA) and Death Cross',
          'Evaluate the statistical lag of the crossover on daily charts',
          'Filter out false crosses in range-bound environments by requiring prior base accumulation'
        ],
        concepts: ['Golden Cross', 'Death Cross', 'Lagging Indicator Dynamics', 'Prior Base Filter'],
        prerequisites: ['p2-m2-l01'],
        difficulty: 'INTERMEDIATE',
        estimatedTimeMinutes: 20,
        sourceInfluence: 'John J. Murphy — Long-term trend indicators, moving average crossover systems, and lagging nature',
        lessonContent: {
          learningObjective: 'Assess whether a Golden Cross offers actionable trading edge or represents a late, exhausted signal.',
          whyThisMatters: 'Financial news networks hype "Golden Crosses" after a stock has already rallied 40% off its lows, often right before a 10% corrective pullback.',
          simpleExplanation: 'A Golden Cross is an announcement that the trend has been up for several months. It is not an early warning system; it is a late confirmation certificate.',
          technicalExplanation: 'The 50/200 crossover suffers from significant mathematical lag. Buying immediately on the crossover bar frequently results in poor risk-reward. The proper strategy is to wait for the first multi-week pullback to the 50 EMA following the cross.',
          visualExampleTitle: 'Golden Cross Followed by First Pullback Test',
          visualExampleDescription: 'Cross occurs at ₹500 after a 30% rally -> Price pulls back to test 50 EMA at ₹480 -> Enters long on rejection hammer.',
          realWorldScenario: {
            headline: 'The Post-News Golden Cross Trap',
            context: 'Stock forms a Golden Cross; retail traders rush to buy at market open.',
            decisionPoint: 'RSI is at 78 and price is 15% above the 50 EMA.',
            takeaway: 'Stock pulls back 8% to digest gains, stopping out all late buyers before resuming its multi-month bull run. Buy the post-cross pullback, not the cross itself.'
          },
          guidedPracticeInstruction: 'Locate the last Golden Cross on NIFTY 50 and measure how much the index had already gained before the cross occurred.',
          applicationExercise: 'Formulate a rule that requires waiting for a test of the 50 EMA before entering a Golden Cross setup.',
          masteryCheckSummary: 'Explain why buying on the exact bar of a Golden Cross often leads to immediate drawdown.'
        },
        activityType: 'INTERACTIVE_VISUAL',
        mcqs: [
          {
            id: 'p2-m2-l02-q1',
            question: 'Why does buying a stock on the exact day a "Golden Cross" (50 MA crossing above 200 MA) occurs frequently result in an immediate temporary loss?',
            options: [
              { id: 'A', text: 'Because of the mathematical lag inherent in 50 and 200-period averages, the stock has already rallied substantially and is often short-term overextended and due for a pullback' },
              { id: 'B', text: 'Because Golden Crosses indicate that the company has gone bankrupt' },
              { id: 'C', text: 'The exchange automatically places a short hedge against all buyers on crossover days' },
              { id: 'D', text: 'Moving averages invert their formulas after 200 days' }
            ],
            correctOptionId: 'A',
            explanation: 'A 50/200 crossover requires substantial prior price advance to shift the slopes; by the time the cross occurs, short-term momentum is often exhausted, making an immediate pullback highly probable.',
            difficulty: 'INTERMEDIATE',
            conceptTested: 'Crossover Lag'
          },
          {
            id: 'p2-m2-l02-q2',
            question: 'What is the professional method for trading a confirmed Golden Cross setup?',
            options: [
              { id: 'A', text: 'Acknowledge the long-term bullish regime change, but wait patiently for the first orderly pullback toward the 50 EMA or key horizontal support before executing' },
              { id: 'B', text: 'Buy with 5x leverage at market open on the crossover day' },
              { id: 'C', text: 'Short the stock with maximum size' },
              { id: 'D', text: 'Ignore price action and sell all shares immediately' }
            ],
            correctOptionId: 'A',
            explanation: 'The crossover confirms macro regime transition; the disciplined trader waits for price to mean-revert to structural value (the 50 EMA) to obtain a favorable entry and compact stop-loss.',
            difficulty: 'INTERMEDIATE',
            conceptTested: 'Post-Crossover Pullback Trading'
          }
        ],
        commonMisconceptions: [
          {
            myth: 'A Golden Cross guarantees that a stock will not experience a severe drop for at least a year.',
            reality: 'In whipsaw sideways markets, Golden Crosses and Death Crosses can alternate every two months, causing repeated losses to trend followers.',
            whyItMatters: 'Always require market structure alignment before trading crossovers.'
          }
        ],
        masteryEvidence: {
          requiredMcqScorePercent: 100,
          practicalDemonstration: 'Identify a historical Golden Cross and demonstrate the post-cross pullback entry.'
        },
        skillIds: ['indicator_interpretation', 'trend_identification'],
        weaknessSignals: ['Crossover Chasing', 'Ignoring Indicator Lag']
      },
      {
        lessonId: 'p2-m2-l03',
        moduleId: 'p2-m2',
        pillarId: 'pillar-2',
        orderIndex: 3,
        title: 'Dynamic Trailing Stops with the 20 EMA',
        purpose: 'Use the 20 EMA as an objective trailing stop to extract large R-multiples from strong trending moves.',
        objectives: [
          'Trail stop-loss orders behind the rising 20 EMA on a closing basis',
          'Avoid premature profit-taking caused by normal intraday noise',
          'Execute trade exits when price decisively closes below the 20 EMA'
        ],
        concepts: ['Dynamic Trailing Stop', '20 EMA Close Rule', 'R-Multiple Expansion', 'Premature Exit Mitigation'],
        prerequisites: ['p2-m2-l02'],
        difficulty: 'INTERMEDIATE',
        estimatedTimeMinutes: 20,
        sourceInfluence: 'John J. Murphy — Trailing stops in trending systems and riding major trends to completion',
        lessonContent: {
          learningObjective: 'Ride trending moves to their full potential using the 20 EMA as an objective exit mechanism.',
          whyThisMatters: 'Beginner traders cut their winners at +1R out of fear of losing paper profits, missing out on massive +5R trend runs.',
          simpleExplanation: 'Instead of guessing where the top will be, let the market tell you when it’s over. As long as price closes above the 20 EMA, you stay in the trade.',
          technicalExplanation: 'In strong trending regimes, the 20 EMA acts as dynamic support. A trailing stop rule: "Exit position on the next bar open following a confirmed candle close below the 20 EMA." This protects gains while letting winners run.',
          visualExampleTitle: 'Riding a +5.2R Trend with 20 EMA Trailing Stop',
          visualExampleDescription: 'Long entry at ₹1,000 -> Price touches 20 EMA 4 times without closing below -> Finally closes below at ₹1,260. Total gain: +26% (5.2R).',
          realWorldScenario: {
            headline: 'The Fearful +1R Exit Mistake',
            context: 'Trader buys breakout at ₹200 with stop at ₹190 (₹10 risk).',
            decisionPoint: 'Price hits ₹212 (+1.2R). Trader panics and takes profits.',
            takeaway: 'Stock trends continuously above its 20 EMA for 3 months to reach ₹380 (+18R). Using a 20 EMA trailing rule would have captured over ₹150 of the move.'
          },
          guidedPracticeInstruction: 'Trace a historical trend and simulate adjusting your stop beneath the 20 EMA bar by bar.',
          applicationExercise: 'Implement the 20 EMA trailing exit rule on your next Paper Trading swing trade.',
          masteryCheckSummary: 'Explain why a closing basis rule prevents being wicked out by intraday volatility.'
        },
        activityType: 'INTERACTIVE_VISUAL',
        mcqs: [
          {
            id: 'p2-m2-l03-q1',
            question: 'Why is requiring a candle to "close" below the 20 EMA superior to setting a strict touch-based stop exactly at the moving average line?',
            options: [
              { id: 'A', text: 'Intraday volatility wicks frequently dip momentarily below the moving average before recovering by the close; requiring a close prevents getting shaken out by noise' },
              { id: 'B', text: 'Brokers do not allow market orders during candle closes' },
              { id: 'C', text: 'Candle closes are calculated with zero transaction tax' },
              { id: 'D', text: 'Moving averages disappear during the middle of a candle' }
            ],
            correctOptionId: 'A',
            explanation: 'Market participants frequently probe below moving averages to sweep stops. A closing-basis rule ensures that you only exit when the balance of power has definitively broken down for that entire timeframe.',
            difficulty: 'INTERMEDIATE',
            conceptTested: 'Closing Basis Exit Rule'
          },
          {
            id: 'p2-m2-l03-q2',
            question: 'What is the primary mathematical objective of utilizing a dynamic trailing stop mechanism in a trend-following trading strategy?',
            options: [
              { id: 'A', text: 'To capture outsized tail-distribution gains (+3R to +10R) on powerful trends while letting profits run without subjective emotional interference' },
              { id: 'B', text: 'To guarantee that 100% of trades end in a profit' },
              { id: 'C', text: 'To eliminate all brokerage and exchange fees' },
              { id: 'D', text: 'To predict the exact peak of every market cycle' }
            ],
            correctOptionId: 'A',
            explanation: 'Trend-following profitability relies on positive skewness: capturing large multi-R wins that easily compensate for small, controlled 1R losses. Dynamic trailing stops keep you in the position until trend invalidation.',
            difficulty: 'INTERMEDIATE',
            conceptTested: 'Trailing Stop Skewness'
          }
        ],
        commonMisconceptions: [
          {
            myth: 'You should always take profits at exactly a fixed 1:2 R:R target.',
            reality: 'Fixed targets cap your upside. In powerful momentum trends, trailing stops allow trades to expand to +4R, +6R, or +10R, dramatically boosting overall expectancy.',
            whyItMatters: 'Never cap strong trends prematurely.'
          }
        ],
        masteryEvidence: {
          requiredMcqScorePercent: 100,
          practicalDemonstration: 'Demonstrate dynamic 20 EMA trailing across a full trend run in Chart Training.'
        },
        skillIds: ['trade_management', 'indicator_interpretation'],
        weaknessSignals: ['Premature Profit Taking', 'Fixed-Target Rigidity']
      }
    ]
  },
  {
    moduleId: 'p2-m3',
    pillarId: 'pillar-2',
    orderIndex: 3,
    title: 'P2-M3 — Momentum & Oscillators II',
    subtitle: 'MACD Signal/Histogram, Hidden Divergence, Bollinger Bands & Volatility Squeeze',
    overview: 'Deploy advanced oscillator analytics. Master MACD zero-line transitions, distinguish regular from hidden continuation divergence, and trade Bollinger Band volatility squeezes.',
    lessonsCount: 4,
    estimatedHours: 2.5,
    lessons: [
      {
        lessonId: 'p2-m3-l01',
        moduleId: 'p2-m3',
        pillarId: 'pillar-2',
        orderIndex: 1,
        title: 'MACD: Line, Signal, & The Histogram Velocity Engine',
        purpose: 'Deconstruct the MACD formula to read market velocity and acceleration through the histogram.',
        objectives: [
          'Understand how the MACD line (12 EMA - 26 EMA) measures momentum spread',
          'Use the Signal Line (9 EMA of MACD) to confirm momentum shifts',
          'Read MACD Histogram expansion and contraction as a leading indicator of momentum change'
        ],
        concepts: ['MACD Formula', 'Signal Line Crossover', 'Histogram Velocity', 'Zero-Line Transition'],
        prerequisites: ['p2-m2-l03'],
        difficulty: 'INTERMEDIATE',
        estimatedTimeMinutes: 25,
        sourceInfluence: 'John J. Murphy & Gerald Appel — MACD construction, signal line crossovers, and histogram divergence',
        lessonContent: {
          learningObjective: 'Use the MACD Histogram to identify momentum deceleration before price turns.',
          whyThisMatters: 'The MACD Histogram is a derivative of price momentum. It turns toward zero well before a moving average crossover occurs, providing an early alert.',
          simpleExplanation: 'The MACD line shows the gap between short-term and medium-term speed. The histogram shows whether that gap is growing wider (accelerating) or shrinking (decelerating).',
          technicalExplanation: 'MACD Line = 12 EMA - 26 EMA. Signal Line = 9 EMA of MACD Line. Histogram = MACD Line - Signal Line. When the histogram shrinks toward zero while price is rising, upward velocity is decelerating.',
          visualExampleTitle: 'MACD Histogram Peak Divergence',
          visualExampleDescription: 'Price makes new high -> MACD Histogram peak is 40% lower than prior peak, warning of exhaustion.',
          realWorldScenario: {
            headline: 'The MACD Histogram Early Warning',
            context: 'NIFTY pushes to a new intraday high at 2:00 PM.',
            decisionPoint: 'Trader notices the MACD Histogram has printed 3 consecutive contracting bars and turned downward.',
            takeaway: 'Trader tightens stop-loss. Price reverses 20 minutes later. The histogram provided early warning before price broke structure.'
          },
          guidedPracticeInstruction: 'Compare the peak heights of the MACD Histogram across two successive price swings.',
          applicationExercise: 'Do not enter fresh breakout trades when the MACD Histogram is declining toward zero.',
          masteryCheckSummary: 'Explain why the MACD Histogram acts as a leading indicator relative to moving average crossovers.'
        },
        activityType: 'INTERACTIVE_VISUAL',
        mcqs: [
          {
            id: 'p2-m3-l01-q1',
            question: 'What mathematical relationship does the MACD Histogram represent on a technical chart?',
            options: [
              { id: 'A', text: 'The mathematical difference (distance) between the MACD Line and its 9-period Signal Line' },
              { id: 'B', text: 'The total trading volume divided by open interest' },
              { id: 'C', text: 'The closing price multiplied by daily turnover' },
              { id: 'D', text: 'The exact percentage probability that the next candle will be green' }
            ],
            correctOptionId: 'A',
            explanation: 'The histogram simply plots (MACD Line - Signal Line). When the histogram expands, the MACD line is pulling away from its signal line (acceleration); when it shrinks, momentum is decelerating.',
            difficulty: 'INTERMEDIATE',
            conceptTested: 'MACD Histogram Math'
          },
          {
            id: 'p2-m3-l01-q2',
            question: 'What occurs when the MACD Line crosses above the Zero Line from below?',
            options: [
              { id: 'A', text: 'The 12-period EMA has crossed above the 26-period EMA, confirming that shorter-term moving average momentum has turned positive' },
              { id: 'B', text: 'The stock has reached infinite momentum and cannot decline' },
              { id: 'C', text: 'The exchange must halt trading for 15 minutes' },
              { id: 'D', text: 'All open short orders are automatically liquidated' }
            ],
            correctOptionId: 'A',
            explanation: 'Because MACD = (12 EMA - 26 EMA), crossing zero is the exact mathematical equivalent of the 12 EMA crossing the 26 EMA, confirming a shift into bullish medium-term momentum.',
            difficulty: 'INTERMEDIATE',
            conceptTested: 'MACD Zero-Line Crossover'
          }
        ],
        commonMisconceptions: [
          {
            myth: 'You should buy every time the MACD line crosses above the signal line.',
            reality: 'Below the zero line in a strong downtrend, bullish MACD crossovers are weak counter-trend ripples that frequently fail. Only buy bullish crossovers when aligned with higher timeframe structure.',
            whyItMatters: 'Filter MACD signals through the zero line and macro trend.'
          }
        ],
        masteryEvidence: {
          requiredMcqScorePercent: 100,
          practicalDemonstration: 'Identify momentum deceleration using the MACD Histogram on 5 chart setups.'
        },
        skillIds: ['indicator_interpretation', 'trend_identification'],
        weaknessSignals: ['Mechanical MACD Crossover Trading', 'Ignoring Zero-Line Context']
      },
      {
        lessonId: 'p2-m3-l02',
        moduleId: 'p2-m3',
        pillarId: 'pillar-2',
        orderIndex: 2,
        title: 'Hidden Divergence: The Trend Continuation Secret',
        purpose: 'Distinguish between Regular Divergence (reversals) and Hidden Divergence (powerful trend continuation).',
        objectives: [
          'Identify Hidden Bullish Divergence (Price makes Higher Low, Oscillator makes Lower Low)',
          'Identify Hidden Bearish Divergence (Price makes Lower High, Oscillator makes Higher High)',
          'Trade with dominant institutional momentum by executing hidden divergence pullbacks'
        ],
        concepts: ['Hidden Bullish Divergence', 'Hidden Bearish Divergence', 'Trend Continuation Signal', 'Oscillator Reset'],
        prerequisites: ['p2-m3-l01'],
        difficulty: 'INTERMEDIATE',
        estimatedTimeMinutes: 25,
        sourceInfluence: 'John J. Murphy — Divergence classifications, continuation patterns, and oscillator dynamics',
        lessonContent: {
          learningObjective: 'Identify Hidden Bullish Divergence as high-conviction confirmation that a pullback has ended.',
          whyThisMatters: 'Most retail traders only know regular divergence (which bets against the trend). Hidden divergence lets you trade WITH the trend at optimal pullback prices.',
          simpleExplanation: 'Hidden divergence happens when the oscillator completely resets to an oversold level, but price refuses to drop below its prior low. That proves underlying buyer strength!',
          technicalExplanation: 'In an uptrend: Price prints a Higher Low (HL), but RSI/MACD prints a Lower Low (LL). The indicator spent tremendous energy resetting, yet price barely pulled back. This signals explosive continuation potential.',
          visualExampleTitle: 'Hidden Bullish Divergence Continuation',
          visualExampleDescription: 'Price HL (₹500 -> ₹510) | RSI LL (RSI 38 -> RSI 32). Market structure remains bullish while oscillator resets.',
          realWorldScenario: {
            headline: 'The Hidden Divergence Springboard',
            context: 'Stock in strong uptrend pulls back for 4 days. Retail traders assume trend is over.',
            decisionPoint: 'Price holds well above prior swing low, but RSI dips deeper than during the previous pullback.',
            takeaway: 'Hidden Bullish Divergence confirmed. Stock launches into a new 15% advance within 3 days. Trend continuation.'
          },
          guidedPracticeInstruction: 'Compare price swing lows against oscillator swing lows on the practice chart to spot hidden divergence.',
          applicationExercise: 'Formulate an entry upon confirmation of a bullish rejection candle at a hidden divergence point.',
          masteryCheckSummary: 'Differentiate the geometry of regular divergence vs hidden divergence.'
        },
        activityType: 'INTERACTIVE_VISUAL',
        mcqs: [
          {
            id: 'p2-m3-l02-q1',
            question: 'What specific price and oscillator geometry defines a "Hidden Bullish Divergence"?',
            options: [
              { id: 'A', text: 'Price prints a Higher Low (HL) while the oscillator prints a Lower Low (LL)' },
              { id: 'B', text: 'Price prints a Lower Low while the oscillator prints a Higher Low' },
              { id: 'C', text: 'Both price and oscillator make identical higher highs' },
              { id: 'D', text: 'The oscillator drops to zero while price doubles' }
            ],
            correctOptionId: 'A',
            explanation: 'Hidden bullish divergence demonstrates that the market spent substantial indicator momentum to the downside, yet price structural support held firm and formed a Higher Low, confirming strong trend continuation pressure.',
            difficulty: 'INTERMEDIATE',
            conceptTested: 'Hidden Bullish Divergence Definition'
          },
          {
            id: 'p2-m3-l02-q2',
            question: 'Unlike Regular Divergence which signals a potential trend reversal, what does Hidden Divergence signal to a systematic trader?',
            options: [
              { id: 'A', text: 'Strong probability of trend continuation in the direction of the dominant prevailing trend' },
              { id: 'B', text: 'An immediate market crash of at least 30%' },
              { id: 'C', text: 'That all technical indicators have stopped updating' },
              { id: 'D', text: 'A guaranteed sideways range for the next 6 months' }
            ],
            correctOptionId: 'A',
            explanation: 'Hidden divergence is fundamentally a trend continuation setup. It identifies when a temporary counter-trend correction has completed its cycle and the main trend is ready to resume.',
            difficulty: 'INTERMEDIATE',
            conceptTested: 'Hidden Divergence Function'
          }
        ],
        commonMisconceptions: [
          {
            myth: 'All divergences mean the trend is reversing and you should enter counter-trend.',
            reality: 'Regular divergence warns of reversal, but Hidden divergence signals continuation. Mixing them up leads to trading directly against powerful institutional momentum.',
            whyItMatters: 'Always verify whether divergence is regular or hidden.'
          }
        ],
        masteryEvidence: {
          requiredMcqScorePercent: 100,
          practicalDemonstration: 'Identify 3 valid hidden divergences on historical trend continuations.'
        },
        skillIds: ['indicator_interpretation', 'trend_identification'],
        weaknessSignals: ['Confusing Divergence Types', 'Counter-Trend Addiction']
      },
      {
        lessonId: 'p2-m3-l03',
        moduleId: 'p2-m3',
        pillarId: 'pillar-2',
        orderIndex: 3,
        title: 'Bollinger Bands & The Volatility Squeeze',
        purpose: 'Use Bollinger Bands to measure volatility contraction and position for explosive expansion breakouts.',
        objectives: [
          'Understand Bollinger Band construction (20 SMA ± 2 Standard Deviations)',
          'Identify the "Squeeze" condition where band width reaches historical lows',
          'Avoid trading inside tight consolidations and position for the subsequent expansion breakout'
        ],
        concepts: ['Bollinger Bands', 'Standard Deviation Bands', 'Volatility Squeeze', 'Band Width Contraction'],
        prerequisites: ['p2-m3-l02'],
        difficulty: 'INTERMEDIATE',
        estimatedTimeMinutes: 25,
        sourceInfluence: 'John J. Murphy & John Bollinger — Volatility bands, band width compression, and explosive expansion breakouts',
        lessonContent: {
          learningObjective: 'Identify volatility squeezes and prepare for explosive directional expansion.',
          whyThisMatters: 'Markets alternate between low volatility and high volatility. Squeezes alert you that a massive trend move is imminent.',
          simpleExplanation: 'Bollinger Bands act like a spring. When bands contract tightly together, the spring is being compressed. When it releases, price explodes outward.',
          technicalExplanation: 'Middle Band = 20 SMA. Upper/Lower Bands = 20 SMA ± (2 × 20-period Standard Deviation). When BandWidth (Upper - Lower) drops to multi-month lows, a Volatility Squeeze is in effect. Directional breakout follows.',
          visualExampleTitle: 'Bollinger Band Squeeze into Expansion',
          visualExampleDescription: 'Bands compress to narrowest width in 40 bars -> Candle closes outside upper band with high volume -> Massive expansion trend follows.',
          realWorldScenario: {
            headline: 'The NIFTY Pre-Budget Volatility Squeeze',
            context: 'For 10 days before union budget, NIFTY compresses into a razor-thin 150-point range with Bollinger Bands pinched.',
            decisionPoint: 'Trader recognizes the squeeze and prepares buy-stop and sell-stop orders above and below the band extremes.',
            takeaway: 'On day 11, price breaks upper band and expands 600 points in 2 days. The squeeze provided clear advance warning of the expansion.'
          },
          guidedPracticeInstruction: 'Inspect Bollinger BandWidth on your chart to find historical squeeze zones.',
          applicationExercise: 'Filter out choppy range trading by refusing to trade mean-reversion when bands are pinched in a squeeze.',
          masteryCheckSummary: 'Explain why volatility contraction is always followed by volatility expansion.'
        },
        activityType: 'INTERACTIVE_VISUAL',
        mcqs: [
          {
            id: 'p2-m3-l03-q1',
            question: 'What is a "Bollinger Band Squeeze" and what market condition does it forecast?',
            options: [
              { id: 'A', text: 'A state of extreme volatility contraction where upper and lower bands narrow to historical lows, forecasting an imminent explosive volatility expansion breakout' },
              { id: 'B', text: 'A situation where the exchange forces all traders to close their positions' },
              { id: 'C', text: 'A proof that the stock will never move again' },
              { id: 'D', text: 'A technical calculation error caused by dividing by zero' }
            ],
            correctOptionId: 'A',
            explanation: 'Market volatility is cyclical, alternating between quiet compression and explosive expansion. When Bollinger Bands contract tightly, it reveals that energy is coiling for a major trend breakout.',
            difficulty: 'INTERMEDIATE',
            conceptTested: 'Volatility Squeeze Mechanics'
          },
          {
            id: 'p2-m3-l03-q2',
            question: 'When price "walks the bands" (repeatedly closing against or outside the upper Bollinger Band during an expansion), what does this indicate?',
            options: [
              { id: 'A', text: 'An exceptionally powerful directional trend is underway; it is NOT an automatic sell signal' },
              { id: 'B', text: 'The stock is broken and will immediately crash 50%' },
              { id: 'C', text: 'You must immediately short the stock with maximum size' },
              { id: 'D', text: 'The moving average formula has inverted' }
            ],
            correctOptionId: 'A',
            explanation: 'In strong trending breakouts, price frequently hugs or pushes outside the upper band for extended periods. Shorting simply because price touches the upper band in an expansion trend is a fatal mistake.',
            difficulty: 'INTERMEDIATE',
            conceptTested: 'Walking the Bands'
          }
        ],
        commonMisconceptions: [
          {
            myth: 'Touching the upper Bollinger Band means the stock is overbought and you should short it.',
            reality: 'In a fresh volatility breakout, touching the upper band indicates strong buying power that often launches a multi-week rally.',
            whyItMatters: 'Do not use bands as mean-reversion barriers during expansion breakouts.'
          }
        ],
        masteryEvidence: {
          requiredMcqScorePercent: 100,
          practicalDemonstration: 'Identify a Bollinger Band Squeeze and predict the subsequent expansion breakout direction.'
        },
        skillIds: ['indicator_interpretation', 'breakout_identification'],
        weaknessSignals: ['Shorting Volatility Breakouts', 'Ignoring Band Compression']
      },
      {
        lessonId: 'p2-m3-l04',
        moduleId: 'p2-m3',
        pillarId: 'pillar-2',
        orderIndex: 4,
        title: 'Synthesizing Indicators: The Confluence Model',
        purpose: 'Combine Price Action, Moving Averages, VWAP, and Momentum Oscillators into a non-redundant confluence scoring model.',
        objectives: [
          'Eliminate multi-collinearity (using 5 indicators that all calculate the same price trend)',
          'Construct a 3-pillar confirmation matrix: Structure + Value/Trend + Momentum/Volume',
          'Calculate an objective Confluence Score before committing capital'
        ],
        concepts: ['Multi-Collinearity Avoidance', 'Non-Redundant Indicators', 'Confluence Score Matrix'],
        prerequisites: ['p2-m3-l03'],
        difficulty: 'INTERMEDIATE',
        estimatedTimeMinutes: 20,
        sourceInfluence: 'John J. Murphy — The importance of multi-tool confirmation and avoiding redundant indicators',
        lessonContent: {
          learningObjective: 'Design a clean, non-redundant indicator workspace with high signal-to-noise ratio.',
          whyThisMatters: 'Putting 10 indicators on a chart creates cognitive overload and conflicting signals, resulting in analysis paralysis.',
          simpleExplanation: 'You don’t need three speedometers in your car. You need one speedometer (momentum), one fuel gauge (volume), and one compass (trend).',
          technicalExplanation: 'Multi-collinearity occurs when using multiple indicators measuring the exact same math (e.g. RSI + Stochastics + Williams %R). A proper confluence stack uses one trend tool (20/50 EMA), one volume tool (VWAP/Volume), and one oscillator (RSI/MACD).',
          visualExampleTitle: 'Clean 3-Indicator Workspace vs Cluttered Indicator Soup',
          visualExampleDescription: 'Left: 8 overlapping oscillators with contradictory signals. Right: Candlesticks + 20 EMA + VWAP + RSI clean confluence.',
          realWorldScenario: {
            headline: 'Analysis Paralysis on the Breakout',
            context: 'Trader has 9 indicators on screen. Breakout occurs with clean structure and volume.',
            decisionPoint: 'Stochastics says Buy, but CCI says Wait, and ADX is neutral.',
            takeaway: 'Trader hesitates and misses a clean 4R move. Strip away redundant indicators and trade clean structural confluence.'
          },
          guidedPracticeInstruction: 'Audit your chart workspace and remove all duplicate or redundant indicators.',
          applicationExercise: 'Evaluate a live setup using the 3-Pillar Confluence Score (Minimum score: 3/3).',
          masteryCheckSummary: 'Explain why having multiple indicators from the same mathematical family reduces decision quality.'
        },
        activityType: 'SCENARIO_DECISION',
        mcqs: [
          {
            id: 'p2-m3-l04-q1',
            question: 'What is "Multi-Collinearity" in technical analysis and why is it detrimental to a trader’s decision process?',
            options: [
              { id: 'A', text: 'Using multiple indicators that all calculate the exact same underlying mathematical price property (e.g. stacking RSI, Stochastics, and Williams %R), creating false confidence and cluttered confusion' },
              { id: 'B', text: 'Using indicators from two different timeframes' },
              { id: 'C', text: 'Trading more than one stock symbol simultaneously' },
              { id: 'D', text: 'Using Japanese candlesticks alongside Western bar charts' }
            ],
            correctOptionId: 'A',
            explanation: 'Stacking indicators that measure the same phenomenon provides zero new information while cluttering the chart and multiplying cognitive fatigue. An effective workspace uses one non-redundant indicator per category.',
            difficulty: 'INTERMEDIATE',
            conceptTested: 'Multi-Collinearity Avoidance'
          },
          {
            id: 'p2-m3-l04-q2',
            question: 'Which of the following represents an optimal, non-redundant technical indicator stack for an intraday equity trader?',
            options: [
              { id: 'A', text: 'Price Action / Structure + 20/50 EMA (Trend) + VWAP (Institutional Volume Benchmark) + RSI (Momentum)' },
              { id: 'B', text: 'RSI + Stochastics + Fast Stochastics + Slow Stochastics + Williams %R' },
              { id: 'C', text: 'SMA 10 + SMA 11 + SMA 12 + SMA 13 + SMA 14 + SMA 15' },
              { id: 'D', text: 'MACD + PPO + Percentage Price Oscillator + MACD Histogram' }
            ],
            correctOptionId: 'A',
            explanation: 'This combination covers the four fundamental, independent pillars of market reality: price structure, trend/value, institutional volume weighting, and momentum, without mathematical redundancy.',
            difficulty: 'INTERMEDIATE',
            conceptTested: 'Optimal Indicator Stack'
          }
        ],
        commonMisconceptions: [
          {
            myth: 'More indicators on your chart equals more accurate predictions.',
            reality: 'More indicators equal more lag, more confusion, and worse execution. The best traders use minimalist charts with pristine price action and one or two confirming filters.',
            whyItMatters: 'Clarity drives fast, disciplined execution.'
          }
        ],
        masteryEvidence: {
          requiredMcqScorePercent: 100,
          practicalDemonstration: 'Demonstrate setup evaluation using a 3-pillar non-redundant confluence model.'
        },
        skillIds: ['indicator_interpretation', 'strategy_adherence'],
        weaknessSignals: ['Chart Clutter', 'Analysis Paralysis']
      }
    ]
  },
  {
    moduleId: 'p2-m4',
    pillarId: 'pillar-2',
    orderIndex: 4,
    title: 'P2-M4 — Multi-Timeframe Confirmation',
    subtitle: 'Triple Screen Alignment, Execution vs Anchor Timeframes, Matrix Alignment',
    overview: 'Align macro tides with micro entry triggers. Master Alexander Elder & John Murphy multi-timeframe systems: Daily (Trend), 15m (Wave), 5m/1m (Execution Trigger).',
    lessonsCount: 3,
    estimatedHours: 2.0,
    lessons: [
      {
        lessonId: 'p2-m4-l01',
        moduleId: 'p2-m4',
        pillarId: 'pillar-2',
        orderIndex: 1,
        title: 'The Factor-of-Five Timeframe Hierarchy',
        purpose: 'Structure your trading screens using the geometric factor-of-five relationship between timeframes.',
        objectives: [
          'Understand the 5:1 ratio between anchor, context, and execution timeframes',
          'Configure 1D (Macro Anchor) -> 1H (Intermediate Wave) -> 15m (Execution) for swing trading',
          'Configure 1H (Macro Anchor) -> 15m (Intermediate Wave) -> 3m/5m (Execution) for intraday trading'
        ],
        concepts: ['Factor-of-Five Ratio', 'Anchor Timeframe', 'Execution Timeframe', 'Fractal Geometry'],
        prerequisites: ['p2-m3-l04'],
        difficulty: 'INTERMEDIATE',
        estimatedTimeMinutes: 20,
        sourceInfluence: 'Alexander Elder & John J. Murphy — The factor-of-five rule in multi-timeframe market analysis',
        lessonContent: {
          learningObjective: 'Establish an objective multi-timeframe hierarchy using the factor-of-five ratio.',
          whyThisMatters: 'Comparing a 1-minute chart directly to a Daily chart is a 375:1 ratio, which creates complete cognitive disconnect. Using a 5:1 ratio provides coherent fractal continuity.',
          simpleExplanation: 'Each timeframe should be roughly 4 to 6 times larger than the previous one: 1 minute -> 5 minutes -> 30 minutes -> 2 hours -> Daily.',
          technicalExplanation: 'The Factor-of-Five rule ensures that each higher timeframe provides enough resolution to see the macro trend without being so far removed that intermediate turning points become invisible.',
          visualExampleTitle: '3-Screen Factor-of-Five Hierarchy',
          visualExampleDescription: 'Anchor Screen (1H): Macro uptrend -> Intermediate Screen (15m): Pullback to 20 EMA -> Execution Screen (3m/5m): Reversal trigger.',
          realWorldScenario: {
            headline: 'The Disconnected Timeframe Confusion',
            context: 'Trader looks at a 1-minute chart and a Daily chart, ignoring all intermediate periods.',
            decisionPoint: 'Trader takes a long based on the 1m chart right into a falling 15m resistance band.',
            takeaway: 'Intermediate timeframes bridge the gap. Respect the factor-of-five progression.'
          },
          guidedPracticeInstruction: 'Set up your workspace with three correlated timeframes respecting the factor-of-five rule.',
          applicationExercise: 'Never take a trade on your execution chart that opposes the trend of your anchor chart.',
          masteryCheckSummary: 'Explain why a factor-of-five ratio creates optical and analytical harmony.'
        },
        activityType: 'INTERACTIVE_VISUAL',
        mcqs: [
          {
            id: 'p2-m4-l01-q1',
            question: 'Under Alexander Elder’s Factor-of-Five rule, if your chosen intraday execution timeframe is the 3-minute or 5-minute chart, what should be your intermediate context timeframe?',
            options: [
              { id: 'A', text: 'The 15-minute or 20-minute chart (approximately a 4x to 5x ratio)' },
              { id: 'B', text: 'The 1-month chart' },
              { id: 'C', text: 'The 10-second tick chart' },
              { id: 'D', text: 'The 52-week yearly chart' }
            ],
            correctOptionId: 'A',
            explanation: 'Multiplying 3m–5m by roughly 4 to 5 yields the 15m–25m timeframe, which provides the proper intermediate wave perspective without losing structural connection to the execution bars.',
            difficulty: 'INTERMEDIATE',
            conceptTested: 'Factor of Five Ratio'
          },
          {
            id: 'p2-m4-l01-q2',
            question: 'What is the primary role of the highest timeframe (the Anchor Screen) in a multi-timeframe trading system?',
            options: [
              { id: 'A', text: 'To establish the non-negotiable directional bias (only take longs in uptrends; only take shorts in downtrends)' },
              { id: 'B', text: 'To provide the exact entry second down to the tick' },
              { id: 'C', text: 'To calculate exchange tax deductions' },
              { id: 'D', text: 'To replace the need for stop-loss orders' }
            ],
            correctOptionId: 'A',
            explanation: 'The anchor screen reveals the dominant institutional trend tide; aligning your trades with this macro direction drastically improves win rates and filters out counter-trend traps.',
            difficulty: 'INTERMEDIATE',
            conceptTested: 'Anchor Timeframe Function'
          }
        ],
        commonMisconceptions: [
          {
            myth: 'You only need to look at one timeframe if you are just a day trader.',
            reality: 'Every single-timeframe trader is blind to higher timeframe levels that can instantly reverse intraday prices. Multi-timeframe analysis is mandatory for all styles.',
            whyItMatters: 'Context protects execution.'
          }
        ],
        masteryEvidence: {
          requiredMcqScorePercent: 100,
          practicalDemonstration: 'Demonstrate anchor and execution timeframe alignment across 5 trade setups.'
        },
        skillIds: ['market_structure', 'trend_identification'],
        weaknessSignals: ['Single-Timeframe Blindness', 'Trading Against the Tide']
      },
      {
        lessonId: 'p2-m4-l02',
        moduleId: 'p2-m4',
        pillarId: 'pillar-2',
        orderIndex: 2,
        title: 'Trading the Pullback Wave into Macro Support',
        purpose: 'Execute high-conviction entries by waiting for lower-timeframe pullback waves to touch higher-timeframe support zones.',
        objectives: [
          'Identify when a lower-timeframe downtrend is merely a healthy pullback on the higher timeframe',
          'Use the execution chart to spot the exact momentum turn at higher timeframe value zones',
          'Tighten risk by placing stops based on lower-timeframe structure while targeting higher-timeframe swings'
        ],
        concepts: ['Pullback Wave Mechanics', 'Lower Timeframe Reversal Trigger', 'Asymmetric Leverage'],
        prerequisites: ['p2-m4-l01'],
        difficulty: 'INTERMEDIATE',
        estimatedTimeMinutes: 25,
        sourceInfluence: 'Alexander Elder — The Triple Screen Trading System: Tide, Wave, and Ripple',
        lessonContent: {
          learningObjective: 'Master entering high-timeframe trends at low-timeframe turning points for maximum R:R.',
          whyThisMatters: 'Buying a Daily uptrend when the 5m chart is also overextended gives a wide stop. Buying when the 5m chart has pulled back to 15m support gives a microscopic stop and massive R:R.',
          simpleExplanation: 'When a strong runner stops to tie their shoelace, they look weak for 10 seconds. That temporary pause is your chance to join them before they sprint again.',
          technicalExplanation: 'Screen 1 (Daily/1H): Upward trend confirms long bias. Screen 2 (15m): Pullback forms Lower Highs and Lower Lows into the rising 20 EMA. Screen 3 (5m): Structure breaks back into a Higher High, triggering entry.',
          visualExampleTitle: 'Multi-Timeframe Entry Cascade',
          visualExampleDescription: '1H shows strong uptrend -> 15m pulls back to 20 EMA -> 5m prints Change of Character (CHoCH) -> Entry triggered with 5m stop.',
          realWorldScenario: {
            headline: 'The Triple Screen Masterclass',
            context: 'Daily NIFTY is in a confirmed bull market. 15m chart pulls back 120 points into daily support.',
            decisionPoint: '5m chart prints a double bottom and breaks its local swing high.',
            takeaway: 'Trader enters with a 25-point stop on the 5m chart, targeting a 150-point move on the Daily chart. Risk: 25 pts. Reward: 150 pts. R:R = 1:6.0.'
          },
          guidedPracticeInstruction: 'Trace the alignment across 1H, 15m, and 5m charts on the practice simulator.',
          applicationExercise: 'Execute a trade where your stop is derived from the 5m chart and your target is derived from the 1H chart.',
          masteryCheckSummary: 'Explain why combining higher timeframe targets with lower timeframe stops creates asymmetric expectancy.'
        },
        activityType: 'INTERACTIVE_VISUAL',
        mcqs: [
          {
            id: 'p2-m4-l02-q1',
            question: 'Under Elder’s Triple Screen framework, what market action should the intermediate "Wave" screen be doing before an entry is triggered in a bullish market?',
            options: [
              { id: 'A', text: 'Pulling back in a temporary counter-trend decline toward value, creating an opportunity to buy at a discount' },
              { id: 'B', text: 'Rallying at an 85-degree parabolic angle to record highs' },
              { id: 'C', text: 'Crashing 80% below the 52-week low' },
              { id: 'D', text: 'Trading with zero volume' }
            ],
            correctOptionId: 'A',
            explanation: 'The intermediate screen must pull back against the macro trend; buying the dip of the intermediate wave allows you to join the macro tide at favorable prices with reduced risk.',
            difficulty: 'INTERMEDIATE',
            conceptTested: 'Intermediate Wave Pullback'
          },
          {
            id: 'p2-m4-l02-q2',
            question: 'Why does placing your stop-loss based on lower-timeframe structural invalidation while setting profit targets on higher-timeframe resistance create extraordinary statistical edge?',
            options: [
              { id: 'A', text: 'The stop distance is small in points, while the potential target is large in points, generating asymmetric R-multiples (+3R to +6R) on winning trades' },
              { id: 'B', text: 'It prevents the exchange from logging your order' },
              { id: 'C', text: 'It guarantees that every trade is a winning trade' },
              { id: 'D', text: 'It allows the trader to use infinite leverage with zero margin' }
            ],
            correctOptionId: 'A',
            explanation: 'This is the core secret of asymmetric risk: by using micro execution to locate structural invalidation, your dollar risk per share is tiny, allowing a substantial R-multiple when macro swings unfold.',
            difficulty: 'INTERMEDIATE',
            conceptTested: 'Multi-Timeframe Asymmetry'
          }
        ],
        commonMisconceptions: [
          {
            myth: 'If the 5m chart is going down, you should never buy.',
            reality: 'If the Daily and 1H charts are in strong uptrends, a 5m downtrend is merely a temporary pullback wave that offers the exact entry opportunity disciplined traders wait for.',
            whyItMatters: 'Context separates pullbacks from reversals.'
          }
        ],
        masteryEvidence: {
          requiredMcqScorePercent: 100,
          practicalDemonstration: 'Identify and execute a 3-screen pullback cascade setup in Chart Training.'
        },
        skillIds: ['market_structure', 'entry_selection', 'risk_management'],
        weaknessSignals: ['Counter-Trend Confusion', 'Chasing Tops Instead of Pullbacks']
      },
      {
        lessonId: 'p2-m4-l03',
        moduleId: 'p2-m4',
        pillarId: 'pillar-2',
        orderIndex: 3,
        title: 'Resolving Timeframe Conflicts: The Dominance Principle',
        purpose: 'Resolve contradictory signals between charts through the iron law of Higher Timeframe Dominance.',
        objectives: [
          'Apply the rule: When timeframes disagree, the higher timeframe ALWAYS wins',
          'Recognize why lower-timeframe buy signals inside higher-timeframe resistance zones fail',
          'Construct a disciplined "No Trade / Wait" rule when structural alignment is ambiguous'
        ],
        concepts: ['Timeframe Dominance Rule', 'Conflict Resolution', 'Ambiguity Avoidance', 'Cash as a Position'],
        prerequisites: ['p2-m4-l02'],
        difficulty: 'INTERMEDIATE',
        estimatedTimeMinutes: 20,
        sourceInfluence: 'John J. Murphy & Alexander Elder — Resolving conflicting technical signals through hierarchical discipline',
        lessonContent: {
          learningObjective: 'Resolve conflicting technical signals and protect capital when timeframes diverge.',
          whyThisMatters: 'When the 5m chart screams "Buy" but the 1H chart screams "Sell at major resistance", taking the trade results in immediate whipsaws.',
          simpleExplanation: 'If a toddler (1m chart) tries to push an Olympic weightlifter (Daily chart), who wins? The weightlifter always wins. Higher timeframes always overpower lower timeframes.',
          technicalExplanation: 'Institutional volume and portfolio capital reside on Daily and 1H charts. A 5m reversal pattern cannot overcome an established 1D supply overhang. When timeframes conflict, the correct response is CASH.',
          visualExampleTitle: 'Timeframe Collision at Major Resistance',
          visualExampleDescription: '5m bullish breakout immediately slammed by descending Daily 50 EMA and prior swing high.',
          realWorldScenario: {
            headline: 'The 5m Bull Trap at Daily Supply',
            context: '5m chart prints a textbook double bottom and bullish MACD crossover.',
            decisionPoint: 'Trader ignores that the Daily chart is in a steep downtrend hitting overhead resistance.',
            takeaway: 'Daily sellers step in with millions of shares. 5m double bottom fails completely. Higher timeframe dominance confirmed.'
          },
          guidedPracticeInstruction: 'Review 3 conflicting chart setups and determine the correct action based on the dominance rule.',
          applicationExercise: 'Enforce a rule: Any trade with conflicting anchor and execution signals must be passed over.',
          masteryCheckSummary: 'State the rule of timeframe dominance and explain why cash is the correct choice during conflict.'
        },
        activityType: 'SCENARIO_DECISION',
        mcqs: [
          {
            id: 'p2-m4-l03-q1',
            question: 'What is the absolute golden rule of technical analysis when a lower execution timeframe (e.g. 5m) presents a buy signal, but the higher anchor timeframe (e.g. Daily) is in a confirmed downtrend at resistance?',
            options: [
              { id: 'A', text: 'The higher timeframe dominates — do not take the long trade because higher timeframe institutional supply will overpower the lower timeframe pattern' },
              { id: 'B', text: 'The lower timeframe always wins because it is faster' },
              { id: 'C', text: 'Flip a coin to decide whether to buy or sell' },
              { id: 'D', text: 'Take the trade with 10x size to push the price higher' }
            ],
            correctOptionId: 'A',
            explanation: 'Higher timeframes represent the commitment of vastly larger pools of institutional capital. Lower timeframe patterns are simply minor fluctuations within the larger macro trend and are routinely crushed when opposing higher timeframe levels.',
            difficulty: 'INTERMEDIATE',
            conceptTested: 'Timeframe Dominance Rule'
          },
          {
            id: 'p2-m4-l03-q2',
            question: 'What should a systematic trader do when intermediate and anchor timeframes are completely contradictory with no clear directional edge?',
            options: [
              { id: 'A', text: 'Step aside into cash and wait for unambiguous structural alignment before risking capital' },
              { id: 'B', text: 'Execute both a buy order and a sell order simultaneously' },
              { id: 'C', text: 'Ask strangers on social media what they think of the stock' },
              { id: 'D', text: 'Trade illiquid penny stocks instead' }
            ],
            correctOptionId: 'A',
            explanation: 'Professional trading is an exercise in selectivity. When signals conflict, your edge drops to coin-toss levels. Sitting in cash preserves mental and financial capital for high-conviction alignments.',
            difficulty: 'INTERMEDIATE',
            conceptTested: 'Patience in Conflict'
          }
        ],
        commonMisconceptions: [
          {
            myth: 'A trader must take a stand and trade even when charts are messy and conflicting.',
            reality: 'The greatest edge in trading is the freedom to choose when to engage. Cash is an active, profitable position during periods of timeframe conflict.',
            whyItMatters: 'Selectivity preserves capital.'
          }
        ],
        masteryEvidence: {
          requiredMcqScorePercent: 100,
          practicalDemonstration: 'Correctly resolve 5 complex multi-timeframe conflict scenarios.'
        },
        skillIds: ['market_structure', 'strategy_adherence'],
        weaknessSignals: ['Forcing Conflicted Trades', 'Ignoring Higher Timeframes']
      }
    ]
  },
  {
    moduleId: 'p2-m5',
    pillarId: 'pillar-2',
    orderIndex: 5,
    title: 'P2-M5 — Advanced Pattern Tools — ELECTIVE',
    subtitle: 'Fibonacci Retracements/Extensions, Measured Moves, Volume Profile Foundations',
    overview: 'Elective advanced module: Master Fibonacci confluence grids (38.2%, 50%, 61.8%), harmonic extensions (127.2%, 161.8%), and Point of Control (POC) volume profiles.',
    lessonsCount: 3,
    estimatedHours: 2.0,
    isElective: true,
    lessons: [
      {
        lessonId: 'p2-m5-l01',
        moduleId: 'p2-m5',
        pillarId: 'pillar-2',
        orderIndex: 1,
        title: 'Fibonacci Retracements: The Golden Ratio in Market Swings',
        purpose: 'Apply Fibonacci retracement grids objectively to locate high-confluence pullback zones.',
        objectives: [
          'Anchor Fibonacci grids correctly from major impulse swing low to swing high',
          'Identify the Golden Pocket (61.8% to 65% retracement zone)',
          'Require structural price confirmation (candle rejection) at Fibonacci levels'
        ],
        concepts: ['Fibonacci Retracement', 'Golden Pocket (61.8% - 65%)', '50% Equilibrium', 'Confluence Stacking'],
        prerequisites: ['p2-m4-l03'],
        difficulty: 'INTERMEDIATE',
        estimatedTimeMinutes: 25,
        sourceInfluence: 'John J. Murphy — Fibonacci ratios, Elliott wave foundations, and mathematical retracements',
        lessonContent: {
          learningObjective: 'Use Fibonacci retracements as confluence filters, never as standalone blind limit order levels.',
          whyThisMatters: 'Placing blind buy orders at the 61.8% level without price action confirmation causes traders to catch falling knives during strong liquidations.',
          simpleExplanation: 'Fibonacci ratios (38.2%, 50%, 61.8%) identify where natural pullbacks tend to stall. Think of 50% as the fair-value equilibrium of the recent impulse.',
          technicalExplanation: 'Fibonacci levels are derived from the mathematical sequence (0, 1, 1, 2, 3, 5, 8...). In market structure, the 61.8% ratio represents the maximum allowable healthy retracement before trend integrity is questioned.',
          visualExampleTitle: 'Fibonacci 61.8% Confluence with Prior Resistance',
          visualExampleDescription: '61.8% Fib retracement aligns perfectly with prior horizontal resistance at ₹2,500. Dual confluence.',
          realWorldScenario: {
            headline: 'The Blind Fibonacci Limit Mistake',
            context: 'Trader places a blind Limit Buy at the 61.8% Fibonacci level of an earnings gapper.',
            decisionPoint: 'A massive institutional block dump slices straight through 61.8% and 78.6% without pausing.',
            takeaway: 'Fibonacci levels are zones of interest. Always wait for candle rejection confirmation before entering.'
          },
          guidedPracticeInstruction: 'Anchor a Fibonacci retracement tool from swing low to swing high on the practice chart.',
          applicationExercise: 'Locate a setup where a Fibonacci level aligns with a moving average or horizontal support zone.',
          masteryCheckSummary: 'Explain why Fibonacci levels must be combined with price action confirmation.'
        },
        activityType: 'INTERACTIVE_VISUAL',
        mcqs: [
          {
            id: 'p2-m5-l01-q1',
            question: 'What is the correct method for anchoring a Fibonacci Retracement grid to measure a pullback in an ongoing uptrend?',
            options: [
              { id: 'A', text: 'From the absolute swing low of the impulse move to the absolute swing high of the impulse move' },
              { id: 'B', text: 'From the top right of your computer monitor to the bottom left' },
              { id: 'C', text: 'Across two random candles in the middle of a range' },
              { id: 'D', text: 'From today’s open to yesterday’s close only' }
            ],
            correctOptionId: 'A',
            explanation: 'Fibonacci retracements measure what percentage of a specific, completed impulse move has been retraced; anchoring from swing low to swing high captures the entire impulse leg accurately.',
            difficulty: 'INTERMEDIATE',
            conceptTested: 'Fibonacci Anchor Construction'
          },
          {
            id: 'p2-m5-l01-q2',
            question: 'Why should a trader never place a blind limit order at the 61.8% Fibonacci level without waiting for price action confirmation?',
            options: [
              { id: 'A', text: 'Fibonacci levels are not brick walls; if selling momentum is strong, price will slice straight through without pausing, resulting in immediate losses' },
              { id: 'B', text: 'Because Fibonacci levels are forbidden by SEBI' },
              { id: 'C', text: 'Because limit orders do not work on Fibonacci levels' },
              { id: 'D', text: 'The exchange algorithm resets the price if it touches 61.8%' }
            ],
            correctOptionId: 'A',
            explanation: 'Fibonacci ratios provide mathematical zones of interest, but they carry zero guarantee of holding. Waiting for a rejection wick or lower-timeframe reversal confirms that real buyers are actually defending the level.',
            difficulty: 'INTERMEDIATE',
            conceptTested: 'Fibonacci Confirmation Rule'
          }
        ],
        commonMisconceptions: [
          {
            myth: 'Fibonacci numbers have mystical power and price always bounces at 61.8%.',
            reality: 'Fibonacci levels work because millions of traders and algorithms monitor the same ratios, creating a self-fulfilling liquidity zone. Without real volume and buyers, they fail easily.',
            whyItMatters: 'Trade actual order flow, not numerology.'
          }
        ],
        masteryEvidence: {
          requiredMcqScorePercent: 100,
          practicalDemonstration: 'Anchor and interpret a Fibonacci confluence grid across 3 market swings.'
        },
        skillIds: ['indicator_interpretation', 'support_resistance'],
        weaknessSignals: ['Blind Fibonacci Bidding', 'Drawing Fibs Across Random Points']
      },
      {
        lessonId: 'p2-m5-l02',
        moduleId: 'p2-m5',
        pillarId: 'pillar-2',
        orderIndex: 2,
        title: 'Fibonacci Extensions & Asymmetric Target Projection',
        purpose: 'Use Fibonacci extensions (127.2%, 161.8%) to set non-emotional, mathematical profit targets into all-time highs.',
        objectives: [
          'Project profit targets into blue-sky territory where prior horizontal resistance does not exist',
          'Calculate 127.2% and 161.8% extension levels from the corrective pullback swing',
          'Scale out partial profits systematically at extension targets'
        ],
        concepts: ['Fibonacci Extension', 'Blue Sky Target Projection', '127.2% / 161.8% Extensions', 'Systematic Scaling'],
        prerequisites: ['p2-m5-l01'],
        difficulty: 'INTERMEDIATE',
        estimatedTimeMinutes: 20,
        sourceInfluence: 'John J. Murphy — Extension targets, projection techniques, and profit-taking in uncharted territory',
        lessonContent: {
          learningObjective: 'Project mathematical profit targets when trading stocks at all-time highs.',
          whyThisMatters: 'When a stock breaks into all-time highs, there is no historical resistance on the chart. Fibonacci extensions give you objective levels to take profits.',
          simpleExplanation: 'Extensions tell you how far a new surge can travel based on how deep the previous pullback was. The 161.8% extension is the standard target where rallies tend to pause.',
          technicalExplanation: 'Anchoring across three points (Swing Low -> Swing High -> Retest Low) projects the 1.0 (100% measured move), 1.272, and 1.618 extensions. Institutional algorithms routinely program profit-taking at the 1.618 level.',
          visualExampleTitle: '161.8% Fibonacci Extension Target Hit',
          visualExampleDescription: 'Pullback ends at ₹1,000 -> Rally breaks prior high of ₹1,100 -> Reaches exact 1.618 extension target at ₹1,262.',
          realWorldScenario: {
            headline: 'Trading in All-Time High Uncharted Territory',
            context: 'Stock breaks all-time high with no overhead resistance.',
            decisionPoint: 'Trader has no idea where to take profits and sells after ₹2 gain.',
            takeaway: 'Stock runs to the 161.8% extension (+₹45 gain). Fibonacci extensions provide objective profit targets when historical levels are absent.'
          },
          guidedPracticeInstruction: 'Project the 127.2% and 161.8% extension targets on a breakout stock in Chart Training.',
          applicationExercise: 'Program a partial profit exit at the 161.8% Fibonacci extension on your next breakout paper trade.',
          masteryCheckSummary: 'Demonstrate calculation of a 1.618 extension target.'
        },
        activityType: 'CALCULATOR',
        mcqs: [
          {
            id: 'p2-m5-l02-q1',
            question: 'Why are Fibonacci Extensions (such as 127.2% and 161.8%) particularly valuable when a stock breaks out to new all-time highs?',
            options: [
              { id: 'A', text: 'Because there is no historical overhead resistance on the chart, extensions provide objective, mathematically derived price targets where institutional algorithms frequently take profits' },
              { id: 'B', text: 'Because extensions guarantee the stock will never decline again' },
              { id: 'C', text: 'Because all-time highs are illegal to trade without extensions' },
              { id: 'D', text: 'Extensions eliminate the need to pay capital gains tax' }
            ],
            correctOptionId: 'A',
            explanation: 'In uncharted "blue-sky" territory, traditional support and resistance do not exist. Fibonacci extension ratios provide objective target zones used by quantitative execution algorithms worldwide.',
            difficulty: 'INTERMEDIATE',
            conceptTested: 'Fibonacci Extensions in All-Time Highs'
          },
          {
            id: 'p2-m5-l02-q2',
            question: 'How is a 3-point Trend-Based Fibonacci Extension anchored on a chart during an uptrend?',
            options: [
              { id: 'A', text: 'Point 1 at the impulse swing low, Point 2 at the impulse swing high, and Point 3 at the corrective pullback low' },
              { id: 'B', text: 'Across three random candles anywhere on the screen' },
              { id: 'C', text: 'Point 1 at the market open and Point 2 at market close' },
              { id: 'D', text: 'From the highest volume bar to the lowest volume bar' }
            ],
            correctOptionId: 'A',
            explanation: 'Trend-based extensions require three coordinates: origin of impulse (low), termination of impulse (high), and completion of the corrective pullback, projecting future impulse legs from the pullback floor.',
            difficulty: 'INTERMEDIATE',
            conceptTested: '3-Point Extension Anchoring'
          }
        ],
        commonMisconceptions: [
          {
            myth: 'You should close 100% of your position immediately when the 161.8% extension is touched.',
            reality: 'Strong secular trends can extend to 261.8% or higher. Close partial profits (e.g. 50%) at 161.8% and trail the remainder with the 20 EMA.',
            whyItMatters: 'Combine extensions with trailing stops to capture monster moves.'
          }
        ],
        masteryEvidence: {
          requiredMcqScorePercent: 100,
          practicalDemonstration: 'Accurately project 1.272 and 1.618 extension targets on 3 chart scenarios.'
        },
        skillIds: ['target_selection', 'trade_management'],
        weaknessSignals: ['Selling Winners Prematurely', 'Missing Extension Targets']
      },
      {
        lessonId: 'p2-m5-l03',
        moduleId: 'p2-m5',
        pillarId: 'pillar-2',
        orderIndex: 3,
        title: 'Volume Profile Foundations: Point of Control (POC) & Value Area',
        purpose: 'Understand how Volume Profile plots trading volume against price rather than time to reveal true institutional fair value.',
        objectives: [
          'Differentiate between standard volume (volume over time) and Volume Profile (volume at price)',
          'Identify the Point of Control (POC) where the most trading volume occurred',
          'Understand the Value Area (70% of total volume) and Value Area High/Low (VAH/VAL)'
        ],
        concepts: ['Volume at Price', 'Point of Control (POC)', 'Value Area (VA)', 'Value Area High/Low'],
        prerequisites: ['p2-m5-l02'],
        difficulty: 'INTERMEDIATE',
        estimatedTimeMinutes: 25,
        sourceInfluence: 'John J. Murphy — Market Profile and Volume Profile foundations, auction market theory',
        lessonContent: {
          learningObjective: 'Locate institutional accumulation zones using horizontal Volume Profile distributions.',
          whyThisMatters: 'Traditional volume bars at the bottom of your chart only show when volume happened, not at what price institutions committed their capital.',
          simpleExplanation: 'Standard volume shows how many tickets were sold each minute. Volume Profile shows what seat prices were most popular in the stadium.',
          technicalExplanation: 'Volume Profile displays a horizontal histogram of volume transacted at each price level over a specified time window. The Point of Control (POC) is the single price level with the highest transacted volume. The Value Area represents 70% of the volume distribution.',
          visualExampleTitle: 'Volume Profile Bell Curve with POC',
          visualExampleDescription: 'Horizontal histogram showing high volume node at ₹2,500 (POC), with low volume nodes (voids) above ₹2,530.',
          realWorldScenario: {
            headline: 'The POC Magnet Effect',
            context: 'Stock breaks away from its 3-week Point of Control at ₹500 and rallies to ₹540.',
            decisionPoint: 'Momentum exhausts and price begins a corrective phase.',
            takeaway: 'Price is magnetically drawn straight back to the high-volume node at ₹500 (POC) where institutional consensus value resides.'
          },
          guidedPracticeInstruction: 'Inspect the Volume Profile on the practice chart and identify the Point of Control line.',
          applicationExercise: 'Do not buy long directly into a major high-volume overhead node without strong volume confirmation.',
          masteryCheckSummary: 'Explain why low volume nodes (voids) allow prices to move rapidly.'
        },
        activityType: 'INTERACTIVE_VISUAL',
        mcqs: [
          {
            id: 'p2-m5-l03-q1',
            question: 'What does the Point of Control (POC) represent on a horizontal Volume Profile chart?',
            options: [
              { id: 'A', text: 'The specific price level where the absolute highest volume of shares was transacted during the analyzed time period' },
              { id: 'B', text: 'The price where the CEO bought shares' },
              { id: 'C', text: 'The mathematical midpoint between today’s open and close' },
              { id: 'D', text: 'The maximum allowable price set by exchange circuit breakers' }
            ],
            correctOptionId: 'A',
            explanation: 'The Point of Control (POC) is the longest horizontal bar on the Volume Profile; it identifies where buyers and sellers conducted the greatest mutual business and established fair value.',
            difficulty: 'INTERMEDIATE',
            conceptTested: 'Point of Control (POC)'
          },
          {
            id: 'p2-m5-l03-q2',
            question: 'What defines the "Value Area" (VA) in Auction Market Theory and Volume Profile analysis?',
            options: [
              { id: 'A', text: 'The range of prices encompassing exactly 70% of all volume transacted during the session' },
              { id: 'B', text: 'The top 10% highest prices of the year' },
              { id: 'C', text: 'The price range where the company pays dividends' },
              { id: 'D', text: 'The difference between the bid and ask spread' }
            ],
            correctOptionId: 'A',
            explanation: 'By standard statistical convention (one standard deviation in a normal bell curve distribution), the Value Area encompasses roughly 68%–70% of the total transacted volume, defining market consensus.',
            difficulty: 'INTERMEDIATE',
            conceptTested: 'Value Area Definition'
          }
        ],
        commonMisconceptions: [
          {
            myth: 'Volume Profile and normal volume bars show the exact same information.',
            reality: 'Normal volume bars show volume distributed across TIME. Volume Profile shows volume distributed across PRICE. They provide completely different, complementary insights.',
            whyItMatters: 'Volume at price reveals true institutional support/resistance.'
          }
        ],
        masteryEvidence: {
          requiredMcqScorePercent: 100,
          practicalDemonstration: 'Identify the POC and Value Area High/Low on 3 historical profiles.'
        },
        skillIds: ['indicator_interpretation', 'support_resistance'],
        weaknessSignals: ['Trading Into Heavy Volume Nodes', 'Ignoring Auction Market Value']
      }
    ]
  },
  {
    moduleId: 'p2-m6',
    pillarId: 'pillar-2',
    orderIndex: 6,
    title: 'P2-M6 — From Analysis to Rules',
    subtitle: 'The 8-Element Strategy Specification Artifact & Rule Drift Detection',
    overview: 'Synthesize all technical analysis concepts into an objective, testable strategy specification artifact. Master the 8 structural elements, eliminate ambiguity, and implement rule drift detection.',
    lessonsCount: 4,
    estimatedHours: 3.0,
    lessons: [
      {
        lessonId: 'p2-m6-l01',
        moduleId: 'p2-m6',
        pillarId: 'pillar-2',
        orderIndex: 1,
        title: 'The Anatomy of an Objective Strategy Specification',
        purpose: 'Deconstruct the difference between vague subjective trading ideas and rigorous, testable strategy specifications.',
        objectives: [
          'Understand why discretionary ambiguity ("buy when it looks good") destroys statistical expectancy',
          'Master the 8 core elements of an institutional strategy specification',
          'Recognize a strategy specification as a TESTABLE HYPOTHESIS, never a guaranteed profit claim'
        ],
        concepts: ['Testable Hypothesis', '8 Specification Elements', 'Elimination of Ambiguity', 'Objective Rules'],
        prerequisites: ['p2-m4-l03'],
        difficulty: 'INTERMEDIATE',
        estimatedTimeMinutes: 25,
        sourceInfluence: 'John J. Murphy & Van K. Tharp — The formulation of objective trading systems and rule precision',
        lessonContent: {
          learningObjective: 'Master the 8 mandatory components of an objective strategy specification artifact.',
          whyThisMatters: 'If two different traders reading your strategy rules execute different trades on the same chart, your strategy is ambiguous and unbacktestable.',
          simpleExplanation: 'A recipe cannot say "add some salt until it tastes nice". It must say "add 5 grams of salt". Your trading strategy must have the exact same mechanical precision.',
          technicalExplanation: 'The 8 elements: 1) Testable Hypothesis, 2) Precise Entry Rule, 3) Confirmation Filter, 4) Invalidation/Stop Level, 5) Profit Target/Exit Rule, 6) Position Sizing & Risk Constraint, 7) Record Keeping Protocol, 8) Testing Methodology.',
          visualExampleTitle: 'The 8-Element Strategy Specification Blueprint',
          visualExampleDescription: 'Hypothesis -> Entry -> Confirmation -> Stop -> Target -> Sizing -> Logging -> Backtest Plan.',
          realWorldScenario: {
            headline: 'The Ambiguous Trader Disaster',
            context: 'Trader writes rule: "Buy when stock is strong and pulls back."',
            decisionPoint: 'What is strong? How deep is the pullback? Where is the stop?',
            takeaway: 'Because rules were vague, trader bought on emotion, moved stops, and lost 15%. Precision eliminates emotional distortion.'
          },
          guidedPracticeInstruction: 'Review an ambiguous rule set and rewrite each element with objective, non-discretionary criteria.',
          applicationExercise: 'Draft Element 1 (Hypothesis) and Element 2 (Entry Rule) in the Strategy Specification Builder.',
          masteryCheckSummary: 'List the 8 mandatory elements of an LPU TradeLearn Strategy Specification.'
        },
        activityType: 'SPEC_BUILDER',
        mcqs: [
          {
            id: 'p2-m6-l01-q1',
            question: 'Why must an educational trading strategy specification ALWAYS be categorized as a "Testable Hypothesis" rather than a "Profitable Strategy"?',
            options: [
              { id: 'A', text: 'Because market conditions constantly evolve and no strategy guarantees future profits; a specification is merely a scientific hypothesis that must be rigorously tested over statistical samples' },
              { id: 'B', text: 'Because calling it a hypothesis reduces exchange transaction taxes' },
              { id: 'C', text: 'Because brokers do not permit profitable strategies on trading terminals' },
              { id: 'D', text: 'Because trading software is incapable of processing complete strategies' }
            ],
            correctOptionId: 'A',
            explanation: 'Professional trading is applied probability and empirical science. Labeling any strategy as "guaranteed profitable" violates regulatory ethics and instills false certainty; it must remain a testable hypothesis.',
            difficulty: 'INTERMEDIATE',
            conceptTested: 'Testable Hypothesis Concept'
          },
          {
            id: 'p2-m6-l01-q2',
            question: 'Which of the following describes an objectively defined, non-ambiguous entry rule suitable for systematic backtesting?',
            options: [
              { id: 'A', text: 'Enter Long when price closes above the 5-minute 20 EMA, RSI(14) is above 50, and the previous candle formed a hammer with lower wick > 2x body' },
              { id: 'B', text: 'Buy whenever the stock feels bullish and sentiment is positive' },
              { id: 'C', text: 'Buy when friends on social media say the stock is ready to pop' },
              { id: 'D', text: 'Enter when you see high volume and green candles' }
            ],
            correctOptionId: 'A',
            explanation: 'Option A specifies the exact timeframe, exact moving average period, exact indicator threshold, and exact candlestick geometric ratio, leaving zero room for subjective guesswork.',
            difficulty: 'INTERMEDIATE',
            conceptTested: 'Objective Rule Formulation'
          }
        ],
        commonMisconceptions: [
          {
            myth: 'Experienced traders trade by gut feel and don’t need written rules.',
            reality: 'What looks like "gut feel" in master traders is actually decades of compiled mental rules and pattern recognition. Without writing them down, beginners simply trade on fear and greed.',
            whyItMatters: 'Rules precede consistency.'
          }
        ],
        masteryEvidence: {
          requiredMcqScorePercent: 100,
          practicalDemonstration: 'Draft a complete 8-element specification draft in the Strategy builder.'
        },
        skillIds: ['strategy_adherence', 'market_structure'],
        weaknessSignals: ['Vague Strategy Rules', 'Discretionary Gambling']
      },
      {
        lessonId: 'p2-m6-l02',
        moduleId: 'p2-m6',
        pillarId: 'pillar-2',
        orderIndex: 2,
        title: 'Building the Strategy Specification Artifact (Part I: Rules 1–4)',
        purpose: 'Draft the first four elements of your strategy specification: Hypothesis, Entry, Confirmation, and Invalidation.',
        objectives: [
          'Draft a clear hypothesis identifying the economic or behavioral market inefficiency',
          'Specify the exact entry trigger and timeframe',
          'Define the non-correlated confirmation filter and exact invalidation stop price'
        ],
        concepts: ['Market Inefficiency Hypothesis', 'Trigger Mechanics', 'Confirmation Filter', 'Structural Invalidation'],
        prerequisites: ['p2-m6-l01'],
        difficulty: 'INTERMEDIATE',
        estimatedTimeMinutes: 25,
        sourceInfluence: 'John J. Murphy & Van K. Tharp — Rule specification, entry precision, and initial risk definition',
        lessonContent: {
          learningObjective: 'Formulate the entry and invalidation architecture of your trading playbook.',
          whyThisMatters: 'Without an exact invalidation level defined before entry, you cannot calculate your position size.',
          simpleExplanation: 'You cannot enter a trade until you know where you are getting out if you are wrong. Invalidation comes BEFORE entry.',
          technicalExplanation: 'The Invalidation rule must link to a structural chart pivot (e.g. 2 ticks below the 15m pullback swing low) rather than an arbitrary dollar amount. This ensures the market, not your account balance, defines when the thesis is invalid.',
          visualExampleTitle: 'Specification Artifact Elements 1 to 4',
          visualExampleDescription: '1. Hypothesis: Trend pullback absorption -> 2. Entry: 5m close > 20 EMA -> 3. Filter: Price > Daily VWAP -> 4. Invalidation: 2 ticks below swing low.',
          realWorldScenario: {
            headline: 'The Reverse-Engineered Stop Disaster',
            context: 'Trader enters a stock and then wonders: "Where should I put my stop?"',
            decisionPoint: 'Trader places stop randomly at ₹1,000 loss threshold.',
            takeaway: 'Stop was placed directly on a major round-number liquidity pool. Market swept the stop and reversed. Invalidation must be structural, not financial.'
          },
          guidedPracticeInstruction: 'Complete Elements 1 through 4 in the interactive Strategy Specification modal.',
          applicationExercise: 'Verify that your invalidation rule can be calculated down to the exact rupee on any chart.',
          masteryCheckSummary: 'State your strategy hypothesis and explain why the invalidation level proves the hypothesis wrong.'
        },
        activityType: 'SPEC_BUILDER',
        mcqs: [
          {
            id: 'p2-m6-l02-q1',
            question: 'Why must your stop-loss / invalidation level in Element 4 be based strictly on market structure rather than an arbitrary financial dollar amount (e.g. "I will exit if I lose ₹500")?',
            options: [
              { id: 'A', text: 'Because the market does not care about your personal account balance; invalidation must reflect the price level where the technical setup is structurally disproven' },
              { id: 'B', text: 'Because brokers do not allow stops placed at ₹500 increments' },
              { id: 'C', text: 'Because structural stops are automatically refunded by clearing houses' },
              { id: 'D', text: 'Because financial stops are only allowed in commodity markets' }
            ],
            correctOptionId: 'A',
            explanation: 'The market moves according to institutional liquidity and structure. An invalidation point must represent where your trading thesis is proven wrong. You adapt your share quantity to that structural distance, never the reverse.',
            difficulty: 'INTERMEDIATE',
            conceptTested: 'Structural Invalidation Principle'
          },
          {
            id: 'p2-m6-l02-q2',
            question: 'In Element 3 (Confirmation Filter), what is the purpose of adding a secondary filter to your primary entry trigger?',
            options: [
              { id: 'A', text: 'To filter out low-probability false breakouts by requiring non-correlated context (e.g. higher timeframe trend or VWAP alignment)' },
              { id: 'B', text: 'To delay the trade so the market can close' },
              { id: 'C', text: 'To multiply trading fees to earn broker rewards' },
              { id: 'D', text: 'To ensure that 100% of trades are profitable' }
            ],
            correctOptionId: 'A',
            explanation: 'Confirmation filters act as quality gates, ensuring that setups are only taken when higher-timeframe environmental conditions support the trade, significantly reducing whip-saws.',
            difficulty: 'INTERMEDIATE',
            conceptTested: 'Confirmation Filter Purpose'
          }
        ],
        commonMisconceptions: [
          {
            myth: 'An entry trigger is all you need to build a strategy.',
            reality: 'Entries are the least important component of long-term profitability. Invalidation, sizing, and exits determine whether you make money over 100 trades.',
            whyItMatters: 'Do not obsess over entries while neglecting risk.'
          }
        ],
        masteryEvidence: {
          requiredMcqScorePercent: 100,
          practicalDemonstration: 'Complete Elements 1–4 of a Strategy Specification in the Strategy view.'
        },
        skillIds: ['strategy_adherence', 'entry_selection', 'stop_placement'],
        weaknessSignals: ['Arbitrary Stop Placement', 'Missing Invalidation Rules']
      },
      {
        lessonId: 'p2-m6-l03',
        moduleId: 'p2-m6',
        pillarId: 'pillar-2',
        orderIndex: 3,
        title: 'Building the Strategy Specification Artifact (Part II: Rules 5–8)',
        purpose: 'Complete Elements 5 through 8: Exit/Target, Position Sizing Constraints, Record Keeping, and Testing Methodology.',
        objectives: [
          'Specify objective profit-taking and trailing stop rules (Element 5)',
          'Define the fixed-fractional risk constraint (Element 6: e.g. Maximum 1% equity at risk)',
          'Establish mandatory journal logging protocols (Element 7) and testing sample size criteria (Element 8)'
        ],
        concepts: ['Exit Architecture', '1% Risk Constraint Placeholder', 'Journaling Protocol', 'Sample Size Criteria'],
        prerequisites: ['p2-m6-l02'],
        difficulty: 'INTERMEDIATE',
        estimatedTimeMinutes: 25,
        sourceInfluence: 'Van K. Tharp & John J. Murphy — Exit strategies, risk constraints, and backtest testing methodologies',
        lessonContent: {
          learningObjective: 'Complete the full 8-element strategy specification artifact ready for testing.',
          whyThisMatters: 'Without explicit exit and sizing constraints, a great entry model will still produce catastrophic drawdown.',
          simpleExplanation: 'Elements 5–8 govern how you make money and survive: how you take profits, how big you bet, how you record lessons, and how many times you test.',
          technicalExplanation: 'Element 6 mandates fixed-fractional sizing: Risk Amount = Equity × 1%. Shares = Risk Amount / (Entry Price - Stop Price). Element 8 defines the backtesting sample (e.g. minimum 100 historical trades across 2 market regimes).',
          visualExampleTitle: 'Completed 8-Element Specification Artifact',
          visualExampleDescription: 'All 8 elements populated, validated, and locked for testing in the LPU TradeLearn Strategy Engine.',
          realWorldScenario: {
            headline: 'The Incomplete Playbook',
            context: 'Trader has brilliant entry rules, but no defined exit target or sizing formula.',
            decisionPoint: 'Trader takes huge position on trade #10 and freezes when price nears profit.',
            takeaway: 'Trade reverses and wipes out all 9 prior wins. Incomplete playbooks destroy accounts. Complete all 8 elements.'
          },
          guidedPracticeInstruction: 'Populate Elements 5 through 8 in the Strategy Specification Builder.',
          applicationExercise: 'Lock your completed strategy specification and prepare it for historical replay testing.',
          masteryCheckSummary: 'Demonstrate how Element 6 connects your stop distance to your position size.'
        },
        activityType: 'SPEC_BUILDER',
        mcqs: [
          {
            id: 'p2-m6-l03-q1',
            question: 'In Element 6 (Position & Risk Constraint), how is the total share quantity for an execution mathematically calculated?',
            options: [
              { id: 'A', text: 'Share Quantity = (Account Equity × Risk Percentage) ÷ (Entry Price - Stop Loss Price)' },
              { id: 'B', text: 'Share Quantity = Account Equity ÷ Entry Price' },
              { id: 'C', text: 'Share Quantity is always exactly 100 shares regardless of price or stop' },
              { id: 'D', text: 'Share Quantity = Total Account Balance multiplied by 10' }
            ],
            correctOptionId: 'A',
            explanation: 'This is the universal fixed-fractional sizing formula. It guarantees that if the stop-loss is hit, the monetary loss equals exactly your pre-planned risk budget (e.g. 1%), regardless of the stock’s price or volatility.',
            difficulty: 'INTERMEDIATE',
            conceptTested: 'Position Sizing Formula'
          },
          {
            id: 'p2-m6-l03-q2',
            question: 'What is the minimum recommended historical sample size in Element 8 (Testing Method) required to establish preliminary statistical validity for a trading strategy?',
            options: [
              { id: 'A', text: 'At least 100 to 200 historically tested trades spanning diverse market regimes (trending and ranging)' },
              { id: 'B', text: 'Exactly 2 trades taken yesterday' },
              { id: 'C', text: '1 trade if it was a large win' },
              { id: 'D', text: 'Statistical testing is unnecessary if the trader feels confident' }
            ],
            correctOptionId: 'A',
            explanation: 'Small samples (like 10 or 20 trades) are dominated by random noise and luck. A minimum sample of 100–200 trades across varied market conditions is essential to verify true positive expectancy.',
            difficulty: 'INTERMEDIATE',
            conceptTested: 'Sample Size Validity'
          }
        ],
        commonMisconceptions: [
          {
            myth: 'Testing a strategy on 5 trades proves whether it works.',
            reality: 'In probabilistic systems, 5 trades is statistically meaningless. You could win 5 coin flips in a row without having any edge.',
            whyItMatters: 'Respect the law of large numbers.'
          }
        ],
        masteryEvidence: {
          requiredMcqScorePercent: 100,
          practicalDemonstration: 'Complete and save an 8-element strategy specification in the Strategy Playbook view.'
        },
        skillIds: ['strategy_adherence', 'risk_management', 'position_sizing'],
        weaknessSignals: ['Incomplete Strategy Specs', 'Ignoring Sample Size Math']
      },
      {
        lessonId: 'p2-m6-l04',
        moduleId: 'p2-m6',
        pillarId: 'pillar-2',
        orderIndex: 4,
        title: 'Rule Drift Detection: Deliberate Iteration vs Hindsight Bias',
        purpose: 'Detect and prevent Rule Drift — modifying strategy rules immediately after seeing an adverse outcome.',
        objectives: [
          'Understand Rule Drift and how hindsight bias causes destructive curve-fitting',
          'Differentiate between deliberate scientific revision vs emotional post-outcome tweaking',
          'Audit behavioral signals using LPU TradeLearn’s non-judgmental Rule Drift Detector'
        ],
        concepts: ['Rule Drift Detection', 'Hindsight Bias', 'Curve Fitting Hazard', 'Deliberate Iteration Protocol'],
        prerequisites: ['p2-m6-l03'],
        difficulty: 'INTERMEDIATE',
        estimatedTimeMinutes: 25,
        sourceInfluence: 'Van K. Tharp & Alexander Elder — Preventing rule drift, curve fitting, and maintaining system integrity',
        lessonContent: {
          learningObjective: 'Recognize rule drift when modifying strategies and separate deliberate revision from hindsight bias.',
          whyThisMatters: 'When traders change their rules right after a single loss, they curve-fit to past noise and destroy their strategy’s future predictive power.',
          simpleExplanation: 'If you flip a coin and it lands on tails, do you throw the coin away? No. But traders do that every day: they lose one trade and immediately alter their rules.',
          technicalExplanation: 'Rule Drift occurs when parameters (e.g. moving average period, stop buffer) are modified in response to a single outcome rather than statistical review. LPU TradeLearn tracks rule changes, flags potential hindsight adjustments, and requires documented rationale.',
          visualExampleTitle: 'The Rule Drift Intervention Dialogue',
          visualExampleDescription: '"You changed part of your rule after seeing what happened. That’s allowed — but record what changed and why before testing the revised hypothesis."',
          realWorldScenario: {
            headline: 'The Endless Optimization Trap',
            context: 'Trader tests strategy, takes a loss because stop was at ₹98 when low was ₹97.50.',
            decisionPoint: 'Trader changes rule: "Stop must now be at 1.5 ATR instead of 1.0 ATR".',
            takeaway: 'Next trade takes a much larger loss because the stop was wider. Constant tweaking based on the last trade creates negative expectancy. Complete the full test sample first.'
          },
          guidedPracticeInstruction: 'Modify a strategy parameter and document your justification in the Rule Drift tracking log.',
          applicationExercise: 'Commit to completing a full 30-trade test cycle before making any modifications to your core rules.',
          masteryCheckSummary: 'Explain why modifying rules after a single loss damages system integrity.'
        },
        activityType: 'SPEC_BUILDER',
        mcqs: [
          {
            id: 'p2-m6-l04-q1',
            question: 'What is "Rule Drift" and why is it considered a major behavioral hazard in trading system development?',
            options: [
              { id: 'A', text: 'Changing strategy parameters immediately after experiencing a loss based on hindsight bias, which results in curve-fitting to recent noise and destroying statistical robustness' },
              { id: 'B', text: 'A technical error where the broker drifts orders to different exchanges' },
              { id: 'C', text: 'When moving averages drift away from candlestick bodies' },
              { id: 'D', text: 'A legal requirement to update trading plans every week' }
            ],
            correctOptionId: 'A',
            explanation: 'Rule Drift is the emotional impulse to alter rules to "prevent the loss that just happened." This hindsight-driven tweaking produces fragile, over-optimized systems that fail completely in live forward testing.',
            difficulty: 'INTERMEDIATE',
            conceptTested: 'Rule Drift Definition'
          },
          {
            id: 'p2-m6-l04-q2',
            question: 'When the LPU TradeLearn engine detects that you changed a strategy rule immediately after viewing an adverse backtest or trade outcome, what does it advise?',
            options: [
              { id: 'A', text: 'It allows the change, but prompts you to explicitly record what changed and why to separate deliberate hypothesis iteration from hindsight-driven rule drift' },
              { id: 'B', text: 'It locks your trading account for 30 days' },
              { id: 'C', text: 'It resets your virtual cash balance to zero' },
              { id: 'D', text: 'It automatically reverts your rules without notifying you' }
            ],
            correctOptionId: 'A',
            explanation: 'LPU TradeLearn never blocks the learner, but acts as an objective mirror: it prompts documentation of the rationale so the learner becomes aware of whether the change is a scientific revision or an emotional reaction.',
            difficulty: 'INTERMEDIATE',
            conceptTested: 'LPU TradeLearn Drift Protocol'
          }
        ],
        commonMisconceptions: [
          {
            myth: 'If a strategy takes a loss, there must be a flaw in the rules that needs immediate fixing.',
            reality: 'Every profitable trading system takes losses. Losses are the normal cost of doing business. Changing rules after every loss guarantees you will never achieve consistency.',
            whyItMatters: 'Execute the full sample before revising.'
          }
        ],
        masteryEvidence: {
          requiredMcqScorePercent: 100,
          practicalDemonstration: 'Complete a rule modification while documenting rationale in the Rule Drift tracking log.'
        },
        skillIds: ['strategy_adherence', 'trade_review', 'execution_discipline'],
        weaknessSignals: ['Rule Drift', 'Curve Fitting After Losses']
      }
    ]
  }
];

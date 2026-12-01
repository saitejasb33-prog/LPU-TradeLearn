// src/data/curriculum/pillar3Data.ts
// Pillar 3: Advanced Risk Management, Psychology & Performance
// Conceptual Backbone: Van K. Tharp (Trade Your Way to Financial Freedom)
// Modules:
// P3-M1: Position Sizing (Mathematical equity, stop distance, fixed-fractional, feeds from P2-M6 specification)
// P3-M2: Expectancy & R-Multiples (R-distribution, payoff ratio, win rate vs payout)
// P3-M3: System Robustness & Testing (In-sample/out-sample, overfitting, curve fitting, survivorship bias)
// P3-M4: Trading Psychology II (Behavioral signals: FOMO, revenge, moving stops, hesitations)
// P3-M5: Performance Evaluation (SQN, expectancy score, process adherence over P&L)

import { CurriculumModule } from '../../types/curriculum';

export const PILLAR_3_MODULES: CurriculumModule[] = [
  {
    moduleId: 'p3-m1',
    pillarId: 'pillar-3',
    orderIndex: 1,
    title: 'P3-M1 — Position Sizing',
    subtitle: 'Mathematical Equity, Risk-of-Ruin, Fixed-Fractional Sizing & Portfolio Exposure',
    overview: 'Position sizing accounts for over 70% of total system performance. Master account equity calculation, stop-distance sizing, fixed-fractional models, and portfolio correlation constraints.',
    lessonsCount: 4,
    estimatedHours: 2.5,
    lessons: [
      {
        lessonId: 'p3-m1-l01',
        moduleId: 'p3-m1',
        pillarId: 'pillar-3',
        orderIndex: 1,
        title: 'The Core Position Sizing Formula',
        purpose: 'Calculate position size mathematically so that every loss equals your planned risk budget regardless of price.',
        objectives: [
          'Master the formula: Position Size = (Account Equity × Risk %) ÷ Stop Distance',
          'Differentiate between "Capital at Risk" and "Position Value"',
          'Replace the P2-M6 placeholder with an explicit, personalized sizing rule'
        ],
        concepts: ['Position Sizing Formula', 'Capital at Risk vs Position Value', 'Fixed-Fractional Risk', 'P2-M6 Integration'],
        prerequisites: ['p2-m6-l04'],
        difficulty: 'ADVANCED',
        estimatedTimeMinutes: 25,
        sourceInfluence: 'Van K. Tharp — Position sizing as the definitive factor determining trading performance and survival',
        lessonContent: {
          learningObjective: 'Calculate exact share quantity based on structural stop distance and risk percentage.',
          whyThisMatters: 'Traders who buy a fixed number of shares (e.g. 100 shares of every stock) take random, uncontrolled risks on every trade. A ₹10 stop loses ₹1,000, while a ₹50 stop loses ₹5,000.',
          simpleExplanation: 'Do not adjust your stop to fit how many shares you want to buy. Adjust how many shares you buy to fit your stop distance.',
          technicalExplanation: 'Given Account Equity E = ₹1,00,000, Risk r = 1% (₹1,000). If Stock A has Entry = ₹500 and Stop = ₹480 (Stop Distance D = ₹20), Quantity Q = 1,000 / 20 = 50 shares. If Stock B has Entry = ₹2,500 and Stop = ₹2,490 (D = ₹10), Q = 1,000 / 10 = 100 shares. Both trades risk exactly ₹1,000 (1R).',
          visualExampleTitle: 'Standardized 1R Risk Across Varied Share Prices',
          visualExampleDescription: 'Stock A (₹500 stock, ₹20 stop -> 50 shares = ₹1,000 risk) | Stock B (₹2,500 stock, ₹10 stop -> 100 shares = ₹1,000 risk). Equal risk achieved.',
          realWorldScenario: {
            headline: 'The Fixed-Quantity Catastrophe',
            context: 'Trader buys 200 shares of MRF (₹1,20,000 per share) using intraday leverage, risking a ₹500 stop.',
            decisionPoint: 'A normal 0.5% fluctuation wipes out 100% of their total account equity.',
            takeaway: 'Position sizing must be calculated per share risk, never by habit or fixed quantity. Sizing determines survival.'
          },
          guidedPracticeInstruction: 'Calculate the required share size for a ₹1,00,000 account with 1% risk on a stock with ₹450 entry and ₹435 stop.',
          applicationExercise: 'Replace the P2-M6 specification sizing constraint with your verified mathematical sizing rule.',
          masteryCheckSummary: 'State the position sizing formula and calculate quantities for two different stop distances.'
        },
        activityType: 'CALCULATOR',
        chartTrainingConfig: {
          scenarioId: 'sc_position_sizing_discipline',
          title: 'Position Sizing Math & Risk Budgeting',
          prompt: 'Calculate exact share quantity for 1% risk on ₹1,00,000 account.',
          idealAction: 'BUY',
          reasoningCriteria: ['Risk capped at 1%', 'Stop distance dictates share quantity']
        },
        identificationExercise: {
          prompt: 'Account Equity = ₹1,00,000. Risk Policy = Strictly 1.0% per trade (₹1,000 max loss). Setup Entry = ₹500.00, Structural Stop Loss = ₹480.00 (Stop Distance = ₹20.00). Identify the mathematically correct position size and capital allocation.',
          options: [
            { id: 'opt_1', label: '50 Shares (₹1,000 Risk Budget ÷ ₹20 Stop Distance)', sublabel: 'Capital at Risk = ₹1,000 (1.0%); Position Value = ₹25,000.' },
            { id: 'opt_2', label: '200 Shares (Full Cash Allocation)', sublabel: 'Capital at Risk = ₹4,000 (4.0% risk, violating risk policy by 4x).' },
            { id: 'opt_3', label: '10 Shares (Arbitrary Minimum)', sublabel: 'Capital at Risk = ₹200 (0.2% risk, severely undersizing edge).' },
            { id: 'opt_4', label: '500 Shares (Maximum Broker Intraday Margin)', sublabel: 'Capital at Risk = ₹10,000 (10% account destruction upon stop hit).' }
          ],
          correctOptionId: 'opt_1',
          explanation: 'Van Tharp Core Formula: Quantity = (Equity × Risk %) ÷ Stop Distance = (100,000 × 0.01) ÷ 20 = 50 shares. Confusing Total Position Value (₹25,000) with Capital at Risk (₹1,000) is the leading cause of retail blowups.'
        },
        decisionScenario: {
          headline: 'Wide Stop Loss on High-Beta Stock',
          context: 'You have ₹1,00,000 equity and max 1% risk (₹1,000). Stock ABC breaks out at ₹1,000, but the nearest logical swing invalidation stop is at ₹950 (₹50 distance). You usually trade 100-share blocks.',
          marketState: 'High Volatility Breakout with Wide Stop Requirement',
          timeframe: 'Daily',
          keyLevel: 1000,
          invalidationStop: 950,
          riskRewardRatio: '1:2.0',
          availableActions: ['BUY', 'SELL', 'WAIT', 'NO_TRADE'],
          idealAction: 'BUY',
          explanation: 'Never tighten your stop artificially to fit a preconceived share block! Simply size down the shares: ₹1,000 risk budget ÷ ₹50 stop distance = 20 shares. If stopped out, you lose exactly ₹1,000.',
          weaknessTrigger: 'EXCESSIVE_RISK',
          candles: [
            { open: 920, high: 955, low: 915, close: 950, volume: 20000, annotation: 'Base' },
            { open: 950, high: 960, low: 945, close: 955, volume: 15000, annotation: 'Stop at ₹950' },
            { open: 955, high: 1005, low: 952, close: 1000, volume: 45000, annotation: 'Breakout Entry' }
          ]
        },
        justificationExercise: {
          question: 'What is the correct professional process for this trade?',
          rationales: [
            { id: 'r1', text: 'Size down to 20 shares (₹1,000 ÷ ₹50) so risk remains strictly 1% without compromising structural stop placement.' },
            { id: 'r2', text: 'Buy 100 shares anyway because 20 shares is not enough to make real money.' },
            { id: 'r3', text: 'Move the stop up to ₹990 so I can buy 100 shares, even though ₹990 is in the middle of noise.' }
          ],
          correctRationaleId: 'r1',
          feedbackExplanation: 'Van Tharp rule: Adjust share size to chart structure, never chart structure to share size.'
        },
        remediationConfig: {
          misconceptionExplanation: 'Traders think in terms of how many shares they want to buy rather than how much risk they can afford to lose.',
          simplifiedExample: 'A doctor prescribes dosage based on patient weight and medicine strength, not by how many pills are in the bottle.',
          actionableCorrection: 'Always calculate Quantity = Risk Budget ÷ (Entry - Stop) BEFORE touching the order pad.'
        },
        mcqs: [
          {
            id: 'p3-m1-l01-q1',
            question: 'An account has ₹1,00,000 in equity and follows a strict 1% maximum risk per trade rule. A stock setup offers an entry at ₹500 with a structural stop at ₹480. What is the mathematically correct position size to purchase?',
            options: [
              { id: 'A', text: '50 shares (₹1,000 risk budget ÷ ₹20 stop distance = 50 shares)' },
              { id: 'B', text: '200 shares' },
              { id: 'C', text: '10 shares' },
              { id: 'D', text: 'As many shares as maximum broker margin allows' }
            ],
            correctOptionId: 'A',
            explanation: 'Risk Budget = 1% of ₹1,00,000 = ₹1,000. Stop Distance = ₹500 - ₹480 = ₹20 per share. Quantity = ₹1,000 / ₹20 = 50 shares. If the stop is hit, the loss is exactly ₹1,000 (1% of equity).',
            difficulty: 'ADVANCED',
            conceptTested: 'Position Sizing Calculation'
          },
          {
            id: 'p3-m1-l01-q2',
            question: 'Under Van Tharp’s sizing principles, what is the critical distinction between "Position Value" (Total Capital Committed) and "Capital at Risk"?',
            options: [
              { id: 'A', text: 'Position Value is the total purchase cost of the shares, whereas Capital at Risk is the specific dollar amount lost if the structural stop-loss is triggered' },
              { id: 'B', text: 'They are mathematically identical terms for the same concept' },
              { id: 'C', text: 'Position Value applies only to bonds, while Capital at Risk applies only to options' },
              { id: 'D', text: 'Capital at Risk is the commission paid to the broker' }
            ],
            correctOptionId: 'A',
            explanation: 'Buying 100 shares at ₹500 costs ₹50,000 (Position Value). However, if your stop is at ₹490, your Capital at Risk is only ₹1,000 (100 shares × ₹10). Confusing position value with actual risk prevents traders from sizing properly.',
            difficulty: 'ADVANCED',
            conceptTested: 'Position Value vs Risk'
          }
        ],
        commonMisconceptions: [
          {
            myth: 'High-priced stocks (like ₹5,000+ per share) are riskier than low-priced stocks (like ₹50 per share).',
            reality: 'Risk is determined by (Quantity × Stop Distance), NOT the share price. 1 share of a ₹5,000 stock with a ₹50 stop carries the exact same risk as 100 shares of a ₹50 stock with a ₹0.50 stop.',
            whyItMatters: 'Do not fear high-priced stocks if sized correctly.'
          }
        ],
        masteryEvidence: {
          requiredMcqScorePercent: 100,
          practicalDemonstration: 'Accurately size 5 consecutive paper trading orders using the position sizing calculator.'
        },
        skillIds: ['position_sizing', 'risk_management'],
        weaknessSignals: ['Arbitrary Quantity Sizing', 'Confusing Value with Risk']
      },
      {
        lessonId: 'p3-m1-l02',
        moduleId: 'p3-m1',
        pillarId: 'pillar-3',
        orderIndex: 2,
        title: 'Risk-of-Ruin Tables & The 1% vs 5% Hazard',
        purpose: 'Examine the exponential mathematical curve of drawdown recovery and the Risk of Ruin.',
        objectives: [
          'Analyze drawdown recovery mathematics (a 50% loss requires a 100% gain to recover)',
          'Contrast 1% risk per trade vs 5% risk per trade across 10 consecutive losses',
          'Prove why risking >2% per trade leads to near-certain eventual account ruin'
        ],
        concepts: ['Drawdown Recovery Math', 'Risk of Ruin Table', 'Exponential Capital Destruction', 'The 1% Rule'],
        prerequisites: ['p3-m1-l01'],
        difficulty: 'ADVANCED',
        estimatedTimeMinutes: 20,
        sourceInfluence: 'Van K. Tharp — The mathematics of drawdown, geometric compounding, and risk of ruin',
        lessonContent: {
          learningObjective: 'Internalize the non-linear mathematics of drawdown recovery and preserve account survival.',
          whyThisMatters: 'A 10% loss requires an 11.1% gain to break even. A 50% loss requires a 100% gain. An 80% loss requires a 400% gain. Large drawdowns permanently cripple accounts.',
          simpleExplanation: 'Losing money is like sliding down a steep hill in seconds. Climbing back up requires climbing on your hands and knees for months.',
          technicalExplanation: 'Recovery Formula: Gain Required = [1 / (1 - Drawdown)] - 1. With 1% risk per trade, a 10-trade losing streak results in a 9.56% drawdown (easy recovery: +10.5%). With 5% risk, a 10-trade losing streak wipes out 40.1% of capital (requires +67% gain just to break even).',
          visualExampleTitle: 'Drawdown vs Required Recovery Gain Curve',
          visualExampleDescription: '-10% -> +11.1% | -20% -> +25% | -30% -> +42.8% | -50% -> +100% | -80% -> +400% | -90% -> +900%.',
          realWorldScenario: {
            headline: 'The 5% Risk Trap',
            context: 'Trader risks 5% per trade believing they can handle short-term swings.',
            decisionPoint: 'Encountering a normal statistical streak of 8 consecutive losses.',
            takeaway: 'Account drops from ₹1,00,000 to ₹66,342 (-34%). To recover, trader now needs a +50.7% gain just to return to starting capital. Risking 1% would have kept the account at ₹92,274.',
          },
          guidedPracticeInstruction: 'Inspect the Drawdown Recovery Table and calculate recovery gains for various loss tiers.',
          applicationExercise: 'Audit your paper trading settings and ensure maximum allowed risk per trade is hard-capped at 1%.',
          masteryCheckSummary: 'Explain why a 50% account loss requires a 100% gain to recover.'
        },
        activityType: 'CALCULATOR',
        mcqs: [
          {
            id: 'p3-m1-l02-q1',
            question: 'If a trading account suffers a 50% cumulative drawdown (e.g. balance falls from ₹1,00,000 to ₹50,000), what percentage return on the remaining capital is required simply to return to the original starting balance?',
            options: [
              { id: 'A', text: '+100% (The remaining ₹50,000 must double to reach ₹1,00,000)' },
              { id: 'B', text: '+50%' },
              { id: 'C', text: '+25%' },
              { id: 'D', text: '+500%' }
            ],
            correctOptionId: 'A',
            explanation: 'Because the capital base has shrunk to ₹50,000, gaining ₹50,000 requires a 100% return. This asymmetric mathematical penalty is why capital preservation must supersede all other trading considerations.',
            difficulty: 'ADVANCED',
            conceptTested: 'Drawdown Asymmetry Math'
          },
          {
            id: 'p3-m1-l02-q2',
            question: 'According to Van Tharp’s Risk-of-Ruin models, why does regularly risking 5% or more of total account equity on individual trades virtually guarantee long-term account liquidation?',
            options: [
              { id: 'A', text: 'Because normal statistical loss clusters (e.g. 8–10 consecutive losses) plunge the account into deep exponential drawdown from which mathematical recovery is virtually impossible' },
              { id: 'B', text: 'Because the exchange bans accounts that take 5% risk' },
              { id: 'C', text: 'Because brokers charge 10x higher brokerage on 5% trades' },
              { id: 'D', text: 'Because 5% risk prevents moving averages from calculating' }
            ],
            correctOptionId: 'A',
            explanation: 'Even elite trading systems regularly experience streaks of 6 to 10 consecutive losses over a multi-year period. At 5% risk per trade, a 10-loss streak destroys over 40% of capital, triggering severe psychological tilt and ruin.',
            difficulty: 'ADVANCED',
            conceptTested: 'Risk of Ruin at 5%'
          }
        ],
        commonMisconceptions: [
          {
            myth: 'If I lose 30%, I just need a 30% gain to get my money back.',
            reality: 'Losing 30% drops ₹1,00,000 to ₹70,000. A 30% gain on ₹70,000 is only ₹21,000 (total ₹91,000). You need a +42.8% gain to reach breakeven.',
            whyItMatters: 'Never let drawdowns exceed 10%–15%.'
          }
        ],
        masteryEvidence: {
          requiredMcqScorePercent: 100,
          practicalDemonstration: 'Demonstrate calculation of drawdown recovery percentages across 5 scenarios.'
        },
        skillIds: ['risk_management', 'position_sizing'],
        weaknessSignals: ['Oversized Risk (>2%)', 'Drawdown Ignorance']
      },
      {
        lessonId: 'p3-m1-l03',
        moduleId: 'p3-m1',
        pillarId: 'pillar-3',
        orderIndex: 3,
        title: 'Portfolio Heat, Multiple Positions, & Correlation Constraints',
        purpose: 'Manage total portfolio risk (heat) across multiple simultaneous positions and prevent hidden correlated exposure.',
        objectives: [
          'Calculate total Portfolio Heat (Sum of all open 1R risks)',
          'Identify hidden correlation (e.g., buying 4 banking stocks is actually 1 giant leveraged bet)',
          'Establish maximum portfolio heat caps (e.g., maximum 3%–4% total open risk at any time)'
        ],
        concepts: ['Portfolio Heat', 'Sector Correlation', 'Concentration Risk', 'Heat Budgeting'],
        prerequisites: ['p3-m1-l02'],
        difficulty: 'ADVANCED',
        estimatedTimeMinutes: 20,
        sourceInfluence: 'Van K. Tharp — Managing total open portfolio risk, position limits, and non-correlated assets',
        lessonContent: {
          learningObjective: 'Manage aggregate portfolio risk and eliminate accidental correlated exposure.',
          whyThisMatters: 'A trader who risks 1% on HDFC Bank, 1% on ICICI Bank, 1% on Axis Bank, and 1% on SBI Bank does not have 4 diversified trades. They have a single 4% leveraged bet on the banking sector.',
          simpleExplanation: 'Putting your eggs in four different baskets does not help if all four baskets are in the same truck that drives off a cliff.',
          technicalExplanation: 'Portfolio Heat is the sum of risk on all active positions: Total Heat = Sum(r_i). If total heat exceeds 4%, an adverse market shock (e.g. RBI rate surprise) can trigger a simultaneous multi-position drawdown exceeding your risk limits.',
          visualExampleTitle: 'Portfolio Heat Dashboard',
          visualExampleDescription: 'Position 1: Reliance (0.8% risk) | Position 2: TCS (1.0% risk) | Position 3: Sun Pharma (0.9% risk). Total Heat: 2.7% (Safe & Non-Correlated).',
          realWorldScenario: {
            headline: 'The Correlated Sector Blowout',
            context: 'Trader opens 5 long positions in IT stocks (Infosys, TCS, Wipro, Tech Mahindra, HCL Tech), each risking 1%.',
            decisionPoint: 'US NASDAQ crashes 4% overnight on inflation data.',
            takeaway: 'Next morning, all 5 stocks gap down past their stop losses. Trader loses 6.5% of account in 1 second. Limit sector exposure to maximum 1–2 positions.'
          },
          guidedPracticeInstruction: 'Calculate total portfolio heat for a sample portfolio of 4 open trades.',
          applicationExercise: 'Enforce a rule in Paper Trading: Maximum 2 concurrent positions in the same sector.',
          masteryCheckSummary: 'Define Portfolio Heat and explain how to prevent correlated concentration risk.'
        },
        activityType: 'CALCULATOR',
        mcqs: [
          {
            id: 'p3-m1-l03-q1',
            question: 'What is "Portfolio Heat" in professional risk management architecture?',
            options: [
              { id: 'A', text: 'The total cumulative percentage of account equity at risk across all currently open trading positions combined' },
              { id: 'B', text: 'The temperature of the server room running trading software' },
              { id: 'C', text: 'The total tax liability due at the end of the quarter' },
              { id: 'D', text: 'The speed at which prices are updating on the terminal' }
            ],
            correctOptionId: 'A',
            explanation: 'Portfolio Heat aggregates your total open vulnerability. If you have four open trades each risking 1% of equity, your current Portfolio Heat is exactly 4.0%.',
            difficulty: 'ADVANCED',
            conceptTested: 'Portfolio Heat Definition'
          },
          {
            id: 'p3-m1-l03-q2',
            question: 'Why does holding simultaneous long positions in four different large-cap private sector banks (e.g. HDFC, ICICI, Kotak, Axis) fail to provide real diversification benefits?',
            options: [
              { id: 'A', text: 'Because they share a high statistical correlation (>0.85); an adverse macroeconomic or central bank rate event will cause all four to decline simultaneously, multiplying risk rather than diversifying it' },
              { id: 'B', text: 'Because Indian banks are not allowed to be held by the same investor' },
              { id: 'C', text: 'Because private banks have zero daily trading volume' },
              { id: 'D', text: 'Because moving averages do not calculate on banking stocks' }
            ],
            correctOptionId: 'A',
            explanation: 'Highly correlated instruments move together in response to common macroeconomic factors. Buying multiple stocks in the same sector is functionally equivalent to taking one massive, oversized position in that industry.',
            difficulty: 'ADVANCED',
            conceptTested: 'Correlation Risk'
          }
        ],
        commonMisconceptions: [
          {
            myth: 'If each trade only risks 1%, I can hold 20 open positions at once without danger.',
            reality: '20 open positions risking 1% equals 20% portfolio heat. A sudden market gap down or geopolitical event could trigger catastrophic double-digit drawdown.',
            whyItMatters: 'Cap total open portfolio heat at 3%–5% maximum.'
          }
        ],
        masteryEvidence: {
          requiredMcqScorePercent: 100,
          practicalDemonstration: 'Audit open positions and verify total heat remains below 3.5%.'
        },
        skillIds: ['risk_management', 'position_sizing'],
        weaknessSignals: ['Correlated Concentration', 'Excessive Portfolio Heat']
      },
      {
        lessonId: 'p3-m1-l04',
        moduleId: 'p3-m1',
        pillarId: 'pillar-3',
        orderIndex: 4,
        title: 'Gap Risk, Leverage, & Overnight Exposure',
        purpose: 'Quantify overnight gap risk and manage leverage so gaps cannot breach maximum risk limits.',
        objectives: [
          'Understand why stop-loss orders provide zero protection during overnight market closure',
          'Calculate gap risk on swing positions holding earnings or macroeconomic events',
          'Adjust position sizing downwards for overnight holds compared to intraday trades'
        ],
        concepts: ['Overnight Gap Risk', 'Stop-Loss Ineffectiveness in Gaps', 'Leverage Trap', 'Swing Sizing Adjustment'],
        prerequisites: ['p3-m1-l03'],
        difficulty: 'ADVANCED',
        estimatedTimeMinutes: 20,
        sourceInfluence: 'Van K. Tharp — The dangers of leverage, discontinuous price jumps, and catastrophic gap exposure',
        lessonContent: {
          learningObjective: 'Structure overnight swing positions to survive discontinuous price gaps.',
          whyThisMatters: 'An intraday stop-loss order cancels at market close. If a company announces terrible news overnight, the stock may open 15% below your planned stop, causing massive slippage.',
          simpleExplanation: 'During the trading day, the market is a smooth road. Overnight, the market can teleport across a canyon. Your stop-loss cannot save you if the market opens past it.',
          technicalExplanation: 'Gap Risk occurs when the opening tick of a new session is discontinuous with the prior close. If holding swing positions overnight, position sizing must be scaled down so that an unexpected 10% gap down does not exceed 2% of total equity.',
          visualExampleTitle: 'Overnight Earnings Gap Through Stop-Loss',
          visualExampleDescription: 'Close: ₹500 | Stop: ₹485 (Risk ₹15) | Overnight News | Next Open: ₹440. Actual Loss: ₹60 per share (4x planned risk).',
          realWorldScenario: {
            headline: 'The Leveraged Overnight Gap Disaster',
            context: 'Trader uses 4x broker margin to hold a large swing trade into quarterly earnings.',
            decisionPoint: 'Company misses guidance; stock opens down 18%.',
            takeaway: 'Because of 4x leverage, the 18% gap wipes out 72% of total account capital in 1 second. Never hold leveraged positions into binary earnings events.'
          },
          guidedPracticeInstruction: 'Calculate the maximum permissible position size for an overnight swing trade assuming a potential 10% adverse gap.',
          applicationExercise: 'Review your watchlist and flag any stock reporting earnings within the next 48 hours.',
          masteryCheckSummary: 'Explain why a stop-loss cannot execute at your chosen price if the market gaps past it.'
        },
        activityType: 'CALCULATOR',
        mcqs: [
          {
            id: 'p3-m1-l04-q1',
            question: 'If you hold an equity position overnight with a planned stop-loss at ₹490, and the stock opens the next morning at ₹450 due to a severe overnight corporate scandal, what will your execution price be?',
            options: [
              { id: 'A', text: 'At or near the opening market price of ₹450 (or whatever bids are available), incurring a loss vastly larger than your planned ₹490 threshold' },
              { id: 'B', text: 'Exactly ₹490 because the exchange guarantees all stop prices' },
              { id: 'C', text: 'The broker will absorb the ₹40 difference as insurance' },
              { id: 'D', text: 'The trade will be automatically cancelled with zero loss' }
            ],
            correctOptionId: 'A',
            explanation: 'A stop-loss order cannot trade at prices that did not exist. When price gaps down past your stop overnight, the order triggers on the opening auction and fills at the prevailing market price (₹450), resulting in severe slippage.',
            difficulty: 'ADVANCED',
            conceptTested: 'Overnight Gap Slippage'
          },
          {
            id: 'p3-m1-l04-q2',
            question: 'How should a disciplined swing trader adjust position sizing when holding positions overnight compared to pure intraday day-trading?',
            options: [
              { id: 'A', text: 'Reduce position size and leverage so that an adverse opening gap (e.g. -5% to -10%) will not exceed the account’s total risk budget' },
              { id: 'B', text: 'Multiply position size by 5 to offset gap risk' },
              { id: 'C', text: 'Eliminate stop-losses completely during swing trading' },
              { id: 'D', text: 'Only hold positions overnight on Friday evenings' }
            ],
            correctOptionId: 'A',
            explanation: 'Because overnight gap risk cannot be micro-managed with intraday stops, swing position sizing must be conservative enough that a discontinuous gap will not produce an unacceptable account drawdown.',
            difficulty: 'ADVANCED',
            conceptTested: 'Swing Sizing Adjustment'
          }
        ],
        commonMisconceptions: [
          {
            myth: 'Stop-loss orders protect you 24 hours a day, including overnight.',
            reality: 'Stop-loss orders are completely inactive when the exchange is closed. If news breaks at 8:00 PM, the market will gap open at 9:15 AM regardless of where your stop was.',
            whyItMatters: 'Size for gap risk, not just daytime volatility.'
          }
        ],
        masteryEvidence: {
          requiredMcqScorePercent: 100,
          practicalDemonstration: 'Demonstrate overnight gap risk calculation for 3 swing candidates.'
        },
        skillIds: ['risk_management', 'position_sizing'],
        weaknessSignals: ['Holding Into Earnings', 'Ignoring Gap Risk']
      }
    ]
  },
  {
    moduleId: 'p3-m2',
    pillarId: 'pillar-3',
    orderIndex: 2,
    title: 'P3-M2 — Expectancy & R-Multiples',
    subtitle: 'R-Distribution, Payoff Ratios, Win Rate vs Asymmetry & The Law of 100 Trades',
    overview: 'Trading is an exercise in probability distribution. Master Van Tharp’s R-multiple framework, calculate mathematical expectancy, and balance win rate against payoff ratio.',
    lessonsCount: 4,
    estimatedHours: 2.5,
    lessons: [
      {
        lessonId: 'p3-m2-l01',
        moduleId: 'p3-m2',
        pillarId: 'pillar-3',
        orderIndex: 1,
        title: 'The R-Multiple Framework: Standardizing Market Language',
        purpose: 'Express all profits and losses in terms of R (initial risk) rather than misleading currency amounts or percentages.',
        objectives: [
          'Define 1R as your initial dollar risk on any trade',
          'Express profits as positive R-multiples (+2R, +3.5R) and losses as -1R',
          'Standardize performance across diverse asset classes and account sizes'
        ],
        concepts: ['R-Multiple Concept', 'Initial Risk Standardization', 'R-Distribution Profile'],
        prerequisites: ['p3-m1-l04'],
        difficulty: 'ADVANCED',
        estimatedTimeMinutes: 20,
        sourceInfluence: 'Van K. Tharp — The R-multiple framework for standardizing risk across all trading systems',
        lessonContent: {
          learningObjective: 'Translate all trading results into R-multiples to evaluate pure statistical performance.',
          whyThisMatters: 'Saying "I made ₹5,000" is meaningless. If you risked ₹50,000 to make ₹5,000, that was a terrible +0.1R trade. If you risked ₹500 to make ₹5,000, that was an elite +10R trade.',
          simpleExplanation: 'R is your standard measuring stick. If you risk ₹1,000 on a trade, that ₹1,000 is "1R". If you make ₹2,500, you made +2.5R. If you lose your planned stop, you lost -1.0R.',
          technicalExplanation: 'R-multiple = (Exit Price - Entry Price) / (Entry Price - Stop Price) for Longs. Expressing all historical trades in R creates a standardized distribution histogram that reveals the true statistical nature of your edge.',
          visualExampleTitle: 'R-Multiple Distribution Histogram',
          visualExampleDescription: 'Histogram of 100 trades: Losses clustered tightly at -1.0R, wins distributed with long right tail (+2R, +3R, +5R, +8R).',
          realWorldScenario: {
            headline: 'The Currency Illusion',
            context: 'Trader boasts: "I made ₹50,000 today!"',
            decisionPoint: 'Review of the trade reveals they risked ₹2,00,000 without a stop-loss.',
            takeaway: 'The trade was +0.25R with massive tail risk. Evaluating in rupees hides terrible risk management. Always evaluate in R.'
          },
          guidedPracticeInstruction: 'Convert a list of 5 recent trades from currency P&L into exact R-multiples.',
          applicationExercise: 'Record the R-multiple for every closed position in the Trader Journal.',
          masteryCheckSummary: 'Calculate the R-multiple for a trade with ₹500 entry, ₹480 stop, and ₹560 exit.'
        },
        activityType: 'CALCULATOR',
        mcqs: [
          {
            id: 'p3-m2-l01-q1',
            question: 'A trader buys a stock at ₹200 with an initial stop-loss placed at ₹190 (risking ₹10 per share). The trade is eventually closed at ₹235. What is the exact R-multiple result of this trade?',
            options: [
              { id: 'A', text: '+3.5R (Profit of ₹35 ÷ Initial Risk of ₹10 = +3.5R)' },
              { id: 'B', text: '+35.0R' },
              { id: 'C', text: '+0.35R' },
              { id: 'D', text: '+1.0R' }
            ],
            correctOptionId: 'A',
            explanation: 'Initial Risk (1R) = ₹200 - ₹190 = ₹10. Realized Profit = ₹235 - ₹200 = ₹35. R-Multiple = ₹35 / ₹10 = +3.5R. The trade produced 3.5 times the initial capital put at risk.',
            difficulty: 'ADVANCED',
            conceptTested: 'R-Multiple Calculation'
          },
          {
            id: 'p3-m2-l01-q2',
            question: 'Why is evaluating your performance in R-multiples vastly superior to tracking performance in nominal currency (Rupees) or raw percentage gains?',
            options: [
              { id: 'A', text: 'It standardizes performance relative to risk, removing distortions caused by varying position sizes, stock prices, or account capitalization' },
              { id: 'B', text: 'It automatically deducts taxes from your broker account' },
              { id: 'C', text: 'It is required by the Securities and Exchange Board of India' },
              { id: 'D', text: 'R-multiples guarantee that all future trades will be winners' }
            ],
            correctOptionId: 'A',
            explanation: 'Currency amounts mislead because they depend on capital size. Percentage gains mislead because a 10% gain on a stock with a 20% stop is actually poor risk management. R-multiples measure pure risk-adjusted decision quality.',
            difficulty: 'ADVANCED',
            conceptTested: 'R-Multiple Purpose'
          }
        ],
        commonMisconceptions: [
          {
            myth: 'Making ₹10,000 on a trade always means you are a skilled trader.',
            reality: 'If you risked ₹1,00,000 to make ₹10,000, you produced a miserable +0.1R trade that will eventually cause catastrophic loss when a trade goes wrong.',
            whyItMatters: 'Always evaluate gains relative to initial risk.'
          }
        ],
        masteryEvidence: {
          requiredMcqScorePercent: 100,
          practicalDemonstration: 'Convert 10 historical trades into R-multiples and plot an R-distribution.'
        },
        skillIds: ['performance_evaluation', 'risk_management'],
        weaknessSignals: ['Nominal Currency Bias', 'Ignoring R-Multiples']
      },
      {
        lessonId: 'p3-m2-l02',
        moduleId: 'p3-m2',
        pillarId: 'pillar-3',
        orderIndex: 2,
        title: 'The Mathematical Expectancy Formula',
        purpose: 'Calculate your trading system’s mathematical expectancy to verify that your edge produces positive profit per dollar risked.',
        objectives: [
          'Master the formula: Expectancy = (Win Rate × Average Win in R) - (Loss Rate × Average Loss in R)',
          'Calculate expected dollar return over a 100-trade sample',
          'Understand that positive expectancy guarantees profitability over large sample sizes despite losses'
        ],
        concepts: ['Mathematical Expectancy', 'System Expectancy in R', 'Win Rate vs Payoff Ratio', 'Long-Term Edge'],
        prerequisites: ['p3-m2-l01'],
        difficulty: 'ADVANCED',
        estimatedTimeMinutes: 25,
        sourceInfluence: 'Van K. Tharp — The Expectancy Equation and designing positive mathematical expectancy systems',
        lessonContent: {
          learningObjective: 'Calculate the mathematical expectancy of any trading system and evaluate its commercial viability.',
          whyThisMatters: 'Never trade a strategy with real money until you have proven its mathematical expectancy is positive. Trading with negative expectancy is identical to playing casino roulette.',
          simpleExplanation: 'Expectancy is how many dollars you expect to win on average for every single dollar you risk, across hundreds of trades. If your expectancy is +0.40R, you make 40 cents on every dollar risked.',
          technicalExplanation: 'Expectancy E = (P_win × W_avg) - (P_loss × L_avg). Example: Win Rate = 40% (0.40), Average Win = 2.5R. Loss Rate = 60% (0.60), Average Loss = 1.0R. E = (0.40 × 2.5) - (0.60 × 1.0) = 1.00 - 0.60 = +0.40R per trade. Over 100 trades risking ₹1,000 per trade, expected gain is 100 × 0.40 × ₹1,000 = ₹40,000.',
          visualExampleTitle: 'Expectancy Matrix Across Varied Win Rates',
          visualExampleDescription: '40% Win Rate with 1:2.5 Payoff = +0.40R (Profitable) | 70% Win Rate with 1:0.3 Payoff = -0.09R (Unprofitable).',
          realWorldScenario: {
            headline: 'The 70% Win Rate Trap',
            context: 'Scalper wins 7 out of 10 trades, making +0.3R on average wins (+2.1R total).',
            decisionPoint: 'On the 3 losing trades, scalper widens stops and loses -1.5R on average (-4.5R total).',
            takeaway: 'Net expectancy is (0.7 × 0.3) - (0.3 × 1.5) = 0.21 - 0.45 = -0.24R per trade. Despite a 70% win rate, the system is mathematically guaranteed to lose money over time.'
          },
          guidedPracticeInstruction: 'Calculate the expectancy of a strategy with 45% win rate, 2.0R average win, and 1.0R average loss.',
          applicationExercise: 'Input your paper trading historical stats into the Expectancy Calculator in Analytics.',
          masteryCheckSummary: 'State the expectancy formula and calculate the expected profit across 100 trades.'
        },
        activityType: 'CALCULATOR',
        mcqs: [
          {
            id: 'p3-m2-l02-q1',
            question: 'A systematic trading strategy generates a 40% win rate with an average winning trade of +2.5R, and a 60% loss rate with an average losing trade of -1.0R. What is the mathematical expectancy per trade of this system?',
            options: [
              { id: 'A', text: '+0.40R per trade ([0.40 × 2.5] - [0.60 × 1.0] = +0.40R)' },
              { id: 'B', text: '-0.20R per trade' },
              { id: 'C', text: '+1.50R per trade' },
              { id: 'D', text: '0.00R (Breakeven)' }
            ],
            correctOptionId: 'A',
            explanation: 'Winning component = 0.40 × 2.5R = +1.0R. Losing component = 0.60 × 1.0R = 0.60R. Expectancy = 1.0R - 0.6R = +0.40R. For every 1R risked, the system generates an average net profit of 0.40R over time.',
            difficulty: 'ADVANCED',
            conceptTested: 'Expectancy Formula Calculation'
          },
          {
            id: 'p3-m2-l02-q2',
            question: 'Why can a trading strategy with an impressive 80% win rate still result in complete bankruptcy over a 100-trade period?',
            options: [
              { id: 'A', text: 'If the trader cuts winners quickly for tiny gains (e.g. +0.2R) but lets losers run or widens stops (e.g. losing -3.0R on average losses), mathematical expectancy is severely negative' },
              { id: 'B', text: 'Because exchanges confiscate accounts that win more than 75% of the time' },
              { id: 'C', text: 'Because high win rates cause brokerage fees to multiply by 100' },
              { id: 'D', text: 'Because 80% win rates are mathematically impossible in financial markets' }
            ],
            correctOptionId: 'A',
            explanation: 'Win rate is only half the equation. If average losses are significantly larger than average wins (an inverted payoff ratio), even an 80% win rate produces negative expectancy: (0.80 × 0.2R) - (0.20 × 3.0R) = 0.16 - 0.60 = -0.44R.',
            difficulty: 'ADVANCED',
            conceptTested: 'High Win Rate Asymmetry Fallacy'
          }
        ],
        commonMisconceptions: [
          {
            myth: 'You need an 80% win rate to become wealthy in trading.',
            reality: 'Many of the greatest trend-following hedge funds in history have win rates between 35% and 45%. They make fortunes because their average wins are +3R to +8R while their losses are capped at -1R.',
            whyItMatters: 'Focus on asymmetry, not win rate.'
          }
        ],
        masteryEvidence: {
          requiredMcqScorePercent: 100,
          practicalDemonstration: 'Calculate mathematical expectancy accurately across 3 different strategy profiles.'
        },
        skillIds: ['performance_evaluation', 'backtesting_statistics'],
        weaknessSignals: ['Win Rate Obsession', 'Negative Expectancy Systems']
      },
      {
        lessonId: 'p3-m2-l03',
        moduleId: 'p3-m2',
        pillarId: 'pillar-3',
        orderIndex: 3,
        title: 'Win Rate vs Payoff Ratio: The Strategic Balance',
        purpose: 'Balance win rate and payoff ratio to design a trading style suited to your psychological tolerance.',
        objectives: [
          'Understand the inverse relationship between Win Rate and Payoff Ratio',
          'Evaluate Trend-Following systems (Low Win Rate 35%, High Payoff 1:3+) vs Mean-Reversion systems (High Win Rate 65%, Low Payoff 1:1)',
          'Select a strategic profile that you can execute with zero emotional breakdown'
        ],
        concepts: ['Win Rate vs Payoff Frontier', 'Trend-Following Profile', 'Mean-Reversion Profile', 'Psychological Fit'],
        prerequisites: ['p3-m2-l02'],
        difficulty: 'ADVANCED',
        estimatedTimeMinutes: 20,
        sourceInfluence: 'Van K. Tharp — Matching the trading system to your personal psychology and belief structures',
        lessonContent: {
          learningObjective: 'Choose an expectancy profile (Trend-Following vs Mean-Reversion) that matches your emotional tolerance.',
          whyThisMatters: 'If you need to be "right" frequently to feel good, trading a 35% win-rate trend-following system will cause you to abandon the strategy during normal losing streaks.',
          simpleExplanation: 'There are two ways to win in trading: strike out often but hit massive home runs (trend following), or hit lots of singles with rare strikeouts (swing trading). You must know which player you are.',
          technicalExplanation: 'The Breakeven Frontier: Required Win Rate = 1 / (1 + Payoff Ratio). If Payoff is 1:1, you need >50% win rate. If Payoff is 1:2, you only need >33.3% win rate. If Payoff is 1:3, you only need >25% win rate.',
          visualExampleTitle: 'The Breakeven Frontier Curve',
          visualExampleDescription: 'Payoff 1:1 -> 50% Win Rate | Payoff 1:2 -> 33.3% | Payoff 1:3 -> 25% | Payoff 1:5 -> 16.7%.',
          realWorldScenario: {
            headline: 'The Psychological Mismatch',
            context: 'Trader adopts a high-payoff trend-following strategy (35% win rate, 1:4 average payoff).',
            decisionPoint: 'Trader experiences 7 consecutive small 1R losses in a choppy month.',
            takeaway: 'Trader panics, abandons the strategy right before the next trade makes +12R. Match your system to your psychological tolerance for losing streaks.'
          },
          guidedPracticeInstruction: 'Calculate the minimum required win rate for a strategy with a 1:2.8 payoff ratio.',
          applicationExercise: 'Assess your personal tolerance: Can you comfortably handle 6 consecutive losses without breaking discipline?',
          masteryCheckSummary: 'Explain why higher payoff ratios lower the minimum required win rate.'
        },
        activityType: 'CALCULATOR',
        mcqs: [
          {
            id: 'p3-m2-l03-q1',
            question: 'What is the mathematically required minimum win rate for a trading system with a 1:2.0 average Risk-to-Reward Payoff Ratio to break even (before transaction costs)?',
            options: [
              { id: 'A', text: '33.33% (Required Win Rate = 1 ÷ [1 + 2.0] = 33.33%)' },
              { id: 'B', text: '50.00%' },
              { id: 'C', text: '66.66%' },
              { id: 'D', text: '75.00%' }
            ],
            correctOptionId: 'A',
            explanation: 'With a 1:2 payoff ratio, 1 win (+2R) perfectly offsets 2 losses (-2R). Therefore, winning 1 out of 3 trades (33.33%) achieves breakeven; anything above 33.33% produces net profitability.',
            difficulty: 'ADVANCED',
            conceptTested: 'Breakeven Win Rate Formula'
          },
          {
            id: 'p3-m2-l03-q2',
            question: 'Why do many retail traders psychologically struggle to trade high-expectancy trend-following systems despite their proven long-term profitability?',
            options: [
              { id: 'A', text: 'Because trend-following typically operates with a low win rate (30%–40%), requiring traders to endure frequent small losses and long flat periods between massive tail-risk wins' },
              { id: 'B', text: 'Because trend-following requires complex differential calculus on every trade' },
              { id: 'C', text: 'Because trend-following is only permitted for sovereign wealth funds' },
              { id: 'D', text: 'Because trend-following produces negative R-multiples on all wins' }
            ],
            correctOptionId: 'A',
            explanation: 'Human psychology craves the dopamine of being "right" on most trades. Enduring 60%–70% losing trades requires immense emotional discipline and deep trust in the law of large numbers.',
            difficulty: 'ADVANCED',
            conceptTested: 'Psychological Fit in System Design'
          }
        ],
        commonMisconceptions: [
          {
            myth: 'A strategy with a 1:3 risk-to-reward ratio will automatically make you rich.',
            reality: 'If your win rate with that 1:3 ratio drops to 15% (because targets are set unrealistically far away), the system has negative expectancy. Win rate and payoff must be balanced together.',
            whyItMatters: 'Both variables matter equally.'
          }
        ],
        masteryEvidence: {
          requiredMcqScorePercent: 100,
          practicalDemonstration: 'Calculate breakeven win rates across 4 different payoff ratios.'
        },
        skillIds: ['performance_evaluation', 'strategy_adherence'],
        weaknessSignals: ['Unrealistic Profit Targets', 'System Psychological Mismatch']
      },
      {
        lessonId: 'p3-m2-l04',
        moduleId: 'p3-m2',
        pillarId: 'pillar-3',
        orderIndex: 4,
        title: 'The Law of 100 Trades: Sample Size & Variance',
        purpose: 'Adopt the institutional perspective of the 100-trade sample size and become completely indifferent to the outcome of any single bet.',
        objectives: [
          'Understand that the outcome of any individual trade is essentially random noise',
          'Evaluate statistical streaks: Expecting 5 to 7 consecutive losses in any 100-trade sequence',
          'Commit to executing a 100-trade sample before drawing conclusions about strategy viability'
        ],
        concepts: ['Law of Large Numbers', '100-Trade Sample', 'Streak Probability', 'Emotional Detachment'],
        prerequisites: ['p3-m2-l03'],
        difficulty: 'ADVANCED',
        estimatedTimeMinutes: 20,
        sourceInfluence: 'Van K. Tharp & Mark Douglas — Thinking in probabilities and executing over statistically significant samples',
        lessonContent: {
          learningObjective: 'Shift your mindset from evaluating single trades to evaluating 100-trade distributions.',
          whyThisMatters: 'Amateur traders feel ecstatic after a win and devastated after a loss. Master traders feel nothing on individual trades; they only care about executing the next 100 trades with discipline.',
          simpleExplanation: 'A casino manager does not panic when a gambler wins ₹50,000 at the blackjack table. The casino knows that over the next 10,000 hands, the house edge will extract millions.',
          technicalExplanation: 'The Law of Large Numbers states that as the number of trials increases, the actual results will converge to the expected mathematical value. In a 50% win-rate system, the probability of at least one streak of 6 consecutive losses in 100 trades is >80%.',
          visualExampleTitle: 'Monte Carlo 100-Trade Simulation Paths',
          visualExampleDescription: '50 random simulation runs of the same +0.40R strategy. All 50 finish profitable after 100 trades, but all experience temporary drawdowns along the way.',
          realWorldScenario: {
            headline: 'The 3-Trade Strategy Hopper',
            context: 'Trader finds a great strategy, takes 3 trades, loses all 3 (-3R).',
            decisionPoint: 'Trader declares the strategy "useless" and switches to another system found on YouTube.',
            takeaway: 'Trader repeats this cycle every month for 5 years, constantly switching systems during normal drawdowns. Commit to a 100-trade sample before evaluating.'
          },
          guidedPracticeInstruction: 'Review a Monte Carlo simulation of 100 trades and observe the maximum drawdown streak.',
          applicationExercise: 'Set a goal: Execute your current strategy specification for 30 consecutive paper trades without changing a single rule.',
          masteryCheckSummary: 'Calculate the probability of consecutive losing streaks in a 100-trade sequence.'
        },
        activityType: 'SCENARIO_DECISION',
        mcqs: [
          {
            id: 'p3-m2-l04-q1',
            question: 'In a validated trading strategy with a genuine 50% win rate and positive expectancy, what is the statistical likelihood of encountering a losing streak of 5 or more consecutive losses within a typical 100-trade sample?',
            options: [
              { id: 'A', text: 'Greater than 80% — statistical clustering guarantees that multi-loss streaks are normal and expected occurrences over 100 trials' },
              { id: 'B', text: 'Exactly 0% because win rate is 50%' },
              { id: 'C', text: 'Less than 0.001%' },
              { id: 'D', text: 'Losing streaks only happen if the broker manipulates prices' }
            ],
            correctOptionId: 'A',
            explanation: 'Basic binomial probability proves that in any 100-trial sequence of independent 50/50 events, there is an 81.3% probability of seeing at least 5 consecutive losses, and a >50% chance of 6 consecutive losses.',
            difficulty: 'ADVANCED',
            conceptTested: 'Loss Streak Probability'
          },
          {
            id: 'p3-m2-l04-q2',
            question: 'What is the mindset difference between an amateur retail trader and a professional institutional trader regarding any individual trade outcome?',
            options: [
              { id: 'A', text: 'The professional views an individual trade as merely one random data point among a 100-trade statistical distribution, while the amateur attaches their entire self-worth and emotional state to that single trade' },
              { id: 'B', text: 'The professional knows with 100% certainty that the trade will win before entering' },
              { id: 'C', text: 'The professional never checks their trade journal' },
              { id: 'D', text: 'The amateur uses smaller position sizes than the professional' }
            ],
            correctOptionId: 'A',
            explanation: 'Thinking in probabilities means accepting that any individual trade outcome is essentially random. Your edge only manifests over a sample of 50 to 100 disciplined executions.',
            difficulty: 'ADVANCED',
            conceptTested: 'Probabilistic Thinking'
          }
        ],
        commonMisconceptions: [
          {
            myth: 'If a strategy loses 4 times in a row, the strategy is broken and should be changed.',
            reality: 'A 4-trade losing streak is completely normal in any strategy. Evaluating a strategy on 4 trades is like judging an Olympic archer by 4 arrows shot in a hurricane.',
            whyItMatters: 'Judge strategies over 100 trades, not 4.'
          }
        ],
        masteryEvidence: {
          requiredMcqScorePercent: 100,
          practicalDemonstration: 'Complete a 30-trade disciplined test sequence without rule drift.'
        },
        skillIds: ['strategy_adherence', 'performance_evaluation', 'execution_discipline'],
        weaknessSignals: ['Strategy Hopping', 'Short-Term Outcome Bias']
      }
    ]
  },
  {
    moduleId: 'p3-m3',
    pillarId: 'pillar-3',
    orderIndex: 3,
    title: 'P3-M3 — System Robustness & Testing',
    subtitle: 'In-Sample vs Out-of-Sample, Curve Fitting, Survivorship Bias & Regime Stress Testing',
    overview: 'Connect P2-M6 strategy specifications to quantitative backtesting. Prevent curve-fitting, detect look-ahead bias and data leakage, and stress-test systems across varied market regimes.',
    lessonsCount: 4,
    estimatedHours: 2.5,
    lessons: [
      {
        lessonId: 'p3-m3-l01',
        moduleId: 'p3-m3',
        pillarId: 'pillar-3',
        orderIndex: 1,
        title: 'The Curve-Fitting Trap & Over-Optimization',
        purpose: 'Recognize the fatal trap of curve-fitting parameters to past market data and preserve strategy robustness.',
        objectives: [
          'Understand curve fitting (optimizing rules to fit historical noise rather than genuine market inefficiencies)',
          'Identify parameter sensitivity (if 20 EMA makes profit but 19 EMA or 21 EMA loses money, the system is over-optimized)',
          'Design robust, parameter-tolerant trading rules with wide plateaus of profitability'
        ],
        concepts: ['Curve Fitting', 'Over-Optimization', 'Parameter Sensitivity', 'Profit Plateau'],
        prerequisites: ['p3-m2-l04'],
        difficulty: 'ADVANCED',
        estimatedTimeMinutes: 25,
        sourceInfluence: 'Van K. Tharp & John J. Murphy — Developing robust trading systems, avoiding curve-fitting, and parameter sensitivity testing',
        lessonContent: {
          learningObjective: 'Design trading rules that remain robust across parameter variations rather than hyper-optimized to past noise.',
          whyThisMatters: 'A curve-fitted system looks brilliant in backtesting with a 90% win rate, but collapses and loses money immediately when deployed in live trading.',
          simpleExplanation: 'If you tailor a suit so tight that it only fits you when you stand in one exact pose, the suit will tear the second you walk. A curve-fitted system tears the second live trading starts.',
          technicalExplanation: 'Curve fitting occurs when a trader adds excessive filters and specific parameters (e.g. RSI < 31.4, Stop = 1.37 ATR) until every historical loss in the dataset is eliminated. Real edge exhibits parameter plateaus: the system should work equally well with 18, 20, or 22 EMAs.',
          visualExampleTitle: 'Fragile Spike vs Robust Profit Plateau',
          visualExampleDescription: 'Left: Isolated spike where only 20 EMA works (fragile curve-fit). Right: Broad plateau where 15 to 30 EMAs all show positive expectancy (robust).',
          realWorldScenario: {
            headline: 'The 92% Backtest That Lost Everything',
            context: 'Trader optimizes 14 indicators on historical data until backtest shows ₹10,00,000 profit.',
            decisionPoint: 'Trader launches system live with real money.',
            takeaway: 'System loses 15 consecutive trades in the first week. The strategy was over-fitted to past noise with zero predictive robustness.'
          },
          guidedPracticeInstruction: 'Test a strategy with 18, 20, and 22 EMA parameters to inspect if performance remains stable across the range.',
          applicationExercise: 'Strip away complex, hyper-specific indicator parameters from your P2-M6 strategy specification.',
          masteryCheckSummary: 'Explain why broad parameter plateaus are necessary to confirm system robustness.'
        },
        activityType: 'SPEC_BUILDER',
        mcqs: [
          {
            id: 'p3-m3-l01-q1',
            question: 'What is "Curve Fitting" (Over-Optimization) in algorithmic and systematic trading strategy development?',
            options: [
              { id: 'A', text: 'Adding excessive rules and hyper-specific parameters to make a strategy fit historical past data perfectly, which captures past random noise rather than a repeatable future market edge' },
              { id: 'B', text: 'Drawing curved trendlines instead of straight lines' },
              { id: 'C', text: 'Fitting a candlestick chart onto a mobile screen' },
              { id: 'D', text: 'Trading options contracts with curved delta profiles' }
            ],
            correctOptionId: 'A',
            explanation: 'Curve fitting tailors rules to historical accidents of data. Because the future will never replicate the past in exact detail, curve-fitted systems fail rapidly when exposed to live forward market data.',
            difficulty: 'ADVANCED',
            conceptTested: 'Curve Fitting Concept'
          },
          {
            id: 'p3-m3-l01-q2',
            question: 'How does a professional quantitative trader verify that a moving-average parameter (such as a 20 EMA) is robust rather than curve-fitted?',
            options: [
              { id: 'A', text: 'By performing a parameter sensitivity analysis to verify that neighboring values (e.g. 18, 19, 21, 22 EMA) also produce profitable, stable results (a parameter plateau)' },
              { id: 'B', text: 'By asking their broker if 20 EMA is popular' },
              { id: 'C', text: 'By only testing the strategy on a single day of data' },
              { id: 'D', text: 'By doubling position size whenever the parameter triggers' }
            ],
            correctOptionId: 'A',
            explanation: 'A robust system exhibits parameter tolerance: performance should remain healthy across a broad neighborhood of values. If changing a parameter from 20 to 21 causes the strategy to collapse, it is an over-optimized curve fit.',
            difficulty: 'ADVANCED',
            conceptTested: 'Parameter Sensitivity Analysis'
          }
        ],
        commonMisconceptions: [
          {
            myth: 'The goal of backtesting is to optimize rules until the strategy has zero losing trades.',
            reality: 'Eliminating all losses in backtesting is the definition of curve fitting. A robust system has losses in backtesting that mirror the realistic distribution of live market friction.',
            whyItMatters: 'Embrace realistic losses in testing.'
          }
        ],
        masteryEvidence: {
          requiredMcqScorePercent: 100,
          practicalDemonstration: 'Perform parameter sensitivity testing across 3 parameter variations.'
        },
        skillIds: ['backtesting_statistics', 'strategy_adherence'],
        weaknessSignals: ['Over-Optimizing Rules', 'Fragile Parameter Dependencies']
      },
      {
        lessonId: 'p3-m3-l02',
        moduleId: 'p3-m3',
        pillarId: 'pillar-3',
        orderIndex: 2,
        title: 'In-Sample vs Out-of-Sample Testing & Walk-Forward Validation',
        purpose: 'Divide historical data into In-Sample (training) and Out-of-Sample (validation) datasets to verify predictive edge.',
        objectives: [
          'Split data into 70% In-Sample (discovery/calibration) and 30% Out-of-Sample (blind testing)',
          'Understand Walk-Forward Analysis to simulate rolling live forward execution',
          'Reject any strategy where Out-of-Sample expectancy degrades by more than 40%'
        ],
        concepts: ['In-Sample Dataset', 'Out-of-Sample Blind Testing', 'Walk-Forward Analysis', 'Edge Degradation Ratio'],
        prerequisites: ['p3-m3-l01'],
        difficulty: 'ADVANCED',
        estimatedTimeMinutes: 25,
        sourceInfluence: 'Van K. Tharp — Quantitative system validation, blind testing, and walk-forward verification',
        lessonContent: {
          learningObjective: 'Validate trading strategies using rigorous Out-of-Sample blind testing protocols.',
          whyThisMatters: 'Testing a strategy on the exact same data used to invent it is cheating. Only blind Out-of-Sample data reveals whether your rules have true predictive edge.',
          simpleExplanation: 'Imagine studying for an exam. In-Sample is the practice homework. Out-of-Sample is the real exam with new questions you have never seen before.',
          technicalExplanation: 'Split historical data chronologically: 2020–2023 is In-Sample (used to formulate rules). Once locked, the rules are tested blindly on 2024 data (Out-of-Sample). If expectancy holds within 70% of in-sample results, the strategy is validated.',
          visualExampleTitle: 'Chronological Data Split: In-Sample vs Out-of-Sample',
          visualExampleDescription: '[2021 - 2023: In-Sample Calibration (70%)] =====> [2024: Out-of-Sample Blind Test (30%)].',
          realWorldScenario: {
            headline: 'The Failed Out-of-Sample Test',
            context: 'Strategy shows +0.65R expectancy on 2021–2023 data.',
            decisionPoint: 'Trader runs blind test on 2024 out-of-sample data.',
            takeaway: 'Expectancy drops to -0.15R on 2024 data. Strategy failed validation. The out-of-sample test saved the trader from risking real capital on an unviable system.'
          },
          guidedPracticeInstruction: 'Define the in-sample and out-of-sample date boundaries for your backtest in BacktestView.',
          applicationExercise: 'Record both in-sample and out-of-sample performance metrics in your strategy testing log.',
          masteryCheckSummary: 'Explain why out-of-sample testing is the acid test of trading system validity.'
        },
        activityType: 'SPEC_BUILDER',
        mcqs: [
          {
            id: 'p3-m3-l02-q1',
            question: 'Why is it mandatory in quantitative backtesting to test a strategy on an "Out-of-Sample" dataset that was NEVER touched during rule development?',
            options: [
              { id: 'A', text: 'To evaluate how the strategy performs on unseen market data, proving whether the edge is a genuine predictive market inefficiency or merely an over-optimized historical accident' },
              { id: 'B', text: 'Because exchanges only keep 30 days of historical data' },
              { id: 'C', text: 'Because in-sample data is encrypted by clearing houses' },
              { id: 'D', text: 'Out-of-sample testing is required to qualify for tax deductions' }
            ],
            correctOptionId: 'A',
            explanation: 'In-sample data was already seen by the trader when choosing parameters. Testing on fresh, unseen out-of-sample data simulates live future trading and provides the only reliable measure of future expectancy.',
            difficulty: 'ADVANCED',
            conceptTested: 'Out-of-Sample Purpose'
          },
          {
            id: 'p3-m3-l02-q2',
            question: 'If a strategy generates +0.80R expectancy In-Sample, but drops to -0.10R expectancy on Out-of-Sample data, what must the systematic trader conclude?',
            options: [
              { id: 'A', text: 'The strategy is over-fitted and invalid for live trading; the in-sample performance was an illusion of curve-fitting' },
              { id: 'B', text: 'The out-of-sample market data was corrupted by the broker' },
              { id: 'C', text: 'The trader should immediately start live trading with double leverage' },
              { id: 'D', text: 'The strategy works perfectly and the test should be ignored' }
            ],
            correctOptionId: 'A',
            explanation: 'A collapse in out-of-sample performance is definitive mathematical proof of curve-fitting. The strategy capitalized on past noise rather than a robust market structural reality.',
            difficulty: 'ADVANCED',
            conceptTested: 'Out-of-Sample Failure Interpretation'
          }
        ],
        commonMisconceptions: [
          {
            myth: 'If a backtest covers 5 years, you don’t need out-of-sample testing.',
            reality: 'No matter how long your dataset is, if you used all 5 years to adjust and tweak your parameters, the entire 5 years is In-Sample data. You still have zero out-of-sample validation.',
            whyItMatters: 'Always reserve untouched data for blind validation.'
          }
        ],
        masteryEvidence: {
          requiredMcqScorePercent: 100,
          practicalDemonstration: 'Configure an in-sample / out-of-sample split and audit the edge degradation ratio.'
        },
        skillIds: ['backtesting_statistics', 'strategy_adherence'],
        weaknessSignals: ['In-Sample Testing Only', 'Ignoring Edge Degradation']
      },
      {
        lessonId: 'p3-m3-l03',
        moduleId: 'p3-m3',
        pillarId: 'pillar-3',
        orderIndex: 3,
        title: 'Data Traps: Survivorship Bias, Look-Ahead Bias, & Slippage Reality',
        purpose: 'Eliminate deadly backtesting errors: survivorship bias, look-ahead leakage, and zero-slippage assumptions.',
        objectives: [
          'Detect Survivorship Bias (testing only on companies currently in the index, ignoring bankrupt delisted stocks)',
          'Identify Look-Ahead Bias (using information in the entry rule that was not available at the execution second)',
          'Factor in realistic transaction friction: Spread, Slippage, STT, and Turnover Charges'
        ],
        concepts: ['Survivorship Bias', 'Look-Ahead Bias', 'Data Leakage', 'Friction Modeling'],
        prerequisites: ['p3-m3-l02'],
        difficulty: 'ADVANCED',
        estimatedTimeMinutes: 20,
        sourceInfluence: 'Van K. Tharp & John J. Murphy — Backtesting traps, survivorship errors, and transaction cost realities',
        lessonContent: {
          learningObjective: 'Audit backtesting models to eliminate survivorship bias, look-ahead bias, and unrealistic fill assumptions.',
          whyThisMatters: 'Backtesting without factoring in slippage and taxes produces fantasy equity curves that turn into real-world cash incinerators.',
          simpleExplanation: 'If you test a strategy today using only the current NIFTY 50 stocks, you forgot all the companies that went bankrupt and were kicked out of the index over the last 10 years. That’s survivorship bias.',
          technicalExplanation: 'Look-Ahead Bias occurs when an algorithm uses data from bar close (e.g. daily high) to trigger a trade at bar open. Slippage Modeling: In fast markets, fills occur 1 to 3 ticks worse than trigger prices; omitting this friction inflates expectancy by up to 50%.',
          visualExampleTitle: 'Theoretical Fantasy Curve vs Friction-Adjusted Reality',
          visualExampleDescription: 'Blue Line (Zero slippage/fees): +140% gain | Orange Line (Realistic STT + 2 tick slippage): +38% gain.',
          realWorldScenario: {
            headline: 'The Look-Ahead Bug',
            context: 'Trader builds algorithm that buys when Daily Close > Daily Open.',
            decisionPoint: 'Backtest shows a 99% win rate and ₹50,00,000 profit.',
            takeaway: 'The code evaluated the Daily Close to enter at the Daily Open! In live trading, you cannot know the close until the day is already over. Classic look-ahead bias.'
          },
          guidedPracticeInstruction: 'Inspect a backtest report and verify that STT, brokerage, and 1-tick slippage are incorporated.',
          applicationExercise: 'Audit your P2-M6 strategy rules to guarantee no trigger relies on data unavailable at the moment of entry.',
          masteryCheckSummary: 'Define Survivorship Bias and explain why testing on current index members distorts results.'
        },
        activityType: 'SPEC_BUILDER',
        mcqs: [
          {
            id: 'p3-m3-l03-q1',
            question: 'What is "Survivorship Bias" in stock market historical backtesting?',
            options: [
              { id: 'A', text: 'Backtesting a strategy using only companies that currently exist in the index today, completely ignoring companies that suffered catastrophic declines, went bankrupt, or were delisted during the historical period' },
              { id: 'B', text: 'Testing strategies on survivalist supply companies' },
              { id: 'C', text: 'A biological study of trader longevity' },
              { id: 'D', text: 'A requirement that algorithms run 24 hours without crashing' }
            ],
            correctOptionId: 'A',
            explanation: 'Testing only today’s index constituents creates a massive artificial upward bias because the sample only contains the "winners" that survived, ignoring the dozens of stocks that collapsed and were removed from the index.',
            difficulty: 'ADVANCED',
            conceptTested: 'Survivorship Bias'
          },
          {
            id: 'p3-m3-l03-q2',
            question: 'What is "Look-Ahead Bias" (Data Leakage) in backtesting simulation?',
            options: [
              { id: 'A', text: 'An algorithmic flaw where the calculation of an entry signal uses price data (such as the session close or high) that was not yet known or available at the actual moment of trade execution' },
              { id: 'B', text: 'Looking ahead to next week’s economic calendar' },
              { id: 'C', text: 'Projecting Fibonacci extensions into the future' },
              { id: 'D', text: 'Reading financial news before market open' }
            ],
            correctOptionId: 'A',
            explanation: 'Look-ahead bias accidentally feeds future information into historical execution logic. In the simulation, the computer "cheats" by knowing whether the bar will finish green before entering at the open.',
            difficulty: 'ADVANCED',
            conceptTested: 'Look-Ahead Bias'
          }
        ],
        commonMisconceptions: [
          {
            myth: 'Slippage is too small to matter in backtesting.',
            reality: 'For intraday strategies, a 1-tick slippage per trade across 200 trades can reduce net profit by 30% to 50%, transforming a winning strategy into a losing one.',
            whyItMatters: 'Always model realistic execution drag.'
          }
        ],
        masteryEvidence: {
          requiredMcqScorePercent: 100,
          practicalDemonstration: 'Identify look-ahead bias and survivorship bias in sample strategy code.'
        },
        skillIds: ['backtesting_statistics', 'strategy_adherence'],
        weaknessSignals: ['Ignoring Slippage in Testing', 'Data Leakage Bugs']
      },
      {
        lessonId: 'p3-m3-l04',
        moduleId: 'p3-m3',
        pillarId: 'pillar-3',
        orderIndex: 4,
        title: 'Regime Stress-Testing: The 4 Market Seasons',
        purpose: 'Stress-test your strategy across the 4 major market regimes: Bull Trend, Bear Trend, Range/Chop, and High-Volatility Shock.',
        objectives: [
          'Classify historical market periods into the 4 Regimes (Strong Trend, Range, Volatility Spike, Crisis Bear)',
          'Evaluate how your strategy behaves in its worst-case hostile regime (e.g. trend strategy in choppy range)',
          'Implement regime circuit-breakers to reduce size or pause trading during hostile regimes'
        ],
        concepts: ['4 Market Regimes', 'Hostile Regime Stress Test', 'Regime Filter', 'Maximum Drawdown Tolerance'],
        prerequisites: ['p3-m3-l03'],
        difficulty: 'ADVANCED',
        estimatedTimeMinutes: 25,
        sourceInfluence: 'Van K. Tharp & John J. Murphy — Market regime classification and system robustness across changing environments',
        lessonContent: {
          learningObjective: 'Stress-test trading systems across historical market regimes to verify survival during hostile seasons.',
          whyThisMatters: 'A strategy that makes 40% in a smooth bull market can lose 60% when the market shifts into a choppy, sideways regime. Know your system’s hostile season.',
          simpleExplanation: 'You would not test a four-wheel-drive truck only on dry pavement. You must test it in mud, snow, ice, and sand to know where it breaks down.',
          technicalExplanation: 'The 4 Regimes: 1) Low Volatility Bull (Trending Up), 2) High Volatility Bear (Panics & Liquidations), 3) Quiet Consolidation (Mean-Reverting Range), 4) High Volatility Chop (Violent Whipsaws). Robust systems survive hostile regimes with minimal drawdown.',
          visualExampleTitle: 'Performance by Market Regime Breakdown',
          visualExampleDescription: 'Bull Trend: +14.2R | Bear Trend: +4.1R | Quiet Range: -1.2R | Violent Chop: -2.8R. Total: +14.3R (Safe & Resilient).',
          realWorldScenario: {
            headline: 'The Trend System in a 6-Month Range',
            context: 'Breakout trend strategy performed brilliantly in 2021 bull run.',
            decisionPoint: 'In 2022, market enters a 6-month horizontal range.',
            takeaway: 'Strategy took 18 consecutive false breakout losses because the trader had no regime filter or maximum drawdown circuit-breaker. Stress-test across regimes before deploying.'
          },
          guidedPracticeInstruction: 'Review the performance of your strategy across a historical high-volatility regime (e.g. March 2020).',
          applicationExercise: 'Establish a regime filter: Pause breakout trading when ADX < 20 or ATR reaches historical highs.',
          masteryCheckSummary: 'Describe the 4 market regimes and explain which regime is most hostile to trend-following systems.'
        },
        activityType: 'SPEC_BUILDER',
        mcqs: [
          {
            id: 'p3-m3-l04-q1',
            question: 'Which market regime is inherently the most hostile and causes the highest rate of false breakouts for a trend-following breakout strategy?',
            options: [
              { id: 'A', text: 'A low-momentum, choppy, mean-reverting range where price continuously tests resistance and breaks down without follow-through' },
              { id: 'B', text: 'A strong secular bull market making consecutive new highs' },
              { id: 'C', text: 'A clean trending market with rising 20/50 EMAs' },
              { id: 'D', text: 'Market regimes have zero impact on strategy performance' }
            ],
            correctOptionId: 'A',
            explanation: 'Trend-following strategies thrive on momentum expansion. In a choppy, directionless range, breakout attempts are met with mean-reversion, causing consecutive whip-saw losses.',
            difficulty: 'ADVANCED',
            conceptTested: 'Hostile Regime Recognition'
          },
          {
            id: 'p3-m3-l04-q2',
            question: 'What is the primary objective of "Regime Stress-Testing" before committing real capital to an automated or systematic trading playbook?',
            options: [
              { id: 'A', text: 'To verify that the maximum historical drawdown experienced during the strategy’s most hostile market regime remains within your psychological and financial survival boundaries' },
              { id: 'B', text: 'To guarantee that the strategy makes money in 100% of all market sessions' },
              { id: 'C', text: 'To eliminate the need for position sizing' },
              { id: 'D', text: 'To find the single day where the strategy made the most money' }
            ],
            correctOptionId: 'A',
            explanation: 'Every strategy has an Achilles heel. Regime stress-testing reveals the worst-case drawdown you will experience when market conditions turn hostile, allowing you to establish capital survival buffers in advance.',
            difficulty: 'ADVANCED',
            conceptTested: 'Regime Stress Testing Objective'
          }
        ],
        commonMisconceptions: [
          {
            myth: 'A truly great trading strategy makes money in every single market regime.',
            reality: 'No strategy makes money in all regimes. Trend strategies lose in ranges; mean-reversion strategies get crushed in explosive breakouts. Elite traders accept their hostile season and manage risk.',
            whyItMatters: 'Survive the hostile regime to profit in your prime regime.'
          }
        ],
        masteryEvidence: {
          requiredMcqScorePercent: 100,
          practicalDemonstration: 'Stress-test a strategy across 2 distinct historical market regimes.'
        },
        skillIds: ['backtesting_statistics', 'strategy_adherence', 'market_structure'],
        weaknessSignals: ['Trading One Regime Only', 'Ignoring Regime Transitions']
      }
    ]
  },
  {
    moduleId: 'p3-m4',
    pillarId: 'pillar-3',
    orderIndex: 4,
    title: 'P3-M4 — Trading Psychology II',
    subtitle: 'Behavioral Signals: Overtrading, Moving Stops, Revenge Trading & Overconfidence',
    overview: 'Analyze actual trading terminal telemetry. Detect subconscious behavioral patterns: increasing size after wins/losses, hesitation, moving stops, premature profit-taking, and confirmation bias.',
    lessonsCount: 4,
    estimatedHours: 2.5,
    lessons: [
      {
        lessonId: 'p3-m4-l01',
        moduleId: 'p3-m4',
        pillarId: 'pillar-3',
        orderIndex: 1,
        title: 'Behavioral Signal Detection: The Post-Loss Escalation Pattern',
        purpose: 'Detect telemetry patterns where order sizes increase or trade frequency accelerates immediately following a loss.',
        objectives: [
          'Recognize behavioral patterns: Increasing size after losses (Martingale tilt)',
          'Understand how LPU TradeLearn’s Weakness Engine flags revenge escalation',
          'Deploy automated cool-down protocols before capital is destroyed'
        ],
        concepts: ['Post-Loss Escalation Signal', 'Martingale Tilt', 'Weakness Engine Telemetry', 'Cool-Down Protocols'],
        prerequisites: ['p3-m3-l04'],
        difficulty: 'ADVANCED',
        estimatedTimeMinutes: 25,
        sourceInfluence: 'Alexander Elder & Van K. Tharp — Recognizing self-destructive behavioral patterns in order execution records',
        lessonContent: {
          learningObjective: 'Identify behavioral telemetry signals of revenge trading in your execution history.',
          whyThisMatters: 'Traders rarely admit they are revenge trading in the heat of the moment. Analyzing actual trade timestamps and order sizes provides indisputable objective proof.',
          simpleExplanation: 'Your trading ledger doesn’t lie. If you trade 2x bigger 90 seconds after a loss, you are on tilt, regardless of what your rational mind tells you.',
          technicalExplanation: 'The Weakness Engine monitors: Inter-trade duration < 3 minutes + Order quantity > 1.5x previous loss + Zero pre-trade checklist logged. This tri-factor signature flags an active "Revenge Escalation" behavioral signal.',
          visualExampleTitle: 'Revenge Escalation Telemetry Signature',
          visualExampleDescription: 'Trade 1 (Loss ₹1,000, 10:14 AM) -> Trade 2 (200 shares, Loss ₹2,400, 10:16 AM) -> Triggered: "Revenge Escalation Detected".',
          realWorldScenario: {
            headline: 'The Telemetry Audit',
            context: 'Trader claims: "I never revenge trade."',
            decisionPoint: 'LPU TradeLearn Weakness Engine audits last month’s data and reveals 6 clusters where 3 trades were taken within 4 minutes of a loss.',
            takeaway: 'Objective evidence eliminates denial. The trader recognized the unconscious habit and implemented a mandatory 15-minute terminal lock.'
          },
          guidedPracticeInstruction: 'Inspect your paper trading history to see if any trades were executed within 5 minutes of a prior loss.',
          applicationExercise: 'Respond to a Weakness Engine prompt by completing the recommended cool-down chart drill.',
          masteryCheckSummary: 'Explain why objective telemetry is more reliable than self-reporting in psychology.'
        },
        activityType: 'SCENARIO_DECISION',
        mcqs: [
          {
            id: 'p3-m4-l01-q1',
            question: 'What objective telemetry pattern in a trading account’s order history provides the clearest evidence of an active "Revenge Trading" behavioral spiral?',
            options: [
              { id: 'A', text: 'Submitting a new order with increased position size within a few minutes of taking a loss, without logging a completed pre-trade checklist' },
              { id: 'B', text: 'Taking a 2-hour walk after a losing trade' },
              { id: 'C', text: 'Reviewing past journal entries on a weekend' },
              { id: 'D', text: 'Reducing position size to 0.5% after a difficult trading session' }
            ],
            correctOptionId: 'A',
            explanation: 'Rapid re-entry with increased size following an adverse outcome is the classic biometric signature of emotional revenge tilt, attempting to force the market to repay lost money.',
            difficulty: 'ADVANCED',
            conceptTested: 'Revenge Telemetry Detection'
          },
          {
            id: 'p3-m4-l01-q2',
            question: 'Why does LPU TradeLearn describe behavioral signals as "patterns of decision quality" rather than diagnosing emotional personality traits?',
            options: [
              { id: 'A', text: 'Because trading education evaluates objective execution behavior and rule adherence, not medical or psychological diagnoses' },
              { id: 'B', text: 'Because software algorithms cannot display words longer than 10 letters' },
              { id: 'C', text: 'Because psychological labels are patented by universities' },
              { id: 'D', text: 'Because emotions have zero impact on trading results' }
            ],
            correctOptionId: 'A',
            explanation: 'LPU TradeLearn focuses strictly on observable behavioral evidence (e.g. "Your recent responses show repeated hesitation after consecutive losses") to provide actionable, rule-based improvements without psychoanalysis.',
            difficulty: 'ADVANCED',
            conceptTested: 'Behavioral Signal Framing'
          }
        ],
        commonMisconceptions: [
          {
            myth: 'You can control revenge trading simply by promising yourself you will never do it again.',
            reality: 'Willpower fails during emotional tilt. Only hard mechanical barriers (such as daily loss limits, terminal lockouts, and mandatory checklists) successfully prevent revenge trading.',
            whyItMatters: 'Rely on systems, not willpower.'
          }
        ],
        masteryEvidence: {
          requiredMcqScorePercent: 100,
          practicalDemonstration: 'Identify revenge trading telemetry in sample execution logs.'
        },
        skillIds: ['execution_discipline', 'risk_management'],
        weaknessSignals: ['Post-Loss Escalation', 'Rapid-Fire Revenge Re-entry']
      },
      {
        lessonId: 'p3-m4-l02',
        moduleId: 'p3-m4',
        pillarId: 'pillar-3',
        orderIndex: 2,
        title: 'Overconfidence & Sizing Expansion After Winning Streaks',
        purpose: 'Prevent the "God Complex" where winning streaks tempt traders into dangerous position size expansion.',
        objectives: [
          'Recognize overconfidence bias following 4 to 6 consecutive wins',
          'Understand why increasing position size at the peak of a winning streak magnifies subsequent normal losses',
          'Enforce strict adherence to fixed-fractional sizing regardless of recent win streaks'
        ],
        concepts: ['Overconfidence Bias', 'Peak Sizing Trap', 'Dopamine Euphoria', 'Streak Invariance'],
        prerequisites: ['p3-m4-l01'],
        difficulty: 'ADVANCED',
        estimatedTimeMinutes: 20,
        sourceInfluence: 'Alexander Elder & Van K. Tharp — The psychology of winning, avoiding euphoria, and maintaining sizing discipline',
        lessonContent: {
          learningObjective: 'Maintain sizing discipline during winning streaks and eliminate overconfidence expansion.',
          whyThisMatters: 'Winning 5 trades in a row makes traders feel invincible. They double their size on trade #6, take a normal 1R loss, and wipe out all 5 prior wins in a single blow.',
          simpleExplanation: 'When you are winning, you feel like the smartest person in the room. That is the exact moment the market is preparing to humble you.',
          technicalExplanation: 'Dopamine surges after consecutive wins reduce risk perception. Traders abandon their 1% rule and risk 3% or 5%. Because drawdowns are mathematically inevitable, taking an oversized loss at the peak of an equity curve destroys geometric compounding.',
          visualExampleTitle: 'The Winning Streak Sizing Trap',
          visualExampleDescription: 'Trades 1-5: Risk ₹1,000 -> +5R (+₹5,000) | Trade 6: Risk ₹6,000 (feeling invincible) -> Loss of -₹6,000. Net result: -₹1,000 despite 83% win rate!',
          realWorldScenario: {
            headline: 'The Monday Euphoria Wiped Out by Friday',
            context: 'Trader wins 6 consecutive trades from Monday to Wednesday, up ₹18,000.',
            decisionPoint: 'On Thursday, feeling unstoppable, trader buys 4x normal size on a "guaranteed setup".',
            takeaway: 'Trade reverses, losing ₹24,000. All weekly profits plus ₹6,000 of principal vanished. Sizing must remain invariant to recent streaks.'
          },
          guidedPracticeInstruction: 'Review a simulated sequence where sizing was expanded after 4 wins and calculate the net damage.',
          applicationExercise: 'Enforce a rule: Position sizing percentage NEVER increases based on recent win streaks.',
          masteryCheckSummary: 'Explain why increasing position size after winning streaks destroys geometric growth.'
        },
        activityType: 'SCENARIO_DECISION',
        mcqs: [
          {
            id: 'p3-m4-l02-q1',
            question: 'Why does increasing position size immediately following a streak of 4 or 5 consecutive winning trades frequently destroy weeks of trading profits in a single loss?',
            options: [
              { id: 'A', text: 'Because taking an oversized position right before a normal statistical loss wipes out multiple smaller 1R gains earned during the streak' },
              { id: 'B', text: 'Because exchanges place a special surcharge on trades following winning streaks' },
              { id: 'C', text: 'Because winning streaks trigger broker audits' },
              { id: 'D', text: 'Because moving averages reverse their direction after 5 wins' }
            ],
            correctOptionId: 'A',
            explanation: 'Winning streaks breed overconfidence. If you make +1R on five trades (+5R) and then risk 5R on the next trade because you feel lucky, a single normal loss wipes out 100% of your accumulated gains.',
            difficulty: 'ADVANCED',
            conceptTested: 'Post-Win Sizing Trap'
          },
          {
            id: 'p3-m4-l02-q2',
            question: 'What is the correct protocol for adjusting position size as your trading account equity grows?',
            options: [
              { id: 'A', text: 'Maintain a fixed percentage (e.g. exactly 1% of current equity) so that position size expands gradually and mathematically with account growth, NEVER based on emotional feelings' },
              { id: 'B', text: 'Triple your size whenever you feel confident' },
              { id: 'C', text: 'Keep size fixed at ₹100 forever regardless of account size' },
              { id: 'D', text: 'Size based on what other traders are doing on social media' }
            ],
            correctOptionId: 'A',
            explanation: 'Fixed-fractional sizing automatically compounds capital: as equity rises, 1% represents more rupees; as equity drops, 1% represents fewer rupees. This eliminates emotional sizing.',
            difficulty: 'ADVANCED',
            conceptTested: 'Mathematical Compounding Sizing'
          }
        ],
        commonMisconceptions: [
          {
            myth: 'When you are on a hot streak, you should press your bets and trade 3x bigger.',
            reality: 'Hot streaks in trading are probabilistic clusters, not magical superpowers. The very next trade has the exact same baseline probability of failure. Never let euphoria alter your risk budget.',
            whyItMatters: 'Maintain sizing invariance.'
          }
        ],
        masteryEvidence: {
          requiredMcqScorePercent: 100,
          practicalDemonstration: 'Demonstrate strict fixed-fractional sizing adherence across a 5-win simulation streak.'
        },
        skillIds: ['execution_discipline', 'position_sizing'],
        weaknessSignals: ['Overconfidence Expansion', 'Euphoria Sizing']
      },
      {
        lessonId: 'p3-m4-l03',
        moduleId: 'p3-m4',
        pillarId: 'pillar-3',
        orderIndex: 3,
        title: 'Hesitation, Analysis Paralysis, & Fear of Pulling the Trigger',
        purpose: 'Overcome execution paralysis and hesitation when valid trading setups trigger.',
        objectives: [
          'Identify the psychological roots of execution hesitation (fear of being wrong, recent loss trauma)',
          'Quantify the cost of delayed entries: Degraded R:R and chasing entries',
          'Deploy the "3-Second Rule" and automated conditional orders to execute without hesitation'
        ],
        concepts: ['Execution Hesitation', 'Analysis Paralysis', 'The Cost of Late Entry', 'Pre-Commitment Orders'],
        prerequisites: ['p3-m4-l02'],
        difficulty: 'ADVANCED',
        estimatedTimeMinutes: 20,
        sourceInfluence: 'Alexander Elder & Mark Douglas — Overcoming fear, execution paralysis, and developing flawless execution habits',
        lessonContent: {
          learningObjective: 'Eliminate hesitation and execute pre-planned setups immediately upon trigger.',
          whyThisMatters: 'Waiting "just one more candle" to feel safe means you enter after the move has already extended, destroying your risk-to-reward ratio.',
          simpleExplanation: 'Certainty does not exist in financial markets. If you wait until a trade feels completely safe, you are buying the top.',
          technicalExplanation: 'Hesitation is caused by recent loss aversion. Delaying an entry by 3 candles turns a 1:2.5 R:R setup into a 1:0.9 R:R setup. Solution: Use Buy-Stop or Limit orders programmed in advance so the exchange matching engine executes without manual hesitation.',
          visualExampleTitle: 'The Cost of Hesitation',
          visualExampleDescription: 'Valid trigger at ₹500 (Stop ₹490, Target ₹525 -> 1:2.5 R:R). Trader hesitates, enters at ₹512 (Stop ₹490, Target ₹525 -> 1:0.59 R:R). Edge destroyed.',
          realWorldScenario: {
            headline: 'The Missed +6R Breakout',
            context: 'Setup fulfills 100% of rules. Trader took two losses yesterday and freezes.',
            decisionPoint: 'Trader watches stock rally 8% without entering.',
            takeaway: 'Trader experiences immense frustration, chases the stock near the top, and takes another loss. Hesitation directly breeds bad trades. Execute or step away.'
          },
          guidedPracticeInstruction: 'Practice using Buy-Stop limit orders that trigger automatically upon breakout.',
          applicationExercise: 'Identify any hesitation in Chart Training: Compare planned trigger price vs actual execution price.',
          masteryCheckSummary: 'Explain why waiting for "certainty" destroys technical risk-to-reward ratios.'
        },
        activityType: 'SCENARIO_DECISION',
        mcqs: [
          {
            id: 'p3-m4-l03-q1',
            question: 'Why does hesitating and waiting for "just one more candle of confirmation" frequently destroy an otherwise high-expectancy trade setup?',
            options: [
              { id: 'A', text: 'By the time additional candles confirm the move, price has extended further from the structural stop, dramatically increasing risk and shrinking the remaining profit target' },
              { id: 'B', text: 'Because exchanges cancel setups after 2 candles' },
              { id: 'C', text: 'Because brokers charge higher fees on late entries' },
              { id: 'D', text: 'Because indicators stop calculating after hesitation' }
            ],
            correctOptionId: 'A',
            explanation: 'Entry timing determines your stop distance. Delaying your entry pushes your fill price higher, which stretches the distance to your stop and shrinks the distance to your target, collapsing the R:R ratio.',
            difficulty: 'ADVANCED',
            conceptTested: 'Cost of Hesitation'
          },
          {
            id: 'p3-m4-l03-q2',
            question: 'What is the most effective operational mechanism to bypass manual execution hesitation when a planned setup triggers?',
            options: [
              { id: 'A', text: 'Pre-programming conditional orders (such as Buy-Stop Limit orders) in advance so execution occurs automatically without emotional hesitation' },
              { id: 'B', text: 'Drinking three cups of espresso before market open' },
              { id: 'C', text: 'Asking friends in a chatroom to tell you when to click' },
              { id: 'D', text: 'Only trading when you have a 100% guarantee of profit' }
            ],
            correctOptionId: 'A',
            explanation: 'Automating the trigger through conditional orders removes the human finger from the button at the moment of stress. If the price condition is met, the order executes cleanly according to the plan.',
            difficulty: 'ADVANCED',
            conceptTested: 'Pre-Commitment Execution'
          }
        ],
        commonMisconceptions: [
          {
            myth: 'Hesitation is a sign of caution and wisdom.',
            reality: 'Caution happens during pre-market analysis. Once the market is open and your criteria are met, hesitation is fear in disguise. Execute the plan.',
            whyItMatters: 'Separate planning from execution.'
          }
        ],
        masteryEvidence: {
          requiredMcqScorePercent: 100,
          practicalDemonstration: 'Demonstrate zero execution delay across 5 Chart Training scenarios.'
        },
        skillIds: ['execution_discipline', 'entry_selection'],
        weaknessSignals: ['Execution Hesitation', 'Chasing After Hesitation']
      },
      {
        lessonId: 'p3-m4-l04',
        moduleId: 'p3-m4',
        pillarId: 'pillar-3',
        orderIndex: 4,
        title: 'Cognitive Biases: Confirmation Bias, Anchoring, & Sunk Cost Fallacy',
        purpose: 'Deconstruct cognitive traps that prevent traders from seeing objective chart reality.',
        objectives: [
          'Identify Confirmation Bias (searching only for bullish news when holding a long position)',
          'Eliminate Anchoring Bias (anchoring your opinion to your entry price rather than current structure)',
          'Overcome the Sunk Cost Fallacy (refusing to exit a bad trade because of money already lost)'
        ],
        concepts: ['Confirmation Bias', 'Anchoring to Entry Price', 'Sunk Cost Fallacy', 'Objective Perspective Reset'],
        prerequisites: ['p3-m4-l03'],
        difficulty: 'ADVANCED',
        estimatedTimeMinutes: 20,
        sourceInfluence: 'Alexander Elder & Daniel Kahneman — Cognitive biases, behavioral finance, and objective reality perception',
        lessonContent: {
          learningObjective: 'Identify and neutralize the 3 primary cognitive biases that distort trading decisions.',
          whyThisMatters: 'Your entry price means nothing to the market. The market has no idea what price you paid. Anchoring your decisions to your purchase price is pure delusion.',
          simpleExplanation: 'If you bought milk and it turned sour, do you drink it anyway because you spent ₹60 on it? No, you throw it away. In trading, traders drink the sour milk every day because of sunk costs.',
          technicalExplanation: 'Confirmation bias filters out bearish technical signals once a long is open. Anchoring treats the entry price as a sacred reference point. The remedy is the "Blank Slate Test": If you were in 100% cash right now, would you buy this stock at this exact price?',
          visualExampleTitle: 'The Cognitive Bias Distortion Triangle',
          visualExampleDescription: 'Confirmation Bias (Seeking only bullish opinions) + Anchoring (Obsessing over entry price) + Sunk Cost (Refusing to take the loss).',
          realWorldScenario: {
            headline: 'The Social Media Echo Chamber',
            context: 'Trader buys stock at ₹500. It breaks major support at ₹470.',
            decisionPoint: 'Instead of exiting at the planned stop, trader goes to Twitter/YouTube searching for bullish posts.',
            takeaway: 'Trader finds 3 people saying the stock is "deeply undervalued" and holds. Stock falls to ₹380. Confirmation bias prevented objective risk management.'
          },
          guidedPracticeInstruction: 'Perform the "Blank Slate Test" on any open position in your portfolio.',
          applicationExercise: 'Unsubscribe from stock discussion forums during market hours to eliminate confirmation bias noise.',
          masteryCheckSummary: 'Explain the Blank Slate Test and how it eliminates anchoring bias.'
        },
        activityType: 'SCENARIO_DECISION',
        mcqs: [
          {
            id: 'p3-m4-l04-q1',
            question: 'What is the "Blank Slate Test" used by professional portfolio managers to overcome Anchoring and Sunk Cost biases on an existing position?',
            options: [
              { id: 'A', text: 'Asking: "If I were in 100% cash right now, would I initiate this exact trade at the current market price based on current technical structure?" If the answer is No, exit immediately' },
              { id: 'B', text: 'Clearing your computer screen with a wet cloth' },
              { id: 'C', text: 'Deleting your trade journal so you have a blank page' },
              { id: 'D', text: 'Closing your eyes for 30 seconds before submitting an order' }
            ],
            correctOptionId: 'A',
            explanation: 'The Blank Slate Test strips away emotional attachment to historical entry prices and past paper losses. If the current chart does not justify a fresh entry today, holding the position is irrational.',
            difficulty: 'ADVANCED',
            conceptTested: 'The Blank Slate Test'
          },
          {
            id: 'p3-m4-l04-q2',
            question: 'How does "Confirmation Bias" actively sabotage a trader who is currently holding a losing long position?',
            options: [
              { id: 'A', text: 'The trader aggressively seeks out news, opinions, or bullish indicators that confirm their desired outcome while actively ignoring clear technical breakdown signals on the chart' },
              { id: 'B', text: 'It causes the trading platform to send duplicate confirmation emails' },
              { id: 'C', text: 'It forces the exchange to confirm order execution' },
              { id: 'D', text: 'It prevents the trader from seeing their account balance' }
            ],
            correctOptionId: 'A',
            explanation: 'Confirmation bias creates a dangerous selective filter: the trader seeks emotional comfort by listening only to bullish voices, blinding themselves to objective structural invalidation.',
            difficulty: 'ADVANCED',
            conceptTested: 'Confirmation Bias Danger'
          }
        ],
        commonMisconceptions: [
          {
            myth: 'The stock owes me a bounce back to my purchase price so I can exit at breakeven.',
            reality: 'The market has no memory of your entry price, your account balance, or your hopes. Price moves according to institutional supply and demand alone.',
            whyItMatters: 'Surrender ego and accept market reality.'
          }
        ],
        masteryEvidence: {
          requiredMcqScorePercent: 100,
          practicalDemonstration: 'Demonstrate application of the Blank Slate Test across 3 trade scenarios.'
        },
        skillIds: ['execution_discipline', 'trade_review'],
        weaknessSignals: ['Anchoring to Entry Price', 'Seeking Confirmation on Forums']
      }
    ]
  },
  {
    moduleId: 'p3-m5',
    pillarId: 'pillar-3',
    orderIndex: 5,
    title: 'P3-M5 — Performance Evaluation',
    subtitle: 'System Quality Number (SQN), Expectancy Score, Process Adherence & Long-Term Mastery',
    overview: 'Evaluate trading systems like an institutional capital allocator. Master Van Tharp’s System Quality Number (SQN), process scoring, drawdown duration, and the journey from Competence to Mastery.',
    lessonsCount: 4,
    estimatedHours: 2.5,
    lessons: [
      {
        lessonId: 'p3-m5-l01',
        moduleId: 'p3-m5',
        pillarId: 'pillar-3',
        orderIndex: 1,
        title: 'The System Quality Number (SQN): Quantifying System Robustness',
        purpose: 'Calculate Van Tharp’s System Quality Number (SQN) to measure the statistical reliability of your trading edge.',
        objectives: [
          'Understand the SQN formula: SQN = [Square Root(N) × Average R] / Standard Deviation of R',
          'Interpret SQN tiers: 1.5 (Average), 2.5 (Good), 3.0+ (Excellent), 5.0+ (Holy Grail)',
          'Analyze how consistency and low standard deviation of R improve system scores'
        ],
        concepts: ['System Quality Number (SQN)', 'Standard Deviation of R', 'System Score Tiers', 'Edge Reliability'],
        prerequisites: ['p3-m4-l04'],
        difficulty: 'ADVANCED',
        estimatedTimeMinutes: 25,
        sourceInfluence: 'Van K. Tharp — The System Quality Number (SQN) and evaluating trading system excellence',
        lessonContent: {
          learningObjective: 'Calculate and interpret the System Quality Number (SQN) for any trading sample.',
          whyThisMatters: 'Two systems can both make ₹50,000, but one did it with wild volatility and terrifying swings, while the other did it with steady, repeatable consistency. SQN measures that difference.',
          simpleExplanation: 'SQN is the standardized test score for trading systems. It rewards high average gains and penalizes erratic volatility in your trade results.',
          technicalExplanation: 'SQN = [sqrt(N) × Mean(R)] / StDev(R). A system with a high average R and a low standard deviation of R produces smooth, predictable equity curves that can be scaled aggressively with confidence.',
          visualExampleTitle: 'SQN Score Scale & Equity Curve Smoothness',
          visualExampleDescription: 'SQN 1.5: Choppy, volatile equity curve | SQN 3.2: Steady 45-degree upward equity curve with minimal drawdown.',
          realWorldScenario: {
            headline: 'The Volatile Gambler vs The High-SQN Professional',
            context: 'Trader A has +0.50R average win, but huge swings (StDev = 2.5). SQN on 100 trades = 2.0.',
            decisionPoint: 'Trader B has +0.40R average win, but tight consistency (StDev = 0.8). SQN on 100 trades = 5.0.',
            takeaway: 'Trader B’s system is vastly superior. Lower variance allows higher position sizing without risking ruin. Consistency trumps erratic home runs.'
          },
          guidedPracticeInstruction: 'Calculate the SQN score for a sample of 30 trades in the Analytics view.',
          applicationExercise: 'Strive to increase your SQN by cutting losses strictly at -1.0R to reduce the standard deviation of losses.',
          masteryCheckSummary: 'State the SQN formula and explain why reducing large outlier losses increases SQN.'
        },
        activityType: 'CALCULATOR',
        mcqs: [
          {
            id: 'p3-m5-l01-q1',
            question: 'What mathematical properties are rewarded by Van Tharp’s System Quality Number (SQN) formula?',
            options: [
              { id: 'A', text: 'A high average expectancy in R combined with a low standard deviation of R-multiples over a statistically significant sample size (N)' },
              { id: 'B', text: 'Having a 100% win rate regardless of loss size' },
              { id: 'C', text: 'Trading more than 50 times every single day' },
              { id: 'D', text: 'Using maximum allowable broker leverage' }
            ],
            correctOptionId: 'A',
            explanation: 'SQN rewards systems that produce consistent, predictable positive R-multiples with low dispersion (variance). Wild swings and outsized outlier losses are heavily penalized.',
            difficulty: 'ADVANCED',
            conceptTested: 'SQN Formula Mechanics'
          },
          {
            id: 'p3-m5-l01-q2',
            question: 'According to Van Tharp’s institutional standards, an SQN score of 3.0 or higher over a 100-trade sample represents what quality of trading system?',
            options: [
              { id: 'A', text: 'An excellent, institutional-grade trading system with high statistical edge that can be scaled with high confidence' },
              { id: 'B', text: 'A completely broken strategy that should be deleted' },
              { id: 'C', text: 'An average strategy that barely beats inflation' },
              { id: 'D', text: 'A theoretical system that cannot be traded in real life' }
            ],
            correctOptionId: 'A',
            explanation: 'Van Tharp categorizes SQN: 1.6–2.0 = Average; 2.1–2.5 = Good; 2.5–3.0 = Great; 3.0–5.0 = Excellent; 5.0+ = Superb. A 3.0+ SQN indicates world-class statistical consistency.',
            difficulty: 'ADVANCED',
            conceptTested: 'SQN Benchmark Tiers'
          }
        ],
        commonMisconceptions: [
          {
            myth: 'A high-performing strategy needs huge +20R wins to achieve a great SQN.',
            reality: 'Outlier wins actually increase the standard deviation. A system that reliably generates +2R to +3R with disciplined -1R losses produces a significantly higher SQN than an erratic gambler.',
            whyItMatters: 'Consistency beats lottery tickets.'
          }
        ],
        masteryEvidence: {
          requiredMcqScorePercent: 100,
          practicalDemonstration: 'Calculate and interpret the SQN of a 30-trade dataset.'
        },
        skillIds: ['performance_evaluation', 'backtesting_statistics'],
        weaknessSignals: ['Volatile Equity Curves', 'Ignoring Standard Deviation of R']
      },
      {
        lessonId: 'p3-m5-l02',
        moduleId: 'p3-m5',
        pillarId: 'pillar-3',
        orderIndex: 2,
        title: 'Maximum Drawdown & Recovery Time Analysis',
        purpose: 'Analyze maximum drawdown depth and recovery duration as the primary measures of psychological risk.',
        objectives: [
          'Calculate Maximum Drawdown (MDD) from peak equity to subsequent trough',
          'Measure Drawdown Duration (the number of days/trades spent below previous peak equity)',
          'Design capital allocation buffers so your trading system never breaches maximum risk tolerance'
        ],
        concepts: ['Maximum Drawdown (MDD)', 'Drawdown Duration', 'Underwater Curve', 'Capital Allocation Buffers'],
        prerequisites: ['p3-m5-l01'],
        difficulty: 'ADVANCED',
        estimatedTimeMinutes: 20,
        sourceInfluence: 'Van K. Tharp — Managing drawdowns, underwater equity curves, and surviving difficult market periods',
        lessonContent: {
          learningObjective: 'Measure and manage drawdown duration to ensure psychological resilience.',
          whyThisMatters: 'Drawdown depth hurts your wallet, but drawdown duration breaks your mind. Spending 4 months in an underwater drawdown causes most traders to quit right before the next big run.',
          simpleExplanation: 'Your drawdown is how far you fell from the mountain peak. Drawdown duration is how many days you spent wandering in the valley before climbing back to the peak.',
          technicalExplanation: 'The Underwater Equity Curve plots current equity as a percentage of previous all-time peak equity. A robust system keeps maximum drawdown under 15% and recovery duration under 40 trading sessions.',
          visualExampleTitle: 'The Underwater Equity Curve',
          visualExampleDescription: 'Peaks at 0% (All-Time High). Drops to -8% trough -> Recovers back to 0% after 24 trades. Maximum Drawdown: -8%.',
          realWorldScenario: {
            headline: 'The Duration Capitulation',
            context: 'Trader experiences a small 6% drawdown, but it persists for 65 trades without new equity highs.',
            decisionPoint: 'Trader loses patience, throws away the system, and buys an unverified high-frequency bot.',
            takeaway: 'The original strategy made new all-time highs 10 trades later. Understanding drawdown duration prevents premature system abandonment.'
          },
          guidedPracticeInstruction: 'Inspect the Underwater Curve in the LPU TradeLearn Analytics view.',
          applicationExercise: 'Determine your personal Maximum Drawdown Tolerance (e.g. 12%) and scale position size accordingly.',
          masteryCheckSummary: 'Differentiate between drawdown depth and drawdown duration.'
        },
        activityType: 'CALCULATOR',
        mcqs: [
          {
            id: 'p3-m5-l02-q1',
            question: 'What does "Drawdown Duration" measure on an underwater equity curve?',
            options: [
              { id: 'A', text: 'The length of time (in calendar days or number of trades) an account spends below its previous peak equity before reaching a new all-time high' },
              { id: 'B', text: 'The number of seconds an order takes to execute' },
              { id: 'C', text: 'The time remaining until the next quarterly earnings season' },
              { id: 'D', text: 'The duration of an exchange network outage' }
            ],
            correctOptionId: 'A',
            explanation: 'Drawdown duration tracks the psychological endurance required to trade a system. Long periods spent below prior peaks test discipline far more severely than a rapid, sharp drawdown.',
            difficulty: 'ADVANCED',
            conceptTested: 'Drawdown Duration'
          },
          {
            id: 'p3-m5-l02-q2',
            question: 'If your personal maximum psychological pain threshold is a 10% account drawdown, but historical testing shows your strategy experiences a 20% drawdown when using 1% risk per trade, what adjustment must be made?',
            options: [
              { id: 'A', text: 'Reduce position sizing from 1% risk per trade down to 0.5% risk per trade to cut historical drawdown in half to 10%' },
              { id: 'B', text: 'Increase risk to 2% to make back losses faster' },
              { id: 'C', text: 'Delete the historical test and pretend it didn’t happen' },
              { id: 'D', text: 'Remove stop-losses to prevent taking losses' }
            ],
            correctOptionId: 'A',
            explanation: 'Position sizing directly scales drawdown depth. If 1% risk causes a 20% drawdown, sizing down to 0.5% cuts the drawdown to approximately 10%, aligning the strategy with your psychological survival boundary.',
            difficulty: 'ADVANCED',
            conceptTested: 'Sizing to Drawdown Tolerance'
          }
        ],
        commonMisconceptions: [
          {
            myth: 'A good strategy should make new all-time equity highs every single week.',
            reality: 'Even top hedge funds spend 60% to 75% of their total time in some degree of drawdown below their previous peak. Drawdowns are an inseparable part of trading.',
            whyItMatters: 'Patience during drawdowns is a core skill.'
          }
        ],
        masteryEvidence: {
          requiredMcqScorePercent: 100,
          practicalDemonstration: 'Calculate maximum drawdown and recovery duration on a sample equity curve.'
        },
        skillIds: ['performance_evaluation', 'risk_management'],
        weaknessSignals: ['Drawdown Panic', 'Capitulation During Flat Periods']
      },
      {
        lessonId: 'p3-m5-l03',
        moduleId: 'p3-m5',
        pillarId: 'pillar-3',
        orderIndex: 3,
        title: 'Process Adherence Scoring: The True Driver of Growth',
        purpose: 'Grade trading performance using the Process Adherence Score (PAS) rather than short-term financial P&L.',
        objectives: [
          'Calculate Process Adherence Score: (Number of Fully Compliant Trades ÷ Total Trades) × 100',
          'Enforce the 85% Process Compliance Benchmark required for capital scaling',
          'Reward rule execution discipline above raw rupee profits'
        ],
        concepts: ['Process Adherence Score (PAS)', 'Execution Compliance Benchmark', 'Institutional Evaluation'],
        prerequisites: ['p3-m5-l02'],
        difficulty: 'ADVANCED',
        estimatedTimeMinutes: 20,
        sourceInfluence: 'Van K. Tharp & Alexander Elder — Process scoring, rule compliance, and trader competence evaluation',
        lessonContent: {
          learningObjective: 'Measure your trading success using the Process Adherence Score (PAS).',
          whyThisMatters: 'If you made ₹20,000 this week but broke 4 of your rules, you had a terrible week that set you up for future ruin. If you followed 100% of your rules and lost ₹2,000, you had an excellent week.',
          simpleExplanation: 'A casino pit boss fires a blackjack dealer who breaks dealing rules, even if the dealer accidentally made money for the casino that night. In trading, you must be your own strict pit boss.',
          technicalExplanation: 'Process Adherence Score (PAS) = (Compliant Trades / Total Trades) × 100. A trade is compliant ONLY if: 1) Pre-trade plan logged, 2) Entry trigger met 100% of rules, 3) Stop was not widened, 4) Sizing was strictly within budget, 5) Exit followed plan.',
          visualExampleTitle: 'Weekly Process Adherence Scorecard',
          visualExampleDescription: 'Week 34: 12 Trades Taken | 11 Fully Compliant | PAS = 91.7% (Grade A: Qualified for Capital Increase).',
          realWorldScenario: {
            headline: 'The Funded Trader Audit',
            context: 'Prop firm reviews applicant who made +15% return in 30 days.',
            decisionPoint: 'Audit reveals applicant moved stops on 3 trades and risked 8% on an earnings gamble.',
            takeaway: 'Prop firm rejects the applicant. Institutions fund disciplined execution, not lucky gamblers. High PAS is what gets you funded.'
          },
          guidedPracticeInstruction: 'Score your last 5 trades for process adherence in the Post-Trade Review modal.',
          applicationExercise: 'Set a goal: Achieve PAS > 90% across your next 20 paper trades.',
          masteryCheckSummary: 'State the 5 criteria required for a trade to earn a 100% Process Adherence score.'
        },
        activityType: 'SCENARIO_DECISION',
        mcqs: [
          {
            id: 'p3-m5-l03-q1',
            question: 'How is the Process Adherence Score (PAS) mathematically calculated in the LPU TradeLearn performance engine?',
            options: [
              { id: 'A', text: '(Number of Trades executed with 100% rule compliance ÷ Total Number of Trades taken) × 100' },
              { id: 'B', text: 'Total Rupee Profit divided by broker fees' },
              { id: 'C', text: 'The number of green candles divided by red candles' },
              { id: 'D', text: 'The trader’s age multiplied by win rate' }
            ],
            correctOptionId: 'A',
            explanation: 'PAS measures pure execution discipline. It evaluates what percentage of your trades followed your written strategy rules from entry through sizing, stop placement, and exit, completely independent of financial P&L.',
            difficulty: 'ADVANCED',
            conceptTested: 'Process Adherence Score Math'
          },
          {
            id: 'p3-m5-l03-q2',
            question: 'What minimum Process Adherence Score benchmark does LPU TradeLearn mandate before a trader should consider scaling up their virtual or live position sizing?',
            options: [
              { id: 'A', text: 'At least 85% to 90% consistent rule compliance over a statistically valid sequence of trades' },
              { id: 'B', text: '10%' },
              { id: 'C', text: 'Process compliance does not matter if P&L is positive' },
              { id: 'D', text: '100% compliance on exactly one trade' }
            ],
            correctOptionId: 'A',
            explanation: 'Scaling capital with low process adherence is pouring gasoline on a fire. You must prove behavioral consistency (>85% PAS) before increasing capital allocation.',
            difficulty: 'ADVANCED',
            conceptTested: 'PAS Scaling Threshold'
          }
        ],
        commonMisconceptions: [
          {
            myth: 'I can trade with discipline once I have a large account; right now I need to gamble to grow it.',
            reality: 'Habits scale with capital. If you cannot follow rules on a ₹1,00,000 virtual account, you will instantly blow up a ₹10,00,000 real account.',
            whyItMatters: 'Mastery precedes capital.'
          }
        ],
        masteryEvidence: {
          requiredMcqScorePercent: 100,
          practicalDemonstration: 'Audit and achieve a >85% Process Adherence Score on 10 paper trades.'
        },
        skillIds: ['trade_review', 'execution_discipline', 'strategy_adherence'],
        weaknessSignals: ['Low Process Compliance', 'Prioritizing P&L Over Rules']
      },
      {
        lessonId: 'p3-m5-l04',
        moduleId: 'p3-m5',
        pillarId: 'pillar-3',
        orderIndex: 4,
        title: 'The Journey to Mastery: From Proficient to Mastered',
        purpose: 'Navigate the skill-tree progression model where PROFICIENT unlocks advancement and MASTERED represents deep competence.',
        objectives: [
          'Understand the LPU TradeLearn progression rule: PROFICIENT unlocks subsequent modules; MASTERED represents skill-tree badge status and never blocks progression',
          'Integrate the 5-stage mastery engine: START -> DEVELOPING -> PRACTICING -> PROFICIENT -> MASTERED',
          'Synthesize all three pillars into an enduring life-long trading discipline'
        ],
        concepts: ['Proficient vs Mastered', 'Non-Blocking Progression', '5-Stage Mastery Engine', 'Life-Long Discipline'],
        prerequisites: ['p3-m5-l03'],
        difficulty: 'ADVANCED',
        estimatedTimeMinutes: 20,
        sourceInfluence: 'Alexander Elder, John J. Murphy, & Van K. Tharp — The synthesis of Mind, Method, and Money into lifelong trading mastery',
        lessonContent: {
          learningObjective: 'Synthesize the three pillars into a unified trading business and understand your path to mastery.',
          whyThisMatters: 'Mastery is not a destination where you never make a mistake; it is an enduring commitment to process, risk control, and self-awareness.',
          simpleExplanation: 'Reaching PROFICIENT means you have earned your pilot’s license and can fly safely on your own. Reaching MASTERED means you are a seasoned captain with thousands of flight hours.',
          technicalExplanation: 'Progression Rule: Attaining PROFICIENT (Passing knowledge validation, basic sizing accuracy, and process checklist) immediately unlocks the next module. MASTERED requires deeper demonstrated evidence: chart training accuracy, 10+ compliant journal entries, and low error rates.',
          visualExampleTitle: 'The 5-Stage Mastery Progression Ladder',
          visualExampleDescription: 'START -> DEVELOPING -> PRACTICING -> [PROFICIENT: UNLOCK GATE] -> [MASTERED: SKILL-TREE DEPTH].',
          realWorldScenario: {
            headline: 'The Graduated Trader',
            context: 'Learner completes Pillar 1 (Foundations), Pillar 2 (Technical Systems), and Pillar 3 (Risk & Performance).',
            decisionPoint: 'Learner approaches the market with humility, an objective strategy specification, a 1% risk rule, and a daily audit routine.',
            takeaway: 'Learner transitions from an emotional retail gambler to an objective risk manager. The simulation journey is complete; systematic practice begins.'
          },
          guidedPracticeInstruction: 'Review your complete Trader Profile Matrix across Technical Analysis, Risk, and Discipline.',
          applicationExercise: 'Commit to the LPU TradeLearn Creed: "Learn • Practice • Master".',
          masteryCheckSummary: 'Explain why MASTERED status never blocks curriculum progression.'
        },
        activityType: 'SCENARIO_DECISION',
        mcqs: [
          {
            id: 'p3-m5-l04-q1',
            question: 'Under the core progression architecture of LPU TradeLearn, what is the operational relationship between "PROFICIENT" status and "MASTERED" status?',
            options: [
              { id: 'A', text: 'PROFICIENT is the progression gate that unlocks subsequent lessons; MASTERED represents advanced skill-tree depth and NEVER blocks curriculum progression' },
              { id: 'B', text: 'MASTERED is required to unlock every single lesson, forcing learners to take 1,000 trades before moving forward' },
              { id: 'C', text: 'PROFICIENT and MASTERED are identical terms' },
              { id: 'D', text: 'Learners must pay a fee to advance beyond PROFICIENT' }
            ],
            correctOptionId: 'A',
            explanation: 'The progression architecture explicitly guarantees that learners who demonstrate proficiency can advance without artificial bottlenecks, while Mastered status rewards deeper demonstrated competence across the skill tree.',
            difficulty: 'ADVANCED',
            conceptTested: 'Progression Architecture Rule'
          },
          {
            id: 'p3-m5-l04-q2',
            question: 'What three conceptual pillars form the complete institutional trading foundation of LPU TradeLearn, synthesizing Elder, Murphy, and Tharp?',
            options: [
              { id: 'A', text: 'Pillar 1: Foundations & Psychology (Elder) + Pillar 2: Intermediate Technical Analysis & Systems (Murphy) + Pillar 3: Advanced Risk Management & Performance (Tharp)' },
              { id: 'B', text: 'Buying Tips + Social Media Channels + Maximum Leverage' },
              { id: 'C', text: 'Penny Stocks + Overnight Earnings Gambles + Zero Stops' },
              { id: 'D', text: 'Crypto Futures + Unregulated Forex + High-Frequency Scalping' }
            ],
            correctOptionId: 'A',
            explanation: 'This 3-book conceptual backbone unites Mind (Elder psychology & foundations), Method (Murphy technical systems & structure), and Money (Tharp sizing, expectancy, and system evaluation) into a comprehensive simulator.',
            difficulty: 'ADVANCED',
            conceptTested: '3-Pillar Conceptual Synthesis'
          }
        ],
        commonMisconceptions: [
          {
            myth: 'Once you master trading, you never experience losing days or self-doubt.',
            reality: 'Mastery is not perfection. Master traders experience losing days and doubts, but their systematic framework and risk rules prevent those emotions from harming their capital.',
            whyItMatters: 'Process is eternal.'
          }
        ],
        masteryEvidence: {
          requiredMcqScorePercent: 100,
          practicalDemonstration: 'Complete the final curriculum synthesis assessment.'
        },
        skillIds: ['performance_evaluation', 'strategy_adherence', 'execution_discipline'],
        weaknessSignals: ['Complacency', 'Abandoning Process']
      }
    ]
  }
];

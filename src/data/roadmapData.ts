import { RoadmapLevel } from '../types';

// V7.0 True Zero-Start Account: All progress starts at 0% with 0 completed lessons (PRD Section 2)
export const INITIAL_ROADMAP: RoadmapLevel[] = [
  {
    id: 1,
    levelNumber: 1,
    title: 'Market Foundations',
    description: 'Master exchange mechanics, order types, bid-ask dynamics, and market participants.',
    progress: 0,
    isUnlocked: true,
    modulesCount: 4,
    completedModulesCount: 0,
    modules: [
      {
        id: 'm1-1',
        title: 'How Stock Exchanges & Brokers Work (NSE & BSE)',
        duration: '15 mins',
        lessonsCount: 3,
        completedLessonsCount: 0,
        status: 'IN_PROGRESS',
        summary: 'Understand clearing corporations, order matching engines, and regulatory safeguards by SEBI.'
      },
      {
        id: 'm1-2',
        title: 'Order Types: Market, Limit, SL, & SL-Market',
        duration: '20 mins',
        lessonsCount: 4,
        completedLessonsCount: 0,
        status: 'LOCKED',
        summary: 'When and why to use Limit orders to avoid slippage, and how Trigger prices work.'
      },
      {
        id: 'm1-3',
        title: 'Market Participants: FIIs, DIIs, Retail & Prop Desks',
        duration: '15 mins',
        lessonsCount: 3,
        completedLessonsCount: 0,
        status: 'LOCKED',
        summary: 'Who moves prices, where bulk volume originates, and institutional footprint recognition.'
      },
      {
        id: 'm1-4',
        title: 'Indices & Instruments: NIFTY 50, Equities, & Futures',
        duration: '25 mins',
        lessonsCount: 4,
        completedLessonsCount: 0,
        status: 'LOCKED',
        summary: 'Index calculation, lot sizes, contract expiries, and liquidity tiers.'
      }
    ]
  },
  {
    id: 2,
    levelNumber: 2,
    title: 'Chart Reading',
    description: 'Anatomy of candlesticks, multi-timeframe perspective, and price action indicators.',
    progress: 0,
    isUnlocked: false,
    modulesCount: 4,
    completedModulesCount: 0,
    modules: [
      {
        id: 'm2-1',
        title: 'Candlestick Anatomy: Wicks, Bodies, & Rejection',
        duration: '20 mins',
        lessonsCount: 3,
        completedLessonsCount: 0,
        status: 'LOCKED',
        summary: 'Read buyer vs seller aggression behind each candlestick close.'
      },
      {
        id: 'm2-2',
        title: 'Support & Resistance: Dynamic vs Static Zones',
        duration: '25 mins',
        lessonsCount: 4,
        completedLessonsCount: 0,
        status: 'LOCKED',
        summary: 'Identify genuine institutional reaction zones rather than arbitrary lines.'
      },
      {
        id: 'm2-3',
        title: 'Trendlines, Channels, & Multi-Timeframe Confluence',
        duration: '30 mins',
        lessonsCount: 4,
        completedLessonsCount: 0,
        status: 'LOCKED',
        summary: 'Aligning 1D macro direction with 15m and 5m execution charts.'
      },
      {
        id: 'm2-4',
        title: 'Indicators in Context: 20 EMA, VWAP, & RSI',
        duration: '25 mins',
        lessonsCount: 3,
        completedLessonsCount: 0,
        status: 'LOCKED',
        summary: 'Using indicators as confirming filters rather than standalone trigger signals.'
      }
    ]
  },
  {
    id: 3,
    levelNumber: 3,
    title: 'Market Structure & Price Action',
    description: 'Break of Structure (BOS), Change of Character (CHoCH), liquidity sweeps, and fair value gaps.',
    progress: 0,
    isUnlocked: false,
    modulesCount: 4,
    completedModulesCount: 0,
    modules: [
      {
        id: 'm3-1',
        title: 'Swing Highs, Swing Lows & Structural Trends',
        duration: '25 mins',
        lessonsCount: 4,
        completedLessonsCount: 0,
        status: 'LOCKED',
        summary: 'Recognize valid HH/HL sequences and when structure truly breaks.'
      },
      {
        id: 'm3-2',
        title: 'Break of Structure (BOS) vs Change of Character (CHoCH)',
        duration: '30 mins',
        lessonsCount: 4,
        completedLessonsCount: 0,
        status: 'LOCKED',
        summary: 'Distinguish between healthy trend continuations and structural trend shifts.'
      },
      {
        id: 'm3-3',
        title: 'Liquidity Pools, Traps, & Stop Hunts',
        duration: '35 mins',
        lessonsCount: 4,
        completedLessonsCount: 0,
        status: 'LOCKED',
        summary: 'Where retail stops sit and how institutional participants accumulate orders.'
      },
      {
        id: 'm3-4',
        title: 'Fair Value Gaps (FVG) & Order Blocks',
        duration: '30 mins',
        lessonsCount: 4,
        completedLessonsCount: 0,
        status: 'LOCKED',
        summary: 'Imbalance detection and high-probability retest areas.'
      }
    ]
  },
  {
    id: 4,
    levelNumber: 4,
    title: 'Risk Management & Position Sizing',
    description: 'The mathematics of trading survival: 1% rule, asymmetric R:R, drawdown control, and Kelly sizing.',
    progress: 0,
    isUnlocked: false,
    modulesCount: 3,
    completedModulesCount: 0,
    modules: [
      {
        id: 'm4-1',
        title: 'The 1% Risk Rule & Risk-of-Ruin Math',
        duration: '20 mins',
        lessonsCount: 3,
        completedLessonsCount: 0,
        status: 'LOCKED',
        summary: 'Calculate position sizing from stop-loss distance, never by account balance.'
      },
      {
        id: 'm4-2',
        title: 'Asymmetric Risk-to-Reward (R:R >= 1:2)',
        duration: '25 mins',
        lessonsCount: 3,
        completedLessonsCount: 0,
        status: 'LOCKED',
        summary: 'How a 40% win rate generates steady profits with disciplined asymmetry.'
      },
      {
        id: 'm4-3',
        title: 'Drawdown Protocols & Daily Loss Ceilings',
        duration: '20 mins',
        lessonsCount: 3,
        completedLessonsCount: 0,
        status: 'LOCKED',
        summary: 'Circuit-breaker rules that protect your psychological and financial capital.'
      }
    ]
  },
  {
    id: 5,
    levelNumber: 5,
    title: 'Trading Psychology & Execution Discipline',
    description: 'Cognitive biases, FOMO mitigation, revenge trade prevention, and journaling as a feedback loop.',
    progress: 0,
    isUnlocked: false,
    modulesCount: 3,
    completedModulesCount: 0,
    modules: [
      {
        id: 'm5-1',
        title: 'The Cycle of Trading Emotions: FOMO to Revenge',
        duration: '25 mins',
        lessonsCount: 3,
        completedLessonsCount: 0,
        status: 'LOCKED',
        summary: 'Biochemical reactions during winning and losing streaks and how to reset.'
      },
      {
        id: 'm5-2',
        title: 'Trade Journaling & Post-Session Auditing',
        duration: '25 mins',
        lessonsCount: 3,
        completedLessonsCount: 0,
        status: 'LOCKED',
        summary: 'Tagging emotions, measuring process adherence, and identifying recurring errors.'
      },
      {
        id: 'm5-3',
        title: 'Developing a Pre-Market Routine & Trade Checklist',
        duration: '20 mins',
        lessonsCount: 3,
        completedLessonsCount: 0,
        status: 'LOCKED',
        summary: 'Execution checklist that removes subjectivity from trading decisions.'
      }
    ]
  },
  {
    id: 6,
    levelNumber: 6,
    title: 'Advanced Playbooks & Strategy Backtesting',
    description: 'Statistical edge quantification, expectancy modeling, Monte Carlo simulation, and scaling.',
    progress: 0,
    isUnlocked: false,
    modulesCount: 3,
    completedModulesCount: 0,
    modules: [
      {
        id: 'm6-1',
        title: 'Formulating a Quantifiable Strategy Playbook',
        duration: '35 mins',
        lessonsCount: 4,
        completedLessonsCount: 0,
        status: 'LOCKED',
        summary: 'Writing non-ambiguous entry, invalidation, profit-taking, and trade management rules.'
      },
      {
        id: 'm6-2',
        title: 'Backtesting Over 200+ Historical Market Sessions',
        duration: '45 mins',
        lessonsCount: 5,
        completedLessonsCount: 0,
        status: 'LOCKED',
        summary: 'Gathering statistically valid sample sizes across varying market regimes.'
      },
      {
        id: 'm6-3',
        title: 'Position Scaling, Trailing Stops, & Profit Optimization',
        duration: '30 mins',
        lessonsCount: 4,
        completedLessonsCount: 0,
        status: 'LOCKED',
        summary: 'Extracting maximum R-multiples when high-conviction trends develop.'
      }
    ]
  }
];

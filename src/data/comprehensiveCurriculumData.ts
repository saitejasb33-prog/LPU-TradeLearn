// src/data/comprehensiveCurriculumData.ts
// Comprehensive institutional trading curriculum covering all 21 modules across 6 levels.
// Built according to the 10-step pedagogical framework inspired by CFA/SEC educational standards.

import { SimpleModuleContent } from './simpleModulesData';

export const COMPREHENSIVE_MODULES: Record<string, SimpleModuleContent> = {
  "m1-1": {
    "id": "m1-1",
    "title": "How Stock Exchanges & Brokers Work (NSE & BSE)",
    "subtitle": "Order matching, clearing corporations, and regulatory safeguards",
    "conceptWord": "MARKET_MECHANICS",
    "simpleMeaning": "How electronic order books match buyers and sellers in milliseconds without counterparty default.",
    "coreConceptSummary": "Stock exchanges (like NSE and BSE) operate continuous double-auction electronic order books. When you enter an order, your SEBI-registered broker routes it to the exchange matching engine. Clearing corporations (like NSCCL) act as the central counterparty, guaranteeing settlement and eliminating counterparty default risk.",
    "eli10Summary": "An exchange is a giant digital marketplace. Brokers connect you to it, and clearing houses make sure everyone delivers their shares or money on time.",
    "whatYouWillLearn": "Understand the lifecycle of a trade from order entry to clearing, the role of depositories (CDSL/NSDL), and how regulatory frameworks protect investor capital.",
    "whyItMatters": "Without knowing market plumbing, traders misjudge settlement cycles, margin requirements, auction risks, and exchange downtime protocols.",
    "beforeYouStart": "All public stock trading in India is governed by SEBI and executed on electronic central limit order books (CLOB).",
    "realLifeExample": {
      "headline": "Clearing House Novation in Volatile Markets",
      "story": "During sudden 5% market swings, if a retail broker or trader goes bankrupt, the Clearing Corporation guarantees trade settlement using member margin pools and settlement guarantee funds so the winning side always gets paid.",
      "icon": "shield-check"
    },
    "simpleExplanation": [
      "Continuous Double Auction: Orders are matched continuously based on price-time priority.",
      "Brokers are intermediaries: They provide margin calculations, order routing, and terminal interfaces.",
      "Clearing & Settlement (T+1): In India, equity delivery settles in 1 business day under central counterparty novation.",
      "Depositories (CDSL/NSDL): Hold shares in electronic dematerialized form, independent of any broker."
    ],
    "visualExample": {
      "title": "Electronic Order Book Matching Flow",
      "description": "Trader Order -> Broker Risk Engine -> Exchange Order Book (Price-Time Priority) -> Clearing Corporation (Novation) -> Depository Credit (T+1)",
      "diagramType": "RUNNER_TAPE"
    },
    "stepByStep": [
      "Step 1: Trader submits order through broker API or terminal.",
      "Step 2: Broker pre-trade risk management (RMS) validates available margin and limits.",
      "Step 3: Exchange matching engine matches the order against the top of the order book.",
      "Step 4: Trade confirmation broadcasted back to broker and logged with clearing corporation."
    ],
    "tryItYourself": {
      "instruction": "Suppose your broker suddenly experiences a technical outage or insolvency. Where are your settled long-term delivery shares safely held?",
      "options": [
        {
          "id": "A",
          "label": "In your government-regulated depository account (CDSL or NSDL)",
          "isCorrect": true,
          "feedback": "Correct! Demat shares are held directly with the central depository under your unique BOID, safe from broker insolvency."
        },
        {
          "id": "B",
          "label": "Inside the broker's proprietary bank account",
          "isCorrect": false,
          "feedback": "Incorrect. Brokers do not own or store demat shares directly."
        },
        {
          "id": "C",
          "label": "On the local hard drive of your trading computer",
          "isCorrect": false,
          "feedback": "Incorrect. Modern trading uses central digital depositories."
        },
        {
          "id": "D",
          "label": "In the exchange's daily clearing pool indefinitely",
          "isCorrect": false,
          "feedback": "Incorrect. Settled delivery shares transfer to depositories."
        }
      ]
    },
    "quickQuestion": {
      "question": "What primary mechanism governs how orders are matched at the exchange?",
      "options": [
        {
          "text": "Price-Time Priority: Best price matches first; ties go to earliest timestamp",
          "correct": true,
          "explanation": "Exchanges always prioritize the best available bid or ask, followed by the arrival time."
        },
        {
          "text": "Account Size: Largest accounts always fill ahead of small retail accounts",
          "correct": false,
          "explanation": "Incorrect. Central order books are strictly egalitarian based on price and time."
        },
        {
          "text": "Broker Commission: Orders paying higher fees are prioritized",
          "correct": false,
          "explanation": "Incorrect. Exchange matching engines do not evaluate broker commission tiers."
        },
        {
          "text": "Random Allocation: The server distributes fills randomly among orders",
          "correct": false,
          "explanation": "Incorrect. Matching is deterministic based on price and timestamp."
        }
      ]
    },
    "commonMistake": {
      "mistakeTitle": "Assuming Brokers Hold Your Demat Equity Assets",
      "description": "Beginners fear that if a broker shuts down, their long-term equity holdings vanish.",
      "fixAdvice": "Always ensure your Demat account is linked with CDSL/NSDL and monitor monthly depository statements directly."
    },
    "miniChallenge": {
      "scenario": "You buy 100 shares of Infosys at 09:30 AM on Monday for delivery. At 10:00 AM, your broker's app crashes for the rest of the day.",
      "question": "What is the status of your equity shares?",
      "choices": [
        {
          "text": "The trade is securely executed on the exchange and will settle into CDSL/NSDL on T+1",
          "correct": true,
          "feedback": "Correct. Once the exchange matching engine generates a trade confirmation, settlement is guaranteed by the clearing house."
        },
        {
          "text": "The trade is automatically cancelled because the app went offline",
          "correct": false,
          "feedback": "Incorrect. Exchange fills are irreversible."
        },
        {
          "text": "You lose your entire purchase amount and receive 0 shares",
          "correct": false,
          "feedback": "Incorrect. Settlement is guaranteed by clearing corporation."
        },
        {
          "text": "You must re-execute the trade on Tuesday morning",
          "correct": false,
          "feedback": "Incorrect. Re-executing would double your position."
        }
      ]
    },
    "explainItBack": {
      "prompt": "How would you explain the role of a clearing corporation to an introductory investor?",
      "options": [
        {
          "text": "It acts as buyer to every seller and seller to every buyer, guaranteeing trade integrity.",
          "isBest": true,
          "comment": "Excellent. This defines central counterparty novation accurately."
        },
        {
          "text": "It is an advisory service giving stock tips to institutional desks.",
          "isBest": false,
          "comment": "Incorrect. Clearing houses do not give market advice."
        },
        {
          "text": "It is a private loan company funding speculative retail trades.",
          "isBest": false,
          "comment": "Incorrect. Clearing corporations ensure settlement, not speculative lending."
        }
      ]
    },
    "summaryPoints": [
      "Exchanges match orders using strictly deterministic price-time priority.",
      "Brokers route orders and manage pre-trade margin checks.",
      "Clearing corporations eliminate counterparty default risk through legal novation.",
      "Depositories (CDSL/NSDL) securely custody shares in dematerialized form."
    ],
    "masteryCheck": {
      "question": "Which entity guarantees that a trader receives funds when selling shares even if the buyer's broker defaults?",
      "options": [
        {
          "text": "The Clearing Corporation (Central Counterparty Novation)",
          "correct": true
        },
        {
          "text": "The social media forum community",
          "correct": false
        },
        {
          "text": "The commercial bank managing the branch ATM",
          "correct": false
        },
        {
          "text": "The individual buyer's personal credit card company",
          "correct": false
        }
      ],
      "practicalTask": "Inspect the trade execution confirmation on your paper trading terminal to observe timestamp and order matching logs."
    },
    "nextStep": {
      "title": "Module 2: Order Types",
      "description": "Explore Market, Limit, SL, and SL-Market orders to control slippage and execution price."
    },
    "basePrice": 22400,
    "chartZoneLabel": "Exchange Order Match Zone",
    "swings": [
      {
        "candleIndex": 3,
        "type": "HH",
        "label": "Bid Absorption (22,420)",
        "price": 22420,
        "explanation": "Aggressive market buy orders absorb all limit sell orders at the ask.",
        "hint": "Observe how volume spikes when market orders sweep the top ask."
      },
      {
        "candleIndex": 7,
        "type": "HL",
        "label": "Passive Bid Support (22,390)",
        "price": 22390,
        "explanation": "Institutional limit bids placed on the order book prevent downward price slippage.",
        "hint": "Notice price holding where resting limit bids absorb selling."
      }
    ]
  },
  "m1-2": {
    "id": "m1-2",
    "title": "Order Types: Market, Limit, SL, & SL-Market",
    "subtitle": "Execution control, slippage prevention, and trigger mechanisms",
    "conceptWord": "ORDER_EXECUTION",
    "simpleMeaning": "The specific instruction given to the exchange on whether to prioritize immediate execution or guaranteed price.",
    "coreConceptSummary": "A Market order guarantees immediate execution but provides zero price guarantee, exposing you to severe slippage in volatile or illiquid markets. A Limit order guarantees price but does not guarantee execution if the market never reaches your price. Stop-Loss (SL) orders require a trigger price before submitting a Limit or Market order to contain catastrophic downside.",
    "eli10Summary": "A Market order says 'buy now at whatever price'. A Limit order says 'only buy if it costs \u20b9100 or less'. A Stop-Loss says 'if price falls to \u20b995, sell to protect me'.",
    "whatYouWillLearn": "Master when to deploy Market vs Limit orders, how Stop-Loss Limit orders prevent flash-crash slippage, and the mechanics of trigger prices.",
    "whyItMatters": "Slippage on market orders can consume 30% to 50% of an intraday trader's expected edge over hundreds of trades.",
    "beforeYouStart": "Every order has two fundamental trade-offs: speed of execution versus certainty of price.",
    "realLifeExample": {
      "headline": "The Flaw of Market Orders in Low Liquidity",
      "story": "During an earnings announcement, a trader clicked 'Buy Market' for 1,000 shares of a mid-cap stock priced at \u20b9450. Because the order book had no asks until \u20b9472, the order swept the entire book, resulting in an immediate \u20b922,000 loss due to slippage.",
      "icon": "alert-triangle"
    },
    "simpleExplanation": [
      "Market Order: Executes instantly against existing resting orders; high slippage risk.",
      "Limit Order: Rests on the order book until matched; zero negative slippage; execution not guaranteed.",
      "Stop-Loss Limit: Trigger price activates a Limit order; protects against uncontrolled gap-down fills.",
      "Stop-Loss Market (SL-M): Trigger activates a market order; fills immediately but vulnerable to flash crashes."
    ],
    "visualExample": {
      "title": "Order Book Mechanics & Slippage",
      "description": "Limit Bids (Support) < Current LTP > Limit Asks (Resistance). Market buy sweeps upwards through asks.",
      "diagramType": "FLOOR_CEILING"
    },
    "stepByStep": [
      "Step 1: Determine whether trade priority is certainty of fill (urgent exit) or precision of price (entry).",
      "Step 2: For planned entries, place a Limit order slightly below key liquidity to avoid paying the spread.",
      "Step 3: Always set a Stop-Loss with both Trigger Price and Limit Price defined.",
      "Step 4: Keep a reasonable buffer between Trigger and Limit to ensure your SL fills during rapid momentum."
    ],
    "tryItYourself": {
      "instruction": "You want to enter a breakout above \u20b9500, but you refuse to buy if price slips above \u20b9503. What order type should you use?",
      "options": [
        {
          "id": "A",
          "label": "Stop-Loss Limit order: Trigger at \u20b9500.50, Limit at \u20b9503.00",
          "isCorrect": true,
          "feedback": "Correct! If price triggers at \u20b9500.50, your order becomes a Limit order capped strictly at \u20b9503."
        },
        {
          "id": "B",
          "label": "Market Order at \u20b9500",
          "isCorrect": false,
          "feedback": "Incorrect. A market order will fill at any price, even \u20b9515 if the book is thin."
        },
        {
          "id": "C",
          "label": "Normal Limit order at \u20b9490",
          "isCorrect": false,
          "feedback": "Incorrect. A Limit buy below current price will never execute a breakout above \u20b9500."
        },
        {
          "id": "D",
          "label": "Good Till Cancelled Market Order",
          "isCorrect": false,
          "feedback": "Incorrect. Market orders still have uncontrolled slippage."
        }
      ]
    },
    "quickQuestion": {
      "question": "Why did major Indian exchanges restrict Stop-Loss Market (SL-M) orders for equity options?",
      "options": [
        {
          "text": "To protect traders from abnormal freak trades and massive flash-crash slippage",
          "correct": true,
          "explanation": "In illiquid options, an SL-M order could sweep empty order books and fill at \u20b90.05 or \u20b9999."
        },
        {
          "text": "Because exchanges ran out of digital storage for market orders",
          "correct": false,
          "explanation": "Incorrect. It was purely a risk control and investor protection measure."
        },
        {
          "text": "To force all retail traders to hold overnight positions",
          "correct": false,
          "explanation": "Incorrect. Order types do not dictate holding timeframe."
        },
        {
          "text": "Because Limit orders generate higher exchange transaction taxes",
          "correct": false,
          "explanation": "Incorrect. Transaction taxes are based on turnover, not order type."
        }
      ]
    },
    "commonMistake": {
      "mistakeTitle": "Placing Trigger and Limit at the Exact Same Price in SL-Limit",
      "description": "If Trigger = \u20b9100 and Limit = \u20b9100, a fast-moving market can gap from \u20b9100.20 to \u20b999.80 without filling, leaving your trade completely unprotected.",
      "fixAdvice": "Always leave a 0.5% to 1% execution buffer between Trigger and Limit Price."
    },
    "miniChallenge": {
      "scenario": "You are long NIFTY futures at 22,500. You want to cap loss at 22,450. Price drops sharply with high volume.",
      "question": "How should your SL-Limit order be structured?",
      "choices": [
        {
          "text": "Trigger Price: 22,455 | Limit Price: 22,445",
          "correct": true,
          "feedback": "Correct! The 10-point buffer guarantees the order is activated and filled before price runs away."
        },
        {
          "text": "Trigger Price: 22,450 | Limit Price: 22,550",
          "correct": false,
          "feedback": "Incorrect. Limit price must be lower than trigger for a sell stop order."
        },
        {
          "text": "Trigger Price: 22,400 | Limit Price: 22,450",
          "correct": false,
          "feedback": "Incorrect. This triggers after price has already breached your maximum loss."
        },
        {
          "text": "No trigger, just a Limit order at 22,450",
          "correct": false,
          "feedback": "Incorrect. A Limit sell at 22,450 while price is 22,500 would execute immediately at market."
        }
      ]
    },
    "explainItBack": {
      "prompt": "Explain the difference between execution speed and price certainty across order types.",
      "options": [
        {
          "text": "Market orders prioritize execution speed over price certainty; Limit orders prioritize price certainty over execution certainty.",
          "isBest": true,
          "comment": "Perfect synthesis of market micro-structure trade-offs."
        },
        {
          "text": "Limit orders always execute 10 times faster than Market orders.",
          "isBest": false,
          "comment": "Incorrect. Limit orders wait until matched, which can take hours or never happen."
        },
        {
          "text": "All order types are identical under modern computerized algorithms.",
          "isBest": false,
          "comment": "Incorrect. Order type fundamentally governs matching priority."
        }
      ]
    },
    "summaryPoints": [
      "Market orders guarantee execution but risk severe slippage.",
      "Limit orders guarantee maximum pay price or minimum sell price, but risk non-execution.",
      "Stop-Loss orders remain dormant until their trigger price is hit by market trade ticks.",
      "Always maintain a sensible buffer between trigger and limit in SL-Limit orders."
    ],
    "masteryCheck": {
      "question": "Under what condition will a Limit Buy order set at \u20b9350 execute?",
      "options": [
        {
          "text": "Only when an ask/seller is willing to transact at \u20b9350 or lower",
          "correct": true
        },
        {
          "text": "As soon as any buyer bids \u20b9360",
          "correct": false
        },
        {
          "text": "Only when the market reaches an all-time new high",
          "correct": false
        },
        {
          "text": "Immediately at whatever price the first seller demands",
          "correct": false
        }
      ],
      "practicalTask": "Place one Limit order and one Stop-Loss order in the Paper Trading Terminal and monitor their status in the Open Orders tab."
    },
    "nextStep": {
      "title": "Module 3: Market Participants",
      "description": "Learn how Foreign Institutional Investors (FIIs) and Domestic Institutions (DIIs) shape intraday liquidity."
    },
    "basePrice": 22450,
    "chartZoneLabel": "Order Execution Spectrum",
    "swings": [
      {
        "candleIndex": 4,
        "type": "RESISTANCE",
        "label": "Resting Limit Supply (\u20b922,480)",
        "price": 22480,
        "explanation": "A dense wall of limit sell orders caps upward price progression.",
        "hint": "Notice price stalling as it hits resting limit orders."
      },
      {
        "candleIndex": 9,
        "type": "SUPPORT",
        "label": "Passive Limit Demand (\u20b922,420)",
        "price": 22420,
        "explanation": "Institutional limit buy orders absorb market sell orders.",
        "hint": "Notice where the downward advance halted."
      }
    ]
  },
  "m1-3": {
    "id": "m1-3",
    "title": "Market Participants: FIIs, DIIs, Retail & Prop Desks",
    "subtitle": "Institutional order flow, liquidity tiers, and smart money footprints",
    "conceptWord": "MARKET_PARTICIPANTS",
    "simpleMeaning": "Understanding who is trading on the other side of your order and the size of their capital.",
    "coreConceptSummary": "The market is populated by distinct participant classes: Foreign Institutional Investors (FIIs), Domestic Institutional Investors (DIIs like mutual funds and insurance companies), Proprietary Trading Desks (HFTs and algorithmic market makers), and Retail Individual Traders. Institutional orders are too large to execute at once, leaving distinct volume footprints.",
    "eli10Summary": "Retail traders are like small speedboats, while FIIs and mutual funds are giant oil tankers. Tankers cannot turn instantly without creating giant waves in the water.",
    "whatYouWillLearn": "Identify institutional accumulation and distribution phases, how algos provide continuous liquidity, and why retail traders often get caught on the wrong side of momentum.",
    "whyItMatters": "Retail traders cannot move the market. To succeed, you must ride the waves created by institutional capital, rather than standing in front of them.",
    "beforeYouStart": "Institutions trade in hundreds of crores and must use algorithmic execution algorithms (TWAP, VWAP, iceberg orders) to hide their intentions.",
    "realLifeExample": {
      "headline": "FII Cash Market Net Inflow Shifting Trends",
      "story": "When FIIs deploy \u20b94,000 crores of capital into Indian equities across a single morning, index futures and heavyweights like Reliance and HDFC Bank trend aggressively upward regardless of retail sentiment.",
      "icon": "trending-up"
    },
    "simpleExplanation": [
      "FIIs / FPIs: Global sovereign wealth funds and hedge funds with multi-billion dollar mandates.",
      "DIIs: Indian Mutual Funds, LIC, and pension funds driven by systematic domestic SIP inflows.",
      "Prop Desks & HFTs: High-frequency algorithms capturing fractional tick spreads and arbitrage.",
      "Retail: High in count (millions of accounts) but fragmented in position sizing and holding power."
    ],
    "visualExample": {
      "title": "Participant Capital Distribution Hierarchy",
      "description": "Institutional Desks (70% Volume / Price Setters) > Algorithmic Market Makers (20% Volume / Liquidity Providers) > Retail (10% Volume / Liquidity Takers)",
      "diagramType": "TUG_OF_WAR"
    },
    "stepByStep": [
      "Step 1: Check daily post-market FII/DII cash and derivative turnover data.",
      "Step 2: Observe heavy volume candles emerging at major structural key levels.",
      "Step 3: Never fight sustained institutional volume with counter-trend speculative trades.",
      "Step 4: Align intraday entries with the side demonstrating dominant institutional absorption."
    ],
    "tryItYourself": {
      "instruction": "If a large institutional fund needs to accumulate 2 million shares of a blue-chip company without spiking the price, how do they execute?",
      "options": [
        {
          "id": "A",
          "label": "Using algorithmic iceberg or VWAP orders split across several days during liquidity spikes",
          "isCorrect": true,
          "feedback": "Correct! Large players disguise orders by slicing them into hundreds of smaller clips."
        },
        {
          "id": "B",
          "label": "By hitting the market buy button for 2 million shares in one single order",
          "isCorrect": false,
          "feedback": "Incorrect. A single market order would trigger massive upward slippage against themselves."
        },
        {
          "id": "C",
          "label": "By broadcasting their intentions on retail social channels first",
          "isCorrect": false,
          "feedback": "Incorrect. Institutions protect their execution intentions rigorously."
        },
        {
          "id": "D",
          "label": "By trading only after the market is closed for the weekend",
          "isCorrect": false,
          "feedback": "Incorrect. Equity orders execute during regulated market sessions."
        }
      ]
    },
    "quickQuestion": {
      "question": "What is the primary role of algorithmic market makers (High-Frequency Trading desks) in modern exchanges?",
      "options": [
        {
          "text": "Continuously quoting bid and ask prices to provide liquidity and tighten spreads",
          "correct": true,
          "explanation": "Market makers provide liquidity on both sides of the book, narrowing the bid-ask gap for all participants."
        },
        {
          "text": "Stealing retail deposits and disabling exchange internet connections",
          "correct": false,
          "explanation": "Incorrect. Market making is a legitimate, highly regulated exchange role."
        },
        {
          "text": "Predicting multi-year macroeconomic cycles for government banks",
          "correct": false,
          "explanation": "Incorrect. HFT market makers operate on millisecond and microsecond horizons."
        },
        {
          "text": "Replacing central clearing corporations",
          "correct": false,
          "explanation": "Incorrect. HFTs are market participants, not clearing infrastructure."
        }
      ]
    },
    "commonMistake": {
      "mistakeTitle": "Believing 'The Market Maker Is Watching My 1 Lot Order'",
      "description": "Retail traders often suffer from paranoia that algorithms specifically move the market to hit their single 25-share stop loss.",
      "fixAdvice": "Recognize that stops cluster at obvious structural levels. Institutions sweep pools of liquidity, not individual accounts."
    },
    "miniChallenge": {
      "scenario": "NIFTY drops 150 points during early morning. At 11:30 AM, heavy volume appears on 5m candles at 22,300, printing tight dojis and small wicks, refusing to break lower.",
      "question": "What is the most probable market participant behavior occurring?",
      "choices": [
        {
          "text": "Institutional limit order absorption: Large buyers are absorbing all incoming market sell orders",
          "correct": true,
          "feedback": "Correct. High volume without downward price progress signals aggressive institutional absorption."
        },
        {
          "text": "Retail traders have simultaneously closed their brokerage accounts",
          "correct": false,
          "feedback": "Incorrect. Retail accounts do not cause volume anomalies."
        },
        {
          "text": "The exchange has frozen all order routing",
          "correct": false,
          "feedback": "Incorrect. If trading was frozen, volume would be exactly 0."
        },
        {
          "text": "Sellers have gained 100% total control and price will drop 1,000 points",
          "correct": false,
          "feedback": "Incorrect. If sellers were dominant, candles would expand downward rather than stall."
        }
      ]
    },
    "explainItBack": {
      "prompt": "Why is it impossible for retail traders to dictate the direction of major indices like NIFTY 50?",
      "options": [
        {
          "text": "Retail capital is fragmented across thousands of independent ideas; only concentrated institutional billions can displace market equilibrium.",
          "isBest": true,
          "comment": "Exact and rigorous understanding of capital concentration."
        },
        {
          "text": "Because retail traders are prohibited by SEBI from placing buy orders.",
          "isBest": false,
          "comment": "Incorrect. Retail investors have equal legal access to buy and sell."
        },
        {
          "text": "Because computer screens show delayed data to retail traders by 1 hour.",
          "isBest": false,
          "comment": "Incorrect. Real-time broadcast feeds are synchronized across brokers."
        }
      ]
    },
    "summaryPoints": [
      "FIIs and DIIs possess the capital necessary to drive persistent market trends.",
      "Institutions must accumulate in stages using algorithmic order slicing.",
      "High volume with tight price consolidation signals institutional absorption.",
      "Never attempt to predict reversals against unified institutional volume flow."
    ],
    "masteryCheck": {
      "question": "When high volume occurs on a candle but price does not move in the direction of the volume, what is taking place?",
      "options": [
        {
          "text": "Absorption: Passive limit orders are completely soaking up aggressive market orders",
          "correct": true
        },
        {
          "text": "A technical bug in the charting software",
          "correct": false
        },
        {
          "text": "Zero trading has taken place during that candle",
          "correct": false
        },
        {
          "text": "The market has ceased functioning permanently",
          "correct": false
        }
      ],
      "practicalTask": "Identify three volume spikes on the daily NIFTY chart and correlate them with key support or resistance pivots."
    },
    "nextStep": {
      "title": "Module 4: Indices & Instruments",
      "description": "Understand index construction, market capitalization weighting, and futures/options specifications."
    },
    "basePrice": 22350,
    "chartZoneLabel": "Institutional Absorption Floor",
    "swings": [
      {
        "candleIndex": 4,
        "type": "SUPPORT",
        "label": "Institutional Absorption (\u20b922,320)",
        "price": 22320,
        "explanation": "Volume spikes 3x above average as large limit bids absorb selling.",
        "hint": "Look for the candle where volume exploded but price refused to fall further."
      },
      {
        "candleIndex": 8,
        "type": "HH",
        "label": "Aggressive Markup (\u20b922,390)",
        "price": 22390,
        "explanation": "Once supply was exhausted, institutions marked up price rapidly.",
        "hint": "Notice the wide green expansion candle following the absorption."
      }
    ]
  },
  "m1-4": {
    "id": "m1-4",
    "title": "Indices & Instruments: NIFTY 50, Equities, & Futures",
    "subtitle": "Index calculation, weighted baskets, and derivative contract specifications",
    "conceptWord": "INDEX_INSTRUMENTS",
    "simpleMeaning": "How benchmark indices aggregate individual stocks and how derivatives derive value from them.",
    "coreConceptSummary": "The NIFTY 50 is a free-float market-capitalization-weighted index representing the 50 largest Indian companies listed on the NSE. Because it is capitalization-weighted, top heavyweights (like HDFC Bank, Reliance, ICICI Bank) have disproportionate influence on index movement. Derivatives like Futures and Options derive their cash values from this underlying spot price.",
    "eli10Summary": "NIFTY is like a school report card averaging 50 students. If the 3 biggest students get high marks, the overall class average goes up even if small students stayed the same.",
    "whatYouWillLearn": "Master free-float market capitalization weighting, spot vs futures pricing, basis/cost-of-carry, and contract expiration cycles.",
    "whyItMatters": "Traders who trade NIFTY without tracking heavyweight components often buy breakout signals right when the top 3 index constituents hit major resistance.",
    "beforeYouStart": "Derivatives are zero-sum contracts with fixed expiry dates, requiring margin management and mark-to-market settlement.",
    "realLifeExample": {
      "headline": "Reliance & HDFC Bank Driving Index Divergence",
      "story": "On a session where 35 out of 50 NIFTY stocks were declining, NIFTY still finished positive (+0.4%) because HDFC Bank and Reliance gained over 2.5%, proving the power of index weighting.",
      "icon": "layers"
    },
    "simpleExplanation": [
      "Free-Float Market Cap: Only shares available for public trading are used in index calculation.",
      "Sector Concentration: Financial Services and IT make up over 45% of total NIFTY weighting.",
      "Spot vs Futures: Futures trade at a premium or discount (Basis) reflecting interest rates and dividends.",
      "Lot Sizes: Futures and Options trade in standardized lot multipliers (e.g. NIFTY lot size of 25/50)."
    ],
    "visualExample": {
      "title": "NIFTY Heavyweight Weightage Breakdown",
      "description": "Top 5 Stocks (~35% Weight) > Next 15 Stocks (~35% Weight) > Bottom 30 Stocks (~30% Weight)",
      "diagramType": "TREND"
    },
    "stepByStep": [
      "Step 1: Check the performance of top 5 NIFTY heavyweights before taking directional index trades.",
      "Step 2: Monitor the Futures Basis (Futures Price minus Spot Price) for institutional sentiment.",
      "Step 3: Always calculate total exposure = Current Price \u00d7 Lot Size before entering futures.",
      "Step 4: Be aware of monthly expiry Thursdays when volatility spikes due to contract rollover."
    ],
    "tryItYourself": {
      "instruction": "If HDFC Bank (+3%), Reliance (+2.5%), and ICICI Bank (+2%) are all rallying strongly, what is the most probable intraday direction of NIFTY 50?",
      "options": [
        {
          "id": "A",
          "label": "Bullish upward trend due to heavy aggregate index weighting",
          "isCorrect": true,
          "feedback": "Correct! These three banking and energy giants constitute nearly 25% of NIFTY 50's total index calculation."
        },
        {
          "id": "B",
          "label": "Severe downward collapse regardless of heavyweights",
          "isCorrect": false,
          "feedback": "Incorrect. The index is mathematically weighted by these exact stocks."
        },
        {
          "id": "C",
          "label": "Frozen price action with exactly zero ticks",
          "isCorrect": false,
          "feedback": "Incorrect. Heavyweight rallies generate strong index momentum."
        },
        {
          "id": "D",
          "label": "NIFTY will decouple completely and follow gold prices",
          "isCorrect": false,
          "feedback": "Incorrect. NIFTY derives value strictly from its constituent equities."
        }
      ]
    },
    "quickQuestion": {
      "question": "What is the 'Basis' in index futures trading?",
      "options": [
        {
          "text": "The price difference between the Futures Contract and the Underlying Spot Index",
          "correct": true,
          "explanation": "Basis = Futures Price \u2212 Spot Price. It reflects interest costs, dividend expectations, and institutional sentiment."
        },
        {
          "text": "The minimum bank balance required to open a Demat account",
          "correct": false,
          "explanation": "Incorrect. That is a bank requirement, not market basis."
        },
        {
          "text": "The brokerage fee charged on every executed transaction",
          "correct": false,
          "explanation": "Incorrect. That is commission."
        },
        {
          "text": "The total number of public shareholders in a company",
          "correct": false,
          "explanation": "Incorrect. That is the shareholder base."
        }
      ]
    },
    "commonMistake": {
      "mistakeTitle": "Ignoring Derivative Leverage and Lot Size Multipliers",
      "description": "Beginners buy 1 lot of NIFTY futures thinking they are investing \u20b922,000, unaware their actual contract exposure is \u20b922,000 \u00d7 50 = \u20b911,00,000.",
      "fixAdvice": "Always measure risk in Rupees based on the full nominal contract value, not just the margin collateral."
    },
    "miniChallenge": {
      "scenario": "NIFTY Spot is trading at 22,400. Current month NIFTY Futures are trading at 22,460. Next month Futures are at 22,520.",
      "question": "What does this condition describe?",
      "choices": [
        {
          "text": "Contango (Normal market where futures trade at a premium to spot due to cost of carry)",
          "correct": true,
          "feedback": "Correct! When futures trade higher than spot, the market is in contango."
        },
        {
          "text": "Backwardation (Discount market signaling imminent economic crash)",
          "correct": false,
          "feedback": "Incorrect. Backwardation is when futures trade at a discount below spot."
        },
        {
          "text": "Exchange settlement failure",
          "correct": false,
          "feedback": "Incorrect. Premium over spot is standard cost of carry."
        },
        {
          "text": "Option strike mispricing",
          "correct": false,
          "feedback": "Incorrect. This describes futures basis, not option Greeks."
        }
      ]
    },
    "explainItBack": {
      "prompt": "How does free-float market capitalization differ from total market capitalization?",
      "options": [
        {
          "text": "Free-float excludes promoter and locked-in strategic shares, counting only shares actively liquid for public trading.",
          "isBest": true,
          "comment": "Precise and authoritative definition used by NSE and global index providers."
        },
        {
          "text": "Free-float means the shares are given to investors completely for free.",
          "isBest": false,
          "comment": "Incorrect. Free-float refers to tradeable floating supply."
        },
        {
          "text": "Free-float counts only foreign institutional holdings while ignoring Indian residents.",
          "isBest": false,
          "comment": "Incorrect. It includes all non-promoter tradeable shares."
        }
      ]
    },
    "summaryPoints": [
      "NIFTY 50 is weighted by free-float market capitalization, giving heavyweights massive influence.",
      "A handful of mega-caps can move the entire index even if mid-caps are declining.",
      "Futures derive value from spot and trade at a premium or discount reflecting cost of carry.",
      "Always calculate nominal position value = Spot Price \u00d7 Lot Size."
    ],
    "masteryCheck": {
      "question": "If you buy 1 lot of an equity future with lot size 250, and price falls by \u20b912, what is your exact mark-to-market loss?",
      "options": [
        {
          "text": "\u20b93,000 (250 shares \u00d7 \u20b912 decline)",
          "correct": true
        },
        {
          "text": "\u20b912 (only the per-share loss)",
          "correct": false
        },
        {
          "text": "\u20b9250 (the lot size only)",
          "correct": false
        },
        {
          "text": "\u20b90 (futures do not settle price changes daily)",
          "correct": false
        }
      ],
      "practicalTask": "Check the NIFTY 50 heavyweight contribution heatmap before your next simulated index trading session."
    },
    "nextStep": {
      "title": "Level 2: Chart Reading",
      "description": "Transition to technical chart analysis starting with Candlestick Anatomy and price rejection."
    },
    "basePrice": 22400,
    "chartZoneLabel": "Index Weighted Pivot Zone",
    "swings": [
      {
        "candleIndex": 5,
        "type": "HH",
        "label": "Heavyweight Rally Push (22,460)",
        "price": 22460,
        "explanation": "Coordinated rally in banking heavyweights lifts NIFTY to session high.",
        "hint": "Watch how index candles expand when leaders break out."
      }
    ]
  },
  "m2-1": {
    "id": "m2-1",
    "title": "Candlestick Anatomy: Wicks, Bodies, & Rejection",
    "subtitle": "Deciphering buyer vs seller aggression behind each candlestick close",
    "conceptWord": "CANDLESTICK_ANATOMY",
    "simpleMeaning": "A visual record of the battle between buyers and sellers over a fixed timeframe.",
    "coreConceptSummary": "Every Japanese candlestick conveys four prices: Open, High, Low, and Close (OHLC). The real body represents the net displacement between Open and Close. Shadows (wicks) reveal price rejection: a long lower wick shows buyers aggressively rejected lower prices, while a long upper wick reveals sellers defending higher levels.",
    "eli10Summary": "A candle is a footprint. The thick colored body shows who won the round, and the thin wick shows how far the loser tried to push before getting kicked back.",
    "whatYouWillLearn": "Read the internal momentum of any candle, quantify wick-to-body ratios, and identify pinbar rejections at structural levels.",
    "whyItMatters": "Candlesticks reflect real-time order execution. Misreading wicks leads traders into buying into heavy overhead supply traps.",
    "beforeYouStart": "A green candle closes higher than its open; a red candle closes lower than its open. Never trade a candle until it fully closes.",
    "realLifeExample": {
      "headline": "The Institutional Hammer at Daily Support",
      "story": "After 4 consecutive red days, Bank Nifty plunged 400 points at the open. By 03:00 PM, aggressive institutional buyers absorbed the panic selling, closing the day near the highs with a 350-point lower wick (Hammer), sparking a 1,200-point multi-day rally.",
      "icon": "crosshair"
    },
    "simpleExplanation": [
      "Real Body: Large bodies indicate high momentum and decisive control.",
      "Upper Shadow: Indicates buyer exhaustion and supply presence at higher prices.",
      "Lower Shadow: Indicates seller exhaustion and demand absorption at lower prices.",
      "Doji / Spinning Top: Small body with dual wicks signals market indecision and equilibrium."
    ],
    "visualExample": {
      "title": "Candlestick Spectrum",
      "description": "Marubozu (Pure Momentum) <-> Standard Candle <-> Doji (Equilibrium) <-> Hammer/Shooting Star (Rejection)",
      "diagramType": "FLOOR_CEILING"
    },
    "stepByStep": [
      "Step 1: Compare the size of the candle's body relative to the previous 5 candles.",
      "Step 2: Measure the wick length. A wick that is 2x the body length indicates severe price rejection.",
      "Step 3: Contextualize: Where is this rejection occurring? (At major Support/Resistance or in the middle of nowhere?)",
      "Step 4: Wait for candle close to confirm that sellers or buyers did not push back in the final seconds."
    ],
    "tryItYourself": {
      "instruction": "A 15-minute candle opens at \u20b91,000, drops down to \u20b9970, but aggressively rallies to close at \u20b9998. What does this candle signify?",
      "options": [
        {
          "id": "A",
          "label": "Bullish Hammer: Strong demand completely absorbed selling at \u20b9970",
          "isCorrect": true,
          "feedback": "Correct! The \u20b928 lower shadow with a close near the high proves buyers dominated the session."
        },
        {
          "id": "B",
          "label": "Bearish continuation: Sellers will push price to zero",
          "isCorrect": false,
          "feedback": "Incorrect. Sellers failed to hold the lows."
        },
        {
          "id": "C",
          "label": "Indecision doji with zero bias",
          "isCorrect": false,
          "feedback": "Incorrect. The massive lower wick shows clear directional rejection."
        },
        {
          "id": "D",
          "label": "Trade execution error by the exchange",
          "isCorrect": false,
          "feedback": "Incorrect. Rejection wicks are standard price action."
        }
      ]
    },
    "quickQuestion": {
      "question": "What is the single most critical rule before acting on a candlestick pattern?",
      "options": [
        {
          "text": "Wait for the candle to officially close on your selected timeframe",
          "correct": true,
          "explanation": "An apparent hammer can turn into a bearish engulfing candle in the final 30 seconds before the close."
        },
        {
          "text": "Enter immediately within the first 5 seconds of the new candle",
          "correct": false,
          "explanation": "Incorrect. Early entry risks severe adverse intra-candle movement."
        },
        {
          "text": "Double your position size if the candle is green",
          "correct": false,
          "explanation": "Incorrect. Position size is governed by risk rules, not candle color."
        },
        {
          "text": "Change your timeframe to 1-second to see if it moves faster",
          "correct": false,
          "explanation": "Incorrect. Lower timeframes create noise."
        }
      ]
    },
    "commonMistake": {
      "mistakeTitle": "Trading Isolated Candlestick Patterns Without Context",
      "description": "Buying a hammer in the middle of a consolidation range with no support level nearby.",
      "fixAdvice": "Candlesticks are confirmation triggers, NOT reasons to trade by themselves. Always anchor patterns to major market structure."
    },
    "miniChallenge": {
      "scenario": "Price rallies into a major multi-month resistance zone at \u20b92,500. A candle prints an Open of \u20b92,490, High of \u20b92,530, Low of \u20b92,485, and Close of \u20b92,488 (Shooting Star).",
      "question": "What is the structural implication of this candle?",
      "choices": [
        {
          "text": "Failed breakout and bearish rejection at resistance; buyers were trapped at the high",
          "correct": true,
          "feedback": "Correct! Long upper wick at resistance shows sellers rejected the breakout attempt."
        },
        {
          "text": "Super bullish breakout signal; buy immediately with maximum leverage",
          "correct": false,
          "feedback": "Incorrect. The close near the lows confirms breakout failure."
        },
        {
          "text": "Market is in an infinite range with no exit possible",
          "correct": false,
          "feedback": "Incorrect. Shooting stars at resistance are classic reversal setups."
        },
        {
          "text": "The candle is neutral because it has green volume",
          "correct": false,
          "feedback": "Incorrect. Price rejection at resistance overrides volume color."
        }
      ]
    },
    "explainItBack": {
      "prompt": "How does a wick reveal trapped market participants?",
      "options": [
        {
          "text": "Traders who bought at the peak of the upper wick are immediately placed underwater when price closes near the lows, forcing them to sell and fuel downside momentum.",
          "isBest": true,
          "comment": "Brilliant explanation of market mechanics and order flow pressure."
        },
        {
          "text": "Wicks are computer glitches caused by slow internet cables.",
          "isBest": false,
          "comment": "Incorrect. Wicks represent executed trades."
        },
        {
          "text": "Wicks only trap brokers who forgot to close their trading software.",
          "isBest": false,
          "comment": "Incorrect. Wicks trap real trader positions."
        }
      ]
    },
    "summaryPoints": [
      "Wicks reveal where liquidity was swept and price was rejected.",
      "Real bodies reveal net institutional conviction across the session.",
      "Never execute a trade based on an unclosed candlestick.",
      "A pattern is only meaningful when located at key support or resistance."
    ],
    "masteryCheck": {
      "question": "Which candlestick formation indicates that sellers attempted to push price down, but buyers overwhelmed them and closed at the session high?",
      "options": [
        {
          "text": "Bullish Hammer / Pinbar with a long lower shadow",
          "correct": true
        },
        {
          "text": "Shooting Star with a long upper shadow",
          "correct": false
        },
        {
          "text": "Bearish Marubozu with zero shadows",
          "correct": false
        },
        {
          "text": "Tweezer Top at overhead resistance",
          "correct": false
        }
      ],
      "practicalTask": "Identify three distinct Hammer candles on the 15-minute chart and note whether they occurred at support zones."
    },
    "nextStep": {
      "title": "Module 2-2: Support & Resistance",
      "description": "Learn how static and dynamic zones act as institutional order concentration areas."
    },
    "basePrice": 24200,
    "chartZoneLabel": "Candlestick Rejection Boundary",
    "swings": [
      {
        "candleIndex": 4,
        "type": "SUPPORT",
        "label": "Hammer Rejection (24,180)",
        "price": 24180,
        "explanation": "A long lower wick proves buyers stepped in aggressively at 24,180.",
        "hint": "Observe the long lower shadow."
      },
      {
        "candleIndex": 8,
        "type": "RESISTANCE",
        "label": "Shooting Star Wick (24,290)",
        "price": 24290,
        "explanation": "Sellers slammed price down from 24,290 leaving an upper wick.",
        "hint": "Observe the long upper shadow at the peak."
      }
    ]
  },
  "m2-2": {
    "id": "m2-2",
    "title": "Support & Resistance: Dynamic vs Static Zones",
    "subtitle": "Identifying genuine institutional reaction zones rather than arbitrary lines",
    "conceptWord": "SUPPORT_RESISTANCE",
    "simpleMeaning": "Price levels where concentrated buying interest (Support) or selling interest (Resistance) regularly pauses or reverses trends.",
    "coreConceptSummary": "Support represents a price zone where demand is strong enough to prevent the price from declining further. Resistance represents a price zone where selling pressure overcomes buying pressure. Support and resistance are zones (ranges), never single rigid price ticks. Once broken, support frequently flips to become new resistance (polarity change), and vice versa.",
    "eli10Summary": "Support is like a bouncy trampoline floor. Resistance is like a concrete ceiling. If you jump hard enough to break through the ceiling, you can now stand on it like a new floor.",
    "whatYouWillLearn": "Map high-probability horizontal zones, dynamic moving average boundaries, and the principle of polarity reversal.",
    "whyItMatters": "Entering trades far away from support and resistance forces you to place wide stop-losses, destroying your risk-to-reward ratio.",
    "beforeYouStart": "Key levels are validated by multiple touches on high volume, followed by decisive rejections.",
    "realLifeExample": {
      "headline": "Polarity Reversal on NIFTY 22,000 Milestone",
      "story": "For two months, NIFTY stalled at 22,000 as resistance. When an institutional breakout finally pierced 22,000 with huge volume, every subsequent pullback to 22,000 was aggressively bought, turning former resistance into rock-solid support.",
      "icon": "layers"
    },
    "simpleExplanation": [
      "Static Zones: Horizontal price memory where historical buying or selling clustered.",
      "Dynamic Zones: Moving averages (20 EMA, 50 EMA) that shift over time with price progression.",
      "Zone vs Line: Always draw support/resistance as a rectangular zone of 0.2% to 0.5% width.",
      "Polarity Principle: Broken support becomes resistance; broken resistance becomes support."
    ],
    "visualExample": {
      "title": "Polarity Principle: Resistance Becomes Support",
      "description": "Resistance Ceiling -> High Volume Breakout -> Retest Dip -> New Support Floor -> Trend Continuation",
      "diagramType": "FLOOR_CEILING"
    },
    "stepByStep": [
      "Step 1: Switch to a higher timeframe (Daily or 1-Hour) to spot major horizontal swing turning points.",
      "Step 2: Draw a rectangular zone capturing both the candlestick bodies and wick extremes.",
      "Step 3: Count touches: A level touched 2 to 3 times is strong; after 5 touches, it weakens and prepares to break.",
      "Step 4: Look for confirmation (rejection candle or volume spike) before entering at the boundary."
    ],
    "tryItYourself": {
      "instruction": "Price breaks above a multi-week resistance level at \u20b91,500 on heavy volume, rallies to \u20b91,540, then slowly drifts back down to \u20b91,502. How should you view the \u20b91,500 zone?",
      "options": [
        {
          "id": "A",
          "label": "Potential new Support (Polarity change): Look for bullish rejection signals to enter",
          "isCorrect": true,
          "feedback": "Correct! Prior resistance frequently flips into high-probability support on the first retest."
        },
        {
          "id": "B",
          "label": "Guaranteed breakdown: Short immediately with market order",
          "isCorrect": false,
          "feedback": "Incorrect. Retesting prior resistance is normal bullish market structure."
        },
        {
          "id": "C",
          "label": "Ignore the level because resistance never matters once broken",
          "isCorrect": false,
          "feedback": "Incorrect. Broken levels retain strong price memory."
        },
        {
          "id": "D",
          "label": "Close your trading account because price went down",
          "isCorrect": false,
          "feedback": "Incorrect. Pullbacks are healthy opportunities."
        }
      ]
    },
    "quickQuestion": {
      "question": "Why do support and resistance levels weaken the more times they are tested in a short period?",
      "options": [
        {
          "text": "Each test consumes resting limit orders at that level until liquidity is exhausted, leading to a breakout",
          "correct": true,
          "explanation": "Like an axe chopping a tree, repeated touches absorb orders until the boundary gives way."
        },
        {
          "text": "Because exchanges reset the price levels to zero every midnight",
          "correct": false,
          "explanation": "Incorrect. Exchanges do not modify price history."
        },
        {
          "text": "Because traders forget where the level was located",
          "correct": false,
          "explanation": "Incorrect. Automated charts preserve all levels."
        },
        {
          "text": "Support levels only weaken on Mondays and Fridays",
          "correct": false,
          "explanation": "Incorrect. Liquidity consumption is independent of days."
        }
      ]
    },
    "commonMistake": {
      "mistakeTitle": "Drawing 50 Thin Lines on a Single Chart",
      "description": "Placing a horizontal line at every minor high and low, creating analysis paralysis.",
      "fixAdvice": "Only draw major zones where price reversed impulsively with high volume on higher timeframes."
    },
    "miniChallenge": {
      "scenario": "A stock has bounced off \u20b9400 three times over 6 months. On the fourth touch, price consolidates tightly just 2 points below \u20b9400 for 3 days with shrinking volume.",
      "question": "What is this tight consolidation at resistance signaling?",
      "choices": [
        {
          "text": "Build-up / Absorption: Buyers are refusing to back off, signaling high probability of an upside breakout",
          "correct": true,
          "feedback": "Correct! Tight consolidation right under resistance shows sellers cannot push price down, setting up a breakout."
        },
        {
          "text": "Immediate 50% market collapse",
          "correct": false,
          "feedback": "Incorrect. Tight holding at highs is a sign of strength."
        },
        {
          "text": "The stock has been delisted by the exchange",
          "correct": false,
          "feedback": "Incorrect. Consolidation is standard auction behavior."
        },
        {
          "text": "Buyers have surrendered and left the market",
          "correct": false,
          "feedback": "Incorrect. If buyers surrendered, price would fall sharply."
        }
      ]
    },
    "explainItBack": {
      "prompt": "Why should support and resistance always be treated as zones rather than exact single prices?",
      "options": [
        {
          "text": "Institutional orders are massive and fill across a price range, creating spread and wick overshoot rather than stopping on an exact penny.",
          "isBest": true,
          "comment": "Accurate institutional reality. Order books operate across price bands."
        },
        {
          "text": "Because computer screens cannot display decimal points accurately.",
          "isBest": false,
          "comment": "Incorrect. Screens are digitally precise."
        },
        {
          "text": "Because SEBI regulations mandate that every support line must be 10 points thick.",
          "isBest": false,
          "comment": "Incorrect. Technical analysis is analytical, not mandated by regulators."
        }
      ]
    },
    "summaryPoints": [
      "Support is demand absorption; resistance is supply flooding.",
      "Always treat key levels as zones of reasonable width.",
      "Polarity: When resistance breaks with volume, it flips to support.",
      "Repeated rapid tests weaken a boundary through liquidity consumption."
    ],
    "masteryCheck": {
      "question": "What occurs when price breaks decisively below a long-standing support floor on heavy volume?",
      "options": [
        {
          "text": "The prior support floor typically becomes overhead resistance on subsequent rallies",
          "correct": true
        },
        {
          "text": "Price instantly rallies to new all-time highs",
          "correct": false
        },
        {
          "text": "All trading in the instrument is permanently halted",
          "correct": false
        },
        {
          "text": "The support level is erased from all market memory forever",
          "correct": false
        }
      ],
      "practicalTask": "Draw two key horizontal demand/supply zones on the NIFTY 1-hour chart and observe price behavior on the next touch."
    },
    "nextStep": {
      "title": "Module 2-3: Trendlines & Multi-Timeframe Confluence",
      "description": "Learn how dynamic diagonal trendlines and higher timeframe alignment improve trade win rates."
    },
    "basePrice": 24000,
    "chartZoneLabel": "Key Support-Resistance Zone",
    "swings": [
      {
        "candleIndex": 3,
        "type": "SUPPORT",
        "label": "Demand Floor (23,980)",
        "price": 23980,
        "explanation": "Buyers step in to defend the 23,980 baseline.",
        "hint": "Observe the strong bounce candle."
      },
      {
        "candleIndex": 7,
        "type": "RESISTANCE",
        "label": "Supply Ceiling (24,060)",
        "price": 24060,
        "explanation": "Sellers cap the rally at 24,060.",
        "hint": "Observe the upper rejection wick."
      }
    ]
  },
  "m2-3": {
    "id": "m2-3",
    "title": "Trendlines, Channels, & Multi-Timeframe Confluence",
    "subtitle": "Aligning higher timeframe macro direction with intraday execution triggers",
    "conceptWord": "CONFLUENCE_TRENDLINES",
    "simpleMeaning": "Combining directional boundaries with multiple timeframe perspectives to filter low-probability setups.",
    "coreConceptSummary": "A trendline connects a series of Higher Lows in an uptrend or Lower Highs in a downtrend. Parallel trendlines form a channel. However, diagonal lines are subjective. Their power multiplies when aligned with Higher Timeframe (HTF) trend context (e.g. 1-Day macro trend combined with 15m structural pullback), known as Confluence.",
    "eli10Summary": "If the ocean tide is coming in, swimming with the tide is fast and easy. The 1-Day chart is the ocean tide; the 5-minute chart is a single wave.",
    "whatYouWillLearn": "Draw objective 3-point trendlines, recognize channel boundaries, and master the top-down multi-timeframe analysis matrix.",
    "whyItMatters": "Taking counter-trend intraday trades against a dominant daily trend is the #1 reason retail accounts suffer consistent drawdowns.",
    "beforeYouStart": "A trendline requires at least 2 confirmed swing points to draw, and a 3rd touch to validate as an active trendline.",
    "realLifeExample": {
      "headline": "The Multi-Timeframe Confluence Breakthrough",
      "story": "A trader saw a 5-minute bearish breakdown on Tata Motors and entered a short. But the daily chart was bouncing off its 200 EMA at major horizontal support. The stock immediately reversed and rallied 4%, stopped out the 5m short, and proved that higher timeframes always overpower lower timeframes.",
      "icon": "trending-up"
    },
    "simpleExplanation": [
      "Top-Down Analysis: Monthly/Weekly (Bias) -> Daily (Key Levels) -> 15m/5m (Entry Trigger).",
      "3-Point Trendline Rule: 2 touches form a candidate line; the 3rd touch confirms institutional participation.",
      "Channel Trading: Buy near lower channel support with trend; take profit near upper channel boundary.",
      "Confluence: When 2 or more independent technical factors (e.g. 200 EMA + Horizontal Support + Trendline) meet at the same price."
    ],
    "visualExample": {
      "title": "Ascending Channel with Dynamic Support",
      "description": "Lower Ascending Trendline (Dynamic Support) <-> Upper Channel Line (Target Resistance). Price bounces cleanly between them.",
      "diagramType": "TREND"
    },
    "stepByStep": [
      "Step 1: Check the Daily chart: Is price above or below its key 50/200 EMAs? Are swing highs rising?",
      "Step 2: Drop to 15m chart: Identify the prevailing market structure and major horizontal zones.",
      "Step 3: Draw trendlines connecting swing lows (uptrend) or swing highs (downtrend).",
      "Step 4: Only take lower-timeframe trades that align with the higher-timeframe directional bias."
    ],
    "tryItYourself": {
      "instruction": "The Daily chart is in a roaring uptrend making Higher Highs. The 5-minute chart prints a brief pullback to trendline support with a bullish hammer. What is the optimal action?",
      "options": [
        {
          "id": "A",
          "label": "Buy the 5m hammer in alignment with the dominant Daily uptrend",
          "isCorrect": true,
          "feedback": "Correct! Trading with the higher timeframe trend provides maximum confluence and positive expectancy."
        },
        {
          "id": "B",
          "label": "Short aggressively expecting the entire daily trend to collapse immediately",
          "isCorrect": false,
          "feedback": "Incorrect. Counter-trend trading without reversal structure is high risk."
        },
        {
          "id": "C",
          "label": "Ignore both timeframes and gamble based on gut feel",
          "isCorrect": false,
          "feedback": "Incorrect. Systematic rules require trend alignment."
        },
        {
          "id": "D",
          "label": "Wait for the company to declare bankruptcy",
          "isCorrect": false,
          "feedback": "Incorrect. Uptrends reflect strength, not bankruptcy."
        }
      ]
    },
    "quickQuestion": {
      "question": "How many confirmed swing touches are required to validate an active trendline?",
      "options": [
        {
          "text": "At least 3 touches (2 to draw, 1 to validate)",
          "correct": true,
          "explanation": "Any two points can make a straight line. The third touch proves market participants are respecting that angle."
        },
        {
          "text": "Only 1 touch",
          "correct": false,
          "explanation": "Incorrect. A single point cannot define an angle or line."
        },
        {
          "text": "At least 25 touches",
          "correct": false,
          "explanation": "Incorrect. Real trendlines rarely sustain 25 touches without breaking."
        },
        {
          "text": "Zero touches (drawn based on intuition)",
          "correct": false,
          "explanation": "Incorrect. Trendlines must connect actual price swing pivots."
        }
      ]
    },
    "commonMistake": {
      "mistakeTitle": "Forcing Trendlines Across Candlestick Bodies",
      "description": "Slicing through candle bodies just to make a trendline touch more points.",
      "fixAdvice": "Trendlines must respect the extreme highs/lows or cleanly kiss the candle closes without bisecting price action."
    },
    "miniChallenge": {
      "scenario": "Price is rising inside a steep 60-degree ascending trendline. On the fourth touch, price pierces the line with a wide-range red marubozu candle closing far below.",
      "question": "What is the structural message of this trendline break?",
      "choices": [
        {
          "text": "The upward momentum has broken; expect consolidation or a reversal down to prior horizontal support",
          "correct": true,
          "feedback": "Correct! Decisive close below the trendline signals trend exhaustion and shift in momentum."
        },
        {
          "text": "It is a guaranteed buy signal because price is now cheaper",
          "correct": false,
          "feedback": "Incorrect. Breaking trendline support is a sign of selling pressure."
        },
        {
          "text": "The exchange has paused the chart data",
          "correct": false,
          "feedback": "Incorrect. A breakdown is active price discovery."
        },
        {
          "text": "Trendlines are never broken in real markets",
          "correct": false,
          "feedback": "Incorrect. All trendlines eventually break."
        }
      ]
    },
    "explainItBack": {
      "prompt": "Why does multi-timeframe confluence increase trading win rate?",
      "options": [
        {
          "text": "When higher timeframe institutional participants and lower timeframe retail traders buy at the same zone, buying power is multiplied.",
          "isBest": true,
          "comment": "Exact. Confluence pools buying power across diverse participant horizons."
        },
        {
          "text": "Because looking at two monitors automatically doubles your profits.",
          "isBest": false,
          "comment": "Incorrect. Hardware does not create mathematical edge."
        },
        {
          "text": "Because SEBI requires three charts to approve a trade execution.",
          "isBest": false,
          "comment": "Incorrect. It is a technical trading method, not a legal mandate."
        }
      ]
    },
    "summaryPoints": [
      "Always determine higher timeframe directional bias first.",
      "A valid trendline requires 3 touches to confirm market acceptance.",
      "Never slice through candlestick bodies when drawing trendlines.",
      "Confluence occurs when horizontal levels, dynamic averages, and trendlines intersect."
    ],
    "masteryCheck": {
      "question": "If the 1-Hour chart is making Lower Highs and Lower Lows, but the 1-Minute chart is rallying, what should a disciplined trend follower do?",
      "options": [
        {
          "text": "Look for shorting setups on the 1-Minute rally near 1-Hour resistance levels",
          "correct": true
        },
        {
          "text": "Go maximum long on 1-Minute believing the 1-Hour downtrend is irrelevant",
          "correct": false
        },
        {
          "text": "Disable the 1-Hour chart so you don't feel discouraged",
          "correct": false
        },
        {
          "text": "Assume the stock has reached an infinite floor",
          "correct": false
        }
      ],
      "practicalTask": "Conduct a top-down analysis on NIFTY: identify the Daily trend, 1-Hour key levels, and 5-minute execution setup."
    },
    "nextStep": {
      "title": "Module 2-4: Indicators in Context",
      "description": "Examine how 20 EMA, VWAP, and RSI serve as objective filters rather than magic predictors."
    },
    "basePrice": 24150,
    "chartZoneLabel": "Ascending Channel Confluence",
    "swings": [
      {
        "candleIndex": 2,
        "type": "HL",
        "label": "Trendline Touch 1 (24,120)",
        "price": 24120,
        "explanation": "Initial swing low anchor.",
        "hint": "Starting pivot for dynamic line."
      },
      {
        "candleIndex": 6,
        "type": "HL",
        "label": "Trendline Touch 2 (24,160)",
        "price": 24160,
        "explanation": "Second higher low establishes trend angle.",
        "hint": "Second confirmation point."
      },
      {
        "candleIndex": 10,
        "type": "HL",
        "label": "Trendline Touch 3 - Confluence (24,210)",
        "price": 24210,
        "explanation": "Third touch validates trendline with bullish bounce.",
        "hint": "Third touch high-probability entry."
      }
    ]
  },
  "m2-4": {
    "id": "m2-4",
    "title": "Indicators in Context: 20 EMA, VWAP, & RSI",
    "subtitle": "Using mathematical indicators as confirming filters rather than standalone trigger signals",
    "conceptWord": "INDICATOR_CONTEXT",
    "simpleMeaning": "Using derived mathematical indicators to measure momentum, mean reversion, and institutional benchmark prices.",
    "coreConceptSummary": "Indicators are derivatives of price and volume\u2014they can never predict the future ahead of price itself. The 20 Exponential Moving Average (EMA) gauges short-term trend momentum and dynamic value. The Volume-Weighted Average Price (VWAP) is the institutional benchmark for fair intraday value. The Relative Strength Index (RSI) measures the velocity of price changes to spot momentum divergence.",
    "eli10Summary": "Indicators are like the dashboard instruments in a car (speedometer, fuel gauge). They tell you how the car is performing right now, but you still have to look through the windshield (the chart) to steer.",
    "whatYouWillLearn": "Combine 20 EMA pullbacks with VWAP institutional support, and use RSI divergence to spot trend exhaustion.",
    "whyItMatters": "Traders who buy blindly when 'RSI is oversold' often get destroyed during strong runaway institutional downtrends.",
    "beforeYouStart": "Price is king. If an indicator says 'sell' but price is breaking out to all-time highs on massive volume, trust the price action.",
    "realLifeExample": {
      "headline": "Institutional Defense of Intraday VWAP",
      "story": "Large institutional pension funds are evaluated against VWAP. If NIFTY is trending up, algorithmic desks place buy orders whenever price pulls back to the VWAP line, creating an impenetrable intraday dynamic support floor.",
      "icon": "crosshair"
    },
    "simpleExplanation": [
      "20 EMA: Measures dynamic short-term trend; price riding above 20 EMA indicates strong upward momentum.",
      "VWAP (Volume-Weighted Average Price): Resets daily; acts as institutional fair value and trend filter.",
      "RSI (Relative Strength Index): Momentum oscillator (0-100); values above 70 indicate high momentum, not automatic reversal.",
      "RSI Divergence: When price prints a Higher High but RSI prints a Lower High, signaling slowing upside momentum."
    ],
    "visualExample": {
      "title": "VWAP & 20 EMA Confluence Setup",
      "description": "Price pulls back to test rising 20 EMA and Session VWAP simultaneously, printing a bullish pinbar.",
      "diagramType": "FLOOR_CEILING"
    },
    "stepByStep": [
      "Step 1: Determine intraday bias: Is price trading above or below Session VWAP?",
      "Step 2: In an uptrend, wait for price to pull back toward the rising 20 EMA rather than chasing extended candles.",
      "Step 3: Check RSI: Look for momentum divergence at key resistance or support extremes.",
      "Step 4: Never execute solely because an indicator crossed a line; require price confirmation."
    ],
    "tryItYourself": {
      "instruction": "Price is in an established intraday uptrend, trading above VWAP. It pulls back calmly to touch the rising 20 EMA and prints a green reversal candle. What is the high-probability setup?",
      "options": [
        {
          "id": "A",
          "label": "Enter long for trend continuation, placing stop loss slightly below 20 EMA / VWAP",
          "isCorrect": true,
          "feedback": "Correct! 20 EMA and VWAP act as high-probability dynamic support in trending markets."
        },
        {
          "id": "B",
          "label": "Short immediately because price touched a moving line",
          "isCorrect": false,
          "feedback": "Incorrect. Moving averages support trends, they do not trigger shorts in an uptrend."
        },
        {
          "id": "C",
          "label": "Delete the moving average and close the browser",
          "isCorrect": false,
          "feedback": "Incorrect. Dynamic averages provide clear risk levels."
        },
        {
          "id": "D",
          "label": "Wait until RSI reaches exactly 100 before taking action",
          "isCorrect": false,
          "feedback": "Incorrect. RSI mathematically cannot reach 100 in liquid markets."
        }
      ]
    },
    "quickQuestion": {
      "question": "Why does RSI remaining above 70 NOT mean you should immediately short the stock?",
      "options": [
        {
          "text": "Strong institutional trends can stay 'overbought' for days or weeks as momentum expands",
          "correct": true,
          "explanation": "In strong bull markets, RSI > 70 confirms intense buying power, not an immediate crash."
        },
        {
          "text": "Because RSI only works on cryptocurrency charts",
          "correct": false,
          "explanation": "Incorrect. RSI applies to all liquid financial assets."
        },
        {
          "text": "Because shorting is prohibited whenever RSI is calculated",
          "correct": false,
          "explanation": "Incorrect. Shorting is an open execution choice."
        },
        {
          "text": "Because RSI values above 70 are mathematically impossible",
          "correct": false,
          "explanation": "Incorrect. RSI ranges from 0 to 100."
        }
      ]
    },
    "commonMistake": {
      "mistakeTitle": "The 'Oversold Trap': Buying Falling Knives on RSI < 30",
      "description": "Buying a stock plunging in a panic because 'RSI is at 18 so it must bounce'.",
      "fixAdvice": "In a panic breakdown, RSI can remain below 20 while price loses another 15%. Wait for price structure to form a higher low first."
    },
    "miniChallenge": {
      "scenario": "A stock makes a new high at \u20b9850 (previous high was \u20b9830). However, RSI (14) at \u20b9850 prints a value of 62, whereas at \u20b9830 it printed 78.",
      "question": "What is this phenomenon called and what does it suggest?",
      "choices": [
        {
          "text": "Bearish Momentum Divergence: Price reached a new high with less buying velocity, warning of potential exhaustion",
          "correct": true,
          "feedback": "Correct! Regular bearish divergence indicates that the momentum behind the rally is waning."
        },
        {
          "text": "Hyper-Bullish Acceleration: Guaranteeing the stock will double tomorrow",
          "correct": false,
          "feedback": "Incorrect. Lower RSI highs indicate weakening momentum."
        },
        {
          "text": "A charting data calculation glitch",
          "correct": false,
          "feedback": "Incorrect. Divergence is a core technical principle."
        },
        {
          "text": "Zero-sum volatility equilibrium",
          "correct": false,
          "feedback": "Incorrect. It is standard divergence."
        }
      ]
    },
    "explainItBack": {
      "prompt": "Why do institutional intraday traders monitor VWAP so closely?",
      "options": [
        {
          "text": "Because institutional execution quality is measured against VWAP: buying below VWAP means getting a discount; buying above means paying a premium.",
          "isBest": true,
          "comment": "Exact institutional benchmark definition. Performance incentives align around VWAP."
        },
        {
          "text": "Because VWAP is legally required by SEBI on every retail laptop screen.",
          "isBest": false,
          "comment": "Incorrect. VWAP is a trading tool, not a legal requirement."
        },
        {
          "text": "Because VWAP guarantees that no trade can ever lose money.",
          "isBest": false,
          "comment": "Incorrect. No indicator guarantees profits."
        }
      ]
    },
    "summaryPoints": [
      "Indicators follow price; they never lead price.",
      "VWAP is the definitive institutional benchmark for intraday value.",
      "20 EMA provides dynamic support in strong trends.",
      "RSI divergence warns of momentum exhaustion before price reverses."
    ],
    "masteryCheck": {
      "question": "What does it indicate when an intraday stock is consistently trading below Session VWAP and printing rejection wicks whenever it touches VWAP from below?",
      "options": [
        {
          "text": "Sellers are in full control; VWAP is acting as overhead dynamic resistance",
          "correct": true
        },
        {
          "text": "The market is in an ultra-bullish runaway trend",
          "correct": false
        },
        {
          "text": "Volume is completely zero across the entire stock exchange",
          "correct": false
        },
        {
          "text": "The indicator formula has expired",
          "correct": false
        }
      ],
      "practicalTask": "Add 20 EMA and VWAP to your Paper Trading chart and observe how price interacts with them during the first 60 minutes of the session."
    },
    "nextStep": {
      "title": "Level 3: Market Structure & Price Action",
      "description": "Progress to advanced price action concepts including BOS, CHoCH, Liquidity Sweeps, and Order Blocks."
    },
    "basePrice": 22500,
    "chartZoneLabel": "VWAP / 20 EMA Dynamic Zone",
    "swings": [
      {
        "candleIndex": 4,
        "type": "HL",
        "label": "20 EMA Touch (22,480)",
        "price": 22480,
        "explanation": "Price pulls back to 20 EMA and holds dynamic support.",
        "hint": "Observe the dynamic EMA bounce."
      }
    ]
  },
  "m3-1": {
    "id": "m3-1",
    "title": "Swing Highs, Swing Lows & Structural Trends",
    "subtitle": "Recognizing valid HH/HL sequences and when structure truly breaks",
    "conceptWord": "MARKET_STRUCTURE",
    "simpleMeaning": "The sequential arrangement of peaks and troughs that objectively defines market trend.",
    "coreConceptSummary": "Market structure is the roadmap of price action. An uptrend is objectively defined by a series of Higher Highs (HH) and Higher Lows (HL). A downtrend is defined by Lower Highs (LH) and Lower Lows (LL). A trend remains unbroken until the last opposing structural pivot is violated on a confirmed candlestick close.",
    "eli10Summary": "Think of climbing an ascending staircase. As long as each step you land on is higher than the previous step, you are going up. If you suddenly step below the last stair step, you are falling down.",
    "whatYouWillLearn": "Identify valid swing pivots, filter out intra-candle noise, and determine when an established trend has definitively terminated.",
    "whyItMatters": "Traders who confuse minor internal pullbacks with major structural breaks end up closing winning trades prematurely.",
    "beforeYouStart": "A valid swing pivot requires at least two lower candles on both its left and right flanks.",
    "realLifeExample": {
      "headline": "The Structural Discipline on NIFTY Daily",
      "story": "During a 2,000-point NIFTY bull run, the market suffered four separate 300-point red dips. Retail panic sold every dip, while structural traders noticed that not a single prior Daily Higher Low was broken, keeping the macro bull trend 100% intact.",
      "icon": "trending-up"
    },
    "simpleExplanation": [
      "Swing High: A peak candle flanked by lower highs on both left and right sides.",
      "Swing Low: A trough candle flanked by higher lows on both left and right sides.",
      "Structural Uptrend: Persistent sequence of Higher Highs and Higher Lows.",
      "Trend Invalidation: A trend is only invalidated when price closes beyond the last confirmed structural pivot."
    ],
    "visualExample": {
      "title": "Structural Trend Staircase",
      "description": "Low 1 -> High 1 -> Higher Low (HL) -> Higher High (HH) -> HL -> HH. Structure holds.",
      "diagramType": "TREND"
    },
    "stepByStep": [
      "Step 1: Mark the major swing highs and swing lows on your chart using horizontal lines.",
      "Step 2: Track the most recent protected Higher Low (in an uptrend) or Lower High (in a downtrend).",
      "Step 3: Ignore minor 1-candle wobbles inside the structural leg.",
      "Step 4: Only declare the trend reversed when a candle body closes beyond the protected structural pivot."
    ],
    "tryItYourself": {
      "instruction": "In an uptrend, price reaches \u20b91,200 (HH), pulls back to \u20b91,160, then drops to \u20b91,155 for 2 minutes before closing at \u20b91,170. The prior confirmed HL was at \u20b91,140. Is the uptrend broken?",
      "options": [
        {
          "id": "A",
          "label": "No: The pullback remained well above the structural Higher Low of \u20b91,140; uptrend remains intact",
          "isCorrect": true,
          "feedback": "Correct! As long as price respects the prior swing low at \u20b91,140, the structural uptrend is healthy."
        },
        {
          "id": "B",
          "label": "Yes: Any red candle immediately terminates an uptrend",
          "isCorrect": false,
          "feedback": "Incorrect. Pullbacks are essential healthy components of an uptrend."
        },
        {
          "id": "C",
          "label": "The market has ceased to exist",
          "isCorrect": false,
          "feedback": "Incorrect. Normal structural pullback."
        },
        {
          "id": "D",
          "label": "Uptrends require price to never make a lower high on any lower timeframe",
          "isCorrect": false,
          "feedback": "Incorrect. Higher timeframes filter lower timeframe fluctuations."
        }
      ]
    },
    "quickQuestion": {
      "question": "What separates a genuine structural swing pivot from random market noise?",
      "options": [
        {
          "text": "A genuine pivot has at least two lower candles on both the left and right flanks (3-to-5 candle fractal formation)",
          "correct": true,
          "explanation": "A pivot must represent a local extreme flanked by lower/higher price discovery."
        },
        {
          "text": "A pivot is any candle colored bright green",
          "correct": false,
          "explanation": "Incorrect. Color alone does not establish a pivot."
        },
        {
          "text": "A pivot only occurs during the first 10 seconds of market open",
          "correct": false,
          "explanation": "Incorrect. Pivots develop continuously across all sessions."
        },
        {
          "text": "Pivots are drawn by proprietary trading desks using secret software",
          "correct": false,
          "explanation": "Incorrect. Pivots are objective mathematical local extremes."
        }
      ]
    },
    "commonMistake": {
      "mistakeTitle": "Confusing Internal Sub-Structure with External Swing Structure",
      "description": "Mistaking a minor 2-candle dip on a 5m chart for a complete trend reversal on the 1-hour chart.",
      "fixAdvice": "Always mark your structural highs and lows on the HTF before dropping to LTF for entry execution."
    },
    "miniChallenge": {
      "scenario": "You are long an asset that has formed HL at \u20b9500, HH at \u20b9550, HL at \u20b9530, and HH at \u20b9580. Price now drops to \u20b9525 and prints a full candle close below \u20b9530.",
      "question": "What has structurally occurred?",
      "choices": [
        {
          "text": "Structural breakdown: Price has printed a Lower Low below the key protected Higher Low (\u20b9530), ending the immediate uptrend",
          "correct": true,
          "feedback": "Correct! Closing below \u20b9530 breaks the uptrend structure and signals potential distribution or deeper correction."
        },
        {
          "text": "The uptrend is 10 times stronger now",
          "correct": false,
          "feedback": "Incorrect. Breaking a higher low is a sign of structural failure."
        },
        {
          "text": "The market is frozen in place",
          "correct": false,
          "feedback": "Incorrect. It is an active structural break."
        },
        {
          "text": "Nothing, because swing points only matter on weekly charts",
          "correct": false,
          "feedback": "Incorrect. Market structure is fractal and applies across all timeframes."
        }
      ]
    },
    "explainItBack": {
      "prompt": "Explain why a trend requires pullbacks to remain healthy.",
      "options": [
        {
          "text": "Pullbacks allow early buyers to take profits and provide new buyers with favorable risk-reward entries, creating sustainable layered support.",
          "isBest": true,
          "comment": "Outstanding understanding of structural auction dynamics."
        },
        {
          "text": "Pullbacks are created by computer viruses in the exchange matching system.",
          "isBest": false,
          "comment": "Incorrect. Pullbacks are natural profit-taking cycles."
        },
        {
          "text": "Pullbacks only happen when no one wants to trade.",
          "isBest": false,
          "comment": "Incorrect. Pullbacks are high-volume two-way auctions."
        }
      ]
    },
    "summaryPoints": [
      "Uptrends require Higher Highs and Higher Lows.",
      "Downtrends require Lower Highs and Lower Lows.",
      "A trend is only broken when the last confirmed structural pivot is violated by a candle close.",
      "Market structure is fractal: always align lower timeframe entries with higher timeframe structure."
    ],
    "masteryCheck": {
      "question": "In a structural downtrend, what must price do to continue the trend?",
      "options": [
        {
          "text": "Print a new Lower Low below the previous swing low",
          "correct": true
        },
        {
          "text": "Immediately rally 50% above the 200 EMA",
          "correct": false
        },
        {
          "text": "Stay between the exact same two pennies for three weeks",
          "correct": false
        },
        {
          "text": "Break above the highest peak on the chart",
          "correct": false
        }
      ],
      "practicalTask": "Mark the last three confirmed Higher Lows on the NIFTY 15-minute chart and identify your structural invalidation level."
    },
    "nextStep": {
      "title": "Module 3-2: BOS vs CHoCH",
      "description": "Discover how Break of Structure (BOS) confirms trend continuation while Change of Character (CHoCH) alerts you to early reversals."
    },
    "basePrice": 22400,
    "chartZoneLabel": "Structural Trend Hierarchy",
    "swings": [
      {
        "candleIndex": 3,
        "type": "HH",
        "label": "Swing High 1 (22,420)",
        "price": 22420,
        "explanation": "First benchmark high.",
        "hint": "Benchmark high pivot."
      },
      {
        "candleIndex": 6,
        "type": "HL",
        "label": "Higher Low 1 (22,380)",
        "price": 22380,
        "explanation": "Pullback defended above start.",
        "hint": "Structural support."
      },
      {
        "candleIndex": 10,
        "type": "HH",
        "label": "Higher High 2 (22,480)",
        "price": 22480,
        "explanation": "Breakout confirms uptrend structure.",
        "hint": "Higher High confirmed."
      }
    ]
  },
  "m3-2": {
    "id": "m3-2",
    "title": "Break of Structure (BOS) vs Change of Character (CHoCH)",
    "subtitle": "Distinguishing between healthy trend continuations and structural trend shifts",
    "conceptWord": "BOS_CHOCH",
    "simpleMeaning": "BOS confirms continuation of the prevailing trend; CHoCH signals the first shift in market character.",
    "coreConceptSummary": "In Smart Money Concepts (SMC) and modern price action, a Break of Structure (BOS) occurs when price breaks beyond a prior swing high (in an uptrend) or swing low (in a downtrend) in the direction of the dominant trend, confirming continuation. A Change of Character (CHoCH) is the first counter-trend break of a protected swing low (in an uptrend) or swing high (in a downtrend), signaling an early shift from bullish to bearish or vice versa.",
    "eli10Summary": "BOS is hitting the accelerator to keep moving forward. CHoCH is stepping on the brakes and shifting the car into reverse gear.",
    "whatYouWillLearn": "Spot the exact moment when an uptrend transitions to distribution, differentiate minor retracements from true CHoCH, and trade high-probability reversal confirmations.",
    "whyItMatters": "Entering reversals before a confirmed CHoCH is pure gambling; waiting for CHoCH provides objective structural confirmation.",
    "beforeYouStart": "A valid BOS or CHoCH requires a decisive candle BODY close beyond the structural pivot level, not just a wick sweep.",
    "realLifeExample": {
      "headline": "Catching the Top on Bank Nifty with CHoCH",
      "story": "Bank Nifty had climbed 3,000 points without breaking a single 1H swing low. At 48,500, price made an aggressive wick high, then crashed 400 points, closing firmly below the last protected 1H higher low. That confirmed a bearish CHoCH, presaging a 1,500-point macro downward correction.",
      "icon": "trending-up"
    },
    "simpleExplanation": [
      "Break of Structure (BOS): Trend continuation signal; price closes beyond previous swing extreme with momentum.",
      "Change of Character (CHoCH): Early trend reversal warning; price breaks the last opposing structural swing point.",
      "Body Close Rule: Wicks piercing a level indicate liquidity sweeping; body closes indicate structural acceptance.",
      "Confirmation Flow: CHoCH (Alert) -> Pullback to Order Block / Retest -> BOS in new direction (Confirmation)."
    ],
    "visualExample": {
      "title": "BOS vs CHoCH Diagram",
      "description": "Uptrend (HH -> HL -> BOS -> HH) -> Sudden Break of Protected HL = CHoCH -> Lower High -> Lower Low (BOS Downtrend)",
      "diagramType": "TREND"
    },
    "stepByStep": [
      "Step 1: In an active trend, identify the most recent confirmed swing pivot responsible for the latest extreme.",
      "Step 2: If price breaks through the swing extreme in the trend direction, mark it as BOS (Continuation).",
      "Step 3: If price reverses and closes below the protected swing low, mark it as CHoCH (Reversal Alert).",
      "Step 4: Do not chase the CHoCH break; wait for a retest of the broken level or supply zone to execute."
    ],
    "tryItYourself": {
      "instruction": "NIFTY is in an uptrend. Price pushes from 22,300 to a new high at 22,450, then drops and closes a 15-minute candle at 22,280 (below the previous swing low of 22,300). How should this be classified?",
      "options": [
        {
          "id": "A",
          "label": "Bearish Change of Character (CHoCH): Warns of potential trend reversal to the downside",
          "isCorrect": true,
          "feedback": "Correct! Closing below the last protected higher low (22,300) constitutes a valid bearish CHoCH."
        },
        {
          "id": "B",
          "label": "Bullish Break of Structure (BOS): Buy more immediately",
          "isCorrect": false,
          "feedback": "Incorrect. A break below a higher low is counter-trend, not bullish continuation."
        },
        {
          "id": "C",
          "label": "Standard continuation doji",
          "isCorrect": false,
          "feedback": "Incorrect. Closing below support is a structural event."
        },
        {
          "id": "D",
          "label": "The exchange order book has closed for the week",
          "isCorrect": false,
          "feedback": "Incorrect. This is active price discovery."
        }
      ]
    },
    "quickQuestion": {
      "question": "Why is a candle body close required to validate a true Break of Structure?",
      "options": [
        {
          "text": "Wicks frequently represent temporary liquidity sweeps / stop hunts; only a body close demonstrates institutional commitment to trade at new prices",
          "correct": true,
          "explanation": "A wick poking above resistance and closing back below is a fakeout/sweep, not a real structural break."
        },
        {
          "text": "Because candle bodies are colored and wicks are black",
          "correct": false,
          "explanation": "Incorrect. It is about where the closing auction settled."
        },
        {
          "text": "Because brokers delete wicks from customer databases",
          "correct": false,
          "explanation": "Incorrect. Wicks are permanent trade history."
        },
        {
          "text": "Because body closes occur only once every month",
          "correct": false,
          "explanation": "Incorrect. Every candle has a body close."
        }
      ]
    },
    "commonMistake": {
      "mistakeTitle": "Trading the Immediate CHoCH Impulse Without Waiting for Retest",
      "description": "Shorted the exact bottom of the red candle that caused the CHoCH, getting trapped when price naturally retraces.",
      "fixAdvice": "Always wait for the subsequent pullback to an premium supply zone or broken structure before entering the reversal."
    },
    "miniChallenge": {
      "scenario": "Price in a downtrend makes Lower Low at \u20b9800 and Lower High at \u20b9840. Price now rallies with explosive volume and closes at \u20b9852.",
      "question": "What structural event has just occurred?",
      "choices": [
        {
          "text": "Bullish CHoCH: Price has broken above the last Lower High (\u20b9840), invalidating the downtrend and signaling bullish transition",
          "correct": true,
          "feedback": "Correct! Breaking above the protected lower high in a downtrend is a textbook bullish Change of Character."
        },
        {
          "text": "Bearish continuation BOS",
          "correct": false,
          "feedback": "Incorrect. Breaking a lower high invalidates the downtrend."
        },
        {
          "text": "Market freeze",
          "correct": false,
          "feedback": "Incorrect. Active bullish momentum."
        },
        {
          "text": "Guaranteed drop to \u20b9400",
          "correct": false,
          "feedback": "Incorrect. Price has just demonstrated aggressive buying."
        }
      ]
    },
    "explainItBack": {
      "prompt": "How does CHoCH differ from BOS in everyday trading decision-making?",
      "options": [
        {
          "text": "BOS tells you to look for trend continuation pullbacks; CHoCH tells you to stop looking for trend continuation and prepare for a reversal or consolidation.",
          "isBest": true,
          "comment": "Crystal-clear distinction that prevents trading on the wrong side of the market."
        },
        {
          "text": "BOS is for stocks, while CHoCH is only for agricultural commodities.",
          "isBest": false,
          "comment": "Incorrect. Both apply universally to all liquid charts."
        },
        {
          "text": "There is zero difference; they are identical words created by marketing gurus.",
          "isBest": false,
          "comment": "Incorrect. They define structurally opposite market events."
        }
      ]
    },
    "summaryPoints": [
      "BOS confirms continuation in the direction of the dominant trend.",
      "CHoCH is the first structural violation of a protected pivot, signaling potential reversal.",
      "Always demand a decisive candle body close to confirm structural breaks.",
      "Never chase the initial CHoCH impulse; enter on the subsequent high-probability retest."
    ],
    "masteryCheck": {
      "question": "What happens when price breaks above a swing high with a wick, but the candle body closes back below the high?",
      "options": [
        {
          "text": "Liquidity Sweep (Bull Trap), NOT a valid Break of Structure",
          "correct": true
        },
        {
          "text": "Guaranteed 100% trend continuation to all-time highs",
          "correct": false
        },
        {
          "text": "Immediate cancellation of all open orders by the exchange",
          "correct": false
        },
        {
          "text": "A valid bullish BOS confirmed by SEBI",
          "correct": false
        }
      ],
      "practicalTask": "Identify one BOS and one CHoCH on the 15-minute chart of your favorite stock over the past 5 trading sessions."
    },
    "nextStep": {
      "title": "Module 3-3: Liquidity Pools & Stop Hunts",
      "description": "Learn where retail stop-losses accumulate and how institutional algorithms engineer liquidity sweeps."
    },
    "basePrice": 22450,
    "chartZoneLabel": "BOS / CHoCH Transition Zone",
    "swings": [
      {
        "candleIndex": 4,
        "type": "HH",
        "label": "BOS Continuation (22,480)",
        "price": 22480,
        "explanation": "Body closes above prior high, confirming bullish BOS.",
        "hint": "Bullish BOS confirmed."
      },
      {
        "candleIndex": 8,
        "type": "LL",
        "label": "Bearish CHoCH Break (22,390)",
        "price": 22390,
        "explanation": "Price closes below protected HL, printing a bearish CHoCH.",
        "hint": "Bearish CHoCH alert."
      }
    ]
  },
  "m3-3": {
    "id": "m3-3",
    "title": "Liquidity Pools, Traps, & Stop Hunts",
    "subtitle": "Where retail stops sit and how institutional participants accumulate orders",
    "conceptWord": "LIQUIDITY_POOLS",
    "simpleMeaning": "Concentrations of resting stop-loss and breakout orders that large institutions target to fill massive positions.",
    "coreConceptSummary": "Large institutional players cannot simply buy 5,00,000 shares at market without moving the price against themselves. They require counterparty liquidity. Where is that liquidity? It sits in obvious places: above double tops (Buy Stop liquidity) and below double bottoms (Sell Stop liquidity). An engineered push beyond these levels triggers retail stop-losses, providing institutions the exact volume they need to fill their positions.",
    "eli10Summary": "Imagine needing to buy 10,000 concert tickets. You can't buy them one by one. You wait until a big ticket counter opens where thousands of people are forced to sell, then you buy all their tickets in one second.",
    "whatYouWillLearn": "Identify buy-side and sell-side liquidity pools, avoid getting trapped in false breakouts, and learn how to trade the institutional sweep-and-reversal pattern.",
    "whyItMatters": "Trading retail chart patterns (like textbook double tops) without understanding liquidity guarantees that your stop loss becomes institutional fuel.",
    "beforeYouStart": "A stop loss for a long trade is a market sell order; triggering it floods the market with cheap supply for institutions to buy.",
    "realLifeExample": {
      "headline": "The Double Bottom Liquidity Sweep on Reliance",
      "story": "Reliance tested \u20b92,900 twice, creating an obvious textbook 'Double Bottom'. Thousands of retail traders placed buy orders with stops at \u20b92,895. The next morning, price opened with a quick wick down to \u20b92,888, triggering all retail stops, then aggressively rallied \u20b970 in two hours. That was an institutional liquidity sweep.",
      "icon": "crosshair"
    },
    "simpleExplanation": [
      "Buy-Side Liquidity (BSL): Resting buy stops located above swing highs and equal highs.",
      "Sell-Side Liquidity (SSL): Resting sell stops located below swing lows and equal bottoms.",
      "Liquidity Sweep: Price briefly pierces an obvious level to trigger stops, then immediately reverses.",
      "Judas Swing / Fakeout: An early-session false move designed to trap breakout traders before the real trend begins."
    ],
    "visualExample": {
      "title": "Liquidity Sweep and Reversal Pattern",
      "description": "Equal Lows (Retail Stops) -> Swift Wick Sweep Down (Stops Triggered) -> Immediate Institutional V-Reversal Back Inside Range",
      "diagramType": "FLOOR_CEILING"
    },
    "stepByStep": [
      "Step 1: Identify obvious chart features: clean equal highs (Double Top) or equal lows (Double Bottom).",
      "Step 2: Mark the zone just beyond the wicks as the Liquidity Pool.",
      "Step 3: Anticipate a liquidity sweep: Do NOT buy immediately at the double bottom.",
      "Step 4: Wait for price to sweep the liquidity, fail to hold outside, and reclaim the level with a strong rejection candle."
    ],
    "tryItYourself": {
      "instruction": "A stock has printed two identical peaks at \u20b9650 ('Double Top'). Most retail traders are short with stops at \u20b9653. What is likely to happen before any sustained downward move?",
      "options": [
        {
          "id": "A",
          "label": "Price will wick up to \u20b9654-\u20b9656 to sweep the resting Buy Stops before reversing downward",
          "isCorrect": true,
          "feedback": "Correct! Institutions need the buy liquidity triggered by those stops to fill large short positions."
        },
        {
          "id": "B",
          "label": "Price will respect \u20b9650 to the exact penny and never touch \u20b9651",
          "isCorrect": false,
          "feedback": "Incorrect. Textbook double tops are prime targets for liquidity sweeps."
        },
        {
          "id": "C",
          "label": "The stock exchange will cancel all sell orders",
          "isCorrect": false,
          "feedback": "Incorrect. Liquidity sweeps are normal execution mechanics."
        },
        {
          "id": "D",
          "label": "All trading in the stock will be transferred to foreign markets",
          "isCorrect": false,
          "feedback": "Incorrect. Sweeps occur on domestic order books."
        }
      ]
    },
    "quickQuestion": {
      "question": "When a long trader's stop loss is triggered, what order is sent to the market matching engine?",
      "options": [
        {
          "text": "A Sell order at market, creating instant supply that institutional buyers can absorb at a discount",
          "correct": true,
          "explanation": "To exit a long position, you must sell. Triggered stops create a concentrated flood of market sell orders."
        },
        {
          "text": "A Buy order at the highest possible price",
          "correct": false,
          "explanation": "Incorrect. Exiting a long requires selling."
        },
        {
          "text": "A cancellation of all previous taxes",
          "correct": false,
          "explanation": "Incorrect. Order matching has nothing to do with tax rules."
        },
        {
          "text": "An email to the exchange board of directors",
          "correct": false,
          "explanation": "Incorrect. Orders execute digitally in microseconds."
        }
      ]
    },
    "commonMistake": {
      "mistakeTitle": "Entering Breakout Trades on the Initial Impulse Above Equal Highs",
      "description": "Buying as soon as price pokes 1 point above a resistance level, right before the wick snaps back inside.",
      "fixAdvice": "Never buy the breakout tick. Wait for a candle close above the level, or wait for the sweep and fade the trap."
    },
    "miniChallenge": {
      "scenario": "NIFTY drops below yesterday's low by 15 points. Within 3 minutes, a massive green candle appears that closes 40 points back above yesterday's low on huge volume.",
      "question": "What has taken place?",
      "choices": [
        {
          "text": "Sell-Side Liquidity Sweep (Spring / Turtle Soup setup): Trapped breakout sellers are now fuel for an upward rally",
          "correct": true,
          "feedback": "Correct! Reclaiming the swept low with heavy volume proves that the breakdown was an institutional stop run."
        },
        {
          "text": "A technical bug in the candlestick chart",
          "correct": false,
          "feedback": "Incorrect. Reclaimed sweeps are premier high-probability setups."
        },
        {
          "text": "Guaranteed collapse to zero",
          "correct": false,
          "feedback": "Incorrect. The rapid reclaim signals aggressive buyer absorption."
        },
        {
          "text": "SEBI intervention",
          "correct": false,
          "feedback": "Incorrect. This is organic institutional price action."
        }
      ]
    },
    "explainItBack": {
      "prompt": "Why do institutions target retail stop-loss clusters?",
      "options": [
        {
          "text": "Because stop-loss orders provide the concentrated volume required to execute large institutional positions without moving the market against themselves.",
          "isBest": true,
          "comment": "Exact institutional order execution reality. Without counterparties, size cannot fill."
        },
        {
          "text": "Because institutions hold personal grudges against retail investors.",
          "isBest": false,
          "comment": "Incorrect. Markets are unemotional mathematical auctions."
        },
        {
          "text": "Because retail stops pay double commission to fund managers.",
          "isBest": false,
          "comment": "Incorrect. Commission goes to brokers, not fund managers."
        }
      ]
    },
    "summaryPoints": [
      "Resting stops cluster at obvious highs, lows, and support/resistance boundaries.",
      "Liquidity sweeps trigger stops to provide institutions with counterparties for massive fills.",
      "A sweep followed by a fast reclaim is a high-probability reversal signal.",
      "Stop trading textbook chart patterns blindly; trade where participants are trapped."
    ],
    "masteryCheck": {
      "question": "Where is Buy-Side Liquidity (BSL) primarily concentrated?",
      "options": [
        {
          "text": "Directly above major swing highs, equal highs, and multi-week resistance levels",
          "correct": true
        },
        {
          "text": "Directly below 52-week low support levels",
          "correct": false
        },
        {
          "text": "Inside the broker's margin calculation spreadsheet",
          "correct": false
        },
        {
          "text": "Only on Saturdays when the market is closed",
          "correct": false
        }
      ],
      "practicalTask": "Find a chart example where price briefly pierced equal highs or equal lows, printed a rejection wick, and reversed."
    },
    "nextStep": {
      "title": "Module 3-4: Fair Value Gaps & Order Blocks",
      "description": "Master institutional imbalance zones and how to trade high-probability retest areas."
    },
    "basePrice": 22400,
    "chartZoneLabel": "Liquidity Sweep Pivot Floor",
    "swings": [
      {
        "candleIndex": 4,
        "type": "LL",
        "label": "Equal Lows Formed (22,350)",
        "price": 22350,
        "explanation": "Obvious support attracts retail resting stop orders.",
        "hint": "Equal lows establish liquidity target."
      },
      {
        "candleIndex": 7,
        "type": "SUPPORT",
        "label": "Liquidity Sweep Wick (22,335)",
        "price": 22335,
        "explanation": "Quick pierce triggers retail stops before rapid recovery.",
        "hint": "Observe the sweep and instant bounce."
      }
    ]
  },
  "m3-4": {
    "id": "m3-4",
    "title": "Fair Value Gaps (FVG) & Order Blocks",
    "subtitle": "Imbalance detection and high-probability institutional retest areas",
    "conceptWord": "FVG_ORDER_BLOCKS",
    "simpleMeaning": "Zones of algorithmic price imbalance and institutional footprint that price magnetizes toward on pullbacks.",
    "coreConceptSummary": "When aggressive institutional capital enters the market, it creates explosive multi-candle displacements. A Fair Value Gap (FVG) is a 3-candle imbalance where the wick of Candle 1 does not overlap the wick of Candle 3, leaving an unfilled price void in Candle 2. An Order Block (OB) is the last opposing candle before an explosive displacement that broke market structure. These areas represent unmitigated institutional resting orders.",
    "eli10Summary": "If you sprint past a room without looking inside, you left unfinished business. An FVG is an open door that the market almost always returns to visit before continuing its journey.",
    "whatYouWillLearn": "Identify valid 3-candle Fair Value Gaps, mark institutional Order Blocks, and execute precise entries with minimal drawdown.",
    "whyItMatters": "Trading random pullbacks leaves you vulnerable; waiting for price to tap an FVG or Order Block provides precise entry invalidation.",
    "beforeYouStart": "Not all gaps are FVGs; a valid FVG requires a clear 3-candle sequence with non-overlapping wicks following a structural break.",
    "realLifeExample": {
      "headline": "The 15-Minute FVG Fill on NIFTY Opening Drive",
      "story": "At 09:30 AM, NIFTY exploded 120 points in a single 5m candle, creating a 40-point FVG between 22,410 and 22,450. At 11:00 AM, price drifted slowly back down, tapped 22,420 inside the FVG, and rocketed to new day highs, providing a textbook 1:4 risk-reward entry.",
      "icon": "layers"
    },
    "simpleExplanation": [
      "Fair Value Gap (FVG): A 3-candle pattern where Candle 1's high and Candle 3's low do not touch.",
      "Bullish Order Block: The last red down-candle before a powerful upward rally that broke market structure.",
      "Bearish Order Block: The last green up-candle before an aggressive downward selloff that broke structure.",
      "Mitigation: When price returns to an FVG or Order Block, fills resting limit orders, and resumes the primary trend."
    ],
    "visualExample": {
      "title": "3-Candle Fair Value Gap Anatomy",
      "description": "Candle 1 (High at \u20b9100) -> Candle 2 (Giant Green Expansion to \u20b9120) -> Candle 3 (Low at \u20b9108). Void between \u20b9100 and \u20b9108 = FVG.",
      "diagramType": "FLOOR_CEILING"
    },
    "stepByStep": [
      "Step 1: Look for an explosive displacement candle that decisively breaks market structure (BOS).",
      "Step 2: Check the preceding candle (Candle 1) and succeeding candle (Candle 3).",
      "Step 3: If there is empty space between Candle 1 wick and Candle 3 wick, highlight the zone as an FVG.",
      "Step 4: Place a limit order inside the FVG with stop loss just beyond the Order Block origin candle."
    ],
    "tryItYourself": {
      "instruction": "In a 3-candle sequence, Candle 1 has a high of \u20b9500. Candle 2 is a massive green marubozu from \u20b9501 to \u20b9530. Candle 3 has a low of \u20b9512 and closes at \u20b9528. Is there an FVG, and where?",
      "options": [
        {
          "id": "A",
          "label": "Yes: Fair Value Gap exists between \u20b9500 (Candle 1 High) and \u20b9512 (Candle 3 Low)",
          "isCorrect": true,
          "feedback": "Correct! The price space between \u20b9500 and \u20b9512 was not traded by Candle 1 or Candle 3, forming a clean FVG."
        },
        {
          "id": "B",
          "label": "No: All candles must be red to form an FVG",
          "isCorrect": false,
          "feedback": "Incorrect. Bullish FVGs are created by explosive green candles."
        },
        {
          "id": "C",
          "label": "There is no gap because price reached \u20b9530",
          "isCorrect": false,
          "feedback": "Incorrect. The void is between Candle 1 high and Candle 3 low."
        },
        {
          "id": "D",
          "label": "FVGs only exist on monthly charts",
          "isCorrect": false,
          "feedback": "Incorrect. FVGs are fractal across 1m, 5m, 15m, and 1D."
        }
      ]
    },
    "quickQuestion": {
      "question": "What is an institutional 'Order Block' in price action analysis?",
      "options": [
        {
          "text": "The last opposing candle prior to an aggressive displacement that caused a Break of Structure",
          "correct": true,
          "explanation": "Institutions built their position in that last opposing candle before launching the momentum impulse."
        },
        {
          "text": "A technical error where orders get blocked by the exchange firewall",
          "correct": false,
          "explanation": "Incorrect. It is a price action concept, not a technical error."
        },
        {
          "text": "A type of crypto blockchain hardware wallet",
          "correct": false,
          "explanation": "Incorrect. It relates to candlestick footprints."
        },
        {
          "text": "An order that can only be placed by mutual funds with over \u20b910,000 crores",
          "correct": false,
          "explanation": "Incorrect. Order blocks are observable on public charts."
        }
      ]
    },
    "commonMistake": {
      "mistakeTitle": "Marking Every Minor Pause as an Order Block",
      "description": "Highlighting 20 different candles on a chart as 'Order Blocks', resulting in endless conflicting zones.",
      "fixAdvice": "Only mark Order Blocks that resulted in a decisive Break of Structure (BOS) and created an accompanying FVG."
    },
    "miniChallenge": {
      "scenario": "Price created a bullish FVG at \u20b92,100-\u20b92,120. Price drifts down into the FVG, touches \u20b92,110, prints a 5m bullish pinbar, and starts expanding upward.",
      "question": "What has occurred?",
      "choices": [
        {
          "text": "Imbalance Mitigation: The FVG has been filled and resting institutional demand has re-entered the market",
          "correct": true,
          "feedback": "Correct! The market balanced the price inefficiency and buyers resumed the upward markup."
        },
        {
          "text": "The market has crashed permanently",
          "correct": false,
          "feedback": "Incorrect. Filling an FVG is healthy market balancing."
        },
        {
          "text": "The chart data is corrupted",
          "correct": false,
          "feedback": "Incorrect. Standard auction behavior."
        },
        {
          "text": "All open limit orders have been cancelled by SEBI",
          "correct": false,
          "feedback": "Incorrect. Mitigation is standard algorithmic rebalancing."
        }
      ]
    },
    "explainItBack": {
      "prompt": "Why does the market frequently return to fill Fair Value Gaps?",
      "options": [
        {
          "text": "Because explosive displacement leaves unfilled orders and imbalance on the electronic order book; algorithms return to rebalance fair value and fill resting liquidity.",
          "isBest": true,
          "comment": "Authoritative explanation grounded in modern market microstructure."
        },
        {
          "text": "Because the exchange charges penalties if gaps remain open for more than 48 hours.",
          "isBest": false,
          "comment": "Incorrect. Exchanges do not mandate price paths."
        },
        {
          "text": "Because traders feel nostalgic about old price levels.",
          "isBest": false,
          "comment": "Incorrect. Algorithms do not have nostalgia; they rebalance liquidity."
        }
      ]
    },
    "summaryPoints": [
      "FVGs are 3-candle imbalances representing one-sided institutional buying or selling.",
      "Order Blocks mark the origin of structural breaks where institutions placed large orders.",
      "Price acts like a magnet toward unfilled FVGs before continuing the prevailing trend.",
      "High-probability entries occur when an FVG overlaps with an Order Block and key structural support."
    ],
    "masteryCheck": {
      "question": "What validates that an Order Block is genuine and high-probability?",
      "options": [
        {
          "text": "It was followed by an aggressive displacement candle that broke market structure (BOS) and left an FVG",
          "correct": true
        },
        {
          "text": "It has never been seen on any other chart in the world",
          "correct": false
        },
        {
          "text": "It was drawn with a purple highlighter pen",
          "correct": false
        },
        {
          "text": "It took place exactly at 12:00 AM midnight",
          "correct": false
        }
      ],
      "practicalTask": "Find one 3-candle Fair Value Gap on the 15-minute chart of NIFTY and observe how price responded upon returning to it."
    },
    "nextStep": {
      "title": "Level 4: Risk Management & Position Sizing",
      "description": "Transition to the mathematics of trading survival: 1% risk rule, asymmetric R:R, and drawdown protocols."
    },
    "basePrice": 22400,
    "chartZoneLabel": "FVG Imbalance Retest Zone",
    "swings": [
      {
        "candleIndex": 3,
        "type": "BREAKOUT",
        "label": "Displacement Impulse (22,460)",
        "price": 22460,
        "explanation": "Huge green candle leaves imbalance void.",
        "hint": "Explosive displacement candle."
      },
      {
        "candleIndex": 7,
        "type": "HL",
        "label": "FVG Mitigation Tap (22,410)",
        "price": 22410,
        "explanation": "Pullback fills FVG void cleanly and bounces.",
        "hint": "Watch price tap the FVG and hold."
      }
    ]
  },
  "m4-1": {
    "id": "m4-1",
    "title": "The 1% Risk Rule & Risk-of-Ruin Math",
    "subtitle": "Calculate position sizing from stop-loss distance, never by account balance",
    "conceptWord": "RISK_OF_RUIN",
    "simpleMeaning": "Never risking more than 1% of total trading capital on any single trading idea.",
    "coreConceptSummary": "The 1% Rule is the mathematical cornerstone of professional trading survival. It dictates that if your trade hits its stop loss, the total monetary loss must not exceed 1% of your account equity. Position size is calculated dynamically: Position Size = (Account Capital \u00d7 1%) \u00f7 (Entry Price \u2212 Stop Loss Price). This mathematical formula makes bankruptcy statistically impossible even during 10-trade losing streaks.",
    "eli10Summary": "If you go to battle with 100 soldiers, you don't send all 100 on a dangerous scout mission. You send 1 soldier. If they get captured, you still have 99 soldiers ready to fight.",
    "whatYouWillLearn": "Calculate exact share quantity based on stop distance, understand the asymmetric difficulty of recovering from drawdowns, and eliminate the risk of ruin.",
    "whyItMatters": "A 50% account loss requires a 100% gain just to break even. Risking 5% or 10% per trade guarantees account wipeout over time.",
    "beforeYouStart": "Risk per share is determined by the chart structure; total risk in Rupees is determined by your account size.",
    "realLifeExample": {
      "headline": "The Mathematical Impossibility of Ruin at 1% Risk",
      "story": "A quantitative test ran 1,000 simulations of a trader with a 40% win rate. When risking 10% per trade, 98% of simulated accounts went completely bankrupt. When risking 1% per trade with 1:2 R:R, 0% of accounts went bust and 94% finished in solid profit.",
      "icon": "shield-check"
    },
    "simpleExplanation": [
      "Capital Preservation First: Profits are a byproduct of rigorous risk containment.",
      "Position Sizing Formula: Shares = (Capital \u00d7 Risk %) \u00f7 (Entry Price \u2212 Stop Price).",
      "The Drawdown Asymmetry: A 20% loss needs +25% to recover; a 50% loss needs +100%; a 90% loss needs +900%.",
      "Streak Endurance: A 1% risk trader can absorb 15 consecutive losses and retain over 86% of their capital."
    ],
    "visualExample": {
      "title": "Drawdown Recovery Escalation Curve",
      "description": "10% Loss -> Requires +11% | 30% Loss -> Requires +43% | 50% Loss -> Requires +100% | 80% Loss -> Requires +400%",
      "diagramType": "RUNNER_TAPE"
    },
    "stepByStep": [
      "Step 1: Determine total account trading capital (e.g. \u20b91,00,000).",
      "Step 2: Calculate maximum allowable Rupee risk at 1%: \u20b91,00,000 \u00d7 0.01 = \u20b91,000.",
      "Step 3: Identify structural Entry Price (\u20b9500) and Stop-Loss Price (\u20b9480). Risk per share = \u20b920.",
      "Step 4: Calculate exact quantity: \u20b91,000 \u00f7 \u20b920 = 50 shares. Never buy 51 shares."
    ],
    "tryItYourself": {
      "instruction": "You have a \u20b92,00,000 account. You plan to buy a stock at \u20b9400 with a stop loss at \u20b9390. Applying the 1% risk rule, how many shares should you buy?",
      "options": [
        {
          "id": "A",
          "label": "200 shares (Maximum risk \u20b92,000 \u00f7 \u20b910 risk per share = 200 shares)",
          "isCorrect": true,
          "feedback": "Correct! 200 shares \u00d7 \u20b910 stop distance = exactly \u20b92,000 loss (1% of account) if stopped out."
        },
        {
          "id": "B",
          "label": "500 shares (spending your entire account)",
          "isCorrect": false,
          "feedback": "Incorrect. Buying 500 shares risks \u20b95,000 (2.5% of account)."
        },
        {
          "id": "C",
          "label": "10 shares randomly",
          "isCorrect": false,
          "feedback": "Incorrect. Sizing must be mathematically derived from the formula."
        },
        {
          "id": "D",
          "label": "1,000 shares with maximum broker leverage",
          "isCorrect": false,
          "feedback": "Incorrect. Overleveraging guarantees catastrophic blowup."
        }
      ]
    },
    "quickQuestion": {
      "question": "If a trader loses 50% of their trading account, what percentage gain must they achieve on remaining capital just to get back to even?",
      "options": [
        {
          "text": "+100% gain on remaining capital",
          "correct": true,
          "explanation": "If \u20b91,00,000 drops to \u20b950,000, you need a \u20b950,000 profit on \u20b950,000, which is a 100% return."
        },
        {
          "text": "+50% gain",
          "correct": false,
          "explanation": "Incorrect! +50% on \u20b950,000 only gets you to \u20b975,000, leaving you with a \u20b925,000 deficit."
        },
        {
          "text": "+10% gain",
          "correct": false,
          "explanation": "Incorrect. Mathematical asymmetry requires a much larger recovery gain."
        },
        {
          "text": "+0% gain (breakeven is automatic)",
          "correct": false,
          "explanation": "Incorrect. Losses reduce the base capital."
        }
      ]
    },
    "commonMistake": {
      "mistakeTitle": "Sizing by Cash Amount Rather than Stop-Loss Distance",
      "description": "Buying '\u20b950,000 worth of stock' on every trade regardless of whether the stop loss is 1% or 10% away.",
      "fixAdvice": "Always let the stop loss distance dictate the number of shares. Wide stop = fewer shares; tight stop = more shares."
    },
    "miniChallenge": {
      "scenario": "A trader takes 6 consecutive losses in a row. They risked 1% on each trade.",
      "question": "What is their approximate account status?",
      "choices": [
        {
          "text": "Account is down approximately 5.8%; over 94% of capital remains intact to capture the next winning streak",
          "correct": true,
          "feedback": "Correct! Compounded 1% losses preserve over 94% of capital, leaving emotional and financial state intact."
        },
        {
          "text": "Account is completely wiped out to zero",
          "correct": false,
          "feedback": "Incorrect. At 1% risk, 6 losses is a minor normal drawdown."
        },
        {
          "text": "Account is up 20%",
          "correct": false,
          "feedback": "Incorrect. Losses reduce capital."
        },
        {
          "text": "Broker will freeze the account for insolvency",
          "correct": false,
          "feedback": "Incorrect. 5.8% drawdown is well within institutional tolerance."
        }
      ]
    },
    "explainItBack": {
      "prompt": "Why does the 1% risk rule give traders psychological peace of mind?",
      "options": [
        {
          "text": "Because no single trade outcome can significantly damage their financial health, eliminating fear, panic, and revenge trading.",
          "isBest": true,
          "comment": "Profound insight. Low risk per trade eliminates emotional reactivity."
        },
        {
          "text": "Because 1% risk guarantees that every trade will become a multi-bagger.",
          "isBest": false,
          "comment": "Incorrect. Risk management manages loss, it does not guarantee profits."
        },
        {
          "text": "Because brokers give 50% discounts on brokerage when you trade 1%.",
          "isBest": false,
          "comment": "Incorrect. Brokerage fees are standard."
        }
      ]
    },
    "summaryPoints": [
      "Never risk more than 1% of total capital on any single trade.",
      "Position size MUST be calculated from stop loss distance in Rupees.",
      "Drawdown recovery is mathematically asymmetric: protect your base capital.",
      "With 1% risk, a string of losses is an ordinary business expense, not a disaster."
    ],
    "masteryCheck": {
      "question": "What is the position size for an account with \u20b95,00,000 capital, risking 1%, with entry at \u20b91,000 and stop loss at \u20b9950?",
      "options": [
        {
          "text": "100 shares (\u20b95,000 risk \u00f7 \u20b950 stop distance)",
          "correct": true
        },
        {
          "text": "500 shares",
          "correct": false
        },
        {
          "text": "10 shares",
          "correct": false
        },
        {
          "text": "1,000 shares",
          "correct": false
        }
      ],
      "practicalTask": "Use the Pre-Trade Risk Calculator on the Paper Trading Terminal to configure a trade where total risk is exactly 1% of your account."
    },
    "nextStep": {
      "title": "Module 4-2: Asymmetric Risk-to-Reward",
      "description": "Discover how a 40% win rate generates substantial long-term profits through disciplined asymmetry."
    },
    "basePrice": 24000,
    "chartZoneLabel": "1% Risk Boundary Box",
    "swings": [
      {
        "candleIndex": 4,
        "type": "SUPPORT",
        "label": "Logical Stop Loss (\u20b923,950)",
        "price": 23950,
        "explanation": "Structural invalidation determines risk per share.",
        "hint": "Stop loss anchored to structure."
      },
      {
        "candleIndex": 8,
        "type": "HH",
        "label": "Planned Target (\u20b924,150)",
        "price": 24150,
        "explanation": "Reward must offer at least 2x the structural risk.",
        "hint": "Asymmetric profit target."
      }
    ]
  },
  "m4-2": {
    "id": "m4-2",
    "title": "Asymmetric Risk-to-Reward (R:R >= 1:2)",
    "subtitle": "How a 40% win rate generates steady profits with disciplined asymmetry",
    "conceptWord": "ASYMMETRIC_RR",
    "simpleMeaning": "Structuring trades so potential profit is always at least twice the potential loss.",
    "coreConceptSummary": "Trading is an expectancy game, not a prediction contest. You do not need to be right 80% of the time to generate professional returns. By enforcing a minimum Risk-to-Reward ratio of 1:2 (risking \u20b91 to make \u20b92), you can be wrong on 6 out of 10 trades (a 40% win rate) and still generate solid net profits. High R:R trades allow math to work in your favor.",
    "eli10Summary": "If you flip a coin where every Heads wins \u20b9200 and every Tails loses \u20b9100, you would play that game all day long even if you get more Tails than Heads.",
    "whatYouWillLearn": "Calculate mathematical expectancy, understand R-multiples, and eliminate trades with poor risk-reward asymmetry before entering.",
    "whyItMatters": "Traders who accept 1:0.5 R:R (risking \u20b92 to make \u20b91) require an impossible 75%+ win rate just to stay break-even after commissions.",
    "beforeYouStart": "Never adjust your stop loss wider just to force a 1:2 ratio on paper; target must be logically achievable based on market structure.",
    "realLifeExample": {
      "headline": "The 40% Win Rate Millionaire Experiment",
      "story": "Over 100 trades: Trader A had a 70% win rate with 1:0.5 R:R. Trader B had a 40% win rate with 1:3 R:R. Both risked \u20b91,000 per trade. Trader A made \u20b95,000. Trader B made \u20b960,000 profit with far fewer winning trades, proving the supremacy of asymmetry.",
      "icon": "trending-up"
    },
    "simpleExplanation": [
      "Expectancy Formula: (Win Rate \u00d7 Avg Win) \u2212 (Loss Rate \u00d7 Avg Loss).",
      "R-Multiple: Expressing profits as multiples of initial risk R (e.g. +2R, +3R).",
      "The 1:2 Baseline: 10 trades with 4 wins (+8R) and 6 losses (\u22126R) = +2R net profit.",
      "Quality Filter: If market structure cannot realistically offer 1:2 to the next resistance, skip the trade."
    ],
    "visualExample": {
      "title": "Expectancy Matrix at Different R:R Ratios",
      "description": "1:1 R:R Needs >50% Win Rate | 1:2 R:R Needs >33% Win Rate | 1:3 R:R Needs >25% Win Rate to be profitable.",
      "diagramType": "HELMET_EXIT"
    },
    "stepByStep": [
      "Step 1: Identify trade entry price based on setup confirmation.",
      "Step 2: Place Stop Loss at the logical structural invalidation point. Measure risk: R = Entry \u2212 Stop.",
      "Step 3: Locate next major structural obstacle (Resistance/Liquidity Pool). Measure potential reward.",
      "Step 4: Divide Reward by Risk. If ratio is less than 2.0, cancel the order and wait for a better setup."
    ],
    "tryItYourself": {
      "instruction": "You plan to enter a trade at \u20b9200 with Stop Loss at \u20b9195 (Risk = \u20b95). Where must your minimum profit target be to satisfy a 1:2.5 R:R ratio?",
      "options": [
        {
          "id": "A",
          "label": "\u20b9212.50 (\u20b95 risk \u00d7 2.5 reward = \u20b912.50 gain above entry)",
          "isCorrect": true,
          "feedback": "Correct! Entry \u20b9200 + \u20b912.50 = \u20b9212.50 target price."
        },
        {
          "id": "B",
          "label": "\u20b9205.00",
          "isCorrect": false,
          "feedback": "Incorrect. That is only 1:1 R:R."
        },
        {
          "id": "C",
          "label": "\u20b9202.00",
          "isCorrect": false,
          "feedback": "Incorrect. That is an unacceptable 1:0.4 R:R."
        },
        {
          "id": "D",
          "label": "\u20b9300.00 randomly",
          "isCorrect": false,
          "feedback": "Incorrect. Target must be calculated from R-multiple."
        }
      ]
    },
    "quickQuestion": {
      "question": "What is the minimum win rate required to break even when taking trades with a consistent 1:2 Risk-to-Reward ratio?",
      "options": [
        {
          "text": "33.3% win rate",
          "correct": true,
          "explanation": "With 1:2 R:R: 1 win (+\u20b92) exactly offsets 2 losses (\u2212\u20b92). So 1 win out of 3 trades (33.3%) breaks even."
        },
        {
          "text": "50.0% win rate",
          "correct": false,
          "explanation": "Incorrect. 50% win rate with 1:2 R:R generates massive profits."
        },
        {
          "text": "80.0% win rate",
          "correct": false,
          "explanation": "Incorrect. High R:R dramatically lowers the required win rate."
        },
        {
          "text": "99.0% win rate",
          "correct": false,
          "explanation": "Incorrect. 1:2 R:R only needs 33.3%."
        }
      ]
    },
    "commonMistake": {
      "mistakeTitle": "Cutting Winners Short While Letting Losers Run",
      "description": "Taking profits at +\u20b9200 after 2 minutes because of anxiety, but holding a \u2212\u20b91,000 loser hoping it bounces back.",
      "fixAdvice": "Set your target and stop loss in advance and let the trade reach one or the other without micromanaging."
    },
    "miniChallenge": {
      "scenario": "A trader takes 10 trades, risking \u20b91,000 each. They win 4 trades (averaging +\u20b92,500 each) and lose 6 trades (\u2212\u20b91,000 each).",
      "question": "What is their net performance?",
      "choices": [
        {
          "text": "+\u20b94,000 net profit (\u20b910,000 total gains \u2212 \u20b96,000 total losses)",
          "correct": true,
          "feedback": "Correct! Even with more losses than wins, asymmetric payout generated a +4R net profit."
        },
        {
          "text": "\u2212\u20b92,000 loss because they lost 6 trades",
          "correct": false,
          "feedback": "Incorrect. Profit size exceeded loss size."
        },
        {
          "text": "Exactly \u20b90",
          "correct": false,
          "feedback": "Incorrect. The asymmetry generated strong profit."
        },
        {
          "text": "Account disqualification",
          "correct": false,
          "feedback": "Incorrect. This is ideal institutional performance."
        }
      ]
    },
    "explainItBack": {
      "prompt": "Why is trading with an asymmetric R:R superior to hunting for 90% win-rate strategies?",
      "options": [
        {
          "text": "90% win-rate strategies rely on tiny profits and huge hidden tail risk; asymmetric R:R relies on mathematical expectancy that easily survives market regime changes.",
          "isBest": true,
          "comment": "Brilliant insight. High-win-rate strategies blow up when the black swan occurs."
        },
        {
          "text": "Because 90% win-rate strategies are illegal under SEBI guidelines.",
          "isBest": false,
          "comment": "Incorrect. They are not illegal, just statistically fragile."
        },
        {
          "text": "Because asymmetric trades require zero thinking.",
          "isBest": false,
          "comment": "Incorrect. Asymmetric setups require disciplined patience."
        }
      ]
    },
    "summaryPoints": [
      "Target setups offering at least 1:2 Risk-to-Reward ratio.",
      "A 40% win rate with 1:2 R:R is consistently profitable over time.",
      "Express performance in R-multiples rather than Rupee amounts.",
      "Never enter a trade where the logical structural target provides less than 2x your risk."
    ],
    "masteryCheck": {
      "question": "If your risk per trade is \u20b92,000, what is the profit from a +3R trade?",
      "options": [
        {
          "text": "+\u20b96,000 (3 \u00d7 \u20b92,000)",
          "correct": true
        },
        {
          "text": "+\u20b92,000",
          "correct": false
        },
        {
          "text": "+\u20b9300",
          "correct": false
        },
        {
          "text": "+\u20b918,000",
          "correct": false
        }
      ],
      "practicalTask": "Audit your last 5 simulated trades in the Journal: calculate the actual realized R:R for each trade."
    },
    "nextStep": {
      "title": "Module 4-3: Drawdown Protocols & Daily Loss Ceilings",
      "description": "Explore circuit-breaker rules that protect your psychological and financial capital."
    },
    "basePrice": 22400,
    "chartZoneLabel": "Asymmetric 1:2 Target Zone",
    "swings": [
      {
        "candleIndex": 3,
        "type": "SUPPORT",
        "label": "Entry (22,380) | Stop (22,350) -> Risk 30 pts",
        "price": 22350,
        "explanation": "Risk is contained to 30 index points.",
        "hint": "Risk baseline."
      },
      {
        "candleIndex": 8,
        "type": "HH",
        "label": "Target (22,440) -> Reward 60 pts (1:2 R:R)",
        "price": 22440,
        "explanation": "Reward reaches exactly 2x risk.",
        "hint": "1:2 R:R target achieved."
      }
    ]
  },
  "m4-3": {
    "id": "m4-3",
    "title": "Drawdown Protocols & Daily Loss Ceilings",
    "subtitle": "Circuit-breaker rules that protect your psychological and financial capital",
    "conceptWord": "DRAWDOWN_PROTOCOLS",
    "simpleMeaning": "Non-negotiable daily and weekly loss limits that automatically shut down trading when hit.",
    "coreConceptSummary": "Every professional proprietary trading desk enforces strict risk circuit breakers. A Daily Loss Limit (typically 2% to 3% of account equity) is an absolute ceiling: if your combined closed and open losses reach this limit in a single session, trading is immediately stopped for the day. This prevents tilt, emotional revenge trading, and single-day account blowups.",
    "eli10Summary": "Think of a circuit breaker in your house electrical box. If lightning strikes or an overload happens, the breaker flips to shut off power before your house catches fire.",
    "whatYouWillLearn": "Implement daily and weekly loss limits, create a cooling-off protocol, and protect your capital from emotional spiral blowouts.",
    "whyItMatters": "Over 85% of catastrophic trading blowups occur not across months, but in a single afternoon of emotional revenge trading after 3 consecutive losses.",
    "beforeYouStart": "A loss limit must be calculated from peak equity, not starting balance.",
    "realLifeExample": {
      "headline": "The 3-Loss Circuit Breaker Rule on Prop Desks",
      "story": "A junior prop trader took 3 quick losses of \u20b910,000 each in the morning. Enforcing the firm's strict 3% daily circuit breaker, their terminal was automatically locked until the next morning. If left unlocked, the trader admitted they would have revenge traded 5 lots and lost \u20b91,50,000.",
      "icon": "shield-check"
    },
    "simpleExplanation": [
      "Daily Loss Limit: Max 2% to 3% loss per day. When hit, close all trades and shut down the terminal.",
      "Max Trades Per Day: Limit to 3-4 quality setups to prevent overtrading and commission drag.",
      "Weekly Drawdown Cap: If down 6% in a week, reduce position size by 50% for the subsequent week.",
      "Terminal Walk-Away Rule: Step away physically from screens to reset cortisol and dopamine spikes."
    ],
    "visualExample": {
      "title": "Daily Circuit Breaker Hierarchy",
      "description": "Trade 1 Loss (\u22121%) -> Trade 2 Loss (\u22121%) -> Trade 3 Loss (\u22121%) -> HIT 3% DAILY CEILING -> LOCK TERMINAL -> Walk Away.",
      "diagramType": "HELMET_EXIT"
    },
    "stepByStep": [
      "Step 1: Set your Daily Loss Limit at 2% or 3% of total account balance before the market opens.",
      "Step 2: Monitor cumulative session P&L after every closed trade.",
      "Step 3: If session loss reaches your limit, immediately close all open orders and log out.",
      "Step 4: Do not reopen charts until the next trading day. Conduct a post-session audit in the evening."
    ],
    "tryItYourself": {
      "instruction": "Your account has \u20b91,00,000. Your daily loss limit is 2% (\u20b92,000). You lose \u20b91,000 on Trade 1 and \u20b91,000 on Trade 2. What should you do?",
      "options": [
        {
          "id": "A",
          "label": "Shut down the trading terminal for the remainder of the day; respect the circuit breaker",
          "isCorrect": true,
          "feedback": "Correct! You have reached your \u20b92,000 daily loss limit. Walking away preserves capital and emotional discipline."
        },
        {
          "id": "B",
          "label": "Double your position size on Trade 3 to recover the \u20b92,000 in one shot",
          "isCorrect": false,
          "feedback": "Incorrect. Doubling size (Martingale) is the fastest path to total bankruptcy."
        },
        {
          "id": "C",
          "label": "Switch to options buying with 0DTE expiry",
          "isCorrect": false,
          "feedback": "Incorrect. Gambling to recover losses guarantees blowup."
        },
        {
          "id": "D",
          "label": "Borrow money from a friend to trade more",
          "isCorrect": false,
          "feedback": "Incorrect. Never trade on debt or violate limits."
        }
      ]
    },
    "quickQuestion": {
      "question": "Why must a Daily Loss Limit be enforced rigidly without exception?",
      "options": [
        {
          "text": "After consecutive losses, the human brain enters 'tilt' (fight-or-flight), impairing rational decision-making and triggering destructive revenge trades",
          "correct": true,
          "explanation": "Neurological studies show consecutive losses impair prefrontal cortex function, leading to reckless gambles."
        },
        {
          "text": "Because exchanges ban users who take more than 2 trades",
          "correct": false,
          "explanation": "Incorrect. Exchanges allow unlimited trades; the limit is self-preservation."
        },
        {
          "text": "Because computer screens overheat after three red trades",
          "correct": false,
          "explanation": "Incorrect. Screens function identically regardless of P&L."
        },
        {
          "text": "Because trading after lunch is illegal",
          "correct": false,
          "explanation": "Incorrect. Markets are open until 03:30 PM."
        }
      ]
    },
    "commonMistake": {
      "mistakeTitle": "The 'One More Trade to Break Even' Syndrome",
      "description": "Taking an unplanned, impulsive trade at 03:10 PM just to turn a red day green, turning a \u20b91,500 loss into a \u20b912,000 disaster.",
      "fixAdvice": "Accept that red days are a routine business cost. A professional trader accepts small losses gracefully and lives to trade tomorrow."
    },
    "miniChallenge": {
      "scenario": "A trader is down 5% for the week. Their weekly protocol mandates cutting position sizing in half.",
      "question": "What should their risk per trade be next week?",
      "choices": [
        {
          "text": "0.5% risk per trade until account equity recovers to a new high",
          "correct": true,
          "feedback": "Correct! Halving position size during drawdowns slows capital bleed and restores psychological confidence."
        },
        {
          "text": "5% risk per trade to recover twice as fast",
          "correct": false,
          "feedback": "Incorrect. Increasing risk during a drawdown accelerates ruin."
        },
        {
          "text": "Zero trading for the next 5 years",
          "correct": false,
          "feedback": "Incorrect. Sizing reduction is a measured calibration."
        },
        {
          "text": "Borrow margin from unregulated lenders",
          "correct": false,
          "feedback": "Incorrect. Never use unmanaged leverage."
        }
      ]
    },
    "explainItBack": {
      "prompt": "Explain the concept of 'capital preservation' to someone who only focuses on getting rich quickly.",
      "options": [
        {
          "text": "If you lose your chips, you cannot play the game. Surviving the inevitable tough market regimes guarantees you will be alive with capital when the easy trending markets arrive.",
          "isBest": true,
          "comment": "Profound wisdom of legendary market operators (Paul Tudor Jones, Druckenmiller)."
        },
        {
          "text": "Capital preservation means keeping all your cash in a locked tin box under your bed forever.",
          "isBest": false,
          "comment": "Incorrect. That is hoarding, not trading risk management."
        },
        {
          "text": "Capital preservation is only for people who hate making money.",
          "isBest": false,
          "comment": "Incorrect. It is the exact secret to long-term wealth creation."
        }
      ]
    },
    "summaryPoints": [
      "Enforce a strict Daily Loss Limit (max 2% to 3% of capital).",
      "When the limit is reached, shut down trading immediately without negotiation.",
      "Limit total trades per session to avoid overtrading and tilt.",
      "Scale down position size during extended weekly drawdowns to preserve mental capital."
    ],
    "masteryCheck": {
      "question": "What is the maximum loss you should allow on an account of \u20b950,000 on any single trading day?",
      "options": [
        {
          "text": "\u20b91,000 to \u20b91,500 (2% - 3% of capital)",
          "correct": true
        },
        {
          "text": "\u20b925,000 (50% of capital)",
          "correct": false
        },
        {
          "text": "\u20b950,000 (entire account)",
          "correct": false
        },
        {
          "text": "\u20b950 (0.1%)",
          "correct": false
        }
      ],
      "practicalTask": "Configure your daily loss circuit breaker in the Platform Settings to automatically alert you when 2% loss is reached."
    },
    "nextStep": {
      "title": "Level 5: Trading Psychology & Execution Discipline",
      "description": "Master the psychological traps of trading: cognitive biases, FOMO mitigation, and journaling feedback loops."
    },
    "basePrice": 22400,
    "chartZoneLabel": "Daily Circuit Breaker Protection",
    "swings": [
      {
        "candleIndex": 4,
        "type": "SUPPORT",
        "label": "Session Stop Out (-2% Max Daily Loss Hit)",
        "price": 22320,
        "explanation": "Circuit breaker triggered; trading halted for the day.",
        "hint": "Terminal locked; walk away."
      }
    ]
  },
  "m5-1": {
    "id": "m5-1",
    "title": "The Cycle of Trading Emotions: FOMO to Revenge",
    "subtitle": "Biochemical reactions during winning and losing streaks and how to reset",
    "conceptWord": "TRADING_PSYCHOLOGY",
    "simpleMeaning": "Mastering the neurochemistry of greed, fear, FOMO, and revenge to maintain emotional neutrality.",
    "coreConceptSummary": "Trading triggers powerful neurochemical responses: dopamine surges during winning streaks create euphoria and overconfidence, while cortisol spikes during losing streaks trigger panic and desperation. The cycle moves from FOMO (Fear Of Missing Out) -> Chasing extended prices -> Euphoria -> Inevitable pullback -> Denial -> Panic Selling -> Revenge Trading -> Account Depletion. Peak performance requires emotional neutrality.",
    "eli10Summary": "Trading without emotional discipline is like driving a supercar while blindfolded and screaming. No matter how good the engine is, you will crash.",
    "whatYouWillLearn": "Recognize psychological triggers before they manifest as bad trades, manage dopamine and cortisol states, and break the FOMO-revenge spiral.",
    "whyItMatters": "Technical knowledge without emotional self-mastery is completely useless in live market conditions.",
    "beforeYouStart": "Emotions cannot be eliminated; they must be observed objectively and countered with systematic rules.",
    "realLifeExample": {
      "headline": "The 5-Minute Revenge Spiral",
      "story": "A disciplined trader with 6 months of steady gains lost \u20b93,000 on an early morning false breakout. Angry at 'giving money to the market', they doubled their position size, got stopped out again, entered 4 more trades in 15 minutes, and wiped out \u20b945,000\u2014two months of hard work gone in 15 minutes.",
      "icon": "alert-triangle"
    },
    "simpleExplanation": [
      "FOMO (Fear Of Missing Out): The urge to enter a trade after price has already made a massive move.",
      "Euphoria / Overconfidence: Believing you 'understand the market' after 4 consecutive wins.",
      "Revenge Trading: An emotional impulse to instantly recover a loss by violating risk rules.",
      "Emotional Neutrality: Treating winning and losing trades with the exact same calm indifference."
    ],
    "visualExample": {
      "title": "The Destructive Emotional Trading Cycle",
      "description": "FOMO Entry at Highs -> Sharp Pullback -> Panic Stop Out -> Anger / Denial -> Revenge Trade (Double Size) -> Fatal Blowup.",
      "diagramType": "HELMET_EXIT"
    },
    "stepByStep": [
      "Step 1: Notice physical cues of emotion (tight shoulders, accelerated heartbeat, rapid breathing).",
      "Step 2: If feeling an urge to click buy immediately because 'price is running away', step back: that is FOMO.",
      "Step 3: After taking a loss, enforce a mandatory 15-minute 'No-Trade Cooling-Off Period'.",
      "Step 4: Grade your trading session on Process Adherence, NEVER on Rupee P&L."
    ],
    "tryItYourself": {
      "instruction": "You open your chart and see a stock has rallied 8% in 15 minutes with giant green candles. You have no planned setup or stop loss. What is the disciplined action?",
      "options": [
        {
          "id": "A",
          "label": "Do NOT chase: Acknowledge the move, let it go, and wait for a structural base or pullback to form",
          "isCorrect": true,
          "feedback": "Correct! Chasing extended moves at the top is the classic FOMO trap."
        },
        {
          "id": "B",
          "label": "Buy immediately with market order using maximum leverage",
          "isCorrect": false,
          "feedback": "Incorrect. Buying extended vertical moves results in buying the exact top."
        },
        {
          "id": "C",
          "label": "Short immediately with zero stop loss",
          "isCorrect": false,
          "feedback": "Incorrect. Fighting strong momentum without reversal structure is equally dangerous."
        },
        {
          "id": "D",
          "label": "Call the broker to complain",
          "isCorrect": false,
          "feedback": "Incorrect. Market moves are not broker errors."
        }
      ]
    },
    "quickQuestion": {
      "question": "What is 'Revenge Trading'?",
      "options": [
        {
          "text": "Entering unplanned, oversized trades immediately after a loss to try to get your money back",
          "correct": true,
          "explanation": "Revenge trading is an emotional reaction to loss, driven by hurt ego rather than market edge."
        },
        {
          "text": "Suing a company whose stock price fell",
          "correct": false,
          "explanation": "Incorrect. That is a legal action, not revenge trading."
        },
        {
          "text": "Trading only stocks of companies you dislike",
          "correct": false,
          "explanation": "Incorrect. Revenge trading is about your own P&L recovery."
        },
        {
          "text": "Shorting a competitor's stock",
          "correct": false,
          "explanation": "Incorrect."
        }
      ]
    },
    "commonMistake": {
      "mistakeTitle": "Attributing Success to Skill and Failure to Bad Luck",
      "description": "Believing you are a genius when a trade wins, but blaming 'market manipulation' or 'broker algos' when a trade loses.",
      "fixAdvice": "Take 100% ownership of every execution outcome. The market is neutral; you are in charge of your decisions."
    },
    "miniChallenge": {
      "scenario": "You just won 5 trades in a row and made \u20b925,000. You feel invincible and want to quadruple your position size on the next trade.",
      "question": "What psychological trap are you experiencing?",
      "choices": [
        {
          "text": "Euphoria / Overconfidence Bias: Dopamine surge is tricking you into taking reckless outsized risk",
          "correct": true,
          "feedback": "Correct! Winning streaks often precede the biggest losses because traders abandon risk limits."
        },
        {
          "text": "Legitimate enlightenment proving you will never lose again",
          "correct": false,
          "feedback": "Incorrect. No trader wins 100% of the time."
        },
        {
          "text": "Market exhaustion",
          "correct": false,
          "feedback": "Incorrect. This is internal psychological bias."
        },
        {
          "text": "A SEBI certified bonus state",
          "correct": false,
          "feedback": "Incorrect. Regulatory rules do not certify feelings."
        }
      ]
    },
    "explainItBack": {
      "prompt": "Why is taking a loss considered a mark of professional maturity in trading?",
      "options": [
        {
          "text": "Because losses are inevitable business expenses in any probabilistic endeavor; taking a planned loss smoothly proves you are in complete control of your risk.",
          "isBest": true,
          "comment": "Elite mindset. Losses are operating expenses, like paying rent for a shop."
        },
        {
          "text": "Because taking losses earns tax deductions that eliminate all income tax.",
          "isBest": false,
          "comment": "Incorrect. Tax deductions do not make loss the goal."
        },
        {
          "text": "Because losing money proves you are a humble person.",
          "isBest": false,
          "comment": "Incorrect. It is about probabilistic reality."
        }
      ]
    },
    "summaryPoints": [
      "Recognize FOMO: never chase price after a vertical impulse.",
      "Enforce a mandatory 15-minute cooling-off period after every losing trade.",
      "Beware of Euphoria: winning streaks frequently precede the largest account blowups.",
      "Judge yourself on process execution, not short-term monetary outcomes."
    ],
    "masteryCheck": {
      "question": "What physical response often signals that your position size is dangerously too large?",
      "options": [
        {
          "text": "Heart pounding, inability to look away from the screen, sweating, and extreme anxiety on every 1-point price tick",
          "correct": true
        },
        {
          "text": "Feeling calm, relaxed, and indifferent to whether the trade wins or hits stop loss",
          "correct": false
        },
        {
          "text": "Falling asleep peacefully while the trade is running",
          "correct": false
        },
        {
          "text": "Having zero interest in checking the stock price",
          "correct": false
        }
      ],
      "practicalTask": "Conduct a self-audit: Write down your three biggest emotional triggers (e.g. FOMO, fear of pulling the trigger, revenge trading) and your plan to combat each."
    },
    "nextStep": {
      "title": "Module 5-2: Trade Journaling & Auditing",
      "description": "Discover how structured journaling and post-trade reviews turn mistakes into compounding edge."
    },
    "basePrice": 22400,
    "chartZoneLabel": "Psychological Neutrality Baseline",
    "swings": [
      {
        "candleIndex": 5,
        "type": "SUPPORT",
        "label": "Emotional Invalidation (Cooling-Off Zone)",
        "price": 22360,
        "explanation": "Loss taken cleanly; terminal walked away from for 15 minutes.",
        "hint": "Observe calm risk containment."
      }
    ]
  },
  "m5-2": {
    "id": "m5-2",
    "title": "Trade Journaling & Post-Session Auditing",
    "subtitle": "Tagging emotions, measuring process adherence, and identifying recurring errors",
    "conceptWord": "TRADE_JOURNALING",
    "simpleMeaning": "The systematic recording, auditing, and analytical review of every executed trade to build empirical edge.",
    "coreConceptSummary": "You cannot improve what you do not measure. A trading journal is not just a ledger of profits and losses; it is an empirical laboratory. A professional journal tracks: Entry/Exit timestamps, Setup Type, Timeframe, Planned R:R vs Realized R:R, Screenshot before and after, Emotional state at entry, and Process Adherence Score (1-10). Weekly audits reveal your most profitable setups and eliminate leaks.",
    "eli10Summary": "An athlete doesn't just play games; they watch game tapes every evening to see why they made mistakes. A trade journal is your game tape.",
    "whatYouWillLearn": "Build an institutional trade log, tag behavioral mistakes, conduct weekly performance audits, and identify your highest-expectancy setups.",
    "whyItMatters": "Traders who do not journal repeat the exact same five mistakes for 10 years and wonder why they never become profitable.",
    "beforeYouStart": "Record the journal entry immediately after trade execution while the rationale and emotional state are fresh.",
    "realLifeExample": {
      "headline": "The Game-Changing Discovery in Trader Vikram's Journal",
      "story": "After logging 100 trades in his journal, Vikram discovered a shocking pattern: his morning trades (09:15 to 11:00 AM) made \u20b91,20,000 profit, while his afternoon trades (01:30 to 03:30 PM) lost \u20b91,10,000. By simply deleting afternoon trading from his schedule, his net profits skyrocketed.",
      "icon": "shield-check"
    },
    "simpleExplanation": [
      "Data Over Feelings: Objective statistics reveal your real trading strengths and leaks.",
      "Key Journal Metrics: Win Rate, Average R-Multiple, Expectancy, Profit Factor, Max Drawdown.",
      "Emotional Tagging: Tag trades as FOMO, Revenge, Planned, Impulsive, or Hesitant.",
      "Weekly Review: Identify which strategy yielded the highest return and which drained capital."
    ],
    "visualExample": {
      "title": "The Feedback Loop of Continuous Improvement",
      "description": "Execute Planned Setup -> Log Trade & Screenshot -> Audit Metrics on Weekend -> Identify Leaks -> Refine Strategy Playbook.",
      "diagramType": "RUNNER_TAPE"
    },
    "stepByStep": [
      "Step 1: Take a clean screenshot of the chart setup BEFORE entering the trade.",
      "Step 2: Record Entry Price, Stop Loss, Target Price, Position Size, and Strategy Type.",
      "Step 3: When trade closes, take an exit screenshot and log realized P&L and R-multiple.",
      "Step 4: Grade your execution: Did you follow your rules 100%? If not, tag the specific error."
    ],
    "tryItYourself": {
      "instruction": "A trader takes a trade that violated their rules, chased an extended candle, but luckily made \u20b95,000. How should this trade be evaluated in the journal?",
      "options": [
        {
          "id": "A",
          "label": "As a BAD TRADE: Violating rules is negative process, regardless of whether you got lucky on this single outcome",
          "isCorrect": true,
          "feedback": "Correct! Bad trades that win money reinforce dangerous gambling habits that lead to eventual ruin."
        },
        {
          "id": "B",
          "label": "As a genius trade that should be repeated with 10x position size",
          "isCorrect": false,
          "feedback": "Incorrect. Rewarding bad process leads directly to catastrophic account blowup."
        },
        {
          "id": "C",
          "label": "Delete the trade from the journal so it doesn't skew stats",
          "isCorrect": false,
          "feedback": "Incorrect. All executions must be audited honestly."
        },
        {
          "id": "D",
          "label": "Print the profit slip and frame it on the wall",
          "isCorrect": false,
          "feedback": "Incorrect. Process determines longevity, not luck."
        }
      ]
    },
    "quickQuestion": {
      "question": "What is 'Profit Factor' in trading analytics?",
      "options": [
        {
          "text": "Gross Profits divided by Gross Losses (e.g. \u20b92,00,000 wins \u00f7 \u20b91,00,000 losses = Profit Factor 2.0)",
          "correct": true,
          "explanation": "A Profit Factor > 1.5 indicates a healthy, profitable trading system."
        },
        {
          "text": "The total money you withdraw to your bank account",
          "correct": false,
          "explanation": "Incorrect. Profit Factor is a mathematical ratio."
        },
        {
          "text": "The fee percentage paid to the broker",
          "correct": false,
          "explanation": "Incorrect. That is brokerage drag."
        },
        {
          "text": "The number of hours you spent looking at charts",
          "correct": false,
          "explanation": "Incorrect. Profit factor evaluates monetary returns."
        }
      ]
    },
    "commonMistake": {
      "mistakeTitle": "Only Journaling Winning Trades While Hiding Losses",
      "description": "Refusing to log losing trades due to embarrassment or wounded ego.",
      "fixAdvice": "Losing trades contain 90% of the lessons. Treat losing trade data with supreme curiosity and gratitude."
    },
    "miniChallenge": {
      "scenario": "You review your journal of 50 trades. Strategy A has a 45% win rate with 1:2.8 R:R (+12R net). Strategy B has a 60% win rate with 1:0.8 R:R (\u22122R net after commissions).",
      "question": "What conclusion should you draw?",
      "choices": [
        {
          "text": "Double down on Strategy A and eliminate Strategy B from your active trading playbook",
          "correct": true,
          "feedback": "Correct! Empirical data proves Strategy A generates positive expectancy while Strategy B bleeds capital."
        },
        {
          "text": "Discard Strategy A because the win rate is lower than 50%",
          "correct": false,
          "feedback": "Incorrect. Strategy A has high R:R and massive positive net return."
        },
        {
          "text": "Quit trading forever",
          "correct": false,
          "feedback": "Incorrect. You have discovered a working edge."
        },
        {
          "text": "Trade both randomly",
          "correct": false,
          "feedback": "Incorrect. Systematic trading capitalizes on proven edge."
        }
      ]
    },
    "explainItBack": {
      "prompt": "Why do prop firms mandate daily trade journaling for all professional traders?",
      "options": [
        {
          "text": "Because empirical trade logging holds traders accountable to risk limits and provides quantitative data to optimize capital allocation.",
          "isBest": true,
          "comment": "Exact institutional standard. Capital allocation follows audited performance."
        },
        {
          "text": "Because fund managers want to see pretty handwriting.",
          "isBest": false,
          "comment": "Incorrect. Modern journaling is analytical and electronic."
        },
        {
          "text": "To keep traders too busy to ask for salary increases.",
          "isBest": false,
          "comment": "Incorrect. Performance audits drive bonuses."
        }
      ]
    },
    "summaryPoints": [
      "Log every trade with entry/exit screenshots, R-multiples, and strategy tags.",
      "Judge trades by Process Adherence, never by short-term P&L outcome.",
      "Losing trades provide the most valuable feedback for edge refinement.",
      "Conduct weekly reviews to identify leaks and allocate capital to top setups."
    ],
    "masteryCheck": {
      "question": "Which metric proves whether your trading system has a statistical edge?",
      "options": [
        {
          "text": "Positive Mathematical Expectancy (Average R-Multiple > 0 over 50+ trades)",
          "correct": true
        },
        {
          "text": "Having 1,000 followers on social media",
          "correct": false
        },
        {
          "text": "Using an ultra-wide curved gaming monitor",
          "correct": false
        },
        {
          "text": "Trading 50 times every single day",
          "correct": false
        }
      ],
      "practicalTask": "Open the Trading Journal in LPU TradeLearn, review your recent closed trades, and tag your execution process."
    },
    "nextStep": {
      "title": "Module 5-3: Pre-Market Routine & Checklists",
      "description": "Build an execution checklist that removes subjectivity from trading decisions."
    },
    "basePrice": 22400,
    "chartZoneLabel": "Empirical Journal Audit Floor",
    "swings": [
      {
        "candleIndex": 4,
        "type": "HL",
        "label": "Documented Entry (\u20b922,380 | +2.5R Realized)",
        "price": 22380,
        "explanation": "High-process execution logged with full analytical tags.",
        "hint": "Journaled setup."
      }
    ]
  },
  "m5-3": {
    "id": "m5-3",
    "title": "Developing a Pre-Market Routine & Trade Checklist",
    "subtitle": "Execution checklist that removes subjectivity from trading decisions",
    "conceptWord": "PRE_MARKET_ROUTINE",
    "simpleMeaning": "A standardized operational procedure conducted before market open to ensure complete preparation.",
    "coreConceptSummary": "Airline pilots never take off without running through a pre-flight checklist, regardless of how many thousands of hours they have flown. Elite traders operate identically. A pre-market routine reviews global market sentiment (GIFT Nifty, US markets, crude oil), major macroeconomic events (RBI policy, US CPI, corporate earnings), marks key higher-timeframe levels, and validates physical/mental readiness.",
    "eli10Summary": "If you walk into the market without a plan, you are a customer paying fees to the traders who did make a plan.",
    "whatYouWillLearn": "Build a 30-minute pre-market preparation routine, construct a rigid Go/No-Go trade checklist, and eliminate impulsive midday trades.",
    "whyItMatters": "Trading the 09:15 AM opening bell with zero preparation guarantees that you become exit liquidity for prepared institutions.",
    "beforeYouStart": "Never prepare your analysis during live market hours; analyze calmly when the market is closed.",
    "realLifeExample": {
      "headline": "The Checklist That Saved Captain Sully and Master Traders",
      "story": "Just as checklist discipline enabled Captain Sullenberger to safely land flight 1549 on the Hudson River, a 6-item pre-trade checklist prevents traders from clicking buy when higher timeframe resistance, earnings announcements, or high spreads would guarantee failure.",
      "icon": "shield-check"
    },
    "simpleExplanation": [
      "Pre-Market Briefing (08:30 - 09:00 AM): Global cues, GIFT Nifty, sector focus, economic calendar.",
      "Level Preparation: Mark Daily and 1-Hour Support, Resistance, FVGs, and Liquidity Pools.",
      "Pre-Trade Checklist: 1) HTF trend aligned? 2) Key level retested? 3) Trigger candle confirmed? 4) R:R >= 1:2? 5) Risk <= 1%?",
      "Go / No-Go Decision: If even one checklist item fails, DO NOT take the trade."
    ],
    "visualExample": {
      "title": "Pre-Trade Verification Gate",
      "description": "Opportunity Detected -> Checklist Item 1? Yes -> Item 2? Yes -> Item 3? Yes -> Item 4? Yes -> EXECUTE TRADE.",
      "diagramType": "RUNNER_TAPE"
    },
    "stepByStep": [
      "Step 1: Check economic calendar: Are there high-impact news releases (RBI, Inflation, Budget) today?",
      "Step 2: Mark major key zones on NIFTY, Bank Nifty, and your 3 watchlist stocks on Daily and 1H charts.",
      "Step 3: Define your specific 'If-Then' scenarios: 'If price sweeps 22,300 and reclaims, I will look for longs.'",
      "Step 4: Review your trade checklist before every order execution. If any condition fails, pass."
    ],
    "tryItYourself": {
      "instruction": "You spot a setup that looks exciting, but the potential target offers only 1:1.2 R:R. Your checklist demands minimum 1:2 R:R. What must you do?",
      "options": [
        {
          "id": "A",
          "label": "Pass on the trade: The checklist is non-negotiable; never bend rules for exciting setups",
          "isCorrect": true,
          "feedback": "Correct! Checklist discipline separates professional operators from amateur gamblers."
        },
        {
          "id": "B",
          "label": "Take the trade anyway and hope the stock moves further than normal",
          "isCorrect": false,
          "feedback": "Incorrect. Hoping is not a trading strategy."
        },
        {
          "id": "C",
          "label": "Move your stop loss closer on paper so the math looks like 1:2",
          "isCorrect": false,
          "feedback": "Incorrect. Artificially tightening stops causes premature stop-outs."
        },
        {
          "id": "D",
          "label": "Delete the checklist rule",
          "isCorrect": false,
          "feedback": "Incorrect. Checklists preserve capital."
        }
      ]
    },
    "quickQuestion": {
      "question": "Why should higher timeframe analysis and trade planning be done before market open rather than during live trading?",
      "options": [
        {
          "text": "When the market is closed, your mind is calm and objective; during live hours, flashing prices trigger emotional adrenaline that clouds rational judgment",
          "correct": true,
          "explanation": "Static charts allow cold, rational planning without psychological noise."
        },
        {
          "text": "Because charting websites charge extra fees during live market hours",
          "correct": false,
          "explanation": "Incorrect. Charting platforms operate continuously."
        },
        {
          "text": "Because stock prices freeze permanently at night",
          "correct": false,
          "explanation": "Incorrect. Global markets trade 24 hours."
        },
        {
          "text": "Because SEBI mandates evening analysis by law",
          "correct": false,
          "explanation": "Incorrect. Preparation is personal discipline."
        }
      ]
    },
    "commonMistake": {
      "mistakeTitle": "Jumping in at 09:15:01 AM Without a Pre-Market Plan",
      "description": "Hitting the buy button in the first 30 seconds based on a news headline or YouTube notification.",
      "fixAdvice": "Wait at least 5 to 15 minutes after open for the opening auction spread to settle and price discovery to confirm."
    },
    "miniChallenge": {
      "scenario": "Major US CPI inflation data is being released at 06:00 PM today, and RBI monetary policy is tomorrow morning.",
      "question": "How should a disciplined trader adjust their plan?",
      "choices": [
        {
          "text": "Reduce position sizing, avoid holding aggressive overnight derivative positions, and prioritize intraday capital protection",
          "correct": true,
          "feedback": "Correct! High-impact binary news events create severe gap risk and abnormal volatility."
        },
        {
          "text": "Borrow maximum leverage to gamble on the RBI rate announcement",
          "correct": false,
          "feedback": "Incorrect. Gambling on binary news events is reckless."
        },
        {
          "text": "Delete your stop loss orders because news makes stops unnecessary",
          "correct": false,
          "feedback": "Incorrect. Stop losses are even more vital during news."
        },
        {
          "text": "Cancel your internet connection",
          "correct": false,
          "feedback": "Incorrect."
        }
      ]
    },
    "explainItBack": {
      "prompt": "How does a pre-trade checklist protect a trader from cognitive biases?",
      "options": [
        {
          "text": "It externalizes the decision criteria into an objective physical list, preventing emotional rationalization from overriding disciplined rules.",
          "isBest": true,
          "comment": "Outstanding insight. Checklists bridge the gap between knowing rules and following them."
        },
        {
          "text": "It guarantees that the market will move in your favor 100% of the time.",
          "isBest": false,
          "comment": "Incorrect. No checklist eliminates probabilistic outcomes."
        },
        {
          "text": "It replaces the need to understand chart reading.",
          "isBest": false,
          "comment": "Incorrect. The checklist validates chart reading."
        }
      ]
    },
    "summaryPoints": [
      "Complete your pre-market preparation before 09:00 AM.",
      "Establish objective 'If-Then' scenarios rather than predicting prices.",
      "Enforce a 5-point Go/No-Go trade checklist before every single order.",
      "Reduce risk and avoid overnight derivative exposure ahead of high-impact binary events."
    ],
    "masteryCheck": {
      "question": "What is the first question on any professional trader's pre-flight checklist?",
      "options": [
        {
          "text": "What is my maximum allowable risk in Rupees on this trade, and where is my structural invalidation stop loss?",
          "correct": true
        },
        {
          "text": "How much money can I show off to friends if this stock doubles?",
          "correct": false
        },
        {
          "text": "Which celebrity is currently recommending this stock?",
          "correct": false
        },
        {
          "text": "Is today a full moon?",
          "correct": false
        }
      ],
      "practicalTask": "Create your personal 5-point Pre-Trade Checklist in your notes and verify every item before your next practice trade."
    },
    "nextStep": {
      "title": "Level 6: Advanced Playbooks & Strategy Backtesting",
      "description": "Quantify statistical edges, backtest across hundreds of sessions, and optimize position scaling."
    },
    "basePrice": 22400,
    "chartZoneLabel": "Pre-Market Strategy Plan Zone",
    "swings": [
      {
        "candleIndex": 4,
        "type": "SUPPORT",
        "label": "Planned Level Validated (22,380)",
        "price": 22380,
        "explanation": "Pre-planned level respected; checklist satisfied 100%.",
        "hint": "Checklist execution."
      }
    ]
  },
  "m6-1": {
    "id": "m6-1",
    "title": "Formulating a Quantifiable Strategy Playbook",
    "subtitle": "Writing non-ambiguous entry, invalidation, profit-taking, and trade management rules",
    "conceptWord": "STRATEGY_PLAYBOOK",
    "simpleMeaning": "A codified, algorithmic rulebook detailing exact entry, invalidation, target, and management rules for a specific setup.",
    "coreConceptSummary": "Professional traders do not trade 'the market'; they execute specific, repeatable Playbook Setups. A playbook setup is so precisely defined that two different traders reading it would enter and exit at the exact same price. A complete playbook includes: Market Environment (Trending vs Ranging), Exact Entry Trigger, Structural Invalidation Price, Target 1 and Target 2, Trade Management Rules (Breakeven criteria), and Disqualification Rules.",
    "eli10Summary": "A playbook is like a master chef's recipe. If it says 'add a pinch of whatever feels good', the dish will taste different every day. If it has exact grams and seconds, it comes out delicious every single time.",
    "whatYouWillLearn": "Codify your personal trading strategies into non-ambiguous playbooks, remove subjective guesswork, and create an institutional trading portfolio.",
    "whyItMatters": "Ambiguous strategies like 'buy when momentum looks strong' cannot be backtested, cannot be measured, and cannot be scaled with capital.",
    "beforeYouStart": "A rule that cannot be programmed into code or followed by an assistant is too vague to be an institutional strategy.",
    "realLifeExample": {
      "headline": "The Quant Desk Playbook Standardization",
      "story": "A proprietary trading firm with 50 traders codified four standardized playbooks (Opening Range Breakout, VWAP Pullback, Liquidity Sweep Reversal, and Trendline Retest). Firm-wide Sharpe ratio increased from 1.1 to 2.4 because discretionary errors were eliminated.",
      "icon": "layers"
    },
    "simpleExplanation": [
      "Setup Name & Category: E.g., '15m Bullish Liquidity Sweep & Reclaim'.",
      "Context / Prerequisite: E.g., Daily chart in uptrend above 50 EMA; key level touched 2+ times.",
      "Exact Trigger: E.g., 5m candle closes back inside previous day low with volume > 1.5x 20-period average.",
      "Invalidation & Target: Stop = 2 ticks below sweep wick; Target = Prior Day High (min 1:2.5 R:R)."
    ],
    "visualExample": {
      "title": "The 5 Components of an Institutional Playbook Setup",
      "description": "1. Market Context -> 2. Invalidation Anchor -> 3. Execution Trigger -> 4. Target Structure -> 5. Trade Management Rules.",
      "diagramType": "RUNNER_TAPE"
    },
    "stepByStep": [
      "Step 1: Select one specific recurring market behavior that makes logical sense (e.g. Breakout Retest).",
      "Step 2: Write exact, unambiguous conditions required BEFORE you are allowed to open the order form.",
      "Step 3: Define the exact price where the idea is mathematically invalidated.",
      "Step 4: Establish non-negotiable trade management rules (e.g., move stop to breakeven only after reaching +1.5R)."
    ],
    "tryItYourself": {
      "instruction": "Which of the following strategy descriptions is an objective, non-ambiguous playbook rule?",
      "options": [
        {
          "id": "A",
          "label": "Buy when a 15-minute candle closes above yesterday's high on volume exceeding the 20-period moving average, with stop loss 2 points below the trigger candle low",
          "isCorrect": true,
          "feedback": "Correct! Every parameter (timeframe, price level, volume condition, stop loss) is mathematically precise."
        },
        {
          "id": "B",
          "label": "Buy when the stock feels really bullish and news is positive",
          "isCorrect": false,
          "feedback": "Incorrect. 'Feels bullish' is completely subjective and unquantifiable."
        },
        {
          "id": "C",
          "label": "Buy whenever the market is moving up fast",
          "isCorrect": false,
          "feedback": "Incorrect. 'Moving fast' has zero mathematical definition."
        },
        {
          "id": "D",
          "label": "Buy when social media influencers post green rocket emojis",
          "isCorrect": false,
          "feedback": "Incorrect. Social media sentiment is not a playbook setup."
        }
      ]
    },
    "quickQuestion": {
      "question": "Why must a playbook setup have a predefined invalidation price before the order is submitted?",
      "options": [
        {
          "text": "Because an invalidation price defines where the thesis is proven false, allowing exact position sizing and risk control",
          "correct": true,
          "explanation": "Without knowing where you are wrong, you cannot calculate position size or risk."
        },
        {
          "text": "Because exchanges will reject orders that lack an invalidation field",
          "correct": false,
          "explanation": "Incorrect. Exchanges accept naked orders; invalidation is trader risk discipline."
        },
        {
          "text": "To guarantee that the trade cannot lose money",
          "correct": false,
          "explanation": "Incorrect. Losses will happen; the invalidation caps their size."
        },
        {
          "text": "To satisfy income tax auditing requirements",
          "correct": false,
          "explanation": "Incorrect."
        }
      ]
    },
    "commonMistake": {
      "mistakeTitle": "Tweaking Strategy Rules in the Middle of an Active Trade",
      "description": "Moving a stop loss further away during an active trade because 'the stock needs more room to breathe'.",
      "fixAdvice": "Never alter strategy parameters during a live trade. Let the playbook play out, then audit results during the weekend."
    },
    "miniChallenge": {
      "scenario": "You have completed 30 trades following Playbook Setup A exactly as written. Your win rate is 42% and your average realized R:R is 1:2.4.",
      "question": "What should your operational decision be?",
      "choices": [
        {
          "text": "Keep executing Playbook Setup A with complete consistency; the statistics confirm a robust, profitable edge",
          "correct": true,
          "feedback": "Correct! (0.42 \u00d7 2.4) \u2212 (0.58 \u00d7 1.0) = +0.428R expectancy per trade. The strategy is institutional quality."
        },
        {
          "text": "Scrap the strategy because win rate is below 50%",
          "correct": false,
          "feedback": "Incorrect. Positive expectancy generates massive long-term wealth."
        },
        {
          "text": "Change all rules to chase a 90% win rate",
          "correct": false,
          "feedback": "Incorrect. Chasing unrealistic win rates destroys working edges."
        },
        {
          "text": "Stop using stop losses",
          "correct": false,
          "feedback": "Incorrect. Never remove stop losses."
        }
      ]
    },
    "explainItBack": {
      "prompt": "How does having a written playbook eliminate decision fatigue during the trading session?",
      "options": [
        {
          "text": "It removes in-the-moment creative thinking: you simply scan for your pre-approved playbook conditions, eliminating stress, doubt, and hesitation.",
          "isBest": true,
          "comment": "Brilliant. Playbooks turn stressful decision-making into disciplined execution."
        },
        {
          "text": "Because playbooks are read by automated artificial intelligence robots that do all your trades for free.",
          "isBest": false,
          "comment": "Incorrect. Playbooks guide disciplined human or algorithmic execution."
        },
        {
          "text": "Because playbooks allow you to skip market hours completely.",
          "isBest": false,
          "comment": "Incorrect."
        }
      ]
    },
    "summaryPoints": [
      "Codify every setup into an unambiguous, written playbook rulebook.",
      "Every setup must have precise entry, structural invalidation, and target definitions.",
      "Never modify strategy rules while inside an active live trade.",
      "Consistent execution of positive-expectancy playbooks creates compounding wealth."
    ],
    "masteryCheck": {
      "question": "What is the mathematical definition of Expectancy per trade?",
      "options": [
        {
          "text": "(Win Rate \u00d7 Average Win in R) \u2212 (Loss Rate \u00d7 Average Loss in R)",
          "correct": true
        },
        {
          "text": "Total Account Balance divided by Broker Leverage",
          "correct": false
        },
        {
          "text": "The number of hours you studied charts this week",
          "correct": false
        },
        {
          "text": "Current Price multiplied by NIFTY Lot Size",
          "correct": false
        }
      ],
      "practicalTask": "Write out your complete Playbook Setup #1 (Name, Context, Trigger, Invalidation, Target, Management) in your trading journal."
    },
    "nextStep": {
      "title": "Module 6-2: Backtesting Over 200+ Historical Sessions",
      "description": "Learn how to validate strategies across multiple market regimes before risking live capital."
    },
    "basePrice": 22400,
    "chartZoneLabel": "Playbook Codification Benchmark",
    "swings": [
      {
        "candleIndex": 4,
        "type": "SUPPORT",
        "label": "Playbook Invalidation (22,350)",
        "price": 22350,
        "explanation": "Non-negotiable invalidation price defined in strategy playbook.",
        "hint": "Objective invalidation."
      },
      {
        "candleIndex": 8,
        "type": "HH",
        "label": "Playbook Target 1 (22,450)",
        "price": 22450,
        "explanation": "Calculated 1:2.5 R:R target achieved as planned.",
        "hint": "Playbook target reached."
      }
    ]
  },
  "m6-2": {
    "id": "m6-2",
    "title": "Backtesting Over 200+ Historical Market Sessions",
    "subtitle": "Gathering statistically valid sample sizes across varying market regimes",
    "conceptWord": "STRATEGY_BACKTESTING",
    "simpleMeaning": "Testing a codified strategy playbook across extensive historical chart data to evaluate statistical viability.",
    "coreConceptSummary": "Never risk real money on an unproven strategy. Backtesting is the process of applying your playbook rules to hundreds of historical market sessions to prove statistical expectancy. A valid backtest requires at least 100 to 200 trade samples across diverse market regimes: Bull Trends, Bear Trends, High Volatility Spikes, and Low Volatility Summer Ranges. Beware of Overfitting (curve-fitting) and Hindsight Bias.",
    "eli10Summary": "Before an aerospace company builds a real airplane, they test the design in a wind tunnel simulation for 1,000 hours. Backtesting is your trading wind tunnel.",
    "whatYouWillLearn": "Conduct manual bar-by-bar chart replays, gather statistically robust sample sizes, test across multiple market regimes, and avoid hindsight bias.",
    "whyItMatters": "Testing a strategy over 5 trades from last week is statistically meaningless noise. You need 100+ trades to verify true edge.",
    "beforeYouStart": "During backtesting, conceal future candles using chart replay to simulate the real-time pressure of incomplete information.",
    "realLifeExample": {
      "headline": "The 10-Year Backtest Discovery of the Trendline Breakout",
      "story": "A trader backtested a breakout strategy over 500 trades across 2014 to 2024. They discovered that while the strategy made huge profits in 2017 and 2020 (trending bull markets), it lost 18% in 2018 (choppy sideways range). By adding a 200 EMA trend filter, they eliminated 80% of the range losses.",
      "icon": "crosshair"
    },
    "simpleExplanation": [
      "Sample Size Significance: Minimum 100-200 trades required to achieve statistical confidence.",
      "Market Regime Diversity: Test across Trending Bull, Trending Bear, High-Volatility, and Sideways Range regimes.",
      "Curve-Fitting (Overfitting): Adding too many artificial parameters to match past data that fails in the future.",
      "Bar-by-Bar Replay: Simulating execution candle-by-candle with future candles hidden."
    ],
    "visualExample": {
      "title": "The 4 Major Market Regimes Every Strategy Must Survive",
      "description": "1. Bull Trend (High Momentum) | 2. Bear Trend (Rapid Panic) | 3. High Volatility Range | 4. Low Volatility Consolidation.",
      "diagramType": "TREND"
    },
    "stepByStep": [
      "Step 1: Define the exact playbook rules to be backtested (no discretionary rule changes allowed).",
      "Step 2: Open historical chart data from 2 to 3 years ago and activate Bar Replay (hide future candles).",
      "Step 3: Advance candle by candle. When your exact setup appears, log entry, stop, and target in a spreadsheet.",
      "Step 4: Continue until you have logged at least 150 trades. Compute Win Rate, Profit Factor, and Max Drawdown."
    ],
    "tryItYourself": {
      "instruction": "You backtest a strategy over 15 trades from yesterday and achieve an 80% win rate. Can you conclude that this strategy is proven and ready for massive capital?",
      "options": [
        {
          "id": "A",
          "label": "No: 15 trades is a statistically insignificant sample size; it could easily be pure short-term random luck",
          "isCorrect": true,
          "feedback": "Correct! Statistical confidence requires at least 100 to 200 trades across diverse market environments."
        },
        {
          "id": "B",
          "label": "Yes: 80% win rate is definitive proof of an infallible trading algorithm",
          "isCorrect": false,
          "feedback": "Incorrect. Small sample sizes are notoriously deceptive."
        },
        {
          "id": "C",
          "label": "Yes: Because yesterday's market represents all future market history",
          "isCorrect": false,
          "feedback": "Incorrect. One day's regime cannot represent 10 years of market behavior."
        },
        {
          "id": "D",
          "label": "Ask a social media influencer for approval instead",
          "isCorrect": false,
          "feedback": "Incorrect. Rely on empirical data."
        }
      ]
    },
    "quickQuestion": {
      "question": "What is 'Curve-Fitting' (Overfitting) in strategy backtesting?",
      "options": [
        {
          "text": "Adding excessive specific rules and indicators until the strategy fits historical noise perfectly, but fails completely on new live market data",
          "correct": true,
          "explanation": "Overfitted models memorize past noise instead of capturing fundamental market auction truths."
        },
        {
          "text": "Drawing curved trendlines instead of straight lines",
          "correct": false,
          "explanation": "Incorrect. Curve-fitting is a statistical flaw."
        },
        {
          "text": "Exercising at the gym before opening the trading terminal",
          "correct": false,
          "explanation": "Incorrect."
        },
        {
          "text": "Fitting order blocks into round candlestick bodies",
          "correct": false,
          "explanation": "Incorrect."
        }
      ]
    },
    "commonMistake": {
      "mistakeTitle": "Peeking at Future Candles During Manual Backtesting",
      "description": "Subconsciously scrolling the chart forward before deciding whether to take the trade, skewing backtest results with hindsight bias.",
      "fixAdvice": "Use strict hidden-candle replay tools (like LPU TradeLearn Chart Training) so you cannot see future price action."
    },
    "miniChallenge": {
      "scenario": "Your 200-trade backtest reveals: Win Rate 38%, Average Win +2.8R, Average Loss \u22121.0R, Maximum Drawdown \u22128R.",
      "question": "What does this statistical profile indicate?",
      "choices": [
        {
          "text": "A highly profitable, robust trading system with positive expectancy that survived multi-year market cycles",
          "correct": true,
          "feedback": "Correct! Despite a sub-40% win rate, the strong R-multiples and manageable \u22128R drawdown indicate institutional viability."
        },
        {
          "text": "A failure because win rate is under 50%",
          "correct": false,
          "feedback": "Incorrect. Asymmetric payout creates strong positive expectancy."
        },
        {
          "text": "An illegal trading system that must be reported to the exchange",
          "correct": false,
          "feedback": "Incorrect. Statistical backtesting is standard financial engineering."
        },
        {
          "text": "A system that should be discarded immediately",
          "correct": false,
          "feedback": "Incorrect. The metrics indicate strong edge."
        }
      ]
    },
    "explainItBack": {
      "prompt": "Why must backtesting include periods of sideways range-bound market action?",
      "options": [
        {
          "text": "Because markets spend approximately 70% of their time consolidating; a strategy that only works in vertical bull trends will suffer massive capital bleed during normal range environments.",
          "isBest": true,
          "comment": "Crucial market reality. Trend-following strategies must prove they survive choppy ranges."
        },
        {
          "text": "Because sideways markets are the only time SEBI allows backtesting.",
          "isBest": false,
          "comment": "Incorrect. SEBI does not govern backtest timeframes."
        },
        {
          "text": "Because sideways markets make indicators look prettier.",
          "isBest": false,
          "comment": "Incorrect."
        }
      ]
    },
    "summaryPoints": [
      "Never trade real capital without backtesting 100+ trades.",
      "Test across Bull, Bear, Choppy, and Volatile market regimes.",
      "Use Bar Replay to eliminate hindsight bias and simulate real-time decision pressure.",
      "Avoid curve-fitting: simple, robust structural rules outperform over-optimized complex systems."
    ],
    "masteryCheck": {
      "question": "What is the primary danger of having too many indicator parameters in a trading strategy?",
      "options": [
        {
          "text": "Overfitting: The system becomes tailored to past random noise and fails on unseen future data",
          "correct": true
        },
        {
          "text": "The computer monitor screen will run out of color pixels",
          "correct": false
        },
        {
          "text": "Broker commissions double automatically",
          "correct": false
        },
        {
          "text": "Indicator companies will sue you for copyright infringement",
          "correct": false
        }
      ],
      "practicalTask": "Use the Chart Training Simulator in LPU TradeLearn to complete 10 blind hidden-candle scenarios and log your decision accuracy."
    },
    "nextStep": {
      "title": "Module 6-3: Position Scaling & Trade Management",
      "description": "Extract maximum R-multiples when high-conviction trends develop using trailing stops and scaling."
    },
    "basePrice": 22400,
    "chartZoneLabel": "Historical Backtest Replay Zone",
    "swings": [
      {
        "candleIndex": 4,
        "type": "HL",
        "label": "Historical Replay Signal (22,360)",
        "price": 22360,
        "explanation": "Blind hidden candle test completed with positive R-multiple.",
        "hint": "Backtest execution point."
      }
    ]
  },
  "m6-3": {
    "id": "m6-3",
    "title": "Position Scaling, Trailing Stops, & Profit Optimization",
    "subtitle": "Extracting maximum R-multiples when high-conviction trends develop",
    "conceptWord": "SCALING_TRADE_MGMT",
    "simpleMeaning": "Advanced trade management techniques: scaling in (pyramiding), partial profit-taking, and structural trailing stops.",
    "coreConceptSummary": "Amateur traders exit entire positions at the first sign of green profit, missing out on massive multi-day runners. Professional operators utilize dynamic trade management: Taking partial profits (e.g. 50% of position at +2R) to de-risk the trade, moving Stop Loss to Breakeven, and trailing the remaining 50% behind key Higher Lows or the 20 EMA to capture explosive +5R to +10R runner trades.",
    "eli10Summary": "If you plant a fruit tree, you don't chop the tree down as soon as the first apple appears. You pick a few apples to enjoy, and let the rest of the tree keep growing.",
    "whatYouWillLearn": "Master scaling out (partial profit taking), scaling in (adding to winners / pyramiding), and structural trailing stop mechanics.",
    "whyItMatters": "Never add to a losing position (averaging down). Professional scaling ONLY adds to winning positions that are already in profit.",
    "beforeYouStart": "Moving a stop loss to breakeven too early chokes normal market breathing room and causes premature stop-outs.",
    "realLifeExample": {
      "headline": "The 1:8 R-Multiple Runner on NIFTY Trending Day",
      "story": "On Budget Day, NIFTY started an explosive trend. An elite trader bought 100 shares at 22,000 (risk 40 points). At +2R (22,080), they sold 50 shares, locked in profit, moved stop to breakeven, and trailed the remaining 50 shares behind 15m Higher Lows all the way to 22,320, generating a massive net +8R trade.",
      "icon": "trending-up"
    },
    "simpleExplanation": [
      "Scaling Out (Partial Exits): Taking 30-50% off at Target 1 (e.g. +2R) eliminates risk and guarantees a green trade.",
      "Trailing Stop Loss: Moving the stop order behind confirmed structural swing pivots as price advances.",
      "Pyramiding (Scaling In): Adding size to winning positions as each subsequent Break of Structure (BOS) confirms.",
      "The Breakeven Rule: Only move stop to breakeven AFTER price has formed a new structural Higher Low in your favor."
    ],
    "visualExample": {
      "title": "Dynamic Trade Management Lifecycle",
      "description": "Entry (+0R / Stop at -1R) -> Reaches +2R -> Take 50% Profit -> Move Stop to Breakeven -> Trail Remaining Behind New Pivots -> Exit Runner at +6R.",
      "diagramType": "HELMET_EXIT"
    },
    "stepByStep": [
      "Step 1: Enter position with standard 1% risk and defined invalidation stop.",
      "Step 2: At structural Target 1 (e.g., prior swing high / +2R), close 50% of the position.",
      "Step 3: Move the stop loss on the remaining 50% to entry breakeven.",
      "Step 4: Trail the remaining position behind each subsequent 15m swing low until stopped out by a market structure break."
    ],
    "tryItYourself": {
      "instruction": "You are long 100 shares of a stock at \u20b91,000 with stop loss at \u20b9980 (Risk = \u20b920 per share). Price rallies to \u20b91,040 (+2R). What is the optimal scaling-out procedure?",
      "options": [
        {
          "id": "A",
          "label": "Sell 50 shares to lock in +\u20b92,000 profit, move stop on remaining 50 shares to \u20b91,000 (breakeven), and trail the runner",
          "isCorrect": true,
          "feedback": "Correct! You have guaranteed a risk-free trade while retaining exposure for massive trend continuation."
        },
        {
          "id": "B",
          "label": "Sell all 100 shares immediately and celebrate",
          "isCorrect": false,
          "feedback": "Incorrect. Full early exits prevent capturing +5R or +10R trend runners."
        },
        {
          "id": "C",
          "label": "Double your position size at \u20b91,040 and remove your stop loss completely",
          "isCorrect": false,
          "feedback": "Incorrect. Removing stop losses is reckless."
        },
        {
          "id": "D",
          "label": "Move stop loss down to \u20b9950 to give it more room",
          "isCorrect": false,
          "feedback": "Incorrect. Widening stop loss on winners makes no sense."
        }
      ]
    },
    "quickQuestion": {
      "question": "What is 'Averaging Down' and why do professional trading desks strictly forbid it?",
      "options": [
        {
          "text": "Adding more shares to a losing position as price drops; it exposes the account to geometric risk and frequently leads to catastrophic account wipeout",
          "correct": true,
          "explanation": "Averaging down is fighting the market's verdict. If a trade is losing, the thesis is wrong\u2014never add more money to failure."
        },
        {
          "text": "Averaging down is when a broker reduces their commission fees",
          "correct": false,
          "explanation": "Incorrect. It is a dangerous retail trading mistake."
        },
        {
          "text": "Averaging down is calculating the average volume of the exchange",
          "correct": false,
          "explanation": "Incorrect."
        },
        {
          "text": "Averaging down is an automated algorithm that guarantees 100% profits",
          "correct": false,
          "explanation": "Incorrect."
        }
      ]
    },
    "commonMistake": {
      "mistakeTitle": "Moving Stop Loss to Breakeven Prematurely",
      "description": "Moving stop to breakeven after price moves up only 3 ticks, resulting in getting stopped out on standard intra-candle noise before the real trend begins.",
      "fixAdvice": "Only move stop to breakeven after price has decisively broken structure and formed a confirmed new Higher Low."
    },
    "miniChallenge": {
      "scenario": "You are trailing a long position behind 15-minute Higher Lows in an uptrend. Price rallies from 22,200 to 22,500.",
      "question": "When should you finally close the remaining runner position?",
      "choices": [
        {
          "text": "When a 15-minute candle decisively closes below the last confirmed structural Higher Low",
          "correct": true,
          "feedback": "Correct! Let market structure tell you when the trend has ended, rather than guessing arbitrary tops."
        },
        {
          "text": "As soon as you see a single red candle",
          "correct": false,
          "feedback": "Incorrect. Pullbacks are normal; wait for structural violation."
        },
        {
          "text": "When your horoscope advises caution",
          "correct": false,
          "feedback": "Incorrect. Rely strictly on market structure."
        },
        {
          "text": "At exactly 12:00 PM regardless of price action",
          "correct": false,
          "feedback": "Incorrect."
        }
      ]
    },
    "explainItBack": {
      "prompt": "Why does capturing occasional +5R to +10R 'Home Run' trades fundamentally transform a trader's annual P&L?",
      "options": [
        {
          "text": "A single +10R trade pays for 10 full losing trades, exponentially boosting annual expectancy and allowing the trader to thrive even with modest win rates.",
          "isBest": true,
          "comment": "The mathematical secret of legendary trend followers (Richard Dennis, Ed Seykota)."
        },
        {
          "text": "Because +10R trades automatically exempt the trader from paying brokerage fees for the rest of the year.",
          "isBest": false,
          "comment": "Incorrect."
        },
        {
          "text": "Because +10R trades can be converted into company equity shares.",
          "isBest": false,
          "comment": "Incorrect."
        }
      ]
    },
    "summaryPoints": [
      "Never add to a losing trade: add only to winning positions (pyramiding).",
      "Scale out partial profits at key targets to create risk-free trades.",
      "Trail stop losses behind confirmed structural swing points, not arbitrary dollar amounts.",
      "Let your winners run: capturing +5R to +10R runners drives outsized long-term wealth."
    ],
    "masteryCheck": {
      "question": "When pyramiding (scaling in) to an existing winning trade, what must happen to the stop loss on the entire combined position?",
      "options": [
        {
          "text": "The stop loss must be trailed up so the total combined risk remains <= 1% of account capital",
          "correct": true
        },
        {
          "text": "The stop loss must be eliminated completely",
          "correct": false
        },
        {
          "text": "The stop loss must be placed at zero",
          "correct": false
        },
        {
          "text": "The stop loss must be moved to the lowest price of the year",
          "correct": false
        }
      ],
      "practicalTask": "Execute a simulated trade where you take 50% profit at +2R and trail the remaining position behind key swing pivots until stopped out."
    },
    "nextStep": {
      "title": "Graduation: Master Trader Status",
      "description": "You have mastered the complete 21-module institutional trading curriculum. Continue executing with discipline in the Live Simulator!"
    },
    "basePrice": 22400,
    "chartZoneLabel": "Trailing Stop Structural Management",
    "swings": [
      {
        "candleIndex": 3,
        "type": "HL",
        "label": "Entry (22,350) | Initial Stop (22,320)",
        "price": 22350,
        "explanation": "Initial risk 30 pts.",
        "hint": "Entry anchor."
      },
      {
        "candleIndex": 6,
        "type": "HH",
        "label": "Target 1 Hit (22,410 | +2R) -> 50% Sold",
        "price": 22410,
        "explanation": "50% position closed; stop moved to breakeven (22,350).",
        "hint": "De-risked runner."
      },
      {
        "candleIndex": 10,
        "type": "HH",
        "label": "Runner Exit (22,530 | +6R Trailed)",
        "price": 22530,
        "explanation": "Remaining runner closed on structural breakdown.",
        "hint": "+6R Runner achieved."
      }
    ]
  }
};

export function getComprehensiveModuleContent(moduleId: string): SimpleModuleContent | undefined {
  return COMPREHENSIVE_MODULES[moduleId];
}

export const ALL_CURRICULUM_MODULE_IDS = Object.keys(COMPREHENSIVE_MODULES);

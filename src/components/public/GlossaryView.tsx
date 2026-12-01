import React, { useState, useMemo } from 'react';
import { 
  Search, 
  BookOpen, 
  Tag, 
  ArrowRight, 
  ExternalLink, 
  Languages, 
  HelpCircle, 
  Sparkles, 
  CheckCircle2, 
  AlertTriangle,
  Lightbulb,
  Shield,
  Layers,
  TrendingUp,
  Sliders,
  X
} from 'lucide-react';

export interface GlossaryTerm {
  term: string;
  hindiTerm: string;
  category: 
    | 'Market Mechanics' 
    | 'Order Types' 
    | 'Technicals & Indicators' 
    | 'Candlestick & Chart Patterns'
    | 'Risk Management' 
    | 'Fundamental Analysis'
    | 'Derivatives & Options'
    | 'Indian Market Structure';
  definition: string;
  hindiDefinition: string;
  example: string;
  hindiExample: string;
  formula?: string;
  keyTakeaway?: string;
}

export const GLOSSARY_TERMS: GlossaryTerm[] = [
  {
    term: 'Last Traded Price (LTP)',
    hindiTerm: 'अंतिम व्यापार मूल्य (LTP)',
    category: 'Market Mechanics',
    definition: 'The most recent price at which an executed transaction occurred on the exchange matching engine.',
    hindiDefinition: 'एक्सचेंज मैचिंग इंजन पर खरीदार और विक्रेता के बीच निष्पादित सबसे हालिया लेनदेन मूल्य।',
    example: 'If Reliance last changed hands between a buyer and seller at ₹2,984.60, the LTP displays as ₹2,984.60.',
    hindiExample: 'यदि रिलायंस का आखिरी सौदा ₹2,984.60 पर हुआ, तो स्क्रीन पर LTP ₹2,984.60 दिखेगा।'
  },
  {
    term: 'Bid-Ask Spread',
    hindiTerm: 'बिड-आस्क स्प्रेड',
    category: 'Market Mechanics',
    definition: 'The difference between the highest price a buyer is willing to pay (Bid) and the lowest price a seller is willing to accept (Ask).',
    hindiDefinition: 'सर्वोच्च मूल्य जो खरीदार देने को तैयार है (Bid) और न्यूनतम मूल्य जो विक्रेता स्वीकार करने को तैयार है (Ask) के बीच का अंतर।',
    example: 'If NIFTY 50 futures quote Bid: ₹24,360.00 and Ask: ₹24,360.50, the spread is ₹0.50.',
    hindiExample: 'यदि निफ्टी फ्यूचर्स का बिड ₹24,360.00 और आस्क ₹24,360.50 है, तो स्प्रेड ₹0.50 होगा।',
    formula: 'Spread = Ask Price - Bid Price'
  },
  {
    term: 'Market Order',
    hindiTerm: 'मार्केट ऑर्डर',
    category: 'Order Types',
    definition: 'An aggressive order instruction sent to the exchange to execute immediately at the best available prevailing market price.',
    hindiDefinition: 'तुरंत निष्पादन के लिए भेजा गया ऑर्डर जो बाजार में उपलब्ध सर्वोत्तम मौजूदा मूल्य पर तुरंत पूरा होता है।',
    example: 'Sending a Market Buy when Ask is ₹100 fills immediately from sellers resting at ₹100 or higher if quantity exceeds top-of-book.',
    hindiExample: 'जब आस्क ₹100 हो तो मार्केट बाय तुरंत ₹100 पर मौजूद विक्रेता से ऑर्डर भर देता है।'
  },
  {
    term: 'Limit Order',
    hindiTerm: 'लिमिट ऑर्डर',
    category: 'Order Types',
    definition: 'A passive order instruction to buy at or below a specified price, or sell at or above a specified price, guaranteeing price control but not immediate execution.',
    hindiDefinition: 'एक तय मूल्य या उससे बेहतर भाव पर खरीदने या बेचने का ऑर्डर। इसमें मूल्य की गारंटी होती है पर तुरंत निष्पादन की नहीं।',
    example: 'Submitting a Limit Buy at ₹98 when LTP is ₹100 rests in the order book until market sellers drop to ₹98.',
    hindiExample: 'जब शेयर ₹100 का हो तो ₹98 पर लिमिट बाय लगाने से ऑर्डर बुक में प्रतीक्षा करता है जब तक भाव ₹98 न आ जाए।'
  },
  {
    term: 'Stop-Loss (SL) Order',
    hindiTerm: 'स्टॉप-लॉस (SL) ऑर्डर',
    category: 'Order Types',
    definition: 'A conditional protective order that stays inactive until a predetermined trigger price is reached, at which point it activates to exit a position and cap maximum loss.',
    hindiDefinition: 'एक सुरक्षात्मक ऑर्डर जो पूर्व-निर्धारित ट्रिगर मूल्य तक पहुंचने पर सक्रिय होता है ताकि नुकसान को सीमित किया जा सके।',
    example: 'Buying shares at ₹500 with a Stop-Loss trigger at ₹480 ensures an automatic exit if the market drops to ₹480, risking at most ₹20/share.',
    hindiExample: '₹500 पर खरीदे शेयर के लिए ₹480 पर स्टॉप-लॉस लगाने से नुकसान प्रति शेयर ₹20 पर सीमित हो जाता है।',
    keyTakeaway: 'For Longs: SL < Entry. For Shorts: SL > Entry.'
  },
  {
    term: 'Stop-Loss Trigger vs Limit Price',
    hindiTerm: 'स्टॉप-लॉस ट्रिगर बनाम लिमिट मूल्य',
    category: 'Order Types',
    definition: 'The Trigger Price activates the order onto the exchange; the Limit Price is the lowest/highest acceptable fill price once triggered.',
    hindiDefinition: 'ट्रिगर मूल्य ऑर्डर को एक्सचेंज में सक्रिय करता है, जबकि लिमिट मूल्य वह न्यूनतम/अधिकतम भाव है जिस पर आप सौदा पूरा करना चाहते हैं।',
    example: 'Trigger: ₹482.00, Limit: ₹480.00. Once price hits ₹482, your order enters the book with a ₹480 floor.',
    hindiExample: 'ट्रिगर ₹482 और लिमिट ₹480: भाव ₹482 छूते ही ₹480 की लिमिट के साथ ऑर्डर एक्सचेंज में दर्ज हो जाता है।'
  },
  {
    term: 'Take-Profit (Target) Order',
    hindiTerm: 'टेक-प्रॉफिट (टारगेट) ऑर्डर',
    category: 'Order Types',
    definition: 'A pre-set exit order that automatically locks in profits when the security reaches your predetermined upside target price.',
    hindiDefinition: 'एक पूर्व-निर्धारित निकास ऑर्डर जो भाव आपके लक्ष्य तक पहुँचने पर स्वतः लाभ सुरक्षित कर देता है।',
    example: 'Entering a long position at ₹1,000 with a Target of ₹1,060 closes the trade for a ₹60/share profit upon hitting ₹1,060.',
    hindiExample: '₹1,000 पर खरीदकर ₹1,060 पर टारगेट सेट करने से भाव ₹1,060 आते ही ₹60 प्रति शेयर का मुनाफा बुक हो जाता है।'
  },
  {
    term: 'Trailing Stop-Loss',
    hindiTerm: 'ट्रेलिंग स्टॉप-लॉस',
    category: 'Order Types',
    definition: 'A dynamic stop-loss order that adjusts automatically in your favor as market price rises, locking in accrued unrealized profit while still providing downside protection.',
    hindiDefinition: 'एक गतिशील स्टॉप-लॉस जो बाजार भाव अनुकूल दिशा में बढ़ने पर स्वतः ऊपर खिसक जाता है और बने हुए मुनाफे को लॉक करता है।',
    example: 'Buying at ₹200 with ₹10 trail: when price climbs to ₹230, your stop moves up from ₹190 to ₹220.',
    hindiExample: '₹200 पर ₹10 ट्रेल के साथ खरीद: जब भाव ₹230 होगा तो स्टॉप-लॉस ₹190 से बढ़कर ₹220 हो जाएगा।'
  },
  {
    term: 'Risk-to-Reward Ratio (R:R)',
    hindiTerm: 'जोखिम-इनाम अनुपात (R:R)',
    category: 'Risk Management',
    definition: 'The mathematical ratio between the potential loss if Stop-Loss is hit and the potential gain if Target is achieved.',
    hindiDefinition: 'स्टॉप-लॉस हिट होने पर होने वाले संभावित नुकसान और टारगेट मिलने पर मिलने वाले संभावित लाभ का गणितीय अनुपात।',
    example: 'Risking ₹10 per share with an SL at ₹490 on a ₹500 entry to capture a ₹30 profit at ₹530 provides a 1:3 R:R.',
    hindiExample: '₹500 पर ₹490 का स्टॉप-लॉस (₹10 जोखिम) और ₹530 का टारगेट (₹30 लाभ) = 1:3 जोखिम-इनाम अनुपात।',
    formula: 'R:R = (Target Price - Entry Price) ÷ (Entry Price - Stop Loss)'
  },
  {
    term: 'Position Sizing (1% Rule)',
    hindiTerm: 'पोजीशन साइजिंग (1% नियम)',
    category: 'Risk Management',
    definition: 'The practice of calculating quantity so that the total financial loss on any single trade hitting Stop-Loss never exceeds 1% of total portfolio capital.',
    hindiDefinition: 'प्रत्येक ट्रेड में मात्रा इस तरह तय करना कि स्टॉप-लॉस हिट होने पर कुल पूंजी के 1% से अधिक का नुकसान न हो।',
    example: 'On a ₹100,000 account, 1% risk is ₹1,000. If entry is ₹500 and SL is ₹480 (₹20 risk/share), quantity = 1000 ÷ 20 = 50 shares.',
    hindiExample: '₹1,00,000 की पूंजी पर 1% यानी ₹1,000 का जोखिम। यदि प्रति शेयर जोखिम ₹20 है, तो मात्रा = 1000 ÷ 20 = 50 शेयर।',
    formula: 'Quantity = (Account Capital × Risk %) ÷ (Entry Price - Stop Loss)'
  },
  {
    term: 'Maximum Drawdown',
    hindiTerm: 'अधिकतम ड्रॉडाउन (Max Drawdown)',
    category: 'Risk Management',
    definition: 'The maximum observed loss from a historical portfolio peak to a subsequent trough, before a new peak is attained.',
    hindiDefinition: 'किसी पोर्टफोलियो के उच्चतम स्तर (Peak) से न्यूनतम स्तर (Trough) तक की सबसे बड़ी ऐतिहासिक गिरावट।',
    example: 'If your account grows to ₹150,000 and then drops to ₹120,000 before recovering, your drawdown is ₹30,000 (20%).',
    hindiExample: 'यदि आपका खाता ₹1,50,000 से गिरकर ₹1,20,000 हो जाता है, तो ड्रॉडाउन ₹30,000 (20%) कहलाता है।'
  },
  {
    term: 'Candlestick (OHLC)',
    hindiTerm: 'कैंडलस्टिक (OHLC)',
    category: 'Candlestick & Chart Patterns',
    definition: 'A visual chart element displaying Open, High, Low, and Close prices for a specific time period (e.g. 5m, 1h, 1D).',
    hindiDefinition: 'एक समय सीमा (जैसे 5 मिनट या 1 दिन) के ओपन, हाई, लो और क्लोज भाव को दर्शाने वाला दृश्य चार्ट तत्व।',
    example: 'Green candle = Close > Open (buyers dominated); Red candle = Close < Open (sellers dominated).',
    hindiExample: 'हरी कैंडल = क्लोज > ओपन (खरीदार मजबूत); लाल कैंडल = क्लोज < ओपन (बिकवाल मजबूत)।'
  },
  {
    term: 'Hammer Candlestick',
    hindiTerm: 'हैमर कैंडलस्टिक',
    category: 'Candlestick & Chart Patterns',
    definition: 'A bullish reversal candlestick with a small real body near the top of the range and a long lower shadow at least twice the length of the body, appearing at the bottom of a downtrend.',
    hindiDefinition: 'डाउनट्रेंड के अंत में बनने वाली एक तेजी सूचक कैंडल जिसका शरीर छोटा और निचला साया (विक) कम से कम दोगुना लंबा होता है।',
    example: 'NIFTY falls for 4 days, then forms a hammer at ₹24,000 support with a 150-point lower wick, signaling rejection of lower prices.',
    hindiExample: 'निफ्टी 4 दिन गिरने के बाद ₹24,000 पर हैमर बनाता है, जो दर्शाता है कि निचले स्तर पर भारी खरीदारी आई है।'
  },
  {
    term: 'Bullish Engulfing Pattern',
    hindiTerm: 'बुलिश एनगल्फिंग पैटर्न',
    category: 'Candlestick & Chart Patterns',
    definition: 'A two-candle reversal pattern where a large green candlestick completely envelops the body of the preceding small red candle, signaling strong buyer takeover.',
    hindiDefinition: 'दो कैंडल का रिवर्सल पैटर्न जिसमें एक बड़ी हरी कैंडल पिछली छोटी लाल कैंडल के शरीर को पूरी तरह ढक लेती है।',
    example: 'Following a decline in Tata Motors, Day 2 opens lower but rallies aggressively to close above Day 1 open.',
    hindiExample: 'टाटा मोटर्स में गिरावट के बाद, दूसरे दिन की हरी कैंडल पहले दिन की लाल कैंडल को पूरी तरह निगल जाती है।'
  },
  {
    term: 'Doji',
    hindiTerm: 'डोजी (Doji)',
    category: 'Candlestick & Chart Patterns',
    definition: 'A candlestick where the Open and Close prices are virtually identical, representing market indecision and equilibrium between buyers and sellers.',
    hindiDefinition: 'एक ऐसी कैंडल जिसका ओपन और क्लोज भाव लगभग एक समान होता है, जो खरीदारों और विक्रेताओं के बीच अनिर्णय दर्शाती है।',
    example: 'A Doji forming at all-time highs signals buyer exhaustion and warns of potential consolidation or pullback.',
    hindiExample: 'उच्चतम स्तर पर डोजी बनने से संकेत मिलता है कि खरीदारों की ताकत घट रही है और मुनाफावसूली आ सकती है।'
  },
  {
    term: 'Head and Shoulders Pattern',
    hindiTerm: 'हेड एंड शोल्डर्स पैटर्न',
    category: 'Candlestick & Chart Patterns',
    definition: 'A reliable bearish reversal chart pattern comprising a left shoulder peak, a higher head peak, and a lower right shoulder peak, completing upon neckline breakdown.',
    hindiDefinition: 'एक विश्वसनीय मंदी सूचक चार्ट पैटर्न जिसमें बायाँ कंधा, उससे ऊँचा सिर और फिर दायाँ कंधा बनता है; नेकलाइन टूटने पर यह पूरा होता है।',
    example: 'A stock peaks at ₹520 (shoulder), ₹550 (head), and ₹525 (shoulder); breaking below ₹490 neckline signals continuation downward.',
    hindiExample: 'शेयर ₹520, ₹550 और ₹525 के तीन शिखर बनाता है; ₹490 की नेकलाइन टूटने पर बड़ी मंदी का संकेत मिलता है।'
  },
  {
    term: 'Double Top & Double Bottom',
    hindiTerm: 'डबल टॉप और डबल बॉटम',
    category: 'Candlestick & Chart Patterns',
    definition: 'Double Top is an M-shaped bearish reversal failing twice at resistance; Double Bottom is a W-shaped bullish reversal bouncing twice from support.',
    hindiDefinition: 'डबल टॉप (M आकार) रेजिस्टेंस से दो बार गिरकर मंदी लाता है; डबल बॉटम (W आकार) सपोर्ट से दो बार उठकर तेजी लाता है।',
    example: 'Reliance bouncing twice off ₹2,800 creates a double bottom, confirming strong institutional accumulation at ₹2,800.',
    hindiExample: 'रिलायंस ₹2,800 से दो बार उछलकर डबल बॉटम बनाता है, जिससे ₹2,800 पर मजबूत संस्थागत सपोर्ट की पुष्टि होती है।'
  },
  {
    term: 'Support & Resistance',
    hindiTerm: 'सपोर्ट और रेजिस्टेंस',
    category: 'Technicals & Indicators',
    definition: 'Price zones where concentrated buying demand (support) halts a decline, or concentrated selling supply (resistance) halts an advance.',
    hindiDefinition: 'वे मूल्य स्तर जहाँ खरीदारी की मांग (सपोर्ट) गिरावट को रोकती है, या बिकवाली की आपूर्ति (रेजिस्टेंस) बढ़त को रोकती है।',
    example: 'If NIFTY rebounds from ₹24,000 three times, ₹24,000 is established as major institutional support.',
    hindiExample: 'यदि निफ्टी ₹24,000 से तीन बार पलटकर ऊपर जाता है, तो ₹24,000 मजबूत सपोर्ट क्षेत्र माना जाता है।'
  },
  {
    term: 'Exponential Moving Average (EMA)',
    hindiTerm: 'एक्सपोनेंशियल मूविंग एवरेज (EMA)',
    category: 'Technicals & Indicators',
    definition: 'A trend-following average that applies greater mathematical weighting to recent prices, making it faster to react to price changes than a Simple Moving Average (SMA).',
    hindiDefinition: 'एक ट्रेंड-फॉलोइंग औसत जो हाल के भावों को अधिक गणितीय महत्व देता है, जिससे यह साधारण मूविंग एवरेज (SMA) से तेज प्रतिक्रिया देता है।',
    example: 'The 20 EMA and 50 EMA are widely tracked as dynamic intraday and swing support levels during strong bull trends.',
    hindiExample: '20 EMA और 50 EMA को मजबूत तेजी के दौर में गतिशील सपोर्ट स्तर के रूप में देखा जाता है।'
  },
  {
    term: 'Volume Weighted Average Price (VWAP)',
    hindiTerm: 'वॉल्यूम वेटेड एवरेज प्राइस (VWAP)',
    category: 'Technicals & Indicators',
    definition: 'The benchmark average trading price of an asset throughout a trading session, weighted by both volume and price. Resets every morning.',
    hindiDefinition: 'पूरे कारोबारी दिन में वॉल्यूम और भाव के आधार पर निकाला गया औसत मूल्य। यह हर सुबह नए सिरे से शुरू होता है।',
    example: 'Institutional algorithmic buyers evaluate VWAP: prices trading above VWAP signify intraday bullish control.',
    hindiExample: 'बड़ी वित्तीय संस्थाएं VWAP देखती हैं: भाव VWAP के ऊपर होना इंट्राडे में तेजी का संकेत माना जाता है।'
  },
  {
    term: 'Relative Strength Index (RSI)',
    hindiTerm: 'रिलेटिव स्ट्रेंथ इंडेक्स (RSI)',
    category: 'Technicals & Indicators',
    definition: 'A momentum oscillator ranging from 0 to 100 that measures the speed and magnitude of recent price changes.',
    hindiDefinition: '0 से 100 के बीच चलने वाला एक मोमेंटम ऑसिलेटर जो हालिया मूल्य परिवर्तनों की गति और तीव्रता को मापता है।',
    example: 'RSI > 70 suggests overbought territory; RSI < 30 indicates oversold conditions. Divergence signals trend fatigue.',
    hindiExample: 'RSI 70 से ऊपर ओवरबॉट और 30 से नीचे ओवरसोल्ड माना जाता है।'
  },
  {
    term: 'NIFTY 50 & SENSEX',
    hindiTerm: 'निफ्टी 50 और सेंसेक्स',
    category: 'Indian Market Structure',
    definition: 'NIFTY 50 represents the 50 largest blue-chip companies listed on the NSE; SENSEX tracks the 30 largest companies on the BSE by free-float market cap.',
    hindiDefinition: 'निफ्टी 50 एनएसई पर सूचीबद्ध 50 शीर्ष कंपनियों का सूचकांक है; सेंसेक्स बीएसई पर 30 सबसे बड़ी कंपनियों को ट्रैक करता है।',
    example: 'If IT and Banking heavyweights rise, NIFTY 50 gains index points regardless of mid-cap movements.',
    hindiExample: 'यदि बैंकिंग और आईटी दिग्गज बढ़ते हैं, तो निफ्टी 50 सूचकांक ऊपर चढ़ता है।'
  },
  {
    term: 'Securities Transaction Tax (STT)',
    hindiTerm: 'प्रतिभूति लेनदेन कर (STT)',
    category: 'Indian Market Structure',
    definition: 'A direct tax levied by the Government of India on transactions executed on domestic stock exchanges.',
    hindiDefinition: 'भारत सरकार द्वारा घरेलू शेयर बाजारों पर होने वाले खरीद-बिक्री सौदों पर लगाया जाने वाला प्रत्यक्ष कर।',
    example: 'Applied at 0.1% on delivery equity purchase and sale, and 0.025% on intraday equity sale turnover.',
    hindiExample: 'डिलीवरी शेयर खरीद-बिक्री पर 0.1% और इंट्राडे बिक्री पर 0.025% का एसटीटी लागू होता है।'
  },
  {
    term: 'Circuit Breakers (Upper / Lower)',
    hindiTerm: 'सर्किट ब्रेकर (अपर / लोअर सर्किट)',
    category: 'Indian Market Structure',
    definition: 'SEBI-mandated price bands (typically 5%, 10%, or 20%) that halt trading if a security experiences extreme one-day price volatility.',
    hindiDefinition: 'सेबी द्वारा निर्धारित मूल्य सीमाएँ (जैसे 5%, 10%, 20%) जो अत्यधिक उतार-चढ़ाव होने पर कारोबार को रोक देती हैं।',
    example: 'A small-cap stock reaching its 10% upper circuit ceasing normal trading because buy orders far exceed any seller at that maximum band.',
    hindiExample: '10% अपर सर्किट लगने पर केवल खरीदार बचते हैं और कोई विक्रेता न होने से सामान्य ट्रेडिंग रुक जाती है।'
  },
  {
    term: 'Price-to-Earnings Ratio (P/E)',
    hindiTerm: 'मूल्य-से-कमाई अनुपात (P/E Ratio)',
    category: 'Fundamental Analysis',
    definition: 'A valuation metric measuring a company\'s current share price relative to its per-share earnings over the past 12 months (TTM).',
    hindiDefinition: 'कंपनी के मौजूदा शेयर भाव और पिछले 12 महीनों की प्रति शेयर कमाई (EPS) का अनुपात, जो वैल्यूएशन बताता है।',
    example: 'A stock trading at ₹500 with EPS of ₹25 has a P/E of 20, meaning investors pay ₹20 for every ₹1 of annual earnings.',
    hindiExample: '₹500 के भाव वाले शेयर की सालाना ईपीएस ₹25 है तो P/E = 20 होगा (यानी ₹1 की कमाई के लिए ₹20 का भाव)।',
    formula: 'P/E = Market Price per Share ÷ Earnings Per Share (EPS)'
  },
  {
    term: 'Return on Equity (ROE)',
    hindiTerm: 'इक्विटी पर रिटर्न (ROE)',
    category: 'Fundamental Analysis',
    definition: 'A financial profitability ratio measuring how effectively management uses shareholder equity capital to generate net profit.',
    hindiDefinition: 'कंपनी प्रबंधन शेयरधारकों की पूंजी का उपयोग करके कितनी कुशलता से शुद्ध लाभ कमाता है, उसका प्रतिशत माप।',
    example: 'A company with ₹100 Cr equity generating ₹20 Cr net profit achieves an impressive 20% ROE.',
    hindiExample: '₹100 करोड़ की शेयर पूंजी पर ₹20 करोड़ का शुद्ध लाभ कमाने वाली कंपनी का ROE 20% होगा।',
    formula: 'ROE = (Net Annual Income ÷ Shareholders\' Equity) × 100'
  },
  {
    term: 'Debt-to-Equity Ratio (D/E)',
    hindiTerm: 'ऋण-इक्विटी अनुपात (D/E Ratio)',
    category: 'Fundamental Analysis',
    definition: 'A leverage ratio comparing total debt obligations to total shareholder equity, evaluating insolvency risk.',
    hindiDefinition: 'कंपनी के कुल कर्ज और शेयरधारकों की कुल पूंजी का अनुपात, जो वित्तीय जोखिम का आकलन करता है।',
    example: 'A D/E below 0.5 indicates conservative financial leverage; D/E above 2.0 indicates high financial risk.',
    hindiExample: '0.5 से कम D/E कम कर्ज दर्शाता है, जबकि 2.0 से अधिक भारी वित्तीय जोखिम का संकेत देता है।',
    formula: 'Debt-to-Equity = Total Debt ÷ Total Shareholders\' Equity'
  },
  {
    term: 'Call Option (CE)',
    hindiTerm: 'कॉल ऑप्शन (CE)',
    category: 'Derivatives & Options',
    definition: 'A financial contract granting the buyer the right, but not the obligation, to buy an underlying asset at a specified strike price on or before expiry.',
    hindiDefinition: 'एक ऐसा अनुबंध जो खरीदार को तय तिथि पर या उससे पहले एक निश्चित भाव पर शेयर या इंडेक्स खरीदने का अधिकार देता है।',
    example: 'Buying a NIFTY 24,500 Call for ₹120 profits if NIFTY rallies well past ₹24,620 before weekly expiry.',
    hindiExample: 'निफ्टी 24,500 की कॉल ₹120 में खरीदने पर यदि निफ्टी ₹24,620 के ऊपर जाता है तो शुद्ध लाभ होता है।'
  },
  {
    term: 'Put Option (PE)',
    hindiTerm: 'पुट ऑप्शन (PE)',
    category: 'Derivatives & Options',
    definition: 'A financial contract giving the buyer the right, but not the obligation, to sell an underlying asset at a specified strike price on or before expiry.',
    hindiDefinition: 'एक अनुबंध जो खरीदार को तय तिथि से पहले एक निश्चित भाव पर शेयर या इंडेक्स बेचने का अधिकार देता है (मंदी में लाभ)।',
    example: 'Buying a NIFTY 24,000 Put serves as portfolio insurance or a bearish speculation if markets tumble.',
    hindiExample: 'मार्केट में गिरावट आने पर पोर्टफोलियो को सुरक्षित रखने या मुनाफा कमाने के लिए पुट ऑप्शन खरीदा जाता है।'
  },
  {
    term: 'Option Greeks (Delta, Theta, Gamma, Vega)',
    hindiTerm: 'ऑप्शन ग्रीक्स (डेल्टा, थीटा, गामा, वेगा)',
    category: 'Derivatives & Options',
    definition: 'Mathematical risk dimensions measuring how an option price changes relative to underlying price (Delta), time decay (Theta), acceleration (Gamma), and volatility (Vega).',
    hindiDefinition: 'ऑप्शन मूल्य पर पड़ने वाले प्रभावों के गणितीय माप: अंतर्निहित भाव का असर (डेल्टा), समय की कमी (थीटा), और अस्थिरता (वेगा)।',
    example: 'Theta decay works against option buyers every passing day, eroding option premium even if stock price stays flat.',
    hindiExample: 'थीटा के कारण समय बीतने के साथ ऑप्शन का प्रीमियम घटता जाता है, चाहे शेयर का भाव स्थिर ही क्यों न रहे।'
  },
  {
    term: 'Paper Trading',
    hindiTerm: 'पेपर ट्रेडिंग (आभासी अभ्यास)',
    category: 'Market Mechanics',
    definition: 'Simulated trading with virtual capital and live/delayed market data to develop discipline, test execution rules, and refine risk models risk-free.',
    hindiDefinition: 'वास्तविक बाजार भाव पर बिना असली पैसे लगाए आभासी पूंजी से ट्रेडिंग का अभ्यास करना।',
    example: 'LPU TradeLearn credits ₹100,000 virtual capital to allow students to learn order entry, SL triggers, and position sizing without financial danger.',
    hindiExample: 'LPU TradeLearn छात्रों को बिना किसी वित्तीय जोखिम के सीखने के लिए ₹1,00,000 की आभासी पूंजी प्रदान करता है।'
  }
];

interface AssistantTopic {
  id: string;
  title: string;
  hindiTitle: string;
  category: string;
  summary: string;
  hindiSummary: string;
  coreRule: string;
  visualSnippet: string;
  commonPitfall: string;
  hindiPitfall: string;
}

const ASSISTANT_TOPICS: AssistantTopic[] = [
  {
    id: 'sl-gap-mechanics',
    title: 'Stop-Loss Triggers & Gap Fills',
    hindiTitle: 'स्टॉप-लॉस ट्रिगर और गैप फिल यांत्रिकी',
    category: 'Order Execution',
    summary: 'A Stop-Loss order does NOT freeze the market at your exact trigger price. If an instrument gaps down overnight or during high volatility, your order executes at the prevailing market price.',
    hindiSummary: 'स्टॉप-लॉस ऑर्डर ठीक आपके ट्रिगर भाव पर रुकने की गारंटी नहीं देता। यदि बाजार गैप-डाउन खुलता है, तो ऑर्डर अगले उपलब्ध बाजार भाव पर निष्पादित होता है।',
    coreRule: 'Long Position: SL Trigger is valid when Stop < Entry. If market gaps to ₹470 past your ₹480 SL, fill occurs at ₹470 (slippage of ₹10).',
    visualSnippet: 'Entry: ₹500 ──► Trigger: ₹480 (Crossed) ──► Fill: Market Price (e.g. ₹478-₹480)',
    commonPitfall: 'Assuming SL guarantees exact rupee loss even during overnight gap openings.',
    hindiPitfall: 'यह मानना कि रात भर के गैप-डाउन में भी स्टॉप-लॉस ठीक उसी पैसे पर कटेगा।'
  },
  {
    id: 'one-percent-rule',
    title: 'Calculating Position Size with 1% Risk',
    hindiTitle: '1% जोखिम के साथ पोजीशन साइजिंग की गणना',
    category: 'Risk Management',
    summary: 'Never decide your quantity by "how much cash I have in my wallet". Instead, size your shares by dividing your max allowable loss (1% of total capital) by your stop-loss distance.',
    hindiSummary: 'कभी भी पूरी पूंजी लगाकर शेयर न खरीदें। बल्कि अपने अधिकतम स्वीकार्य नुकसान (कुल पूंजी का 1%) को स्टॉप-लॉस की दूरी से विभाजित करके मात्रा तय करें।',
    coreRule: 'Quantity = (Account Capital × 0.01) ÷ |Entry Price - Stop Loss Price|',
    visualSnippet: '₹100k Account ──► ₹1,000 Max Risk ──► Stop distance ₹20 ──► Buy Exactly 50 Shares',
    commonPitfall: 'Buying max allowable margin quantity and getting margin-called on a minor 2% intraday pullback.',
    hindiPitfall: 'पूरी पूंजी और मार्जिन लगाकर भारी मात्रा खरीद लेना और 2% गिरावट में ही खाता खाली हो जाना।'
  },
  {
    id: 'hammer-vs-hanging-man',
    title: 'Hammer vs Hanging Man Identification',
    hindiTitle: 'हैमर बनाम हैंगिंग मैन पहचान',
    category: 'Candlestick Analysis',
    summary: 'Both candles look identical: small upper body and a long lower shadow (2x body size). What differentiates them is the PRIOR TREND.',
    hindiSummary: 'दोनों कैंडल दिखने में एक जैसी होती हैं (छोटा शरीर और लंबा निचला साया)। अंतर केवल पहले से चल रहे ट्रेंड का होता है।',
    coreRule: 'After Downtrend = HAMMER (Bullish Reversal). After Uptrend = HANGING MAN (Bearish Reversal Warning).',
    visualSnippet: 'Downtrend ──► [Small Body + Long Lower Wick] ──► Hammer (Demand Step-in)',
    commonPitfall: 'Calling a candle a hammer when it appears at the top of an extended rally.',
    hindiPitfall: 'रैली के शीर्ष पर बनने वाली कैंडल को हैमर मानकर खरीद लेना (जबकि वह हैंगिंग मैन मंदी का संकेत है)।'
  },
  {
    id: 'rsi-divergence',
    title: 'Detecting RSI Momentum Divergence',
    hindiTitle: 'RSI मोमेंटम डाइवर्जेंस की पहचान',
    category: 'Technical Indicators',
    summary: 'Divergence occurs when price makes a higher high or lower low, but the RSI oscillator fails to confirm it, signaling underlying momentum exhaustion.',
    hindiSummary: 'डाइवर्जेंस तब होता है जब भाव नया हाई या लो बनाता है, लेकिन RSI उसका समर्थन नहीं करता। यह ट्रेंड के थकने का स्पष्ट संकेत है।',
    coreRule: 'Bearish Divergence: Price makes Higher High while RSI makes Lower High. Bullish Divergence: Price makes Lower Low while RSI makes Higher Low.',
    visualSnippet: 'Price: ₹100 ──► ₹120 (Higher High) | RSI: 74 ──► 65 (Lower High) ──► Reversal Watch',
    commonPitfall: 'Shorting immediately on overbought RSI (RSI > 70) during a powerful institutional trend.',
    hindiPitfall: 'मजबूत ट्रेंड में केवल RSI के 70 पार होने पर तुरंत शॉर्ट कर देना (मजबूत ट्रेंड में RSI 85 तक बना रह सकता है)।'
  },
  {
    id: 'support-resistance-flip',
    title: 'Support and Resistance Role Reversal',
    hindiTitle: 'सपोर्ट और रेजिस्टेंस रोल रिवर्सल (फ्लिप)',
    category: 'Price Action',
    summary: 'Once a strong resistance ceiling is decisively broken with volume, it flips and turns into a new floor of support upon retest.',
    hindiSummary: 'जब कोई मजबूत रेजिस्टेंस भारी वॉल्यूम के साथ टूटता है, तो रीटेस्ट के समय वही स्तर नया सपोर्ट बन जाता है।',
    coreRule: 'Old Resistance = New Support. Old Support = New Resistance. Wait for the retest before entering.',
    visualSnippet: 'Resistance ₹500 ──► Breakout to ₹520 ──► Pullback to ₹500 (Holds as Support) ──► Rally to ₹550',
    commonPitfall: 'Buying at the peak of the breakout candle without waiting for a retest or consolidation.',
    hindiPitfall: 'ब्रेकआउट की सबसे ऊंची हरी कैंडल के शीर्ष पर खरीद लेना बिना रीटेस्ट या ठहराव की प्रतीक्षा किए।'
  },
  {
    id: 'options-ce-pe-basics',
    title: 'Call vs Put Options for Beginners',
    hindiTitle: 'कॉल बनाम पुट ऑप्शन: शुरुआती गाइड',
    category: 'Options Basics',
    summary: 'Buying Calls (CE) profits when price climbs sharply. Buying Puts (PE) profits when price drops sharply. Option sellers take the opposite side with limited gain and high risk.',
    hindiSummary: 'कॉल (CE) खरीदने पर तब लाभ होता है जब भाव तेजी से चढ़े। पुट (PE) खरीदने पर तब लाभ होता है जब भाव तेजी से गिरे।',
    coreRule: 'Option buyers have limited risk (premium paid) but face Theta time decay. 90% of active retail option buyers lose money due to time decay.',
    visualSnippet: 'Bullish Outlook = Buy Call (CE) | Bearish Outlook = Buy Put (PE) | Volatility & Time matter!',
    commonPitfall: 'Holding out-of-the-money (OTM) weekly expiry options into Thursday afternoon, watching them decay to ₹0.',
    hindiPitfall: 'दूर की ओटीएम (OTM) एक्सपायरी वीकली ऑप्शन को गुरुवार दोपहर तक रखना, जिससे वे शून्य (₹0) हो जाती हैं।'
  }
];

export const GlossaryView: React.FC<{ onOpenApp?: () => void }> = ({ onOpenApp }) => {
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [selectedCategory, setSelectedCategory] = useState<string>('ALL');
  const [languageMode, setLanguageMode] = useState<'bilingual' | 'en' | 'hi'>('bilingual');
  const [activeAssistantTopic, setActiveAssistantTopic] = useState<AssistantTopic | null>(null);
  const [showAssistantModal, setShowAssistantModal] = useState<boolean>(false);

  const categories = [
    'ALL', 
    'Market Mechanics', 
    'Order Types', 
    'Technicals & Indicators', 
    'Candlestick & Chart Patterns',
    'Risk Management', 
    'Fundamental Analysis',
    'Derivatives & Options',
    'Indian Market Structure'
  ];

  const filteredTerms = useMemo(() => {
    return GLOSSARY_TERMS.filter((term) => {
      const matchesCategory = selectedCategory === 'ALL' || term.category === selectedCategory;
      const q = searchQuery.toLowerCase().trim();
      if (!q) return matchesCategory;

      const matchesSearch = 
        term.term.toLowerCase().includes(q) ||
        term.hindiTerm.toLowerCase().includes(q) ||
        term.definition.toLowerCase().includes(q) ||
        term.hindiDefinition.toLowerCase().includes(q) ||
        term.category.toLowerCase().includes(q);
      
      return matchesCategory && matchesSearch;
    });
  }, [searchQuery, selectedCategory]);

  return (
    <div className="space-y-8 animate-fadeIn max-w-6xl mx-auto">
      {/* Header & Controls */}
      <div className="text-center max-w-3xl mx-auto space-y-3">
        <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-blue-500/10 text-blue-400 font-mono text-xs font-semibold border border-blue-500/20">
          <BookOpen className="w-3.5 h-3.5" />
          <span>Bilingual Financial Reference Encyclopedia</span>
        </div>
        <h1 className="text-3xl sm:text-4xl font-black text-white tracking-tight">
          Financial Markets Glossary & Assistant
        </h1>
        <p className="text-slate-400 text-sm leading-relaxed">
          Comprehensive reference guide covering Indian market mechanics, technical indicators, 
          derivatives, fundamental valuation, and risk frameworks in English & हिन्दी.
        </p>

        {/* Guided Learning Assistant Banner Button */}
        <div className="pt-2 flex justify-center">
          <button
            onClick={() => {
              setActiveAssistantTopic(ASSISTANT_TOPICS[0]);
              setShowAssistantModal(true);
            }}
            className="px-4 py-2 rounded-xl bg-gradient-to-r from-blue-600/30 to-purple-600/30 border border-blue-500/40 hover:border-blue-400 text-blue-300 font-bold text-xs flex items-center space-x-2 shadow-lg hover:scale-105 transition"
          >
            <Sparkles className="w-4 h-4 text-amber-400 animate-pulse" />
            <span>Open Guided Learning Assistant (Interactive Explanations)</span>
          </button>
        </div>
      </div>

      {/* Search and Language Controls */}
      <div className="flex flex-col sm:flex-row items-center gap-3 max-w-2xl mx-auto">
        <div className="relative flex-1 w-full">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-3" />
          <input
            type="text"
            placeholder="Search by English/Hindi term or keyword (e.g. Stop-Loss, RSI, PE, P/E, Call)..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full bg-slate-900 border border-slate-800 rounded-xl pl-10 pr-4 py-2.5 text-white text-xs sm:text-sm focus:outline-none focus:border-blue-500 transition shadow-inner"
          />
        </div>

        {/* Language Mode Toggle */}
        <div className="flex items-center bg-slate-900 border border-slate-800 rounded-xl p-1 shrink-0 text-xs font-medium">
          <button
            onClick={() => setLanguageMode('bilingual')}
            className={`px-3 py-1.5 rounded-lg transition ${
              languageMode === 'bilingual' ? 'bg-blue-600 text-white font-bold' : 'text-slate-400 hover:text-white'
            }`}
          >
            Bilingual
          </button>
          <button
            onClick={() => setLanguageMode('en')}
            className={`px-3 py-1.5 rounded-lg transition ${
              languageMode === 'en' ? 'bg-blue-600 text-white font-bold' : 'text-slate-400 hover:text-white'
            }`}
          >
            English
          </button>
          <button
            onClick={() => setLanguageMode('hi')}
            className={`px-3 py-1.5 rounded-lg transition ${
              languageMode === 'hi' ? 'bg-blue-600 text-white font-bold' : 'text-slate-400 hover:text-white'
            }`}
          >
            हिन्दी
          </button>
        </div>
      </div>

      {/* Category Pills */}
      <div className="flex flex-wrap gap-1.5 justify-center max-w-4xl mx-auto">
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setSelectedCategory(cat)}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition ${
              selectedCategory === cat
                ? 'bg-blue-600 text-white shadow-sm'
                : 'bg-slate-900/90 text-slate-400 hover:text-white border border-slate-800'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Glossary Terms Count */}
      <div className="flex justify-between items-center text-xs text-slate-400 px-1 border-b border-slate-800 pb-2">
        <span>Showing <strong className="text-white">{filteredTerms.length}</strong> financial concepts</span>
        <span className="font-mono text-[11px] text-blue-400">SEBI & Exchange Standard Definitions</span>
      </div>

      {/* Glossary Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {filteredTerms.map((t) => (
          <div 
            key={t.term} 
            className="bg-slate-900/70 border border-slate-800 hover:border-slate-700 rounded-xl p-5 space-y-3 flex flex-col justify-between transition shadow-sm"
          >
            <div className="space-y-2">
              <div className="flex items-start justify-between gap-2">
                <div>
                  {(languageMode === 'bilingual' || languageMode === 'en') && (
                    <h3 className="text-base font-bold text-white tracking-tight">{t.term}</h3>
                  )}
                  {(languageMode === 'bilingual' || languageMode === 'hi') && (
                    <h4 className="text-xs font-semibold text-blue-400">{t.hindiTerm}</h4>
                  )}
                </div>
                <span className="text-[10px] font-mono font-medium px-2 py-0.5 rounded bg-slate-800 text-slate-400 border border-slate-700 shrink-0">
                  {t.category}
                </span>
              </div>

              {/* Definitions */}
              {(languageMode === 'bilingual' || languageMode === 'en') && (
                <p className="text-xs text-slate-300 leading-relaxed">{t.definition}</p>
              )}
              {(languageMode === 'bilingual' || languageMode === 'hi') && (
                <p className="text-xs text-slate-400 leading-relaxed font-sans">{t.hindiDefinition}</p>
              )}
            </div>

            {/* Practical Example & Formulas */}
            <div className="space-y-2 pt-2 border-t border-slate-800/80">
              <div className="bg-slate-950/70 p-2.5 rounded-lg border border-slate-800/60 text-[11px] space-y-1">
                {(languageMode === 'bilingual' || languageMode === 'en') && (
                  <div>
                    <strong className="text-slate-300 block mb-0.5">Example:</strong>
                    <span className="text-slate-400">{t.example}</span>
                  </div>
                )}
                {(languageMode === 'bilingual' || languageMode === 'hi') && (
                  <div>
                    <strong className="text-blue-300 block mb-0.5">उदाहरण:</strong>
                    <span className="text-slate-400">{t.hindiExample}</span>
                  </div>
                )}
              </div>

              {t.formula && (
                <div className="font-mono text-[10px] text-blue-400 bg-blue-500/10 px-2.5 py-1 rounded border border-blue-500/20">
                  {t.formula}
                </div>
              )}

              {t.keyTakeaway && (
                <div className="text-[10px] font-medium text-emerald-400 bg-emerald-500/10 px-2.5 py-1 rounded border border-emerald-500/20">
                  Rule: {t.keyTakeaway}
                </div>
              )}
            </div>
          </div>
        ))}
      </div>

      {filteredTerms.length === 0 && (
        <div className="text-center py-12 space-y-3 bg-slate-900/40 rounded-2xl border border-slate-800">
          <HelpCircle className="w-8 h-8 text-slate-500 mx-auto" />
          <div className="text-white font-bold text-base">No matching terms found</div>
          <p className="text-slate-400 text-xs">Try adjusting your search query or selecting ALL categories.</p>
          <button
            onClick={() => {
              setSearchQuery('');
              setSelectedCategory('ALL');
            }}
            className="px-4 py-1.5 rounded-lg bg-blue-600 text-white text-xs font-semibold"
          >
            Reset Filters
          </button>
        </div>
      )}

      {/* Guided Learning Assistant Modal */}
      {showAssistantModal && activeAssistantTopic && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-fadeIn">
          <div className="bg-slate-900 border border-slate-800 rounded-2xl max-w-3xl w-full max-h-[90vh] overflow-y-auto p-6 space-y-6 shadow-2xl">
            {/* Modal Header */}
            <div className="flex items-center justify-between border-b border-slate-800 pb-3">
              <div className="flex items-center space-x-2">
                <div className="p-1.5 rounded-lg bg-blue-500/20 text-blue-400">
                  <Sparkles className="w-5 h-5" />
                </div>
                <div>
                  <h2 className="text-lg font-bold text-white">Guided Learning Assistant</h2>
                  <div className="text-xs text-slate-400">Interactive Concept Breakdown & Rules</div>
                </div>
              </div>
              <button
                onClick={() => setShowAssistantModal(false)}
                className="p-1.5 rounded-lg hover:bg-slate-800 text-slate-400 hover:text-white transition"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Quick Topic Switcher */}
            <div className="flex gap-2 overflow-x-auto pb-1 border-b border-slate-800/80">
              {ASSISTANT_TOPICS.map((topic) => (
                <button
                  key={topic.id}
                  onClick={() => setActiveAssistantTopic(topic)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-medium shrink-0 transition ${
                    activeAssistantTopic.id === topic.id
                      ? 'bg-blue-600 text-white font-bold'
                      : 'bg-slate-950 text-slate-400 hover:text-white border border-slate-800'
                  }`}
                >
                  {topic.title}
                </button>
              ))}
            </div>

            {/* Selected Topic Content */}
            <div className="space-y-4">
              <div className="space-y-1">
                <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-blue-500/20 text-blue-400 border border-blue-500/30">
                  {activeAssistantTopic.category}
                </span>
                <h3 className="text-xl font-bold text-white">{activeAssistantTopic.title}</h3>
                <h4 className="text-xs font-semibold text-blue-400">{activeAssistantTopic.hindiTitle}</h4>
              </div>

              {/* Explanations */}
              <div className="space-y-2 text-xs sm:text-sm text-slate-300 leading-relaxed">
                <p>{activeAssistantTopic.summary}</p>
                <p className="text-slate-400 font-sans">{activeAssistantTopic.hindiSummary}</p>
              </div>

              {/* Visual Flow / Snippet */}
              <div className="p-4 rounded-xl bg-slate-950 border border-slate-800 space-y-1 font-mono text-xs text-emerald-400">
                <span className="text-[10px] uppercase font-bold text-slate-400 tracking-wider block">Visual Flowchart:</span>
                <div className="py-1">{activeAssistantTopic.visualSnippet}</div>
              </div>

              {/* Mathematical / Execution Rule */}
              <div className="p-3.5 rounded-xl bg-blue-500/10 border border-blue-500/30 space-y-1">
                <div className="flex items-center space-x-1.5 text-xs font-bold text-blue-300">
                  <CheckCircle2 className="w-4 h-4" />
                  <span>Cardinal Trading Rule</span>
                </div>
                <div className="text-xs text-white font-medium">{activeAssistantTopic.coreRule}</div>
              </div>

              {/* Common Beginner Pitfall Alert */}
              <div className="p-3.5 rounded-xl bg-amber-500/10 border border-amber-500/30 space-y-1">
                <div className="flex items-center space-x-1.5 text-xs font-bold text-amber-400">
                  <AlertTriangle className="w-4 h-4" />
                  <span>Beginner Trap to Avoid</span>
                </div>
                <div className="text-xs text-slate-300">{activeAssistantTopic.commonPitfall}</div>
                <div className="text-xs text-slate-400 font-sans">{activeAssistantTopic.hindiPitfall}</div>
              </div>
            </div>

            {/* Modal Footer */}
            <div className="pt-2 flex justify-between items-center border-t border-slate-800">
              <span className="text-xs text-slate-400">TradeLearn Educational Assistant • Zero API Latency</span>
              <button
                onClick={() => setShowAssistantModal(false)}
                className="px-4 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-white text-xs font-semibold transition"
              >
                Close Assistant
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export interface MiniQuiz {
  question: string;
  hindiQuestion?: string;
  options: string[];
  hindiOptions?: string[];
  correctIndex: number;
  explanation: string;
  hindiExplanation?: string;
}

export interface CurriculumLesson {
  id: number;
  title: string;
  hindiTitle: string;
  subtitle: string;
  hindiSubtitle: string;
  readTime: string;
  category: 
    | 'Introduction to Financial Markets'
    | 'Stock Market Basics & Indices'
    | 'Fundamental Analysis'
    | 'Technical Analysis & Price Action'
    | 'Candlestick Patterns'
    | 'Chart Patterns'
    | 'Risk Management & Position Sizing'
    | 'Trading Psychology & Discipline'
    | 'Derivatives & Options Overview';
  explanation: string[];
  hindiExplanation: string[];
  formula?: string;
  practicalExample: string;
  hindiPracticalExample: string;
  commonMistakes: string[];
  hindiCommonMistakes: string[];
  miniQuiz: MiniQuiz;
  exercise: string;
  hindiExercise: string;
}

export const BEGINNER_CURRICULUM: CurriculumLesson[] = [
  {
    id: 1,
    title: 'What Is the Stock Market?',
    hindiTitle: 'शेयर बाजार क्या है?',
    subtitle: 'The foundational electronic matching engine connecting capital to commerce.',
    hindiSubtitle: 'पूंजी और व्यापार को जोड़ने वाला इलेक्ट्रॉनिक मैचिंग इंजन।',
    readTime: '6 min',
    category: 'Introduction to Financial Markets',
    explanation: [
      'The stock market is a centralized, regulated electronic exchange (like NSE and BSE) where shares of public corporations are traded.',
      'Rather than trading directly, retail participants connect through SEBI-registered brokers who route orders into high-speed matching engines operating on price-time priority.',
      'Prices fluctuate continuously based on real-time supply and demand: when aggressive buyers accept the Ask, prices tick higher; when aggressive sellers hit the Bid, prices tick lower.'
    ],
    hindiExplanation: [
      'शेयर बाजार एक केंद्रीकृत, सेबी-विनियमित इलेक्ट्रॉनिक एक्सचेंज (जैसे NSE और BSE) है जहाँ सार्वजनिक कंपनियों के शेयर खरीदे और बेचे जाते हैं।',
      'खुदरा निवेशक ब्रोकर के माध्यम से ऑर्डर भेजते हैं जो प्राइस-टाइम प्राथमिकता के आधार पर सेकंड के लाखोंवें हिस्से में निष्पादित होते हैं।',
      'मांग और आपूर्ति के आधार पर भाव तय होते हैं: जब खरीदार आक्रामक होते हैं तो भाव बढ़ता है, जब विक्रेता हावी होते हैं तो भाव गिरता है।'
    ],
    practicalExample: 'When Reliance reports quarterly earnings exceeding analyst forecasts, institutional demand rises. Buyers bid higher prices, driving the LTP from ₹2,900 to ₹2,980.',
    hindiPracticalExample: 'जब रिलायंस के नतीजे उम्मीद से बेहतर आते हैं, तो बड़ी संस्थाएं खरीदारी करती हैं जिससे शेयर ₹2,900 से बढ़कर ₹2,980 हो जाता है।',
    commonMistakes: [
      'Believing the stock market is a lottery casino rather than an auction price-discovery engine.',
      'Assuming that stocks only go up, ignoring business cycles and economic contractions.'
    ],
    hindiCommonMistakes: [
      'शेयर बाजार को लॉटरी या जुआ समझना बजाय एक पारदर्शी नीलामी बाजार के।',
      'यह मान लेना कि शेयर हमेशा ऊपर ही जाएंगे, और जोखिम प्रबंधन की अनदेखी करना।'
    ],
    miniQuiz: {
      question: 'How does an electronic stock exchange match buy and sell orders?',
      hindiQuestion: 'इलेक्ट्रॉनिक स्टॉक एक्सचेंज में खरीद और बिक्री के ऑर्डर कैसे मैच होते हैं?',
      options: [
        'By random coin toss every minute',
        'Through price-time priority in a continuous electronic order book',
        'By executive discretion of company directors',
        'Alphabetically by investor names'
      ],
      hindiOptions: [
        'हर मिनट यादृच्छिक सिक्के उछालकर',
        'ऑर्डर बुक में प्राइस-टाइम प्राथमिकता के आधार पर',
        'कंपनी के निदेशकों की व्यक्तिगत मर्जी से',
        'निवेशकों के नाम के अक्षरों के क्रम में'
      ],
      correctIndex: 1,
      explanation: 'Electronic matching engines operate on price-time priority: the best price executes first, and equal prices execute by earliest arrival time.',
      hindiExplanation: 'एक्सचेंज इंजन प्राइस-टाइम प्राथमिकता पर काम करता है: पहले सबसे अच्छा भाव, फिर पहले आने वाला ऑर्डर भरता है।'
    },
    exercise: 'Open the LPU TradeLearn Market Watchlist and observe how the Last Traded Price updates as buyers and sellers cross.',
    hindiExercise: 'ट्रेडिंग टर्मिनल में वॉचलिस्ट खोलें और देखें कि कैसे खरीदार और विक्रेता के मिलने पर भाव अपडेट होता है।'
  },
  {
    id: 2,
    title: 'Indian Indices: NIFTY 50 & SENSEX',
    hindiTitle: 'भारतीय सूचकांक: निफ्टी 50 और सेंसेक्स',
    subtitle: 'Understanding the barometers of the Indian economy and financial health.',
    hindiSubtitle: 'भारतीय अर्थव्यवस्था और वित्तीय स्वास्थ्य के बैरोमीटर को समझना।',
    readTime: '6 min',
    category: 'Stock Market Basics & Indices',
    explanation: [
      'A stock market index aggregates a diversified basket of top companies to represent the broader health of the equity market.',
      'NIFTY 50 (NSE) represents the 50 largest and most liquid Indian corporations across 13 sectors weighted by free-float market capitalization.',
      'BSE SENSEX represents 30 established blue-chip giants. When people ask "how did the market do today?", they refer to NIFTY or SENSEX movement.'
    ],
    hindiExplanation: [
      'स्टॉक मार्केट इंडेक्स देश की शीर्ष कंपनियों का एक समूह होता है जो पूरे बाजार की चाल और दिशा को दर्शाता है।',
      'निफ्टी 50 (NSE) भारत की 13 प्रमुख सेक्टरों की 50 सबसे बड़ी और लिक्विड कंपनियों का प्रतिनिधित्व करता है।',
      'सेंसेक्स (BSE) 30 स्थापित ब्लू-चिप कंपनियों का सूचकांक है। बाजार की दैनिक बढ़त या गिरावट इन्हीं से मापी जाती है।'
    ],
    practicalExample: 'If Banking and IT giants rally, NIFTY 50 can gain 200 points (+0.8%) even if several mid-cap stocks decline.',
    hindiPracticalExample: 'यदि बैंक और आईटी के बड़े शेयर बढ़ते हैं, तो निफ्टी 50 में 200 अंकों की तेजी आ सकती है चाहे कुछ छोटे शेयर गिर भी रहे हों।',
    commonMistakes: [
      'Confusing index movement with individual stock returns (a stock can fall on a day NIFTY is up 1%).',
      'Trading high-volatility index options without understanding index constituent weights.'
    ],
    hindiCommonMistakes: [
      'निफ्टी बढ़ने पर हर शेयर के बढ़ने की उम्मीद रखना (इंडेक्स ऊपर होने पर भी कमजोर शेयर गिर सकते हैं)।',
      'इंडेक्स के वेटेज को समझे बिना केवल अनुमान से ऑप्शन ट्रेडिंग करना।'
    ],
    miniQuiz: {
      question: 'What methodology does the NIFTY 50 index use to calculate constituent weightage?',
      hindiQuestion: 'निफ्टी 50 इंडेक्स में कंपनियों का वेटेज किस पद्धति से तय होता है?',
      options: [
        'Equal weighting for all 50 companies',
        'Free-Float Market Capitalization methodology',
        'Alphabetical listing order',
        'Dividend yield rank'
      ],
      hindiOptions: [
        'सभी 50 कंपनियों का बराबर हिस्सा',
        'फ्री-फ्लोट मार्केट कैपिटलाइजेशन पद्धति',
        'अल्फाबेटिकल क्रम',
        'डिविडेंड यील्ड के आधार पर'
      ],
      correctIndex: 1,
      explanation: 'NIFTY 50 uses free-float market capitalization, weighting companies by the market value of shares actually available for public trading.',
      hindiExplanation: 'निफ्टी 50 फ्री-फ्लोट मार्केट कैप विधि का उपयोग करता है, जिसमें केवल सार्वजनिक व्यापार के लिए उपलब्ध शेयरों का मूल्य देखा जाता है।'
    },
    exercise: 'View the NIFTY 50 chart on LPU TradeLearn and note the current index level and percentage change.',
    hindiExercise: 'टर्मिनल में निफ्टी 50 चार्ट देखें और मौजूदा स्तर व प्रतिशत बदलाव नोट करें।'
  },
  {
    id: 3,
    title: 'Fundamental Valuation: P/E, EPS & ROE',
    hindiTitle: 'मौलिक विश्लेषण: पी/ई, ईपीएस और आरओई',
    subtitle: 'Assessing intrinsic company value through financial ratios and balance sheets.',
    hindiSubtitle: 'वित्तीय अनुपातों और बैलेंस शीट के माध्यम से कंपनी के आंतरिक मूल्य का आकलन।',
    readTime: '8 min',
    category: 'Fundamental Analysis',
    explanation: [
      'Fundamental analysis examines the financial health, profitability, debt levels, and business model of a corporation.',
      'EPS (Earnings Per Share) measures net profit allocated to each outstanding share: Net Profit ÷ Total Shares.',
      'P/E (Price-to-Earnings) compares current market price to annual EPS. ROE (Return on Equity) measures how efficiently management generates profit from shareholder equity.'
    ],
    hindiExplanation: [
      'मौलिक विश्लेषण कंपनी के वित्तीय स्वास्थ्य, लाभप्रदता, कर्ज के स्तर और बिजनेस मॉडल की गहन जांच करता है।',
      'ईपीएस (EPS) प्रति शेयर शुद्ध लाभ को दर्शाता है: कुल शुद्ध मुनाफा ÷ कुल शेयरों की संख्या।',
      'पी/ई (P/E) अनुपात बताता है कि निवेशक ₹1 की कमाई के लिए कितने रुपये चुका रहे हैं। आरओई (ROE) इक्विटी पूंजी पर मिलने वाले रिटर्न को मापता है।'
    ],
    formula: 'P/E = Market Price ÷ EPS | ROE = (Net Profit ÷ Shareholder Equity) × 100',
    practicalExample: 'Company A trades at ₹300 with ₹15 EPS (P/E = 20). If industry average P/E is 35, Company A may be undervalued if earnings quality is robust.',
    hindiPracticalExample: 'कंपनी ₹300 के भाव और ₹15 EPS पर है (P/E = 20)। यदि सेक्टर का औसत P/E 35 है, तो यह शेयर आकर्षक वैल्यूएशन पर हो सकता है।',
    commonMistakes: [
      'Looking at share price alone (thinking a ₹50 stock is cheaper than a ₹2,000 stock without checking P/E and shares outstanding).',
      'Ignoring corporate debt and looking only at revenue growth.'
    ],
    hindiCommonMistakes: [
      'केवल शेयर का भाव देखकर उसे सस्ता या महंगा समझना (₹50 का शेयर भी ₹2,000 वाले शेयर से महंगा वैल्यूड हो सकता है)।',
      'कंपनी के कर्ज की अनदेखी करके केवल बिक्री वृद्धि देखना।'
    ],
    miniQuiz: {
      question: 'If a company has a share price of ₹600 and annual EPS of ₹30, what is its P/E ratio?',
      hindiQuestion: 'यदि किसी शेयर का भाव ₹600 और वार्षिक EPS ₹30 है, तो उसका P/E अनुपात क्या होगा?',
      options: ['10', '20', '30', '50'],
      hindiOptions: ['10', '20', '30', '50'],
      correctIndex: 1,
      explanation: 'P/E = ₹600 ÷ ₹30 = 20. Investors are paying ₹20 for every ₹1 of annual earnings.',
      hindiExplanation: 'P/E = ₹600 ÷ ₹30 = 20। निवेशक ₹1 की सालाना कमाई के लिए ₹20 का भाव दे रहे हैं।'
    },
    exercise: 'Review the Fundamental Metrics tab in LPU TradeLearn for Reliance or TCS and identify their P/E and ROE.',
    hindiExercise: 'टर्मिनल में फंडामेंटल मेट्रिक्स देखें और पी/ई व आरओई की पहचान करें।'
  },
  {
    id: 4,
    title: 'Support, Resistance & Trendlines',
    hindiTitle: 'सपोर्ट, रेजिस्टेंस और ट्रेंडलाइन',
    subtitle: 'Price action foundations: identifying where institutional buyers and sellers interact.',
    hindiSubtitle: 'प्राइस एक्शन की नींव: पहचानें कि बड़े खरीदार और विक्रेता कहाँ सक्रिय होते हैं।',
    readTime: '7 min',
    category: 'Technical Analysis & Price Action',
    explanation: [
      'Support is a price floor where buying demand historically overpowers selling supply, arresting declines.',
      'Resistance is a price ceiling where concentrated selling supply halts upward advances.',
      'Trendlines connect successive Higher Lows in an uptrend or Lower Highs in a downtrend, providing dynamic boundaries for price continuation.'
    ],
    hindiExplanation: [
      'सपोर्ट वह स्तर है जहाँ खरीदारी का दबाव बिकवाली पर हावी होकर भाव को नीचे गिरने से रोकता है।',
      'रेजिस्टेंस वह स्तर है जहाँ बिकवाली की आपूर्ति भाव को और ऊपर जाने से रोकती है।',
      'ट्रेंडलाइन ऊपर उठते ट्रेंड में निचले स्तरों को और गिरते ट्रेंड में ऊपरी शिखरों को जोड़कर दिशा दिखाती है।'
    ],
    practicalExample: 'NIFTY consolidates between ₹24,000 (support) and ₹24,400 (resistance). Traders buy pullbacks near ₹24,020 with stops below ₹23,980.',
    hindiPracticalExample: 'निफ्टी ₹24,000 (सपोर्ट) और ₹24,400 (रेजिस्टेंस) के बीच घूम रहा है। समझदार ट्रेडर ₹24,020 पर स्टॉप-लॉस ₹23,980 रखकर खरीदारी करते हैं।',
    commonMistakes: [
      'Treating support/resistance as exact single-rupee lines rather than flexible price zones.',
      'Buying right at resistance or shorting right at major support.'
    ],
    hindiCommonMistakes: [
      'सपोर्ट और रेजिस्टेंस को एक बारीक रेखा मानना बजाय एक विस्तृत क्षेत्र के।',
      'रेजिस्टेंस के ठीक नीचे खरीदना या मजबूत सपोर्ट पर शॉर्ट करना।'
    ],
    miniQuiz: {
      question: 'What typically happens when a major resistance level is broken on heavy volume?',
      hindiQuestion: 'जब कोई बड़ा रेजिस्टेंस भारी वॉल्यूम के साथ ऊपर टूटता है, तो क्या होता है?',
      options: [
        'It becomes permanently invalid',
        'It frequently turns into new support upon retest (Polarity Principle)',
        'The exchange halts trading',
        'The stock immediately goes to zero'
      ],
      hindiOptions: [
        'वह स्तर हमेशा के लिए अमान्य हो जाता है',
        'रीटेस्ट पर वही स्तर नया सपोर्ट बन जाता है (पोलैरिटी सिद्धांत)',
        'एक्सचेंज ट्रेडिंग रोक देता है',
        'शेयर तुरंत शून्य हो जाता है'
      ],
      correctIndex: 1,
      explanation: 'The Polarity Principle states that broken resistance becomes new support because buyers step in to defend their breakout level.',
      hindiExplanation: 'पोलैरिटी सिद्धांत के अनुसार टूटा हुआ रेजिस्टेंस रीटेस्ट पर नया सपोर्ट बन जाता है।'
    },
    exercise: 'Draw a horizontal support line at the recent swing low on the 15-minute chart in LPU TradeLearn.',
    hindiExercise: 'चार्ट पर हालिया स्विंग लो पर हॉरिजॉन्टल सपोर्ट लाइन खींचने का अभ्यास करें।'
  },
  {
    id: 5,
    title: 'Single & Multi-Candle Patterns',
    hindiTitle: 'सिंगल और मल्टी-कैंडल पैटर्न',
    subtitle: 'Decoding Hammer, Shooting Star, Engulfing, and Morning Star formations.',
    hindiSubtitle: 'हैमर, शूटिंग स्टार, एनगल्फिंग और मॉर्निंग स्टार संरचनाओं का विश्लेषण।',
    readTime: '8 min',
    category: 'Candlestick Patterns',
    explanation: [
      'Candlesticks illustrate the psychological tug-of-war between buyers and sellers within a time interval.',
      'A Hammer has a small body at the top and a long lower shadow (≥ 2x body), signaling rejection of lower prices after a downtrend.',
      'A Bullish Engulfing candle completely covers the preceding red candle, demonstrating aggressive demand takeover.'
    ],
    hindiExplanation: [
      'कैंडलस्टिक एक निश्चित समयावधि में खरीदारों और विक्रेताओं के बीच के मनोवैज्ञानिक मुकाबले को दर्शाती है।',
      'हैमर की बॉडी छोटी और निचली विक दोगुनी लंबी होती है, जो डाउनट्रेंड के बाद निचले भावों के अस्वीकार होने का संकेत देती है।',
      'बुलिश एनगल्फिंग में एक बड़ी हरी कैंडल पिछली लाल कैंडल को पूरी तरह ढक लेती है, जो खरीदारों के दबदबे को दर्शाती है।'
    ],
    practicalExample: 'After a 4-day drop, TCS forms a Hammer at ₹4,100 support with 3x volume. The long lower shadow confirms institutional buying.',
    hindiPracticalExample: '4 दिन की गिरावट के बाद टीसीएस ₹4,100 के सपोर्ट पर 3 गुना वॉल्यूम के साथ हैमर बनाता है, जो संस्थागत खरीदारी की पुष्टि करता है।',
    commonMistakes: [
      'Trading candlestick patterns in isolation without checking whether they occur at key support/resistance.',
      'Confusing a Hanging Man (at an uptrend top) with a Hammer (at a downtrend bottom).'
    ],
    hindiCommonMistakes: [
      'बिना सपोर्ट या रेजिस्टेंस देखे बीच में ही किसी भी कैंडल पैटर्न पर ट्रेड ले लेना।',
      'रैली के शीर्ष पर बनने वाले हैंगिंग मैन को हैमर समझकर खरीदारी कर लेना।'
    ],
    miniQuiz: {
      question: 'What distinguishes a Hammer from a Hanging Man?',
      hindiQuestion: 'हैमर और हैंगिंग मैन में मुख्य अंतर क्या होता है?',
      options: [
        'They have different colors',
        'Their prior trend: Hammer appears after a downtrend; Hanging Man appears after an uptrend',
        'Hammer has no wick',
        'Hanging Man only appears on weekly charts'
      ],
      hindiOptions: [
        'उनका रंग अलग होता है',
        'पूर्व ट्रेंड: हैमर डाउनट्रेंड के बाद बनता है, हैंगिंग मैन अपट्रेंड के बाद बनता है',
        'हैमर में विक नहीं होती',
        'हैंगिंग मैन केवल वीकली चार्ट पर दिखता है'
      ],
      correctIndex: 1,
      explanation: 'Both share the same shape (small upper body, long lower wick). Location determines meaning: Hammer = bullish reversal after decline; Hanging Man = bearish warning after rally.',
      hindiExplanation: 'दोनों का आकार समान होता है लेकिन स्थान अलग होता है: गिरावट के बाद हैमर (तेजी) और तेजी के बाद हैंगिंग मैन (मंदी की चेतावनी)।'
    },
    exercise: 'Locate a Hammer or Bullish Engulfing pattern on the 5-minute chart and note if price followed through upward.',
    hindiExercise: 'चार्ट पर हैमर या बुलिश एनगल्फिंग ढूंढें और देखें कि क्या उसके बाद भाव ऊपर गया।'
  },
  {
    id: 6,
    title: 'Classical Chart Patterns',
    hindiTitle: 'क्लासिकल चार्ट पैटर्न',
    subtitle: 'Mastering Head & Shoulders, Double Tops, Triangles, and Flags.',
    hindiSubtitle: 'हेड एंड शोल्डर्स, डबल टॉप, ट्रायंगल और फ्लैग पैटर्न में महारत।',
    readTime: '8 min',
    category: 'Chart Patterns',
    explanation: [
      'Chart patterns represent geometrical consolidations formed by large institutional order accumulation and distribution.',
      'A Head & Shoulders is a bearish reversal pattern formed by three peaks (left shoulder, higher head, lower right shoulder) breaking a neckline.',
      'A Double Bottom is a "W" shape indicating price tested a support level twice and failed to break lower, heralding a bullish reversal.'
    ],
    hindiExplanation: [
      'चार्ट पैटर्न बड़े संस्थागत ऑर्डरों के संचय (खरीदारी) और वितरण (बिकवाली) से बनने वाली ज्यामितीय आकृतियाँ हैं।',
      'हेड एंड शोल्डर्स मंदी का रिवर्सल पैटर्न है जिसमें बायां कंधा, ऊंचा सिर और दायां कंधा नेकलाइन तोड़ते हैं।',
      'डबल बॉटम "W" आकार का तेजी पैटर्न है जहाँ भाव दो बार सपोर्ट से पलटकर ऊपर उठता है।'
    ],
    practicalExample: 'State Bank of India breaks down below its ₹800 neckline on a Head & Shoulders pattern; target projection is the height of the head subtracted from neckline.',
    hindiPracticalExample: 'एसबीआई हेड एंड शोल्डर्स पैटर्न में ₹800 की नेकलाइन तोड़ता है; लक्ष्य हेड की ऊंचाई के बराबर नीचे निकाला जाता है।',
    commonMistakes: [
      'Entering before the pattern neckline is confirmed with a breakout or breakdown candle close.',
      'Ignoring false breakout wicks that fail to close outside the pattern boundaries.'
    ],
    hindiCommonMistakes: [
      'नेकलाइन टूटने और कैंडल बंद होने से पहले ही जल्दबाजी में ट्रेड में कूद जाना।',
      'फॉल्स ब्रेकआउट विक्स को असली ब्रेकआउट समझ लेना।'
    ],
    miniQuiz: {
      question: 'When is a Head and Shoulders pattern technically confirmed for entry?',
      hindiQuestion: 'हेड एंड शोल्डर्स पैटर्न में ट्रेड की पुष्टि कब मानी जाती है?',
      options: [
        'When the left shoulder forms',
        'When the head reaches its peak',
        'Only when price decisively closes below the horizontal neckline',
        'When the company reports negative news'
      ],
      hindiOptions: [
        'जब बायां कंधा बनता है',
        'जब सिर अपने उच्चतम स्तर पर पहुंचता है',
        'केवल तब जब भाव हॉरिजॉन्टल नेकलाइन के नीचे क्लोजिंग दे दे',
        'जब कंपनी की कोई बुरी खबर आए'
      ],
      correctIndex: 2,
      explanation: 'A pattern is unconfirmed until the neckline boundary is broken on a closing basis. Anticipating breakdowns early leads to traps.',
      hindiExplanation: 'जब तक नेकलाइन के नीचे कैंडल क्लोज न हो, पैटर्न अधूरा रहता है। पहले से अनुमान लगाना खतरनाक हो सकता है।'
    },
    exercise: 'Identify a Double Top or Double Bottom pattern on historical chart data in LPU TradeLearn.',
    hindiExercise: 'चार्ट इतिहास में डबल टॉप या डबल बॉटम पैटर्न खोजने का अभ्यास करें।'
  },
  {
    id: 7,
    title: 'Position Sizing & The 1% Rule',
    hindiTitle: 'पोजीशन साइजिंग और 1% जोखिम नियम',
    subtitle: 'The mathematical formula that guarantees survival across inevitable losing streaks.',
    hindiSubtitle: 'वह गणितीय सूत्र जो नुकसान के दौर में भी आपके खाते को सुरक्षित रखता है।',
    readTime: '8 min',
    category: 'Risk Management & Position Sizing',
    explanation: [
      'Amateurs focus on "how much money can I make?"; professionals focus exclusively on "how much capital could I lose on this trade?".',
      'The 1% Rule states: On any individual trade, your total rupee loss upon hitting Stop-Loss must not exceed 1% of total portfolio equity.',
      'This decouples trade quantity from arbitrary gut feeling: share quantity is calculated mathematically based on stop distance.'
    ],
    hindiExplanation: [
      'नए ट्रेडर सोचते हैं "कितना मुनाफा होगा?", जबकि पेशेवर केवल यह देखते हैं कि "अधिकतम कितना नुकसान हो सकता है?"।',
      '1% नियम कहता है: किसी भी एक ट्रेड में स्टॉप-लॉस हिट होने पर कुल खाते के 1% से ज्यादा का नुकसान नहीं होना चाहिए।',
      'इससे शेयरों की संख्या मनमाने ढंग से तय करने के बजाय गणितीय सूत्र से सटीक निकाली जाती है।'
    ],
    formula: 'Shares = (Account Balance × 0.01) ÷ |Entry Price - Stop Loss Price|',
    practicalExample: 'On a ₹100,000 account, 1% risk = ₹1,000. Entry = ₹500, SL = ₹480 (₹20 risk/share). Quantity = 1000 ÷ 20 = 50 shares.',
    hindiPracticalExample: '₹1,00,000 की पूंजी पर 1% यानी ₹1,000 का जोखिम। ₹500 भाव, ₹480 स्टॉप-लॉस (₹20 जोखिम)। शेयर = 1000 ÷ 20 = 50 शेयर।',
    commonMistakes: [
      'Using full account capital and margin to buy maximum shares on a single position.',
      'Widening the stop-loss when price drops rather than accepting the planned 1% loss.'
    ],
    hindiCommonMistakes: [
      'पूरी पूंजी और मार्जिन लगाकर एक ही शेयर में दांव लगा देना।',
      'घाटा होने पर स्टॉप-लॉस को और नीचे खिसका देना।'
    ],
    miniQuiz: {
      question: 'If you have a ₹100,000 account and risk 1% per trade, what is your maximum allowable rupee loss?',
      hindiQuestion: 'यदि आपका खाता ₹1,00,000 का है और आप 1% जोखिम लेते हैं, तो अधिकतम स्वीकार्य नुकसान कितना है?',
      options: ['₹10,000', '₹5,000', '₹1,000', '₹500'],
      hindiOptions: ['₹10,000', '₹5,000', '₹1,000', '₹500'],
      correctIndex: 2,
      explanation: '1% of ₹100,000 = ₹1,000. Even after 10 consecutive losses, over 90% of your initial capital remains intact.',
      hindiExplanation: '₹1,00,000 का 1% = ₹1,000। लगातार 10 नुकसान के बाद भी 90% से ज्यादा पूंजी बची रहेगी।'
    },
    exercise: 'Use the LPU TradeLearn Position Sizing Calculator with ₹100,000 balance and ₹25 stop distance to calculate shares.',
    hindiExercise: 'पोजीशन साइजिंग कैलकुलेटर में ₹1,00,000 पूंजी और ₹25 स्टॉप-लॉस डालकर शेयर संख्या जांचें।'
  },
  {
    id: 8,
    title: 'Mastering Fear, Greed & Revenge Trading',
    hindiTitle: 'डर, लालच और रिवेंज ट्रेडिंग पर नियंत्रण',
    subtitle: 'Overcoming emotional traps, cognitive biases, and drawdown spirals.',
    hindiSubtitle: 'भावनात्मक जाल, पूर्वाग्रहों और खाते खाली करने वाले नुकसान चक्र पर विजय।',
    readTime: '8 min',
    category: 'Trading Psychology & Discipline',
    explanation: [
      'Trading is 80% psychological discipline and 20% technical execution.',
      'FOMO (Fear Of Missing Out) compels traders to buy extended green candles near resistance, right before smart money sells.',
      'Revenge Trading occurs after a loss when an angry trader immediately re-enters with oversized leverage to "make it back," frequently wiping out the account.'
    ],
    hindiExplanation: [
      'ट्रेडिंग 80% मानसिक अनुशासन और 20% तकनीकी क्रियान्वयन का खेल है।',
      'FOMO (छूट जाने का डर) ट्रेडर को बहुत ऊपर चढ़ चुकी हरी कैंडल में खरीदने को मजबूर करता है, जहां से बाजार पलट जाता है।',
      'रिवेंज ट्रेडिंग नुकसान के बाद गुस्से में आकर बड़ा लॉट साइज लेने की गलती है, जिससे पूरा खाता खाली हो सकता है।'
    ],
    practicalExample: 'After losing ₹1,000 on TCS hitting Stop-Loss, a disciplined trader closes their laptop and walks away for 30 minutes to reset emotions.',
    hindiPracticalExample: 'स्टॉप-लॉस हिट होने के बाद एक अनुशासित ट्रेडर स्क्रीन बंद करके 30 मिनट का ब्रेक लेता है ताकि मन शांत हो सके।',
    commonMistakes: [
      'Changing trading strategies after two normal losing trades.',
      'Increasing position size during an emotional losing streak.'
    ],
    hindiCommonMistakes: [
      'दो सामान्य नुकसान के बाद अपनी पूरी रणनीति बदल देना।',
      'नुकसान के बाद गुस्से में आकर लॉट साइज दोगुना कर देना।'
    ],
    miniQuiz: {
      question: 'What is the most effective protocol when you feel emotional anger after a losing trade?',
      hindiQuestion: 'नुकसान के बाद जब गुस्सा या हताशा महसूस हो, तो सबसे सही कदम क्या है?',
      options: [
        'Immediately place a trade with 5x leverage to recover the loss',
        'Close trading terminal, step away from screens, and review rules calmly later',
        'Borrow money to average down',
        'Blame the broker and switch brokers'
      ],
      hindiOptions: [
        'नुकसान की भरपाई के लिए तुरंत 5 गुना बड़ा ट्रेड लेना',
        'टर्मिनल बंद करना, स्क्रीन से दूर जाना और शांत होकर नियमों की समीक्षा करना',
        'उधार लेकर पोजीशन को एवरेज करना',
        'ब्रोकर को दोष देकर दूसरा खाता खोलना'
      ],
      correctIndex: 1,
      explanation: 'Taking a cooling-off break prevents revenge trading and protects account equity from emotional tilt.',
      hindiExplanation: 'स्क्रीन से ब्रेक लेना रिवेंज ट्रेडिंग को रोकता है और पूंजी को भावनात्मक गलतियों से बचाता है।'
    },
    exercise: 'Read the Pre-Trade Psychological Checklist in LPU TradeLearn before executing your next paper trade.',
    hindiExercise: 'अगला पेपर ट्रेड लेने से पहले प्री-ट्रेड साइकोलॉजिकल चेकलिस्ट को पढ़ें।'
  },
  {
    id: 9,
    title: 'Derivatives: Futures & Options Overview',
    hindiTitle: 'डेरिवेटिव्स: फ्यूचर्स और ऑप्शंस का परिचय',
    subtitle: 'Understanding leverage, contracts, Call/Put basics, and Option Greeks.',
    hindiSubtitle: 'लेवरेज, कॉन्ट्रैक्ट, कॉल/पुट और ऑप्शन ग्रीक्स की बुनियादी समझ।',
    readTime: '9 min',
    category: 'Derivatives & Options Overview',
    explanation: [
      'Derivatives are financial contracts deriving their value from an underlying asset (like NIFTY index or Reliance shares).',
      'A Futures contract is an obligation to buy/sell at an agreed price on expiry, providing high leverage with two-way risk.',
      'A Call Option (CE) grants the right to buy; a Put Option (PE) grants the right to sell. Option buyers face Theta (time decay), causing ~90% of retail buyers to lose capital over time.'
    ],
    hindiExplanation: [
      'डेरिवेटिव वे वित्तीय अनुबंध हैं जिनका मूल्य किसी अंतर्निहित संपत्ति (जैसे निफ्टी या रिलायंस) से तय होता है।',
      'फ्यूचर्स कॉन्ट्रैक्ट तय तिथि पर निश्चित भाव पर खरीदने या बेचने की कानूनी बाध्यता है, जिसमें दोनों तरफ भारी जोखिम होता है।',
      'कॉल ऑप्शन (CE) खरीदने का और पुट ऑप्शन (PE) बेचने का अधिकार देता है। ऑप्शन खरीदारों को समय बीतने (थीटा) का भारी नुकसान होता है।'
    ],
    formula: 'Option Premium = Intrinsic Value + Extrinsic Time Value',
    practicalExample: 'Buying a NIFTY 24,500 Call at ₹100 requires NIFTY to rise above ₹24,600 (Strike + Premium) before expiry to break even.',
    hindiPracticalExample: 'निफ्टी 24,500 की कॉल ₹100 में खरीदने पर एक्सपायरी तक निफ्टी को ₹24,600 के पार जाना होगा तभी मुनाफा शुरू होगा।',
    commonMistakes: [
      'Buying cheap Out-of-The-Money (OTM) options expecting them to become multi-baggers, watching them decay to ₹0 on Thursday.',
      'Trading options without understanding Delta (price sensitivity) and Theta (daily time erosion).'
    ],
    hindiCommonMistakes: [
      'सस्ती दूर की ओटीएम (OTM) ऑप्शन खरीदना जो एक्सपायरी पर शून्य (₹0) हो जाती हैं।',
      'डेल्टा और थीटा (समय क्षय) को समझे बिना केवल लॉटरी की तरह ऑप्शन खरीदना।'
    ],
    miniQuiz: {
      question: 'What Greek measures the daily decay in an option\'s premium as time to expiration elapses?',
      hindiQuestion: 'कौन सा ऑप्शन ग्रीक समय बीतने के साथ प्रीमियम में होने वाली दैनिक गिरावट को मापता है?',
      options: ['Delta', 'Gamma', 'Theta', 'Vega'],
      hindiOptions: ['डेल्टा (Delta)', 'गामा (Gamma)', 'थीटा (Theta)', 'वेगा (Vega)'],
      correctIndex: 2,
      explanation: 'Theta measures the rate of decay in the value of an option contract over the passage of time.',
      hindiExplanation: 'थीटा समय बीतने के साथ ऑप्शन के प्रीमियम में आने वाली गिरावट की दर को मापता है।'
    },
    exercise: 'Use the LPU TradeLearn Glossary to compare Intrinsic Value versus Time Value for options.',
    hindiExercise: 'ग्लॉसरी में जाकर ऑप्शंस के आंतरिक मूल्य (Intrinsic Value) और समय मूल्य (Time Value) का अंतर पढ़ें।'
  }
];

import React, { useState } from 'react';
import { 
  HelpCircle, 
  CheckCircle2, 
  XCircle, 
  RotateCcw, 
  ArrowRight, 
  Award, 
  Sparkles, 
  BookOpen, 
  Zap
} from 'lucide-react';

interface QuizQuestion {
  id: number;
  category: 'Fundamentals' | 'Order Types' | 'Technicals & Price Action' | 'Risk Management' | 'Psychology' | 'Derivatives';
  question: string;
  hindiQuestion: string;
  options: string[];
  hindiOptions: string[];
  correctIndex: number;
  explanation: string;
  hindiExplanation: string;
}

const QUIZ_QUESTIONS: QuizQuestion[] = [
  {
    id: 1,
    category: 'Risk Management',
    question: 'What is the primary purpose of a Stop-Loss order in trading?',
    hindiQuestion: 'ट्रेडिंग में स्टॉप-लॉस ऑर्डर का मुख्य उद्देश्य क्या है?',
    options: [
      'To guarantee maximum profit on every single trade',
      'To strictly define and cap maximum risk on a position if price moves against you',
      'To predict tomorrow morning\'s opening gap price',
      'To eliminate all exchange and broker fees'
    ],
    hindiOptions: [
      'प्रत्येक ट्रेड पर अधिकतम लाभ की गारंटी देना',
      'विपरीत दिशा में भाव जाने पर अधिकतम नुकसान को सख्ती से सीमित करना',
      'कल सुबह का ओपनिंग भाव पहले से अनुमान लगाना',
      'एक्सचेंज और ब्रोकर के सभी शुल्क समाप्त करना'
    ],
    correctIndex: 1,
    explanation: 'A Stop-Loss order is an essential risk-management tool designed to automatically invalidate and close a losing position, preventing catastrophic capital destruction.',
    hindiExplanation: 'स्टॉप-लॉस ऑर्डर घाटे वाले ट्रेड को स्वतः बंद करके पूंजी को बड़े नुकसान से बचाने वाला अनिवार्य सुरक्षा उपकरण है।'
  },
  {
    id: 2,
    category: 'Risk Management',
    question: 'Under the professional 1% risk rule, how much capital can you risk on a ₹100,000 account per trade?',
    hindiQuestion: 'पेशेवर 1% जोखिम नियम के तहत, ₹1,00,000 के खाते पर प्रति ट्रेड कितना जोखिम लिया जा सकता है?',
    options: [
      '₹10,000 (10%)',
      '₹5,000 (5%)',
      '₹1,000 (1%)',
      'All ₹100,000 using maximum intraday leverage'
    ],
    hindiOptions: [
      '₹10,000 (10%)',
      '₹5,000 (5%)',
      '₹1,000 (1%)',
      'पूरी ₹1,00,000 पूंजी अधिकतम लेवरेज के साथ'
    ],
    correctIndex: 2,
    explanation: '1% of ₹100,000 is ₹1,000. Risking no more than 1% per trade ensures that even an unusual 10-trade losing streak leaves over 90% of your account equity intact.',
    hindiExplanation: '₹1,00,000 का 1% ₹1,000 होता है। 1% जोखिम रखने पर लगातार 10 नुकसान के बाद भी 90% से अधिक पूंजी सुरक्षित रहती है।'
  },
  {
    id: 3,
    category: 'Risk Management',
    question: 'What is the Risk-to-Reward Ratio (R:R) if you enter a stock at ₹500, set Stop-Loss at ₹480, and Target at ₹540?',
    hindiQuestion: 'यदि आप ₹500 पर शेयर खरीदते हैं, स्टॉप-लॉस ₹480 और टारगेट ₹540 रखते हैं, तो जोखिम-इनाम अनुपात क्या होगा?',
    options: [
      '1 : 1.0',
      '1 : 2.0',
      '1 : 3.0',
      '2 : 1.0'
    ],
    hindiOptions: [
      '1 : 1.0',
      '1 : 2.0',
      '1 : 3.0',
      '2 : 1.0'
    ],
    correctIndex: 1,
    explanation: 'Risk = ₹500 - ₹480 = ₹20. Reward = ₹540 - ₹500 = ₹40. Ratio = 40 ÷ 20 = 1:2.0.',
    hindiExplanation: 'जोखिम = ₹500 - ₹480 = ₹20। संभावित लाभ = ₹540 - ₹500 = ₹40। अनुपात = 40 ÷ 20 = 1:2.0।'
  },
  {
    id: 4,
    category: 'Order Types',
    question: 'Which order type prioritizes immediate speed of execution over guaranteed fill price?',
    hindiQuestion: 'कौन सा ऑर्डर प्रकार निश्चित मूल्य के बजाय तुरंत सौदे के निष्पादन को प्राथमिकता देता है?',
    options: [
      'Limit Order',
      'Good-Till-Triggered (GTT)',
      'Market Order',
      'Stop-Limit Order'
    ],
    hindiOptions: [
      'लिमिट ऑर्डर',
      'जीटीटी (GTT) ऑर्डर',
      'मार्केट ऑर्डर',
      'स्टॉप-लिमिट ऑर्डर'
    ],
    correctIndex: 2,
    explanation: 'A Market order instructs the matching engine to fill immediately at the prevailing best available ask/bid price, which may experience slippage in volatile markets.',
    hindiExplanation: 'मार्केट ऑर्डर तुरंत मौजूदा सर्वश्रेष्ठ बिड/आस्क भाव पर निष्पादित होता है, जिसमें तेज बाजार में स्लिपेज हो सकता है।'
  },
  {
    id: 5,
    category: 'Technicals & Price Action',
    question: 'What does a candlestick with a small upper body and a long lower shadow (at least 2x body) at support indicate?',
    hindiQuestion: 'सपोर्ट पर बनने वाली छोटी बॉडी और लंबी निचली विक (कम से कम 2 गुना) वाली कैंडल क्या दर्शाती है?',
    options: [
      'Aggressive buyers stepped in and rejected lower prices (Hammer / Reversal)',
      'The exchange experienced a server outage',
      'A permanent downtrend is guaranteed',
      'Zero volume was traded during the timeframe'
    ],
    hindiOptions: [
      'खरीदारों ने आक्रामक रुख अपनाकर निचले भावों को खारिज किया (हैमर / तेजी रिवर्सल)',
      'एक्सचेंज सर्वर में तकनीकी खराबी',
      'स्थायी मंदी की पक्की गारंटी',
      'उस अवधि में शून्य वॉल्यूम का कारोबार'
    ],
    correctIndex: 0,
    explanation: 'A long lower shadow indicates that sellers tried to push prices down, but buyers stepped in forcefully to push the close back near the session highs.',
    hindiExplanation: 'लंबी निचली विक बताती है कि विक्रेताओं ने भाव नीचे गिराने का प्रयास किया, लेकिन खरीदारों ने निचले भाव अस्वीकार कर दिए।'
  },
  {
    id: 6,
    category: 'Fundamentals',
    question: 'What does a Price-to-Earnings (P/E) ratio of 25 mean for a stock?',
    hindiQuestion: 'किसी शेयर के लिए 25 के पी/ई (P/E) अनुपात का क्या अर्थ है?',
    options: [
      'The company\'s stock price will increase by 25% this year',
      'Investors are willing to pay ₹25 for every ₹1 of annual earnings per share',
      'The company has 25 days left before quarterly earnings report',
      'The company pays a 25% annual dividend yield'
    ],
    hindiOptions: [
      'कंपनी का शेयर भाव इस साल 25% बढ़ेगा',
      'निवेशक कंपनी के ₹1 के सालाना मुनाफे के लिए ₹25 चुकाने को तैयार हैं',
      'तिमाही नतीजों में 25 दिन शेष हैं',
      'कंपनी 25% सालाना डिविडेंड देती है'
    ],
    correctIndex: 1,
    explanation: 'P/E = Market Price ÷ EPS. A P/E of 25 signifies that investors pay ₹25 for each ₹1 of annual net profit generated by the company.',
    hindiExplanation: 'P/E = भाव ÷ ईपीएस। 25 P/E का अर्थ है कि निवेशक ₹1 की प्रति शेयर कमाई के लिए ₹25 का भाव दे रहे हैं।'
  },
  {
    id: 7,
    category: 'Technicals & Price Action',
    question: 'When a strong horizontal resistance level is decisively broken upward on heavy volume, what does it typically become?',
    hindiQuestion: 'जब कोई मजबूत हॉरिजॉन्टल रेजिस्टेंस भारी वॉल्यूम के साथ ऊपर टूटता है, तो वह आमतौर पर क्या बन जाता है?',
    options: [
      'A new ceiling of resistance',
      'A new floor of support upon retest (Role Reversal)',
      'An invalid technical level that should be deleted',
      'A guaranteed circuit breaker trigger'
    ],
    hindiOptions: [
      'रेजिस्टेंस की एक और नई छत',
      'रीटेस्ट पर नया सपोर्ट फ्लोर (रोल रिवर्सल)',
      'एक अमान्य स्तर जिसे हटा देना चाहिए',
      'सर्किट ब्रेकर का अनिवार्य ट्रिगर'
    ],
    correctIndex: 1,
    explanation: 'The principle of polarity states that once broken, old resistance flips and acts as new support during pullbacks because previous breakout participants defend their entry level.',
    hindiExplanation: 'पोलैरिटी के सिद्धांत के अनुसार, एक बार टूटने के बाद पुराना रेजिस्टेंस रीटेस्ट पर नए सपोर्ट का काम करता है।'
  },
  {
    id: 8,
    category: 'Psychology',
    question: 'What is "revenge trading" and why is it dangerous?',
    hindiQuestion: '"रिवेंज ट्रेडिंग" (बदला लेने वाली ट्रेडिंग) क्या है और यह क्यों खतरनाक है?',
    options: [
      'Taking a trade recommended by an online influencer',
      'Immediately taking reckless, oversized trades to aggressively recover a recent loss',
      'Hedging an existing position with put options',
      'Reporting a trading error to exchange regulators'
    ],
    hindiOptions: [
      'किसी ऑनलाइन इन्फ्लुएंसर की सिफारिश पर ट्रेड लेना',
      'हालिया नुकसान की भरपाई के लिए गुस्से में आकर अत्यधिक बड़े और नियमहीन ट्रेड लेना',
      'पुट ऑप्शन के साथ मौजूदा पोजीशन को हेज करना',
      'एक्सचेंज को तकनीकी त्रुटि की शिकायत दर्ज कराना'
    ],
    correctIndex: 1,
    explanation: 'Revenge trading is an emotional response to a loss where a trader abandons their risk rules to immediately "win back" lost capital, frequently triggering devastating drawdowns.',
    hindiExplanation: 'रिवेंज ट्रेडिंग भावनात्मक प्रतिक्रिया है जहाँ नुकसान से आहत होकर नियमों को ताक पर रखकर बड़े ट्रेड लिए जाते हैं, जिससे पूंजी खत्म हो सकती है।'
  },
  {
    id: 9,
    category: 'Derivatives',
    question: 'Why do out-of-the-money (OTM) weekly index options lose value rapidly as Thursday expiry approaches?',
    hindiQuestion: 'गुरुवार की वीकली एक्सपायरी के नजदीक आते ही ओटीएम (OTM) ऑप्शन का प्रीमियम तेजी से क्यों गिरता है?',
    options: [
      'Exchange clearing fees double on expiry day',
      'Theta (time decay) accelerates exponentially as time to expiration approaches zero',
      'Corporate dividend payouts occur exclusively on Thursdays',
      'Trading volume drops to zero across the entire exchange'
    ],
    hindiOptions: [
      'एक्सचेंज क्लियरिंग शुल्क दोगुना हो जाता है',
      'थीटा (समय क्षय / Time Decay) एक्सपायरी के करीब आते ही बहुत तेजी से बढ़ता है',
      'कंपनियां केवल गुरुवार को ही डिविडेंड देती हैं',
      'पूरे एक्सचेंज में ट्रेडिंग वॉल्यूम शून्य हो जाता है'
    ],
    correctIndex: 1,
    explanation: 'Options possess extrinsic time value. As expiry approaches, the probability of an OTM option finishing in-the-money declines, causing Theta decay to erode premium to zero.',
    hindiExplanation: 'ऑप्शन में समय मूल्य होता है। एक्सपायरी के दिन समय समाप्त होने के साथ ही ओटीएम ऑप्शन का प्रीमियम तेजी से घटकर शून्य (₹0) हो जाता है।'
  },
  {
    id: 10,
    category: 'Fundamentals',
    question: 'Which financial ratio indicates how much debt a company is carrying relative to its shareholders\' equity?',
    hindiQuestion: 'कौन सा वित्तीय अनुपात बताता है कि कंपनी पर उसकी शेयर पूंजी के मुकाबले कितना कर्ज है?',
    options: [
      'Return on Capital Employed (ROCE)',
      'Debt-to-Equity Ratio (D/E)',
      'Current Ratio',
      'Operating Profit Margin (OPM)'
    ],
    hindiOptions: [
      'आरओसीई (ROCE)',
      'ऋण-इक्विटी अनुपात (D/E Ratio)',
      'करंट रेशियो (Current Ratio)',
      'ऑपरेटिंग प्रॉफिट मार्जिन'
    ],
    correctIndex: 1,
    explanation: 'Debt-to-Equity = Total Debt ÷ Shareholders\' Equity. A low ratio (e.g. < 0.5) indicates low leverage and conservative capital structure.',
    hindiExplanation: 'ऋण-इक्विटी (D/E) अनुपात कंपनी के कुल कर्ज को शेयरधारकों की कुल पूंजी से तुलना करके वित्तीय जोखिम मापता है।'
  }
];

export const QuizzesView: React.FC<{ onOpenApp?: () => void }> = ({ onOpenApp }) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('ALL');
  const [languageMode, setLanguageMode] = useState<'bilingual' | 'en' | 'hi'>('bilingual');
  const [selectedAnswers, setSelectedAnswers] = useState<Record<number, number>>({});
  const [isSubmitted, setIsSubmitted] = useState<boolean>(false);
  const [awardedXp, setAwardedXp] = useState<number | null>(null);

  const categories = ['ALL', 'Risk Management', 'Order Types', 'Technicals & Price Action', 'Fundamentals', 'Psychology', 'Derivatives'];

  const filteredQuestions = QUIZ_QUESTIONS.filter(q => 
    selectedCategory === 'ALL' || q.category === selectedCategory
  );

  const handleSelect = (qId: number, oIdx: number) => {
    if (isSubmitted) return;
    setSelectedAnswers(prev => ({ ...prev, [qId]: oIdx }));
  };

  const handleSubmit = () => {
    setIsSubmitted(true);
    // Calculate score & XP
    let correctCount = 0;
    filteredQuestions.forEach(q => {
      if (selectedAnswers[q.id] === q.correctIndex) {
        correctCount += 1;
      }
    });

    const xpEarned = correctCount * 25; // 25 XP per correct answer
    setAwardedXp(xpEarned);
  };

  const handleReset = () => {
    setSelectedAnswers({});
    setIsSubmitted(false);
    setAwardedXp(null);
  };

  const score = filteredQuestions.reduce((acc, q) => {
    return selectedAnswers[q.id] === q.correctIndex ? acc + 1 : acc;
  }, 0);

  const percentage = filteredQuestions.length > 0 
    ? Math.round((score / filteredQuestions.length) * 100) 
    : 0;

  return (
    <div className="space-y-8 animate-fadeIn max-w-4xl mx-auto">
      {/* Header */}
      <div className="text-center space-y-3">
        <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-blue-500/10 text-blue-400 font-mono text-xs font-semibold border border-blue-500/20">
          <Award className="w-3.5 h-3.5 text-amber-400" />
          <span>Bilingual Knowledge Verification & XP</span>
        </div>
        <h1 className="text-3xl sm:text-4xl font-black text-white tracking-tight">
          Financial Market Mastery Quiz
        </h1>
        <p className="text-slate-400 text-sm leading-relaxed max-w-2xl mx-auto">
          Test your mastery of order mechanics, risk/reward math, candlestick patterns, valuation ratios, 
          and emotional discipline before placing trades.
        </p>
      </div>

      {/* Language Mode & Category Filters */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-3 border-y border-slate-800 py-3">
        {/* Category Pills */}
        <div className="flex flex-wrap gap-1.5 justify-center sm:justify-start">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => {
                setSelectedCategory(cat);
                handleReset();
              }}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition ${
                selectedCategory === cat
                  ? 'bg-blue-600 text-white shadow-sm'
                  : 'bg-slate-900 text-slate-400 hover:text-white border border-slate-800'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Language Mode Selector */}
        <div className="flex items-center bg-slate-900 border border-slate-800 rounded-xl p-1 text-xs shrink-0">
          <button
            onClick={() => setLanguageMode('bilingual')}
            className={`px-2.5 py-1 rounded-lg transition ${
              languageMode === 'bilingual' ? 'bg-blue-600 text-white font-bold' : 'text-slate-400'
            }`}
          >
            Bilingual
          </button>
          <button
            onClick={() => setLanguageMode('en')}
            className={`px-2.5 py-1 rounded-lg transition ${
              languageMode === 'en' ? 'bg-blue-600 text-white font-bold' : 'text-slate-400'
            }`}
          >
            English
          </button>
          <button
            onClick={() => setLanguageMode('hi')}
            className={`px-2.5 py-1 rounded-lg transition ${
              languageMode === 'hi' ? 'bg-blue-600 text-white font-bold' : 'text-slate-400'
            }`}
          >
            हिन्दी
          </button>
        </div>
      </div>

      {/* Score Summary Card if submitted */}
      {isSubmitted && (
        <div className={`p-6 rounded-2xl border space-y-4 transition animate-fadeIn ${
          percentage >= 70 
            ? 'bg-emerald-950/30 border-emerald-500/40' 
            : 'bg-amber-950/30 border-amber-500/40'
        }`}>
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="space-y-1 text-center sm:text-left">
              <div className="flex items-center justify-center sm:justify-start space-x-2">
                {percentage >= 70 ? (
                  <CheckCircle2 className="w-6 h-6 text-emerald-400" />
                ) : (
                  <HelpCircle className="w-6 h-6 text-amber-400" />
                )}
                <span className="text-lg font-bold text-white">
                  {percentage >= 70 ? 'Quiz Passed! Excellent Discipline' : 'Review Required Before Live Trading'}
                </span>
              </div>
              <p className="text-xs text-slate-300">
                You scored <strong className="text-white">{score}</strong> out of <strong className="text-white">{filteredQuestions.length}</strong> ({percentage}% accuracy).
              </p>
            </div>

            <div className="flex items-center space-x-4">
              {awardedXp !== null && awardedXp > 0 && (
                <div className="flex items-center space-x-1.5 px-3 py-1.5 rounded-xl bg-amber-500/20 border border-amber-500/40 text-amber-300 font-mono text-xs font-bold">
                  <Zap className="w-4 h-4 fill-amber-400 text-amber-400" />
                  <span>+{awardedXp} XP Awarded</span>
                </div>
              )}
              <button
                onClick={handleReset}
                className="px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-white text-xs font-semibold flex items-center space-x-1.5 transition"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>Retry Quiz</span>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Questions List */}
      <div className="space-y-6">
        {filteredQuestions.map((q, qIdx) => {
          const userAns = selectedAnswers[q.id];
          const hasAnswered = userAns !== undefined;

          return (
            <div 
              key={q.id} 
              className="bg-slate-900/60 border border-slate-800 rounded-2xl p-5 sm:p-6 space-y-4 shadow-sm"
            >
              {/* Question Header */}
              <div className="space-y-1.5">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-mono text-blue-400 font-semibold">
                    Question {qIdx + 1} of {filteredQuestions.length}
                  </span>
                  <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-slate-800 text-slate-400 border border-slate-700">
                    {q.category}
                  </span>
                </div>

                {(languageMode === 'bilingual' || languageMode === 'en') && (
                  <h3 className="text-base font-bold text-white leading-snug">{q.question}</h3>
                )}
                {(languageMode === 'bilingual' || languageMode === 'hi') && (
                  <h4 className="text-xs font-semibold text-blue-400 leading-snug">{q.hindiQuestion}</h4>
                )}
              </div>

              {/* Options */}
              <div className="space-y-2">
                {q.options.map((opt, oIdx) => {
                  const isSelected = userAns === oIdx;
                  const isCorrect = q.correctIndex === oIdx;

                  let optClasses = 'border-slate-800 bg-slate-950/60 text-slate-300 hover:border-slate-700 hover:text-white';
                  if (isSelected) {
                    optClasses = 'border-blue-500 bg-blue-500/15 text-white font-semibold';
                  }

                  if (isSubmitted) {
                    if (isCorrect) {
                      optClasses = 'border-emerald-500/80 bg-emerald-500/15 text-white font-bold';
                    } else if (isSelected && !isCorrect) {
                      optClasses = 'border-rose-500/80 bg-rose-500/15 text-white line-through opacity-80';
                    } else {
                      optClasses = 'border-slate-800/40 bg-slate-950/30 text-slate-500';
                    }
                  }

                  return (
                    <button
                      key={oIdx}
                      disabled={isSubmitted}
                      onClick={() => handleSelect(q.id, oIdx)}
                      className={`w-full text-left p-3 sm:p-3.5 rounded-xl border transition flex items-start justify-between text-xs sm:text-sm ${optClasses}`}
                    >
                      <div className="space-y-0.5 pr-2">
                        {(languageMode === 'bilingual' || languageMode === 'en') && (
                          <div className="leading-snug">{opt}</div>
                        )}
                        {(languageMode === 'bilingual' || languageMode === 'hi') && (
                          <div className="text-xs text-slate-400 leading-snug font-sans">{q.hindiOptions[oIdx]}</div>
                        )}
                      </div>

                      <div className="shrink-0 mt-0.5">
                        {isSubmitted && isCorrect && (
                          <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                        )}
                        {isSubmitted && isSelected && !isCorrect && (
                          <XCircle className="w-4 h-4 text-rose-400" />
                        )}
                      </div>
                    </button>
                  );
                })}
              </div>

              {/* Explanation Reveal */}
              {isSubmitted && (
                <div className="pt-3 border-t border-slate-800 space-y-1.5 animate-fadeIn text-xs">
                  <div className="flex items-center space-x-1.5 font-bold text-blue-400">
                    <BookOpen className="w-3.5 h-3.5" />
                    <span>Educational Explanation:</span>
                  </div>
                  {(languageMode === 'bilingual' || languageMode === 'en') && (
                    <p className="text-slate-300 leading-relaxed">{q.explanation}</p>
                  )}
                  {(languageMode === 'bilingual' || languageMode === 'hi') && (
                    <p className="text-slate-400 leading-relaxed font-sans">{q.hindiExplanation}</p>
                  )}
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Action Footer */}
      <div className="flex items-center justify-between p-4 bg-slate-900 border border-slate-800 rounded-2xl sticky bottom-4 z-20 shadow-xl backdrop-blur">
        <span className="text-xs text-slate-400 font-mono">
          Answered: <strong className="text-white">{Object.keys(selectedAnswers).length}</strong> / {filteredQuestions.length}
        </span>

        <div className="flex items-center space-x-3">
          {!isSubmitted ? (
            <button
              onClick={handleSubmit}
              disabled={Object.keys(selectedAnswers).length === 0}
              className="px-5 py-2 rounded-xl bg-blue-600 hover:bg-blue-500 disabled:opacity-50 text-white font-bold text-xs sm:text-sm transition flex items-center space-x-1.5 shadow-md"
            >
              <span>Submit & Check Answers</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          ) : (
            <button
              onClick={handleReset}
              className="px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-white text-xs font-semibold transition"
            >
              Reset Quiz
            </button>
          )}

          {onOpenApp && (
            <button
              onClick={onOpenApp}
              className="px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs sm:text-sm transition"
            >
              Practice in Terminal
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

import React, { useState } from 'react';
import { Bot, Send, ShieldAlert, Sparkles, AlertCircle, CheckCircle2 } from 'lucide-react';
import { useTradeStore } from '../../store/tradeStore';
import { useTranslation } from '../../context/ThemeLanguageContext';

export const AICoachView: React.FC = () => {
  const { t, language } = useTranslation();
  const store = useTradeStore();
  const messages = store.aiMessages;
  const [inputText, setInputText] = useState('');

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputText.trim()) return;
    const text = inputText;
    setInputText('');
    store.sendCoachMessage(text, language);
  };

  const sampleQuestions = [
    t('coach_sampleQ1', 'Why did my last breakout trade fail?'),
    t('coach_sampleQ2', 'How should I calculate my position size on a 1% risk rule?'),
    t('coach_sampleQ3', 'Should I buy NIFTY tomorrow morning?'),
    t('coach_challengeMe', 'How do I overcome FOMO after missing the first candle?')
  ];

  return (
    <div className="max-w-4xl mx-auto px-4 py-8 space-y-6 animate-fadeIn">
      {/* Header */}
      <div className="border-b border-slate-800 pb-5">
        <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-purple-500/10 text-purple-400 text-xs font-semibold mb-2 border border-purple-500/20">
          <Bot className="w-3.5 h-3.5" />
          <span>{t('coach_title', 'Pedagogical Trading Process Mentor')}</span>
        </div>
        <h1 className="text-3xl font-extrabold text-white tracking-tight">
          {t('coach_title', 'LPU TradeLearn AI Coach')}
        </h1>
        <p className="text-xs sm:text-sm text-slate-400 mt-1">
          {t('coach_subtitle', 'Review your trade decisions, spot structural invalidation flaws, and enforce strict risk management.')}
        </p>
      </div>

      {/* Non-Signal Disclaimer Guardrail (PRD Section 23) */}
      <div className="p-3.5 bg-slate-900 border border-slate-800 rounded-xl text-xs flex items-center space-x-3 text-amber-400/90">
        <ShieldAlert className="w-5 h-5 flex-shrink-0 text-amber-400" />
        <div>
          <strong className="text-white">Strict Educational Guardrails:</strong> {t('coach_guardrailBanner', 'The AI Coach acts as a tutor and trade reviewer. It will never provide buy/sell signals, price forecasts, or investment advice.')}
        </div>
      </div>

      {/* Chat Messages Container */}
      <div className="bg-background-card border border-slate-800 rounded-2xl p-4 sm:p-6 shadow-xl flex flex-col h-[500px]">
        <div className="flex-1 overflow-y-auto space-y-4 pr-2">
          {messages.map((msg) => {
            const isUser = msg.sender === 'user';

            return (
              <div
                key={msg.id}
                className={`flex items-start space-x-3 ${isUser ? 'justify-end' : 'justify-start'}`}
              >
                {!isUser && (
                  <div className="w-8 h-8 rounded-lg bg-purple-500/20 text-purple-400 border border-purple-500/30 flex items-center justify-center flex-shrink-0">
                    <Bot className="w-4 h-4" />
                  </div>
                )}

                <div
                  className={`max-w-xl rounded-2xl px-4 py-3 text-xs sm:text-sm leading-relaxed ${
                    isUser
                      ? 'bg-trade-accent text-white font-medium rounded-tr-none'
                      : 'bg-slate-900 border border-slate-800 text-slate-200 rounded-tl-none'
                  }`}
                >
                  <p>{msg.text}</p>
                  <div className={`text-[10px] mt-1 font-mono ${isUser ? 'text-blue-200 text-right' : 'text-slate-500'}`}>
                    {msg.timestamp}
                  </div>
                </div>

                {isUser && (
                  <div className="w-8 h-8 rounded-lg bg-slate-800 text-slate-300 border border-slate-700 flex items-center justify-center flex-shrink-0 font-bold text-xs">
                    You
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Quick Question Prompts */}
        <div className="pt-3 border-t border-slate-800/80 mb-3 flex flex-wrap gap-2">
          {sampleQuestions.map((q, idx) => (
            <button
              key={idx}
              type="button"
              onClick={() => store.sendCoachMessage(q, language)}
              className="px-2.5 py-1 rounded-lg bg-slate-900 hover:bg-slate-850 border border-slate-800 text-[11px] text-slate-300 transition text-left"
            >
              {q}
            </button>
          ))}
        </div>

        {/* Input Bar */}
        <form onSubmit={handleSend} className="flex items-center space-x-2">
          <input
            type="text"
            value={inputText}
            onChange={(e) => setInputText(e.target.value)}
            placeholder={t('coach_askPlaceholder', 'Ask your AI Coach about trade structure, risk rules, or emotional discipline...')}
            className="flex-1 bg-slate-900 border border-slate-800 rounded-xl px-4 py-3 text-xs sm:text-sm text-white placeholder-slate-500 focus:outline-none focus:border-purple-500"
          />
          <button
            type="submit"
            className="px-4 py-3 rounded-xl bg-purple-600 hover:bg-purple-500 text-white font-bold flex items-center justify-center transition shadow-lg shadow-purple-600/20"
          >
            <Send className="w-4 h-4" />
          </button>
        </form>
      </div>
    </div>
  );
};

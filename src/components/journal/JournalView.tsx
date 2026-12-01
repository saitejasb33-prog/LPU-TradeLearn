import React, { useState } from 'react';
import { 
  FileText, 
  Plus, 
  Smile, 
  Frown, 
  Zap, 
  ShieldAlert, 
  CheckCircle2, 
  XCircle, 
  X,
  TrendingUp,
  Filter
} from 'lucide-react';
import { useTradeStore } from '../../store/tradeStore';
import { JournalEntry } from '../../types';
import { useTranslation } from '../../context/ThemeLanguageContext';

interface JournalViewProps {
  initialTradeId?: string | null;
}

export const JournalView: React.FC<JournalViewProps> = ({ initialTradeId }) => {
  const { t } = useTranslation();
  const store = useTradeStore();
  const journalEntries = store.journal;

  const [isModalOpen, setIsModalOpen] = useState(false);

  // New Journal Entry Form State (PRD Section 22)
  const [symbol, setSymbol] = useState('NIFTY 50');
  const [side, setSide] = useState<'BUY' | 'SELL'>('BUY');
  const [entryPrice, setEntryPrice] = useState(24320);
  const [exitPrice, setExitPrice] = useState(24400);
  const [pnl, setPnl] = useState(2000);
  const [setup, setSetup] = useState('20 EMA Pullback + VWAP Confluence');
  const [entryReason, setEntryReason] = useState('Confirmed hammer rejection at rising 20 EMA.');
  const [stopReason, setStopReason] = useState('Placed below the hammer swing low (30 pts risk).');
  const [targetReason, setTargetReason] = useState('Targeted morning session swing high (1:2.6 R:R).');
  const [risk, setRisk] = useState(750);
  const [result, setResult] = useState<'WIN' | 'LOSS' | 'BREAKEVEN'>('WIN');
  const [emotion, setEmotion] = useState<JournalEntry['emotion']>('Disciplined');
  const [mistake, setMistake] = useState('None. Followed pre-planned playbook.');
  const [learned, setLearned] = useState('Patience pays. Waiting for the pullback provided defined risk.');

  const handleSaveEntry = (e: React.FormEvent) => {
    e.preventDefault();
    store.addJournalEntry({
      symbol,
      side,
      entryPrice,
      exitPrice,
      pnl,
      setup,
      entryReason,
      stopReason,
      targetReason,
      risk,
      result,
      emotion,
      mistake,
      learned
    });
    setIsModalOpen(false);
  };

  const emotions: JournalEntry['emotion'][] = ['Calm', 'Disciplined', 'FOMO', 'Greedy', 'Fearful', 'Revenge'];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6 animate-fadeIn">
      {/* Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-b border-slate-800 pb-5">
        <div>
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-trade-accent/10 text-trade-accent text-xs font-semibold mb-2 border border-trade-accent/20">
            <FileText className="w-3.5 h-3.5" />
            <span>{t('journal_title', 'Trader Performance Journal')}</span>
          </div>
          <h1 className="text-3xl font-extrabold text-white tracking-tight">
            {t('journal_title', 'Trade & Psychology Journal')}
          </h1>
          <p className="text-xs sm:text-sm text-slate-400 mt-1">
            {t('journal_subtitle', 'Track execution quality, emotional discipline, and lessons after every simulated trade.')}
          </p>
        </div>

        <button
          onClick={() => setIsModalOpen(true)}
          className="flex items-center space-x-2 px-4 py-2.5 rounded-xl font-bold text-xs bg-trade-green hover:bg-emerald-500 text-slate-950 shadow-md shadow-emerald-500/20 transition"
        >
          <Plus className="w-4 h-4" />
          <span>{t('journal_newEntry', 'Record Trade')}</span>
        </button>
      </div>

      {/* Entries List or Empty State (PRD Section 6) */}
      {journalEntries.length === 0 ? (
        <div className="bg-background-card border border-slate-800 rounded-2xl p-12 text-center flex flex-col items-center justify-center space-y-4 shadow-sm animate-fadeIn">
          <div className="w-16 h-16 rounded-2xl bg-slate-900 border border-slate-800 flex items-center justify-center text-emerald-400">
            <FileText className="w-8 h-8" />
          </div>
          <div className="max-w-md space-y-1">
            <h3 className="text-lg font-bold text-white">{t('journal_noEntries', 'No journal entries yet')}</h3>
            <p className="text-xs text-slate-400">
              {t('journal_subtitle', 'Log your simulated executions, emotional states, mistakes, and risk lessons to develop a professional trading process.')}
            </p>
          </div>
          <button
            onClick={() => setIsModalOpen(true)}
            className="px-6 py-2.5 rounded-xl font-bold text-xs bg-trade-green hover:bg-emerald-500 text-slate-950 shadow-md shadow-emerald-500/20 transition font-mono flex items-center space-x-2"
          >
            <Plus className="w-4 h-4" />
            <span>{t('journal_newEntry', 'Create First Journal Entry')}</span>
          </button>
        </div>
      ) : (
        <div className="space-y-4">
          {journalEntries.map((entry) => {
          const isWin = entry.result === 'WIN';
          const isLoss = entry.result === 'LOSS';

          return (
            <div
              key={entry.id}
              className="bg-background-card border border-slate-800 rounded-2xl p-5 sm:p-6 shadow-sm hover:border-slate-700 transition"
            >
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-800 pb-4 mb-4">
                <div className="flex items-center space-x-3">
                  <span className="font-mono font-bold text-base text-white">{entry.symbol}</span>
                  <span className={`px-2 py-0.5 rounded text-[11px] font-bold font-mono ${
                    entry.side === 'BUY' ? 'bg-emerald-500/20 text-emerald-400' : 'bg-rose-500/20 text-rose-400'
                  }`}>
                    {entry.side}
                  </span>
                  <span className="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-slate-800 text-slate-300 border border-slate-700">
                    Setup: {entry.setup}
                  </span>
                </div>

                <div className="flex items-center space-x-4 font-mono text-xs">
                  <div className="text-right">
                    <span className="text-slate-500 block text-[10px]">Net P&L:</span>
                    <span className={`text-sm font-bold ${isWin ? 'text-trade-green' : isLoss ? 'text-trade-red' : 'text-slate-300'}`}>
                      {entry.pnl >= 0 ? '+' : ''}₹{entry.pnl.toLocaleString('en-IN')}
                    </span>
                  </div>
                  <span className={`px-2 py-0.5 rounded text-[11px] font-bold ${
                    entry.emotion === 'Disciplined' || entry.emotion === 'Calm'
                      ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20'
                      : 'bg-rose-500/10 text-rose-400 border border-rose-500/20'
                  }`}>
                    Emotion: {entry.emotion}
                  </span>
                </div>
              </div>

              {/* Detailed Breakdown Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 text-xs font-mono mb-4">
                <div className="bg-slate-900/80 p-3 rounded-xl border border-slate-800">
                  <span className="text-slate-500 block mb-1">Entry Reason:</span>
                  <span className="text-slate-200">{entry.entryReason}</span>
                </div>
                <div className="bg-slate-900/80 p-3 rounded-xl border border-slate-800">
                  <span className="text-slate-500 block mb-1">Stop Placement:</span>
                  <span className="text-rose-300">{entry.stopReason}</span>
                </div>
                <div className="bg-slate-900/80 p-3 rounded-xl border border-slate-800">
                  <span className="text-slate-500 block mb-1">Target Rationale:</span>
                  <span className="text-emerald-300">{entry.targetReason}</span>
                </div>
                <div className="bg-slate-900/80 p-3 rounded-xl border border-slate-800">
                  <span className="text-slate-500 block mb-1">Risk Taken:</span>
                  <span className="text-amber-400 font-bold">₹{entry.risk.toLocaleString('en-IN')}</span>
                </div>
              </div>

              {/* Mistake & Learned */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs bg-slate-950/60 p-3.5 rounded-xl border border-slate-800/80">
                <div>
                  <span className="text-rose-400 font-bold block mb-0.5">Identified Mistake:</span>
                  <span className="text-slate-300">{entry.mistake}</span>
                </div>
                <div>
                  <span className="text-trade-accent font-bold block mb-0.5">Lesson Learned:</span>
                  <span className="text-slate-300">{entry.learned}</span>
                </div>
              </div>
            </div>
          );
        })}
      </div>
      )}

      {/* RECORD TRADE MODAL (PRD Section 22) */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-fadeIn">
          <div className="relative w-full max-w-2xl bg-background-card border border-slate-800 rounded-2xl shadow-2xl p-6 text-slate-100 max-h-[90vh] overflow-y-auto">
            <button
              onClick={() => setIsModalOpen(false)}
              className="absolute top-5 right-5 p-1 text-slate-400 hover:text-white rounded-lg hover:bg-slate-800"
            >
              <X className="w-5 h-5" />
            </button>

            <h2 className="text-xl font-bold text-white mb-1">{t('journal_newEntry', 'Record Simulated Trade')}</h2>
            <p className="text-xs text-slate-400 mb-6">{t('journal_subtitle', 'Document your decision reasoning and mental state.')}</p>

            <form onSubmit={handleSaveEntry} className="space-y-4 text-xs font-mono">
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                <div>
                  <label className="text-slate-400 block mb-1">{t('terminal_colSymbol', 'Symbol')}</label>
                  <input
                    type="text"
                    value={symbol}
                    onChange={(e) => setSymbol(e.target.value)}
                    className="w-full bg-slate-900 border border-slate-800 rounded px-2 py-1.5 text-white"
                  />
                </div>
                <div>
                  <label className="text-slate-400 block mb-1">{t('terminal_colSide', 'Side')}</label>
                  <select
                    value={side}
                    onChange={(e) => setSide(e.target.value as any)}
                    className="w-full bg-slate-900 border border-slate-800 rounded px-2 py-1.5 text-white"
                  >
                    <option value="BUY">BUY</option>
                    <option value="SELL">SELL</option>
                  </select>
                </div>
                <div>
                  <label className="text-slate-400 block mb-1">{t('terminal_colPnL', 'P&L (₹)')}</label>
                  <input
                    type="number"
                    value={pnl}
                    onChange={(e) => setPnl(Number(e.target.value))}
                    className="w-full bg-slate-900 border border-slate-800 rounded px-2 py-1.5 text-white"
                  />
                </div>
                <div>
                  <label className="text-slate-400 block mb-1">{t('practice_stopLoss', 'Risk Amount (₹)')}</label>
                  <input
                    type="number"
                    value={risk}
                    onChange={(e) => setRisk(Number(e.target.value))}
                    className="w-full bg-slate-900 border border-slate-800 rounded px-2 py-1.5 text-white"
                  />
                </div>
              </div>

              <div>
                <label className="text-slate-400 block mb-1">{t('review_setupReason', 'Setup Type')}</label>
                <input
                  type="text"
                  value={setup}
                  onChange={(e) => setSetup(e.target.value)}
                  placeholder="e.g. 20 EMA Pullback, Breakout Retest, VWAP Bounce"
                  className="w-full bg-slate-900 border border-slate-800 rounded px-2.5 py-1.5 text-white"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="text-slate-400 block mb-1">{t('review_setupReason', 'Entry Reason')}</label>
                  <textarea
                    rows={2}
                    value={entryReason}
                    onChange={(e) => setEntryReason(e.target.value)}
                    className="w-full bg-slate-900 border border-slate-800 rounded px-2.5 py-1.5 text-white"
                  />
                </div>
                <div>
                  <label className="text-slate-400 block mb-1">{t('practice_stopLoss', 'Stop Loss Rationale')}</label>
                  <textarea
                    rows={2}
                    value={stopReason}
                    onChange={(e) => setStopReason(e.target.value)}
                    className="w-full bg-slate-900 border border-slate-800 rounded px-2.5 py-1.5 text-white"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="text-slate-400 block mb-1">{t('practice_takeProfit', 'Target Reason')}</label>
                  <textarea
                    rows={2}
                    value={targetReason}
                    onChange={(e) => setTargetReason(e.target.value)}
                    className="w-full bg-slate-900 border border-slate-800 rounded px-2.5 py-1.5 text-white"
                  />
                </div>
                <div>
                  <label className="text-slate-400 block mb-1">{t('review_emotions', 'Emotional State')}</label>
                  <div className="flex flex-wrap gap-1.5 pt-1">
                    {emotions.map((emo) => (
                      <button
                        key={emo}
                        type="button"
                        onClick={() => setEmotion(emo)}
                        className={`px-2 py-1 rounded text-[11px] transition ${
                          emotion === emo
                            ? 'bg-trade-accent text-white font-bold'
                            : 'bg-slate-900 text-slate-400 hover:text-white border border-slate-800'
                        }`}
                      >
                        {emo}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="text-rose-400 block mb-1">{t('review_notes', 'Mistake Made')}</label>
                  <input
                    type="text"
                    value={mistake}
                    onChange={(e) => setMistake(e.target.value)}
                    className="w-full bg-slate-900 border border-slate-800 rounded px-2.5 py-1.5 text-white"
                  />
                </div>
                <div>
                  <label className="text-emerald-400 block mb-1">{t('learn_lesson', 'What I Learned')}</label>
                  <input
                    type="text"
                    value={learned}
                    onChange={(e) => setLearned(e.target.value)}
                    className="w-full bg-slate-900 border border-slate-800 rounded px-2.5 py-1.5 text-white"
                  />
                </div>
              </div>

              <div className="pt-4 flex justify-end space-x-3">
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="px-4 py-2 rounded-xl text-slate-400 hover:text-white"
                >
                  {t('common_cancel', 'Cancel')}
                </button>
                <button
                  type="submit"
                  className="px-6 py-2 rounded-xl font-bold bg-trade-green hover:bg-emerald-500 text-slate-950 shadow-md"
                >
                  {t('review_saveToJournal', 'Save to Journal')}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

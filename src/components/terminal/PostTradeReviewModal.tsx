import React, { useState } from 'react';
import { 
  X, 
  Award, 
  CheckCircle2, 
  AlertTriangle, 
  Bot, 
  TrendingUp, 
  TrendingDown, 
  FileText,
  Sparkles,
  ArrowRight
} from 'lucide-react';
import { useTradeStore } from '../../store/tradeStore';
import { useTranslation } from '../../context/ThemeLanguageContext';
import { PostTradeReview, TradeQualityScore } from '../../types';

interface PostTradeReviewModalProps {
  isOpen: boolean;
  onClose: () => void;
  onNavigateToTraining?: () => void;
}

export const PostTradeReviewModal: React.FC<PostTradeReviewModalProps> = ({
  isOpen,
  onClose,
  onNavigateToTraining
}) => {
  const store = useTradeStore();
  const { t } = useTranslation();
  const trade = store.activeTradeToReview;

  const [whyEntered, setWhyEntered] = useState<string>('Entered on 5m breakout above horizontal resistance');
  const [matchedStrategy, setMatchedStrategy] = useState<PostTradeReview['matchedStrategy']>('YES');
  const [followedPlannedRisk, setFollowedPlannedRisk] = useState<PostTradeReview['followedPlannedRisk']>('YES');
  const [movedStopLoss, setMovedStopLoss] = useState<PostTradeReview['movedStopLoss']>('NO');
  const [exitedByPlan, setExitedByPlan] = useState<PostTradeReview['exitedByPlan']>('YES');
  const [whatToChange, setWhatToChange] = useState<string>('Wait for complete candle close before entry next time');

  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);
  const [qualityScore, setQualityScore] = useState<TradeQualityScore | null>(null);

  if (!isOpen || !trade) return null;

  const isProfit = trade.pnl >= 0;

  const handleSubmit = async () => {
    setIsSubmitting(true);
    try {
      const review: PostTradeReview = {
        tradeId: trade.id,
        userId: store.user?.id || '',
        whyEntered,
        matchedStrategy,
        followedPlannedRisk,
        movedStopLoss,
        exitedByPlan,
        whatToChange,
        submittedAt: new Date().toISOString()
      };

      const score = await store.submitTradeReview(trade.id, review);
      if (score) {
        setQualityScore(score);
      }
    } catch (err) {
      console.error('Failed to submit post trade review:', err);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/85 backdrop-blur-sm animate-fadeIn">
      <div className="bg-background-card border border-slate-800 rounded-sm w-full max-w-2xl overflow-hidden flex flex-col max-h-[90vh]">
        {/* Modal Header */}
        <div className="px-6 py-4 border-b border-slate-800 flex items-center justify-between bg-slate-900/60">
          <div className="flex items-center space-x-2.5">
            <div className={`w-8 h-8 rounded-xs border flex items-center justify-center ${
              isProfit ? 'bg-emerald-500/15 border-emerald-500/30 text-emerald-400' : 'bg-rose-500/15 border-rose-500/30 text-rose-400'
            }`}>
              {isProfit ? <TrendingUp className="w-4 h-4" /> : <TrendingDown className="w-4 h-4" />}
            </div>
            <div>
              <div className="flex items-center space-x-2">
                <span className="text-[10px] font-mono text-trade-green font-bold uppercase tracking-wider">
                  {t('review_modalTitle', 'Post-Trade Structured Review')}
                </span>
                <span className={`text-[10px] font-mono font-bold px-2 py-0.5 rounded-xs tabular-nums ${
                  isProfit ? 'bg-emerald-500/15 text-emerald-300' : 'bg-rose-500/15 text-rose-300'
                }`}>
                  {isProfit ? '+' : ''}₹{trade.pnl.toLocaleString('en-IN', { minimumFractionDigits: 2 })}
                </span>
              </div>
              <h2 className="text-base font-bold text-white tracking-tight">
                {trade.symbol} • {trade.side} ({trade.quantity} Qty)
              </h2>
            </div>
          </div>
          <button 
            onClick={onClose}
            className="p-1.5 rounded-xs text-slate-400 hover:text-white hover:bg-slate-800 transition"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content Body */}
        <div className="p-6 overflow-y-auto space-y-5">
          {!qualityScore ? (
            <div className="space-y-4 text-xs font-sans">
              <div className="bg-slate-900/50 border border-slate-800 rounded-xs p-3.5 text-slate-300 text-xs leading-relaxed font-mono">
                {t('review_modalSubtitle', 'Evaluating decision quality independent of financial outcome. Answer truthfully to cultivate authentic statistical edge.')}
              </div>

              {/* 1. Why did you enter? */}
              <div className="space-y-1.5">
                <label className="font-mono font-bold text-slate-300">
                  1. {t('review_setupReason', 'Why did you enter this trade?')}
                </label>
                <textarea
                  rows={2}
                  value={whyEntered}
                  onChange={e => setWhyEntered(e.target.value)}
                  className="w-full bg-slate-900 border border-slate-800 rounded-xs p-3 text-white placeholder-slate-500 focus:outline-none focus:border-trade-green"
                  placeholder={t('review_setupReasonPlaceholder', 'Describe your entry rationale and market condition...')}
                />
              </div>

              {/* 2. Strategy match */}
              <div className="space-y-1.5">
                <label className="font-mono font-bold text-slate-300">
                  2. Did the setup match your predefined strategy?
                </label>
                <div className="grid grid-cols-3 gap-2 font-mono">
                  {(['YES', 'PARTIAL', 'NO'] as const).map(option => (
                    <button
                      key={option}
                      type="button"
                      onClick={() => setMatchedStrategy(option)}
                      className={`py-2 rounded-xs border btn-terminal transition ${
                        matchedStrategy === option
                          ? 'bg-trade-green text-slate-950 font-bold border-trade-green'
                          : 'bg-slate-900/60 border-slate-800 text-slate-400 hover:border-slate-700'
                      }`}
                    >
                      {option}
                    </button>
                  ))}
                </div>
              </div>

              {/* 3. Followed planned risk */}
              <div className="space-y-1.5">
                <label className="font-mono font-bold text-slate-300">
                  3. Did you follow your planned risk limit?
                </label>
                <div className="grid grid-cols-2 gap-2 font-mono">
                  {(['YES', 'NO'] as const).map(option => (
                    <button
                      key={option}
                      type="button"
                      onClick={() => setFollowedPlannedRisk(option)}
                      className={`py-2 rounded-xs border btn-terminal transition ${
                        followedPlannedRisk === option
                          ? 'bg-trade-green text-slate-950 font-bold border-trade-green'
                          : 'bg-slate-900/60 border-slate-800 text-slate-400 hover:border-slate-700'
                      }`}
                    >
                      {option === 'YES' ? 'Yes (≤ 1.5% Risk)' : 'No (Oversized Risk)'}
                    </button>
                  ))}
                </div>
              </div>

              {/* 4. Moved stop loss */}
              <div className="space-y-1.5">
                <label className="font-mono font-bold text-slate-300">
                  4. Did you move your stop loss during the trade?
                </label>
                <div className="grid grid-cols-3 gap-2 font-mono">
                  {(['NO', 'TIGHTENED', 'WIDENED'] as const).map(option => (
                    <button
                      key={option}
                      type="button"
                      onClick={() => setMovedStopLoss(option)}
                      className={`py-2 rounded-xs border btn-terminal transition ${
                        movedStopLoss === option
                          ? 'bg-trade-green text-slate-950 font-bold border-trade-green'
                          : 'bg-slate-900/60 border-slate-800 text-slate-400 hover:border-slate-700'
                      }`}
                    >
                      {option === 'NO' ? 'No (Held Plan)' : option === 'TIGHTENED' ? 'Tightened (Trailing)' : 'Widened (Violated Risk)'}
                    </button>
                  ))}
                </div>
              </div>

              {/* 5. Exited according to plan */}
              <div className="space-y-1.5">
                <label className="font-mono font-bold text-slate-300">
                  5. Did you exit according to plan?
                </label>
                <div className="grid grid-cols-4 gap-2 font-mono">
                  {(['YES', 'EARLY', 'LATE', 'PANIC'] as const).map(option => (
                    <button
                      key={option}
                      type="button"
                      onClick={() => setExitedByPlan(option)}
                      className={`py-2 rounded-xs border btn-terminal transition ${
                        exitedByPlan === option
                          ? 'bg-trade-green text-slate-950 font-bold border-trade-green'
                          : 'bg-slate-900/60 border-slate-800 text-slate-400 hover:border-slate-700'
                      }`}
                    >
                      {option}
                    </button>
                  ))}
                </div>
              </div>

              {/* 6. What would you change? */}
              <div className="space-y-1.5">
                <label className="font-mono font-bold text-slate-300">
                  6. What would you do differently next time?
                </label>
                <input
                  type="text"
                  value={whatToChange}
                  onChange={e => setWhatToChange(e.target.value)}
                  className="w-full bg-slate-900 border border-slate-800 rounded-xs px-3.5 py-2 text-white placeholder-slate-500 focus:outline-none focus:border-trade-green"
                  placeholder="Key takeaway for your trading journal..."
                />
              </div>
            </div>
          ) : (
            /* Results & AI Evaluation Display */
            <div className="space-y-5 animate-fadeIn font-sans">
              {/* Process vs Outcome Banner */}
              <div className="bg-slate-900/80 border border-slate-800 rounded-xs p-5 space-y-3">
                <div className="flex items-center justify-between">
                  <div className="space-y-0.5">
                    <span className="text-[10px] font-mono text-slate-400 uppercase tracking-wider">
                      Process Score
                    </span>
                    <div className="text-3xl font-black font-mono text-trade-green tabular-nums">
                      {qualityScore.processScore}/100
                    </div>
                  </div>

                  <div className="text-right space-y-0.5">
                    <span className="text-[10px] font-mono text-slate-400 uppercase tracking-wider">
                      Financial Result
                    </span>
                    <div className={`text-xl font-bold font-mono tabular-nums ${
                      isProfit ? 'text-emerald-400' : 'text-rose-400'
                    }`}>
                      {isProfit ? '+' : ''}₹{trade.pnl.toLocaleString('en-IN', { minimumFractionDigits: 2 })}
                    </div>
                  </div>
                </div>

                {/* PRD Section 8 & 23 Core Differentiator Badge */}
                <div className={`px-4 py-2.5 rounded-xs border text-center font-mono text-xs font-bold ${
                  qualityScore.processStatus === 'GOOD'
                    ? 'bg-emerald-500/10 border-emerald-500/30 text-emerald-300'
                    : qualityScore.processStatus === 'MIXED'
                    ? 'bg-amber-500/10 border-amber-500/30 text-amber-300'
                    : 'bg-rose-500/10 border-rose-500/30 text-rose-300'
                }`}>
                  {qualityScore.processBadge}
                </div>
              </div>

              {/* AI Coach Review */}
              <div className="bg-background border border-slate-800 rounded-xs p-5 space-y-3">
                <div className="flex items-center space-x-2 text-xs font-mono font-bold text-white">
                  <Bot className="w-4 h-4 text-trade-green" />
                  <span>AI COACH REVIEW</span>
                </div>

                <p className="text-xs text-slate-300 leading-relaxed">
                  {qualityScore.aiCritique.resultVsProcess}
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2 text-xs">
                  <div className="bg-slate-900/60 border border-slate-800/80 rounded-xs p-3 space-y-1">
                    <span className="text-emerald-400 font-bold font-mono text-[11px] block">
                      What You Did Well:
                    </span>
                    <ul className="text-slate-300 space-y-1 list-disc list-inside text-[11px]">
                      {qualityScore.aiCritique.whatYouDidWell.map((w, idx) => (
                        <li key={idx}>{w}</li>
                      ))}
                    </ul>
                  </div>

                  <div className="bg-slate-900/60 border border-slate-800/80 rounded-xs p-3 space-y-1">
                    <span className="text-amber-400 font-bold font-mono text-[11px] block">
                      What Needs Improvement:
                    </span>
                    <ul className="text-slate-300 space-y-1 list-disc list-inside text-[11px]">
                      {qualityScore.aiCritique.whatNeedsImprovement.map((imp, idx) => (
                        <li key={idx}>{imp}</li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="pt-2 border-t border-slate-850 flex items-center justify-between text-xs font-mono">
                  <span className="text-slate-400">Skill Affected: <strong className="text-white">{qualityScore.aiCritique.skillAffected}</strong></span>
                  <span className="text-trade-green">Rec: {qualityScore.aiCritique.recommendedPractice}</span>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Modal Footer */}
        <div className="px-6 py-4 border-t border-slate-800 flex items-center justify-between bg-slate-900/60 font-mono text-xs">
          {!qualityScore ? (
            <>
              <button
                onClick={onClose}
                className="text-slate-400 hover:text-white transition"
              >
                {t('review_skip', 'Skip for Now')}
              </button>
              <button
                disabled={isSubmitting}
                onClick={handleSubmit}
                className="px-5 py-2.5 rounded-xs bg-trade-green hover:bg-emerald-400 text-slate-950 font-bold transition btn-terminal"
              >
                {isSubmitting ? t('action_loading', 'Calculating Process Score...') : t('review_saveToJournal', 'Submit Review & Score Process')}
              </button>
            </>
          ) : (
            <>
              <button
                onClick={() => {
                  onClose();
                  if (onNavigateToTraining) onNavigateToTraining();
                }}
                className="text-trade-green hover:text-emerald-400 flex items-center space-x-1 transition"
              >
                <span>{t('training_hubTitle', 'Practice In Chart Hub')}</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
              <button
                onClick={onClose}
                className="px-5 py-2.5 rounded-xs bg-slate-800 hover:bg-slate-750 text-white font-bold transition btn-terminal"
              >
                {t('action_confirm', 'Done')}
              </button>
            </>
          )}
        </div>
      </div>
    </div>
  );
};

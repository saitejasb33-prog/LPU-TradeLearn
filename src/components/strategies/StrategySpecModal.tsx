import React, { useState } from 'react';
import { 
  FileCode2, 
  CheckCircle2, 
  AlertTriangle, 
  ShieldCheck, 
  Layers, 
  HelpCircle, 
  Save, 
  X, 
  RotateCcw,
  Sparkles,
  Lock
} from 'lucide-react';
import { StrategySpecification } from '../../types/curriculum';
import { useTradeStore } from '../../store/tradeStore';

interface StrategySpecModalProps {
  isOpen: boolean;
  onClose: () => void;
  existingSpec?: StrategySpecification | null;
  onSaveSpec: (spec: StrategySpecification) => void;
}

export const StrategySpecModal: React.FC<StrategySpecModalProps> = ({
  isOpen,
  onClose,
  existingSpec,
  onSaveSpec
}) => {
  const store = useTradeStore();
  const userId = store.user?.id || 'trader_guest';

  // 8 Elements State
  const [name, setName] = useState(existingSpec?.name || '20 EMA Trend Pullback Playbook');
  const [timeframe, setTimeframe] = useState(existingSpec?.timeframe || '5m / 15m');
  const [targetInstrument, setTargetInstrument] = useState(existingSpec?.targetInstrument || 'NIFTY 50 / Liquid Benchmark Equities');
  const [hypothesis, setHypothesis] = useState(existingSpec?.hypothesis || 'In an established macro uptrend (Price > 200 EMA), pullbacks toward the dynamic 20 EMA represent temporary profit-taking liquidity absorption before buyers resume the dominant trend.');
  const [entryRule, setEntryRule] = useState(existingSpec?.entryRule || 'Enter Long when price touches or probes within 0.2% of the rising 5m 20 EMA and closes as a bullish rejection candle (hammer or engulfing with lower wick > 1.5x body).');
  const [confirmationFilter, setConfirmationFilter] = useState(existingSpec?.confirmationFilter || 'Higher timeframe 15m trend must be bullish (Price > 15m 20 EMA) AND price must be trading above current session VWAP.');
  const [invalidationStop, setInvalidationStop] = useState(existingSpec?.invalidationStop || 'Stop-Loss is strictly placed 2 ticks below the lowest point of the pullback swing rejection pivot (never moved backward).');
  const [exitTarget, setExitTarget] = useState(existingSpec?.exitTarget || 'Target 1 at previous swing high (partial 50% exit at 1:2 R:R minimum). Trail remaining 50% behind rising 20 EMA on a closing basis.');
  const [positionSizingConstraint, setPositionSizingConstraint] = useState(existingSpec?.positionSizingConstraint || 'Fixed-Fractional Sizing: Maximum 1% account equity at risk per trade. Quantity = (Equity × 0.01) ÷ (Entry - Invalidation Stop).');
  const [recordKeepingProtocol, setRecordKeepingProtocol] = useState(existingSpec?.recordKeepingProtocol || 'Log every trade in LPU TradeLearn Journal with pre-trade checklist, screenshot of entry trigger, emotional state, and post-trade Process Adherence Score.');
  const [testingMethodology, setTestingMethodology] = useState(existingSpec?.testingMethodology || 'Minimum 100 historical trades: 70 in-sample sessions (2022-2023) and 30 blind out-of-sample sessions (2024). Minimum required expectancy: +0.30R.');

  // Rule Drift Tracking State
  const [ruleDriftNotice, setRuleDriftNotice] = useState<string | null>(null);
  const [driftJustification, setDriftJustification] = useState('');
  const [pendingChangeField, setPendingChangeField] = useState<string | null>(null);

  if (!isOpen) return null;

  const handleFieldChange = (field: string, newValue: string, setter: (val: string) => void) => {
    setter(newValue);
    // If updating an existing spec that was previously tested/locked, flag potential rule drift
    if (existingSpec && existingSpec[field as keyof StrategySpecification] !== newValue) {
      setPendingChangeField(field);
      setRuleDriftNotice(
        "You changed part of your rule after seeing past outcomes. That's allowed — but record what changed and why before testing the revised hypothesis. This helps separate deliberate iteration from hindsight-driven rule changes."
      );
    }
  };

  const handleSave = () => {
    if (!name.trim() || !hypothesis.trim() || !entryRule.trim() || !invalidationStop.trim()) {
      alert('Please complete all essential specification rules.');
      return;
    }

    const updatedDriftHistory = existingSpec?.ruleDriftHistory ? [...existingSpec.ruleDriftHistory] : [];
    if (pendingChangeField && driftJustification.trim()) {
      updatedDriftHistory.push({
        timestamp: new Date().toISOString(),
        fieldChanged: pendingChangeField,
        previousValue: String(existingSpec ? existingSpec[pendingChangeField as keyof StrategySpecification] || '' : ''),
        newValue: 'Updated Value',
        justification: driftJustification,
        flaggedAsHindsight: true
      });
    }

    const spec: StrategySpecification = {
      id: existingSpec?.id || `spec_${Date.now()}`,
      userId,
      name,
      hypothesis,
      timeframe,
      targetInstrument,
      entryRule,
      confirmationFilter,
      invalidationStop,
      exitTarget,
      positionSizingConstraint,
      recordKeepingProtocol,
      testingMethodology,
      isLockedForTesting: true,
      ruleDriftHistory: updatedDriftHistory,
      createdAt: existingSpec?.createdAt || new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };

    onSaveSpec(spec);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm overflow-y-auto animate-fadeIn font-sans">
      <div className="bg-slate-900 border border-slate-800 rounded-3xl max-w-4xl w-full p-6 sm:p-8 space-y-6 shadow-2xl my-8 text-slate-100">
        
        {/* Header */}
        <div className="flex items-start justify-between border-b border-slate-800 pb-4">
          <div>
            <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-trade-accent/10 text-trade-accent text-xs font-mono font-semibold mb-2 border border-trade-accent/20">
              <FileCode2 className="w-3.5 h-3.5" />
              <span>P2-M6 Strategy Specification Artifact</span>
            </div>
            <h2 className="text-2xl font-bold text-white tracking-tight">
              Testable Strategy Hypothesis Builder
            </h2>
            <p className="text-xs text-slate-400 mt-1">
              Construct an objective 8-element trading playbook. Remember: This is a <strong className="text-emerald-400">testable hypothesis</strong>, never a guaranteed profit claim.
            </p>
          </div>
          <button 
            onClick={onClose}
            className="p-2 rounded-xl text-slate-400 hover:text-white hover:bg-slate-800 transition"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Rule Drift Alert Banner if triggered */}
        {ruleDriftNotice && (
          <div className="p-4 rounded-2xl bg-amber-500/10 border border-amber-500/30 text-amber-300 text-xs space-y-2">
            <div className="flex items-center space-x-2 font-bold text-amber-400">
              <AlertTriangle className="w-4 h-4 flex-shrink-0" />
              <span>Rule Drift Detection Signal</span>
            </div>
            <p className="leading-relaxed">{ruleDriftNotice}</p>
            <div className="pt-2">
              <label className="block text-[11px] text-slate-300 mb-1 font-mono">
                Document Reason for Rule Revision (Required for Deliberate Iteration):
              </label>
              <input
                type="text"
                value={driftJustification}
                onChange={(e) => setDriftJustification(e.target.value)}
                placeholder="e.g., Backtest in-sample demonstrated stop distance was tighter than 1.0 ATR..."
                className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-amber-500"
              />
            </div>
          </div>
        )}

        {/* 8 Elements Form */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs font-mono max-h-[55vh] overflow-y-auto pr-2">
          
          <div className="space-y-1.5 md:col-span-2">
            <label className="text-slate-300 font-bold flex items-center space-x-1.5">
              <span>Strategy Playbook Title:</span>
            </label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3.5 py-2.5 text-white font-sans text-sm"
            />
          </div>

          <div className="space-y-1.5 md:col-span-2">
            <label className="text-emerald-400 font-bold">1. Core Market Inefficiency Hypothesis</label>
            <textarea
              rows={2}
              value={hypothesis}
              onChange={(e) => handleFieldChange('hypothesis', e.target.value, setHypothesis)}
              className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-slate-200"
            />
          </div>

          <div className="space-y-1.5">
            <label className="text-emerald-400 font-bold">2. Precise Entry Rule (Timeframe & Trigger)</label>
            <textarea
              rows={3}
              value={entryRule}
              onChange={(e) => handleFieldChange('entryRule', e.target.value, setEntryRule)}
              className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-slate-200"
            />
          </div>

          <div className="space-y-1.5">
            <label className="text-emerald-400 font-bold">3. Confirmation Filter (Non-Correlated Context)</label>
            <textarea
              rows={3}
              value={confirmationFilter}
              onChange={(e) => handleFieldChange('confirmationFilter', e.target.value, setConfirmationFilter)}
              className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-slate-200"
            />
          </div>

          <div className="space-y-1.5">
            <label className="text-emerald-400 font-bold">4. Invalidation / Structural Stop Level</label>
            <textarea
              rows={3}
              value={invalidationStop}
              onChange={(e) => handleFieldChange('invalidationStop', e.target.value, setInvalidationStop)}
              className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-slate-200"
            />
          </div>

          <div className="space-y-1.5">
            <label className="text-emerald-400 font-bold">5. Exit Rule / Profit Target Architecture</label>
            <textarea
              rows={3}
              value={exitTarget}
              onChange={(e) => handleFieldChange('exitTarget', e.target.value, setExitTarget)}
              className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-slate-200"
            />
          </div>

          <div className="space-y-1.5">
            <label className="text-purple-400 font-bold">6. Position Sizing & Risk Constraint</label>
            <textarea
              rows={3}
              value={positionSizingConstraint}
              onChange={(e) => handleFieldChange('positionSizingConstraint', e.target.value, setPositionSizingConstraint)}
              className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-slate-200"
            />
          </div>

          <div className="space-y-1.5">
            <label className="text-purple-400 font-bold">7. Record Keeping & Journaling Protocol</label>
            <textarea
              rows={3}
              value={recordKeepingProtocol}
              onChange={(e) => handleFieldChange('recordKeepingProtocol', e.target.value, setRecordKeepingProtocol)}
              className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-slate-200"
            />
          </div>

          <div className="space-y-1.5 md:col-span-2">
            <label className="text-purple-400 font-bold">8. Testing Methodology & Sample Size Criteria</label>
            <textarea
              rows={2}
              value={testingMethodology}
              onChange={(e) => handleFieldChange('testingMethodology', e.target.value, setTestingMethodology)}
              className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-slate-200"
            />
          </div>

        </div>

        {/* Footer actions */}
        <div className="border-t border-slate-800 pt-4 flex items-center justify-between">
          <div className="text-[11px] text-slate-400 font-mono flex items-center space-x-2">
            <ShieldCheck className="w-4 h-4 text-emerald-400" />
            <span>Feeds into P3-M1 Position Sizing and P3-M3 Backtesting.</span>
          </div>
          <div className="flex items-center space-x-3">
            <button
              onClick={onClose}
              className="px-4 py-2.5 rounded-xl border border-slate-800 text-xs font-mono text-slate-300 hover:bg-slate-800 transition"
            >
              Cancel
            </button>
            <button
              onClick={handleSave}
              className="px-5 py-2.5 rounded-xl bg-trade-green hover:bg-emerald-500 text-slate-950 text-xs font-mono font-bold flex items-center space-x-2 shadow-lg shadow-emerald-500/20 transition"
            >
              <Save className="w-4 h-4" />
              <span>Lock Specification & Save</span>
            </button>
          </div>
        </div>

      </div>
    </div>
  );
};

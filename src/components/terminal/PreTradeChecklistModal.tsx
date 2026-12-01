import React, { useState } from 'react';
import { 
  X, 
  CheckCircle2, 
  AlertTriangle, 
  ShieldCheck, 
  Target, 
  HelpCircle,
  FileCheck 
} from 'lucide-react';
import { useTradeStore } from '../../store/tradeStore';
import { PreTradePlan } from '../../types';

interface PreTradeChecklistModalProps {
  isOpen: boolean;
  onClose: () => void;
  onPlanConfirmed: (plan: PreTradePlan) => void;
  currentStockPrice: number;
}

export const PreTradeChecklistModal: React.FC<PreTradeChecklistModalProps> = ({
  isOpen,
  onClose,
  onPlanConfirmed,
  currentStockPrice
}) => {
  const store = useTradeStore();
  const [setupType, setSetupType] = useState<PreTradePlan['setupType']>('Breakout');
  const [confirmationTrigger, setConfirmationTrigger] = useState<string>('5m candle close above resistance with above-average volume');
  const [invalidationLevel, setInvalidationLevel] = useState<number>(Math.round(currentStockPrice * 0.99 * 10) / 10);
  const [plannedRiskPercent, setPlannedRiskPercent] = useState<number>(1.0);
  
  const [checklist, setChecklist] = useState({
    trendIdentified: true,
    structureIdentified: true,
    setupIdentified: true,
    confirmationIdentified: true,
    stopDefined: true,
    targetDefined: true,
    riskCalculated: true,
    riskRewardChecked: true,
    strategySelected: true
  });

  if (!isOpen) return null;

  const checkedCount = Object.values(checklist).filter(Boolean).length;
  const isComplete = checkedCount >= 8;

  const handleToggleCheck = (key: keyof typeof checklist) => {
    setChecklist(prev => ({ ...prev, [key]: !prev[key] }));
  };

  const handleConfirm = () => {
    const plan: PreTradePlan = {
      setupType,
      confirmationTrigger,
      invalidationLevel,
      plannedRiskPercent,
      plannedRiskRupees: Math.round((store.paperAccount.equity * (plannedRiskPercent / 100)) * 100) / 100,
      checklist,
      isComplete
    };
    store.savePreTradePlan(plan);
    onPlanConfirmed(plan);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/85 backdrop-blur-xs animate-fadeIn">
      <div className="bg-background-card border border-slate-800 rounded-sm w-full max-w-xl overflow-hidden flex flex-col max-h-[90vh]">
        {/* Modal Header */}
        <div className="px-5 py-3 border-b border-slate-800 flex items-center justify-between bg-slate-900/60">
          <div className="flex items-center space-x-2.5">
            <div className="w-7 h-7 rounded-xs bg-trade-green/15 border border-trade-green/30 flex items-center justify-center text-trade-green">
              <FileCheck className="w-4 h-4" />
            </div>
            <div>
              <div className="text-[10px] font-mono text-trade-green font-bold uppercase tracking-wider">
                Deliberate Decision Checklist
              </div>
              <h2 className="text-sm font-bold text-white tracking-tight">
                Pre-Trade Verification
              </h2>
            </div>
          </div>
          <button 
            onClick={onClose}
            className="p-1 rounded-xs text-slate-400 hover:text-white hover:bg-slate-800 transition btn-terminal"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Content */}
        <div className="p-6 overflow-y-auto space-y-5">
          {/* Setup Type */}
          <div className="space-y-1.5">
            <label className="text-xs font-mono font-bold text-slate-300">
              1. What is your setup?
            </label>
            <div className="grid grid-cols-3 gap-2">
              {(['Breakout', 'Retest', 'Trend continuation', 'Reversal', 'Range', 'Other'] as const).map(type => (
                <button
                  key={type}
                  type="button"
                  onClick={() => setSetupType(type)}
                  className={`py-1.5 px-2.5 rounded-xs border text-xs font-mono transition btn-terminal ${
                    setupType === type
                      ? 'bg-trade-green text-slate-950 font-bold border-trade-green'
                      : 'bg-slate-900/60 border-slate-800 text-slate-300 hover:border-slate-700'
                  }`}
                >
                  {type}
                </button>
              ))}
            </div>
          </div>

          {/* Confirmation Trigger */}
          <div className="space-y-1.5">
            <label className="text-xs font-mono font-bold text-slate-300">
              2. What confirms your entry?
            </label>
            <input
              type="text"
              value={confirmationTrigger}
              onChange={e => setConfirmationTrigger(e.target.value)}
              className="w-full bg-slate-900 border border-slate-800 rounded-xs px-3 py-1.5 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-trade-green font-mono"
              placeholder="e.g. 5m candle close above resistance with volume"
            />
          </div>

          {/* Invalidation & Planned Risk */}
          <div className="grid grid-cols-2 gap-3">
            <div className="space-y-1.5">
              <label className="text-xs font-mono font-bold text-slate-300">
                3. Invalidation Level (₹)
              </label>
              <input
                type="number"
                value={invalidationLevel}
                onChange={e => setInvalidationLevel(Number(e.target.value))}
                className="w-full bg-slate-900 border border-slate-800 rounded-xs px-3 py-1.5 text-xs text-white font-mono focus:outline-none focus:border-trade-green"
              />
            </div>
            <div className="space-y-1.5">
              <label className="text-xs font-mono font-bold text-slate-300">
                4. Planned Risk (% Equity)
              </label>
              <input
                type="number"
                step="0.1"
                min="0.2"
                max="5.0"
                value={plannedRiskPercent}
                onChange={e => setPlannedRiskPercent(Number(e.target.value))}
                className="w-full bg-slate-900 border border-slate-800 rounded-xs px-3 py-1.5 text-xs text-white font-mono focus:outline-none focus:border-trade-green"
              />
            </div>
          </div>

          {/* Checklist Items */}
          <div className="space-y-2 pt-2 border-t border-slate-800">
            <div className="flex items-center justify-between text-xs font-mono text-slate-400">
              <span>Execution Discipline Checklist</span>
              <span className={isComplete ? 'text-trade-green font-bold' : 'text-amber-400 font-bold'}>
                {checkedCount}/9 Items
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
              {[
                { key: 'trendIdentified', label: 'Trend identified' },
                { key: 'structureIdentified', label: 'Structure identified' },
                { key: 'setupIdentified', label: 'Setup identified' },
                { key: 'confirmationIdentified', label: 'Confirmation identified' },
                { key: 'stopDefined', label: 'Stop defined' },
                { key: 'targetDefined', label: 'Target defined' },
                { key: 'riskCalculated', label: 'Risk calculated' },
                { key: 'riskRewardChecked', label: 'Risk/reward checked' },
                { key: 'strategySelected', label: 'Strategy selected' }
              ].map(item => {
                const isChecked = checklist[item.key as keyof typeof checklist];
                return (
                  <button
                    key={item.key}
                    type="button"
                    onClick={() => handleToggleCheck(item.key as keyof typeof checklist)}
                    className={`p-2 rounded-xs border text-left flex items-center justify-between transition btn-terminal ${
                      isChecked
                        ? 'bg-emerald-500/10 border-emerald-500/30 text-emerald-300'
                        : 'bg-slate-900/40 border-slate-850 text-slate-500'
                    }`}
                  >
                    <span>{item.label}</span>
                    <CheckCircle2 className={`w-4 h-4 ${isChecked ? 'text-emerald-400' : 'text-slate-700'}`} />
                  </button>
                );
              })}
            </div>

            {!isComplete && (
              <div className="p-2.5 rounded-xs bg-amber-500/10 border border-amber-500/25 flex items-center space-x-2 text-amber-300 text-xs font-mono">
                <AlertTriangle className="w-4 h-4 flex-shrink-0" />
                <span>Your trade plan is incomplete. Proceeding without full confirmation affects your Process Score.</span>
              </div>
            )}
          </div>
        </div>

        {/* Footer */}
        <div className="px-5 py-3 border-t border-slate-800 flex items-center justify-between bg-slate-900/60 font-mono text-xs">
          <button
            onClick={onClose}
            className="text-slate-400 hover:text-white transition btn-terminal"
          >
            Cancel
          </button>
          <button
            onClick={handleConfirm}
            className="px-4 py-2 rounded-sm bg-trade-green hover:bg-emerald-400 text-slate-950 font-bold transition btn-terminal"
          >
            Attach Plan to Order
          </button>
        </div>
      </div>
    </div>
  );
};

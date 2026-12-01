import React from 'react';
import { ShieldAlert, AlertTriangle, CheckCircle2, X } from 'lucide-react';
import { Order } from '../../types';

interface OrderConfirmationModalProps {
  isOpen: boolean;
  orderData: {
    symbol: string;
    side: 'BUY' | 'SELL';
    type: 'MARKET' | 'LIMIT' | 'STOP';
    quantity: number;
    price: number;
    stopLoss?: number;
    targetPrice?: number;
    maxRiskRupees: number;
    potentialRewardRupees: number;
    riskRewardRatio: string;
    estimatedFees: number;
    estimatedSlippage: number;
    riskPercentOfAccount: number;
  };
  onConfirm: () => void;
  onCancel: () => void;
}

export const OrderConfirmationModal: React.FC<OrderConfirmationModalProps> = ({
  isOpen,
  orderData,
  onConfirm,
  onCancel
}) => {
  if (!isOpen) return null;

  const isRiskViolation = orderData.riskPercentOfAccount > 2.0;
  const isPoorRR = Number(orderData.riskRewardRatio) < 1.5 && orderData.stopLoss !== undefined;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-xs animate-fadeIn">
      <div className="relative w-full max-w-lg bg-background-card border border-slate-800 rounded-sm p-5 text-slate-100 font-mono">
        {/* Close Button */}
        <button
          onClick={onCancel}
          className="absolute top-3.5 right-3.5 p-1 text-slate-400 hover:text-white rounded-xs hover:bg-slate-800 btn-terminal"
        >
          <X className="w-4 h-4" />
        </button>

        {/* Paper Trading Banner (PRD Section 19) */}
        <div className="inline-flex items-center space-x-1.5 px-2.5 py-0.5 rounded-xs bg-amber-500/15 text-amber-400 text-[11px] font-bold mb-3 border border-amber-500/30">
          <ShieldAlert className="w-3.5 h-3.5" />
          <span>VIRTUAL SIMULATION • NO REAL MONEY EXCHANGED</span>
        </div>

        <h2 className="text-base font-bold text-white mb-0.5">
          Review & Confirm Paper Order
        </h2>
        <p className="text-xs text-slate-400 mb-4">
          Please review your planned execution parameters and pre-trade risk allocation.
        </p>

        {/* Order Summary Box */}
        <div className="bg-slate-900/90 rounded-sm p-3.5 border border-slate-800 space-y-2 text-xs mb-3">
          <div className="flex items-center justify-between pb-2 border-b border-slate-800">
            <span className="font-bold text-sm text-white">
              {orderData.side} {orderData.quantity} × {orderData.symbol}
            </span>
            <span className={`px-2 py-0.5 rounded-xs text-[11px] font-bold ${
              orderData.side === 'BUY' ? 'bg-emerald-500/20 text-emerald-400' : 'bg-rose-500/20 text-rose-400'
            }`}>
              {orderData.type} {orderData.side}
            </span>
          </div>

          <div className="grid grid-cols-2 gap-2 text-slate-300">
            <div>
              <span className="text-slate-500 block text-[10px]">Reference / Entry Price</span>
              <span className="font-bold text-white tabular-nums">
                ₹{orderData.price.toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
              </span>
            </div>
            <div>
              <span className="text-slate-500 block text-[10px]">Total Order Value</span>
              <span className="font-bold text-white tabular-nums">
                ₹{(orderData.price * orderData.quantity).toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
              </span>
            </div>
            <div>
              <span className="text-slate-500 block text-[10px]">Stop Loss Level</span>
              <span className="font-bold text-rose-400 tabular-nums">
                {orderData.stopLoss ? `₹${orderData.stopLoss.toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}` : 'Not Set'}
              </span>
            </div>
            <div>
              <span className="text-slate-500 block text-[10px]">Profit Target Level</span>
              <span className="font-bold text-trade-green tabular-nums">
                {orderData.targetPrice ? `₹${orderData.targetPrice.toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}` : 'Discretionary'}
              </span>
            </div>
          </div>

          <div className="pt-2 border-t border-slate-800 grid grid-cols-2 gap-2">
            <div>
              <span className="text-slate-500 block text-[10px]">Maximum Planned Risk</span>
              <span className="font-bold text-rose-400 tabular-nums">
                ₹{orderData.maxRiskRupees.toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })} ({orderData.riskPercentOfAccount}%)
              </span>
            </div>
            <div>
              <span className="text-slate-500 block text-[10px]">Risk : Reward Ratio</span>
              <span className="font-bold text-slate-200 tabular-nums">1 : {orderData.riskRewardRatio}</span>
            </div>
            <div>
              <span className="text-slate-500 block text-[10px]">Estimated Brokerage & Taxes</span>
              <span className="text-slate-300 tabular-nums">₹{orderData.estimatedFees.toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</span>
            </div>
            <div>
              <span className="text-slate-500 block text-[10px]">Estimated Slippage Buffer</span>
              <span className="text-slate-300 tabular-nums">~₹{orderData.estimatedSlippage.toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</span>
            </div>
          </div>
        </div>

        {/* Training Risk Violation Warnings */}
        {isRiskViolation && (
          <div className="p-2.5 bg-rose-500/15 border border-rose-500/30 rounded-sm text-xs text-rose-300 flex items-start space-x-2 mb-3">
            <AlertTriangle className="w-4 h-4 flex-shrink-0 mt-0.5 text-rose-400" />
            <div>
              <strong className="block font-bold">Training Risk Violation Warning:</strong>
              This trade risks {orderData.riskPercentOfAccount}% of equity, which exceeds the professional 2% maximum drawdown guardrail.
            </div>
          </div>
        )}

        {isPoorRR && (
          <div className="p-2.5 bg-amber-500/15 border border-amber-500/30 rounded-sm text-xs text-amber-300 flex items-start space-x-2 mb-3">
            <AlertTriangle className="w-4 h-4 flex-shrink-0 mt-0.5 text-amber-400" />
            <div>
              <strong className="block font-bold">Sub-Optimal Asymmetry:</strong>
              Risk-to-Reward ratio (1:{orderData.riskRewardRatio}) is below the recommended 1:1.5 threshold.
            </div>
          </div>
        )}

        {/* Buttons */}
        <div className="flex items-center justify-end space-x-2.5 pt-1">
          <button
            type="button"
            onClick={onCancel}
            className="px-4 py-2 rounded-sm bg-slate-800 hover:bg-slate-750 text-slate-300 hover:text-white transition font-bold text-xs btn-terminal"
          >
            CANCEL
          </button>
          <button
            type="button"
            onClick={onConfirm}
            className={`px-5 py-2 rounded-sm font-bold text-xs transition flex items-center space-x-1.5 btn-terminal ${
              orderData.side === 'BUY'
                ? 'bg-trade-green hover:bg-emerald-500 text-slate-950'
                : 'bg-trade-red hover:bg-rose-600 text-white'
            }`}
          >
            <CheckCircle2 className="w-4 h-4" />
            <span>{orderData.side} {orderData.symbol}</span>
          </button>
        </div>
      </div>
    </div>
  );
};

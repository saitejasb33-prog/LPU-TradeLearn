import React from 'react';
import { X, Layers, ArrowUpRight, ArrowDownRight, ShieldCheck } from 'lucide-react';
import { generateMarketDepth } from '../../data/marketDepthData';

interface MarketDepthModalProps {
  isOpen: boolean;
  symbol: string;
  lastPrice: number;
  onClose: () => void;
}

export const MarketDepthModal: React.FC<MarketDepthModalProps> = ({
  isOpen,
  symbol,
  lastPrice,
  onClose
}) => {
  if (!isOpen) return null;

  const depth = generateMarketDepth(symbol, lastPrice);
  const maxQty = Math.max(
    ...depth.bids.map(b => b.quantity),
    ...depth.asks.map(a => a.quantity)
  );

  const buyPercent = Math.round((depth.totalBuyQty / (depth.totalBuyQty + depth.totalSellQty)) * 100);
  const sellPercent = 100 - buyPercent;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-fadeIn">
      <div className="relative w-full max-w-lg bg-background-card border border-slate-800 rounded-sm p-6 text-slate-100 font-mono">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-slate-800 pb-3 mb-4">
          <div className="flex items-center space-x-2">
            <Layers className="w-5 h-5 text-slate-300" />
            <div>
              <div className="flex items-center space-x-2">
                <span className="font-bold text-white text-base">{symbol}</span>
                <span className="text-[10px] px-2 py-0.5 rounded-xs bg-slate-900 border border-slate-800 text-trade-green font-bold">
                  Level 2 (5-Depth DOM)
                </span>
              </div>
              <span className="text-xs text-slate-400">LTP: ₹{lastPrice.toFixed(2)} • Spread: ₹{depth.spread.toFixed(2)}</span>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-1 text-slate-400 hover:text-white rounded-xs hover:bg-slate-800 transition"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* DOM Table */}
        <div className="grid grid-cols-2 gap-3 text-xs">
          {/* BID SIDE */}
          <div className="space-y-1">
            <div className="flex justify-between text-slate-500 font-bold border-b border-slate-800 pb-1 text-[11px]">
              <span>Orders</span>
              <span>Qty</span>
              <span className="text-trade-green">Bid (₹)</span>
            </div>

            {depth.bids.map((bid, i) => {
              const barWidth = Math.round((bid.quantity / maxQty) * 100);
              return (
                <div key={i} className="relative flex justify-between py-1 px-1.5 rounded overflow-hidden">
                  <div
                    className="absolute right-0 top-0 bottom-0 bg-emerald-500/10 pointer-events-none"
                    style={{ width: `${barWidth}%` }}
                  />
                  <span className="text-slate-400 z-10">{bid.orders}</span>
                  <span className="text-slate-200 z-10">{bid.quantity.toLocaleString()}</span>
                  <span className="font-bold text-trade-green z-10">₹{bid.price.toFixed(2)}</span>
                </div>
              );
            })}

            <div className="flex justify-between pt-2 border-t border-slate-800 text-[11px] font-bold">
              <span className="text-slate-400">Total Bids</span>
              <span className="text-trade-green">{depth.totalBuyQty.toLocaleString()}</span>
            </div>
          </div>

          {/* ASK SIDE */}
          <div className="space-y-1">
            <div className="flex justify-between text-slate-500 font-bold border-b border-slate-800 pb-1 text-[11px]">
              <span className="text-trade-red">Ask (₹)</span>
              <span>Qty</span>
              <span>Orders</span>
            </div>

            {depth.asks.map((ask, i) => {
              const barWidth = Math.round((ask.quantity / maxQty) * 100);
              return (
                <div key={i} className="relative flex justify-between py-1 px-1.5 rounded overflow-hidden">
                  <div
                    className="absolute left-0 top-0 bottom-0 bg-rose-500/10 pointer-events-none"
                    style={{ width: `${barWidth}%` }}
                  />
                  <span className="font-bold text-trade-red z-10">₹{ask.price.toFixed(2)}</span>
                  <span className="text-slate-200 z-10">{ask.quantity.toLocaleString()}</span>
                  <span className="text-slate-400 z-10">{ask.orders}</span>
                </div>
              );
            })}

            <div className="flex justify-between pt-2 border-t border-slate-800 text-[11px] font-bold">
              <span className="text-slate-400">Total Asks</span>
              <span className="text-trade-red">{depth.totalSellQty.toLocaleString()}</span>
            </div>
          </div>
        </div>

        {/* Total Buy vs Sell Meter */}
        <div className="mt-4 pt-3 border-t border-slate-800 space-y-1.5">
          <div className="flex justify-between text-[11px]">
            <span className="text-trade-green font-bold">Buyers {buyPercent}%</span>
            <span className="text-trade-red font-bold">Sellers {sellPercent}%</span>
          </div>
          <div className="h-2 w-full bg-slate-800 rounded-full overflow-hidden flex">
            <div className="bg-trade-green transition-all" style={{ width: `${buyPercent}%` }} />
            <div className="bg-trade-red transition-all" style={{ width: `${sellPercent}%` }} />
          </div>
        </div>
      </div>
    </div>
  );
};

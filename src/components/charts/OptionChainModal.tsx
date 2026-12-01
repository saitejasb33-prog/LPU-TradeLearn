import React from 'react';
import { X, Layers, TrendingUp, ShieldCheck } from 'lucide-react';
import { generateOptionChain } from '../../data/optionChainData';

interface OptionChainModalProps {
  isOpen: boolean;
  symbol: string;
  lastPrice: number;
  onClose: () => void;
  onSelectOption?: (strike: number, type: 'CE' | 'PE', price: number) => void;
}

export const OptionChainModal: React.FC<OptionChainModalProps> = ({
  isOpen,
  symbol,
  lastPrice,
  onClose,
  onSelectOption
}) => {
  if (!isOpen) return null;

  const data = generateOptionChain(symbol, lastPrice);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-2 sm:p-4 bg-black/85 backdrop-blur-sm animate-fadeIn">
      <div className="relative w-full max-w-4xl bg-background-card border border-slate-800 rounded-sm p-4 sm:p-6 text-slate-100 font-mono flex flex-col max-h-[90vh]">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-slate-800 pb-3 mb-3">
          <div>
            <div className="flex items-center space-x-2">
              <span className="font-extrabold text-white text-lg">{symbol} Option Chain</span>
              <span className="text-[10px] px-2 py-0.5 rounded-xs bg-slate-800 text-slate-200 border border-slate-700 font-bold">
                {data.expiryDate}
              </span>
            </div>
            <span className="text-xs text-slate-400">Spot Reference: ₹{lastPrice.toFixed(2)}</span>
          </div>

          <button
            onClick={onClose}
            className="p-1 text-slate-400 hover:text-white rounded-xs hover:bg-slate-800 transition"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Option Chain Table */}
        <div className="overflow-x-auto flex-1">
          <table className="w-full text-xs text-center border-collapse">
            <thead>
              <tr className="bg-slate-900 border-b border-slate-800 text-[10px] text-slate-400">
                <th colSpan={4} className="py-1.5 border-r border-slate-800 text-trade-green font-bold uppercase">
                  Calls (CE)
                </th>
                <th className="py-1.5 px-3 bg-slate-950 text-white font-extrabold uppercase">
                  Strike
                </th>
                <th colSpan={4} className="py-1.5 border-l border-slate-800 text-trade-red font-bold uppercase">
                  Puts (PE)
                </th>
              </tr>
              <tr className="bg-slate-900/60 border-b border-slate-800 text-[9px] text-slate-500">
                <th className="py-1.5 px-2">OI</th>
                <th className="py-1.5 px-2 hidden sm:table-cell">Vol</th>
                <th className="py-1.5 px-2">IV</th>
                <th className="py-1.5 px-2 text-trade-green">LTP (₹)</th>
                <th className="py-1.5 px-3 bg-slate-950 text-slate-300 font-bold">Strike</th>
                <th className="py-1.5 px-2 text-trade-red">LTP (₹)</th>
                <th className="py-1.5 px-2">IV</th>
                <th className="py-1.5 px-2 hidden sm:table-cell">Vol</th>
                <th className="py-1.5 px-2">OI</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/60">
              {data.strikes.map((s) => {
                return (
                  <tr
                    key={s.strikePrice}
                    className={`hover:bg-slate-850/60 transition ${
                      s.isATM ? 'bg-amber-500/10 font-bold' : ''
                    }`}
                  >
                    {/* CALL SIDE */}
                    <td className="py-2 px-2 text-slate-400">{s.call.oi.toLocaleString()}</td>
                    <td className="py-2 px-2 text-slate-500 hidden sm:table-cell">{s.call.volume.toLocaleString()}</td>
                    <td className="py-2 px-2 text-slate-400">{s.call.iv}%</td>
                    <td className="py-2 px-2 font-bold text-trade-green">
                      <button
                        onClick={() => onSelectOption && onSelectOption(s.strikePrice, 'CE', s.call.ltp)}
                        className="hover:underline"
                        title="Simulate Call Order"
                      >
                        ₹{s.call.ltp.toFixed(1)}
                      </button>
                    </td>

                    {/* STRIKE */}
                    <td className={`py-2 px-3 bg-slate-950 font-bold ${
                      s.isATM ? 'text-amber-400 border-x border-amber-500/30' : 'text-slate-100'
                    }`}>
                      {s.strikePrice} {s.isATM && <span className="text-[9px] text-amber-400 block">ATM</span>}
                    </td>

                    {/* PUT SIDE */}
                    <td className="py-2 px-2 font-bold text-trade-red">
                      <button
                        onClick={() => onSelectOption && onSelectOption(s.strikePrice, 'PE', s.put.ltp)}
                        className="hover:underline"
                        title="Simulate Put Order"
                      >
                        ₹{s.put.ltp.toFixed(1)}
                      </button>
                    </td>
                    <td className="py-2 px-2 text-slate-400">{s.put.iv}%</td>
                    <td className="py-2 px-2 text-slate-500 hidden sm:table-cell">{s.put.volume.toLocaleString()}</td>
                    <td className="py-2 px-2 text-slate-400">{s.put.oi.toLocaleString()}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

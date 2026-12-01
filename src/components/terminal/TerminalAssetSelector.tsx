import React, { useState, useRef, useEffect, useMemo } from 'react';
import { Search, X, ChevronDown, TrendingUp, TrendingDown, ArrowUpRight, ArrowDownRight, Layers } from 'lucide-react';
import { Instrument } from '../../types';

interface TerminalAssetSelectorProps {
  instruments: Instrument[];
  selectedSymbol: string;
  onSelectSymbol: (symbol: string) => void;
  className?: string;
}

export const TerminalAssetSelector: React.FC<TerminalAssetSelectorProps> = ({
  instruments,
  selectedSymbol,
  onSelectSymbol,
  className = '',
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [isOpen, setIsOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const currentInstrument = useMemo(() => {
    return instruments.find(i => i.symbol === selectedSymbol) || instruments[0];
  }, [instruments, selectedSymbol]);

  // Filter instruments based on search query
  const filteredInstruments = useMemo(() => {
    const q = searchQuery.toLowerCase().trim();
    if (!q) return instruments;
    return instruments.filter(
      inst =>
        inst.symbol.toLowerCase().includes(q) ||
        inst.name.toLowerCase().includes(q) ||
        inst.category.toLowerCase().includes(q)
    );
  }, [instruments, searchQuery]);

  // Close dropdown on outside click
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleSelect = (symbol: string) => {
    onSelectSymbol(symbol);
    setIsOpen(false);
    setSearchQuery('');
  };

  const isPositive = (currentInstrument?.change ?? 0) >= 0;

  return (
    <div ref={containerRef} className={`relative font-sans select-none ${className}`}>
      {/* 1. Main Active Asset Bar + Quick Switcher Strip */}
      <div className="bg-slate-900/90 border border-slate-800/80 rounded-2xl p-3 sm:p-4 shadow-md space-y-3">
        {/* Top Row: Active Asset Hero Display & Search Trigger */}
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3">
          {/* Active Asset Details */}
          <div className="flex items-center space-x-3 sm:space-x-4">
            <div className="w-10 h-10 sm:w-11 sm:h-11 rounded-xl bg-slate-950 border border-slate-800 flex items-center justify-center font-mono font-black text-emerald-400 text-sm sm:text-base flex-shrink-0 shadow-inner">
              {currentInstrument?.symbol?.slice(0, 2) || 'TL'}
            </div>
            <div>
              <div className="flex items-center space-x-2">
                <h1 className="text-base sm:text-lg font-black text-white font-mono tracking-tight">
                  {currentInstrument?.symbol}
                </h1>
                <span className="px-2 py-0.5 rounded-full bg-slate-800 text-[10px] text-slate-300 font-mono font-medium border border-slate-700/60">
                  {currentInstrument?.category}
                </span>
                <span className="text-[10px] text-slate-400 font-mono hidden sm:inline">
                  Lot: {currentInstrument?.lotSize || 1}
                </span>
              </div>
              <p className="text-[11px] text-slate-400 truncate max-w-[200px] sm:max-w-[320px]">
                {currentInstrument?.name}
              </p>
            </div>
          </div>

          {/* Live Price & Day Range */}
          <div className="flex items-center justify-between lg:justify-end space-x-4 sm:space-x-6">
            <div className="text-left lg:text-right font-mono">
              <div className="flex items-baseline space-x-1.5 lg:justify-end">
                <span className="text-xs text-slate-400 font-sans">LTP</span>
                <span className="text-lg sm:text-2xl font-black text-white tabular-nums tracking-tight">
                  ₹{(currentInstrument?.lastPrice ?? 0).toLocaleString('en-IN', {
                    minimumFractionDigits: 2,
                    maximumFractionDigits: 2
                  })}
                </span>
              </div>
              <div className={`text-xs font-bold tabular-nums flex items-center lg:justify-end space-x-1 ${
                isPositive ? 'text-trade-green' : 'text-trade-red'
              }`}>
                {isPositive ? <ArrowUpRight className="w-3.5 h-3.5" /> : <ArrowDownRight className="w-3.5 h-3.5" />}
                <span>
                  {isPositive ? '+' : ''}{(currentInstrument?.change ?? 0).toFixed(2)} ({isPositive ? '+' : ''}{(currentInstrument?.changePercent ?? 0).toFixed(2)}%)
                </span>
              </div>
            </div>

            {/* Quick Search Toggle / Input */}
            <div className="relative min-w-[140px] sm:min-w-[220px]">
              <div className="relative">
                <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-2.5" />
                <input
                  ref={inputRef}
                  type="text"
                  placeholder="Search asset (e.g. TCS)..."
                  value={searchQuery}
                  onFocus={() => setIsOpen(true)}
                  onChange={(e) => {
                    setSearchQuery(e.target.value);
                    if (!isOpen) setIsOpen(true);
                  }}
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl pl-8 pr-7 py-1.5 text-xs text-white placeholder-slate-500 font-mono focus:outline-none focus:border-emerald-500/80 transition shadow-inner"
                />
                {searchQuery ? (
                  <button
                    onClick={() => {
                      setSearchQuery('');
                      inputRef.current?.focus();
                    }}
                    className="absolute right-2 top-2 text-slate-400 hover:text-white p-0.5"
                  >
                    <X className="w-3 h-3" />
                  </button>
                ) : (
                  <button
                    onClick={() => setIsOpen(!isOpen)}
                    className="absolute right-2 top-2 text-slate-400 hover:text-white p-0.5"
                  >
                    <ChevronDown className={`w-3 h-3 transition-transform ${isOpen ? 'rotate-180' : ''}`} />
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Row: Quick Select Chips for All Supported Instruments */}
        <div className="pt-2 border-t border-slate-800/80">
          <div className="flex items-center space-x-1.5 overflow-x-auto scrollbar-none pb-0.5 text-xs font-mono">
            <span className="text-[10px] uppercase font-bold text-slate-500 tracking-wider flex-shrink-0 mr-1 hidden sm:inline">
              Assets:
            </span>
            {instruments.map((inst) => {
              const isSelected = inst.symbol === selectedSymbol;
              const isPos = inst.change >= 0;
              return (
                <button
                  key={inst.symbol}
                  onClick={() => handleSelect(inst.symbol)}
                  className={`flex-shrink-0 flex items-center space-x-1.5 px-2.5 py-1 rounded-xl transition cursor-pointer text-[11px] ${
                    isSelected
                      ? 'bg-emerald-500/15 border border-emerald-500/50 text-emerald-300 font-bold shadow-sm'
                      : 'bg-slate-950/80 border border-slate-800/80 text-slate-400 hover:text-white hover:bg-slate-800/80'
                  }`}
                >
                  <span className={isSelected ? 'text-emerald-300 font-black' : 'text-slate-200'}>
                    {inst.symbol}
                  </span>
                  <span className={`tabular-nums text-[10px] ${isPos ? 'text-trade-green' : 'text-trade-red'}`}>
                    ₹{inst.lastPrice >= 1000 ? Math.round(inst.lastPrice).toLocaleString('en-IN') : inst.lastPrice.toFixed(1)}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* 2. Dropdown Results Menu */}
      {isOpen && (
        <div className="absolute top-full left-0 right-0 mt-1 z-50 bg-slate-950 border border-slate-800 rounded-2xl shadow-2xl overflow-hidden animate-fadeIn">
          <div className="p-2 border-b border-slate-800 flex items-center justify-between text-[11px] font-mono text-slate-400 px-3">
            <span>Select Trading Instrument ({filteredInstruments.length} Available)</span>
            <button
              onClick={() => setIsOpen(false)}
              className="text-slate-400 hover:text-white p-0.5"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          </div>

          <div className="max-h-72 overflow-y-auto divide-y divide-slate-800/60">
            {filteredInstruments.length === 0 ? (
              <div className="p-6 text-center text-xs font-mono text-slate-500">
                No matching instruments found for "{searchQuery}".
              </div>
            ) : (
              filteredInstruments.map((inst) => {
                const isSelected = inst.symbol === selectedSymbol;
                const isPos = inst.change >= 0;

                return (
                  <div
                    key={inst.symbol}
                    onClick={() => handleSelect(inst.symbol)}
                    className={`p-3 flex items-center justify-between cursor-pointer transition ${
                      isSelected
                        ? 'bg-emerald-500/10 border-l-4 border-emerald-500'
                        : 'hover:bg-slate-900/90'
                    }`}
                  >
                    <div className="flex items-center space-x-3">
                      <div className={`w-8 h-8 rounded-lg flex items-center justify-center font-mono font-bold text-xs ${
                        isSelected ? 'bg-emerald-500/20 text-emerald-400' : 'bg-slate-900 text-slate-300'
                      }`}>
                        {inst.symbol.slice(0, 2)}
                      </div>
                      <div>
                        <div className="flex items-center space-x-2">
                          <span className="font-bold text-xs font-mono text-white">
                            {inst.symbol}
                          </span>
                          <span className="text-[10px] px-1.5 py-0.2 rounded-full bg-slate-800 text-slate-400 font-mono">
                            {inst.category}
                          </span>
                          <span className="text-[10px] text-slate-500 font-mono">
                            Lot: {inst.lotSize}
                          </span>
                        </div>
                        <p className="text-[11px] text-slate-400 truncate max-w-[220px] sm:max-w-xs">
                          {inst.name}
                        </p>
                      </div>
                    </div>

                    <div className="text-right font-mono">
                      <div className="text-xs sm:text-sm font-bold text-white tabular-nums">
                        ₹{inst.lastPrice.toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                      </div>
                      <div className={`text-[10px] tabular-nums font-semibold ${isPos ? 'text-trade-green' : 'text-trade-red'}`}>
                        {isPos ? '+' : ''}{inst.change.toFixed(2)} ({isPos ? '+' : ''}{inst.changePercent.toFixed(2)}%)
                      </div>
                    </div>
                  </div>
                );
              })
            )}
          </div>
        </div>
      )}
    </div>
  );
};

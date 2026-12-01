import React, { useState, useMemo } from 'react';
import { INITIAL_INSTRUMENTS } from '../../data/marketData';
import {
  Search,
  TrendingUp,
  TrendingDown,
  BarChart2,
  Filter,
  ArrowUpDown,
  LogIn,
  ShieldAlert,
  ChevronRight
} from 'lucide-react';
import { BrandLogo } from '../common/BrandLogo';

interface PublicMarketsViewProps {
  onSelectInstrument?: (symbol: string) => void;
  onSignIn?: () => void;
}

type SortKey = 'symbol' | 'price' | 'change';
type SortDir = 'asc' | 'desc';
type Category = 'All' | 'Index' | 'Banking' | 'Technology' | 'Energy' | 'Auto';

const CATEGORIES: Category[] = ['All', 'Index', 'Banking', 'Technology', 'Energy', 'Auto'];

export const PublicMarketsView: React.FC<PublicMarketsViewProps> = ({
  onSelectInstrument,
  onSignIn,
}) => {
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState<Category>('All');
  const [sortKey, setSortKey] = useState<SortKey>('symbol');
  const [sortDir, setSortDir] = useState<SortDir>('asc');

  const handleSort = (key: SortKey) => {
    if (sortKey === key) {
      setSortDir(d => (d === 'asc' ? 'desc' : 'asc'));
    } else {
      setSortKey(key);
      setSortDir('asc');
    }
  };

  const filtered = useMemo(() => {
    let list = [...INITIAL_INSTRUMENTS];
    if (category !== 'All') {
      list = list.filter(i => i.category === category);
    }
    if (search.trim()) {
      const q = search.trim().toLowerCase();
      list = list.filter(
        i => i.symbol.toLowerCase().includes(q) || i.name.toLowerCase().includes(q)
      );
    }
    list.sort((a, b) => {
      let av: string | number = '';
      let bv: string | number = '';
      if (sortKey === 'symbol') { av = a.symbol; bv = b.symbol; }
      else if (sortKey === 'price') { av = a.lastPrice; bv = b.lastPrice; }
      else if (sortKey === 'change') { av = a.changePercent; bv = b.changePercent; }
      if (typeof av === 'string') {
        return sortDir === 'asc' ? av.localeCompare(bv as string) : (bv as string).localeCompare(av);
      }
      return sortDir === 'asc' ? (av as number) - (bv as number) : (bv as number) - (av as number);
    });
    return list;
  }, [search, category, sortKey, sortDir]);

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col">
      {/* Header */}
      <header className="border-b border-slate-800 bg-slate-950/90 backdrop-blur-md sticky top-0 z-30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <BrandLogo size="md" />
          <div className="flex items-center gap-3">
            <button
              onClick={onSignIn}
              className="flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium bg-slate-800 hover:bg-slate-700 text-white border border-slate-700 transition"
            >
              <LogIn className="w-4 h-4" />
              Sign In
            </button>
            <button
              onClick={onSignIn}
              className="px-4 py-2 rounded-lg text-sm font-bold bg-emerald-500 hover:bg-emerald-400 text-slate-950 transition"
            >
              Get Started
            </button>
          </div>
        </div>
      </header>

      {/* Disclaimer */}
      <div className="bg-amber-500/10 border-b border-amber-500/20 py-2 px-4 text-center">
        <div className="inline-flex items-center space-x-2 text-xs font-semibold text-amber-400">
          <ShieldAlert className="w-4 h-4" />
          <span>Simulated data for educational use only — Not real market prices</span>
        </div>
      </div>

      <main className="flex-1 max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-8">
        {/* Page Header */}
        <div className="mb-8">
          <div className="flex items-center gap-2 mb-2">
            <BarChart2 className="w-6 h-6 text-emerald-400" />
            <h1 className="text-2xl font-extrabold text-white">Market Explorer</h1>
          </div>
          <p className="text-slate-400 text-sm">
            NSE India Educational Reference — Browse instruments, filter by sector, and explore price data
          </p>
        </div>

        {/* Search + Sort Bar */}
        <div className="flex flex-col sm:flex-row gap-3 mb-5">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
            <input
              type="text"
              placeholder="Search symbol or company name…"
              value={search}
              onChange={e => setSearch(e.target.value)}
              className="w-full bg-slate-900 border border-slate-800 rounded-xl pl-9 pr-4 py-2.5 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-emerald-500/50 transition"
            />
          </div>
          <div className="flex gap-2 flex-wrap">
            <button
              onClick={() => handleSort('symbol')}
              className={`flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs font-medium border transition ${
                sortKey === 'symbol'
                  ? 'bg-emerald-500/10 border-emerald-500/40 text-emerald-400'
                  : 'bg-slate-900 border-slate-800 text-slate-400 hover:text-white hover:border-slate-700'
              }`}
            >
              <ArrowUpDown className="w-3 h-3" />
              Symbol
            </button>
            <button
              onClick={() => handleSort('price')}
              className={`flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs font-medium border transition ${
                sortKey === 'price'
                  ? 'bg-emerald-500/10 border-emerald-500/40 text-emerald-400'
                  : 'bg-slate-900 border-slate-800 text-slate-400 hover:text-white hover:border-slate-700'
              }`}
            >
              <ArrowUpDown className="w-3 h-3" />
              Price
            </button>
            <button
              onClick={() => handleSort('change')}
              className={`flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs font-medium border transition ${
                sortKey === 'change'
                  ? 'bg-emerald-500/10 border-emerald-500/40 text-emerald-400'
                  : 'bg-slate-900 border-slate-800 text-slate-400 hover:text-white hover:border-slate-700'
              }`}
            >
              <ArrowUpDown className="w-3 h-3" />
              Change%
            </button>
          </div>
        </div>

        {/* Category Tabs */}
        <div className="flex gap-2 flex-wrap mb-6">
          {CATEGORIES.map(cat => (
            <button
              key={cat}
              onClick={() => setCategory(cat)}
              className={`px-3 py-1.5 rounded-lg text-xs font-medium border transition ${
                category === cat
                  ? 'bg-emerald-500/10 border-emerald-500/40 text-emerald-400'
                  : 'bg-slate-900 border-slate-800 text-slate-400 hover:text-white hover:border-slate-700'
              }`}
            >
              {cat}
            </button>
          ))}
          <span className="ml-auto text-xs text-slate-500 self-center">
            <Filter className="w-3 h-3 inline mr-1" />
            {filtered.length} instruments
          </span>
        </div>

        {/* Table */}
        {filtered.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-24 text-center">
            <Search className="w-10 h-10 text-slate-700 mb-4" />
            <h3 className="text-white font-bold mb-1">No instruments found</h3>
            <p className="text-slate-500 text-sm">Try adjusting your search or filter</p>
          </div>
        ) : (
          <div className="bg-slate-900 border border-slate-800 rounded-xl overflow-hidden">
            {/* Desktop Table */}
            <div className="hidden md:block overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-slate-800 text-slate-500 text-xs uppercase tracking-wider">
                    <th className="text-left px-5 py-3 font-semibold">Symbol</th>
                    <th className="text-left px-5 py-3 font-semibold">Name</th>
                    <th className="text-right px-5 py-3 font-semibold">LTP</th>
                    <th className="text-right px-5 py-3 font-semibold">Change</th>
                    <th className="text-right px-5 py-3 font-semibold">Change%</th>
                    <th className="text-right px-5 py-3 font-semibold">High</th>
                    <th className="text-right px-5 py-3 font-semibold">Low</th>
                    <th className="text-right px-5 py-3 font-semibold">Volume</th>
                    <th className="text-right px-5 py-3 font-semibold"></th>
                  </tr>
                </thead>
                <tbody>
                  {filtered.map((inst, idx) => {
                    const isPos = inst.changePercent >= 0;
                    return (
                      <tr
                        key={inst.symbol}
                        className={`border-b border-slate-800/50 hover:bg-slate-800/40 transition ${
                          idx % 2 === 0 ? '' : 'bg-slate-800/10'
                        }`}
                      >
                        <td className="px-5 py-3">
                          <span className="font-mono font-bold text-white">{inst.symbol}</span>
                        </td>
                        <td className="px-5 py-3 text-slate-300">{inst.name}</td>
                        <td className="px-5 py-3 text-right font-mono text-white">
                          ₹{inst.lastPrice.toLocaleString('en-IN', { minimumFractionDigits: 2 })}
                        </td>
                        <td className={`px-5 py-3 text-right font-mono ${isPos ? 'text-emerald-400' : 'text-rose-400'}`}>
                          {isPos ? '+' : ''}{inst.change.toFixed(2)}
                        </td>
                        <td className={`px-5 py-3 text-right font-mono font-bold ${isPos ? 'text-emerald-400' : 'text-rose-400'}`}>
                          <span className={`inline-flex items-center gap-1 px-2 py-0.5 rounded text-xs ${
                            isPos ? 'bg-emerald-500/10' : 'bg-rose-500/10'
                          }`}>
                            {isPos ? <TrendingUp className="w-3 h-3" /> : <TrendingDown className="w-3 h-3" />}
                            {isPos ? '+' : ''}{inst.changePercent.toFixed(2)}%
                          </span>
                        </td>
                        <td className="px-5 py-3 text-right font-mono text-slate-400">
                          ₹{inst.high.toLocaleString('en-IN', { minimumFractionDigits: 2 })}
                        </td>
                        <td className="px-5 py-3 text-right font-mono text-slate-400">
                          ₹{inst.low.toLocaleString('en-IN', { minimumFractionDigits: 2 })}
                        </td>
                        <td className="px-5 py-3 text-right font-mono text-slate-400">{inst.volume}</td>
                        <td className="px-5 py-3 text-right">
                          <button
                            onClick={() => onSelectInstrument?.(inst.symbol)}
                            className="flex items-center gap-1 ml-auto px-3 py-1.5 rounded-lg text-xs font-medium bg-emerald-500/10 hover:bg-emerald-500/20 text-emerald-400 border border-emerald-500/20 hover:border-emerald-500/40 transition"
                          >
                            View Chart
                            <ChevronRight className="w-3 h-3" />
                          </button>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>

            {/* Mobile Cards */}
            <div className="md:hidden divide-y divide-slate-800">
              {filtered.map(inst => {
                const isPos = inst.changePercent >= 0;
                return (
                  <div key={inst.symbol} className="px-4 py-4 hover:bg-slate-800/40 transition">
                    <div className="flex items-start justify-between mb-2">
                      <div>
                        <div className="font-mono font-bold text-white">{inst.symbol}</div>
                        <div className="text-xs text-slate-400">{inst.name}</div>
                      </div>
                      <span className={`inline-flex items-center gap-1 px-2 py-0.5 rounded text-xs font-bold ${
                        isPos ? 'bg-emerald-500/10 text-emerald-400' : 'bg-rose-500/10 text-rose-400'
                      }`}>
                        {isPos ? <TrendingUp className="w-3 h-3" /> : <TrendingDown className="w-3 h-3" />}
                        {isPos ? '+' : ''}{inst.changePercent.toFixed(2)}%
                      </span>
                    </div>
                    <div className="flex items-center justify-between text-sm">
                      <div>
                        <span className="font-mono font-bold text-white">
                          ₹{inst.lastPrice.toLocaleString('en-IN', { minimumFractionDigits: 2 })}
                        </span>
                        <span className={`ml-2 text-xs font-mono ${isPos ? 'text-emerald-400' : 'text-rose-400'}`}>
                          {isPos ? '+' : ''}{inst.change.toFixed(2)}
                        </span>
                      </div>
                      <button
                        onClick={() => onSelectInstrument?.(inst.symbol)}
                        className="flex items-center gap-1 px-3 py-1.5 rounded-lg text-xs font-medium bg-emerald-500/10 hover:bg-emerald-500/20 text-emerald-400 border border-emerald-500/20 transition"
                      >
                        View Chart
                        <ChevronRight className="w-3 h-3" />
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* Sign-in CTA */}
        <div className="mt-10 bg-slate-900 border border-slate-800 rounded-xl p-6 text-center">
          <h3 className="text-white font-bold text-lg mb-2">Ready to Practice Trading?</h3>
          <p className="text-slate-400 text-sm mb-4">
            Create a free account to access the Paper Trading Simulator with ₹1,00,000 virtual capital.
          </p>
          <button
            onClick={onSignIn}
            className="px-6 py-3 rounded-lg font-bold bg-emerald-500 hover:bg-emerald-400 text-slate-950 transition"
          >
            Get Started — It's Free
          </button>
        </div>
      </main>

      {/* Footer */}
      <footer className="border-t border-slate-800 py-6 px-4 text-center text-xs text-slate-500">
        © {new Date().getFullYear()} LPU TradeLearn — Paper Trading Only · Educational Use · Not Financial Advice
      </footer>
    </div>
  );
};

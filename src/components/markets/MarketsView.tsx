import React, { useState } from 'react';
import { 
  Search, 
  Star, 
  TrendingUp, 
  TrendingDown, 
  ArrowUpRight, 
  ArrowDownRight, 
  LineChart, 
  Layers, 
  ShieldAlert,
  SlidersHorizontal 
} from 'lucide-react';
import { useTradeStore } from '../../store/tradeStore';
import { useTranslation } from '../../context/ThemeLanguageContext';
import { Instrument } from '../../types';

interface MarketsViewProps {
  onSelectInstrument: (symbol: string, action?: 'chart' | 'trade') => void;
}

export const MarketsView: React.FC<MarketsViewProps> = ({ onSelectInstrument }) => {
  const store = useTradeStore();
  const { t } = useTranslation();
  const instruments = store.instruments;

  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [onlyWatchlist, setOnlyWatchlist] = useState(false);

  const categories = ['All', 'Index', 'Banking', 'Technology', 'Energy', 'Auto'];

  const filteredInstruments = instruments.filter(item => {
    const matchesSearch = item.symbol.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          item.name.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = selectedCategory === 'All' || item.category === selectedCategory;
    const matchesWatchlist = !onlyWatchlist || item.isWatchlisted;
    return matchesSearch && matchesCategory && matchesWatchlist;
  });

  return (
    <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 py-6 space-y-6 animate-fadeIn">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-800 pb-5">
        <div>
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-trade-green/10 text-trade-green text-xs font-semibold mb-2 border border-trade-green/20">
            <Layers className="w-3.5 h-3.5" />
            <span>NSE India Equity & Index Universe</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
            {t('markets_title', 'Markets & Watchlist')}
          </h1>
          <p className="text-xs sm:text-sm text-slate-400 mt-1">
            {t('markets_subtitle', 'Browse genuine reference prices, track intraday metrics, and manage your custom watchlists.')}
          </p>
        </div>

        {/* Market Status Pill */}
        <div className="flex items-center space-x-2 bg-slate-900 px-3 py-1.5 rounded-xl border border-slate-800 text-xs font-mono">
          <span className="w-2 h-2 rounded-full bg-trade-green animate-pulse"></span>
          <span className="text-slate-300 font-semibold">Simulated NSE Feed</span>
          <span className="text-slate-500">|</span>
          <span className="text-amber-400">PAPER MODE</span>
        </div>
      </div>

      {/* Filter & Search Toolbar */}
      <div className="flex flex-col md:flex-row items-stretch md:items-center justify-between gap-3">
        {/* Search Input */}
        <div className="relative flex-1 max-w-md">
          <Search className="w-4 h-4 text-slate-500 absolute left-3.5 top-3" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder={t('markets_searchPlaceholder', 'Search symbol (e.g. NIFTY, RELIANCE, TCS)...')}
            className="w-full bg-background-card border border-slate-800 rounded-xl pl-10 pr-4 py-2 text-xs sm:text-sm text-white placeholder-slate-500 focus:outline-none focus:border-trade-accent"
          />
        </div>

        {/* Category Pills & Watchlist Toggle */}
        <div className="flex flex-wrap items-center gap-1.5 text-xs font-mono">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-3 py-1.5 rounded-lg transition ${
                selectedCategory === cat
                  ? 'bg-trade-accent text-white font-bold'
                  : 'bg-slate-900 text-slate-400 hover:text-white border border-slate-800'
              }`}
            >
              {cat === 'All' ? t('markets_all', 'All') : cat}
            </button>
          ))}

          <button
            onClick={() => setOnlyWatchlist(!onlyWatchlist)}
            className={`flex items-center space-x-1 px-3 py-1.5 rounded-lg transition border ${
              onlyWatchlist
                ? 'bg-amber-500/20 text-amber-300 border-amber-500/40 font-bold'
                : 'bg-slate-900 text-slate-400 hover:text-white border-slate-800'
            }`}
          >
            <Star className={`w-3.5 h-3.5 ${onlyWatchlist ? 'fill-amber-400 text-amber-400' : ''}`} />
            <span>{t('dashboard_recentTrades', 'Watchlist Only')}</span>
          </button>
        </div>
      </div>

      {/* Markets Table */}
      <div className="bg-background-card border border-slate-800 rounded-2xl overflow-hidden shadow-xl">
        <div className="overflow-x-auto">
          <table className="w-full text-xs font-mono text-left">
            <thead>
              <tr className="text-slate-500 border-b border-slate-800 bg-slate-900/60 text-[11px]">
                <th className="py-3 px-4 w-10">★</th>
                <th className="py-3 px-4">{t('markets_colSymbol', 'Instrument')}</th>
                <th className="py-3 px-4 text-right">{t('markets_colPrice', 'Last Price')}</th>
                <th className="py-3 px-4 text-right">{t('markets_colChange', 'Change (₹ / %)')}</th>
                <th className="py-3 px-4 text-right hidden sm:table-cell">{t('markets_colHigh', 'High')} / {t('markets_colLow', 'Low')}</th>
                <th className="py-3 px-4 text-right hidden md:table-cell">{t('markets_colVolume', 'Volume')}</th>
                <th className="py-3 px-4 text-right">{t('markets_colAction', 'Actions')}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/60">
              {filteredInstruments.map((item) => {
                const isPositive = item.change >= 0;

                return (
                  <tr key={item.symbol} className="hover:bg-slate-900/40 transition">
                    {/* Star / Watchlist button */}
                    <td className="py-3 px-4">
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          store.toggleWatchlist(item.symbol);
                        }}
                        className="p-1 rounded hover:bg-slate-800 text-slate-500 hover:text-amber-400 transition"
                      >
                        <Star className={`w-4 h-4 ${item.isWatchlisted ? 'fill-amber-400 text-amber-400' : ''}`} />
                      </button>
                    </td>

                    {/* Symbol & Category */}
                    <td className="py-3 px-4">
                      <div className="flex items-center space-x-2">
                        <span className="font-bold text-sm text-white">{item.symbol}</span>
                        <span className="px-1.5 py-0.5 rounded text-[9px] bg-slate-800 text-slate-400 border border-slate-700">
                          {item.category}
                        </span>
                      </div>
                      <div className="text-[11px] text-slate-400 truncate max-w-[160px] sm:max-w-none">
                        {item.name}
                      </div>
                    </td>

                    {/* Last Price */}
                    <td className="py-3 px-4 text-right font-bold text-sm text-slate-100">
                      ₹{item.lastPrice.toFixed(2)}
                    </td>

                    {/* Change */}
                    <td className={`py-3 px-4 text-right font-semibold ${isPositive ? 'text-trade-green' : 'text-trade-red'}`}>
                      <div className="flex items-center justify-end space-x-0.5">
                        {isPositive ? <ArrowUpRight className="w-3.5 h-3.5" /> : <ArrowDownRight className="w-3.5 h-3.5" />}
                        <span>{isPositive ? '+' : ''}{item.change.toFixed(2)}</span>
                      </div>
                      <div className="text-[10px]">
                        ({isPositive ? '+' : ''}{item.changePercent.toFixed(2)}%)
                      </div>
                    </td>

                    {/* High / Low */}
                    <td className="py-3 px-4 text-right text-slate-300 hidden sm:table-cell">
                      <div>H: ₹{item.high.toFixed(2)}</div>
                      <div className="text-slate-500 text-[10px]">L: ₹{item.low.toFixed(2)}</div>
                    </td>

                    {/* Volume */}
                    <td className="py-3 px-4 text-right text-slate-400 hidden md:table-cell">
                      {item.volume}
                    </td>

                    {/* Actions */}
                    <td className="py-3 px-4 text-right space-x-2">
                      <button
                        onClick={() => onSelectInstrument(item.symbol, 'chart')}
                        className="px-2.5 py-1 rounded bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white border border-slate-700 text-[11px]"
                      >
                        {t('markets_chartBtn', 'Chart')}
                      </button>
                      <button
                        onClick={() => onSelectInstrument(item.symbol, 'trade')}
                        className="px-2.5 py-1 rounded bg-trade-green/15 hover:bg-trade-green/25 text-trade-green border border-trade-green/30 font-bold text-[11px]"
                      >
                        {t('markets_tradeBtn', 'Trade')}
                      </button>
                    </td>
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

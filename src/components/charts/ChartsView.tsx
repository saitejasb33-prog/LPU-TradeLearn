import React, { useState } from 'react';
import { FinancialChart } from './FinancialChart';
import { ChartToolbar } from './ChartToolbar';
import { useTradeStore } from '../../store/tradeStore';
import { LineChart, Maximize2, RefreshCw, AlertCircle, CheckCircle2, X, TrendingUp, TrendingDown, Target, Shield } from 'lucide-react';
import { Timeframe } from '../../types';

export const ChartsView: React.FC = () => {
  const store = useTradeStore();
  const [selectedSymbol, setSelectedSymbol] = useState('NIFTY 50');
  const timeframe = store.activeTimeframe;

  const symbols = ['NIFTY 50', 'BANKNIFTY', 'FINNIFTY', 'RELIANCE', 'HDFCBANK', 'TCS', 'INFY', 'TATAMOTORS'];
  const currentCandles = store.candlesBySymbol[selectedSymbol] || [];
  const positions = store.positions.filter(p => p.symbol === selectedSymbol);
  const activePosition = positions[0];

  const currentStock = store.instruments.find(i => i.symbol === selectedSymbol) || store.instruments[0];

  const handleQuickTrade = (side: 'BUY' | 'SELL') => {
    const entryPrice = currentStock.lastPrice;
    const stopDistance = Math.round(entryPrice * 0.003 * 10) / 10; // 0.3% stop
    const targetDistance = Math.round(entryPrice * 0.007 * 10) / 10; // 0.7% target

    const stopLoss = side === 'BUY' ? entryPrice - stopDistance : entryPrice + stopDistance;
    const targetPrice = side === 'BUY' ? entryPrice + targetDistance : entryPrice - targetDistance;

    store.placeOrder({
      symbol: selectedSymbol,
      side,
      quantity: 50,
      type: 'MARKET',
      price: entryPrice,
      stopLoss,
      targetPrice
    });
  };

  return (
    <div className="max-w-7xl mx-auto px-2 sm:px-4 py-6 space-y-4 animate-fadeIn font-sans">
      {/* Real-time simulation notification alert (PRD Section 6 & 7) */}
      {store.simNotification && (
        <div className="p-3 bg-slate-900 border border-emerald-500/40 rounded-xs text-xs font-mono text-white flex items-center justify-between animate-fadeIn">
          <div className="flex items-center space-x-2">
            <span className="w-2 h-2 rounded-full bg-trade-green animate-ping" />
            <strong className="text-emerald-400">[SIMULATOR ALERT]</strong>
            <span>{store.simNotification}</span>
          </div>
          <button
            onClick={() => store.clearSimNotification()}
            className="p-1 rounded-xs text-slate-400 hover:text-white"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      )}

      {/* Header with symbol selector & quick paper execution */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-800 pb-4">
        <div className="flex items-center space-x-3">
          <LineChart className="w-5 h-5 text-slate-300" />
          <div>
            <h1 className="text-xl font-bold text-white font-mono flex items-center space-x-2 tabular-nums">
              <span>{selectedSymbol}</span>
              <span className="text-sm font-normal text-slate-400">
                ₹{currentStock.lastPrice.toLocaleString('en-IN', { minimumFractionDigits: 2 })}
              </span>
              <span className={`text-xs px-2 py-0.5 rounded-xs font-mono ${
                currentStock.change >= 0 ? 'bg-emerald-500/20 text-trade-green' : 'bg-rose-500/20 text-trade-red'
              }`}>
                {currentStock.change >= 0 ? '+' : ''}{currentStock.change.toFixed(2)} ({currentStock.changePercent.toFixed(2)}%)
              </span>
            </h1>
          </div>
        </div>

        {/* Symbol selector pills */}
        <div className="flex items-center space-x-2">
          <div className="flex bg-slate-900 rounded-xs p-1 border border-slate-800 overflow-x-auto max-w-md">
            {symbols.map(s => (
              <button
                key={s}
                onClick={() => setSelectedSymbol(s)}
                className={`px-3 py-1 rounded-xs text-xs font-mono font-bold transition whitespace-nowrap ${
                  selectedSymbol === s ? 'bg-slate-800 text-trade-green' : 'text-slate-400 hover:text-white'
                }`}
              >
                {s}
              </button>
            ))}
          </div>

          {/* Quick Trade Buttons on Chart (PRD Section 4 & 8) */}
          <div className="flex items-center space-x-1.5 font-mono text-xs">
            <button
              onClick={() => handleQuickTrade('BUY')}
              className="px-3 py-1.5 rounded-xs bg-trade-green hover:bg-emerald-500 text-slate-950 font-bold transition btn-terminal"
              title="Open Virtual Long Position with automatic 1:2.3 SL & Target"
            >
              + BUY (Paper)
            </button>
            <button
              onClick={() => handleQuickTrade('SELL')}
              className="px-3 py-1.5 rounded-xs bg-trade-red hover:bg-rose-600 text-white font-bold transition btn-terminal"
              title="Open Virtual Short Position with automatic 1:2.3 SL & Target"
            >
              - SELL (Paper)
            </button>
          </div>
        </div>
      </div>

      {/* Active Position Live Monitor Ribbon (PRD Section 6 & 10) */}
      {activePosition && (
        <div className="p-3 bg-slate-900 border border-slate-800 rounded-xs flex flex-wrap items-center justify-between gap-3 font-mono text-xs animate-fadeIn tabular-nums">
          <div className="flex items-center space-x-3">
            <span className={`px-2 py-0.5 rounded-xs font-bold text-[11px] ${
              activePosition.side === 'BUY' ? 'bg-emerald-500/20 text-emerald-400' : 'bg-rose-500/20 text-rose-400'
            }`}>
              {activePosition.side} {activePosition.quantity} QTY
            </span>
            <span className="text-slate-300">
              Avg: <strong>₹{activePosition.averagePrice.toFixed(2)}</strong>
            </span>
            <span className="text-slate-300">
              LTP: <strong className="text-white">₹{activePosition.currentPrice.toFixed(2)}</strong>
            </span>
            <span className="flex items-center space-x-1 text-rose-400">
              <Shield className="w-3.5 h-3.5" />
              <span>SL: ₹{activePosition.stopLoss?.toFixed(2) || 'None'}</span>
            </span>
            <span className="flex items-center space-x-1 text-emerald-400">
              <Target className="w-3.5 h-3.5" />
              <span>TP: ₹{activePosition.targetPrice?.toFixed(2) || 'None'}</span>
            </span>
          </div>

          <div className="flex items-center space-x-3">
            <div className={`text-sm font-black tabular-nums ${activePosition.unrealizedPnL >= 0 ? 'text-trade-green' : 'text-trade-red'}`}>
              {activePosition.unrealizedPnL >= 0 ? '+' : ''}₹{activePosition.unrealizedPnL.toFixed(2)} ({activePosition.roi.toFixed(2)}%)
            </div>
            <button
              onClick={() => store.closePosition(activePosition.id)}
              className="px-3 py-1 rounded-xs bg-slate-800 hover:bg-slate-750 text-slate-200 border border-slate-700 font-bold text-[11px] btn-terminal"
            >
              Exit Trade
            </button>
          </div>
        </div>
      )}

      {/* Chart Toolbar (PRD Section 1 & 8) */}
      <ChartToolbar
        timeframe={timeframe}
        onTimeframeChange={(tf: Timeframe) => store.setTimeframe(tf)}
      />

      {/* Financial Chart Canvas */}
      <div className="bg-background-card border border-slate-800 rounded-sm overflow-hidden">
        <FinancialChart
          candles={currentCandles}
          symbol={selectedSymbol}
          timeframe={timeframe}
          chartType={store.chartType}
          height={580}
          interactive={true}
          showVolume={store.indicators.volume}
          drawings={store.chartDrawings}
          indicators={store.indicators}
          positions={positions}
          activeDrawingTool={store.activeDrawingTool}
          onAddDrawing={(drw) => store.addChartDrawing(drw)}
          onClearDrawings={() => store.clearChartDrawings()}
          onTimeframeChange={(tf) => store.setTimeframe(tf as Timeframe)}
          onQuickBuy={() => handleQuickTrade('BUY')}
          onQuickSell={() => handleQuickTrade('SELL')}
          onClosePosition={(posId) => store.closePosition(posId)}
        />
      </div>
    </div>
  );
};

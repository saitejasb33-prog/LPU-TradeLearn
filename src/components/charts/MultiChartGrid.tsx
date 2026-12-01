import React from 'react';
import { FinancialChart } from './FinancialChart';
import { useTradeStore } from '../../store/tradeStore';
import { Candle, ChartDrawing } from '../../types';

interface MultiChartGridProps {
  primarySymbol: string;
  timeframe: string;
  entryLine?: number;
  stopLine?: number;
  targetLine?: number;
  onPriceSelect?: (price: number) => void;
  onTimeframeChange?: (tf: string) => void;
  onQuickBuy?: () => void;
  onQuickSell?: () => void;
  onClosePosition?: (positionId: string) => void;
  chartHeight?: number;
}

export const MultiChartGrid: React.FC<MultiChartGridProps> = ({
  primarySymbol,
  timeframe,
  entryLine,
  stopLine,
  targetLine,
  onPriceSelect,
  onTimeframeChange,
  onQuickBuy,
  onQuickSell,
  onClosePosition,
  chartHeight,
}) => {
  const store = useTradeStore();
  const layout = store.chartLayout;
  const multiSymbols = store.multiChartSymbols;
  const positions = store.positions;
  const orders = store.orders;
  const instruments = store.instruments;

  const renderChartSlot = (symbol: string, slotIndex: number, height: number) => {
    const candles = store.candlesBySymbol[symbol] || store.candlesBySymbol['NIFTY 50'] || [];

    return (
      <div key={slotIndex} className="flex flex-col space-y-1 relative">
        {layout !== 'SINGLE' && (
          <div className="flex items-center justify-between px-2 py-1 bg-slate-900 border border-slate-800 rounded-xs text-[11px] font-mono">
            <span className="text-slate-400">Slot {slotIndex + 1}:</span>
            <select
              value={symbol}
              onChange={(e) => store.setMultiChartSymbol(slotIndex, e.target.value)}
              className="bg-slate-950 text-white font-bold border border-slate-800 rounded-xs px-2 py-0.5 text-xs focus:outline-none"
            >
              {instruments.map((inst) => (
                <option key={inst.symbol} value={inst.symbol}>
                  {inst.symbol} (₹{inst.lastPrice.toFixed(1)})
                </option>
              ))}
            </select>
          </div>
        )}

        <FinancialChart
          candles={candles}
          symbol={symbol}
          timeframe={timeframe}
          chartType={store.chartType}
          height={height}
          entryLine={slotIndex === 0 ? entryLine : undefined}
          stopLine={slotIndex === 0 ? stopLine : undefined}
          targetLine={slotIndex === 0 ? targetLine : undefined}
          interactive={true}
          onPriceSelect={slotIndex === 0 ? onPriceSelect : undefined}
          showVolume={store.indicators.volume}
          drawings={slotIndex === 0 ? store.chartDrawings : []}
          indicators={store.indicators}
          positions={positions.filter(p => p.symbol === symbol)}
          orders={orders.filter(o => o.symbol === symbol)}
          activeDrawingTool={slotIndex === 0 ? store.activeDrawingTool : 'NONE'}
          onAddDrawing={(drw) => store.addChartDrawing(drw)}
          onClearDrawings={() => store.clearChartDrawings()}
          onTimeframeChange={onTimeframeChange}
          onQuickBuy={slotIndex === 0 ? onQuickBuy : undefined}
          onQuickSell={slotIndex === 0 ? onQuickSell : undefined}
          onClosePosition={onClosePosition}
        />
      </div>
    );
  };

  if (layout === 'SINGLE') {
    return (
      <div className="w-full">
        {renderChartSlot(primarySymbol, 0, chartHeight || 560)}
      </div>
    );
  }

  if (layout === 'DUAL') {
    const dualHeight = chartHeight ? Math.min(520, chartHeight) : 520;
    return (
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-3 w-full">
        {renderChartSlot(multiSymbols[0], 0, dualHeight)}
        {renderChartSlot(multiSymbols[1], 1, dualHeight)}
      </div>
    );
  }

  if (layout === 'QUAD') {
    return (
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 w-full">
        {renderChartSlot(multiSymbols[0], 0, 360)}
        {renderChartSlot(multiSymbols[1], 1, 360)}
        {renderChartSlot(multiSymbols[2], 2, 360)}
        {renderChartSlot(multiSymbols[3], 3, 360)}
      </div>
    );
  }

  // OCTA (8 Charts - 2 rows x 4 cols) (PRD Section 6)
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2.5 w-full">
      {multiSymbols.map((sym, idx) => renderChartSlot(sym, idx, 280))}
    </div>
  );
};

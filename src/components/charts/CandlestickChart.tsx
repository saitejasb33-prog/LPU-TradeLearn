import React, { useRef, useEffect, useState } from 'react';
import { Candle, ChartDrawing, IndicatorConfig } from '../../types';
import { Maximize2, Minimize2, Eye, Sliders, TrendingUp } from 'lucide-react';

interface CandlestickChartProps {
  candles: Candle[];
  symbol?: string;
  timeframe?: string;
  height?: number;
  entryLine?: number;
  stopLine?: number;
  targetLine?: number;
  interactive?: boolean;
  onPriceSelect?: (price: number) => void;
  showVolume?: boolean;
  drawings?: ChartDrawing[];
  indicators?: IndicatorConfig;
  onTimeframeChange?: (tf: string) => void;
}

export const CandlestickChart: React.FC<CandlestickChartProps> = ({
  candles,
  symbol = 'NIFTY 50',
  timeframe = '5 MIN',
  height = 420,
  entryLine,
  stopLine,
  targetLine,
  interactive = true,
  onPriceSelect,
  showVolume = true,
  drawings = [],
  indicators = { ema20: true, ema50: false, vwap: true, volume: true },
  onTimeframeChange
}) => {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [hoverData, setHoverData] = useState<{ candle: Candle; price: number; x: number; y: number } | null>(null);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [zoomLevel, setZoomLevel] = useState<number>(1);
  const [panOffset, setPanOffset] = useState<number>(0);
  const [isDragging, setIsDragging] = useState<boolean>(false);
  const [dragStartX, setDragStartX] = useState<number>(0);
  const touchStartDistRef = useRef<number | null>(null);
  const touchStartZoomRef = useRef<number>(1);

  // Timeframes list
  const timeframes = ['1m', '5m', '15m', '1h', '1D'];

  // Toggle fullscreen
  const toggleFullscreen = () => {
    if (!containerRef.current) return;
    if (!document.fullscreenElement) {
      containerRef.current.requestFullscreen().catch(() => {});
      setIsFullscreen(true);
    } else {
      document.exitFullscreen().catch(() => {});
      setIsFullscreen(false);
    }
  };

  useEffect(() => {
    const handleFsChange = () => {
      setIsFullscreen(!!document.fullscreenElement);
    };
    document.addEventListener('fullscreenchange', handleFsChange);
    return () => document.removeEventListener('fullscreenchange', handleFsChange);
  }, []);

  // Viewport Lock: Keep inspected historical candle locked during live updates
  const prevCandlesCountRef = useRef<number>(candles.length);
  useEffect(() => {
    const diff = candles.length - prevCandlesCountRef.current;
    if (diff > 0 && panOffset > 0) {
      setPanOffset(prev => prev + diff);
    }
    prevCandlesCountRef.current = candles.length;
  }, [candles.length, panOffset]);

  // Compute Moving Averages (EMA 20, EMA 50) and VWAP
  const calculateEMA = (period: number): (number | null)[] => {
    const k = 2 / (period + 1);
    const emaValues: (number | null)[] = [];
    let prevEMA: number | null = null;

    candles.forEach((c, i) => {
      if (i < period - 1) {
        emaValues.push(null);
      } else if (i === period - 1) {
        // SMA for initial
        const sum = candles.slice(0, period).reduce((acc, curr) => acc + curr.close, 0);
        prevEMA = sum / period;
        emaValues.push(prevEMA);
      } else if (prevEMA !== null) {
        prevEMA = (c.close - prevEMA) * k + prevEMA;
        emaValues.push(prevEMA);
      }
    });
    return emaValues;
  };

  const calculateVWAP = (): number[] => {
    let cumulativeTypicalVolume = 0;
    let cumulativeVolume = 0;
    return candles.map(c => {
      const typicalPrice = (c.high + c.low + c.close) / 3;
      cumulativeTypicalVolume += typicalPrice * c.volume;
      cumulativeVolume += c.volume;
      return cumulativeVolume > 0 ? cumulativeTypicalVolume / cumulativeVolume : typicalPrice;
    });
  };

  const ema20Series = indicators.ema20 ? calculateEMA(20) : [];
  const ema50Series = indicators.ema50 ? calculateEMA(50) : [];
  const vwapSeries = indicators.vwap ? calculateVWAP() : [];

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas || candles.length === 0) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const dpr = window.devicePixelRatio || 1;
    const rect = canvas.getBoundingClientRect();
    canvas.width = rect.width * dpr;
    canvas.height = rect.height * dpr;
    ctx.scale(dpr, dpr);

    const width = rect.width;
    const actualHeight = rect.height;
    const plotHeight = actualHeight - (showVolume ? 50 : 20);
    const volumeHeight = showVolume ? 40 : 0;

    ctx.fillStyle = '#0B0E14';
    ctx.fillRect(0, 0, width, actualHeight);

    const rightMargin = 70;
    const chartWidth = width - rightMargin;

    const visibleCount = Math.max(15, Math.floor(candles.length / zoomLevel));
    const startIndex = Math.max(0, candles.length - visibleCount - panOffset);
    const visibleCandles = candles.slice(startIndex, startIndex + visibleCount);
    const candleCount = visibleCandles.length || 1;
    const candleWidth = Math.max(2.5, (chartWidth / candleCount) * 0.7);
    const candleGap = chartWidth / candleCount;

    let minPrice = Infinity;
    let maxPrice = -Infinity;
    let maxVolume = 0;

    visibleCandles.forEach(c => {
      if (c.low < minPrice) minPrice = c.low;
      if (c.high > maxPrice) maxPrice = c.high;
      if (c.volume > maxVolume) maxVolume = c.volume;
    });

    const pricePadding = (maxPrice - minPrice) * 0.08 || 10;
    minPrice -= pricePadding;
    maxPrice += pricePadding;
    const priceRange = maxPrice - minPrice || 1;

    const getY = (price: number) => {
      return plotHeight - ((price - minPrice) / priceRange) * (plotHeight - 30) - 15;
    };

    // Draw horizontal grid lines
    ctx.strokeStyle = 'rgba(30, 41, 59, 0.4)';
    ctx.lineWidth = 1;
    ctx.font = '10px JetBrains Mono, monospace';
    ctx.fillStyle = '#64748B';

    const gridSteps = 5;
    for (let i = 0; i <= gridSteps; i++) {
      const p = minPrice + (priceRange * (i / gridSteps));
      const y = getY(p);
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(width - 65, y);
      ctx.stroke();
      ctx.fillText(p.toFixed(1), width - 60, y + 3);
    }

    // Draw Volume and Candles
    visibleCandles.forEach((c, index) => {
      const x = index * candleGap + candleGap / 2;
      const isUp = c.close >= c.open;
      const openY = getY(c.open);
      const closeY = getY(c.close);
      const highY = getY(c.high);
      const lowY = getY(c.low);

      const color = isUp ? '#10B981' : '#EF4444';
      const bodyTop = Math.min(openY, closeY);
      const bodyHeight = Math.max(1.5, Math.abs(closeY - openY));

      if (showVolume && maxVolume > 0) {
        const vHeight = (c.volume / maxVolume) * volumeHeight;
        const vY = actualHeight - vHeight;
        ctx.fillStyle = isUp ? 'rgba(16, 185, 129, 0.25)' : 'rgba(239, 68, 68, 0.25)';
        ctx.fillRect(x - candleWidth / 2, vY, candleWidth, vHeight);
      }

      ctx.strokeStyle = color;
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      ctx.moveTo(x, highY);
      ctx.lineTo(x, bodyTop);
      ctx.stroke();

      ctx.beginPath();
      ctx.moveTo(x, bodyTop + bodyHeight);
      ctx.lineTo(x, lowY);
      ctx.stroke();

      ctx.fillStyle = color;
      ctx.fillRect(x - candleWidth / 2, bodyTop, candleWidth, bodyHeight);
    });

    // Draw Indicator Lines: EMA 20 (Gold), EMA 50 (Sky Blue), VWAP (Purple)
    if (indicators.ema20 && ema20Series.length > 0) {
      const visibleEma20 = ema20Series.slice(startIndex, startIndex + visibleCount);
      ctx.strokeStyle = '#F59E0B';
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      let started = false;
      visibleEma20.forEach((val, i) => {
        if (val !== null) {
          const x = i * candleGap + candleGap / 2;
          const y = getY(val);
          if (!started) {
            ctx.moveTo(x, y);
            started = true;
          } else {
            ctx.lineTo(x, y);
          }
        }
      });
      ctx.stroke();
    }

    if (indicators.ema50 && ema50Series.length > 0) {
      const visibleEma50 = ema50Series.slice(startIndex, startIndex + visibleCount);
      ctx.strokeStyle = '#38BDF8';
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      let started = false;
      visibleEma50.forEach((val, i) => {
        if (val !== null) {
          const x = i * candleGap + candleGap / 2;
          const y = getY(val);
          if (!started) {
            ctx.moveTo(x, y);
            started = true;
          } else {
            ctx.lineTo(x, y);
          }
        }
      });
      ctx.stroke();
    }

    if (indicators.vwap && vwapSeries.length > 0) {
      const visibleVwap = vwapSeries.slice(startIndex, startIndex + visibleCount);
      ctx.strokeStyle = '#C084FC';
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      let started = false;
      visibleVwap.forEach((val, i) => {
        const x = i * candleGap + candleGap / 2;
        const y = getY(val);
        if (!started) {
          ctx.moveTo(x, y);
          started = true;
        } else {
          ctx.lineTo(x, y);
        }
      });
      ctx.stroke();
    }

    // Draw Price and Target Lines
    if (entryLine) {
      const y = getY(entryLine);
      if (y >= 0 && y <= plotHeight) {
        ctx.strokeStyle = '#38BDF8';
        ctx.lineWidth = 1;
        ctx.setLineDash([4, 4]);
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(width - 65, y);
        ctx.stroke();
        ctx.fillStyle = '#38BDF8';
        ctx.fillText(`Entry: ₹${entryLine.toFixed(1)}`, width - 60, y + 3);
        ctx.setLineDash([]);
      }
    }

    if (stopLine) {
      const y = getY(stopLine);
      if (y >= 0 && y <= plotHeight) {
        ctx.strokeStyle = '#EF4444';
        ctx.lineWidth = 1;
        ctx.setLineDash([4, 4]);
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(width - 65, y);
        ctx.stroke();
        ctx.fillStyle = '#EF4444';
        ctx.fillText(`SL: ₹${stopLine.toFixed(1)}`, width - 60, y + 3);
        ctx.setLineDash([]);
      }
    }

    if (targetLine) {
      const y = getY(targetLine);
      if (y >= 0 && y <= plotHeight) {
        ctx.strokeStyle = '#10B981';
        ctx.lineWidth = 1;
        ctx.setLineDash([4, 4]);
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(width - 65, y);
        ctx.stroke();
        ctx.fillStyle = '#10B981';
        ctx.fillText(`Tgt: ₹${targetLine.toFixed(1)}`, width - 60, y + 3);
        ctx.setLineDash([]);
      }
    }

    // Crosshair
    if (hoverData && interactive) {
      ctx.strokeStyle = 'rgba(148, 163, 184, 0.4)';
      ctx.lineWidth = 1;
      ctx.setLineDash([2, 2]);

      ctx.beginPath();
      ctx.moveTo(hoverData.x, 0);
      ctx.lineTo(hoverData.x, actualHeight);
      ctx.stroke();

      ctx.beginPath();
      ctx.moveTo(0, hoverData.y);
      ctx.lineTo(width - 65, hoverData.y);
      ctx.stroke();
      ctx.setLineDash([]);
    }
  }, [candles, height, entryLine, stopLine, targetLine, hoverData, interactive, showVolume, drawings, indicators, zoomLevel, panOffset]);

  const handleMouseDown = (e: React.MouseEvent<HTMLCanvasElement>) => {
    if (!interactive) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const rect = canvas.getBoundingClientRect();
    setIsDragging(true);
    setDragStartX(e.clientX - rect.left);
  };

  const handleMouseMove = (e: React.MouseEvent<HTMLCanvasElement>) => {
    if (!interactive || candles.length === 0) return;
    const canvas = canvasRef.current;
    if (!canvas) return;

    const rect = canvas.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    const rightMargin = 70;
    const chartWidth = rect.width - rightMargin;
    const visibleCount = Math.max(15, Math.floor(candles.length / zoomLevel));
    const candleGap = chartWidth / (visibleCount || 1);
    const maxPanOffset = Math.max(0, candles.length - visibleCount);

    if (isDragging) {
      const deltaX = x - dragStartX;
      if (Math.abs(deltaX) >= 4) {
        const shift = Math.round(deltaX / candleGap);
        if (shift !== 0) {
          setPanOffset(prev => Math.max(0, Math.min(maxPanOffset, prev + shift)));
          setDragStartX(x);
        }
      }
      return;
    }

    const startIndex = Math.max(0, candles.length - visibleCount - panOffset);
    const visibleCandles = candles.slice(startIndex, startIndex + visibleCount);
    const offsetIdx = Math.min(visibleCandles.length - 1, Math.max(0, Math.floor(x / candleGap)));
    const candleIdx = startIndex + offsetIdx;
    const targetCandle = candles[candleIdx] || candles[candles.length - 1];

    let minPrice = Infinity;
    let maxPrice = -Infinity;
    visibleCandles.forEach(c => {
      if (c.low < minPrice) minPrice = c.low;
      if (c.high > maxPrice) maxPrice = c.high;
    });
    const pad = (maxPrice - minPrice) * 0.08 || 10;
    minPrice -= pad;
    maxPrice += pad;
    const priceRange = maxPrice - minPrice || 1;
    const plotHeight = rect.height - (showVolume ? 50 : 20);
    const calculatedPrice = Math.round((maxPrice - ((y - 15) / (plotHeight - 30)) * priceRange) * 100) / 100;

    setHoverData({
      candle: targetCandle,
      price: calculatedPrice,
      x,
      y
    });
  };

  const handleMouseUp = () => {
    setIsDragging(false);
  };

  const handleWheel = (e: React.WheelEvent<HTMLCanvasElement>) => {
    e.preventDefault();
    const visibleCount = Math.max(15, Math.floor(candles.length / zoomLevel));
    const maxPanOffset = Math.max(0, candles.length - visibleCount);

    if (Math.abs(e.deltaX) > Math.abs(e.deltaY) || e.shiftKey) {
      const delta = e.shiftKey ? e.deltaY : e.deltaX;
      const shift = Math.round(delta / 14);
      if (shift !== 0) {
        setPanOffset(prev => Math.max(0, Math.min(maxPanOffset, prev - shift)));
      }
      return;
    }

    if (e.deltaY < 0) {
      setZoomLevel(prev => Math.min(3.5, prev + 0.15));
    } else {
      setZoomLevel(prev => Math.max(0.6, prev - 0.15));
    }
  };

  const handleTouchStart = (e: React.TouchEvent<HTMLCanvasElement>) => {
    if (!interactive || e.touches.length === 0) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const rect = canvas.getBoundingClientRect();

    if (e.touches.length === 1) {
      setIsDragging(true);
      setDragStartX(e.touches[0].clientX - rect.left);
      touchStartDistRef.current = null;
    } else if (e.touches.length === 2) {
      setIsDragging(false);
      touchStartDistRef.current = Math.hypot(
        e.touches[0].clientX - e.touches[1].clientX,
        e.touches[0].clientY - e.touches[1].clientY
      );
      touchStartZoomRef.current = zoomLevel;
    }
  };

  const handleTouchMove = (e: React.TouchEvent<HTMLCanvasElement>) => {
    if (!interactive || e.touches.length === 0) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const rect = canvas.getBoundingClientRect();
    const rightMargin = 70;
    const chartWidth = rect.width - rightMargin;
    const visibleCount = Math.max(15, Math.floor(candles.length / zoomLevel));
    const candleGap = chartWidth / (visibleCount || 1);
    const maxPanOffset = Math.max(0, candles.length - visibleCount);

    if (e.touches.length === 1 && isDragging) {
      const x = e.touches[0].clientX - rect.left;
      const deltaX = x - dragStartX;
      if (Math.abs(deltaX) >= 4) {
        const shift = Math.round(deltaX / candleGap);
        if (shift !== 0) {
          setPanOffset(prev => Math.max(0, Math.min(maxPanOffset, prev + shift)));
          setDragStartX(x);
        }
      }
    } else if (e.touches.length === 2 && touchStartDistRef.current !== null) {
      const currentDist = Math.hypot(
        e.touches[0].clientX - e.touches[1].clientX,
        e.touches[0].clientY - e.touches[1].clientY
      );
      const ratio = currentDist / touchStartDistRef.current;
      const targetZoom = Math.min(3.5, Math.max(0.6, touchStartZoomRef.current * ratio));
      setZoomLevel(Math.round(targetZoom * 100) / 100);
    }
  };

  const handleTouchEnd = () => {
    setIsDragging(false);
    touchStartDistRef.current = null;
  };

  const latestCandle = candles[candles.length - 1];
  const isUp = latestCandle && latestCandle.close >= latestCandle.open;

  return (
    <div
      ref={containerRef}
      className={`relative w-full rounded-sm overflow-hidden bg-background border border-slate-800 select-none transition-all ${
        isFullscreen ? 'h-screen p-2' : ''
      }`}
    >
      {/* Chart Top Bar */}
      <div className="flex flex-wrap items-center justify-between px-3 py-2 bg-background-card border-b border-slate-800 text-xs font-mono gap-2">
        <div className="flex items-center space-x-2 sm:space-x-3">
          <span className="font-bold text-slate-100">{symbol}</span>
          
          {/* Timeframe Buttons */}
          <div className="flex items-center bg-slate-900 rounded p-0.5 border border-slate-800">
            {timeframes.map((tf) => (
              <button
                key={tf}
                onClick={() => onTimeframeChange && onTimeframeChange(tf)}
                className={`px-1.5 py-0.5 rounded text-[10px] transition ${
                  timeframe.toLowerCase().startsWith(tf.toLowerCase())
                    ? 'bg-slate-800 text-trade-accent font-bold'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                {tf}
              </button>
            ))}
          </div>

          {/* Active Indicators Pills */}
          <div className="hidden md:flex items-center space-x-1.5 text-[10px]">
            {indicators.ema20 && <span className="text-amber-400">EMA20</span>}
            {indicators.ema50 && <span className="text-sky-400">EMA50</span>}
            {indicators.vwap && <span className="text-purple-400">VWAP</span>}
          </div>
        </div>

        <div className="flex items-center space-x-3">
          {latestCandle && (
            <div className="hidden sm:flex items-center space-x-2 text-slate-300 text-[11px]">
              <span>O: <strong>{latestCandle.open.toFixed(1)}</strong></span>
              <span>H: <strong>{latestCandle.high.toFixed(1)}</strong></span>
              <span>L: <strong>{latestCandle.low.toFixed(1)}</strong></span>
              <span>C: <strong className={isUp ? 'text-trade-green' : 'text-trade-red'}>{latestCandle.close.toFixed(1)}</strong></span>
            </div>
          )}

          {panOffset > 0 && (
            <button
              onClick={() => setPanOffset(0)}
              className="px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-400 font-bold text-[10px] border border-emerald-500/40"
              title="Snap back to latest"
            >
              GO LIVE
            </button>
          )}

          <div className="flex items-center space-x-1">
            <button
              onClick={() => setZoomLevel(prev => Math.min(3.5, prev + 0.25))}
              className="px-1.5 py-0.5 rounded bg-slate-800 hover:bg-slate-700 text-slate-300 text-[10px]"
              title="Zoom In"
            >
              +
            </button>
            <button
              onClick={() => setZoomLevel(prev => Math.max(0.6, prev - 0.25))}
              className="px-1.5 py-0.5 rounded bg-slate-800 hover:bg-slate-700 text-slate-300 text-[10px]"
              title="Zoom Out"
            >
              -
            </button>
            <button
              onClick={() => { setZoomLevel(1); setPanOffset(0); }}
              className="px-1.5 py-0.5 rounded bg-slate-800 hover:bg-slate-700 text-slate-300 text-[10px]"
              title="Reset"
            >
              ⟲
            </button>
          </div>

          {hoverData && (
            <div className="text-trade-accent font-semibold text-[11px]">
              ₹{hoverData.price.toFixed(1)}
            </div>
          )}

          <button
            onClick={toggleFullscreen}
            className="p-1 rounded bg-slate-800 hover:bg-slate-700 text-slate-400 hover:text-white transition"
            title="Toggle Fullscreen"
          >
            {isFullscreen ? <Minimize2 className="w-3.5 h-3.5" /> : <Maximize2 className="w-3.5 h-3.5" />}
          </button>
        </div>
      </div>

      {/* Canvas */}
      <canvas
        ref={canvasRef}
        style={{ width: '100%', height: isFullscreen ? 'calc(100vh - 60px)' : `${height}px`, cursor: isDragging ? 'grabbing' : 'crosshair' }}
        onMouseDown={handleMouseDown}
        onMouseMove={handleMouseMove}
        onMouseUp={handleMouseUp}
        onMouseLeave={() => { setIsDragging(false); setHoverData(null); }}
        onTouchStart={handleTouchStart}
        onTouchMove={handleTouchMove}
        onTouchEnd={handleTouchEnd}
        onWheel={handleWheel}
        onClick={() => hoverData && onPriceSelect && onPriceSelect(hoverData.price)}
        className="cursor-crosshair block touch-none"
      />
    </div>
  );
};

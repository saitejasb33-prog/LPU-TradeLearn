import React, { useRef, useEffect, useState, useMemo } from 'react';
import { 
  Candle, 
  ChartDrawing, 
  IndicatorConfig, 
  ChartType, 
  DrawingToolType, 
  Position, 
  Order,
  SwingPivot,
  PriceZone
} from '../../types';
import { 
  convertToHeikinAshi, 
  calculateRSI, 
  calculateMACD, 
  calculateBollingerBands 
} from '../../data/marketData';
import { 
  Maximize2, 
  Minimize2, 
  ZoomIn, 
  ZoomOut, 
  RotateCcw,
  TrendingUp,
  X,
  Edit2,
  Eye,
  EyeOff,
  Layers,
  Sparkles,
  BookOpen,
  HelpCircle,
  ShieldCheck,
  Target
} from 'lucide-react';
import { useTradeStore } from '../../store/tradeStore';
import { useAppTheme } from '../../context/ThemeLanguageContext';
import {
  calculateSMA,
  calculateVolumeSMA,
  calculateSupportResistanceLevels,
  detectCandlePatterns,
  DetectedPattern
} from '../../data/technicalAnalysisEngine';

function drawPillBadge(
  ctx: CanvasRenderingContext2D,
  params: {
    x: number;
    y: number;
    text: string;
    textColor: string;
    bgColor: string;
    borderColor?: string;
    align?: CanvasTextAlign;
  }
) {
  const { x, y, text, textColor, bgColor, borderColor, align = 'left' } = params;
  ctx.font = 'bold 9px JetBrains Mono, monospace';
  const textWidth = ctx.measureText(text).width;
  const badgeWidth = textWidth + 10;
  const badgeHeight = 16;
  const radius = 3;

  let drawX = x;
  if (align === 'right') {
    drawX = x - badgeWidth;
  } else if (align === 'center') {
    drawX = x - badgeWidth / 2;
  }

  ctx.fillStyle = bgColor;
  ctx.beginPath();
  if (ctx.roundRect) {
    ctx.roundRect(drawX, y, badgeWidth, badgeHeight, radius);
  } else {
    ctx.fillRect(drawX, y, badgeWidth, badgeHeight);
  }
  ctx.fill();

  if (borderColor) {
    ctx.strokeStyle = borderColor;
    ctx.lineWidth = 1;
    ctx.beginPath();
    if (ctx.roundRect) {
      ctx.roundRect(drawX, y, badgeWidth, badgeHeight, radius);
    } else {
      ctx.strokeRect(drawX, y, badgeWidth, badgeHeight);
    }
    ctx.stroke();
  }

  ctx.fillStyle = textColor;
  ctx.textAlign = 'left';
  ctx.fillText(text, drawX + 5, y + 11);
}

function formatHorizontalLabel(raw?: string): string {
  if (!raw) return '';
  const upper = raw.toUpperCase().trim();
  if (upper.includes('DAY HIGH') || upper.includes('RESISTANCE')) return 'RESISTANCE';
  if (upper.includes('20 EMA') && upper.includes('SUPPORT')) return 'SUPPORT';
  if (upper.includes('SUPPORT') || upper.includes('DEMAND')) return 'SUPPORT';
  if (upper.includes('SUPPLY')) return 'SUPPLY';
  if (upper.length > 15) return upper.slice(0, 13) + '..';
  return upper;
}

interface FinancialChartProps {
  candles: Candle[];
  symbol?: string;
  timeframe?: string;
  chartType?: ChartType;
  height?: number;
  entryLine?: number;
  stopLine?: number;
  targetLine?: number;
  interactive?: boolean;
  onPriceSelect?: (price: number) => void;
  showVolume?: boolean;
  drawings?: ChartDrawing[];
  indicators?: IndicatorConfig;
  positions?: Position[];
  orders?: Order[];
  activeDrawingTool?: DrawingToolType;
  onAddDrawing?: (drawing: Omit<ChartDrawing, 'id'>) => void;
  onClearDrawings?: () => void;
  onTimeframeChange?: (tf: string) => void;
  onQuickBuy?: () => void;
  onQuickSell?: () => void;
  onClosePosition?: (positionId: string) => void;
  swingPivots?: SwingPivot[];
  zones?: PriceZone[];
}

export const FinancialChart: React.FC<FinancialChartProps> = ({
  candles: rawCandles,
  symbol = 'NIFTY 50',
  timeframe = '5m',
  chartType = 'CANDLESTICK',
  height = 520,
  entryLine,
  stopLine,
  targetLine,
  interactive = true,
  onPriceSelect,
  showVolume = true,
  drawings = [],
  indicators = {
    ema20: true,
    ema50: false,
    ema200: false,
    vwap: true,
    bollinger: false,
    volume: true,
    rsi: false,
    macd: false
  },
  positions = [],
  orders = [],
  activeDrawingTool = 'NONE',
  onAddDrawing,
  onClearDrawings,
  onTimeframeChange,
  onQuickBuy,
  onQuickSell,
  onClosePosition,
  swingPivots = [],
  zones = []
}) => {
  const store = useTradeStore();
  const { theme } = useAppTheme();
  const containerRef = useRef<HTMLDivElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  // Dynamic Container ResizeObserver for seamless responsive resizing across breakpoints & orientations
  const [containerSize, setContainerSize] = useState<{ width: number; height: number }>({ width: 0, height: 0 });

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const ro = new ResizeObserver((entries) => {
      for (const entry of entries) {
        const { width, height } = entry.contentRect;
        if (width > 0 && height > 0) {
          setContainerSize({ width: Math.round(width), height: Math.round(height) });
        }
      }
    });

    ro.observe(container);
    return () => ro.disconnect();
  }, []);

  // Pan & Zoom viewport state
  const [zoomLevel, setZoomLevel] = useState<number>(1);
  const [panOffset, setPanOffset] = useState<number>(0);
  const [isDragging, setIsDragging] = useState<boolean>(false);
  const [dragStartX, setDragStartX] = useState<number>(0);

  // Convert candles if Heikin-Ashi is selected
  const candles = useMemo(() => {
    if (chartType === 'HEIKIN_ASHI') {
      return convertToHeikinAshi(rawCandles);
    }
    return rawCandles;
  }, [rawCandles, chartType]);

  // Viewport Lock & Live Simulation Anchoring
  const prevCandlesCountRef = useRef<number>(0);
  const touchStartDistRef = useRef<number | null>(null);
  const touchStartZoomRef = useRef<number>(1);

  // When new simulation candles arrive while user is inspecting history (panOffset > 0),
  // anchor the historical viewport by adjusting panOffset so the view does not jump
  useEffect(() => {
    if (prevCandlesCountRef.current > 0) {
      const diff = candles.length - prevCandlesCountRef.current;
      if (diff > 0 && panOffset > 0) {
        setPanOffset(prev => prev + diff);
      }
    }
    prevCandlesCountRef.current = candles.length;
  }, [candles.length, panOffset]);

  // Crosshair state
  const [hoverData, setHoverData] = useState<{
    candle: Candle;
    price: number;
    x: number;
    y: number;
    index: number;
  } | null>(null);

  // Drawing creation state
  const [drawingStartPoint, setDrawingStartPoint] = useState<{ x: number; y: number; price: number; index: number } | null>(null);
  const [isFullscreen, setIsFullscreen] = useState(false);

  // Modal to edit SL / Target directly from chart (PRD Section 4 & 5)
  const [editingPosition, setEditingPosition] = useState<Position | null>(null);
  const [tempStopLoss, setTempStopLoss] = useState<number>(0);
  const [tempTarget, setTempTarget] = useState<number>(0);
  const [levelError, setLevelError] = useState<string | null>(null);

  // Indicator series with configurable settings
  const indSettings = store.indicatorSettings || {
    ema20Period: 20,
    ema50Period: 50,
    ema200Period: 200,
    rsiPeriod: 14,
    bbPeriod: 20,
    bbStdDev: 2,
    macdFast: 12,
    macdSlow: 26,
    macdSignal: 9
  };

  const rsiSeries = useMemo(
    () => indicators.rsi ? calculateRSI(candles, indSettings.rsiPeriod) : [], 
    [candles, indicators.rsi, indSettings.rsiPeriod]
  );
  const macdData = useMemo(
    () => indicators.macd ? calculateMACD(candles, indSettings.macdFast, indSettings.macdSlow, indSettings.macdSignal) : null, 
    [candles, indicators.macd, indSettings.macdFast, indSettings.macdSlow, indSettings.macdSignal]
  );
  const bbData = useMemo(
    () => indicators.bollinger ? calculateBollingerBands(candles, indSettings.bbPeriod, indSettings.bbStdDev) : null, 
    [candles, indicators.bollinger, indSettings.bbPeriod, indSettings.bbStdDev]
  );

  const calculateEMA = (period: number): (number | null)[] => {
    const k = 2 / (period + 1);
    const ema: (number | null)[] = [];
    let prevEMA: number | null = null;
    candles.forEach((c, i) => {
      if (i < period - 1) {
        ema.push(null);
      } else if (i === period - 1) {
        const sum = candles.slice(0, period).reduce((acc, curr) => acc + curr.close, 0);
        prevEMA = sum / period;
        ema.push(prevEMA);
      } else if (prevEMA !== null) {
        prevEMA = (c.close - prevEMA) * k + prevEMA;
        ema.push(prevEMA);
      }
    });
    return ema;
  };

  const ema20Series = useMemo(
    () => indicators.ema20 ? calculateEMA(indSettings.ema20Period) : [], 
    [candles, indicators.ema20, indSettings.ema20Period]
  );
  const ema50Series = useMemo(
    () => indicators.ema50 ? calculateEMA(indSettings.ema50Period) : [], 
    [candles, indicators.ema50, indSettings.ema50Period]
  );
  const ema200Series = useMemo(
    () => indicators.ema200 ? calculateEMA(indSettings.ema200Period) : [], 
    [candles, indicators.ema200, indSettings.ema200Period]
  );

  const vwapSeries = useMemo(() => {
    if (!indicators.vwap) return [];
    let cumVol = 0;
    let cumPriceVol = 0;
    return candles.map(c => {
      const typical = (c.high + c.low + c.close) / 3;
      cumVol += c.volume;
      cumPriceVol += typical * c.volume;
      return cumVol > 0 ? cumPriceVol / cumVol : typical;
    });
  }, [candles, indicators.vwap]);

  const [selectedPattern, setSelectedPattern] = useState<DetectedPattern | null>(null);

  const volumeSMAData = useMemo(() => calculateVolumeSMA(candles, 20), [candles]);
  const detectedPatterns = useMemo(
    () => (indicators.patterns !== false) ? detectCandlePatterns(candles) : [],
    [candles, indicators.patterns]
  );
  const autoSRLevels = useMemo(
    () => indicators.supportResistance ? calculateSupportResistanceLevels(candles) : { supports: [], resistances: [] },
    [candles, indicators.supportResistance]
  );
  const sma20Series = useMemo(
    () => indicators.sma20 ? calculateSMA(candles, 20) : [],
    [candles, indicators.sma20]
  );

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
    const handleFsChange = () => setIsFullscreen(!!document.fullscreenElement);
    document.addEventListener('fullscreenchange', handleFsChange);
    return () => document.removeEventListener('fullscreenchange', handleFsChange);
  }, []);

  // Main Canvas Render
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
    const totalHeight = rect.height;

    // Sub-panel & Axis allocations (PRD Standard with Synchronized Dedicated Volume Sub-Panel)
    const timeAxisHeight = 22;
    const volumeSubPanelHeight = showVolume ? 68 : 0;
    const rsiHeight = indicators.rsi ? 68 : 0;
    const macdHeight = indicators.macd ? 78 : 0;
    const subPanelsTotalHeight = volumeSubPanelHeight + rsiHeight + macdHeight;
    const pricePlotHeight = Math.max(130, totalHeight - subPanelsTotalHeight - timeAxisHeight);
    const allPlotsHeight = totalHeight - timeAxisHeight;
    const mainPlotHeight = pricePlotHeight;

    const rightMargin = 72;
    const chartWidth = width - rightMargin;

    // Visible candle window
    const visibleCount = Math.max(15, Math.floor(candles.length / zoomLevel));
    const startIndex = Math.max(0, candles.length - visibleCount - panOffset);
    const visibleCandles = candles.slice(startIndex, startIndex + visibleCount);
    const candleCount = visibleCandles.length;
    const candleGap = chartWidth / (candleCount || 1);
    const candleWidth = Math.max(2.5, candleGap * 0.7);

    // 1. Clear Canvas Background (Theme-aware)
    const bgColor = theme === 'LIGHT' ? '#FFFFFF' : theme === 'NIGHT' ? '#05070A' : '#0B0E14';
    ctx.fillStyle = bgColor;
    ctx.fillRect(0, 0, width, totalHeight);

    // 2. Compute Price Scale from visible candles + trade levels
    let minPrice = Infinity;
    let maxPrice = -Infinity;
    let maxVolume = 0;

    visibleCandles.forEach(c => {
      if (c.low < minPrice) minPrice = c.low;
      if (c.high > maxPrice) maxPrice = c.high;
      if (c.volume > maxVolume) maxVolume = c.volume;
    });

    if (!isFinite(minPrice) || !isFinite(maxPrice)) {
      minPrice = 100;
      maxPrice = 200;
    }

    const pricePadding = (maxPrice - minPrice) * 0.08 || 5;
    minPrice -= pricePadding;
    maxPrice += pricePadding;
    const priceRange = maxPrice - minPrice || 1;

    const getY = (price: number) => {
      return pricePlotHeight - ((price - minPrice) / priceRange) * (pricePlotHeight - 30) - 15;
    };

    // 3. Subtle Grid & Right-Side Price Axis
    const gridColor = theme === 'LIGHT' ? 'rgba(0, 0, 0, 0.04)' : 'rgba(255, 255, 255, 0.04)';
    const axisTextColor = theme === 'LIGHT' ? '#475569' : '#94A3B8';
    const axisBorderColor = theme === 'LIGHT' ? '#E2E8F0' : '#1E293B';

    // Vertical dividing line for Price Axis spanning down to time axis
    ctx.strokeStyle = axisBorderColor;
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(chartWidth, 0);
    ctx.lineTo(chartWidth, allPlotsHeight);
    ctx.stroke();

    // Horizontal Price Grid Lines
    const gridSteps = Math.max(3, Math.min(7, Math.floor(pricePlotHeight / 48)));
    ctx.strokeStyle = gridColor;
    ctx.lineWidth = 1;
    ctx.font = '10px JetBrains Mono, monospace';
    ctx.fillStyle = axisTextColor;

    for (let i = 0; i <= gridSteps; i++) {
      const p = minPrice + (priceRange * (i / gridSteps));
      const y = getY(p);
      if (y < 8 || y > pricePlotHeight - 4) continue;

      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(chartWidth, y);
      ctx.stroke();

      const formatted = p >= 1000 ? p.toFixed(1) : p.toFixed(2);
      ctx.fillText(formatted, chartWidth + 6, y + 3);
    }

    // (Volume is rendered in its own dedicated synchronized sub-panel below the price chart)

    // 5. Candlesticks (The Primary Visual Focus)
    if (chartType === 'CANDLESTICK' || chartType === 'HEIKIN_ASHI') {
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

        // Wicks
        ctx.strokeStyle = color;
        ctx.lineWidth = 1.2;
        ctx.beginPath();
        ctx.moveTo(x, highY); ctx.lineTo(x, bodyTop); ctx.stroke();
        ctx.beginPath();
        ctx.moveTo(x, bodyTop + bodyHeight); ctx.lineTo(x, lowY); ctx.stroke();

        // Body
        ctx.fillStyle = color;
        ctx.fillRect(x - candleWidth / 2, bodyTop, candleWidth, bodyHeight);
      });
    } else if (chartType === 'HOLLOW_CANDLES') {
      visibleCandles.forEach((c, index) => {
        const x = index * candleGap + candleGap / 2;
        const isUp = c.close >= c.open;
        const prevC = index > 0 ? visibleCandles[index - 1].close : c.open;
        const isHigherThanPrev = c.close >= prevC;
        const color = isHigherThanPrev ? '#10B981' : '#EF4444';

        const openY = getY(c.open);
        const closeY = getY(c.close);
        const highY = getY(c.high);
        const lowY = getY(c.low);
        const bodyTop = Math.min(openY, closeY);
        const bodyHeight = Math.max(1.5, Math.abs(closeY - openY));

        ctx.strokeStyle = color;
        ctx.lineWidth = 1.2;
        ctx.beginPath();
        ctx.moveTo(x, highY); ctx.lineTo(x, bodyTop); ctx.stroke();
        ctx.beginPath();
        ctx.moveTo(x, bodyTop + bodyHeight); ctx.lineTo(x, lowY); ctx.stroke();

        if (isUp) {
          ctx.strokeRect(x - candleWidth / 2, bodyTop, candleWidth, bodyHeight);
        } else {
          ctx.fillStyle = color;
          ctx.fillRect(x - candleWidth / 2, bodyTop, candleWidth, bodyHeight);
        }
      });
    } else if (chartType === 'BASELINE') {
      const basePrice = visibleCandles[0].open;
      const baseY = getY(basePrice);

      ctx.strokeStyle = 'rgba(148, 163, 184, 0.6)';
      ctx.setLineDash([3, 3]);
      ctx.beginPath();
      ctx.moveTo(0, baseY); ctx.lineTo(chartWidth, baseY); ctx.stroke();
      ctx.setLineDash([]);
      drawPillBadge(ctx, {
        x: 10,
        y: baseY - 8,
        text: `Baseline: ₹${basePrice.toFixed(1)}`,
        textColor: '#94A3B8',
        bgColor: theme === 'LIGHT' ? 'rgba(255, 255, 255, 0.9)' : 'rgba(15, 23, 42, 0.9)'
      });

      ctx.beginPath();
      visibleCandles.forEach((c, idx) => {
        const x = idx * candleGap + candleGap / 2;
        const y = getY(c.close);
        if (idx === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      });
      ctx.strokeStyle = '#38BDF8';
      ctx.lineWidth = 2;
      ctx.stroke();
    } else if (chartType === 'BARS') {
      visibleCandles.forEach((c, index) => {
        const x = index * candleGap + candleGap / 2;
        const isUp = c.close >= c.open;
        const openY = getY(c.open);
        const closeY = getY(c.close);
        const highY = getY(c.high);
        const lowY = getY(c.low);
        const color = isUp ? '#10B981' : '#EF4444';

        ctx.strokeStyle = color;
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.moveTo(x, highY); ctx.lineTo(x, lowY); ctx.stroke();
        ctx.beginPath();
        ctx.moveTo(x - candleWidth / 2, openY); ctx.lineTo(x, openY); ctx.stroke();
        ctx.beginPath();
        ctx.moveTo(x, closeY); ctx.lineTo(x + candleWidth / 2, closeY); ctx.stroke();
      });
    } else if (chartType === 'LINE' || chartType === 'AREA') {
      ctx.beginPath();
      visibleCandles.forEach((c, idx) => {
        const x = idx * candleGap + candleGap / 2;
        const y = getY(c.close);
        if (idx === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      });

      if (chartType === 'AREA') {
        const gradient = ctx.createLinearGradient(0, 0, 0, pricePlotHeight);
        gradient.addColorStop(0, 'rgba(56, 189, 248, 0.25)');
        gradient.addColorStop(1, 'rgba(56, 189, 248, 0.0)');
        ctx.lineTo(chartWidth, pricePlotHeight);
        ctx.lineTo(0, pricePlotHeight);
        ctx.fillStyle = gradient;
        ctx.fill();
      }

      ctx.strokeStyle = '#38BDF8';
      ctx.lineWidth = 2;
      ctx.stroke();
    }

    // 6. Bollinger Bands (Subtle)
    if (indicators.bollinger && bbData) {
      const sliceUpper = bbData.upper.slice(startIndex, startIndex + visibleCount);
      const sliceLower = bbData.lower.slice(startIndex, startIndex + visibleCount);

      ctx.strokeStyle = 'rgba(59, 130, 246, 0.4)';
      ctx.lineWidth = 1;
      ctx.beginPath();
      let started = false;
      sliceUpper.forEach((val, i) => {
        if (val !== null) {
          const x = i * candleGap + candleGap / 2;
          const y = getY(val);
          if (!started) { ctx.moveTo(x, y); started = true; } else ctx.lineTo(x, y);
        }
      });
      ctx.stroke();

      ctx.beginPath();
      started = false;
      sliceLower.forEach((val, i) => {
        if (val !== null) {
          const x = i * candleGap + candleGap / 2;
          const y = getY(val);
          if (!started) { ctx.moveTo(x, y); started = true; } else ctx.lineTo(x, y);
        }
      });
      ctx.stroke();
    }

    // 7. EMAs & VWAP Lines (Clean 1.2px Curves)
    const renderLineSeries = (series: (number | null)[], color: string, isDashed = false) => {
      const slice = series.slice(startIndex, startIndex + visibleCount);
      ctx.strokeStyle = color;
      ctx.lineWidth = 1.2;
      if (isDashed) ctx.setLineDash([3, 3]);
      ctx.beginPath();
      let started = false;
      slice.forEach((val, i) => {
        if (val !== null) {
          const x = i * candleGap + candleGap / 2;
          const y = getY(val);
          if (!started) { ctx.moveTo(x, y); started = true; } else ctx.lineTo(x, y);
        }
      });
      ctx.stroke();
      if (isDashed) ctx.setLineDash([]);
    };

    if (indicators.ema20) renderLineSeries(ema20Series, '#F59E0B');
    if (indicators.ema50) renderLineSeries(ema50Series, '#38BDF8');
    if (indicators.ema200) renderLineSeries(ema200Series, '#818CF8');
    if (indicators.vwap) renderLineSeries(vwapSeries, '#C084FC', true);

    // Top-Left Indicator Legend (Requirement 6 & 10)
    const legendItems: { label: string; color: string; value?: number | null }[] = [];
    if (indicators.ema20 && ema20Series.length > 0) {
      legendItems.push({ label: 'EMA 20', color: '#F59E0B', value: ema20Series[startIndex + visibleCount - 1] });
    }
    if (indicators.ema50 && ema50Series.length > 0) {
      legendItems.push({ label: 'EMA 50', color: '#38BDF8', value: ema50Series[startIndex + visibleCount - 1] });
    }
    if (indicators.ema200 && ema200Series.length > 0) {
      legendItems.push({ label: 'EMA 200', color: '#818CF8', value: ema200Series[startIndex + visibleCount - 1] });
    }
    if (indicators.vwap && vwapSeries.length > 0) {
      legendItems.push({ label: 'VWAP', color: '#C084FC', value: vwapSeries[startIndex + visibleCount - 1] });
    }

    if (legendItems.length > 0) {
      let legX = 12;
      const legY = 14;
      legendItems.forEach(item => {
        const text = item.value !== null && item.value !== undefined ? `${item.label} ${item.value.toFixed(1)}` : item.label;
        ctx.font = 'bold 9px JetBrains Mono, monospace';
        const w = ctx.measureText(text).width + 12;
        drawPillBadge(ctx, {
          x: legX,
          y: legY,
          text,
          textColor: item.color,
          bgColor: theme === 'LIGHT' ? 'rgba(255, 255, 255, 0.92)' : 'rgba(15, 23, 42, 0.88)',
          borderColor: item.color.replace(')', ', 0.35)').replace('rgb', 'rgba')
        });
        legX += w + 6;
      });
    }

    // 8. On-Chart Orders & Positions (Sleek 1px Lines + Compact Badges)
    positions.forEach(pos => {
      if (pos.symbol === symbol) {
        const y = getY(pos.averagePrice);
        const isProfitable = pos.unrealizedPnL >= 0;

        // Position Line
        ctx.strokeStyle = 'rgba(56, 189, 248, 0.7)';
        ctx.lineWidth = 1;
        ctx.setLineDash([4, 4]);
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(chartWidth, y);
        ctx.stroke();
        ctx.setLineDash([]);

        // Left Position Tag: compact pill badge
        drawPillBadge(ctx, {
          x: 10,
          y: y - 8,
          text: `${pos.side} ${pos.quantity}x @ ₹${pos.averagePrice.toFixed(1)}`,
          textColor: '#38BDF8',
          bgColor: theme === 'LIGHT' ? 'rgba(255, 255, 255, 0.95)' : 'rgba(15, 23, 42, 0.92)',
          borderColor: 'rgba(56, 189, 248, 0.5)'
        });

        // Right P&L Badge on Price Scale
        const badgeColor = isProfitable ? '#10B981' : '#EF4444';
        const badgeY = Math.max(8, Math.min(pricePlotHeight - 10, y - 9));
        ctx.fillStyle = badgeColor;
        ctx.beginPath();
        ctx.roundRect ? ctx.roundRect(chartWidth + 2, badgeY, rightMargin - 4, 18, 3) : ctx.fillRect(chartWidth + 2, badgeY, rightMargin - 4, 18);
        ctx.fill();
        ctx.fillStyle = '#FFFFFF';
        ctx.font = 'bold 9px JetBrains Mono, monospace';
        ctx.textAlign = 'center';
        ctx.fillText(`${isProfitable ? '+' : ''}₹${pos.unrealizedPnL.toFixed(0)}`, chartWidth + (rightMargin / 2), badgeY + 12);
        ctx.textAlign = 'left';

        // Stop loss line & badge
        if (pos.stopLoss) {
          const slY = getY(pos.stopLoss);
          ctx.strokeStyle = 'rgba(239, 68, 68, 0.6)';
          ctx.lineWidth = 1;
          ctx.setLineDash([3, 3]);
          ctx.beginPath();
          ctx.moveTo(0, slY);
          ctx.lineTo(chartWidth, slY);
          ctx.stroke();
          ctx.setLineDash([]);

          drawPillBadge(ctx, {
            x: 10,
            y: slY - 8,
            text: `POS SL ₹${pos.stopLoss.toFixed(1)}`,
            textColor: '#EF4444',
            bgColor: theme === 'LIGHT' ? 'rgba(255, 255, 255, 0.95)' : 'rgba(15, 23, 42, 0.92)',
            borderColor: 'rgba(239, 68, 68, 0.5)'
          });
        }

        // Target price line & badge
        if (pos.targetPrice) {
          const tgtY = getY(pos.targetPrice);
          ctx.strokeStyle = 'rgba(16, 185, 129, 0.6)';
          ctx.lineWidth = 1;
          ctx.setLineDash([3, 3]);
          ctx.beginPath();
          ctx.moveTo(0, tgtY);
          ctx.lineTo(chartWidth, tgtY);
          ctx.stroke();
          ctx.setLineDash([]);

          drawPillBadge(ctx, {
            x: 10,
            y: tgtY - 8,
            text: `POS TGT ₹${pos.targetPrice.toFixed(1)}`,
            textColor: '#10B981',
            bgColor: theme === 'LIGHT' ? 'rgba(255, 255, 255, 0.95)' : 'rgba(15, 23, 42, 0.92)',
            borderColor: 'rgba(16, 185, 129, 0.5)'
          });
        }
      }
    });

    // 9. Drawings (Support, Resistance, Trendlines, Fib) with Collision Protection
    if (store.areDrawingsVisible) {
      const renderedYList: number[] = [];

      drawings.forEach(d => {
        if (d.type === 'HORIZONTAL') {
          const y = getY(d.price1);
          if (y < 6 || y > pricePlotHeight - 2) return;

          const isRed = d.color === '#EF4444';
          const isGreen = d.color === '#10B981';
          ctx.strokeStyle = isRed 
            ? 'rgba(239, 68, 68, 0.45)' 
            : isGreen 
              ? 'rgba(16, 185, 129, 0.45)' 
              : 'rgba(148, 163, 184, 0.4)';
          ctx.lineWidth = 1;
          ctx.setLineDash([4, 4]);
          ctx.beginPath();
          ctx.moveTo(0, y);
          ctx.lineTo(chartWidth, y);
          ctx.stroke();
          ctx.setLineDash([]);

          const cleanLabel = formatHorizontalLabel(d.label);
          if (cleanLabel) {
            // Collision resolution: if another horizontal label is within 18px vertically, offset to x=95
            let labelX = 12;
            const hasCollision = renderedYList.some(prevY => Math.abs(prevY - y) < 18);
            if (hasCollision) {
              labelX = 95;
            }
            renderedYList.push(y);

            drawPillBadge(ctx, {
              x: labelX,
              y: y - 8,
              text: cleanLabel,
              textColor: isRed ? '#EF4444' : isGreen ? '#10B981' : '#38BDF8',
              bgColor: theme === 'LIGHT' ? 'rgba(255, 255, 255, 0.95)' : 'rgba(15, 23, 42, 0.9)',
              borderColor: isRed ? 'rgba(239, 68, 68, 0.4)' : isGreen ? 'rgba(16, 185, 129, 0.4)' : 'rgba(56, 189, 248, 0.4)'
            });
          }
        } else if (d.type === 'TRENDLINE' && d.price2 !== undefined && d.index2 !== undefined) {
          const x1 = (d.index1 - startIndex) * candleGap + candleGap / 2;
          const y1 = getY(d.price1);
          const x2 = (d.index2 - startIndex) * candleGap + candleGap / 2;
          const y2 = getY(d.price2);

          ctx.strokeStyle = d.color;
          ctx.lineWidth = 1.5;
          ctx.beginPath();
          ctx.moveTo(x1, y1);
          ctx.lineTo(x2, y2);
          ctx.stroke();
        } else if (d.type === 'FIBONACCI' && d.price2 !== undefined) {
          const lowP = Math.min(d.price1, d.price2);
          const highP = Math.max(d.price1, d.price2);
          const diff = highP - lowP;
          const levels = [
            { ratio: 0, label: '0.0%' },
            { ratio: 0.382, label: '38.2%' },
            { ratio: 0.5, label: '50.0%' },
            { ratio: 0.618, label: '61.8%' },
            { ratio: 1.0, label: '100.0%' }
          ];

          levels.forEach(lvl => {
            const p = lowP + diff * (1 - lvl.ratio);
            const y = getY(p);
            ctx.strokeStyle = lvl.ratio === 0.618 ? 'rgba(245, 158, 11, 0.7)' : 'rgba(148, 163, 184, 0.35)';
            ctx.lineWidth = 1;
            ctx.setLineDash([3, 3]);
            ctx.beginPath();
            ctx.moveTo(0, y);
            ctx.lineTo(chartWidth, y);
            ctx.stroke();
            ctx.setLineDash([]);
            
            drawPillBadge(ctx, {
              x: 12,
              y: y - 8,
              text: `Fib ${lvl.label} (₹${p.toFixed(1)})`,
              textColor: lvl.ratio === 0.618 ? '#F59E0B' : '#94A3B8',
              bgColor: theme === 'LIGHT' ? 'rgba(255, 255, 255, 0.95)' : 'rgba(15, 23, 42, 0.9)',
              borderColor: 'rgba(148, 163, 184, 0.3)'
            });
          });
        } else if (d.type === 'VERTICAL') {
          const x = (d.index1 - startIndex) * candleGap + candleGap / 2;
          if (x >= 0 && x <= chartWidth) {
            ctx.strokeStyle = d.color || '#A855F7';
            ctx.lineWidth = 1.5;
            ctx.setLineDash([4, 4]);
            ctx.beginPath();
            ctx.moveTo(x, 0);
            ctx.lineTo(x, mainPlotHeight);
            ctx.stroke();
            ctx.setLineDash([]);

            const c = candles[d.index1];
            let timeLabel = '';
            if (c && c.time) {
              const str = String(c.time);
              timeLabel = str.includes('T') ? str.split('T')[1].slice(0, 5) : str.slice(-5);
            } else {
              timeLabel = `#${d.index1}`;
            }

            drawPillBadge(ctx, {
              x: Math.max(10, Math.min(chartWidth - 55, x - 22)),
              y: mainPlotHeight - 20,
              text: timeLabel,
              textColor: '#A855F7',
              bgColor: theme === 'LIGHT' ? 'rgba(255, 255, 255, 0.95)' : 'rgba(15, 23, 42, 0.95)',
              borderColor: 'rgba(168, 85, 247, 0.4)'
            });
          }
        } else if (d.type === 'RECTANGLE' && d.price2 !== undefined && d.index2 !== undefined) {
          const x1 = (d.index1 - startIndex) * candleGap + candleGap / 2;
          const x2 = (d.index2 - startIndex) * candleGap + candleGap / 2;
          const y1 = getY(d.price1);
          const y2 = getY(d.price2);

          const rx = Math.min(x1, x2);
          const ry = Math.min(y1, y2);
          const rw = Math.abs(x2 - x1);
          const rh = Math.abs(y2 - y1);

          ctx.fillStyle = 'rgba(56, 189, 248, 0.08)';
          ctx.fillRect(rx, ry, rw, rh);
          ctx.strokeStyle = d.color || '#38BDF8';
          ctx.lineWidth = 1.2;
          ctx.strokeRect(rx, ry, rw, rh);
        } else if (d.type === 'MEASURE' && d.price2 !== undefined && d.index2 !== undefined) {
          const x1 = (d.index1 - startIndex) * candleGap + candleGap / 2;
          const x2 = (d.index2 - startIndex) * candleGap + candleGap / 2;
          const y1 = getY(d.price1);
          const y2 = getY(d.price2);

          const rx = Math.min(x1, x2);
          const ry = Math.min(y1, y2);
          const rw = Math.abs(x2 - x1);
          const rh = Math.abs(y2 - y1);

          const priceDiff = d.price2 - d.price1;
          const pctDiff = d.price1 !== 0 ? (priceDiff / d.price1) * 100 : 0;
          const barCount = Math.abs(d.index2 - d.index1);
          const isGain = priceDiff >= 0;

          ctx.fillStyle = isGain ? 'rgba(16, 185, 129, 0.12)' : 'rgba(239, 68, 68, 0.12)';
          ctx.fillRect(rx, ry, rw, rh);
          ctx.strokeStyle = isGain ? '#10B981' : '#EF4444';
          ctx.lineWidth = 1.2;
          ctx.strokeRect(rx, ry, rw, rh);

          const labelText = `${isGain ? '+' : ''}₹${priceDiff.toFixed(1)} (${isGain ? '+' : ''}${pctDiff.toFixed(2)}%) | ${barCount}b`;
          drawPillBadge(ctx, {
            x: Math.max(6, rx + rw / 2 - 40),
            y: Math.max(6, ry + rh / 2 - 8),
            text: labelText,
            textColor: isGain ? '#10B981' : '#EF4444',
            bgColor: theme === 'LIGHT' ? 'rgba(255, 255, 255, 0.95)' : 'rgba(15, 23, 42, 0.95)',
            borderColor: isGain ? 'rgba(16, 185, 129, 0.4)' : 'rgba(239, 68, 68, 0.4)'
          });
        }
      });

      // In-progress Drawing Preview (first point placed, moving toward second)
      if (drawingStartPoint && hoverData) {
        const x1 = (drawingStartPoint.index - startIndex) * candleGap + candleGap / 2;
        const y1 = getY(drawingStartPoint.price);
        const x2 = (hoverData.index - startIndex) * candleGap + candleGap / 2;
        const y2 = getY(hoverData.price);

        ctx.strokeStyle = '#38BDF8';
        ctx.lineWidth = 1.2;
        ctx.setLineDash([3, 3]);

        if (activeDrawingTool === 'TRENDLINE') {
          ctx.beginPath();
          ctx.moveTo(x1, y1);
          ctx.lineTo(x2, y2);
          ctx.stroke();
        } else if (activeDrawingTool === 'RECTANGLE' || activeDrawingTool === 'MEASURE') {
          const rx = Math.min(x1, x2);
          const ry = Math.min(y1, y2);
          const rw = Math.abs(x2 - x1);
          const rh = Math.abs(y2 - y1);
          ctx.strokeRect(rx, ry, rw, rh);

          if (activeDrawingTool === 'MEASURE') {
            const pDiff = hoverData.price - drawingStartPoint.price;
            const pPct = drawingStartPoint.price ? (pDiff / drawingStartPoint.price) * 100 : 0;
            const bCnt = Math.abs(hoverData.index - drawingStartPoint.index);
            const isG = pDiff >= 0;
            drawPillBadge(ctx, {
              x: Math.max(6, rx + rw / 2 - 40),
              y: Math.max(6, ry + rh / 2 - 8),
              text: `${isG ? '+' : ''}₹${pDiff.toFixed(1)} (${isG ? '+' : ''}${pPct.toFixed(1)}%) | ${bCnt}b`,
              textColor: isG ? '#10B981' : '#EF4444',
              bgColor: 'rgba(15, 23, 42, 0.95)',
              borderColor: 'rgba(56, 189, 248, 0.4)'
            });
          }
        } else if (activeDrawingTool === 'FIBONACCI') {
          ctx.beginPath();
          ctx.moveTo(0, y1);
          ctx.lineTo(chartWidth, y1);
          ctx.moveTo(0, y2);
          ctx.lineTo(chartWidth, y2);
          ctx.stroke();
        }
        ctx.setLineDash([]);
      }
    }

    // 10. Support & Resistance Reaction Zones (Subtle 5% transparency, clean pill)
    if (store.visualAids.showZones && zones.length > 0) {
      zones.forEach(z => {
        const yTop = getY(z.topPrice);
        const yBottom = getY(z.bottomPrice);
        const zHeight = Math.abs(yBottom - yTop);
        const isSup = z.type === 'SUPPORT';
        ctx.fillStyle = isSup ? 'rgba(16, 185, 129, 0.05)' : 'rgba(239, 68, 68, 0.05)';
        ctx.fillRect(0, Math.min(yTop, yBottom), chartWidth, Math.max(zHeight, 8));
        ctx.strokeStyle = isSup ? 'rgba(16, 185, 129, 0.25)' : 'rgba(239, 68, 68, 0.25)';
        ctx.setLineDash([3, 3]);
        ctx.strokeRect(0, Math.min(yTop, yBottom), chartWidth, Math.max(zHeight, 8));
        ctx.setLineDash([]);

        const cleanLabel = formatHorizontalLabel(z.label);
        drawPillBadge(ctx, {
          x: 12,
          y: Math.min(yTop, yBottom) + 2,
          text: cleanLabel,
          textColor: isSup ? '#10B981' : '#EF4444',
          bgColor: theme === 'LIGHT' ? 'rgba(255, 255, 255, 0.95)' : 'rgba(15, 23, 42, 0.9)',
          borderColor: isSup ? 'rgba(16, 185, 129, 0.4)' : 'rgba(239, 68, 68, 0.4)'
        });
      });
    }

    // 10B. Automated Support & Resistance Levels
    if (indicators.supportResistance) {
      autoSRLevels.supports.forEach(sup => {
        const y = getY(sup);
        if (y >= 6 && y <= pricePlotHeight - 4) {
          ctx.strokeStyle = 'rgba(16, 185, 129, 0.45)';
          ctx.lineWidth = 1;
          ctx.setLineDash([4, 4]);
          ctx.beginPath();
          ctx.moveTo(0, y);
          ctx.lineTo(chartWidth, y);
          ctx.stroke();
          ctx.setLineDash([]);
          drawPillBadge(ctx, {
            x: 12,
            y: y - 8,
            text: `SUP ₹${sup.toFixed(1)}`,
            textColor: '#10B981',
            bgColor: theme === 'LIGHT' ? 'rgba(255, 255, 255, 0.95)' : 'rgba(15, 23, 42, 0.9)',
            borderColor: 'rgba(16, 185, 129, 0.4)'
          });
        }
      });
      autoSRLevels.resistances.forEach(res => {
        const y = getY(res);
        if (y >= 6 && y <= pricePlotHeight - 4) {
          ctx.strokeStyle = 'rgba(239, 68, 68, 0.45)';
          ctx.lineWidth = 1;
          ctx.setLineDash([4, 4]);
          ctx.beginPath();
          ctx.moveTo(0, y);
          ctx.lineTo(chartWidth, y);
          ctx.stroke();
          ctx.setLineDash([]);
          drawPillBadge(ctx, {
            x: 12,
            y: y - 8,
            text: `RES ₹${res.toFixed(1)}`,
            textColor: '#EF4444',
            bgColor: theme === 'LIGHT' ? 'rgba(255, 255, 255, 0.95)' : 'rgba(15, 23, 42, 0.9)',
            borderColor: 'rgba(239, 68, 68, 0.4)'
          });
        }
      });
    }

    // 10C. Educational Candlestick Patterns Highlighting
    if (indicators.patterns !== false && detectedPatterns.length > 0) {
      detectedPatterns.forEach(pat => {
        if (pat.candleIndex >= startIndex && pat.candleIndex < startIndex + visibleCount) {
          const idx = pat.candleIndex - startIndex;
          const x = idx * candleGap + candleGap / 2;
          const c = visibleCandles[idx];
          if (!c) return;

          let badgeY = 0;
          let textColor = '#F59E0B';
          let borderColor = 'rgba(245, 158, 11, 0.6)';
          let bgColor = theme === 'LIGHT' ? 'rgba(254, 252, 232, 0.95)' : 'rgba(30, 25, 10, 0.92)';

          if (pat.sentiment === 'BULLISH') {
            badgeY = Math.min(pricePlotHeight - 20, getY(c.low) + 12);
            textColor = '#10B981';
            borderColor = 'rgba(16, 185, 129, 0.6)';
            bgColor = theme === 'LIGHT' ? 'rgba(240, 253, 244, 0.95)' : 'rgba(6, 30, 20, 0.92)';
          } else if (pat.sentiment === 'BEARISH') {
            badgeY = Math.max(8, getY(c.high) - 22);
            textColor = '#EF4444';
            borderColor = 'rgba(239, 68, 68, 0.6)';
            bgColor = theme === 'LIGHT' ? 'rgba(254, 242, 242, 0.95)' : 'rgba(30, 10, 10, 0.92)';
          } else {
            badgeY = Math.max(8, getY(c.high) - 20);
          }

          drawPillBadge(ctx, {
            x,
            y: badgeY,
            text: pat.label,
            textColor,
            bgColor,
            borderColor,
            align: 'center'
          });
        }
      });
    }

    // 11. Swing High / Low Markers
    if (store.visualAids.showSwingLabels && swingPivots.length > 0) {
      swingPivots.forEach(p => {
        if (p.index >= startIndex && p.index < startIndex + visibleCount) {
          const x = (p.index - startIndex) * candleGap + candleGap / 2;
          const y = getY(p.price);
          const isHigh = p.type === 'HH' || p.type === 'LH';
          const color = (p.type === 'HH' || p.type === 'HL') ? '#10B981' : '#EF4444';

          ctx.fillStyle = color;
          ctx.beginPath();
          ctx.arc(x, isHigh ? y - 6 : y + 6, 2.5, 0, Math.PI * 2);
          ctx.fill();

          ctx.fillStyle = color;
          ctx.font = 'bold 8px JetBrains Mono, monospace';
          ctx.fillText(p.type, x - 6, isHigh ? y - 10 : y + 16);
        }
      });
    }

    // 12. Redesigned Risk / Reward Box Structure (Sections 2 & 3)
    if (store.visualAids.showRiskBox && entryLine && (stopLine || targetLine)) {
      const entryY = getY(entryLine);
      const lastCandleX = (visibleCandles.length - 1) * candleGap + candleGap / 2;
      // Compact box width right-anchored to recent price action
      const boxWidth = Math.min(135, Math.max(85, candleGap * 6));
      const boxX = Math.min(chartWidth - boxWidth - 14, Math.max(chartWidth * 0.4, lastCandleX - boxWidth * 0.25));

      const drawProjectionLine = (y: number, color: string) => {
        if (y < 0 || y > pricePlotHeight) return;
        ctx.strokeStyle = color;
        ctx.lineWidth = 1;
        ctx.setLineDash([4, 4]);
        ctx.beginPath();
        ctx.moveTo(boxX, y);
        ctx.lineTo(chartWidth, y);
        ctx.stroke();
        ctx.setLineDash([]);
      };

      // TARGET ZONE
      if (targetLine) {
        const rawTgtY = getY(targetLine);
        const tgtY = Math.max(0, Math.min(pricePlotHeight, rawTgtY));
        const clampedEntryY = Math.max(0, Math.min(pricePlotHeight, entryY));
        const topY = Math.min(tgtY, clampedEntryY);
        const rHeight = Math.abs(tgtY - clampedEntryY);

        if (rHeight > 0) {
          ctx.fillStyle = 'rgba(16, 185, 129, 0.06)';
          ctx.fillRect(boxX, topY, boxWidth, rHeight);
          ctx.strokeStyle = 'rgba(16, 185, 129, 0.35)';
          ctx.lineWidth = 1;
          ctx.strokeRect(boxX, topY, boxWidth, rHeight);
        }

        drawProjectionLine(rawTgtY, 'rgba(16, 185, 129, 0.6)');

        const badgeY = Math.max(2, Math.min(pricePlotHeight - 18, topY + 4));
        drawPillBadge(ctx, {
          x: boxX + 6,
          y: badgeY,
          text: `TARGET ₹${targetLine.toFixed(1)}`,
          textColor: '#10B981',
          bgColor: theme === 'LIGHT' ? 'rgba(255, 255, 255, 0.95)' : 'rgba(15, 23, 42, 0.9)',
          borderColor: 'rgba(16, 185, 129, 0.4)'
        });
      }

      // ENTRY LINE
      drawProjectionLine(entryY, 'rgba(56, 189, 248, 0.7)');
      drawPillBadge(ctx, {
        x: boxX + 6,
        y: Math.max(2, Math.min(pricePlotHeight - 18, entryY - 8)),
        text: `ENTRY ₹${entryLine.toFixed(1)}`,
        textColor: '#38BDF8',
        bgColor: theme === 'LIGHT' ? 'rgba(255, 255, 255, 0.95)' : 'rgba(15, 23, 42, 0.9)',
        borderColor: 'rgba(56, 189, 248, 0.4)'
      });

      // RISK / STOP BOX
      if (stopLine) {
        const rawSlY = getY(stopLine);
        const slY = Math.max(0, Math.min(pricePlotHeight, rawSlY));
        const clampedEntryY = Math.max(0, Math.min(pricePlotHeight, entryY));
        const topY = Math.min(slY, clampedEntryY);
        const sHeight = Math.abs(slY - clampedEntryY);

        if (sHeight > 0) {
          ctx.fillStyle = 'rgba(239, 68, 68, 0.06)';
          ctx.fillRect(boxX, topY, boxWidth, sHeight);
          ctx.strokeStyle = 'rgba(239, 68, 68, 0.35)';
          ctx.lineWidth = 1;
          ctx.strokeRect(boxX, topY, boxWidth, sHeight);
        }

        drawProjectionLine(rawSlY, 'rgba(239, 68, 68, 0.6)');

        const badgeY = Math.max(2, Math.min(pricePlotHeight - 18, Math.max(topY + 4, slY - 18)));
        drawPillBadge(ctx, {
          x: boxX + 6,
          y: badgeY,
          text: `STOP ₹${stopLine.toFixed(1)}`,
          textColor: '#EF4444',
          bgColor: theme === 'LIGHT' ? 'rgba(255, 255, 255, 0.95)' : 'rgba(15, 23, 42, 0.9)',
          borderColor: 'rgba(239, 68, 68, 0.4)'
        });
      }

      // R:R Ratio Indicator
      if (targetLine && stopLine) {
        const risk = Math.abs(entryLine - stopLine);
        const reward = Math.abs(targetLine - entryLine);
        const rr = risk > 0 ? (reward / risk) : 1;
        drawPillBadge(ctx, {
          x: boxX + boxWidth - 48,
          y: entryY - 8,
          text: `R:R ${rr.toFixed(1)}`,
          textColor: theme === 'LIGHT' ? '#334155' : '#E2E8F0',
          bgColor: theme === 'LIGHT' ? 'rgba(241, 245, 249, 0.95)' : 'rgba(30, 41, 59, 0.9)',
          borderColor: 'rgba(148, 163, 184, 0.4)'
        });
      }
    }

    // 13. Current Price Marker & Live Dotted Line (Requirement 21)
    const latestCandle = candles[candles.length - 1];
    if (latestCandle) {
      const currentPrice = latestCandle.close;
      const currentY = getY(currentPrice);
      const isCandleUp = latestCandle.close >= latestCandle.open;
      const priceColor = isCandleUp ? '#10B981' : '#EF4444';

      // Horizontal dashed line from last candle across to price axis
      ctx.strokeStyle = priceColor;
      ctx.lineWidth = 1;
      ctx.setLineDash([2, 3]);
      ctx.beginPath();
      ctx.moveTo(0, currentY);
      ctx.lineTo(chartWidth, currentY);
      ctx.stroke();
      ctx.setLineDash([]);

      // Highlighted Current Price Badge on the right scale
      const badgeY = Math.max(6, Math.min(pricePlotHeight - 10, currentY - 9));
      ctx.fillStyle = priceColor;
      ctx.beginPath();
      ctx.roundRect ? ctx.roundRect(chartWidth + 2, badgeY, rightMargin - 4, 18, 3) : ctx.fillRect(chartWidth + 2, badgeY, rightMargin - 4, 18);
      ctx.fill();

      ctx.fillStyle = '#FFFFFF';
      ctx.font = 'bold 9px JetBrains Mono, monospace';
      ctx.textAlign = 'center';
      const formattedCurrent = currentPrice >= 1000 ? currentPrice.toFixed(1) : currentPrice.toFixed(2);
      ctx.fillText(`₹${formattedCurrent}`, chartWidth + (rightMargin / 2), badgeY + 12);
      ctx.textAlign = 'left';
    }

    // 14. Dedicated Synchronized Volume Sub-Panel (Separated from price chart)
    if (showVolume && volumeSubPanelHeight > 0) {
      const volPanelTop = pricePlotHeight;
      const volPanelBottom = volPanelTop + volumeSubPanelHeight;

      // Sub-panel background & top horizontal separator border
      ctx.fillStyle = theme === 'LIGHT' ? '#F8FAFC' : '#070A0F';
      ctx.fillRect(0, volPanelTop, chartWidth, volumeSubPanelHeight);

      ctx.strokeStyle = axisBorderColor;
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(0, volPanelTop);
      ctx.lineTo(width, volPanelTop);
      ctx.stroke();

      // Right axis boundary for volume
      ctx.beginPath();
      ctx.moveTo(chartWidth, volPanelTop);
      ctx.lineTo(chartWidth, volPanelBottom);
      ctx.stroke();

      // Find max volume in visible window
      let windowMaxVol = 0;
      visibleCandles.forEach(c => {
        if ((c.volume || 0) > windowMaxVol) windowMaxVol = c.volume || 0;
      });
      if (windowMaxVol === 0) windowMaxVol = 1000;

      // Volume scale labels on the right axis
      ctx.font = '9px JetBrains Mono, monospace';
      ctx.fillStyle = axisTextColor;
      const formatVol = (v: number) => v >= 1000000 ? `${(v / 1000000).toFixed(1)}M` : v >= 1000 ? `${(v / 1000).toFixed(0)}K` : `${Math.round(v)}`;
      ctx.fillText(formatVol(windowMaxVol), chartWidth + 6, volPanelTop + 14);
      ctx.fillText(formatVol(windowMaxVol / 2), chartWidth + 6, volPanelTop + (volumeSubPanelHeight / 2) + 4);

      // Synchronized Volume Histogram Bars
      visibleCandles.forEach((c, idx) => {
        const x = idx * candleGap + candleGap / 2;
        const isUp = c.close >= c.open;
        const barH = Math.max(1.5, ((c.volume || 0) / windowMaxVol) * (volumeSubPanelHeight - 16));
        const barY = volPanelBottom - barH - 2;

        ctx.fillStyle = isUp ? 'rgba(16, 185, 129, 0.75)' : 'rgba(239, 68, 68, 0.75)';
        ctx.fillRect(x - candleWidth / 2, barY, candleWidth, barH);
      });

      // Volume SMA (20-period moving average) overlaid across volume bars
      const sliceVolSMA = volumeSMAData.sma.slice(startIndex, startIndex + visibleCount);
      ctx.strokeStyle = '#F59E0B'; // Amber Volume SMA
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      let startedSMA = false;
      sliceVolSMA.forEach((val, idx) => {
        if (val !== null && val !== undefined) {
          const x = idx * candleGap + candleGap / 2;
          const smaH = (val / windowMaxVol) * (volumeSubPanelHeight - 16);
          const y = volPanelBottom - smaH - 2;
          if (!startedSMA) {
            ctx.moveTo(x, y);
            startedSMA = true;
          } else {
            ctx.lineTo(x, y);
          }
        }
      });
      if (startedSMA) ctx.stroke();

      // Volume Panel Header Badge: VOL (20) & Live / Hover RVOL Readout
      const activeIdx = hoverData ? hoverData.index : startIndex + visibleCount - 1;
      const activeVol = candles[activeIdx]?.volume || 0;
      const activeSMA = volumeSMAData.sma[activeIdx] || 0;
      const activeRVOL = volumeSMAData.rvol[activeIdx] || 1.0;
      const volTagText = `VOL: ${formatVol(activeVol)} | SMA20: ${formatVol(activeSMA)} | RVOL: ${activeRVOL.toFixed(2)}x`;

      drawPillBadge(ctx, {
        x: 10,
        y: volPanelTop + 4,
        text: volTagText,
        textColor: activeRVOL >= 1.5 ? '#10B981' : activeRVOL < 0.8 ? '#F59E0B' : '#94A3B8',
        bgColor: theme === 'LIGHT' ? 'rgba(255, 255, 255, 0.95)' : 'rgba(15, 23, 42, 0.92)',
        borderColor: activeRVOL >= 1.5 ? 'rgba(16, 185, 129, 0.5)' : 'rgba(148, 163, 184, 0.3)'
      });
    }

    // 15. Bottom Time Axis (Requirement 8)
    ctx.strokeStyle = axisBorderColor;
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(0, allPlotsHeight);
    ctx.lineTo(chartWidth, allPlotsHeight);
    ctx.stroke();

    const minTimeGapPx = 75;
    const maxTimeLabels = Math.floor(chartWidth / minTimeGapPx);
    const timeStep = Math.max(1, Math.floor(visibleCount / maxTimeLabels));

    ctx.font = '9px JetBrains Mono, monospace';
    ctx.fillStyle = theme === 'LIGHT' ? '#64748B' : '#94A3B8';
    ctx.textAlign = 'center';

    for (let i = 0; i < visibleCount; i += timeStep) {
      const c = visibleCandles[i];
      if (!c) continue;
      const x = i * candleGap + candleGap / 2;
      if (x < 25 || x > chartWidth - 25) continue;

      let timeLabel = '';
      if (c.time !== undefined && c.time !== null) {
        const timeStr = String(c.time);
        if (timeStr.includes('T')) {
          const parts = timeStr.split('T')[1];
          timeLabel = parts ? parts.slice(0, 5) : timeStr.slice(0, 5);
        } else if (timeStr.includes(':')) {
          timeLabel = timeStr.slice(0, 5);
        } else {
          timeLabel = timeStr.slice(-5);
        }
      }

      if (timeLabel) {
        ctx.fillText(timeLabel, x, allPlotsHeight + 14);
      }
    }
    ctx.textAlign = 'left';

    // 16. Oscillator Sub-Panels (RSI & MACD)
    let currentSubY = pricePlotHeight + volumeSubPanelHeight;

    if (indicators.rsi) {
      ctx.fillStyle = theme === 'LIGHT' ? '#F8FAFC' : '#080B10';
      ctx.fillRect(0, currentSubY, chartWidth, rsiHeight);
      ctx.strokeStyle = axisBorderColor;
      ctx.strokeRect(0, currentSubY, chartWidth, rsiHeight);

      const y70 = currentSubY + rsiHeight * 0.3;
      const y30 = currentSubY + rsiHeight * 0.7;
      ctx.strokeStyle = 'rgba(239, 68, 68, 0.4)';
      ctx.setLineDash([2, 2]);
      ctx.beginPath();
      ctx.moveTo(0, y70);
      ctx.lineTo(chartWidth, y70);
      ctx.stroke();

      ctx.strokeStyle = 'rgba(16, 185, 129, 0.4)';
      ctx.beginPath();
      ctx.moveTo(0, y30);
      ctx.lineTo(chartWidth, y30);
      ctx.stroke();
      ctx.setLineDash([]);

      const sliceRSI = rsiSeries.slice(startIndex, startIndex + visibleCount);
      ctx.strokeStyle = '#A855F7';
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      let started = false;
      sliceRSI.forEach((val, i) => {
        if (val !== null) {
          const x = i * candleGap + candleGap / 2;
          const y = currentSubY + rsiHeight - (val / 100) * rsiHeight;
          if (!started) { ctx.moveTo(x, y); started = true; } else ctx.lineTo(x, y);
        }
      });
      ctx.stroke();

      drawPillBadge(ctx, {
        x: 10,
        y: currentSubY + 4,
        text: 'RSI 14',
        textColor: '#A855F7',
        bgColor: theme === 'LIGHT' ? 'rgba(255, 255, 255, 0.9)' : 'rgba(15, 23, 42, 0.9)'
      });
      currentSubY += rsiHeight;
    }

    if (indicators.macd && macdData) {
      ctx.fillStyle = theme === 'LIGHT' ? '#F8FAFC' : '#080B10';
      ctx.fillRect(0, currentSubY, chartWidth, macdHeight);
      ctx.strokeStyle = axisBorderColor;
      ctx.strokeRect(0, currentSubY, chartWidth, macdHeight);

      const midY = currentSubY + macdHeight / 2;
      ctx.strokeStyle = 'rgba(100, 116, 139, 0.3)';
      ctx.beginPath();
      ctx.moveTo(0, midY);
      ctx.lineTo(chartWidth, midY);
      ctx.stroke();

      const sliceHist = macdData.histogram.slice(startIndex, startIndex + visibleCount);
      sliceHist.forEach((hVal, i) => {
        if (hVal !== null) {
          const x = i * candleGap + candleGap / 2;
          const barH = Math.min(macdHeight / 2 - 5, Math.abs(hVal) * 3);
          const isPos = hVal >= 0;
          ctx.fillStyle = isPos ? 'rgba(16, 185, 129, 0.65)' : 'rgba(239, 68, 68, 0.65)';
          ctx.fillRect(x - candleWidth / 2, isPos ? midY - barH : midY, candleWidth, barH);
        }
      });

      drawPillBadge(ctx, {
        x: 10,
        y: currentSubY + 4,
        text: 'MACD (12,26,9)',
        textColor: '#38BDF8',
        bgColor: theme === 'LIGHT' ? 'rgba(255, 255, 255, 0.9)' : 'rgba(15, 23, 42, 0.9)'
      });
    }

    // 17. Synchronized Crosshair Inspection
    if (hoverData && interactive) {
      ctx.strokeStyle = 'rgba(148, 163, 184, 0.45)';
      ctx.lineWidth = 1;
      ctx.setLineDash([2, 2]);

      // Vertical line across ALL panels down to time axis
      ctx.beginPath();
      ctx.moveTo(hoverData.x, 0);
      ctx.lineTo(hoverData.x, allPlotsHeight);
      ctx.stroke();

      // Horizontal line in price plot if hover is within price plot
      if (hoverData.y <= pricePlotHeight) {
        ctx.beginPath();
        ctx.moveTo(0, hoverData.y);
        ctx.lineTo(chartWidth, hoverData.y);
        ctx.stroke();

        // Crosshair price badge on right axis
        const hy = Math.max(6, Math.min(pricePlotHeight - 10, hoverData.y - 9));
        ctx.fillStyle = '#0284C7';
        ctx.beginPath();
        ctx.roundRect ? ctx.roundRect(chartWidth + 2, hy, rightMargin - 4, 18, 3) : ctx.fillRect(chartWidth + 2, hy, rightMargin - 4, 18);
        ctx.fill();

        ctx.fillStyle = '#FFFFFF';
        ctx.font = 'bold 9px JetBrains Mono, monospace';
        ctx.textAlign = 'center';
        ctx.fillText(`₹${hoverData.price.toFixed(1)}`, chartWidth + (rightMargin / 2), hy + 12);
      }
      ctx.setLineDash([]);

      // Highlighted Time Badge on Bottom Time Axis
      if (hoverData.candle && hoverData.candle.time) {
        const rawTime = String(hoverData.candle.time);
        const timeStr = rawTime.includes('T') ? rawTime.split('T')[1].slice(0, 5) : rawTime.slice(-5);
        const badgeW = 48;
        const bx = Math.max(2, Math.min(chartWidth - badgeW - 2, hoverData.x - badgeW / 2));
        
        ctx.fillStyle = '#0284C7';
        ctx.beginPath();
        ctx.roundRect ? ctx.roundRect(bx, allPlotsHeight + 2, badgeW, 18, 3) : ctx.fillRect(bx, allPlotsHeight + 2, badgeW, 18);
        ctx.fill();

        ctx.fillStyle = '#FFFFFF';
        ctx.fillText(timeStr, bx + badgeW / 2, allPlotsHeight + 14);
      }
      ctx.textAlign = 'left';
    }
  }, [
    candles,
    height,
    zoomLevel,
    panOffset,
    entryLine,
    stopLine,
    targetLine,
    hoverData,
    interactive,
    showVolume,
    drawings,
    indicators,
    chartType,
    positions,
    orders,
    rsiSeries,
    macdData,
    bbData,
    store.areDrawingsVisible,
    activeDrawingTool,
    drawingStartPoint,
    theme,
    containerSize.width,
    containerSize.height
  ]);

  // Mouse & Drag events
  const handleMouseDown = (e: React.MouseEvent<HTMLCanvasElement>) => {
    if (!interactive) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const rect = canvas.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    // Check if clicking near active position tag to edit SL/Target
    const currentPos = positions.find(p => p.symbol === symbol);
    if (currentPos && x >= 10 && x <= 180) {
      setEditingPosition(currentPos);
      setLevelError(null);
      const isBuy = currentPos.side === 'BUY';
      const defaultSl = isBuy
        ? Math.round(currentPos.averagePrice * 0.99 * 10) / 10
        : Math.round(currentPos.averagePrice * 1.01 * 10) / 10;
      const defaultTp = isBuy
        ? Math.round(currentPos.averagePrice * 1.03 * 10) / 10
        : Math.round(currentPos.averagePrice * 0.97 * 10) / 10;
      setTempStopLoss(currentPos.stopLoss || defaultSl);
      setTempTarget(currentPos.targetPrice || defaultTp);
      return;
    }

    // Check if clicking on an educational pattern tag
    if (indicators.patterns !== false && detectedPatterns.length > 0) {
      const rightMargin = 72;
      const chartWidth = rect.width - rightMargin;
      const visibleCount = Math.max(15, Math.floor(candles.length / zoomLevel));
      const startIndex = Math.max(0, candles.length - visibleCount - panOffset);
      const candleGap = chartWidth / (visibleCount || 1);

      const clickedPat = detectedPatterns.find(pat => {
        if (pat.candleIndex >= startIndex && pat.candleIndex < startIndex + visibleCount) {
          const idx = pat.candleIndex - startIndex;
          const patX = idx * candleGap + candleGap / 2;
          return Math.abs(x - patX) <= Math.max(16, candleGap * 0.5);
        }
        return false;
      });
      if (clickedPat) {
        setSelectedPattern(clickedPat);
        return;
      }
    }

    if (activeDrawingTool !== 'NONE' && hoverData) {
      if (activeDrawingTool === 'HORIZONTAL') {
        onAddDrawing && onAddDrawing({
          type: 'HORIZONTAL',
          price1: hoverData.price,
          index1: hoverData.index,
          color: '#38BDF8',
          label: `Level ₹${hoverData.price.toFixed(1)}`
        });
      } else if (activeDrawingTool === 'VERTICAL') {
        onAddDrawing && onAddDrawing({
          type: 'VERTICAL',
          price1: hoverData.price,
          index1: hoverData.index,
          color: '#A855F7',
          label: `Vertical ${hoverData.candle?.time || hoverData.index}`
        });
      } else if (!drawingStartPoint) {
        setDrawingStartPoint(hoverData);
      } else {
        if (activeDrawingTool === 'TRENDLINE') {
          onAddDrawing && onAddDrawing({
            type: 'TRENDLINE',
            price1: drawingStartPoint.price,
            price2: hoverData.price,
            index1: drawingStartPoint.index,
            index2: hoverData.index,
            color: '#F59E0B'
          });
        } else if (activeDrawingTool === 'RECTANGLE') {
          onAddDrawing && onAddDrawing({
            type: 'RECTANGLE',
            price1: drawingStartPoint.price,
            price2: hoverData.price,
            index1: drawingStartPoint.index,
            index2: hoverData.index,
            color: '#38BDF8'
          });
        } else if (activeDrawingTool === 'MEASURE') {
          onAddDrawing && onAddDrawing({
            type: 'MEASURE',
            price1: drawingStartPoint.price,
            price2: hoverData.price,
            index1: drawingStartPoint.index,
            index2: hoverData.index,
            color: '#10B981'
          });
        } else if (activeDrawingTool === 'FIBONACCI') {
          onAddDrawing && onAddDrawing({
            type: 'FIBONACCI',
            price1: drawingStartPoint.price,
            price2: hoverData.price,
            index1: drawingStartPoint.index,
            index2: hoverData.index,
            color: '#F59E0B'
          });
        }
        setDrawingStartPoint(null);
      }
      return;
    }

    setIsDragging(true);
    setDragStartX(x);
  };

  const handleMouseMove = (e: React.MouseEvent<HTMLCanvasElement>) => {
    if (!interactive || candles.length === 0) return;
    const canvas = canvasRef.current;
    if (!canvas) return;

    const rect = canvas.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    const rightMargin = 72;
    const chartWidth = rect.width - rightMargin;

    // Sub-panel & Axis allocations matching render()
    const timeAxisHeight = 22;
    const volumeSubPanelHeight = showVolume ? 68 : 0;
    const rsiHeight = indicators.rsi ? 68 : 0;
    const macdHeight = indicators.macd ? 78 : 0;
    const subPanelsTotalHeight = volumeSubPanelHeight + rsiHeight + macdHeight;
    const pricePlotHeight = Math.max(130, rect.height - subPanelsTotalHeight - timeAxisHeight);

    const visibleCount = Math.max(15, Math.floor(candles.length / zoomLevel));
    const candleGap = chartWidth / (visibleCount || 1);
    const maxPanOffset = Math.max(0, candles.length - visibleCount);

    if (isDragging) {
      const deltaX = x - dragStartX;
      if (Math.abs(deltaX) >= 4) {
        // Dragging right (+deltaX) pulls chart right to view earlier candles in the past (+shift)
        // Dragging left (-deltaX) pushes chart left toward current live candle (-shift)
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

    const pricePadding = (maxPrice - minPrice) * 0.08 || 5;
    minPrice -= pricePadding;
    maxPrice += pricePadding;
    const priceRange = maxPrice - minPrice || 1;

    // Exact inverse of getY formula used in canvas render
    const normalizedY = (pricePlotHeight - 15 - y) / (pricePlotHeight - 30);
    const calculatedPrice = Math.round((minPrice + normalizedY * priceRange) * 10) / 10;

    setHoverData({
      candle: targetCandle,
      price: calculatedPrice,
      x,
      y,
      index: candleIdx
    });
  };

  const handleMouseUp = () => {
    setIsDragging(false);
  };

  const handleWheel = (e: React.WheelEvent<HTMLCanvasElement>) => {
    e.preventDefault();
    const visibleCount = Math.max(15, Math.floor(candles.length / zoomLevel));
    const maxPanOffset = Math.max(0, candles.length - visibleCount);

    // Trackpad horizontal swipe or Shift + Wheel
    if (Math.abs(e.deltaX) > Math.abs(e.deltaY) || e.shiftKey) {
      const delta = e.shiftKey ? e.deltaY : e.deltaX;
      const shift = Math.round(delta / 14);
      if (shift !== 0) {
        setPanOffset(prev => Math.max(0, Math.min(maxPanOffset, prev - shift)));
      }
      return;
    }

    // Vertical wheel zoom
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
      const dist = Math.hypot(
        e.touches[0].clientX - e.touches[1].clientX,
        e.touches[0].clientY - e.touches[1].clientY
      );
      touchStartDistRef.current = dist;
      touchStartZoomRef.current = zoomLevel;
    }
  };

  const handleTouchMove = (e: React.TouchEvent<HTMLCanvasElement>) => {
    if (!interactive || e.touches.length === 0) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const rect = canvas.getBoundingClientRect();
    const rightMargin = 72;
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

  const displayCandle = hoverData?.candle || candles[candles.length - 1];
  const isUp = displayCandle && displayCandle.close >= displayCandle.open;
  const candleChg = displayCandle ? displayCandle.close - displayCandle.open : 0;
  const candlePct = (displayCandle && displayCandle.open) ? ((candleChg / displayCandle.open) * 100) : 0;
  const activePos = positions.find(p => p.symbol === symbol);

  if (candles.length === 0) {
    return (
      <div
        ref={containerRef}
        style={{ height: `${height}px` }}
        className="w-full rounded-sm bg-background border border-slate-800 flex flex-col items-center justify-center text-slate-500 font-mono p-6 select-none"
      >
        <div className="w-8 h-8 rounded-full border-2 border-slate-700 border-t-trade-green animate-spin mb-3" />
        <span className="text-xs font-bold text-slate-300">Loading {symbol} market data...</span>
        <span className="text-[10px] text-slate-500 mt-1">Connecting to simulated exchange data feed</span>
      </div>
    );
  }

  return (
    <div
      ref={containerRef}
      className={`relative w-full rounded-sm overflow-hidden bg-background border border-slate-800 select-none transition-all ${
        isFullscreen ? 'fixed inset-0 z-50 rounded-none h-screen' : ''
      }`}
    >
      {/* Chart Top Bar (Professional LPU TradeLearn Header) */}
      <div className="flex flex-wrap items-center justify-between px-3 py-2 bg-background-card border-b border-slate-800 text-xs font-mono gap-2">
        <div className="flex items-center space-x-2 sm:space-x-2.5">
          <div className="flex items-center space-x-1.5">
            <span className="font-extrabold text-white text-sm tracking-tight">{symbol}</span>
            <span className="px-1.5 py-0.5 rounded-xs bg-slate-900 text-sky-400 font-bold text-[9px] border border-slate-800">
              NSE
            </span>
          </div>

          <span className="px-2 py-0.5 rounded-xs bg-slate-900 text-slate-300 font-bold text-[10px] border border-slate-800">
            {chartType}
          </span>
          <span className="px-1.5 py-0.5 rounded-xs bg-slate-850 text-slate-300 text-[10px]">
            {timeframe}
          </span>
          <span className="px-1.5 py-0.5 rounded-xs bg-slate-900 text-slate-400 text-[9px] border border-slate-800 hidden sm:inline" title="Simulated Practice Market Data">
            Simulated Practice
          </span>

          {/* LTP & Change Badge in Header */}
          {displayCandle && (
            <div className={`px-2 py-0.5 rounded-xs border flex items-center space-x-1 text-[11px] font-bold ${
              isUp 
                ? 'bg-emerald-500/10 border-emerald-500/30 text-trade-green' 
                : 'bg-rose-500/10 border-rose-500/30 text-trade-red'
            }`}>
              <span>₹{displayCandle.close.toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</span>
              <span className="text-[10px] opacity-90">({candlePct >= 0 ? '+' : ''}{candlePct.toFixed(2)}%)</span>
            </div>
          )}
          
          {/* Live vs History Viewport Lock Indicator */}
          {panOffset > 0 ? (
            <button
              onClick={() => setPanOffset(0)}
              className="px-2 py-0.5 rounded-xs bg-emerald-500/20 hover:bg-emerald-500/30 text-emerald-400 font-bold text-[9px] border border-emerald-500/50 flex items-center space-x-1.5 transition cursor-pointer btn-terminal"
              title="Click to snap back to live market candle"
            >
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-ping" />
              <span>GO LIVE ({panOffset} back)</span>
            </button>
          ) : (
            <span className="px-2 py-0.5 rounded-xs bg-emerald-500/15 text-emerald-400 font-bold text-[9px] border border-emerald-500/30 hidden xs:flex items-center space-x-1">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
              <span>LIVE</span>
            </span>
          )}
        </div>

        {/* Live / Interactive Compact OHLC + Volume + RVOL Tooltip */}
        {displayCandle && (() => {
          const activeIdx = hoverData ? hoverData.index : candles.length - 1;
          const displaySMA = volumeSMAData.sma[activeIdx] || 0;
          const displayRVOL = volumeSMAData.rvol[activeIdx] || 1.0;
          const activePattern = detectedPatterns.find(p => p.candleIndex === activeIdx);

          return (
            <div className="hidden lg:flex items-center space-x-2.5 text-[11px] font-mono tabular-nums text-slate-400">
              <span><span className="text-slate-500 font-medium">O</span> <strong className="text-slate-200">{displayCandle.open.toFixed(2)}</strong></span>
              <span><span className="text-slate-500 font-medium">H</span> <strong className="text-slate-200">{displayCandle.high.toFixed(2)}</strong></span>
              <span><span className="text-slate-500 font-medium">L</span> <strong className="text-slate-200">{displayCandle.low.toFixed(2)}</strong></span>
              <span><span className="text-slate-500 font-medium">C</span> <strong className={isUp ? 'text-trade-green' : 'text-trade-red'}>{displayCandle.close.toFixed(2)}</strong></span>
              <span><span className="text-slate-500 font-medium">Vol</span> <strong className="text-slate-300">{(displayCandle.volume || 0).toLocaleString('en-IN')}</strong></span>
              {displaySMA > 0 && (
                <span><span className="text-slate-500 font-medium">SMA20</span> <strong className="text-amber-400">{displaySMA.toLocaleString('en-IN')}</strong></span>
              )}
              {displayRVOL > 0 && (
                <span><span className="text-slate-500 font-medium">RVOL</span> <strong className={displayRVOL >= 1.5 ? 'text-trade-green font-bold' : displayRVOL < 0.8 ? 'text-amber-400' : 'text-slate-300'}>{displayRVOL.toFixed(2)}x</strong></span>
              )}
              <span className={`font-semibold ${isUp ? 'text-trade-green' : 'text-trade-red'}`}>
                {candlePct >= 0 ? '+' : ''}{candlePct.toFixed(2)}%
              </span>
              {activePattern && (
                <button
                  onClick={() => setSelectedPattern(activePattern)}
                  className="px-2 py-0.5 rounded-xs bg-amber-500/20 text-amber-300 border border-amber-500/40 text-[10px] font-bold cursor-pointer hover:bg-amber-500/30 transition flex items-center space-x-1"
                  title="Click to view educational pattern breakdown"
                >
                  <Sparkles className="w-2.5 h-2.5 text-amber-400" />
                  <span>{activePattern.name}</span>
                </button>
              )}
            </div>
          );
        })()}

        {/* Trade From Chart Quick Action Buttons & Controls */}
        <div className="flex items-center space-x-1.5">
          {onQuickBuy && (
            <button
              onClick={onQuickBuy}
              className="px-2.5 py-1 rounded-xs bg-trade-green hover:bg-emerald-500 text-slate-950 font-bold text-[11px] transition btn-terminal cursor-pointer"
              title="Place Paper Buy Order"
            >
              BUY
            </button>
          )}
          {onQuickSell && (
            <button
              onClick={onQuickSell}
              className="px-2.5 py-1 rounded-xs bg-trade-red hover:bg-rose-600 text-white font-bold text-[11px] transition btn-terminal cursor-pointer"
              title="Place Paper Sell Order"
            >
              SELL
            </button>
          )}

          {(onQuickBuy || onQuickSell) && (
            <div className="h-4 w-px bg-slate-700 mx-1 hidden sm:block" />
          )}

          <button
            onClick={() => setZoomLevel(prev => Math.min(3.5, prev + 0.3))}
            className="p-1 rounded-xs bg-slate-850 hover:bg-slate-800 text-slate-400 hover:text-white cursor-pointer"
            title="Zoom In"
          >
            <ZoomIn className="w-3.5 h-3.5" />
          </button>
          <button
            onClick={() => setZoomLevel(prev => Math.max(0.6, prev - 0.3))}
            className="p-1 rounded-xs bg-slate-850 hover:bg-slate-800 text-slate-400 hover:text-white cursor-pointer"
            title="Zoom Out"
          >
            <ZoomOut className="w-3.5 h-3.5" />
          </button>
          <button
            onClick={() => { setZoomLevel(1); setPanOffset(0); }}
            className="p-1 rounded-xs bg-slate-850 hover:bg-slate-800 text-slate-400 hover:text-white cursor-pointer"
            title="Reset View"
          >
            <RotateCcw className="w-3.5 h-3.5" />
          </button>
          <button
            onClick={toggleFullscreen}
            className="p-1 rounded-xs bg-slate-850 hover:bg-slate-800 text-slate-400 hover:text-white cursor-pointer"
            title="Toggle Fullscreen"
          >
            {isFullscreen ? <Minimize2 className="w-3.5 h-3.5" /> : <Maximize2 className="w-3.5 h-3.5" />}
          </button>
        </div>
      </div>

      {/* Floating Indicator Legend with Direct Toggle/Remove Controls (Section 50.5) */}
      <div className="absolute top-12 left-3 z-20 flex flex-wrap items-center gap-1.5 text-[10px] font-mono pointer-events-auto max-w-[80%]">
        {indicators.ema20 && (
          <div className="flex items-center space-x-1 px-2 py-0.5 rounded-xs bg-slate-900/90 border border-amber-500/40 text-amber-300 backdrop-blur-xs shadow-xs">
            <span className="w-1.5 h-1.5 rounded-full bg-amber-400" />
            <span>EMA {indSettings.ema20Period}</span>
            <button
              onClick={() => store.toggleIndicator('ema20')}
              className="ml-1 text-slate-400 hover:text-rose-400 p-0.5 cursor-pointer"
              title="Remove EMA"
            >
              <X className="w-2.5 h-2.5" />
            </button>
          </div>
        )}
        {indicators.ema50 && (
          <div className="flex items-center space-x-1 px-2 py-0.5 rounded-xs bg-slate-900/90 border border-sky-500/40 text-sky-300 backdrop-blur-xs shadow-xs">
            <span className="w-1.5 h-1.5 rounded-full bg-sky-400" />
            <span>EMA {indSettings.ema50Period}</span>
            <button
              onClick={() => store.toggleIndicator('ema50')}
              className="ml-1 text-slate-400 hover:text-rose-400 p-0.5 cursor-pointer"
              title="Remove EMA"
            >
              <X className="w-2.5 h-2.5" />
            </button>
          </div>
        )}
        {indicators.ema200 && (
          <div className="flex items-center space-x-1 px-2 py-0.5 rounded-xs bg-slate-900/90 border border-indigo-500/40 text-indigo-300 backdrop-blur-xs shadow-xs">
            <span className="w-1.5 h-1.5 rounded-full bg-indigo-400" />
            <span>EMA {indSettings.ema200Period}</span>
            <button
              onClick={() => store.toggleIndicator('ema200')}
              className="ml-1 text-slate-400 hover:text-rose-400 p-0.5 cursor-pointer"
              title="Remove EMA"
            >
              <X className="w-2.5 h-2.5" />
            </button>
          </div>
        )}
        {indicators.vwap && (
          <div className="flex items-center space-x-1 px-2 py-0.5 rounded-xs bg-slate-900/90 border border-purple-500/40 text-purple-300 backdrop-blur-xs shadow-xs">
            <span className="w-1.5 h-1.5 rounded-full bg-purple-400" />
            <span>VWAP</span>
            <button
              onClick={() => store.toggleIndicator('vwap')}
              className="ml-1 text-slate-400 hover:text-rose-400 p-0.5 cursor-pointer"
              title="Remove VWAP"
            >
              <X className="w-2.5 h-2.5" />
            </button>
          </div>
        )}
        {indicators.bollinger && (
          <div className="flex items-center space-x-1 px-2 py-0.5 rounded-xs bg-slate-900/90 border border-blue-500/40 text-blue-300 backdrop-blur-xs shadow-xs">
            <span className="w-1.5 h-1.5 rounded-full bg-blue-400" />
            <span>BB ({indSettings.bbPeriod}, {indSettings.bbStdDev}σ)</span>
            <button
              onClick={() => store.toggleIndicator('bollinger')}
              className="ml-1 text-slate-400 hover:text-rose-400 p-0.5 cursor-pointer"
              title="Remove Bollinger"
            >
              <X className="w-2.5 h-2.5" />
            </button>
          </div>
        )}
        {indicators.rsi && (
          <div className="flex items-center space-x-1 px-2 py-0.5 rounded-xs bg-slate-900/90 border border-purple-500/40 text-purple-300 backdrop-blur-xs shadow-xs">
            <span className="w-1.5 h-1.5 rounded-full bg-purple-400" />
            <span>RSI ({indSettings.rsiPeriod})</span>
            <button
              onClick={() => store.toggleIndicator('rsi')}
              className="ml-1 text-slate-400 hover:text-rose-400 p-0.5 cursor-pointer"
              title="Remove RSI"
            >
              <X className="w-2.5 h-2.5" />
            </button>
          </div>
        )}
        {indicators.macd && (
          <div className="flex items-center space-x-1 px-2 py-0.5 rounded-xs bg-slate-900/90 border border-sky-500/40 text-sky-300 backdrop-blur-xs shadow-xs">
            <span className="w-1.5 h-1.5 rounded-full bg-sky-400" />
            <span>MACD ({indSettings.macdFast},{indSettings.macdSlow},{indSettings.macdSignal})</span>
            <button
              onClick={() => store.toggleIndicator('macd')}
              className="ml-1 text-slate-400 hover:text-rose-400 p-0.5 cursor-pointer"
              title="Remove MACD"
            >
              <X className="w-2.5 h-2.5" />
            </button>
          </div>
        )}
        {indicators.patterns !== false && (
          <div className="flex items-center space-x-1 px-2 py-0.5 rounded-xs bg-slate-900/90 border border-amber-500/40 text-amber-300 backdrop-blur-xs shadow-xs">
            <Sparkles className="w-2.5 h-2.5 text-amber-400" />
            <span>Patterns ({detectedPatterns.length})</span>
            <button
              onClick={() => store.toggleIndicator('patterns')}
              className="ml-1 text-slate-400 hover:text-rose-400 p-0.5 cursor-pointer"
              title="Toggle Patterns"
            >
              <X className="w-2.5 h-2.5" />
            </button>
          </div>
        )}
        {indicators.supportResistance && (
          <div className="flex items-center space-x-1 px-2 py-0.5 rounded-xs bg-slate-900/90 border border-emerald-500/40 text-emerald-300 backdrop-blur-xs shadow-xs">
            <Target className="w-2.5 h-2.5 text-emerald-400" />
            <span>S/R Zones</span>
            <button
              onClick={() => store.toggleIndicator('supportResistance')}
              className="ml-1 text-slate-400 hover:text-rose-400 p-0.5 cursor-pointer"
              title="Toggle S/R"
            >
              <X className="w-2.5 h-2.5" />
            </button>
          </div>
        )}
      </div>

      {/* Prominent High-Contrast Fullscreen Exit Button (Section 50.8 - Never Trap User) */}
      {isFullscreen && (
        <button
          onClick={toggleFullscreen}
          className="fixed top-3 right-3 z-50 px-3.5 py-2 rounded-xs bg-rose-600 hover:bg-rose-500 text-white font-mono font-bold text-xs flex items-center space-x-2 shadow-2xl border border-rose-400 cursor-pointer min-h-[44px] min-w-[44px] animate-fadeIn"
          title="Exit Fullscreen Mode (Esc)"
        >
          <X className="w-4 h-4" />
          <span>Exit Fullscreen</span>
        </button>
      )}

      {/* Main Canvas */}
      <canvas
        ref={canvasRef}
        style={{
          width: '100%',
          height: isFullscreen ? 'calc(100vh - 45px)' : `${height}px`,
          cursor: activeDrawingTool !== 'NONE' ? 'crosshair' : isDragging ? 'grabbing' : 'crosshair'
        }}
        onMouseDown={handleMouseDown}
        onMouseMove={handleMouseMove}
        onMouseUp={handleMouseUp}
        onMouseLeave={() => { setIsDragging(false); setHoverData(null); }}
        onTouchStart={handleTouchStart}
        onTouchMove={handleTouchMove}
        onTouchEnd={handleTouchEnd}
        onWheel={handleWheel}
        className="block touch-none"
      />

      {/* Floating Go Live Button when inspecting history */}
      {panOffset > 0 && (
        <button
          onClick={() => setPanOffset(0)}
          className="absolute bottom-9 right-20 z-30 px-3 py-1.5 rounded-xs bg-slate-900/95 hover:bg-emerald-950/90 text-emerald-400 border border-emerald-500/50 font-mono text-[11px] font-bold flex items-center space-x-2 backdrop-blur transition cursor-pointer group animate-fadeIn btn-terminal"
          title="Snap back to current live candle"
        >
          <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
          <span>GO LIVE ({panOffset} behind)</span>
          <RotateCcw className="w-3 h-3 group-hover:rotate-180 transition-transform" />
        </button>
      )}

      {/* On-Chart Position Action Tag (PRD Section 4 & 5) */}
      {activePos && (
        <div className="absolute top-12 left-3 bg-slate-900/90 border border-slate-700 rounded-xs p-2 text-xs font-mono flex items-center space-x-2 tabular-nums">
          <span className="text-slate-300 font-bold">{activePos.side} {activePos.quantity}x @ ₹{activePos.averagePrice.toFixed(1)}</span>
          <span className={`font-bold ${activePos.unrealizedPnL >= 0 ? 'text-trade-green' : 'text-trade-red'}`}>
            ({activePos.unrealizedPnL >= 0 ? '+' : ''}₹{activePos.unrealizedPnL.toFixed(0)})
          </span>
          <button
            onClick={() => {
              setEditingPosition(activePos);
              setLevelError(null);
              const isBuy = activePos.side === 'BUY';
              const defaultSl = isBuy
                ? Math.round(activePos.averagePrice * 0.99 * 10) / 10
                : Math.round(activePos.averagePrice * 1.01 * 10) / 10;
              const defaultTp = isBuy
                ? Math.round(activePos.averagePrice * 1.03 * 10) / 10
                : Math.round(activePos.averagePrice * 0.97 * 10) / 10;
              setTempStopLoss(activePos.stopLoss || defaultSl);
              setTempTarget(activePos.targetPrice || defaultTp);
            }}
            className="p-1 hover:bg-slate-800 rounded-xs text-slate-400 hover:text-white"
            title="Modify Stop / Target"
          >
            <Edit2 className="w-3.5 h-3.5" />
          </button>
          <button
            onClick={() => onClosePosition && onClosePosition(activePos.id)}
            className="px-2 py-0.5 rounded-xs bg-rose-500/20 text-rose-400 hover:bg-rose-500/30 font-bold text-[10px] btn-terminal"
            title="Close Paper Position"
          >
            Exit
          </button>
        </div>
      )}

      {/* Modify SL/Target Modal (PRD Section 4 & 5) */}
      {editingPosition && (
        <div className="absolute inset-0 z-40 flex items-center justify-center p-4 bg-black/75 backdrop-blur-xs animate-fadeIn">
          <div className="w-full max-w-xs bg-background-card border border-slate-700 rounded-sm p-4 text-xs font-mono space-y-3">
            <div className="flex justify-between items-center border-b border-slate-800 pb-2">
              <span className="font-bold text-white">Modify Order Levels ({editingPosition.side})</span>
              <button onClick={() => { setEditingPosition(null); setLevelError(null); }} className="text-slate-400 hover:text-white">
                <X className="w-4 h-4" />
              </button>
            </div>
            {levelError && (
              <div className="p-2 rounded bg-rose-500/15 border border-rose-500/40 text-rose-300 text-[11px] leading-tight">
                {levelError}
              </div>
            )}
            <div>
              <label className="text-rose-400 block mb-1">
                Stop Loss (₹) {editingPosition.side === 'BUY' ? '(< Entry)' : '(> Entry)'}
              </label>
              <input
                type="number"
                step="0.05"
                value={tempStopLoss}
                onChange={(e) => { setTempStopLoss(Number(e.target.value)); setLevelError(null); }}
                className="w-full bg-slate-900 border border-slate-700 rounded-xs p-1.5 text-white"
              />
            </div>
            <div>
              <label className="text-emerald-400 block mb-1">
                Target Price (₹) {editingPosition.side === 'BUY' ? '(> Entry)' : '(< Entry)'}
              </label>
              <input
                type="number"
                step="0.05"
                value={tempTarget}
                onChange={(e) => { setTempTarget(Number(e.target.value)); setLevelError(null); }}
                className="w-full bg-slate-900 border border-slate-700 rounded-xs p-1.5 text-white"
              />
            </div>
            <button
              onClick={() => {
                const res = store.updatePositionLevels(editingPosition.id, tempStopLoss, tempTarget);
                if (res && !res.success) {
                  setLevelError(res.error || 'Invalid Stop Loss / Target levels');
                } else {
                  setEditingPosition(null);
                  setLevelError(null);
                }
              }}
              className="w-full py-2 rounded-xs font-bold bg-trade-green text-slate-950 btn-terminal"
            >
              Update Position
            </button>
          </div>
        </div>
      )}

      {/* Educational Candlestick Pattern Inspection Modal */}
      {selectedPattern && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-fadeIn">
          <div className="relative w-full max-w-lg bg-slate-900 border border-slate-700 rounded-lg p-5 text-slate-100 font-mono shadow-2xl space-y-4">
            <div className="flex items-center justify-between border-b border-slate-800 pb-3">
              <div className="flex items-center space-x-2">
                <span className={`px-2 py-0.5 rounded-xs text-xs font-bold ${
                  selectedPattern.sentiment === 'BULLISH' ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/40' :
                  selectedPattern.sentiment === 'BEARISH' ? 'bg-rose-500/20 text-rose-400 border border-rose-500/40' :
                  'bg-amber-500/20 text-amber-400 border border-amber-500/40'
                }`}>
                  {selectedPattern.sentiment}
                </span>
                <h3 className="text-base font-bold text-white flex items-center space-x-1.5">
                  <Sparkles className="w-4 h-4 text-amber-400" />
                  <span>{selectedPattern.name}</span>
                </h3>
              </div>
              <button
                onClick={() => setSelectedPattern(null)}
                className="p-1 rounded-xs text-slate-400 hover:text-white hover:bg-slate-800 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="space-y-3 text-xs leading-relaxed">
              <div className="p-3 bg-slate-950 rounded-xs border border-slate-800">
                <span className="text-[10px] uppercase font-bold text-slate-500 block mb-1">Pattern Identification & Anatomy</span>
                <p className="text-slate-200">{selectedPattern.description}</p>
                <p className="text-slate-400 text-[11px] mt-1.5">Rule: {selectedPattern.anatomyRules}</p>
              </div>

              <div className="p-3 bg-slate-950 rounded-xs border border-slate-800">
                <span className="text-[10px] uppercase font-bold text-amber-400 block mb-1">Volume Footprint Context</span>
                <p className="text-slate-300">{selectedPattern.volumeContext}</p>
              </div>

              <div className="grid grid-cols-2 gap-2">
                <div className="p-2.5 bg-slate-950 rounded-xs border border-slate-800">
                  <span className="text-[10px] uppercase font-bold text-emerald-400 block mb-0.5">Confirmation Trigger</span>
                  <span className="text-slate-200">{selectedPattern.confirmationRule}</span>
                </div>
                <div className="p-2.5 bg-slate-950 rounded-xs border border-slate-800">
                  <span className="text-[10px] uppercase font-bold text-rose-400 block mb-0.5">Invalidation Level</span>
                  <span className="text-slate-200 font-bold">₹{selectedPattern.invalidationPrice.toFixed(2)}</span>
                </div>
              </div>

              <div className="p-3 bg-slate-950 rounded-xs border border-slate-800">
                <span className="text-[10px] uppercase font-bold text-sky-400 block mb-1">Risk & Position Sizing Guidance</span>
                <p className="text-slate-300">{selectedPattern.riskRewardGuidance}</p>
              </div>

              <div className="p-2 bg-slate-950/80 rounded-xs border border-slate-800/80 text-[10px] text-slate-500 italic">
                {selectedPattern.disclaimer}
              </div>
            </div>

            <div className="pt-2 border-t border-slate-800 flex justify-end">
              <button
                onClick={() => setSelectedPattern(null)}
                className="px-4 py-1.5 rounded-xs bg-slate-800 hover:bg-slate-700 text-white font-bold text-xs cursor-pointer"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

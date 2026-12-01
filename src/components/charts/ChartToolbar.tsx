import React, { useState } from 'react';
import { 
  BarChart2, 
  LineChart, 
  Sliders, 
  Layers, 
  Maximize, 
  Trash2, 
  Sparkles, 
  Grid, 
  Minus, 
  TrendingUp, 
  Square, 
  Activity,
  Check,
  Undo2,
  Redo2,
  Eye,
  EyeOff,
  Bot,
  TableProperties,
  BookOpen,
  GraduationCap,
  Play, 
  Pause, 
  ChevronDown, 
  Shuffle,
  Ruler,
  SeparatorVertical,
  Settings,
  X
} from 'lucide-react';
import { useTradeStore } from '../../store/tradeStore';
import { ChartType, ChartLayoutMode, DrawingToolType, Timeframe, SimulationSpeed } from '../../types';

interface ChartToolbarProps {
  timeframe: string;
  onTimeframeChange: (tf: Timeframe) => void;
  onOpenMarketDepth?: () => void;
  onOpenOptionChain?: () => void;
  onOpenAIExplainer?: () => void;
  onOpenTerminologyGuide?: () => void;
}

export const ChartToolbar: React.FC<ChartToolbarProps> = ({
  timeframe,
  onTimeframeChange,
  onOpenMarketDepth,
  onOpenOptionChain,
  onOpenAIExplainer,
  onOpenTerminologyGuide
}) => {
  const store = useTradeStore();
  const currentChartType = store.chartType;
  const currentLayout = store.chartLayout;
  const activeTool = store.activeDrawingTool;
  const indicators = store.indicators;

  const [isIndicatorsModalOpen, setIsIndicatorsModalOpen] = useState(false);
  const [isChartTypesOpen, setIsChartTypesOpen] = useState(false);
  const [isMoreTimeframesOpen, setIsMoreTimeframesOpen] = useState(false);

  // V10.0 16-Timeframe System (PRD Section 1 & 2)
  const primaryTimeframes: Timeframe[] = ['1m', '2m', '3m', '5m', '15m', '30m', '1H', '4H', '1D'];
  const extendedTimeframes: Timeframe[] = ['10m', '45m', '2H', '6H', '12H', '1W', '1M'];
  const simSpeeds: SimulationSpeed[] = [1, 2, 5, 10, 25, 50];

  const chartTypes: { id: ChartType; label: string }[] = [
    { id: 'CANDLESTICK', label: 'Candlestick' },
    { id: 'HOLLOW_CANDLES', label: 'Hollow Candles' },
    { id: 'HEIKIN_ASHI', label: 'Heikin Ashi' },
    { id: 'BARS', label: 'OHLC Bars' },
    { id: 'LINE', label: 'Line' },
    { id: 'AREA', label: 'Area' },
    { id: 'BASELINE', label: 'Baseline' },
  ];

  const drawingTools: { id: DrawingToolType; label: string; icon: any }[] = [
    { id: 'NONE', label: 'Cursor (Pan / Select)', icon: Sliders },
    { id: 'TRENDLINE', label: 'Trendline', icon: TrendingUp },
    { id: 'HORIZONTAL', label: 'Horizontal Level', icon: Minus },
    { id: 'VERTICAL', label: 'Vertical Line', icon: SeparatorVertical },
    { id: 'RECTANGLE', label: 'Rectangle / Range Box', icon: Square },
    { id: 'MEASURE', label: 'Price & Bar Measure Ruler', icon: Ruler },
    { id: 'FIBONACCI', label: 'Fibonacci Retracement', icon: Activity },
  ];

  return (
    <div className="flex flex-wrap items-center justify-between gap-2 p-2 bg-slate-900 border border-slate-800 rounded-sm text-xs font-mono">
      {/* 1. Timeframe Selectors (Section 50.2 - Horizontally Scrollable & Touch-Friendly) */}
      <div className="flex items-center space-x-1 overflow-x-auto py-0.5 no-scrollbar scroll-smooth max-w-full sm:max-w-none">
        <span className="text-slate-500 text-[10px] hidden sm:inline mr-1 shrink-0">Interval:</span>
        {primaryTimeframes.map((tf) => (
          <button
            key={tf}
            onClick={() => onTimeframeChange(tf)}
            className={`px-2 py-1 rounded-xs text-[11px] font-semibold transition shrink-0 cursor-pointer min-w-[32px] text-center ${
              timeframe === tf
                ? 'bg-slate-800 text-white font-bold border border-slate-700 shadow-xs'
                : 'text-slate-400 hover:text-white hover:bg-slate-850'
            }`}
          >
            {tf}
          </button>
        ))}

        {/* Extended Timeframes Dropdown (PRD Section 1) */}
        <div className="relative">
          <button
            onClick={() => setIsMoreTimeframesOpen(!isMoreTimeframesOpen)}
            className="flex items-center space-x-0.5 px-2 py-1 rounded-xs bg-slate-850 hover:bg-slate-800 text-slate-300 border border-slate-700 text-[11px]"
          >
            <span>More</span>
            <ChevronDown className="w-3 h-3" />
          </button>

          {isMoreTimeframesOpen && (
            <div className="absolute left-0 mt-1 w-28 bg-background-card border border-slate-700 rounded-sm py-1 z-50">
              {extendedTimeframes.map((tf) => (
                <button
                  key={tf}
                  onClick={() => {
                    onTimeframeChange(tf);
                    setIsMoreTimeframesOpen(false);
                  }}
                  className={`w-full text-left px-3 py-1.5 text-[11px] flex items-center justify-between transition ${
                    timeframe === tf ? 'bg-slate-800 text-white font-bold' : 'text-slate-300 hover:bg-slate-800'
                  }`}
                >
                  <span>{tf}</span>
                  {timeframe === tf && <Check className="w-3 h-3 text-emerald-400" />}
                </button>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Dynamic Practice Simulation Controls (PRD Section 3, 5, 8) */}
      <div className="flex items-center space-x-1 bg-slate-950 p-1 rounded-xs border border-slate-800">
        <button
          onClick={() => store.toggleSimulation()}
          className="px-2 py-1 rounded-xs bg-slate-850 hover:bg-slate-800 text-white font-bold flex items-center space-x-1 text-[11px] btn-terminal"
          title={store.isSimulationRunning ? 'Pause Market Simulation' : 'Resume Market Simulation'}
        >
          {store.isSimulationRunning ? <Pause className="w-3 h-3 text-amber-400" /> : <Play className="w-3 h-3 text-trade-green" />}
          <span>{store.isSimulationRunning ? 'Pause' : 'Live'}</span>
        </button>

        <button
          onClick={() => store.stepSimulationCandle()}
          className="px-1.5 py-1 rounded-xs bg-slate-850 hover:bg-slate-800 text-slate-300 text-[10px] btn-terminal"
          title="Step One Candle"
        >
          Step &gt;
        </button>

        {/* Speed pills */}
        <div className="hidden sm:flex items-center space-x-0.5">
          {simSpeeds.map((spd) => (
            <button
              key={spd}
              onClick={() => store.setSimulationSpeed(spd)}
              className={`px-1.5 py-0.5 rounded-xs text-[10px] ${
                store.simulationSpeed === spd
                  ? 'bg-slate-800 text-white font-bold border border-slate-700'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              {spd}x
            </button>
          ))}
        </div>

        <button
          onClick={() => store.generateRandomPracticeScenario()}
          className="px-2 py-1 rounded-xs bg-purple-500/15 hover:bg-purple-500/25 text-purple-300 border border-purple-500/30 flex items-center space-x-1 text-[11px] btn-terminal"
          title="Load Randomized Practice Market Scenario"
        >
          <Shuffle className="w-3 h-3" />
          <span className="hidden md:inline">Random</span>
        </button>
      </div>

      <div className="flex flex-wrap items-center gap-1.5">
        {/* 2. Chart Type Picker (PRD Section 3) */}
        <div className="relative">
          <button
            onClick={() => setIsChartTypesOpen(!isChartTypesOpen)}
            className="flex items-center space-x-1 px-2.5 py-1 rounded-xs bg-slate-850 hover:bg-slate-800 text-slate-300 border border-slate-700 text-[11px]"
          >
            <BarChart2 className="w-3.5 h-3.5 text-slate-300" />
            <span>{currentChartType.replace('_', ' ')}</span>
          </button>

          {isChartTypesOpen && (
            <div className="absolute right-0 mt-1 w-40 bg-background-card border border-slate-700 rounded-sm py-1 z-50">
              {chartTypes.map((type) => (
                <button
                  key={type.id}
                  onClick={() => {
                    store.setChartType(type.id);
                    setIsChartTypesOpen(false);
                  }}
                  className={`w-full text-left px-3 py-1.5 text-[11px] flex items-center justify-between transition ${
                    currentChartType === type.id ? 'bg-slate-800 text-white font-bold' : 'text-slate-300 hover:bg-slate-800'
                  }`}
                >
                  <span>{type.label}</span>
                  {currentChartType === type.id && <Check className="w-3.5 h-3.5" />}
                </button>
              ))}
            </div>
          )}
        </div>

        {/* 3. Drawing Tools Selector with Undo/Redo (PRD Section 3) */}
        <div className="flex items-center bg-slate-950 p-0.5 rounded-xs border border-slate-800 space-x-0.5">
          {drawingTools.map((tool) => {
            const Icon = tool.icon;
            const isSelected = activeTool === tool.id;

            return (
              <button
                key={tool.id}
                onClick={() => store.setActiveDrawingTool(tool.id)}
                className={`p-1.5 rounded-xs transition ${
                  isSelected ? 'bg-slate-800 text-white font-bold border border-slate-700' : 'text-slate-400 hover:text-white'
                }`}
                title={tool.label}
              >
                <Icon className="w-3.5 h-3.5" />
              </button>
            );
          })}

          <div className="h-3 w-px bg-slate-800 mx-0.5" />

          {/* Undo / Redo / Visibility */}
          <button
            onClick={() => store.undoDrawing()}
            className="p-1.5 rounded-xs text-slate-400 hover:text-white transition"
            title="Undo Drawing (Ctrl+Z)"
          >
            <Undo2 className="w-3.5 h-3.5" />
          </button>
          <button
            onClick={() => store.redoDrawing()}
            className="p-1.5 rounded-xs text-slate-400 hover:text-white transition"
            title="Redo Drawing"
          >
            <Redo2 className="w-3.5 h-3.5" />
          </button>
          <button
            onClick={() => store.toggleDrawingsVisibility()}
            className={`p-1.5 rounded-xs transition ${
              store.areDrawingsVisible ? 'text-slate-400 hover:text-white' : 'text-amber-400 bg-amber-500/10'
            }`}
            title={store.areDrawingsVisible ? 'Hide Drawings' : 'Show Drawings'}
          >
            {store.areDrawingsVisible ? <Eye className="w-3.5 h-3.5" /> : <EyeOff className="w-3.5 h-3.5" />}
          </button>
          <button
            onClick={() => store.clearChartDrawings()}
            className="p-1.5 rounded-xs text-slate-500 hover:text-rose-400 transition"
            title="Clear All Drawings"
          >
            <Trash2 className="w-3.5 h-3.5" />
          </button>
        </div>

        {/* 4. Indicators Modal Toggle */}
        <button
          onClick={() => setIsIndicatorsModalOpen(true)}
          className="flex items-center space-x-1 px-2.5 py-1 rounded-xs bg-slate-850 hover:bg-slate-800 text-slate-300 border border-slate-700 text-[11px]"
        >
          <Sliders className="w-3.5 h-3.5 text-amber-400" />
          <span>Indicators</span>
        </button>

        {/* Candlestick & Price Action Patterns Quick Toggle */}
        <button
          onClick={() => store.toggleIndicator('patterns')}
          className={`flex items-center space-x-1 px-2.5 py-1 rounded-xs border text-[11px] font-semibold cursor-pointer transition ${
            indicators.patterns !== false
              ? 'bg-amber-500/20 text-amber-300 border-amber-500/40 shadow-xs'
              : 'bg-slate-850 hover:bg-slate-800 text-slate-400 border-slate-700'
          }`}
          title="Toggle Educational Candlestick Patterns (Hammer, Shooting Star, Engulfing, Doji, Inside Bar, S/R Rejections)"
        >
          <Sparkles className="w-3.5 h-3.5 text-amber-400" />
          <span>Patterns</span>
        </button>

        {/* 5. V5 Quick Trigger Tools: DOM, Option Chain, AI Explainer */}
        {onOpenMarketDepth && (
          <button
            onClick={onOpenMarketDepth}
            className="flex items-center space-x-1 px-2.5 py-1 rounded-xs bg-slate-850 hover:bg-slate-800 text-slate-300 border border-slate-700 text-[11px]"
            title="5-Depth Market Depth (DOM)"
          >
            <Layers className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Depth</span>
          </button>
        )}

        {onOpenOptionChain && (
          <button
            onClick={onOpenOptionChain}
            className="flex items-center space-x-1 px-2.5 py-1 rounded-xs bg-slate-850 hover:bg-slate-800 text-sky-400 border border-slate-700 text-[11px]"
            title="NSE Option Chain"
          >
            <TableProperties className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Options</span>
          </button>
        )}

        {onOpenAIExplainer && (
          <button
            onClick={onOpenAIExplainer}
            className="flex items-center space-x-1 px-2.5 py-1 rounded-xs bg-purple-500/15 hover:bg-purple-500/25 text-purple-300 border border-purple-500/30 text-[11px]"
            title="Explain this Chart"
          >
            <Bot className="w-3.5 h-3.5" />
            <span>Explain</span>
          </button>
        )}

        {/* V6.0 Smart Visual Teaching Aids Toggles (PRD Section 7) */}
        <div className="flex items-center bg-slate-950 p-0.5 rounded-xs border border-slate-800 space-x-0.5">
          <button
            onClick={() => store.toggleVisualAid('showSwingLabels')}
            className={`px-1.5 py-0.5 rounded-xs text-[10px] font-bold transition ${
              store.visualAids.showSwingLabels
                ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/30'
                : 'text-slate-500 hover:text-slate-300'
            }`}
            title="Toggle HH / HL Swing Labels"
          >
            HH/HL
          </button>
          <button
            onClick={() => store.toggleVisualAid('showZones')}
            className={`px-1.5 py-0.5 rounded-xs text-[10px] font-bold transition ${
              store.visualAids.showZones
                ? 'bg-sky-500/20 text-sky-400 border border-sky-500/30'
                : 'text-slate-500 hover:text-slate-300'
            }`}
            title="Toggle Support & Resistance Zones"
          >
            S/R Zones
          </button>
          <button
            onClick={() => store.toggleVisualAid('showRiskBox')}
            className={`px-1.5 py-0.5 rounded-xs text-[10px] font-bold transition ${
              store.visualAids.showRiskBox
                ? 'bg-amber-500/20 text-amber-400 border border-amber-500/30'
                : 'text-slate-500 hover:text-slate-300'
            }`}
            title="Toggle Risk Box (R:R Shading)"
          >
            Risk Box
          </button>
        </div>

        {/* V6.0 Beginner Dictionary Guide (PRD Section 11) */}
        {onOpenTerminologyGuide && (
          <button
            onClick={onOpenTerminologyGuide}
            className="flex items-center space-x-1 px-2 py-1 rounded-xs bg-emerald-500/10 hover:bg-emerald-500/20 text-emerald-300 border border-emerald-500/20 text-[11px]"
            title="Plain-Language Trading Guide (HH/HL, S/R, Breakout, Stop Loss)"
          >
            <BookOpen className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Guide</span>
          </button>
        )}

        {/* 6. Multi-Chart Workspace Toggle (1, 2, 4, 8) (PRD Section 6) */}
        <div className="hidden lg:flex items-center bg-slate-950 p-0.5 rounded-xs border border-slate-800">
          {(['SINGLE', 'DUAL', 'QUAD', 'OCTA'] as ChartLayoutMode[]).map((mode) => (
            <button
              key={mode}
              onClick={() => store.setChartLayout(mode)}
              className={`px-2 py-1 rounded-xs text-[10px] font-semibold transition ${
                currentLayout === mode ? 'bg-slate-800 text-white font-bold' : 'text-slate-400'
              }`}
              title={`${mode} Charts Grid`}
            >
              {mode === 'SINGLE' ? '1x1' : mode === 'DUAL' ? '1x2' : mode === 'QUAD' ? '2x2' : '2x4'}
            </button>
          ))}
        </div>
      </div>

      {/* Categorized Indicators & Configuration Modal (Section 50.6) */}
      {isIndicatorsModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-fadeIn">
          <div className="relative w-full max-w-lg bg-background-card border border-slate-700 rounded-sm p-5 text-slate-100 font-mono shadow-2xl max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between border-b border-slate-800 pb-3 mb-4">
              <div>
                <h3 className="text-sm font-bold text-white flex items-center space-x-2">
                  <Sliders className="w-4 h-4 text-amber-400" />
                  <span>Indicators & Oscillators Configuration</span>
                </h3>
                <p className="text-[11px] text-slate-400 mt-0.5">Configure period parameters and toggle active chart overlays.</p>
              </div>
              <button
                onClick={() => setIsIndicatorsModalOpen(false)}
                className="p-1 rounded-xs text-slate-400 hover:text-white hover:bg-slate-800 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="space-y-4 text-xs">
              {/* 1. Trend Indicators */}
              <div>
                <span className="text-[10px] font-bold text-amber-400 uppercase tracking-wider block mb-2">Trend Indicators</span>
                <div className="space-y-2">
                  {/* 20 EMA */}
                  <div className="p-2.5 rounded-xs bg-slate-900 border border-slate-800 flex items-center justify-between">
                    <div className="flex items-center space-x-2">
                      <span className="w-2 h-2 rounded-full bg-amber-400" />
                      <span className="font-semibold text-slate-200">Fast EMA</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <label className="text-[10px] text-slate-400">Period:</label>
                      <input
                        type="number"
                        min="2"
                        max="200"
                        value={store.indicatorSettings?.ema20Period ?? 20}
                        onChange={(e) => store.updateIndicatorSettings({ ema20Period: Math.max(2, Math.min(200, Number(e.target.value) || 20)) })}
                        className="w-14 px-1.5 py-0.5 rounded-xs bg-slate-950 border border-slate-700 text-white text-center text-xs"
                      />
                      <button
                        onClick={() => store.toggleIndicator('ema20')}
                        className={`px-2.5 py-1 rounded-xs font-bold text-[10px] cursor-pointer transition ${
                          indicators.ema20 ? 'bg-trade-green/20 text-trade-green border border-trade-green/40' : 'bg-slate-800 text-slate-400'
                        }`}
                      >
                        {indicators.ema20 ? 'ON' : 'OFF'}
                      </button>
                    </div>
                  </div>

                  {/* 50 EMA */}
                  <div className="p-2.5 rounded-xs bg-slate-900 border border-slate-800 flex items-center justify-between">
                    <div className="flex items-center space-x-2">
                      <span className="w-2 h-2 rounded-full bg-sky-400" />
                      <span className="font-semibold text-slate-200">Mid EMA</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <label className="text-[10px] text-slate-400">Period:</label>
                      <input
                        type="number"
                        min="2"
                        max="300"
                        value={store.indicatorSettings?.ema50Period ?? 50}
                        onChange={(e) => store.updateIndicatorSettings({ ema50Period: Math.max(2, Math.min(300, Number(e.target.value) || 50)) })}
                        className="w-14 px-1.5 py-0.5 rounded-xs bg-slate-950 border border-slate-700 text-white text-center text-xs"
                      />
                      <button
                        onClick={() => store.toggleIndicator('ema50')}
                        className={`px-2.5 py-1 rounded-xs font-bold text-[10px] cursor-pointer transition ${
                          indicators.ema50 ? 'bg-trade-green/20 text-trade-green border border-trade-green/40' : 'bg-slate-800 text-slate-400'
                        }`}
                      >
                        {indicators.ema50 ? 'ON' : 'OFF'}
                      </button>
                    </div>
                  </div>

                  {/* 200 EMA */}
                  <div className="p-2.5 rounded-xs bg-slate-900 border border-slate-800 flex items-center justify-between">
                    <div className="flex items-center space-x-2">
                      <span className="w-2 h-2 rounded-full bg-indigo-400" />
                      <span className="font-semibold text-slate-200">Baseline EMA</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <label className="text-[10px] text-slate-400">Period:</label>
                      <input
                        type="number"
                        min="10"
                        max="500"
                        value={store.indicatorSettings?.ema200Period ?? 200}
                        onChange={(e) => store.updateIndicatorSettings({ ema200Period: Math.max(10, Math.min(500, Number(e.target.value) || 200)) })}
                        className="w-14 px-1.5 py-0.5 rounded-xs bg-slate-950 border border-slate-700 text-white text-center text-xs"
                      />
                      <button
                        onClick={() => store.toggleIndicator('ema200')}
                        className={`px-2.5 py-1 rounded-xs font-bold text-[10px] cursor-pointer transition ${
                          indicators.ema200 ? 'bg-trade-green/20 text-trade-green border border-trade-green/40' : 'bg-slate-800 text-slate-400'
                        }`}
                      >
                        {indicators.ema200 ? 'ON' : 'OFF'}
                      </button>
                    </div>
                  </div>

                  {/* VWAP */}
                  <div className="p-2.5 rounded-xs bg-slate-900 border border-slate-800 flex items-center justify-between">
                    <div className="flex items-center space-x-2">
                      <span className="w-2 h-2 rounded-full bg-purple-400" />
                      <div>
                        <span className="font-semibold text-slate-200">VWAP</span>
                        <span className="text-[10px] text-slate-500 block">Volume Weighted Average Price</span>
                      </div>
                    </div>
                    <button
                      onClick={() => store.toggleIndicator('vwap')}
                      className={`px-2.5 py-1 rounded-xs font-bold text-[10px] cursor-pointer transition ${
                        indicators.vwap ? 'bg-trade-green/20 text-trade-green border border-trade-green/40' : 'bg-slate-800 text-slate-400'
                      }`}
                    >
                      {indicators.vwap ? 'ON' : 'OFF'}
                    </button>
                  </div>
                </div>
              </div>

              {/* 2. Momentum Oscillators */}
              <div>
                <span className="text-[10px] font-bold text-purple-400 uppercase tracking-wider block mb-2">Momentum Oscillators</span>
                <div className="space-y-2">
                  {/* RSI */}
                  <div className="p-2.5 rounded-xs bg-slate-900 border border-slate-800 flex items-center justify-between">
                    <div className="flex items-center space-x-2">
                      <span className="w-2 h-2 rounded-full bg-purple-400" />
                      <span className="font-semibold text-slate-200">RSI Sub-Panel</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <label className="text-[10px] text-slate-400">Period:</label>
                      <input
                        type="number"
                        min="2"
                        max="50"
                        value={store.indicatorSettings?.rsiPeriod ?? 14}
                        onChange={(e) => store.updateIndicatorSettings({ rsiPeriod: Math.max(2, Math.min(50, Number(e.target.value) || 14)) })}
                        className="w-14 px-1.5 py-0.5 rounded-xs bg-slate-950 border border-slate-700 text-white text-center text-xs"
                      />
                      <button
                        onClick={() => store.toggleIndicator('rsi')}
                        className={`px-2.5 py-1 rounded-xs font-bold text-[10px] cursor-pointer transition ${
                          indicators.rsi ? 'bg-trade-green/20 text-trade-green border border-trade-green/40' : 'bg-slate-800 text-slate-400'
                        }`}
                      >
                        {indicators.rsi ? 'ON' : 'OFF'}
                      </button>
                    </div>
                  </div>

                  {/* MACD */}
                  <div className="p-2.5 rounded-xs bg-slate-900 border border-slate-800">
                    <div className="flex items-center justify-between mb-2">
                      <div className="flex items-center space-x-2">
                        <span className="w-2 h-2 rounded-full bg-sky-400" />
                        <span className="font-semibold text-slate-200">MACD Histogram & Signal</span>
                      </div>
                      <button
                        onClick={() => store.toggleIndicator('macd')}
                        className={`px-2.5 py-1 rounded-xs font-bold text-[10px] cursor-pointer transition ${
                          indicators.macd ? 'bg-trade-green/20 text-trade-green border border-trade-green/40' : 'bg-slate-800 text-slate-400'
                        }`}
                      >
                        {indicators.macd ? 'ON' : 'OFF'}
                      </button>
                    </div>
                    <div className="grid grid-cols-3 gap-2 bg-slate-950 p-2 rounded-xs border border-slate-850">
                      <div>
                        <label className="text-[9px] text-slate-400 block mb-0.5">Fast EMA</label>
                        <input
                          type="number"
                          min="2"
                          max="50"
                          value={store.indicatorSettings?.macdFast ?? 12}
                          onChange={(e) => store.updateIndicatorSettings({ macdFast: Math.max(2, Math.min(50, Number(e.target.value) || 12)) })}
                          className="w-full px-1.5 py-0.5 rounded-xs bg-slate-900 border border-slate-700 text-white text-center text-xs"
                        />
                      </div>
                      <div>
                        <label className="text-[9px] text-slate-400 block mb-0.5">Slow EMA</label>
                        <input
                          type="number"
                          min="5"
                          max="100"
                          value={store.indicatorSettings?.macdSlow ?? 26}
                          onChange={(e) => store.updateIndicatorSettings({ macdSlow: Math.max(5, Math.min(100, Number(e.target.value) || 26)) })}
                          className="w-full px-1.5 py-0.5 rounded-xs bg-slate-900 border border-slate-700 text-white text-center text-xs"
                        />
                      </div>
                      <div>
                        <label className="text-[9px] text-slate-400 block mb-0.5">Signal</label>
                        <input
                          type="number"
                          min="2"
                          max="50"
                          value={store.indicatorSettings?.macdSignal ?? 9}
                          onChange={(e) => store.updateIndicatorSettings({ macdSignal: Math.max(2, Math.min(50, Number(e.target.value) || 9)) })}
                          className="w-full px-1.5 py-0.5 rounded-xs bg-slate-900 border border-slate-700 text-white text-center text-xs"
                        />
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* 3. Volatility & Volume */}
              <div>
                <span className="text-[10px] font-bold text-blue-400 uppercase tracking-wider block mb-2">Volatility & Volume</span>
                <div className="space-y-2">
                  {/* Bollinger Bands */}
                  <div className="p-2.5 rounded-xs bg-slate-900 border border-slate-800 flex items-center justify-between">
                    <div className="flex items-center space-x-2">
                      <span className="w-2 h-2 rounded-full bg-blue-400" />
                      <span className="font-semibold text-slate-200">Bollinger Bands</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <label className="text-[10px] text-slate-400">Len:</label>
                      <input
                        type="number"
                        min="5"
                        max="50"
                        value={store.indicatorSettings?.bbPeriod ?? 20}
                        onChange={(e) => store.updateIndicatorSettings({ bbPeriod: Math.max(5, Math.min(50, Number(e.target.value) || 20)) })}
                        className="w-12 px-1.5 py-0.5 rounded-xs bg-slate-950 border border-slate-700 text-white text-center text-xs"
                      />
                      <label className="text-[10px] text-slate-400">StdDev:</label>
                      <input
                        type="number"
                        min="1"
                        max="4"
                        step="0.5"
                        value={store.indicatorSettings?.bbStdDev ?? 2}
                        onChange={(e) => store.updateIndicatorSettings({ bbStdDev: Math.max(1, Math.min(4, Number(e.target.value) || 2)) })}
                        className="w-12 px-1.5 py-0.5 rounded-xs bg-slate-950 border border-slate-700 text-white text-center text-xs"
                      />
                      <button
                        onClick={() => store.toggleIndicator('bollinger')}
                        className={`px-2.5 py-1 rounded-xs font-bold text-[10px] cursor-pointer transition ${
                          indicators.bollinger ? 'bg-trade-green/20 text-trade-green border border-trade-green/40' : 'bg-slate-800 text-slate-400'
                        }`}
                      >
                        {indicators.bollinger ? 'ON' : 'OFF'}
                      </button>
                    </div>
                  </div>

                  {/* Volume */}
                  <div className="p-2.5 rounded-xs bg-slate-900 border border-slate-800 flex items-center justify-between">
                    <div className="flex items-center space-x-2">
                      <span className="w-2 h-2 rounded-full bg-emerald-400" />
                      <div>
                        <span className="font-semibold text-slate-200">Volume Sub-Panel</span>
                        <span className="text-[10px] text-slate-500 block">Synchronized histogram with 20-period SMA & RVOL</span>
                      </div>
                    </div>
                    <button
                      onClick={() => store.toggleIndicator('volume')}
                      className={`px-2.5 py-1 rounded-xs font-bold text-[10px] cursor-pointer transition ${
                        indicators.volume ? 'bg-trade-green/20 text-trade-green border border-trade-green/40' : 'bg-slate-800 text-slate-400'
                      }`}
                    >
                      {indicators.volume ? 'ON' : 'OFF'}
                    </button>
                  </div>

                  {/* Candlestick Patterns */}
                  <div className="p-2.5 rounded-xs bg-slate-900 border border-slate-800 flex items-center justify-between">
                    <div className="flex items-center space-x-2">
                      <span className="w-2 h-2 rounded-full bg-amber-400" />
                      <div>
                        <span className="font-semibold text-slate-200">Candlestick Patterns</span>
                        <span className="text-[10px] text-slate-500 block">Hammers, Shooting Stars, Engulfing, Doji, Inside Bars</span>
                      </div>
                    </div>
                    <button
                      onClick={() => store.toggleIndicator('patterns')}
                      className={`px-2.5 py-1 rounded-xs font-bold text-[10px] cursor-pointer transition ${
                        indicators.patterns !== false ? 'bg-trade-green/20 text-trade-green border border-trade-green/40' : 'bg-slate-800 text-slate-400'
                      }`}
                    >
                      {indicators.patterns !== false ? 'ON' : 'OFF'}
                    </button>
                  </div>

                  {/* Automated Support & Resistance Zones */}
                  <div className="p-2.5 rounded-xs bg-slate-900 border border-slate-800 flex items-center justify-between">
                    <div className="flex items-center space-x-2">
                      <span className="w-2 h-2 rounded-full bg-emerald-400" />
                      <div>
                        <span className="font-semibold text-slate-200">Support & Resistance Zones</span>
                        <span className="text-[10px] text-slate-500 block">Auto-detected horizontal price reaction levels</span>
                      </div>
                    </div>
                    <button
                      onClick={() => store.toggleIndicator('supportResistance')}
                      className={`px-2.5 py-1 rounded-xs font-bold text-[10px] cursor-pointer transition ${
                        indicators.supportResistance ? 'bg-trade-green/20 text-trade-green border border-trade-green/40' : 'bg-slate-800 text-slate-400'
                      }`}
                    >
                      {indicators.supportResistance ? 'ON' : 'OFF'}
                    </button>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-5 pt-3 border-t border-slate-800 flex items-center justify-between">
              <button
                onClick={() => {
                  store.updateIndicatorSettings({
                    ema20Period: 20,
                    ema50Period: 50,
                    ema200Period: 200,
                    rsiPeriod: 14,
                    bbPeriod: 20,
                    bbStdDev: 2,
                    macdFast: 12,
                    macdSlow: 26,
                    macdSignal: 9,
                  });
                }}
                className="px-3 py-1.5 rounded-xs text-xs text-slate-400 hover:text-white bg-slate-850 hover:bg-slate-800 border border-slate-700 transition cursor-pointer"
              >
                Reset Defaults
              </button>
              <button
                onClick={() => setIsIndicatorsModalOpen(false)}
                className="px-5 py-1.5 rounded-xs font-bold bg-trade-green hover:bg-emerald-500 text-slate-950 text-xs btn-terminal cursor-pointer"
              >
                Done
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

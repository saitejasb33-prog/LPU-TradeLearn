import React, { useState, useMemo, useEffect } from 'react';
import { 
  ShieldAlert, 
  CheckCircle2, 
  AlertTriangle, 
  X, 
  FileText, 
  ArrowUpRight, 
  ArrowDownRight,
  Play, 
  Pause, 
  RotateCcw, 
  Star, 
  Sliders, 
  Maximize2, 
  Minimize2,
  Layers, 
  TableProperties, 
  Bot,
  List,
  LineChart,
  Briefcase,
  Clock,
  Menu,
  ChevronUp,
  ChevronDown,
  Search,
  Check,
  ChevronRight,
  SlidersHorizontal,
  Wallet
} from 'lucide-react';
import { useTradeStore } from '../../store/tradeStore';
import { useTranslation } from '../../context/ThemeLanguageContext';
import { MultiChartGrid } from '../charts/MultiChartGrid';
import { ChartToolbar } from '../charts/ChartToolbar';
import { Instrument, Position, Order, ClosedTrade } from '../../types';
import { OrderConfirmationModal } from './OrderConfirmationModal';
import { PreTradeChecklistModal } from './PreTradeChecklistModal';
import { MarketDepthModal } from '../charts/MarketDepthModal';
import { OptionChainModal } from '../charts/OptionChainModal';
import { ChartAIExplainer } from '../charts/ChartAIExplainer';
import { TerminologyModal } from '../charts/TerminologyModal';
import { TerminalAssetSelector } from './TerminalAssetSelector';
import { useResponsiveTerminal, useTradingKeyboardShortcuts } from '../../hooks/useResponsiveTerminal';

interface PaperTradingTerminalProps {
  onOpenJournalModal?: (tradeId?: string) => void;
  initialSymbol?: string;
}

export const PaperTradingTerminal: React.FC<PaperTradingTerminalProps> = ({ 
  onOpenJournalModal,
  initialSymbol = 'NIFTY 50' 
}) => {
  const store = useTradeStore();
  const { t } = useTranslation();
  const watchlist = store.watchlist;
  const positions = store.positions;
  const orders = store.orders;
  const trades = store.trades;
  const account = store.paperAccount;

  // Responsive state & breakpoints
  const { 
    width, 
    height, 
    breakpoint, 
    isMobile, 
    isTablet, 
    isXL, 
    is2XL, 
    is3XL, 
    isUW, 
    isLandscapePhone, 
    isDesktop 
  } = useResponsiveTerminal();

  // Mobile kite navigation state
  const [mobileActiveTab, setMobileActiveTab] = useState<'chart' | 'watchlist' | 'portfolio' | 'orders' | 'more'>('chart');
  const [bottomSheetSnap, setBottomSheetSnap] = useState<'half' | 'full'>('half');
  const [watchlistSearch, setWatchlistSearch] = useState('');

  // Tablet & XL Drawer states
  const [isWatchlistDrawerOpen, setIsWatchlistDrawerOpen] = useState(false);
  const [isTicketDrawerOpen, setIsTicketDrawerOpen] = useState(false);

  // 1. Reactive Selected Symbol & Instrument
  // Instead of static state, track selectedSymbol and derive selectedStock from store.instruments
  // so prices and ticks ALWAYS update dynamically in real time without stale state.
  const [selectedSymbol, setSelectedSymbol] = useState<string>(() => {
    if (initialSymbol && store.instruments.some(i => i.symbol === initialSymbol)) {
      return initialSymbol;
    }
    return store.instruments[0]?.symbol || 'NIFTY 50';
  });

  const selectedStock = useMemo(() => {
    return store.instruments.find(i => i.symbol === selectedSymbol) || store.instruments[0];
  }, [store.instruments, selectedSymbol]);

  const [timeframe, setTimeframe] = useState<string>('5m');
  const [activeBottomTab, setActiveBottomTab] = useState<'positions' | 'orders' | 'history' | 'pnl'>('positions');

  // V5.0 & V6.0 Modals State
  const [isDepthModalOpen, setIsDepthModalOpen] = useState(false);
  const [isOptionChainModalOpen, setIsOptionChainModalOpen] = useState(false);
  const [isAIExplainerOpen, setIsAIExplainerOpen] = useState(false);
  const [isTerminologyModalOpen, setIsTerminologyModalOpen] = useState(false);

  // Order Inputs
  const [orderSide, setOrderSide] = useState<'BUY' | 'SELL'>('BUY');
  const [orderType, setOrderType] = useState<'MARKET' | 'LIMIT' | 'STOP'>('MARKET');
  
  // Real editable numeric quantity (default to 1 so orders are immediately affordable within starting cash)
  const [quantity, setQuantity] = useState<number>(1);
  const [quantityInput, setQuantityInput] = useState<string>('1');

  // Dynamic limit and stop trigger prices
  const [limitPrice, setLimitPrice] = useState<number>(selectedStock.lastPrice);
  const [limitPriceInput, setLimitPriceInput] = useState<string>(String(selectedStock.lastPrice));
  const [stopPrice, setStopPrice] = useState<number>(selectedStock.lastPrice);
  const [stopPriceInput, setStopPriceInput] = useState<string>(String(selectedStock.lastPrice));

  // Dynamic Stop Loss and Target Price
  const [stopLoss, setStopLoss] = useState<number>(() => {
    return orderSide === 'BUY'
      ? Math.round((selectedStock.lastPrice * 0.99) * 100) / 100
      : Math.round((selectedStock.lastPrice * 1.01) * 100) / 100;
  });
  const [stopLossInput, setStopLossInput] = useState<string>(() => {
    return String(
      orderSide === 'BUY'
        ? Math.round((selectedStock.lastPrice * 0.99) * 100) / 100
        : Math.round((selectedStock.lastPrice * 1.01) * 100) / 100
    );
  });

  const [targetPrice, setTargetPrice] = useState<number>(() => {
    return orderSide === 'BUY'
      ? Math.round((selectedStock.lastPrice * 1.03) * 100) / 100
      : Math.round((selectedStock.lastPrice * 0.97) * 100) / 100;
  });
  const [targetPriceInput, setTargetPriceInput] = useState<string>(() => {
    return String(
      orderSide === 'BUY'
        ? Math.round((selectedStock.lastPrice * 1.03) * 100) / 100
        : Math.round((selectedStock.lastPrice * 0.97) * 100) / 100
    );
  });

  const [orderNotice, setOrderNotice] = useState<string | null>(null);
  const [isPlacingOrder, setIsPlacingOrder] = useState<boolean>(false);

  // Confirmation & Sheet Modals
  const [isConfirmModalOpen, setIsConfirmModalOpen] = useState(false);
  const [isMobileOrderSheetOpen, setIsMobileOrderSheetOpen] = useState(false);
  const [isPreTradeModalOpen, setIsPreTradeModalOpen] = useState(false);

  // Synchronize effective execution price
  const effectiveEntry =
    orderType === 'LIMIT'
      ? limitPrice
      : orderType === 'STOP'
      ? stopPrice
      : selectedStock.lastPrice;

  // Order Value & Available Virtual Balance
  const estValue = Math.round(effectiveEntry * (quantity || 0) * 100) / 100;
  const availableCash = account.availableCash ?? (account as any).balance ?? 0;
  const existingPosition = positions.find(p => p.symbol === selectedStock.symbol);
  const isClosingPosition = existingPosition !== undefined && existingPosition.side !== orderSide;
  const hasSufficientCash = isClosingPosition || availableCash >= estValue;
  const cashAfter = isClosingPosition ? availableCash : Math.max(0, availableCash - estValue);

  // Risk Math with directional validation
  let riskPerShare = 0;
  let rewardPerShare = 0;
  let slWarning: string | null = null;
  let tpWarning: string | null = null;

  if (orderSide === 'BUY') {
    if (stopLoss > 0) {
      if (stopLoss < effectiveEntry) {
        riskPerShare = effectiveEntry - stopLoss;
      } else {
        slWarning = 'SL must be below entry for BUY';
      }
    }
    if (targetPrice > 0) {
      if (targetPrice > effectiveEntry) {
        rewardPerShare = targetPrice - effectiveEntry;
      } else {
        tpWarning = 'Target must be above entry for BUY';
      }
    }
  } else {
    // SELL / SHORT
    if (stopLoss > 0) {
      if (stopLoss > effectiveEntry) {
        riskPerShare = stopLoss - effectiveEntry;
      } else {
        slWarning = 'SL must be above entry for SELL';
      }
    }
    if (targetPrice > 0) {
      if (targetPrice < effectiveEntry) {
        rewardPerShare = effectiveEntry - targetPrice;
      } else {
        tpWarning = 'Target must be below entry for SELL';
      }
    }
  }

  const maxRiskRupees = Math.round(riskPerShare * (quantity || 0) * 100) / 100;
  const potentialRewardRupees = Math.round(rewardPerShare * (quantity || 0) * 100) / 100;
  const rrRatioNum = riskPerShare > 0 && rewardPerShare > 0 ? rewardPerShare / riskPerShare : 0;
  const riskRewardRatio = rrRatioNum > 0 ? rrRatioNum.toFixed(2) : '—';
  const riskPercentOfAccount = Math.round((maxRiskRupees / (account.equity || 1)) * 1000) / 10;

  const estimatedFees = Math.round((20 + (effectiveEntry * (quantity || 0) * 0.0005)) * 100) / 100;
  const estimatedSlippage = Math.round((effectiveEntry * 0.0002) * 100) / 100;

  const handleQuantityChange = (val: string) => {
    setQuantityInput(val);
    const parsed = parseInt(val, 10);
    if (!isNaN(parsed) && parsed > 0) {
      setQuantity(parsed);
    } else {
      setQuantity(0);
    }
  };

  const handleStepQuantity = (delta: number) => {
    const currentVal = quantity > 0 ? quantity : 1;
    const next = Math.max(1, currentVal + delta);
    setQuantity(next);
    setQuantityInput(String(next));
  };

  const handlePresetQuantity = (preset: number) => {
    setQuantity(preset);
    setQuantityInput(String(preset));
  };

  const handleLimitPriceChange = (val: string) => {
    setLimitPriceInput(val);
    const parsed = parseFloat(val);
    if (!isNaN(parsed) && parsed > 0) {
      setLimitPrice(parsed);
    }
  };

  const handleStopPriceChange = (val: string) => {
    setStopPriceInput(val);
    const parsed = parseFloat(val);
    if (!isNaN(parsed) && parsed > 0) {
      setStopPrice(parsed);
    }
  };

  const handleStopLossChange = (val: string) => {
    setStopLossInput(val);
    const parsed = parseFloat(val);
    if (!isNaN(parsed) && parsed >= 0) {
      setStopLoss(parsed);
    }
  };

  const handleTargetPriceChange = (val: string) => {
    setTargetPriceInput(val);
    const parsed = parseFloat(val);
    if (!isNaN(parsed) && parsed >= 0) {
      setTargetPrice(parsed);
    }
  };

  const handleSetSlPercent = (pct: number) => {
    const base = effectiveEntry;
    const computed = orderSide === 'BUY'
      ? Math.round(base * (1 - pct / 100) * 100) / 100
      : Math.round(base * (1 + pct / 100) * 100) / 100;
    setStopLoss(computed);
    setStopLossInput(String(computed));
  };

  const handleSetTpPercent = (pct: number) => {
    const base = effectiveEntry;
    const computed = orderSide === 'BUY'
      ? Math.round(base * (1 + pct / 100) * 100) / 100
      : Math.round(base * (1 - pct / 100) * 100) / 100;
    setTargetPrice(computed);
    setTargetPriceInput(String(computed));
  };

  const handleSideChange = (newSide: 'BUY' | 'SELL') => {
    setOrderSide(newSide);
    const newSl = newSide === 'BUY'
      ? Math.round((selectedStock.lastPrice * 0.99) * 100) / 100
      : Math.round((selectedStock.lastPrice * 1.01) * 100) / 100;
    const newTp = newSide === 'BUY'
      ? Math.round((selectedStock.lastPrice * 1.03) * 100) / 100
      : Math.round((selectedStock.lastPrice * 0.97) * 100) / 100;
    setStopLoss(newSl);
    setStopLossInput(String(newSl));
    setTargetPrice(newTp);
    setTargetPriceInput(String(newTp));
  };

  const handleStockSelect = (stockOrSymbol: Instrument | string) => {
    const symbol = typeof stockOrSymbol === 'string' ? stockOrSymbol : stockOrSymbol.symbol;
    const stock = store.instruments.find(i => i.symbol === symbol) || store.instruments[0];
    
    setSelectedSymbol(stock.symbol);

    // Preserve user quantity if it fits within available cash, otherwise default to 1
    const currentVal = quantity > 0 ? quantity : 1;
    const required = currentVal * stock.lastPrice;
    const nextQty = (required <= (account.availableCash || 100000)) ? currentVal : 1;
    setQuantity(nextQty);
    setQuantityInput(String(nextQty));

    // Update execution / limit / stop prices to the new asset's live market price
    setLimitPrice(stock.lastPrice);
    setLimitPriceInput(String(stock.lastPrice));
    setStopPrice(stock.lastPrice);
    setStopPriceInput(String(stock.lastPrice));

    // Dynamically update Stop Loss and Target Price for the new asset's price level
    const newSl = orderSide === 'BUY'
      ? Math.round((stock.lastPrice * 0.99) * 100) / 100
      : Math.round((stock.lastPrice * 1.01) * 100) / 100;
    const newTp = orderSide === 'BUY'
      ? Math.round((stock.lastPrice * 1.03) * 100) / 100
      : Math.round((stock.lastPrice * 0.97) * 100) / 100;

    setStopLoss(newSl);
    setStopLossInput(String(newSl));
    setTargetPrice(newTp);
    setTargetPriceInput(String(newTp));

    if (isMobile) {
      setMobileActiveTab('chart');
    }
  };

  // Desktop Keyboard Shortcuts (B: Buy, S: Sell, ESC: Close)
  useTradingKeyboardShortcuts({
    enabled: isDesktop,
    onBuy: () => {
      handleSideChange('BUY');
      if (isTablet || (isXL && width < 1140)) {
        setIsTicketDrawerOpen(true);
      } else {
        setIsConfirmModalOpen(true);
      }
    },
    onSell: () => {
      handleSideChange('SELL');
      if (isTablet || (isXL && width < 1140)) {
        setIsTicketDrawerOpen(true);
      } else {
        setIsConfirmModalOpen(true);
      }
    },
    onEscape: () => {
      setIsConfirmModalOpen(false);
      setIsMobileOrderSheetOpen(false);
      setIsWatchlistDrawerOpen(false);
      setIsTicketDrawerOpen(false);
      setIsDepthModalOpen(false);
      setIsOptionChainModalOpen(false);
      setIsAIExplainerOpen(false);
      setIsTerminologyModalOpen(false);
    }
  });

  const handleOpenReview = (e: React.FormEvent) => {
    e.preventDefault();
    if (!quantity || quantity <= 0) {
      setOrderNotice('Quantity must be greater than 0');
      return;
    }
    if (!hasSufficientCash) {
      setOrderNotice(`Insufficient virtual cash: Order requires ₹${estValue.toLocaleString('en-IN')}, available ₹${availableCash.toLocaleString('en-IN')}`);
      return;
    }
    if (slWarning) {
      setOrderNotice(slWarning);
      return;
    }
    if (tpWarning) {
      setOrderNotice(tpWarning);
      return;
    }
    setIsConfirmModalOpen(true);
  };

  const handleConfirmOrder = () => {
    setIsPlacingOrder(true);
    const executed = store.placeOrder({
      symbol: selectedStock.symbol,
      side: orderSide,
      type: orderType,
      quantity,
      price: effectiveEntry,
      stopLoss,
      targetPrice
    });

    setIsConfirmModalOpen(false);
    setIsMobileOrderSheetOpen(false);
    setIsTicketDrawerOpen(false);

    if (executed) {
      setOrderNotice(
        `Paper Order Executed: ${orderSide} ${quantity} ${selectedStock.symbol} at ₹${effectiveEntry.toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`
      );
    } else {
      setOrderNotice(
        `Order Failed: ${store.lastOrderError || 'Unable to execute order. Please check balance and parameters.'}`
      );
    }

    setTimeout(() => {
      setIsPlacingOrder(false);
    }, 300);

    setTimeout(() => {
      setOrderNotice(null);
    }, 5000);
  };

  const handleClosePosition = (positionId: string) => {
    const closed = store.closePosition(positionId);
    if (closed) {
      setOrderNotice(`Position Closed: ${closed.symbol} Net P&L: ₹${closed.pnl.toFixed(2)}`);
      if (onOpenJournalModal) {
        onOpenJournalModal(closed.id);
      }
      setTimeout(() => setOrderNotice(null), 4000);
    }
  };

  const currentCandles = store.candlesBySymbol[selectedStock.symbol] || [];

  // Filtered watchlist for search across all available instruments
  const filteredWatchlist = useMemo(() => {
    const list = store.instruments;
    if (!watchlistSearch.trim()) return list;
    const q = watchlistSearch.toLowerCase();
    return list.filter(
      item => item.symbol.toLowerCase().includes(q) || item.name.toLowerCase().includes(q) || item.category.toLowerCase().includes(q)
    );
  }, [store.instruments, watchlistSearch]);

  // Dynamic responsive chart height
  const responsiveChartHeight = useMemo(() => {
    if (isLandscapePhone) {
      return Math.max(220, Math.min(290, height - 72));
    }
    if (isMobile) {
      return Math.max(320, Math.min(460, height - 210));
    }
    if (isTablet) {
      return 440;
    }
    return 560;
  }, [isLandscapePhone, isMobile, isTablet, height]);

  // XL Adaptive layout: collapse watchlist if chart would drop below 480px
  // In XL (1024-1279), 260px watchlist + 280px ticket + 48px margins = 588px, leaving chart 436px (<480px).
  // So in tight XL (<1140px), auto-collapse watchlist into a drawer.
  const isWatchlistCollapsedByXL = isXL && width < 1140;

  // Render Order Ticket Form (reusable between Desktop 3rd column, Mobile sheet, and Tablet drawer)
  const renderOrderTicketForm = (inSheet: boolean = false) => {
    return (
      <form onSubmit={handleOpenReview} className="space-y-3 font-mono flex flex-col h-full justify-between select-none">
        <div className="space-y-2.5">
          {/* Symbol & Price Summary Card */}
          <div className="p-3 bg-slate-950/80 rounded-xl border border-slate-800/80 flex items-center justify-between">
            <div>
              <div className="flex items-center space-x-1.5">
                <span className="text-sm font-black text-white font-mono">{selectedStock.symbol}</span>
                <span className="text-[10px] px-1.5 py-0.2 rounded-full bg-slate-800 text-slate-400 font-mono">
                  {selectedStock.category}
                </span>
              </div>
              <span className="text-[10px] text-slate-400 font-mono block truncate max-w-[160px]">
                {selectedStock.name}
              </span>
              <span className="text-[10px] text-slate-500 font-mono">
                Lot size: {selectedStock.lotSize || 1}
              </span>
            </div>
            <div className="text-right font-mono">
              <div className="text-xs text-slate-400 font-sans text-right">LTP</div>
              <span className="text-sm sm:text-base font-black text-white tabular-nums">
                ₹{selectedStock.lastPrice.toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
              </span>
              <div className={`text-[10px] tabular-nums font-semibold flex items-center justify-end space-x-0.5 ${
                selectedStock.change >= 0 ? 'text-trade-green' : 'text-trade-red'
              }`}>
                <span>{selectedStock.change >= 0 ? '+' : ''}{selectedStock.change.toFixed(2)}</span>
                <span>({selectedStock.change >= 0 ? '+' : ''}{selectedStock.changePercent.toFixed(2)}%)</span>
              </div>
            </div>
          </div>

          {/* Buy / Sell Toggle (Instant semantic color swap, high contrast) */}
          <div className="grid grid-cols-2 gap-2">
            <button
              type="button"
              onClick={() => handleSideChange('BUY')}
              className={`py-2 sm:py-2 min-h-[44px] sm:min-h-[36px] rounded-xl text-xs sm:text-sm font-bold transition shadow-sm cursor-pointer ${
                orderSide === 'BUY'
                  ? 'bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-black shadow-emerald-500/20'
                  : 'bg-slate-900/80 text-slate-400 hover:text-white border border-slate-800'
              }`}
            >
              BUY / LONG
            </button>
            <button
              type="button"
              onClick={() => handleSideChange('SELL')}
              className={`py-2 sm:py-2 min-h-[44px] sm:min-h-[36px] rounded-xl text-xs sm:text-sm font-bold transition shadow-sm cursor-pointer ${
                orderSide === 'SELL'
                  ? 'bg-rose-500 hover:bg-rose-400 text-white font-black shadow-rose-500/20'
                  : 'bg-slate-900/80 text-slate-400 hover:text-white border border-slate-800'
              }`}
            >
              SELL / SHORT
            </button>
          </div>

          {/* Order Types: MARKET, LIMIT, STOP */}
          <div className="flex items-center justify-between text-xs bg-slate-950 p-1 rounded-xl border border-slate-800/80">
            {(['MARKET', 'LIMIT', 'STOP'] as const).map((t) => (
              <button
                key={t}
                type="button"
                onClick={() => setOrderType(t)}
                className={`flex-1 py-1 sm:py-1 min-h-[32px] sm:min-h-[26px] rounded-lg text-[11px] font-semibold transition cursor-pointer ${
                  orderType === t ? 'bg-slate-800 text-white font-bold shadow-sm' : 'text-slate-400 hover:text-white'
                }`}
              >
                {t}
              </button>
            ))}
          </div>

          {/* Order Execution Inputs */}
          <div className="space-y-2 text-xs">
            {/* 1. Price Input based on Order Type */}
            {orderType === 'MARKET' && (
              <div>
                <label className="text-[10px] text-slate-400 block mb-1">Execution Price (₹)</label>
                <div className="w-full bg-slate-950/90 border border-slate-800 rounded-xl px-3 py-2 sm:h-9 min-h-[40px] sm:min-h-[34px] flex items-center justify-between text-slate-400 font-mono text-xs select-none">
                  <span className="text-[11px] font-semibold text-slate-500">MARKET (Live LTP)</span>
                  <span className="text-white font-bold tabular-nums">
                    ₹{selectedStock.lastPrice.toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                  </span>
                </div>
              </div>
            )}

            {orderType === 'LIMIT' && (
              <div>
                <div className="flex justify-between items-center text-[10px] text-slate-400 mb-1">
                  <span>Limit Price (₹)</span>
                  <div className="flex space-x-1">
                    <button
                      type="button"
                      onClick={() => {
                        const p = Math.round(selectedStock.lastPrice * 0.995 * 100) / 100;
                        setLimitPrice(p);
                        setLimitPriceInput(String(p));
                      }}
                      className="px-1.5 py-0.2 rounded bg-slate-850 hover:bg-slate-800 text-[9px] text-slate-300"
                    >
                      -0.5%
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setLimitPrice(selectedStock.lastPrice);
                        setLimitPriceInput(String(selectedStock.lastPrice));
                      }}
                      className="px-1.5 py-0.2 rounded bg-slate-850 hover:bg-slate-800 text-[9px] text-slate-300"
                    >
                      LTP
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        const p = Math.round(selectedStock.lastPrice * 1.005 * 100) / 100;
                        setLimitPrice(p);
                        setLimitPriceInput(String(p));
                      }}
                      className="px-1.5 py-0.2 rounded bg-slate-850 hover:bg-slate-800 text-[9px] text-slate-300"
                    >
                      +0.5%
                    </button>
                  </div>
                </div>
                <input
                  type="number"
                  step="0.05"
                  value={limitPriceInput}
                  onChange={(e) => handleLimitPriceChange(e.target.value)}
                  className={`w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 sm:h-9 min-h-[40px] sm:min-h-[34px] text-white font-mono text-xs focus:outline-none transition ${
                    orderSide === 'BUY' ? 'focus:border-emerald-500' : 'focus:border-rose-500'
                  }`}
                  placeholder="Enter limit price"
                />
              </div>
            )}

            {orderType === 'STOP' && (
              <div>
                <div className="flex justify-between items-center text-[10px] text-slate-400 mb-1">
                  <span>Stop Trigger Price (₹)</span>
                  <button
                    type="button"
                    onClick={() => {
                      setStopPrice(selectedStock.lastPrice);
                      setStopPriceInput(String(selectedStock.lastPrice));
                    }}
                    className="px-1.5 py-0.2 rounded bg-slate-850 hover:bg-slate-800 text-[9px] text-slate-300"
                  >
                    At LTP
                  </button>
                </div>
                <input
                  type="number"
                  step="0.05"
                  value={stopPriceInput}
                  onChange={(e) => handleStopPriceChange(e.target.value)}
                  className={`w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 sm:h-9 min-h-[40px] sm:min-h-[34px] text-white font-mono text-xs focus:outline-none transition ${
                    orderSide === 'BUY' ? 'focus:border-emerald-500' : 'focus:border-rose-500'
                  }`}
                  placeholder="Enter stop trigger price"
                />
              </div>
            )}

            {/* 2. Real Editable Quantity Stepper with [-] and [+] and Presets */}
            <div>
              <div className="flex justify-between text-[10px] text-slate-400 mb-1">
                <span>
                  Quantity <span className="text-slate-500">(Lot: {selectedStock.lotSize || 1}x)</span>
                </span>
                <span className="tabular-nums font-mono text-slate-300">
                  Req: ₹{estValue.toLocaleString('en-IN', { maximumFractionDigits: 0 })}
                </span>
              </div>

              {/* Stepper with [-] and [+] and Editable Input */}
              <div className="flex items-center space-x-1.5">
                <button
                  type="button"
                  onClick={() => handleStepQuantity(-1)}
                  className="w-10 sm:h-9 min-h-[40px] sm:min-h-[34px] rounded-xl bg-slate-900 hover:bg-slate-800 text-white font-bold border border-slate-800 flex items-center justify-center transition active:scale-95 text-base select-none cursor-pointer"
                  title="Decrease Quantity"
                >
                  -
                </button>
                <input
                  type="number"
                  min="1"
                  step="1"
                  value={quantityInput}
                  onChange={(e) => handleQuantityChange(e.target.value)}
                  onBlur={() => {
                    if (!quantity || quantity <= 0) {
                      const fallback = 1;
                      setQuantity(fallback);
                      setQuantityInput(String(fallback));
                    } else {
                      setQuantityInput(String(quantity));
                    }
                  }}
                  className={`flex-1 bg-slate-950 border border-slate-800 rounded-xl px-3 py-1.5 sm:h-9 min-h-[40px] sm:min-h-[34px] text-center text-white font-mono text-xs sm:text-sm font-bold focus:outline-none transition ${
                    orderSide === 'BUY' ? 'focus:border-emerald-500' : 'focus:border-rose-500'
                  }`}
                  placeholder="Enter quantity"
                />
                <button
                  type="button"
                  onClick={() => handleStepQuantity(1)}
                  className="w-10 sm:h-9 min-h-[40px] sm:min-h-[34px] rounded-xl bg-slate-900 hover:bg-slate-800 text-white font-bold border border-slate-800 flex items-center justify-center transition active:scale-95 text-base select-none cursor-pointer"
                  title="Increase Quantity"
                >
                  +
                </button>
              </div>

              {/* Quick Preset Buttons (1, 10, 25, 50, 100, 250, lot size) */}
              <div className="flex items-center space-x-1 pt-1.5 overflow-x-auto scrollbar-none text-[10px]">
                <span className="text-[9px] text-slate-500 uppercase mr-0.5">Presets:</span>
                {[1, 5, 10, 25, 50, 100, 250].map((preset) => {
                  const isCurrent = quantity === preset;
                  return (
                    <button
                      key={preset}
                      type="button"
                      onClick={() => handlePresetQuantity(preset)}
                      className={`px-2 py-0.5 rounded-md font-mono transition cursor-pointer flex-shrink-0 ${
                        isCurrent
                          ? 'bg-emerald-500/20 text-emerald-400 font-bold border border-emerald-500/40'
                          : 'bg-slate-950 text-slate-400 hover:text-white hover:bg-slate-850 border border-slate-800'
                      }`}
                    >
                      {preset}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* 3. Stop Loss & Target Price with Quick Percentage Helpers */}
            <div className="grid grid-cols-2 gap-2 pt-1">
              <div>
                <div className="flex justify-between items-center text-[10px] text-rose-400 mb-1">
                  <span>Stop Loss (₹)</span>
                  <div className="flex space-x-1">
                    <button
                      type="button"
                      onClick={() => handleSetSlPercent(1)}
                      className="px-1 py-0.2 rounded bg-rose-950/40 hover:bg-rose-950/80 text-[9px] text-rose-300"
                      title="1% Stop Loss"
                    >
                      1%
                    </button>
                    <button
                      type="button"
                      onClick={() => handleSetSlPercent(2)}
                      className="px-1 py-0.2 rounded bg-rose-950/40 hover:bg-rose-950/80 text-[9px] text-rose-300"
                      title="2% Stop Loss"
                    >
                      2%
                    </button>
                  </div>
                </div>
                <input
                  type="number"
                  step="0.05"
                  value={stopLossInput}
                  onChange={(e) => handleStopLossChange(e.target.value)}
                  className={`w-full bg-slate-950 border rounded-xl px-2.5 py-1.5 sm:h-9 min-h-[40px] sm:min-h-[34px] text-rose-300 font-mono text-xs focus:outline-none transition ${
                    slWarning ? 'border-amber-500/70' : 'border-rose-900/50 focus:border-rose-500'
                  }`}
                  placeholder="Stop loss (₹)"
                />
                {slWarning && (
                  <span className="text-[9px] text-amber-400 leading-tight block mt-0.5">
                    {slWarning}
                  </span>
                )}
              </div>

              <div>
                <div className="flex justify-between items-center text-[10px] text-emerald-400 mb-1">
                  <span>Target / TP (₹)</span>
                  <div className="flex space-x-1">
                    <button
                      type="button"
                      onClick={() => handleSetTpPercent(2)}
                      className="px-1 py-0.2 rounded bg-emerald-950/40 hover:bg-emerald-950/80 text-[9px] text-emerald-300"
                      title="2% Target"
                    >
                      2%
                    </button>
                    <button
                      type="button"
                      onClick={() => handleSetTpPercent(3)}
                      className="px-1 py-0.2 rounded bg-emerald-950/40 hover:bg-emerald-950/80 text-[9px] text-emerald-300"
                      title="3% Target"
                    >
                      3%
                    </button>
                  </div>
                </div>
                <input
                  type="number"
                  step="0.05"
                  value={targetPriceInput}
                  onChange={(e) => handleTargetPriceChange(e.target.value)}
                  className={`w-full bg-slate-950 border rounded-xl px-2.5 py-1.5 sm:h-9 min-h-[40px] sm:min-h-[34px] text-emerald-300 font-mono text-xs focus:outline-none transition ${
                    tpWarning ? 'border-amber-500/70' : 'border-emerald-900/50 focus:border-emerald-500'
                  }`}
                  placeholder="Take profit (₹)"
                />
                {tpWarning && (
                  <span className="text-[9px] text-amber-400 leading-tight block mt-0.5">
                    {tpWarning}
                  </span>
                )}
              </div>
            </div>
          </div>

          {/* 4. Live Pre-Trade Calculations: Order Value, Balances, Risk / Reward */}
          <div className="bg-slate-950/90 p-2.5 rounded-xl border border-slate-800 text-[11px] space-y-1.5">
            <div className="flex justify-between items-center text-slate-400">
              <span>Order Value:</span>
              <span className="text-white font-bold tabular-nums">
                ₹{estValue.toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
              </span>
            </div>
            <div className="flex justify-between items-center text-slate-400">
              <span>Available Cash:</span>
              <span className="text-slate-200 font-semibold tabular-nums">
                ₹{availableCash.toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
              </span>
            </div>
            <div className="flex justify-between items-center text-slate-400">
              <span>Cash After Order:</span>
              <span className={`font-semibold tabular-nums ${hasSufficientCash ? 'text-slate-200' : 'text-rose-400 font-bold'}`}>
                ₹{cashAfter.toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
              </span>
            </div>
            <div className="border-t border-slate-800/80 pt-1.5 space-y-1 text-[10px]">
              <div className="flex justify-between items-center">
                <span className="text-slate-400">Risk vs Reward:</span>
                <span className={`font-bold tabular-nums ${rrRatioNum >= 1.5 ? 'text-trade-green' : 'text-amber-400'}`}>
                  1:{riskRewardRatio}
                </span>
              </div>
              <div className="flex justify-between items-center text-[10px] text-slate-400">
                <span>Max Risk: <strong className="text-rose-400">₹{maxRiskRupees.toLocaleString('en-IN')}</strong></span>
                <span>Potential: <strong className="text-emerald-400">₹{potentialRewardRupees.toLocaleString('en-IN')}</strong></span>
              </div>
            </div>
          </div>

          {/* Insufficient Funds Banner */}
          {orderSide === 'BUY' && !hasSufficientCash && (
            <div className="p-2 bg-rose-500/10 border border-rose-500/30 rounded-xl text-[11px] text-rose-300 space-y-0.5 animate-fadeIn">
              <strong className="block font-bold">⚠️ Insufficient Virtual Balance</strong>
              <span>
                Order requires ₹{estValue.toLocaleString('en-IN', { maximumFractionDigits: 0 })}, but available cash is ₹{availableCash.toLocaleString('en-IN', { maximumFractionDigits: 0 })}.
              </span>
            </div>
          )}

          {/* Pre-Trade Checklist Button (Optional) */}
          <button
            type="button"
            onClick={() => setIsPreTradeModalOpen(true)}
            className={`w-full py-1.5 px-2 rounded-xl border font-mono text-[11px] font-medium transition flex items-center justify-center space-x-1.5 cursor-pointer ${
              store.currentPreTradePlan?.isComplete
                ? 'bg-emerald-500/10 border-emerald-500/30 text-emerald-300'
                : 'bg-slate-900 border-slate-800 text-slate-300 hover:border-slate-700'
            }`}
          >
            <CheckCircle2 className="w-3.5 h-3.5" />
            <span className="truncate">
              {store.currentPreTradePlan?.isComplete
                ? `Pre-Trade Plan (${store.currentPreTradePlan.setupType})`
                : 'Pre-Trade Checklist (Optional)'}
            </span>
          </button>
        </div>

        {/* 5. Dynamic Contextual Action Button (BUY SYMBOL / SELL SYMBOL) */}
        <button
          type="submit"
          disabled={isPlacingOrder || !quantity || quantity <= 0 || !hasSufficientCash}
          className={`w-full py-3 sm:py-2.5 min-h-[46px] sm:min-h-[38px] rounded-xl font-black text-xs sm:text-sm transition shadow-md cursor-pointer mt-2 disabled:opacity-50 disabled:cursor-not-allowed ${
            orderSide === 'BUY'
              ? 'bg-emerald-500 hover:bg-emerald-400 text-slate-950 shadow-emerald-500/20'
              : 'bg-rose-500 hover:bg-rose-400 text-white shadow-rose-500/20'
          }`}
        >
          {isPlacingOrder ? (
            'Placing Paper Order…'
          ) : !quantity || quantity <= 0 ? (
            'Enter Valid Quantity'
          ) : !hasSufficientCash ? (
            'Insufficient Virtual Funds'
          ) : (
            `${orderSide} ${quantity} ${selectedStock.symbol} (₹${estValue.toLocaleString('en-IN', { maximumFractionDigits: 0 })})`
          )}
        </button>
      </form>
    );
  };

  // =========================================================================
  // 1. MOBILE KITE VIEW (0–639px)
  // =========================================================================
  if (isMobile && !isLandscapePhone) {
    return (
      <div className="w-full flex flex-col bg-background text-slate-100 min-h-[calc(100vh-60px)] pb-24 font-sans select-none overflow-x-hidden">
        {/* 48px Top Bar */}
        <div className="h-12 px-3 bg-slate-900 border-b border-slate-800 flex items-center justify-between text-xs font-mono">
          <div className="flex items-center space-x-2">
            <span className="font-extrabold text-white text-sm">{selectedStock.symbol}</span>
            <span className="text-[10px] text-slate-400 font-mono">₹{selectedStock.lastPrice.toFixed(2)}</span>
            <span className={`text-[10px] font-bold ${selectedStock.change >= 0 ? 'text-trade-green' : 'text-trade-red'}`}>
              {selectedStock.change >= 0 ? '+' : ''}{selectedStock.changePercent.toFixed(2)}%
            </span>
          </div>

          <div className="flex items-center space-x-2">
            <div className="px-2 py-0.5 rounded bg-emerald-500/15 text-emerald-400 font-bold text-[9px] border border-emerald-500/30">
              ₹{Math.round(account.availableCash).toLocaleString('en-IN')}
            </div>
            <button
              onClick={async () => {
                if (window.confirm("Reset paper account to ₹100,000?")) {
                  const success = await store.resetPaperAccount();
                  if (success) {
                    setOrderNotice('Account reset to ₹100,000');
                    setTimeout(() => setOrderNotice(null), 3000);
                  } else {
                    setOrderNotice('Failed to reset account. Please try again.');
                    setTimeout(() => setOrderNotice(null), 4000);
                  }
                }
              }}
              className="p-1 rounded bg-slate-800 text-slate-400 hover:text-white"
              title="Reset Account"
            >
              <RotateCcw className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

        {/* 28px Snap-Scroll Market Tape */}
        <div className="h-7 bg-slate-950/90 border-b border-slate-800/80 px-2 flex items-center space-x-3 overflow-x-auto snap-x snap-mandatory scrollbar-none text-[11px] font-mono">
          {store.instruments.map(stock => {
            const isSelected = stock.symbol === selectedStock.symbol;
            return (
              <button
                key={stock.symbol}
                onClick={() => handleStockSelect(stock)}
                className={`snap-start flex-shrink-0 flex items-center space-x-1 px-2 py-0.5 rounded-xs transition ${
                  isSelected ? 'bg-slate-800 text-white font-bold' : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                <span>{stock.symbol}</span>
                <span className={stock.change >= 0 ? 'text-trade-green' : 'text-trade-red'}>
                  ₹{stock.lastPrice.toFixed(0)}
                </span>
              </button>
            );
          })}
        </div>

        {/* Alerts / Notifications */}
        {orderNotice && (
          <div className="m-2 p-2 bg-emerald-500/15 border border-emerald-500/40 rounded-sm text-xs font-mono text-emerald-300 flex items-center justify-between">
            <span>{orderNotice}</span>
            <button onClick={() => setOrderNotice(null)} className="text-slate-400 hover:text-white">
              <X className="w-3.5 h-3.5" />
            </button>
          </div>
        )}

        {/* Main Tab View */}
        <div className="flex-1 p-2">
          {/* TAB 1: CHART VIEW (DEFAULT) */}
          {mobileActiveTab === 'chart' && (
            <div className="flex flex-col space-y-2">
              <TerminalAssetSelector
                instruments={store.instruments}
                selectedSymbol={selectedStock.symbol}
                onSelectSymbol={handleStockSelect}
              />

              <ChartToolbar
                timeframe={timeframe}
                onTimeframeChange={(tf) => setTimeframe(tf)}
                onOpenMarketDepth={() => setIsDepthModalOpen(true)}
                onOpenOptionChain={() => setIsOptionChainModalOpen(true)}
                onOpenAIExplainer={() => setIsAIExplainerOpen(true)}
                onOpenTerminologyGuide={() => setIsTerminologyModalOpen(true)}
              />

              <MultiChartGrid
                primarySymbol={selectedStock.symbol}
                timeframe={timeframe}
                chartHeight={responsiveChartHeight}
                entryLine={effectiveEntry}
                stopLine={stopLoss}
                targetLine={targetPrice}
                onPriceSelect={(p) => setLimitPrice(p)}
                onTimeframeChange={(tf) => setTimeframe(tf)}
                onQuickBuy={() => {
                  handleSideChange('BUY');
                  setIsMobileOrderSheetOpen(true);
                }}
                onQuickSell={() => {
                  handleSideChange('SELL');
                  setIsMobileOrderSheetOpen(true);
                }}
                onClosePosition={handleClosePosition}
              />
            </div>
          )}

          {/* TAB 2: WATCHLIST VIEW */}
          {mobileActiveTab === 'watchlist' && (
            <div className="bg-background-card border border-slate-800 rounded-sm p-2 space-y-2">
              <div className="relative">
                <Search className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
                <input
                  type="text"
                  placeholder="Search instruments..."
                  value={watchlistSearch}
                  onChange={(e) => setWatchlistSearch(e.target.value)}
                  className="w-full bg-slate-900 border border-slate-800 rounded-sm pl-9 pr-3 py-2 text-xs text-white focus:outline-none focus:border-slate-600 font-mono"
                />
              </div>

              <div className="divide-y divide-slate-800/80">
                {filteredWatchlist.map(stock => {
                  const isSelected = stock.symbol === selectedStock.symbol;
                  return (
                    <div
                      key={stock.symbol}
                      onClick={() => handleStockSelect(stock)}
                      className={`flex items-center justify-between p-2.5 min-h-[44px] rounded-sm cursor-pointer transition ${
                        isSelected ? 'bg-slate-850 border border-slate-700' : 'hover:bg-slate-900/60'
                      }`}
                    >
                      <div>
                        <div className="flex items-center space-x-1.5">
                          <span className="font-bold text-xs font-mono text-white">{stock.symbol}</span>
                          <span className="text-[10px] text-slate-400">{stock.lotSize}x</span>
                        </div>
                        <span className="text-[10px] text-slate-400">{stock.name}</span>
                      </div>
                      <div className="text-right font-mono">
                        <div className="text-xs font-bold text-slate-100 tabular-nums">
                          ₹{stock.lastPrice.toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                        </div>
                        <div className={`text-[10px] tabular-nums font-semibold ${stock.change >= 0 ? 'text-trade-green' : 'text-trade-red'}`}>
                          {stock.change >= 0 ? '+' : ''}{stock.changePercent.toFixed(2)}%
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* TAB 3: PORTFOLIO VIEW */}
          {mobileActiveTab === 'portfolio' && (
            <div className="space-y-3">
              <div className="grid grid-cols-2 gap-2 font-mono text-xs">
                <div className="bg-slate-900 p-3 rounded-sm border border-slate-800">
                  <span className="text-slate-400 block text-[10px]">Unrealized P&L</span>
                  <span className={`text-base font-bold tabular-nums ${account.unrealizedPnL >= 0 ? 'text-trade-green' : 'text-trade-red'}`}>
                    {account.unrealizedPnL >= 0 ? '+' : ''}₹{account.unrealizedPnL.toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                  </span>
                </div>
                <div className="bg-slate-900 p-3 rounded-sm border border-slate-800">
                  <span className="text-slate-400 block text-[10px]">Realized P&L</span>
                  <span className={`text-base font-bold tabular-nums ${account.realizedPnL >= 0 ? 'text-trade-green' : 'text-trade-red'}`}>
                    {account.realizedPnL >= 0 ? '+' : ''}₹{account.realizedPnL.toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                  </span>
                </div>
              </div>

              <div className="bg-background-card border border-slate-800 rounded-sm p-3 space-y-2">
                <div className="text-xs font-mono font-bold text-slate-300 pb-1 border-b border-slate-800">
                  Open Positions ({positions.length})
                </div>
                {positions.length === 0 ? (
                  <div className="text-center py-6 text-slate-500 text-xs font-mono">
                    No positions — BUY to open
                  </div>
                ) : (
                  <div className="space-y-2">
                    {positions.map(pos => (
                      <div key={pos.id} className="p-2.5 bg-slate-900 rounded-sm border border-slate-800 font-mono text-xs space-y-2">
                        <div className="flex justify-between items-center">
                          <span className="font-bold text-white">{pos.symbol}</span>
                          <span className={`px-1.5 py-0.5 rounded-xs text-[10px] font-bold ${
                            pos.side === 'BUY' ? 'bg-emerald-500/20 text-emerald-400' : 'bg-rose-500/20 text-rose-400'
                          }`}>
                            {pos.side} {pos.quantity} Qty
                          </span>
                        </div>
                        <div className="flex justify-between text-[11px] text-slate-300">
                          <span>Avg: ₹{pos.averagePrice.toFixed(2)}</span>
                          <span className="tabular-nums">LTP: ₹{pos.currentPrice.toFixed(2)}</span>
                        </div>
                        <div className="flex justify-between items-center border-t border-slate-800 pt-2">
                          <span className={`font-bold tabular-nums ${pos.unrealizedPnL >= 0 ? 'text-trade-green' : 'text-trade-red'}`}>
                            {pos.unrealizedPnL >= 0 ? '+' : ''}₹{pos.unrealizedPnL.toFixed(2)} ({pos.roi.toFixed(1)}%)
                          </span>
                          <button
                            onClick={() => handleClosePosition(pos.id)}
                            className="px-3 py-1.5 min-h-[44px] rounded-sm bg-rose-500/20 text-rose-300 border border-rose-500/40 text-xs font-bold btn-terminal"
                          >
                            Close Position
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          )}

          {/* TAB 4: ORDERS VIEW */}
          {mobileActiveTab === 'orders' && (
            <div className="space-y-3 font-mono text-xs">
              <div className="bg-background-card border border-slate-800 rounded-sm p-3">
                <div className="font-bold text-white pb-2 border-b border-slate-800">
                  Executed Orders ({orders.length})
                </div>
                {orders.length === 0 ? (
                  <div className="text-center py-6 text-slate-500">No orders placed.</div>
                ) : (
                  <div className="divide-y divide-slate-800/80">
                    {orders.map(ord => (
                      <div key={ord.id} className="py-2 flex justify-between items-center">
                        <div>
                          <div className="flex items-center space-x-1">
                            <span className="font-bold text-white">{ord.symbol}</span>
                            <span className={`text-[10px] px-1 rounded-xs ${ord.side === 'BUY' ? 'text-trade-green' : 'text-trade-red'}`}>
                              {ord.side}
                            </span>
                          </div>
                          <span className="text-[10px] text-slate-400">{ord.timestamp}</span>
                        </div>
                        <div className="text-right">
                          <div className="tabular-nums">₹{ord.price.toFixed(2)} × {ord.quantity}</div>
                          <span className="text-[10px] text-emerald-400">{ord.status}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          )}

          {/* TAB 5: MORE VIEW */}
          {mobileActiveTab === 'more' && (
            <div className="space-y-3 font-mono text-xs">
              <div className="bg-background-card border border-slate-800 rounded-sm p-4 space-y-3">
                <div className="font-bold text-white border-b border-slate-800 pb-2">Virtual Account Summary</div>
                <div className="space-y-1.5 text-slate-300">
                  <div className="flex justify-between">
                    <span>Available Cash:</span>
                    <span className="font-bold text-white tabular-nums">₹{account.availableCash.toLocaleString('en-IN', { minimumFractionDigits: 2 })}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Portfolio Value:</span>
                    <span className="font-bold text-trade-green tabular-nums">₹{account.portfolioValue.toLocaleString('en-IN', { minimumFractionDigits: 2 })}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Simulated Win Rate:</span>
                    <span className="font-bold text-white tabular-nums">{account.winRate}%</span>
                  </div>
                </div>
                <button
                  onClick={async () => {
                    if (window.confirm("Reset paper account to starting ₹100,000 capital?")) {
                      const success = await store.resetPaperAccount();
                      if (success) {
                        setOrderNotice('Account reset to ₹100,000');
                        setTimeout(() => setOrderNotice(null), 3000);
                      }
                    }
                  }}
                  className="w-full py-3 min-h-[44px] rounded-sm bg-slate-800 hover:bg-slate-750 text-amber-300 border border-slate-700 font-bold transition flex items-center justify-center space-x-2 btn-terminal"
                >
                  <RotateCcw className="w-4 h-4" />
                  <span>Reset Starting Capital (₹100,000)</span>
                </button>
              </div>

              <div className="bg-background-card border border-slate-800 rounded-sm p-4 space-y-2">
                <div className="font-bold text-white border-b border-slate-800 pb-2">Tools & Guides</div>
                <button
                  onClick={() => setIsDepthModalOpen(true)}
                  className="w-full py-2.5 min-h-[44px] text-left text-slate-300 hover:text-white flex items-center justify-between"
                >
                  <span>Market Depth (Order Book)</span>
                  <ChevronRight className="w-4 h-4 text-slate-500" />
                </button>
                <button
                  onClick={() => setIsOptionChainModalOpen(true)}
                  className="w-full py-2.5 min-h-[44px] text-left text-slate-300 hover:text-white flex items-center justify-between"
                >
                  <span>Option Chain Analytics</span>
                  <ChevronRight className="w-4 h-4 text-slate-500" />
                </button>
                <button
                  onClick={() => setIsAIExplainerOpen(true)}
                  className="w-full py-2.5 min-h-[44px] text-left text-slate-300 hover:text-white flex items-center justify-between"
                >
                  <span>AI Chart Pattern Explainer</span>
                  <ChevronRight className="w-4 h-4 text-slate-500" />
                </button>
                <button
                  onClick={() => setIsTerminologyModalOpen(true)}
                  className="w-full py-2.5 min-h-[44px] text-left text-slate-300 hover:text-white flex items-center justify-between"
                >
                  <span>Trading Terminology Guide</span>
                  <ChevronRight className="w-4 h-4 text-slate-500" />
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Sticky 50/50 BUY/SELL Bar above bottom tabs when in Chart view */}
        {mobileActiveTab === 'chart' && (
          <div className="fixed bottom-[calc(56px+env(safe-area-inset-bottom))] left-0 right-0 px-3 py-2 bg-slate-950/95 backdrop-blur-md border-t border-slate-800/90 z-30 flex items-center space-x-3">
            <button
              onClick={() => {
                setOrderSide('BUY');
                setStopLoss(Math.round((selectedStock.lastPrice * 0.99) * 10) / 10);
                setTargetPrice(Math.round((selectedStock.lastPrice * 1.03) * 10) / 10);
                setIsMobileOrderSheetOpen(true);
              }}
              className="flex-1 py-3 min-h-[44px] rounded-sm font-mono font-bold text-sm bg-trade-green text-slate-950 btn-terminal active:scale-98 transition"
            >
              BUY / LONG
            </button>
            <button
              onClick={() => {
                setOrderSide('SELL');
                setStopLoss(Math.round((selectedStock.lastPrice * 1.01) * 10) / 10);
                setTargetPrice(Math.round((selectedStock.lastPrice * 0.97) * 10) / 10);
                setIsMobileOrderSheetOpen(true);
              }}
              className="flex-1 py-3 min-h-[44px] rounded-sm font-mono font-bold text-sm bg-trade-red text-white btn-terminal active:scale-98 transition"
            >
              SELL / SHORT
            </button>
          </div>
        )}

        {/* Fixed Kite-Style Bottom Navigation */}
        <nav className="fixed bottom-0 left-0 right-0 z-40 bg-slate-950/98 backdrop-blur-md border-t border-slate-800 pb-[env(safe-area-inset-bottom)] flex items-center justify-around h-14">
          {[
            { id: 'watchlist', label: 'Watchlist', icon: List },
            { id: 'chart', label: 'Chart', icon: LineChart },
            { id: 'portfolio', label: 'Portfolio', icon: Briefcase, count: positions.length },
            { id: 'orders', label: 'Orders', icon: Clock, count: orders.length },
            { id: 'more', label: 'More', icon: Menu },
          ].map(tab => {
            const Icon = tab.icon;
            const isActive = mobileActiveTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setMobileActiveTab(tab.id as any)}
                className={`flex-1 flex flex-col items-center justify-center min-h-[44px] transition ${
                  isActive ? 'text-trade-green font-bold' : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                <div className="relative">
                  <Icon className="w-5 h-5" />
                  {tab.count !== undefined && tab.count > 0 && (
                    <span className="absolute -top-1 -right-2 w-4 h-4 rounded-full bg-slate-700 text-white text-[9px] flex items-center justify-center font-mono tabular-nums">
                      {tab.count}
                    </span>
                  )}
                </div>
                <span className="text-[10px] mt-0.5">{tab.label}</span>
              </button>
            );
          })}
        </nav>

        {/* Mobile Bottom-Sheet Order Ticket (50% / 90% snap points) */}
        {isMobileOrderSheetOpen && (
          <div className="fixed inset-0 z-50 flex flex-col justify-end">
            <div
              className="absolute inset-0 bg-black/60 backdrop-blur-xs transition-opacity"
              onClick={() => setIsMobileOrderSheetOpen(false)}
            />
            <div
              className={`relative bg-background-card border-t border-slate-800 rounded-t-sm p-3.5 transition-all duration-300 ease-out flex flex-col pb-[calc(16px+env(safe-area-inset-bottom))] ${
                bottomSheetSnap === 'full' ? 'h-[90vh]' : 'h-[58vh]'
              }`}
            >
              {/* Drag Handle & Snap Toggle */}
              <div
                onClick={() => setBottomSheetSnap(prev => prev === 'half' ? 'full' : 'half')}
                className="w-full flex flex-col items-center pt-1 pb-2 cursor-pointer"
              >
                <div className="w-10 h-1 bg-slate-700 rounded-full mb-1" />
                <span className="text-[9px] font-mono text-slate-400">
                  {bottomSheetSnap === 'half' ? 'Tap to expand full ticket' : 'Tap to collapse'}
                </span>
              </div>

              {/* Close Button */}
              <div className="flex justify-between items-center mb-2">
                <span className="text-xs font-mono font-bold text-white uppercase">
                  {orderSide} ORDER TICKET
                </span>
                <button
                  onClick={() => setIsMobileOrderSheetOpen(false)}
                  className="p-1 rounded-sm bg-slate-800 text-slate-400 hover:text-white"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div className="overflow-y-auto flex-1 pr-1">
                {renderOrderTicketForm(true)}
              </div>
            </div>
          </div>
        )}

        {/* Confirmation & Common Modals */}
        <OrderConfirmationModal
          isOpen={isConfirmModalOpen}
          orderData={{
            symbol: selectedStock.symbol,
            side: orderSide,
            type: orderType,
            quantity,
            price: effectiveEntry,
            stopLoss,
            targetPrice,
            maxRiskRupees,
            potentialRewardRupees,
            riskRewardRatio,
            estimatedFees,
            estimatedSlippage,
            riskPercentOfAccount
          }}
          onConfirm={handleConfirmOrder}
          onCancel={() => setIsConfirmModalOpen(false)}
        />
        <PreTradeChecklistModal
          isOpen={isPreTradeModalOpen}
          onClose={() => setIsPreTradeModalOpen(false)}
          currentStockPrice={selectedStock.lastPrice}
          onPlanConfirmed={(plan) => store.savePreTradePlan(plan)}
        />
        <MarketDepthModal
          isOpen={isDepthModalOpen}
          symbol={selectedStock.symbol}
          lastPrice={selectedStock.lastPrice}
          onClose={() => setIsDepthModalOpen(false)}
        />
        <OptionChainModal
          isOpen={isOptionChainModalOpen}
          symbol={selectedStock.symbol}
          lastPrice={selectedStock.lastPrice}
          onClose={() => setIsOptionChainModalOpen(false)}
          onSelectOption={(strike, optType, price) => {
            setIsOptionChainModalOpen(false);
            setLimitPrice(price);
            setOrderSide('BUY');
            setIsConfirmModalOpen(true);
          }}
        />
        <ChartAIExplainer
          isOpen={isAIExplainerOpen}
          symbol={selectedStock.symbol}
          timeframe={timeframe}
          candles={currentCandles}
          onClose={() => setIsAIExplainerOpen(false)}
        />
        <TerminologyModal
          isOpen={isTerminologyModalOpen}
          onClose={() => setIsTerminologyModalOpen(false)}
        />
      </div>
    );
  }

  // =========================================================================
  // 2. LANDSCAPE PHONE (e.g. 844×390)
  // =========================================================================
  if (isLandscapePhone) {
    return (
      <div className="w-full flex flex-col bg-background text-slate-100 min-h-screen font-sans select-none overflow-x-hidden p-1 space-y-1">
        {/* Compact 36px Top Bar */}
        <div className="h-9 px-2 bg-slate-900 border border-slate-800 rounded-sm flex items-center justify-between text-xs font-mono">
          <div className="flex items-center space-x-2">
            <span className="font-extrabold text-white">{selectedStock.symbol}</span>
            <span className="text-slate-300 tabular-nums">₹{selectedStock.lastPrice.toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</span>
            <span className={`tabular-nums font-semibold ${selectedStock.change >= 0 ? 'text-trade-green' : 'text-trade-red'}`}>
              {selectedStock.change >= 0 ? '+' : ''}{selectedStock.changePercent.toFixed(1)}%
            </span>
          </div>

          <div className="flex items-center space-x-2">
            <span className="text-slate-400 text-[10px] tabular-nums">Cash: ₹{account.availableCash.toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</span>
            <button
              onClick={async () => {
                if (window.confirm("Reset account to ₹100,000?")) {
                  const success = await store.resetPaperAccount();
                  if (success) {
                    setOrderNotice('Account reset to ₹100,000');
                    setTimeout(() => setOrderNotice(null), 3000);
                  }
                }
              }}
              className="p-1 rounded-xs bg-slate-800 text-slate-400 hover:text-white btn-terminal"
            >
              <RotateCcw className="w-3 h-3" />
            </button>
          </div>
        </div>

        {/* Maximized Chart Canvas */}
        <div className="relative flex-1">
          <MultiChartGrid
            primarySymbol={selectedStock.symbol}
            timeframe={timeframe}
            chartHeight={responsiveChartHeight}
            entryLine={effectiveEntry}
            stopLine={stopLoss}
            targetLine={targetPrice}
            onPriceSelect={(p) => setLimitPrice(p)}
            onTimeframeChange={(tf) => setTimeframe(tf)}
            onQuickBuy={() => {
              handleSideChange('BUY');
              setIsMobileOrderSheetOpen(true);
            }}
            onQuickSell={() => {
              handleSideChange('SELL');
              setIsMobileOrderSheetOpen(true);
            }}
            onClosePosition={handleClosePosition}
          />

          {/* Floating Compact Buy / Sell Pills */}
          <div className="absolute bottom-3 right-4 z-30 flex items-center space-x-2 bg-slate-950/90 backdrop-blur-md p-1 rounded-sm border border-slate-800">
            <button
              onClick={() => {
                handleSideChange('BUY');
                setIsMobileOrderSheetOpen(true);
              }}
              className="px-3 py-1.5 min-h-[38px] rounded-sm font-mono font-bold text-xs bg-trade-green text-slate-950 btn-terminal active:scale-98 transition"
            >
              BUY
            </button>
            <button
              onClick={() => {
                handleSideChange('SELL');
                setIsMobileOrderSheetOpen(true);
              }}
              className="px-3 py-1.5 min-h-[38px] rounded-sm font-mono font-bold text-xs bg-trade-red text-white btn-terminal active:scale-98 transition"
            >
              SELL
            </button>
          </div>
        </div>

        {/* Landscape Bottom Sheet Order Ticket */}
        {isMobileOrderSheetOpen && (
          <div className="fixed inset-0 z-50 flex justify-end">
            <div
              className="absolute inset-0 bg-black/60 backdrop-blur-xs"
              onClick={() => setIsMobileOrderSheetOpen(false)}
            />
            <div className="relative w-full max-w-md bg-background-card border-l border-slate-800 p-3 flex flex-col h-full overflow-y-auto">
              <div className="flex justify-between items-center mb-2 pb-1 border-b border-slate-800">
                <span className="font-bold text-xs text-white uppercase">{orderSide} ORDER</span>
                <button onClick={() => setIsMobileOrderSheetOpen(false)} className="p-1 text-slate-400">
                  <X className="w-4 h-4" />
                </button>
              </div>
              {renderOrderTicketForm(true)}
            </div>
          </div>
        )}

        <OrderConfirmationModal
          isOpen={isConfirmModalOpen}
          orderData={{
            symbol: selectedStock.symbol,
            side: orderSide,
            type: orderType,
            quantity,
            price: effectiveEntry,
            stopLoss,
            targetPrice,
            maxRiskRupees,
            potentialRewardRupees,
            riskRewardRatio,
            estimatedFees,
            estimatedSlippage,
            riskPercentOfAccount
          }}
          onConfirm={handleConfirmOrder}
          onCancel={() => setIsConfirmModalOpen(false)}
        />
      </div>
    );
  }

  // =========================================================================
  // 3. TABLET PORTRAIT (LG: 768–1023px)
  // =========================================================================
  if (isTablet) {
    return (
      <div className="w-full flex bg-background text-slate-100 min-h-screen font-sans select-none overflow-x-hidden">
        {/* 56px Left Icon Rail (NO mobile bottom tabs) */}
        <aside className="w-14 bg-slate-950 border-r border-slate-800 flex flex-col items-center py-4 space-y-3 flex-shrink-0 z-30">
          <button
            onClick={() => setIsWatchlistDrawerOpen(!isWatchlistDrawerOpen)}
            className={`p-2.5 rounded-sm transition btn-terminal ${
              isWatchlistDrawerOpen ? 'bg-slate-800 text-white font-bold' : 'text-slate-400 hover:text-white hover:bg-slate-900'
            }`}
            title="Toggle Watchlist Drawer"
          >
            <List className="w-5 h-5" />
          </button>
          <button
            onClick={() => setIsTicketDrawerOpen(!isTicketDrawerOpen)}
            className={`p-2.5 rounded-sm transition btn-terminal ${
              isTicketDrawerOpen ? 'bg-trade-green text-slate-950 font-bold' : 'text-slate-400 hover:text-white hover:bg-slate-900'
            }`}
            title="Toggle Order Ticket"
          >
            <Layers className="w-5 h-5" />
          </button>
          <button
            onClick={() => setIsDepthModalOpen(true)}
            className="p-2.5 rounded-sm text-slate-400 hover:text-white hover:bg-slate-900 btn-terminal"
            title="Market Depth"
          >
            <TableProperties className="w-5 h-5" />
          </button>
          <button
            onClick={() => setIsAIExplainerOpen(true)}
            className="p-2.5 rounded-sm text-slate-400 hover:text-white hover:bg-slate-900 btn-terminal"
            title="AI Coach"
          >
            <Bot className="w-5 h-5" />
          </button>
          <div className="flex-1" />
          <button
            onClick={async () => {
              if (window.confirm("Reset account to ₹100,000?")) {
                const success = await store.resetPaperAccount();
                if (success) {
                  setOrderNotice('Account reset to ₹100,000');
                  setTimeout(() => setOrderNotice(null), 3000);
                }
              }
            }}
            className="p-2.5 rounded-sm text-slate-400 hover:text-amber-300 btn-terminal"
            title="Reset Paper Account"
          >
            <RotateCcw className="w-5 h-5" />
          </button>
        </aside>

        {/* Watchlist 280px Left Drawer (Slide overlay) */}
        {isWatchlistDrawerOpen && (
          <div className="fixed inset-y-0 left-14 w-72 bg-background-card border-r border-slate-800 z-40 flex flex-col p-3 animate-fadeIn">
            <div className="flex justify-between items-center pb-2 border-b border-slate-800">
              <span className="font-mono font-bold text-xs text-white">Instruments ({store.instruments.length})</span>
              <button onClick={() => setIsWatchlistDrawerOpen(false)} className="text-slate-400 hover:text-white">
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="divide-y divide-slate-800/80 overflow-y-auto flex-1 mt-2">
              {store.instruments.map(stock => (
                <div
                  key={stock.symbol}
                  onClick={() => {
                    handleStockSelect(stock);
                    setIsWatchlistDrawerOpen(false);
                  }}
                  className={`p-2.5 cursor-pointer rounded-sm flex items-center justify-between transition ${
                    selectedStock.symbol === stock.symbol ? 'bg-slate-800 border-l-2 border-slate-400' : 'hover:bg-slate-900/60'
                  }`}
                >
                  <div>
                    <span className="text-xs font-bold font-mono text-white block">{stock.symbol}</span>
                    <span className="text-[10px] text-slate-400">{stock.name}</span>
                  </div>
                  <div className="text-right font-mono">
                    <span className="text-xs font-bold text-white block tabular-nums">
                      ₹{stock.lastPrice.toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                    </span>
                    <span className={`text-[10px] tabular-nums font-semibold ${stock.change >= 0 ? 'text-trade-green' : 'text-trade-red'}`}>
                      {stock.change >= 0 ? '+' : ''}{stock.changePercent.toFixed(2)}%
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Main Content: Chart ≈58%, Blotter ≈42% */}
        <div className="flex-1 flex flex-col p-3 space-y-3 overflow-y-auto min-w-0">
          {/* Active Asset Selector & Quick Switcher */}
          <TerminalAssetSelector
            instruments={store.instruments}
            selectedSymbol={selectedStock.symbol}
            onSelectSymbol={handleStockSelect}
          />

          {/* Top Tablet Header */}
          <div className="flex items-center justify-between px-3 py-2 bg-slate-900 border border-slate-800 rounded-sm text-xs font-mono">
            <div className="flex items-center space-x-3">
              <span className="font-extrabold text-white text-sm">{selectedStock.symbol}</span>
              <span className="text-white font-bold tabular-nums">
                ₹{selectedStock.lastPrice.toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
              </span>
              <span className={`tabular-nums font-semibold ${selectedStock.change >= 0 ? 'text-trade-green' : 'text-trade-red'}`}>
                {selectedStock.change >= 0 ? '+' : ''}{selectedStock.changePercent.toFixed(2)}%
              </span>
            </div>
            <div className="flex items-center space-x-3">
              <span>Cash: <strong className="text-white tabular-nums">₹{account.availableCash.toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</strong></span>
              <button
                onClick={() => setIsTicketDrawerOpen(true)}
                className="px-3 py-1.5 rounded-sm bg-trade-green text-slate-950 font-bold font-mono text-xs btn-terminal"
              >
                Trade Order
              </button>
            </div>
          </div>

          {/* Chart Section (~58%) */}
          <div className="flex-1 min-h-[420px]">
            <ChartToolbar
              timeframe={timeframe}
              onTimeframeChange={(tf) => setTimeframe(tf)}
              onOpenMarketDepth={() => setIsDepthModalOpen(true)}
              onOpenOptionChain={() => setIsOptionChainModalOpen(true)}
              onOpenAIExplainer={() => setIsAIExplainerOpen(true)}
              onOpenTerminologyGuide={() => setIsTerminologyModalOpen(true)}
            />
            <MultiChartGrid
              primarySymbol={selectedStock.symbol}
              timeframe={timeframe}
              chartHeight={responsiveChartHeight}
              entryLine={effectiveEntry}
              stopLine={stopLoss}
              targetLine={targetPrice}
              onPriceSelect={(p) => setLimitPrice(p)}
              onTimeframeChange={(tf) => setTimeframe(tf)}
              onQuickBuy={() => {
                handleSideChange('BUY');
                setIsTicketDrawerOpen(true);
              }}
              onQuickSell={() => {
                handleSideChange('SELL');
                setIsTicketDrawerOpen(true);
              }}
              onClosePosition={handleClosePosition}
            />
          </div>

          {/* Blotter Section (~42%) */}
          <div className="bg-background-card border border-slate-800 rounded-sm overflow-hidden min-h-[280px]">
            <div className="flex items-center space-x-1 bg-slate-900 px-3 py-1.5 border-b border-slate-800 text-xs font-mono">
              <button
                onClick={() => setActiveBottomTab('positions')}
                className={`px-3 py-1 rounded-xs font-medium transition ${
                  activeBottomTab === 'positions' ? 'bg-slate-800 text-white' : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                Positions ({positions.length})
              </button>
              <button
                onClick={() => setActiveBottomTab('orders')}
                className={`px-3 py-1 rounded-xs font-medium transition ${
                  activeBottomTab === 'orders' ? 'bg-slate-800 text-white' : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                Orders ({orders.length})
              </button>
              <button
                onClick={() => setActiveBottomTab('history')}
                className={`px-3 py-1 rounded-xs font-medium transition ${
                  activeBottomTab === 'history' ? 'bg-slate-800 text-white' : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                Trade History ({trades.length})
              </button>
            </div>

            <div className="p-3 overflow-x-auto">
              {activeBottomTab === 'positions' && (
                positions.length === 0 ? (
                  <div className="text-center py-6 text-slate-500 text-xs font-mono">No positions — BUY to open</div>
                ) : (
                  <table className="w-full text-xs font-mono text-left">
                    <thead>
                      <tr className="text-slate-500 border-b border-slate-800 pb-2">
                        <th className="pb-2 text-left">Symbol</th>
                        <th className="pb-2 text-left">Side</th>
                        <th className="pb-2 text-right">Qty</th>
                        <th className="pb-2 text-right">Avg Price</th>
                        <th className="pb-2 text-right">LTP</th>
                        <th className="pb-2 text-right">P&L</th>
                        <th className="pb-2 text-right">Action</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-800/60">
                      {positions.map(pos => (
                        <tr key={pos.id} className="hover:bg-slate-900/40">
                          <td className="py-2 font-bold text-white text-left">{pos.symbol}</td>
                          <td className="py-2 text-left">
                            <span className={`px-1.5 py-0.5 rounded-xs text-[10px] font-bold ${pos.side === 'BUY' ? 'text-trade-green bg-emerald-500/10' : 'text-trade-red bg-rose-500/10'}`}>
                              {pos.side}
                            </span>
                          </td>
                          <td className="py-2 text-right tabular-nums">{pos.quantity}</td>
                          <td className="py-2 text-right tabular-nums">₹{pos.averagePrice.toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</td>
                          <td className="py-2 text-right font-bold tabular-nums">₹{pos.currentPrice.toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</td>
                          <td className={`py-2 text-right font-bold tabular-nums ${pos.unrealizedPnL >= 0 ? 'text-trade-green' : 'text-trade-red'}`}>
                            {pos.unrealizedPnL >= 0 ? '+' : ''}₹{pos.unrealizedPnL.toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                          </td>
                          <td className="py-2 text-right">
                            <button
                              onClick={() => handleClosePosition(pos.id)}
                              className="px-2 py-0.5 rounded-sm bg-slate-800 hover:bg-slate-750 text-rose-300 text-[11px] btn-terminal"
                            >
                              Close
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                )
              )}

              {activeBottomTab === 'orders' && (
                orders.length === 0 ? (
                  <div className="text-center py-6 text-slate-500 text-xs font-mono">No orders placed.</div>
                ) : (
                  <table className="w-full text-xs font-mono text-left">
                    <thead>
                      <tr className="text-slate-500 border-b border-slate-800 pb-2">
                        <th className="pb-2 text-left">Time</th>
                        <th className="pb-2 text-left">Symbol</th>
                        <th className="pb-2 text-left">Side</th>
                        <th className="pb-2 text-right">Qty</th>
                        <th className="pb-2 text-right">Price</th>
                        <th className="pb-2 text-right">Status</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-800/60">
                      {orders.map(ord => (
                        <tr key={ord.id} className="hover:bg-slate-900/40">
                          <td className="py-2 text-slate-400 text-left">{ord.timestamp}</td>
                          <td className="py-2 font-bold text-white text-left">{ord.symbol}</td>
                          <td className={`py-2 text-left font-bold ${ord.side === 'BUY' ? 'text-trade-green' : 'text-trade-red'}`}>{ord.side}</td>
                          <td className="py-2 text-right tabular-nums">{ord.quantity}</td>
                          <td className="py-2 text-right tabular-nums">₹{ord.price.toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</td>
                          <td className="py-2 text-right">
                            {ord.status === 'PENDING' ? (
                              <button
                                type="button"
                                onClick={() => store.cancelOrder(ord.id)}
                                className="px-2 py-0.5 rounded text-[10px] bg-rose-500/20 text-rose-400 hover:bg-rose-500/40 border border-rose-500/30 font-bold transition cursor-pointer"
                              >
                                Cancel
                              </button>
                            ) : (
                              <span className={`text-right ${ord.status === 'FILLED' ? 'text-emerald-400' : 'text-slate-400'}`}>
                                {ord.status}
                              </span>
                            )}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                )
              )}

              {activeBottomTab === 'history' && (
                trades.length === 0 ? (
                  <div className="text-center py-6 text-slate-500 text-xs font-mono">No trade history.</div>
                ) : (
                  <table className="w-full text-xs font-mono text-left">
                    <thead>
                      <tr className="text-slate-500 border-b border-slate-800 pb-2">
                        <th className="pb-2 text-left">Symbol</th>
                        <th className="pb-2 text-left">Side</th>
                        <th className="pb-2 text-right">Qty</th>
                        <th className="pb-2 text-right">Net P&L</th>
                        <th className="pb-2 text-right">Action</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-800/60">
                      {trades.map(trd => (
                        <tr key={trd.id} className="hover:bg-slate-900/40">
                          <td className="py-2 font-bold text-white text-left">{trd.symbol}</td>
                          <td className="py-2 font-bold text-left">{trd.side}</td>
                          <td className="py-2 text-right tabular-nums">{trd.quantity}</td>
                          <td className={`py-2 text-right font-bold tabular-nums ${trd.pnl >= 0 ? 'text-trade-green' : 'text-trade-red'}`}>
                            {trd.pnl >= 0 ? '+' : ''}₹{trd.pnl.toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                          </td>
                          <td className="py-2 text-right">
                            <button
                              onClick={() => onOpenJournalModal && onOpenJournalModal(trd.id)}
                              className="text-slate-300 hover:text-white underline text-xs"
                            >
                              Log
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                )
              )}
            </div>
          </div>
        </div>

        {/* Order Ticket 280px Right Drawer (Slide overlay) */}
        {isTicketDrawerOpen && (
          <div className="fixed inset-y-0 right-0 w-80 bg-background-card border-l border-slate-800 z-50 flex flex-col p-3.5 animate-fadeIn">
            <div className="flex justify-between items-center pb-2 border-b border-slate-800 mb-3">
              <span className="font-mono font-bold text-xs text-white">Order Ticket</span>
              <button onClick={() => setIsTicketDrawerOpen(false)} className="text-slate-400 hover:text-white">
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="flex-1 overflow-y-auto">
              {renderOrderTicketForm()}
            </div>
          </div>
        )}

        <OrderConfirmationModal
          isOpen={isConfirmModalOpen}
          orderData={{
            symbol: selectedStock.symbol,
            side: orderSide,
            type: orderType,
            quantity,
            price: effectiveEntry,
            stopLoss,
            targetPrice,
            maxRiskRupees,
            potentialRewardRupees,
            riskRewardRatio,
            estimatedFees,
            estimatedSlippage,
            riskPercentOfAccount
          }}
          onConfirm={handleConfirmOrder}
          onCancel={() => setIsConfirmModalOpen(false)}
        />
        <PreTradeChecklistModal
          isOpen={isPreTradeModalOpen}
          onClose={() => setIsPreTradeModalOpen(false)}
          currentStockPrice={selectedStock.lastPrice}
          onPlanConfirmed={(plan) => store.savePreTradePlan(plan)}
        />
        <MarketDepthModal
          isOpen={isDepthModalOpen}
          symbol={selectedStock.symbol}
          lastPrice={selectedStock.lastPrice}
          onClose={() => setIsDepthModalOpen(false)}
        />
        <OptionChainModal
          isOpen={isOptionChainModalOpen}
          symbol={selectedStock.symbol}
          lastPrice={selectedStock.lastPrice}
          onClose={() => setIsOptionChainModalOpen(false)}
          onSelectOption={(strike, optType, price) => {
            setIsOptionChainModalOpen(false);
            setLimitPrice(price);
            setOrderSide('BUY');
            setIsConfirmModalOpen(true);
          }}
        />
        <ChartAIExplainer
          isOpen={isAIExplainerOpen}
          symbol={selectedStock.symbol}
          timeframe={timeframe}
          candles={currentCandles}
          onClose={() => setIsAIExplainerOpen(false)}
        />
        <TerminologyModal
          isOpen={isTerminologyModalOpen}
          onClose={() => setIsTerminologyModalOpen(false)}
        />
      </div>
    );
  }

  // =========================================================================
  // 4. DESKTOP LAYOUT (XL: 1024–1279, 2XL: 1280–1439, 3XL: 1440+, UW: 1920+)
  // =========================================================================
  const watchlistColWidth = is2XL ? 'w-[260px]' : 'w-[280px]';
  const ticketColWidth = isXL ? 'w-[280px]' : is2XL ? 'w-[300px]' : 'w-[320px]';

  return (
    <div className="w-full max-w-[1920px] mx-auto px-2 sm:px-4 py-3 space-y-3 font-sans select-none overflow-x-hidden">
      {/* Top Bar: Mode Switcher, Replay & Balances */}
      <div className="flex flex-wrap items-center justify-between px-4 py-2.5 bg-slate-900/90 border border-slate-800/80 rounded-2xl text-xs font-mono gap-3 shadow-md">
        <div className="flex items-center space-x-3">
          <div className="flex items-center space-x-2 text-amber-400 font-bold tracking-wide">
            <ShieldAlert className="w-4 h-4 flex-shrink-0" />
            <span>PAPER TRADING TERMINAL</span>
          </div>

          <div className="flex items-center bg-slate-950 p-1 rounded-xl border border-slate-800">
            <button
              onClick={() => store.setMarketMode('LIVE_PAPER')}
              className={`px-3 py-1 rounded-lg text-[11px] font-semibold transition ${
                store.marketMode === 'LIVE_PAPER'
                  ? 'bg-emerald-500 text-slate-950 font-bold shadow-sm'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              LIVE PAPER
            </button>
            <button
              onClick={() => store.setMarketMode('HISTORICAL_REPLAY')}
              className={`px-3 py-1 rounded-lg text-[11px] font-semibold transition ${
                store.marketMode === 'HISTORICAL_REPLAY'
                  ? 'bg-purple-600 text-white font-bold shadow-sm'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              HISTORICAL REPLAY
            </button>
          </div>
        </div>

        {/* Replay Controls */}
        {store.marketMode === 'HISTORICAL_REPLAY' && (
          <div className="flex items-center space-x-2 bg-slate-950 px-3 py-1 rounded-xl border border-purple-500/30 text-purple-300">
            <span className="text-[11px] hidden sm:inline font-bold">REPLAY:</span>
            <button
              onClick={() => store.toggleReplayPlay()}
              className="p-1 rounded-lg bg-purple-500/20 hover:bg-purple-500/40 text-white transition btn-terminal"
              title={store.isReplayPlaying ? 'Pause' : 'Play'}
            >
              {store.isReplayPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
            </button>
            <button
              onClick={() => store.stepReplayCandle()}
              className="px-2 py-0.5 rounded-lg bg-slate-800 hover:bg-slate-750 text-xs font-bold text-slate-200 btn-terminal"
              title="Step Next Candle"
            >
              {t('action_stepCandle', 'Step +1')}
            </button>
            <div className="flex items-center space-x-1 text-[10px]">
              {([1, 2, 5] as const).map((spd) => (
                <button
                  key={spd}
                  onClick={() => store.setReplaySpeed(spd)}
                  className={`px-1.5 py-0.5 rounded-md ${
                    store.replaySpeed === spd ? 'bg-purple-600 text-white' : 'text-slate-400 hover:text-white'
                  }`}
                >
                  {spd}x
                </button>
              ))}
            </div>
            <button
              onClick={() => store.resetReplay()}
              className="p-1 rounded-lg hover:bg-slate-800 text-slate-400 hover:text-white btn-terminal"
              title="Reset Replay"
            >
              <RotateCcw className="w-3.5 h-3.5" />
            </button>
          </div>
        )}

        <div className="flex items-center space-x-2.5 text-slate-300">
          <div className="flex items-center space-x-1.5 px-3 py-1 rounded-xl bg-slate-950/80 border border-slate-800">
            <span className="text-slate-400 text-[11px]">Available:</span>
            <strong className="text-white tabular-nums font-bold">₹{account.availableCash.toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</strong>
          </div>
          <div className="flex items-center space-x-1.5 px-3 py-1 rounded-xl bg-emerald-950/40 border border-emerald-500/30">
            <span className="text-emerald-400/80 text-[11px]">Portfolio:</span>
            <strong className="text-emerald-400 tabular-nums font-bold">₹{account.portfolioValue.toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</strong>
          </div>
          <button
            onClick={async () => {
              if (window.confirm("Reset your paper account to ₹100,000? All paper trades, positions and performance history will be cleared.")) {
                const success = await store.resetPaperAccount();
                if (success) {
                  setOrderNotice('Paper account successfully reset to ₹100,000 starting virtual capital.');
                } else {
                  setOrderNotice('Failed to reset paper account. Please try again.');
                }
              }
            }}
            className="text-[11px] text-slate-400 hover:text-amber-400 flex items-center space-x-1 py-1.5 px-2.5 rounded-xl bg-slate-800/80 hover:bg-slate-750 transition border border-slate-700/60 cursor-pointer"
            title="Reset Paper Account to ₹100,000"
          >
            <RotateCcw className="w-3 h-3" />
            <span>{t('action_reset', 'Reset')}</span>
          </button>
        </div>
      </div>

      {/* Simulator Alerts */}
      {store.simNotification && (
        <div className="p-2.5 bg-slate-900 border border-slate-800 rounded-sm text-xs font-mono text-slate-200 flex items-center justify-between animate-fadeIn">
          <div className="flex items-center space-x-2">
            <span className="w-2 h-2 rounded-full bg-amber-400" />
            <strong className="text-amber-400">[SIMULATOR ALERT]</strong>
            <span>{store.simNotification}</span>
          </div>
          <button onClick={() => store.clearSimNotification()} className="p-1 rounded-xs text-slate-400 hover:text-white">
            <X className="w-4 h-4" />
          </button>
        </div>
      )}

      {orderNotice && (
        <div className="p-2.5 bg-emerald-500/15 border border-emerald-500/40 rounded-sm text-xs font-mono text-emerald-300 flex items-center justify-between animate-fadeIn">
          <div className="flex items-center space-x-2">
            <CheckCircle2 className="w-4 h-4 text-trade-green flex-shrink-0" />
            <span>{orderNotice}</span>
          </div>
          <button onClick={() => setOrderNotice(null)} className="text-slate-400 hover:text-white">
            <X className="w-4 h-4" />
          </button>
        </div>
      )}

      {/* Active Asset Selector Hero & Quick Switcher Strip */}
      <TerminalAssetSelector
        instruments={store.instruments}
        selectedSymbol={selectedStock.symbol}
        onSelectSymbol={handleStockSelect}
      />

      {/* Main Terminal Flex Row: Watchlist | Chart | Ticket */}
      <div className="flex items-start space-x-3 w-full">
        {/* 1. Left Watchlist Column (or Drawer button if collapsed by tight XL) */}
        {isWatchlistCollapsedByXL ? (
          <div className="flex-shrink-0">
            <button
              onClick={() => setIsWatchlistDrawerOpen(!isWatchlistDrawerOpen)}
              className="px-3 py-2 bg-slate-900 border border-slate-800 rounded-sm text-xs font-mono font-bold text-slate-300 hover:text-white flex items-center space-x-2 btn-terminal"
            >
              <List className="w-4 h-4 text-slate-400" />
              <span>Instruments ({store.instruments.length})</span>
            </button>
            {/* Overlay Drawer when opened in XL */}
            {isWatchlistDrawerOpen && (
              <div className="fixed inset-y-0 left-0 w-72 bg-background-card border-r border-slate-800 z-50 p-3.5 flex flex-col">
                <div className="flex justify-between items-center pb-2 border-b border-slate-800">
                  <span className="font-bold font-mono text-xs text-white">Instruments</span>
                  <button onClick={() => setIsWatchlistDrawerOpen(false)} className="text-slate-400 hover:text-white">
                    <X className="w-4 h-4" />
                  </button>
                </div>
                <div className="divide-y divide-slate-800/80 overflow-y-auto flex-1 mt-2">
                  {store.instruments.map(stock => (
                    <div
                      key={stock.symbol}
                      onClick={() => {
                        handleStockSelect(stock);
                        setIsWatchlistDrawerOpen(false);
                      }}
                      className={`p-2.5 cursor-pointer rounded-sm flex items-center justify-between transition ${
                        selectedStock.symbol === stock.symbol ? 'bg-slate-800 border-l-2 border-slate-400' : 'hover:bg-slate-900/60'
                      }`}
                    >
                      <div>
                        <span className="text-xs font-bold font-mono text-white block">{stock.symbol}</span>
                        <span className="text-[10px] text-slate-400">{stock.name}</span>
                      </div>
                      <div className="text-right font-mono">
                        <span className="text-xs font-bold text-white block tabular-nums">
                          ₹{stock.lastPrice.toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                        </span>
                        <span className={`text-[10px] tabular-nums font-semibold ${stock.change >= 0 ? 'text-trade-green' : 'text-trade-red'}`}>
                          {stock.change >= 0 ? '+' : ''}{stock.changePercent.toFixed(2)}%
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        ) : (
          <div className={`${watchlistColWidth} flex-shrink-0 bg-background-card border border-slate-800 rounded-sm overflow-hidden flex flex-col h-[640px]`}>
            <div className="p-3 bg-slate-900 border-b border-slate-800 flex items-center justify-between">
              <span className="text-xs font-mono font-bold text-slate-200 uppercase tracking-wider">
                Instruments ({store.instruments.length})
              </span>
              <span className="text-[10px] text-slate-400 font-mono">NSE Live</span>
            </div>

            <div className="divide-y divide-slate-800/60 overflow-y-auto flex-1">
              {store.instruments.map((stock) => {
                const isSelected = selectedStock.symbol === stock.symbol;
                const isPositive = stock.change >= 0;

                return (
                  <div
                    key={stock.symbol}
                    onClick={() => handleStockSelect(stock)}
                    className={`p-2.5 cursor-pointer transition flex items-center justify-between ${
                      isSelected ? 'bg-slate-850 border-l-2 border-slate-400' : 'hover:bg-slate-900/60'
                    }`}
                  >
                    <div>
                      <div className="flex items-center space-x-1.5">
                        <span className="font-bold text-xs font-mono text-slate-100">{stock.symbol}</span>
                        <span className="text-[10px] text-slate-500">{stock.lotSize}x</span>
                      </div>
                      <div className="text-[10px] text-slate-400 truncate max-w-[110px]">{stock.name}</div>
                    </div>

                    <div className="text-right font-mono">
                      <div className="text-xs font-bold text-slate-100 tabular-nums">
                        ₹{stock.lastPrice.toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                      </div>
                      <div className={`text-[10px] tabular-nums flex items-center justify-end space-x-0.5 ${
                        isPositive ? 'text-trade-green' : 'text-trade-red'
                      }`}>
                        {isPositive ? <ArrowUpRight className="w-3 h-3" /> : <ArrowDownRight className="w-3 h-3" />}
                        <span>{isPositive ? '+' : ''}{stock.changePercent.toFixed(2)}%</span>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* 2. Center Chart Area (Receives flexible remaining width) */}
        <div className="flex-1 min-w-0 flex flex-col space-y-2">
          <ChartToolbar
            timeframe={timeframe}
            onTimeframeChange={(tf) => setTimeframe(tf)}
            onOpenMarketDepth={() => setIsDepthModalOpen(true)}
            onOpenOptionChain={() => setIsOptionChainModalOpen(true)}
            onOpenAIExplainer={() => setIsAIExplainerOpen(true)}
            onOpenTerminologyGuide={() => setIsTerminologyModalOpen(true)}
          />

          <MultiChartGrid
            primarySymbol={selectedStock.symbol}
            timeframe={timeframe}
            chartHeight={responsiveChartHeight}
            entryLine={effectiveEntry}
            stopLine={stopLoss}
            targetLine={targetPrice}
            onPriceSelect={(p) => setLimitPrice(p)}
            onTimeframeChange={(tf) => setTimeframe(tf)}
            onQuickBuy={() => {
              handleSideChange('BUY');
              setIsConfirmModalOpen(true);
            }}
            onQuickSell={() => {
              handleSideChange('SELL');
              setIsConfirmModalOpen(true);
            }}
            onClosePosition={handleClosePosition}
          />
        </div>

        {/* 3. Right Order Ticket Column */}
        <div className={`${ticketColWidth} flex-shrink-0 bg-slate-900/90 border border-slate-800/80 rounded-2xl p-4 flex flex-col justify-between h-[640px] overflow-y-auto shadow-md`}>
          {renderOrderTicketForm()}
        </div>
      </div>

      {/* 4. Bottom Tabbed Panel (Blotter) */}
      <div className="bg-slate-900/90 border border-slate-800/80 rounded-2xl overflow-hidden shadow-md">
        <div className="flex items-center space-x-1.5 bg-slate-950 px-3 py-2 border-b border-slate-800/80 text-xs font-mono overflow-x-auto">
          {[
            { id: 'positions', label: `${t('terminal_positions', 'Positions')} (${positions.length})` },
            { id: 'orders', label: `${t('terminal_orders', 'Orders')} (${orders.length})` },
            { id: 'history', label: `${t('dashboard_recentTrades', 'Trade History')} (${trades.length})` },
            { id: 'pnl', label: t('analytics_overview', 'Portfolio Analytics') },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveBottomTab(tab.id as any)}
              className={`px-3.5 py-1.5 rounded-lg whitespace-nowrap transition font-medium ${
                activeBottomTab === tab.id
                  ? 'bg-slate-800 text-white font-bold shadow-sm border border-slate-700/60'
                  : 'text-slate-400 hover:text-slate-200 hover:bg-slate-900'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <div className="p-3 overflow-x-auto">
          {activeBottomTab === 'positions' && (
            positions.length === 0 ? (
              <div className="text-center py-6 text-slate-500 text-xs font-mono">
                No positions — BUY to open
              </div>
            ) : (
              <table className="w-full text-xs font-mono text-left">
                <thead>
                  <tr className="text-slate-500 border-b border-slate-800 pb-2">
                    <th className="pb-2 text-left">{t('terminal_colSymbol', 'Symbol')}</th>
                    <th className="pb-2 text-left">{t('terminal_colSide', 'Side')}</th>
                    <th className="pb-2 text-right">{t('terminal_colQty', 'Qty')}</th>
                    <th className="pb-2 text-right">{t('terminal_colEntry', 'Avg Price')}</th>
                    <th className="pb-2 text-right">{t('terminal_colCurrent', 'Current')}</th>
                    <th className="pb-2 text-right">{t('practice_stopLoss', 'SL')} / {t('practice_target', 'Target')}</th>
                    <th className="pb-2 text-right">{t('terminal_colPnL', 'Unrealized P&L')}</th>
                    <th className="pb-2 text-right">{t('markets_colAction', 'Action')}</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-800/60">
                  {positions.map((pos) => {
                    const isProfitable = pos.unrealizedPnL >= 0;
                    return (
                      <tr key={pos.id} className="hover:bg-slate-900/40">
                        <td className="py-2 font-bold text-slate-100 text-left">{pos.symbol}</td>
                        <td className="py-2 text-left">
                          <span className={`px-1.5 py-0.5 rounded-xs text-[10px] font-bold ${
                            pos.side === 'BUY' ? 'bg-emerald-500/20 text-emerald-400' : 'bg-rose-500/20 text-rose-400'
                          }`}>
                            {pos.side}
                          </span>
                        </td>
                        <td className="py-2 text-right tabular-nums">{pos.quantity}</td>
                        <td className="py-2 text-right tabular-nums">₹{pos.averagePrice.toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</td>
                        <td className="py-2 text-right text-slate-100 font-bold tabular-nums">₹{pos.currentPrice.toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</td>
                        <td className="py-2 text-right text-slate-400 tabular-nums">
                          {pos.stopLoss ? `₹${pos.stopLoss.toLocaleString('en-IN')}` : '—'} / {pos.targetPrice ? `₹${pos.targetPrice.toLocaleString('en-IN')}` : '—'}
                        </td>
                        <td className={`py-2 text-right font-bold tabular-nums ${isProfitable ? 'text-trade-green' : 'text-trade-red'}`}>
                          {isProfitable ? '+' : ''}₹{pos.unrealizedPnL.toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })} ({pos.roi.toFixed(2)}%)
                        </td>
                        <td className="py-2 text-right">
                          <button
                            onClick={() => handleClosePosition(pos.id)}
                            className="px-2 py-0.5 rounded-sm bg-slate-800 hover:bg-slate-750 text-rose-400 hover:text-rose-300 border border-slate-700 text-[11px] btn-terminal"
                          >
                            {t('terminal_closePosition', 'Close')}
                          </button>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            )
          )}

          {activeBottomTab === 'orders' && (
            orders.length === 0 ? (
              <div className="text-center py-6 text-slate-500 text-xs font-mono">
                {t('terminal_noOrders', 'No orders placed in this session.')}
              </div>
            ) : (
              <table className="w-full text-xs font-mono text-left">
                <thead>
                  <tr className="text-slate-500 border-b border-slate-800 pb-2">
                    <th className="pb-2 text-left">Time</th>
                    <th className="pb-2 text-left">{t('terminal_colSymbol', 'Symbol')}</th>
                    <th className="pb-2 text-left">{t('terminal_colSide', 'Side')}</th>
                    <th className="pb-2 text-left">{t('practice_orderType', 'Type')}</th>
                    <th className="pb-2 text-right">{t('terminal_colQty', 'Qty')}</th>
                    <th className="pb-2 text-right">{t('markets_colPrice', 'Price')}</th>
                    <th className="pb-2 text-right">Fees</th>
                    <th className="pb-2 text-right">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-800/60">
                  {orders.map((ord) => (
                    <tr key={ord.id} className="hover:bg-slate-900/40">
                      <td className="py-2 text-slate-400 text-left">{ord.timestamp}</td>
                      <td className="py-2 font-bold text-slate-100 text-left">{ord.symbol}</td>
                      <td className="py-2 text-left">
                        <span className={`px-1.5 py-0.5 rounded-xs text-[10px] font-bold ${
                          ord.side === 'BUY' ? 'bg-emerald-500/20 text-emerald-400' : 'bg-rose-500/20 text-rose-400'
                        }`}>
                          {ord.side}
                        </span>
                      </td>
                      <td className="py-2 text-left text-slate-300">{ord.type}</td>
                      <td className="py-2 text-right tabular-nums">{ord.quantity}</td>
                      <td className="py-2 text-right text-slate-100 tabular-nums">₹{ord.price.toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</td>
                      <td className="py-2 text-right text-slate-400 tabular-nums">₹{ord.estimatedFees.toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</td>
                      <td className="py-2 text-right">
                        {ord.status === 'PENDING' ? (
                          <button
                            type="button"
                            onClick={() => store.cancelOrder(ord.id)}
                            className="px-2 py-0.5 rounded text-[10px] bg-rose-500/20 text-rose-400 hover:bg-rose-500/40 border border-rose-500/30 font-bold transition cursor-pointer"
                          >
                            Cancel
                          </button>
                        ) : (
                          <span className={`px-1.5 py-0.5 rounded-xs text-[10px] border ${
                            ord.status === 'FILLED'
                              ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20'
                              : 'bg-slate-800 text-slate-400 border-slate-700'
                          }`}>
                            {ord.status}
                          </span>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )
          )}

          {activeBottomTab === 'history' && (
            trades.length === 0 ? (
              <div className="text-center py-6 text-slate-500 text-xs font-mono">
                No closed trades yet.
              </div>
            ) : (
              <table className="w-full text-xs font-mono text-left">
                <thead>
                  <tr className="text-slate-500 border-b border-slate-800 pb-2">
                    <th className="pb-2 text-left">Symbol</th>
                    <th className="pb-2 text-left">Side</th>
                    <th className="pb-2 text-right">Qty</th>
                    <th className="pb-2 text-right">Entry</th>
                    <th className="pb-2 text-right">Exit</th>
                    <th className="pb-2 text-right">Net P&L</th>
                    <th className="pb-2 text-right">ROI</th>
                    <th className="pb-2 text-right">Journal</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-800/60">
                  {trades.map((trd) => {
                    const isProfitable = trd.pnl >= 0;
                    return (
                      <tr key={trd.id} className="hover:bg-slate-900/40">
                        <td className="py-2 font-bold text-slate-100 text-left">{trd.symbol}</td>
                        <td className="py-2 font-bold text-xs text-left">{trd.side}</td>
                        <td className="py-2 text-right tabular-nums">{trd.quantity}</td>
                        <td className="py-2 text-right text-slate-300 tabular-nums">₹{trd.entryPrice.toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</td>
                        <td className="py-2 text-right text-slate-300 tabular-nums">₹{trd.exitPrice.toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</td>
                        <td className={`py-2 text-right font-bold tabular-nums ${isProfitable ? 'text-trade-green' : 'text-trade-red'}`}>
                          {isProfitable ? '+' : ''}₹{trd.pnl.toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                        </td>
                        <td className={`py-2 text-right font-bold tabular-nums ${isProfitable ? 'text-trade-green' : 'text-trade-red'}`}>
                          {trd.roi.toFixed(2)}%
                        </td>
                        <td className="py-2 text-right">
                          <button
                            onClick={() => onOpenJournalModal && onOpenJournalModal(trd.id)}
                            className="text-slate-300 hover:text-white underline text-xs flex items-center justify-end space-x-1 ml-auto btn-terminal"
                          >
                            <FileText className="w-3.5 h-3.5" />
                            <span>Log</span>
                          </button>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            )
          )}

          {activeBottomTab === 'pnl' && (
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 font-mono text-xs">
              <div className="bg-slate-900/80 p-3 rounded-sm border border-slate-800">
                <span className="text-slate-500 block mb-1">Total Realized P&L:</span>
                <span className={`text-base font-bold tabular-nums ${account.realizedPnL >= 0 ? 'text-trade-green' : 'text-trade-red'}`}>
                  {account.realizedPnL >= 0 ? '+' : ''}₹{account.realizedPnL.toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                </span>
              </div>
              <div className="bg-slate-900/80 p-3 rounded-sm border border-slate-800">
                <span className="text-slate-500 block mb-1">Total Unrealized P&L:</span>
                <span className={`text-base font-bold tabular-nums ${account.unrealizedPnL >= 0 ? 'text-trade-green' : 'text-trade-red'}`}>
                  {account.unrealizedPnL >= 0 ? '+' : ''}₹{account.unrealizedPnL.toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                </span>
              </div>
              <div className="bg-slate-900/80 p-3 rounded-sm border border-slate-800">
                <span className="text-slate-500 block mb-1">Simulated Win Rate:</span>
                <span className="text-base font-bold text-slate-100 tabular-nums">
                  {account.winRate}% ({account.totalTrades} Trades)
                </span>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Confirmation & Modals */}
      <OrderConfirmationModal
        isOpen={isConfirmModalOpen}
        orderData={{
          symbol: selectedStock.symbol,
          side: orderSide,
          type: orderType,
          quantity,
          price: effectiveEntry,
          stopLoss,
          targetPrice,
          maxRiskRupees,
          potentialRewardRupees,
          riskRewardRatio,
          estimatedFees,
          estimatedSlippage,
          riskPercentOfAccount
        }}
        onConfirm={handleConfirmOrder}
        onCancel={() => setIsConfirmModalOpen(false)}
      />

      <PreTradeChecklistModal
        isOpen={isPreTradeModalOpen}
        onClose={() => setIsPreTradeModalOpen(false)}
        currentStockPrice={selectedStock.lastPrice}
        onPlanConfirmed={(plan) => store.savePreTradePlan(plan)}
      />

      <MarketDepthModal
        isOpen={isDepthModalOpen}
        symbol={selectedStock.symbol}
        lastPrice={selectedStock.lastPrice}
        onClose={() => setIsDepthModalOpen(false)}
      />

      <OptionChainModal
        isOpen={isOptionChainModalOpen}
        symbol={selectedStock.symbol}
        lastPrice={selectedStock.lastPrice}
        onClose={() => setIsOptionChainModalOpen(false)}
        onSelectOption={(strike, optType, price) => {
          setIsOptionChainModalOpen(false);
          setLimitPrice(price);
          setOrderSide('BUY');
          setIsConfirmModalOpen(true);
        }}
      />

      <ChartAIExplainer
        isOpen={isAIExplainerOpen}
        symbol={selectedStock.symbol}
        timeframe={timeframe}
        candles={currentCandles}
        onClose={() => setIsAIExplainerOpen(false)}
      />

      <TerminologyModal
        isOpen={isTerminologyModalOpen}
        onClose={() => setIsTerminologyModalOpen(false)}
      />
    </div>
  );
};

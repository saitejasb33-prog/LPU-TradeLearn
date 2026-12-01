import React, { useState, useEffect, useRef, useMemo, useCallback } from 'react';
import {
  Play,
  Pause,
  RotateCcw,
  ChevronRight,
  Shield,
  Target,
  Award,
  Sparkles,
  Shuffle,
  Activity,
  BarChart2,
  X,
  Crosshair,
  ZoomIn,
  ZoomOut,
  Compass,
  CheckCircle2,
  Sliders,
  HelpCircle,
  TrendingUp,
  TrendingDown,
  RefreshCw,
  Wallet,
  AlertTriangle
} from 'lucide-react';
import { useTradeStore, validateSlTpLevels } from '../../store/tradeStore';
import {
  LivePracticeScenario,
  PracticeDifficulty,
  PracticeTimeframe,
  SimulationSpeed,
  MarketBehavior,
  CustomTrendBias,
  CustomVolatility,
  CustomRegimeType,
  CustomBehaviorSettings,
  SwingMarker,
  PracticeTrade,
  generateScenarioEnvironment,
  generateNextPriceTick,
  aggregatePracticeTimeframe,
  startNewCandle,
  findLatestSwingsToCompare,
  CompareSwingResult,
  PracticeInstrumentConfig,
  PRACTICE_INSTRUMENTS,
  generateRandomStartingPrice,
  createPracticeSession
} from '../../data/liveMarketSimulator';
import { Candle } from '../../types';
import { useAppPreferences, useTranslation } from '../../context/ThemeLanguageContext';

export const LiveTradingPracticeView: React.FC = () => {
  const { theme } = useAppPreferences();
  const { t } = useTranslation();

  // Selected Practice Instrument (PRD V39 Section 3)
  const [selectedInstrument, setSelectedInstrument] = useState<PracticeInstrumentConfig>(PRACTICE_INSTRUMENTS[0]);

  // Scenario, difficulty, timeframe & seed
  const [scenario, setScenario] = useState<LivePracticeScenario>('RANDOM');
  const [difficulty, setDifficulty] = useState<PracticeDifficulty>('MEDIUM');
  const [timeframe, setTimeframe] = useState<PracticeTimeframe>('5m');
  const [seed, setSeed] = useState<number>(() => Math.floor(Math.random() * 900000) + 100000);

  // User-Controlled Market Behavior (PRD V15.0 Section 5)
  const [marketBehavior, setMarketBehavior] = useState<MarketBehavior>('RANDOM');
  const [customSettings, setCustomSettings] = useState<CustomBehaviorSettings>({
    trendBias: 'UP',
    volatility: 'MEDIUM',
    regimeType: 'TRENDING'
  });

  // Playback state
  const [isPlaying, setIsPlaying] = useState<boolean>(true);
  const [playbackSpeed, setPlaybackSpeed] = useState<SimulationSpeed>(1);

  // Authoritative Market State (PRD V15.0 & V39) — Dynamic Random Starting Price
  const initialPriceCalc = useMemo(() => generateRandomStartingPrice(PRACTICE_INSTRUMENTS[0]), []);
  const [currentPrice, setCurrentPrice] = useState<number>(initialPriceCalc);
  const [previousPrice, setPreviousPrice] = useState<number>(initialPriceCalc);
  const [priceMovement, setPriceMovement] = useState<number>(0.0);
  const [tickNumber, setTickNumber] = useState<number>(0);
  const [sessionInitialPrice, setSessionInitialPrice] = useState<number>(initialPriceCalc);
  const [last10Prices, setLast10Prices] = useState<number[]>([initialPriceCalc]);

  // Multi-Timeframe Candle State
  const [candles, setCandles] = useState<Candle[]>([]); // Historical aggregated candles
  const [currentCandle, setCurrentCandle] = useState<Candle | null>(null); // Forming active candle
  const [swings, setSwings] = useState<SwingMarker[]>([]);

  // Chart Viewport State: Zoom, Pan, Crosshair (PRD V13.0 & V15.0)
  const [visibleCandleCount, setVisibleCandleCount] = useState<number>(35); // Zoom level: 12 to 120
  const [panOffset, setPanOffset] = useState<number>(0); // Pan: 0 = latest, >0 = viewing history
  const [isCrosshairActive, setIsCrosshairActive] = useState<boolean>(true);
  const [hoveredCandle, setHoveredCandle] = useState<{ candle: Candle; x: number; y: number; price: number } | null>(null);

  // Interactive AI Coach State (PRD V14 & V15)
  const [aiCoachMode, setAiCoachMode] = useState<'IDLE' | 'QUESTION_ACTIVE' | 'FEEDBACK_SUCCESS' | 'FEEDBACK_ERROR'>('IDLE');
  const [comparedSwings, setComparedSwings] = useState<CompareSwingResult | null>(null);
  const [userAnswer, setUserAnswer] = useState<string | null>(null);
  const [aiFeedbackText, setAiFeedbackText] = useState<string>('');

  // Interactive Structure Tools state
  const [isMarkSwingActive, setIsMarkSwingActive] = useState<boolean>(false);
  const [selectedCandleForMark, setSelectedCandleForMark] = useState<{ index: number; candle: Candle } | null>(null);

  // Authoritative Trade Store (PRD V16.0)
  const store = useTradeStore();
  const [isResetConfirmModalOpen, setIsResetConfirmModalOpen] = useState<boolean>(false);

  // Virtual Trading state (PRD Section 8, 9, 10 & V16.0)
  const [orderQuantity, setOrderQuantity] = useState<number>(50);
  const [activeTrade, setActiveTrade] = useState<PracticeTrade | null>(null);
  const [tradeNotice, setTradeNotice] = useState<string | null>(null);

  // Custom SL / TP inputs
  const [inputSL, setInputSL] = useState<string>('');
  const [inputTP, setInputTP] = useState<string>('');

  // Stable Simulation Stream Refs (PRD V15.0 Section 16 & 17)
  const base1mCandlesRef = useRef<Candle[]>([]);
  const current1mCandleRef = useRef<Candle | null>(null);
  const currentPriceRef = useRef<number>(initialPriceCalc);
  const previousPriceRef = useRef<number>(initialPriceCalc);
  const activeTradeRef = useRef<PracticeTrade | null>(null);
  const tickCountRef = useRef<number>(0);
  const stepCountRef = useRef<number>(0);
  const totalTickRef = useRef<number>(0);

  // Pan dragging refs
  const isDraggingRef = useRef<boolean>(false);
  const dragStartXRef = useRef<number>(0);
  const dragStartPanRef = useRef<number>(0);
  const chartContainerRef = useRef<HTMLDivElement>(null);

  // Market Behavior & Range Refs (PRD V14 & V15)
  const marketBehaviorRef = useRef<MarketBehavior>('RANDOM');
  const customSettingsRef = useRef<CustomBehaviorSettings>(customSettings);
  const rangeCenterRef = useRef<number>(initialPriceCalc);
  const timeframeRef = useRef<PracticeTimeframe>('5m');

  // Sync refs with state & store
  useEffect(() => {
    currentPriceRef.current = currentPrice;
  }, [currentPrice]);

  useEffect(() => {
    activeTradeRef.current = activeTrade;
  }, [activeTrade]);

  // Sync active position from store on mount or position updates
  useEffect(() => {
    const existing = store.positions.find(p => p.symbol.includes('PRACTICE') || p.symbol.includes('NIFTY'));
    if (existing) {
      const pt: PracticeTrade = {
        id: existing.id,
        tradeNumber: store.trades.length + 1,
        side: existing.side,
        quantity: existing.quantity,
        entryPrice: existing.averagePrice,
        stopLoss: existing.stopLoss,
        takeProfit: existing.targetPrice,
        status: 'OPEN',
        scenario: 'UPTREND',
        entryTime: existing.timestamp
      };
      setActiveTrade(pt);
      activeTradeRef.current = pt;
      if (existing.stopLoss) setInputSL(existing.stopLoss.toFixed(2));
      if (existing.targetPrice) setInputTP(existing.targetPrice.toFixed(2));
    } else if (activeTradeRef.current) {
      setActiveTrade(null);
      activeTradeRef.current = null;
    }
  }, [store.positions]);

  useEffect(() => {
    marketBehaviorRef.current = marketBehavior;
  }, [marketBehavior]);

  useEffect(() => {
    customSettingsRef.current = customSettings;
  }, [customSettings]);

  useEffect(() => {
    timeframeRef.current = timeframe;
  }, [timeframe]);

  // ----------------------------------------------------
  // Re-aggregate Display Series when Timeframe Changes (PRD V13.0 Section 1-7)
  // NEVER RESETS PRICE, TRADES, OR P&L!
  // ----------------------------------------------------
  const syncDisplayCandlesForTimeframe = useCallback((tf: PracticeTimeframe) => {
    const base1m = base1mCandlesRef.current;
    if (base1m.length === 0) return;

    const full1mStream = current1mCandleRef.current ? [...base1m, current1mCandleRef.current] : base1m;
    const aggregated = aggregatePracticeTimeframe(full1mStream, tf);

    if (aggregated.length > 0) {
      const hist = aggregated.slice(0, aggregated.length - 1);
      const forming = aggregated[aggregated.length - 1];

      setCandles(hist);
      setCurrentCandle(forming);
    }
  }, []);

  // ----------------------------------------------------
  // Session Initializer: ONLY on mount or explicit Restart/Seed Click
  // ----------------------------------------------------
  const initializeSession = useCallback((
    targetSeed: number,
    targetScenario: LivePracticeScenario,
    targetInstrument: PracticeInstrumentConfig = selectedInstrument
  ) => {
    const sessionState = createPracticeSession({
      instrument: targetInstrument,
      scenario: targetScenario,
      difficulty,
      timeframe: timeframeRef.current,
      seed: targetSeed
    });

    const initialPrice = sessionState.currentPrice;
    const base1m = sessionState.base1mCandles;

    const initial1mCandle: Candle = {
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      open: initialPrice,
      high: initialPrice,
      low: initialPrice,
      close: initialPrice,
      volume: 120
    };

    base1mCandlesRef.current = base1m;
    current1mCandleRef.current = initial1mCandle;
    currentPriceRef.current = initialPrice;
    previousPriceRef.current = initialPrice;
    rangeCenterRef.current = initialPrice;
    tickCountRef.current = 0;
    stepCountRef.current = 0;
    totalTickRef.current = 0;

    setCurrentPrice(initialPrice);
    setPreviousPrice(initialPrice);
    setPriceMovement(0.0);
    setTickNumber(0);
    setLast10Prices([initialPrice]);
    setSessionInitialPrice(initialPrice);
    setSwings(sessionState.swings);
    setSelectedCandleForMark(null);
    setPanOffset(0);
    setComparedSwings(null);
    setAiCoachMode('IDLE');

    const aggregated = sessionState.candles;
    setCandles(aggregated.slice(0, aggregated.length - 1));
    setCurrentCandle(aggregated[aggregated.length - 1] || initial1mCandle);
  }, [difficulty, selectedInstrument]);

  const hasInitializedRef = useRef<boolean>(false);

  // Run on mount ONLY once
  useEffect(() => {
    if (!hasInitializedRef.current) {
      hasInitializedRef.current = true;
      initializeSession(seed, scenario, selectedInstrument);
    }
  }, [initializeSession, seed, scenario, selectedInstrument]);

  // Restart / New Session handler (PRD V39 Section 16)
  const handleRestartSession = (inst: PracticeInstrumentConfig = selectedInstrument) => {
    const newSeed = Math.floor(Math.random() * 900000) + 100000;
    setSeed(newSeed);
    initializeSession(newSeed, scenario, inst);
    setIsPlaying(true);
    setTradeNotice(`🔄 New Practice Session: ${inst.name} initialized with dynamic starting price`);
  };

  // Switch instrument handler
  const handleSelectInstrument = (inst: PracticeInstrumentConfig) => {
    setSelectedInstrument(inst);
    handleRestartSession(inst);
  };

  // Handle Timeframe change cleanly (PRD V13, V15 & V39) — NEVER resets price or restarts session!
  const handleSelectTimeframe = (tf: PracticeTimeframe) => {
    setTimeframe(tf);
    timeframeRef.current = tf;
    syncDisplayCandlesForTimeframe(tf);
  };

  // ----------------------------------------------------
  // Dynamic Live Switching of Market Behavior (PRD V15.0 Section 5 & 10)
  // Zero Price Reset, Zero Chart Reset, Smooth Transition
  // ----------------------------------------------------
  const handleSelectMarketBehavior = (newBehavior: MarketBehavior) => {
    setMarketBehavior(newBehavior);
    marketBehaviorRef.current = newBehavior;

    if (newBehavior === 'RANGE') {
      rangeCenterRef.current = currentPriceRef.current;
    }

    stepCountRef.current = 0;
    setComparedSwings(null);
    setAiCoachMode('IDLE');
    setUserAnswer(null);
  };

  // ----------------------------------------------------
  // Authoritative Live Simulation Loop (PRD V15.0 Section 1, 2, 3, 12)
  // Guarantees continuous visible movement on every single tick
  // ----------------------------------------------------
  useEffect(() => {
    if (!isPlaying) return;

    const baseInterval = 500;
    const intervalMs = Math.max(25, Math.floor(baseInterval / playbackSpeed));

    const intervalId = setInterval(() => {
      const prev = currentPriceRef.current;
      const active1m = current1mCandleRef.current;
      if (!active1m) return;

      // 1. Advance step and generate strictly non-zero next price tick
      stepCountRef.current += 1;
      tickCountRef.current += 1;
      totalTickRef.current += 1;

      const { newPrice, delta } = generateNextPriceTick(
        prev,
        'UPTREND',
        difficulty,
        stepCountRef.current,
        marketBehaviorRef.current,
        customSettingsRef.current,
        rangeCenterRef.current
      );

      // 2. Update authoritative price refs
      previousPriceRef.current = prev;
      currentPriceRef.current = newPrice;

      // 3. Update active 1m candle
      const updated1m: Candle = {
        ...active1m,
        high: Math.round(Math.max(active1m.high, newPrice) * 100) / 100,
        low: Math.round(Math.min(active1m.low, newPrice) * 100) / 100,
        close: newPrice,
        volume: (active1m.volume || 100) + Math.floor(Math.random() * 45) + 15
      };
      current1mCandleRef.current = updated1m;

      // 4. Update state consumed by UI and Chart synchronously
      setCurrentPrice(newPrice);
      setPreviousPrice(prev);
      setPriceMovement(delta);
      setTickNumber(totalTickRef.current);
      setLast10Prices(prevArr => [...prevArr.slice(-9), newPrice]);

      // 5. Update displayed forming candle
      setCurrentCandle(prevCandle => {
        if (!prevCandle) return updated1m;
        return {
          ...prevCandle,
          high: Math.round(Math.max(prevCandle.high, newPrice) * 100) / 100,
          low: Math.round(Math.min(prevCandle.low, newPrice) * 100) / 100,
          close: newPrice,
          volume: (prevCandle.volume || 100) + Math.floor(Math.random() * 45) + 15
        };
      });

      // Update live position price in authoritative store (PRD V16.0 Section 21)
      store.updateLivePracticePrice(newPrice, `${selectedInstrument.name} (PRACTICE)`);

      // 6. Evaluate Open Virtual Position SL / TP (PRD Section 8 & 9)
      const trade = activeTradeRef.current;
      if (trade && trade.status === 'OPEN') {
        let shouldClose = false;
        let exitReason: 'STOP_LOSS' | 'TAKE_PROFIT' = 'STOP_LOSS';
        let exitPrice = newPrice;

        if (trade.side === 'BUY') {
          // Long SL: triggers when price reaches or crosses SL downward (<= trade.stopLoss)
          // Long TP: triggers when price reaches or crosses TP upward (>= trade.takeProfit)
          if (trade.stopLoss && trade.stopLoss < trade.entryPrice && newPrice <= trade.stopLoss) {
            shouldClose = true;
            exitReason = 'STOP_LOSS';
            exitPrice = Math.min(trade.stopLoss, newPrice);
          } else if (trade.takeProfit && trade.takeProfit > trade.entryPrice && newPrice >= trade.takeProfit) {
            shouldClose = true;
            exitReason = 'TAKE_PROFIT';
            exitPrice = Math.max(trade.takeProfit, newPrice);
          }
        } else {
          // Short SL: triggers when price reaches or crosses SL upward (>= trade.stopLoss)
          // Short TP: triggers when price reaches or crosses TP downward (<= trade.takeProfit)
          if (trade.stopLoss && trade.stopLoss > trade.entryPrice && newPrice >= trade.stopLoss) {
            shouldClose = true;
            exitReason = 'STOP_LOSS';
            exitPrice = Math.max(trade.stopLoss, newPrice);
          } else if (trade.takeProfit && trade.takeProfit < trade.entryPrice && newPrice <= trade.takeProfit) {
            shouldClose = true;
            exitReason = 'TAKE_PROFIT';
            exitPrice = Math.min(trade.takeProfit, newPrice);
          }
        }

        if (shouldClose) {
          executeCloseTrade(exitPrice, exitReason);
        }
      }

      // 7. Check if 1m candle completed (8 ticks per 1m candle)
      const ticksPer1m = 8;
      if (tickCountRef.current >= ticksPer1m) {
        base1mCandlesRef.current = [...base1mCandlesRef.current, updated1m];

        const nextTimeStr = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
        const fresh1m = startNewCandle(updated1m, nextTimeStr);
        current1mCandleRef.current = fresh1m;
        tickCountRef.current = 0;

        syncDisplayCandlesForTimeframe(timeframeRef.current);
      }
    }, intervalMs);

    return () => clearInterval(intervalId);
  }, [isPlaying, playbackSpeed, difficulty, syncDisplayCandlesForTimeframe]);

  // Step One Candle manually (PRD Section 6)
  const handleStepOneCandle = () => {
    if (!currentPriceRef.current) return;
    let movingPrice = currentPriceRef.current;

    for (let i = 0; i < 8; i++) {
      stepCountRef.current += 1;
      totalTickRef.current += 1;
      const { newPrice } = generateNextPriceTick(
        movingPrice,
        'UPTREND',
        difficulty,
        stepCountRef.current,
        marketBehaviorRef.current,
        customSettingsRef.current,
        rangeCenterRef.current
      );
      movingPrice = newPrice;
    }

    const last1m = current1mCandleRef.current || startNewCandle({ time: '00:00', open: movingPrice, high: movingPrice, low: movingPrice, close: movingPrice, volume: 100 });
    const finished1m: Candle = {
      ...last1m,
      high: Math.round(Math.max(last1m.high, movingPrice) * 100) / 100,
      low: Math.round(Math.min(last1m.low, movingPrice) * 100) / 100,
      close: movingPrice,
      volume: (last1m.volume || 100) + 350
    };

    base1mCandlesRef.current = [...base1mCandlesRef.current, finished1m];
    current1mCandleRef.current = startNewCandle(finished1m, new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }));
    previousPriceRef.current = currentPriceRef.current;
    currentPriceRef.current = movingPrice;
    tickCountRef.current = 0;

    setCurrentPrice(movingPrice);
    setPreviousPrice(previousPriceRef.current);
    setPriceMovement(Math.round((movingPrice - previousPriceRef.current) * 100) / 100);
    setTickNumber(totalTickRef.current);
    setLast10Prices(prevArr => [...prevArr.slice(-9), movingPrice]);
    store.updateLivePracticePrice(movingPrice, `${selectedInstrument.name} (PRACTICE)`);

    syncDisplayCandlesForTimeframe(timeframe);
  };

  // ----------------------------------------------------
  // Interactive AI Coach Structure Challenge (PRD V14 Section 11-18)
  // ----------------------------------------------------
  const handleStartAiCoachChallenge = (kind?: 'HIGH' | 'LOW') => {
    setIsPlaying(false);

    const preferredKind = kind || (marketBehavior === 'DOWN_TREND' ? 'LOW' : 'HIGH');
    const result = findLatestSwingsToCompare(visibleSlice, preferredKind);

    if (result) {
      setComparedSwings(result);
      setAiCoachMode('QUESTION_ACTIVE');
      setUserAnswer(null);
      setAiFeedbackText('');
    } else {
      setAiCoachMode('FEEDBACK_ERROR');
      setAiFeedbackText('Not enough distinct swings on the visible chart yet. Press Play to let 4–6 more candles develop, then try again!');
    }
  };

  const handleAnswerStructureQuestion = (choice: 'HH' | 'HL' | 'LH' | 'LL') => {
    if (!comparedSwings) return;
    setUserAnswer(choice);

    if (choice === comparedSwings.correctAnswer) {
      setAiCoachMode('FEEDBACK_SUCCESS');
      setAiFeedbackText(`✓ Correct! ${comparedSwings.explanation}`);
    } else {
      setAiCoachMode('FEEDBACK_ERROR');
      const isHigh = comparedSwings.swingKind === 'HIGH';
      const userSelectedLow = choice === 'HL' || choice === 'LL';

      let reason = '';
      if (isHigh && userSelectedLow) {
        reason = `You selected ${choice}, but you are comparing two swing HIGHS, not lows!`;
      } else if (!isHigh && !userSelectedLow) {
        reason = `You selected ${choice}, but you are comparing two swing LOWS, not highs!`;
      } else {
        reason = `Look closely at the prices: Peak #2 (₹${comparedSwings.newPrice.toFixed(2)}) compared to Peak #1 (₹${comparedSwings.prevPrice.toFixed(2)}).`;
      }

      setAiFeedbackText(`Not quite. ${reason} The correct answer is ${comparedSwings.correctAnswer}. ${comparedSwings.explanation}`);
    }
  };

  // ----------------------------------------------------
  // Professional Zoom & Pan Handlers (PRD V13.0 Section 10-16)
  // ----------------------------------------------------
  const handleWheel = (e: React.WheelEvent<HTMLDivElement>) => {
    e.preventDefault();
    // Trackpad horizontal pan or shift+wheel
    if (Math.abs(e.deltaX) > Math.abs(e.deltaY) || e.shiftKey) {
      const delta = e.shiftKey ? e.deltaY : e.deltaX;
      const shift = Math.round(delta / 15);
      if (shift !== 0) {
        setPanOffset(prev => Math.max(0, prev - shift));
      }
      return;
    }
    const zoomDelta = e.deltaY < 0 ? -4 : 4;
    setVisibleCandleCount(prev => Math.min(110, Math.max(12, prev + zoomDelta)));
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (isMarkSwingActive) return;
    try {
      e.currentTarget.setPointerCapture?.(e.pointerId);
    } catch {}
    isDraggingRef.current = true;
    dragStartXRef.current = e.clientX;
    dragStartPanRef.current = panOffset;
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (isDraggingRef.current) {
      const deltaX = e.clientX - dragStartXRef.current;
      const candleShift = Math.round(deltaX / 15);
      const newPan = Math.max(0, dragStartPanRef.current + candleShift);
      setPanOffset(newPan);
    }

    if (isCrosshairActive && chartContainerRef.current) {
      const rect = chartContainerRef.current.getBoundingClientRect();
      const relX = e.clientX - rect.left;
      const relY = e.clientY - rect.top;

      if (visibleSlice.length > 0) {
        const idx = Math.min(visibleSlice.length - 1, Math.max(0, Math.floor((relX / rect.width) * visibleSlice.length)));
        const candle = visibleSlice[idx];
        const p = maxPrice - (relY / rect.height) * priceRange;
        setHoveredCandle({ candle, x: relX, y: relY, price: p });
      }
    }
  };

  const handlePointerUp = (e?: React.PointerEvent<HTMLDivElement>) => {
    if (e) {
      try {
        e.currentTarget.releasePointerCapture?.(e.pointerId);
      } catch {}
    }
    isDraggingRef.current = false;
  };

  const handleJumpToLatest = () => {
    setPanOffset(0);
  };

  // ----------------------------------------------------
  // Virtual Trading Execution (PRD V16.0 Authoritative Settlement)
  // ----------------------------------------------------
  const handleOpenTrade = (side: 'BUY' | 'SELL') => {
    const entry = currentPrice;
    const slDist = Math.round(entry * 0.012 * 100) / 100;
    const tpDist = Math.round(entry * 0.024 * 100) / 100;

    const stopLoss = side === 'BUY' ? Math.round((entry - slDist) * 100) / 100 : Math.round((entry + slDist) * 100) / 100;
    const takeProfit = side === 'BUY' ? Math.round((entry + tpDist) * 100) / 100 : Math.round((entry - tpDist) * 100) / 100;

    const requiredCapital = Math.round(entry * orderQuantity * 100) / 100;
    if (store.paperAccount.availableCash < requiredCapital) {
      alert(`Insufficient virtual cash! Required: ₹${requiredCapital.toFixed(2)}, Available: ₹${store.paperAccount.availableCash.toFixed(2)}`);
      return;
    }

    const pos = store.openLivePracticeTrade({
      symbol: `${selectedInstrument.name} (PRACTICE)`,
      side,
      quantity: orderQuantity,
      entryPrice: entry,
      stopLoss,
      takeProfit
    });

    if (!pos) return;

    const newTrade: PracticeTrade = {
      id: pos.id,
      tradeNumber: store.trades.length + 1,
      side,
      quantity: orderQuantity,
      entryPrice: entry,
      stopLoss,
      takeProfit,
      status: 'OPEN',
      scenario: 'UPTREND',
      entryTime: pos.timestamp
    };

    setActiveTrade(newTrade);
    activeTradeRef.current = newTrade;
    setInputSL(stopLoss.toFixed(2));
    setInputTP(takeProfit.toFixed(2));
    setTradeNotice(`⚡ ${side} Order Executed: ${orderQuantity} shares @ ₹${entry.toFixed(2)} (Virtual Cash Deducted: ₹${requiredCapital.toFixed(2)})`);
  };

  const executeCloseTrade = (exitPrice: number, reason: 'MANUAL' | 'STOP_LOSS' | 'TAKE_PROFIT') => {
    const trade = activeTradeRef.current;
    if (!trade) return;

    const closed = store.closeLivePracticeTrade(trade.id, exitPrice, reason);

    setActiveTrade(null);
    activeTradeRef.current = null;

    if (closed) {
      const isProfit = closed.pnl >= 0;
      if (reason === 'STOP_LOSS') {
        setTradeNotice(`🛑 STOP LOSS HIT at ₹${exitPrice.toFixed(2)} (${isProfit ? '+' : ''}₹${closed.pnl.toFixed(2)} settled into Virtual Cash)`);
      } else if (reason === 'TAKE_PROFIT') {
        setTradeNotice(`🎯 TAKE PROFIT HIT at ₹${exitPrice.toFixed(2)} (+₹${closed.pnl.toFixed(2)} credited to Virtual Cash)!`);
      } else {
        setTradeNotice(`✓ Trade #${closed.id.slice(-4)} Closed at ₹${exitPrice.toFixed(2)} (${isProfit ? '+' : ''}₹${closed.pnl.toFixed(2)} settled into Virtual Cash)`);
      }
    }
  };

  const handleUpdateSLTP = () => {
    if (!activeTrade) return;
    const parsedSL = !isNaN(parseFloat(inputSL)) ? parseFloat(inputSL) : activeTrade.stopLoss;
    const parsedTP = !isNaN(parseFloat(inputTP)) ? parseFloat(inputTP) : activeTrade.takeProfit;

    const validation = validateSlTpLevels(activeTrade.side, currentPrice || activeTrade.entryPrice, parsedSL, parsedTP);
    if (!validation.isValid) {
      setTradeNotice(`⚠️ ${validation.error}`);
      return;
    }

    const updated = {
      ...activeTrade,
      stopLoss: validation.sanitizedSl,
      takeProfit: validation.sanitizedTp
    };

    setActiveTrade(updated);
    activeTradeRef.current = updated;
    const res = store.updatePositionLevels(activeTrade.id, updated.stopLoss, updated.takeProfit);
    if (res && !res.success) {
      setTradeNotice(`⚠️ ${res.error}`);
    } else {
      setTradeNotice('✓ Updated Stop Loss & Take Profit levels.');
    }
  };

  // Live Unrealized P&L
  const livePnL = useMemo(() => {
    if (!activeTrade) return 0;
    const diff = activeTrade.side === 'BUY' ? currentPrice - activeTrade.entryPrice : activeTrade.entryPrice - currentPrice;
    return Math.round(diff * activeTrade.quantity * 100) / 100;
  }, [activeTrade, currentPrice]);

  const liveROI = useMemo(() => {
    if (!activeTrade) return 0;
    const diff = activeTrade.side === 'BUY' ? currentPrice - activeTrade.entryPrice : activeTrade.entryPrice - currentPrice;
    return Math.round((diff / activeTrade.entryPrice) * 10000) / 100;
  }, [activeTrade, currentPrice]);

  // Session Statistics from authoritative store (PRD V16.0 Section 24)
  const sessionStats = useMemo(() => {
    const total = store.trades.length;
    const wins = store.trades.filter(t => (t.pnl || 0) > 0);
    const losses = store.trades.filter(t => (t.pnl || 0) < 0);
    const winRate = total > 0 ? Math.round((wins.length / total) * 100) : 0;
    const totalPnL = Math.round(store.trades.reduce((acc, t) => acc + (t.pnl || 0), 0) * 100) / 100;

    return { total, wins: wins.length, losses: losses.length, winRate, totalPnL };
  }, [store.trades]);

  const priceNetChange = Math.round((currentPrice - sessionInitialPrice) * 100) / 100;
  const pricePctChange = Math.round((priceNetChange / sessionInitialPrice) * 10000) / 100;

  // ----------------------------------------------------
  // Dynamic Zoom/Pan Slice & Viewport Geometry (PRD V15.0 Coordinate Fix)
  // ----------------------------------------------------
  const allDisplayCandles = useMemo(() => {
    if (!currentCandle) return candles;
    return [...candles, currentCandle];
  }, [candles, currentCandle]);

  // Viewport Lock: When inspecting history (panOffset > 0), incoming simulation candles increment panOffset
  // so the historical inspection window remains rock-solid and does not jump or drift unexpectedly.
  const prevSimCandlesCountRef = useRef<number>(allDisplayCandles.length);
  useEffect(() => {
    const diff = allDisplayCandles.length - prevSimCandlesCountRef.current;
    if (diff > 0 && panOffset > 0) {
      setPanOffset(prev => prev + diff);
    }
    prevSimCandlesCountRef.current = allDisplayCandles.length;
  }, [allDisplayCandles.length, panOffset]);

  const visibleSlice = useMemo(() => {
    const total = allDisplayCandles.length;
    if (total === 0) return [];

    const effectivePan = Math.min(panOffset, Math.max(0, total - 5));
    const end = Math.max(1, total - effectivePan);
    const start = Math.max(0, end - visibleCandleCount);
    return allDisplayCandles.slice(start, end);
  }, [allDisplayCandles, visibleCandleCount, panOffset]);

  // Fit Y-scale to visible candles dynamically scaled to instrument price level
  const minPrice = useMemo(() => {
    if (visibleSlice.length === 0) return Math.floor(currentPrice * 0.98 * 10) / 10;
    const rawMin = Math.min(...visibleSlice.map(c => c.low));
    const padding = Math.max(0.25, rawMin * 0.002);
    return Math.floor(rawMin * 10) / 10 - padding;
  }, [visibleSlice, currentPrice]);

  const maxPrice = useMemo(() => {
    if (visibleSlice.length === 0) return Math.ceil(currentPrice * 1.02 * 10) / 10;
    const rawMax = Math.max(...visibleSlice.map(c => c.high));
    const padding = Math.max(0.25, rawMax * 0.002);
    return Math.ceil(rawMax * 10) / 10 + padding;
  }, [visibleSlice, currentPrice]);

  const priceRange = Math.max(0.5, maxPrice - minPrice);

  // SVG Dimension Definitions (PRD V15.0 Gutter Separation)
  const chartHeight = 360;
  const chartWidth = 840;
  const paddingY = 28;
  const plotLeft = 10;
  const plotWidth = 725; // Candle plot strictly within x: 10 to 735
  const axisLeft = 740;  // Price axis scale from 740 to 835

  const candleSpacing = (plotWidth - 25) / (visibleSlice.length || 1);

  const getY = (price: number) => {
    return paddingY + (chartHeight - paddingY * 2) - ((price - minPrice) / priceRange) * (chartHeight - paddingY * 2);
  };

  const getX = (idx: number) => {
    return plotLeft + 10 + idx * candleSpacing + candleSpacing / 2;
  };

  return (
    <div className="max-w-7xl mx-auto px-2 sm:px-4 py-4 space-y-4 font-sans text-slate-100 animate-fadeIn">
      {/* 1. Global Educational Notice */}
      <div className="p-2.5 bg-slate-900 border border-slate-800 rounded-xl flex flex-wrap items-center justify-between text-xs font-mono gap-2 shadow-sm">
        <div className="flex items-center space-x-2 text-amber-400">
          <Shield className="w-4 h-4 flex-shrink-0" />
          <span className="font-bold">{t('practice_educationalNotice')}</span>
          <span className="text-slate-400 hidden md:inline">Continuous live variable price engine & real-time candle morphing.</span>
        </div>
        <div className="flex items-center space-x-3 text-slate-400 text-[11px]">
          <span>Seed: <strong className="text-trade-accent font-bold">#{seed}</strong></span>
          <button
            onClick={() => handleRestartSession()}
            className="p-1 rounded bg-slate-800 hover:bg-slate-700 text-slate-300 transition"
            title="Generate New Seed & Scenario"
          >
            <Shuffle className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* 2. Prominent Price & OHLC Display Bar */}
      <div className="p-4 bg-slate-900 border border-slate-800 rounded-2xl flex flex-wrap items-center justify-between gap-4 font-mono shadow-xl">
        <div className="flex flex-wrap items-center gap-4 sm:gap-6">
          <div>
            <div className="flex items-center space-x-2">
              <select
                aria-label="Practice Instrument"
                value={selectedInstrument.id}
                onChange={(e) => {
                  const inst = PRACTICE_INSTRUMENTS.find(i => i.id === e.target.value) || PRACTICE_INSTRUMENTS[0];
                  handleSelectInstrument(inst);
                }}
                className="bg-slate-800 border border-slate-700 text-white font-bold text-sm rounded-lg px-2.5 py-1 focus:outline-none focus:ring-1 focus:ring-trade-accent cursor-pointer"
              >
                {PRACTICE_INSTRUMENTS.map((inst) => (
                  <option key={inst.id} value={inst.id}>
                    {inst.name}
                  </option>
                ))}
              </select>
              <span className="px-2 py-0.5 rounded text-[10px] bg-slate-800 text-slate-400 border border-slate-700">
                {selectedInstrument.label}
              </span>
            </div>
            <div className="flex items-center space-x-2 mt-1">
              <span className={`w-2 h-2 rounded-full ${isPlaying ? 'bg-trade-green animate-ping' : 'bg-amber-400'}`} />
              <span className="text-xs font-bold text-slate-300">{isPlaying ? '● LIVE SIMULATION' : '⏸ PAUSED'}</span>
              <span className="text-slate-500">•</span>
              <span className="text-trade-accent text-xs font-bold uppercase">
                [{marketBehavior.replace('_', ' ')}]
              </span>
            </div>
          </div>

          <div className="border-l border-slate-800 pl-4 sm:pl-6">
            <span className="text-slate-500 text-[10px] uppercase tracking-wider block">{t('practice_currentPrice')}</span>
            <div className="flex items-baseline space-x-2">
              <span className="text-2xl sm:text-3xl font-black text-white tracking-tight">
                ₹{currentPrice.toFixed(2)}
              </span>
              <span className={`text-xs font-bold ${priceNetChange >= 0 ? 'text-trade-green' : 'text-trade-red'}`}>
                {priceNetChange >= 0 ? '+' : ''}{priceNetChange.toFixed(2)} ({pricePctChange >= 0 ? '+' : ''}{pricePctChange.toFixed(2)}%)
              </span>
            </div>
          </div>

          {/* Inspected Candle OHLC */}
          {(() => {
            const displayTarget = hoveredCandle ? hoveredCandle.candle : currentCandle;
            if (!displayTarget) return null;
            return (
              <div className="hidden lg:flex items-center space-x-3 border-l border-slate-800 pl-6 text-xs text-slate-400">
                <div>
                  <span className="text-[10px] text-slate-500 block">{hoveredCandle ? 'Inspected Open' : 'Open'}</span>
                  <span className="text-slate-200 font-bold">₹{displayTarget.open.toFixed(2)}</span>
                </div>
                <div>
                  <span className="text-[10px] text-slate-500 block">High</span>
                  <span className="text-trade-green font-bold">₹{displayTarget.high.toFixed(2)}</span>
                </div>
                <div>
                  <span className="text-[10px] text-slate-500 block">Low</span>
                  <span className="text-trade-red font-bold">₹{displayTarget.low.toFixed(2)}</span>
                </div>
                <div>
                  <span className="text-[10px] text-slate-500 block">Close</span>
                  <span className="text-white font-bold">₹{displayTarget.close.toFixed(2)}</span>
                </div>
                <div>
                  <span className="text-[10px] text-slate-500 block">Volume</span>
                  <span className="text-sky-400 font-bold">{displayTarget.volume?.toLocaleString()}</span>
                </div>
              </div>
            );
          })()}
        </div>

        {/* AI Coach Button */}
        <div className="flex items-center space-x-2">
          <button
            onClick={() => handleStartAiCoachChallenge()}
            className="px-3 py-1.5 rounded-xl bg-purple-600 hover:bg-purple-500 text-white font-bold text-xs flex items-center space-x-1.5 shadow-lg shadow-purple-900/30 ring-1 ring-purple-400/40 transition"
          >
            <Sparkles className="w-3.5 h-3.5 text-yellow-300 animate-pulse" />
            <span>{t('coach_challengeMe')}</span>
          </button>
        </div>
      </div>

      {/* 2.5 Market Behavior Toolbar Ribbon */}
      <div className="p-3 bg-slate-900 border border-slate-800 rounded-xl space-y-2.5 font-mono text-xs shadow-md">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center space-x-2">
            <Sliders className="w-4 h-4 text-trade-accent" />
            <span className="font-bold text-white text-xs uppercase tracking-wider">{t('practice_marketBehavior')}:</span>
            <span className="text-slate-400 text-[11px] hidden sm:inline">(Controls price engine live without reset)</span>
          </div>

          {/* Behavior Selection Pills */}
          <div className="flex flex-wrap items-center gap-1.5">
            {[
              { id: 'RANDOM', label: '🎲 RANDOM', desc: 'Dynamic natural cycles' },
              { id: 'UP_TREND', label: '↗ UP TREND', desc: 'Sustained HH → HL → HH' },
              { id: 'DOWN_TREND', label: '↘ DOWN TREND', desc: 'Sustained LL → LH → LL' },
              { id: 'RANGE', label: '↔ RANGE', desc: 'Sideways support & resistance' },
              { id: 'VOLATILE', label: '⚡ VOLATILE', desc: 'Large swings & wide wicks' },
              { id: 'CUSTOM', label: '⚙ CUSTOM', desc: 'User-tuned parameters' }
            ].map((btn) => {
              const isActive = marketBehavior === btn.id;
              return (
                <button
                  key={btn.id}
                  onClick={() => handleSelectMarketBehavior(btn.id as MarketBehavior)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-bold transition flex items-center space-x-1.5 ${
                    isActive
                      ? 'bg-trade-accent text-white shadow-lg ring-2 ring-trade-accent/50 shadow-sky-500/30'
                      : 'bg-slate-950 text-slate-400 hover:text-white hover:bg-slate-800 border border-slate-800'
                  }`}
                  title={btn.desc}
                >
                  <span>{btn.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Expandable Custom Settings Tray */}
        {marketBehavior === 'CUSTOM' && (
          <div className="p-3 bg-slate-950/80 border border-slate-800 rounded-xl space-y-3 animate-fadeIn">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
              <div>
                <span className="text-slate-400 text-[11px] block mb-1">Trend Bias:</span>
                <div className="flex items-center space-x-1">
                  {(['STRONG_DOWN', 'DOWN', 'NEUTRAL', 'UP', 'STRONG_UP'] as const).map((bias) => (
                    <button
                      key={bias}
                      onClick={() => setCustomSettings(prev => ({ ...prev, trendBias: bias }))}
                      className={`flex-1 py-1 rounded text-[10px] font-bold transition ${
                        customSettings.trendBias === bias
                          ? 'bg-trade-accent text-white shadow'
                          : 'bg-slate-900 text-slate-400 hover:text-white border border-slate-800'
                      }`}
                    >
                      {bias.replace('_', ' ')}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <span className="text-slate-400 text-[11px] block mb-1">Volatility:</span>
                <div className="flex items-center space-x-1">
                  {(['LOW', 'MEDIUM', 'HIGH'] as const).map((vol) => (
                    <button
                      key={vol}
                      onClick={() => setCustomSettings(prev => ({ ...prev, volatility: vol }))}
                      className={`flex-1 py-1 rounded text-[10px] font-bold transition ${
                        customSettings.volatility === vol
                          ? 'bg-trade-accent text-white shadow'
                          : 'bg-slate-900 text-slate-400 hover:text-white border border-slate-800'
                      }`}
                    >
                      {vol}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <span className="text-slate-400 text-[11px] block mb-1">Regime Structure:</span>
                <div className="flex items-center space-x-1">
                  {(['TRENDING', 'RANGING', 'MIXED'] as const).map((reg) => (
                    <button
                      key={reg}
                      onClick={() => setCustomSettings(prev => ({ ...prev, regimeType: reg }))}
                      className={`flex-1 py-1 rounded text-[10px] font-bold transition ${
                        customSettings.regimeType === reg
                          ? 'bg-trade-accent text-white shadow'
                          : 'bg-slate-900 text-slate-400 hover:text-white border border-slate-800'
                      }`}
                    >
                      {reg}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Interactive AI Coach Structure Challenge Banner */}
        <div className={`p-3 rounded-xl border transition duration-300 font-mono text-xs ${
          aiCoachMode === 'FEEDBACK_SUCCESS'
            ? 'bg-emerald-950/40 border-emerald-500/50 text-emerald-300'
            : aiCoachMode === 'FEEDBACK_ERROR'
            ? 'bg-rose-950/40 border-rose-500/50 text-rose-300'
            : aiCoachMode === 'QUESTION_ACTIVE'
            ? 'bg-purple-950/50 border-purple-500/60 text-purple-200'
            : 'bg-slate-950 border-slate-800 text-slate-300'
        }`}>
          {aiCoachMode === 'QUESTION_ACTIVE' && comparedSwings ? (
            <div className="space-y-3 animate-fadeIn">
              <div className="flex items-center justify-between">
                <span className="font-bold flex items-center space-x-2 text-white text-xs">
                  <Sparkles className="w-4 h-4 text-purple-400 animate-spin" />
                  <span>AI Coach Question: Compare the two highlighted {comparedSwings.swingKind === 'HIGH' ? 'PEAKS' : 'TROUGHS'}</span>
                </span>
                <button
                  onClick={() => {
                    setComparedSwings(null);
                    setAiCoachMode('IDLE');
                  }}
                  className="p-1 rounded text-slate-400 hover:text-white"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              </div>

              <p className="text-slate-200 text-xs leading-relaxed">
                Look at the chart above! The AI Coach highlighted {comparedSwings.swingKind === 'HIGH' ? 'Peak #1' : 'Low #1'} (₹{comparedSwings.prevPrice.toFixed(2)}) and {comparedSwings.swingKind === 'HIGH' ? 'Peak #2' : 'Low #2'} (₹{comparedSwings.newPrice.toFixed(2)}).
                <br />
                <strong className="text-white">
                  Is {comparedSwings.swingKind === 'HIGH' ? 'Peak #2 higher or lower than Peak #1?' : 'Low #2 higher or lower than Low #1?'}
                </strong>
              </p>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 pt-1">
                {[
                  { id: 'HH', label: 'HH — Higher High', desc: 'New high is higher' },
                  { id: 'HL', label: 'HL — Higher Low', desc: 'New low is higher' },
                  { id: 'LH', label: 'LH — Lower High', desc: 'New high is lower' },
                  { id: 'LL', label: 'LL — Lower Low', desc: 'New low is lower' }
                ].map(opt => (
                  <button
                    key={opt.id}
                    onClick={() => handleAnswerStructureQuestion(opt.id as any)}
                    className="p-2.5 rounded-xl bg-slate-900 hover:bg-purple-600 hover:text-white border border-slate-700 font-bold text-xs text-slate-200 transition text-center shadow"
                  >
                    <span className="block font-black text-sm">{opt.id}</span>
                    <span className="text-[10px] text-slate-400 block font-normal">{opt.desc}</span>
                  </button>
                ))}
              </div>
            </div>
          ) : aiCoachMode === 'FEEDBACK_SUCCESS' ? (
            <div className="space-y-2 animate-fadeIn">
              <div className="flex items-center space-x-2 text-trade-green font-bold text-sm">
                <CheckCircle2 className="w-5 h-5" />
                <span>Great Job! Structure Verified.</span>
              </div>
              <p className="text-xs text-slate-200 leading-relaxed">{aiFeedbackText}</p>
              <div className="flex items-center space-x-2 pt-1">
                <button
                  onClick={() => handleStartAiCoachChallenge(comparedSwings?.swingKind === 'HIGH' ? 'LOW' : 'HIGH')}
                  className="px-3 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs flex items-center space-x-1"
                >
                  <span>Test Next Swing ({comparedSwings?.swingKind === 'HIGH' ? 'Pullback Low' : 'Next High'}) 🎯</span>
                </button>
                <button
                  onClick={() => {
                    setComparedSwings(null);
                    setAiCoachMode('IDLE');
                    setIsPlaying(true);
                  }}
                  className="px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 font-bold text-xs flex items-center space-x-1"
                >
                  <Play className="w-3.5 h-3.5" />
                  <span>Resume Market Simulation</span>
                </button>
              </div>
            </div>
          ) : aiCoachMode === 'FEEDBACK_ERROR' ? (
            <div className="space-y-2 animate-fadeIn">
              <div className="flex items-center space-x-2 text-rose-400 font-bold text-sm">
                <HelpCircle className="w-5 h-5" />
                <span>Let's Review the Chart</span>
              </div>
              <p className="text-xs text-slate-200 leading-relaxed">{aiFeedbackText}</p>
              <div className="flex items-center space-x-2 pt-1">
                <button
                  onClick={() => setAiCoachMode('QUESTION_ACTIVE')}
                  className="px-3 py-1.5 rounded-lg bg-rose-600 hover:bg-rose-500 text-white font-bold text-xs flex items-center space-x-1"
                >
                  <RefreshCw className="w-3.5 h-3.5" />
                  <span>Try Again ↺</span>
                </button>
                <button
                  onClick={() => {
                    setComparedSwings(null);
                    setAiCoachMode('IDLE');
                    setIsPlaying(true);
                  }}
                  className="px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 font-bold text-xs"
                >
                  Resume Simulation ▶
                </button>
              </div>
            </div>
          ) : (
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center space-x-2">
                <Sparkles className="w-4 h-4 text-trade-green flex-shrink-0 animate-pulse" />
                <span className="text-slate-300">
                  <strong className="text-white">{t('practice_aiCoachTip')}: </strong>
                  {marketBehavior === 'UP_TREND' && 'Up Trend active (HH → HL). Wait for pullbacks to form a Higher Low before buying.'}
                  {marketBehavior === 'DOWN_TREND' && 'Down Trend active (LL → LH). Look for relief bounces into Lower Highs to practice shorting.'}
                  {marketBehavior === 'RANGE' && 'Range active. Price is bouncing off support and rejecting resistance.'}
                  {marketBehavior === 'VOLATILE' && 'High volatility active! Expand your Stop Loss buffer and practice position sizing.'}
                  {marketBehavior === 'CUSTOM' && `Custom engine running (${customSettings.trendBias} trend, ${customSettings.volatility} volatility).`}
                  {marketBehavior === 'RANDOM' && 'Random mode cycles through regimes. Pause whenever you see a new swing develop!'}
                </span>
              </div>
              <button
                onClick={() => handleStartAiCoachChallenge()}
                className="px-2.5 py-1 rounded-lg bg-purple-500/20 hover:bg-purple-500/30 text-purple-300 border border-purple-500/40 text-[11px] font-bold flex items-center space-x-1 flex-shrink-0"
              >
                <Sparkles className="w-3 h-3 text-purple-400" />
                <span>Test Structure Read</span>
              </button>
            </div>
          )}
        </div>
      </div>

      {/* 3. Timeframe Toolbar Ribbon */}
      <div className="p-2.5 bg-slate-900 border border-slate-800 rounded-xl flex flex-wrap items-center justify-between gap-2 font-mono text-xs">
        <div className="flex items-center space-x-1 overflow-x-auto py-1">
          <span className="text-slate-400 font-bold text-[11px] mr-1.5 flex items-center space-x-1">
            <Compass className="w-3.5 h-3.5 text-trade-accent" />
            <span>Timeframes:</span>
          </span>

          {(['1m', '2m', '3m', '5m', '10m', '15m', '30m', '45m', '1H', '2H', '4H', '1D'] as const).map(tf => {
            const isActive = timeframe === tf;
            return (
              <button
                key={tf}
                onClick={() => handleSelectTimeframe(tf)}
                className={`px-2.5 py-1 rounded-lg text-xs font-bold transition flex items-center space-x-1 ${
                  isActive
                    ? 'bg-trade-accent text-white shadow-lg ring-1 ring-white/30'
                    : 'bg-slate-950 text-slate-400 hover:text-white hover:bg-slate-800 border border-slate-800'
                }`}
              >
                <span>{tf}</span>
              </button>
            );
          })}
        </div>

        {/* Chart View Tools: Zoom In, Zoom Out, Reset View, Crosshair */}
        <div className="flex items-center space-x-1.5">
          <button
            onClick={() => setVisibleCandleCount(prev => Math.max(12, prev - 4))}
            className="p-1.5 rounded-lg bg-slate-850 hover:bg-slate-800 text-slate-300 border border-slate-700"
            title="Zoom In (Fewer, wider candles)"
          >
            <ZoomIn className="w-3.5 h-3.5" />
          </button>

          <button
            onClick={() => setVisibleCandleCount(prev => Math.min(110, prev + 4))}
            className="p-1.5 rounded-lg bg-slate-850 hover:bg-slate-800 text-slate-300 border border-slate-700"
            title="Zoom Out (More candles)"
          >
            <ZoomOut className="w-3.5 h-3.5" />
          </button>

          <button
            onClick={() => {
              setVisibleCandleCount(35);
              setPanOffset(0);
            }}
            className="px-2 py-1 rounded-lg bg-slate-850 hover:bg-slate-800 text-slate-300 border border-slate-700 text-[11px] font-bold"
            title="Reset View"
          >
            Reset View
          </button>

          <button
            onClick={() => setIsCrosshairActive(!isCrosshairActive)}
            className={`p-1.5 rounded-lg border transition ${
              isCrosshairActive
                ? 'bg-trade-accent text-white border-trade-accent'
                : 'bg-slate-850 text-slate-400 border-slate-700'
            }`}
            title="Toggle Crosshair"
          >
            <Crosshair className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* Trade Notice Alert */}
      {tradeNotice && (
        <div className="p-3 bg-slate-900 border-2 border-trade-accent rounded-xl text-xs font-mono text-white flex items-center justify-between shadow-xl animate-fadeIn">
          <div className="flex items-center space-x-2">
            <span className="w-2 h-2 rounded-full bg-trade-green animate-ping" />
            <span>{tradeNotice}</span>
          </div>
          <button onClick={() => setTradeNotice(null)} className="p-1 rounded text-slate-400 hover:text-white">
            <X className="w-4 h-4" />
          </button>
        </div>
      )}

      {/* 4. Main Workspace Grid: Interactive Canvas on Left (8 cols) + Trade Panel on Right (4 cols) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
        {/* Left: Professional Interactive Chart Canvas */}
        <div className="lg:col-span-8 bg-slate-950 border border-slate-800 rounded-2xl overflow-hidden shadow-2xl flex flex-col">
          {/* Top Canvas Header with Instructions */}
          <div className="p-3 bg-slate-900/80 border-b border-slate-800 flex flex-wrap items-center justify-between text-xs font-mono gap-2">
            <div className="flex items-center space-x-2">
              <BarChart2 className="w-4 h-4 text-trade-accent" />
              <span className="font-bold text-white">{selectedInstrument.name} ({timeframe})</span>
              <span className="text-slate-400">• Visible: {visibleSlice.length} bars</span>
              <span className="text-slate-500 hidden sm:inline">(Scroll to Zoom • Drag to Pan)</span>
            </div>

            {/* Jump to Latest Floating Button */}
            {panOffset > 0 && (
              <button
                onClick={handleJumpToLatest}
                className="px-2.5 py-1 rounded-lg bg-trade-accent hover:bg-trade-accent/90 text-white font-bold text-[11px] flex items-center space-x-1 animate-pulse shadow-md"
              >
                <span>Live Market Running • Jump to Latest</span>
                <ChevronRight className="w-3.5 h-3.5" />
              </button>
            )}
          </div>

          {/* SVG Interactive Chart Viewport (PRD V15.0 Gutter Separation) */}
          <div
            ref={chartContainerRef}
            onWheel={handleWheel}
            onPointerDown={handlePointerDown}
            onPointerMove={handlePointerMove}
            onPointerUp={handlePointerUp}
            onPointerLeave={() => {
              isDraggingRef.current = false;
              setHoveredCandle(null);
            }}
            className="p-2 relative bg-slate-950 flex-1 select-none overflow-hidden cursor-crosshair touch-none"
            style={{ height: `${chartHeight}px` }}
          >
            <svg
              viewBox={`0 0 ${chartWidth} ${chartHeight}`}
              className="w-full h-full"
            >
              {/* Horizontal Grid & Price Scale (ends at plotWidth) */}
              {[0.12, 0.32, 0.52, 0.72, 0.92].map((ratio, idx) => {
                const y = paddingY + (chartHeight - paddingY * 2) * ratio;
                const p = maxPrice - ratio * priceRange;
                return (
                  <g key={idx}>
                    <line
                      x1="0"
                      y1={y}
                      x2={plotWidth + 10}
                      y2={y}
                      stroke={theme === 'LIGHT' ? '#cbd5e1' : theme === 'NIGHT' ? '#151d2b' : '#1e293b'}
                      strokeDasharray="3 3"
                    />
                    <text
                      x={chartWidth - 8}
                      y={y + 3}
                      textAnchor="end"
                      fill={theme === 'LIGHT' ? '#475569' : '#64748b'}
                      fontSize="10"
                      fontFamily="monospace"
                    >
                      ₹{p.toFixed(2)}
                    </text>
                  </g>
                );
              })}

              {/* Volume Bars at Bottom (within plotting boundary) */}
              {visibleSlice.map((c, idx) => {
                const x = getX(idx);
                const volHeight = Math.min(32, ((c.volume || 100) / 80000) * 32);
                const isGreen = c.close >= c.open;
                return (
                  <rect
                    key={`vol-${idx}`}
                    x={x - (candleSpacing * 0.5) / 2}
                    y={chartHeight - volHeight - 5}
                    width={Math.max(2, candleSpacing * 0.5)}
                    height={volHeight}
                    fill={isGreen ? 'rgba(16, 185, 129, 0.25)' : 'rgba(239, 68, 68, 0.25)'}
                  />
                );
              })}

              {/* Candlesticks in Visible Slice (PRD V15.0 Gutter Separation) */}
              {visibleSlice.map((c, idx) => {
                const x = getX(idx);
                const isGreen = c.close >= c.open;
                const openY = getY(c.open);
                const closeY = getY(c.close);
                const highY = getY(c.high);
                const lowY = getY(c.low);
                const bodyY = Math.min(openY, closeY);
                const bodyHeight = Math.max(2, Math.abs(closeY - openY));
                const candleWidth = Math.max(4, candleSpacing * 0.68);
                const isLatest = idx === visibleSlice.length - 1 && panOffset === 0;

                return (
                  <g
                    key={`c-${idx}`}
                    onClick={() => {
                      if (isMarkSwingActive) {
                        setSelectedCandleForMark({ index: idx, candle: c });
                      }
                    }}
                    className={isMarkSwingActive ? 'cursor-pointer hover:opacity-75' : ''}
                  >
                    {/* Upper & Lower Wicks */}
                    <line
                      x1={x}
                      y1={highY}
                      x2={x}
                      y2={lowY}
                      stroke={isGreen ? '#10B981' : '#EF4444'}
                      strokeWidth="1.5"
                    />
                    {/* Real Candle Body */}
                    <rect
                      x={x - candleWidth / 2}
                      y={bodyY}
                      width={candleWidth}
                      height={bodyHeight}
                      fill={isGreen ? '#10B981' : '#EF4444'}
                      rx="1"
                    />

                    {/* Active Forming Pulse Beacon on Latest Candle */}
                    {isLatest && isPlaying && (
                      <g>
                        <circle cx={x} cy={closeY} r="7" fill="none" stroke="#38bdf8" strokeWidth="2" className="animate-ping" />
                        <circle cx={x} cy={closeY} r="3.5" fill="#38bdf8" />
                      </g>
                    )}

                    {/* Timestamp label on intervals */}
                    {idx % Math.max(1, Math.floor(visibleSlice.length / 6)) === 0 && (
                      <text x={x} y={chartHeight - 6} textAnchor="middle" fill="#64748b" fontSize="9" fontFamily="monospace">
                        {c.time}
                      </text>
                    )}
                  </g>
                );
              })}

              {/* AI Coach Swing Comparison Highlights */}
              {comparedSwings && (
                <g pointerEvents="none" className="animate-fadeIn">
                  {(() => {
                    const x1 = getX(comparedSwings.prevIndex);
                    const y1 = getY(comparedSwings.prevPrice);
                    const x2 = getX(comparedSwings.newIndex);
                    const y2 = getY(comparedSwings.newPrice);
                    const isHigh = comparedSwings.swingKind === 'HIGH';

                    return (
                      <g>
                        {/* Target 1: Previous Swing */}
                        <circle cx={x1} cy={y1} r="9" fill="none" stroke="#38bdf8" strokeWidth="2" strokeDasharray="3 3" />
                        <circle cx={x1} cy={y1} r="4" fill="#38bdf8" />
                        <rect x={x1 - 32} y={isHigh ? y1 - 24 : y1 + 10} width="64" height="16" rx="4" fill="#0369a1" />
                        <text x={x1} y={isHigh ? y1 - 13 : y1 + 21} textAnchor="middle" fill="#fff" fontSize="9" fontWeight="bold">
                          {isHigh ? 'Peak #1' : 'Low #1'} (₹{comparedSwings.prevPrice.toFixed(1)})
                        </text>

                        {/* Target 2: New Swing */}
                        <circle cx={x2} cy={y2} r="10" fill="none" stroke="#f59e0b" strokeWidth="2.5" />
                        <circle cx={x2} cy={y2} r="5" fill="#f59e0b" />
                        <rect x={x2 - 32} y={isHigh ? y2 - 24 : y2 + 10} width="64" height="16" rx="4" fill="#d97706" />
                        <text x={x2} y={isHigh ? y2 - 13 : y2 + 21} textAnchor="middle" fill="#fff" fontSize="9" fontWeight="bold">
                          {isHigh ? 'Peak #2' : 'Low #2'} (₹{comparedSwings.newPrice.toFixed(1)})
                        </text>

                        {/* Benchmark connecting baseline */}
                        <line x1={x1} y1={y1} x2={x2} y2={y1} stroke="#94a3b8" strokeWidth="1.5" strokeDasharray="4 4" />
                        {/* Vertical delta line */}
                        <line
                          x1={x2}
                          y1={y1}
                          x2={x2}
                          y2={y2}
                          stroke={comparedSwings.newPrice >= comparedSwings.prevPrice ? '#10b981' : '#ef4444'}
                          strokeWidth="2"
                        />
                      </g>
                    );
                  })()}
                </g>
              )}

              {/* Trade Lines on Chart */}
              {activeTrade && (
                <g>
                  {/* Entry Line */}
                  <line
                    x1="0"
                    y1={getY(activeTrade.entryPrice)}
                    x2={plotWidth + 10}
                    y2={getY(activeTrade.entryPrice)}
                    stroke="#38bdf8"
                    strokeWidth="1.5"
                    strokeDasharray="4 4"
                  />
                  <rect
                    x={axisLeft}
                    y={getY(activeTrade.entryPrice) - 8}
                    width="85"
                    height="16"
                    rx="3"
                    fill="#0284c7"
                  />
                  <text
                    x={axisLeft + 42}
                    y={getY(activeTrade.entryPrice) + 3}
                    textAnchor="middle"
                    fill="#ffffff"
                    fontSize="9"
                    fontWeight="bold"
                  >
                    ENTRY {activeTrade.entryPrice.toFixed(1)}
                  </text>

                  {/* Stop Loss Line */}
                  {activeTrade.stopLoss && (
                    <g>
                      <line
                        x1="0"
                        y1={getY(activeTrade.stopLoss)}
                        x2={plotWidth + 10}
                        y2={getY(activeTrade.stopLoss)}
                        stroke="#ef4444"
                        strokeWidth="1.5"
                        strokeDasharray="4 4"
                      />
                      <rect
                        x={axisLeft}
                        y={getY(activeTrade.stopLoss) - 8}
                        width="85"
                        height="16"
                        rx="3"
                        fill="#dc2626"
                      />
                      <text
                        x={axisLeft + 42}
                        y={getY(activeTrade.stopLoss) + 3}
                        textAnchor="middle"
                        fill="#ffffff"
                        fontSize="9"
                        fontWeight="bold"
                      >
                        SL {activeTrade.stopLoss.toFixed(1)}
                      </text>
                    </g>
                  )}

                  {/* Take Profit Line */}
                  {activeTrade.takeProfit && (
                    <g>
                      <line
                        x1="0"
                        y1={getY(activeTrade.takeProfit)}
                        x2={plotWidth + 10}
                        y2={getY(activeTrade.takeProfit)}
                        stroke="#10b981"
                        strokeWidth="1.5"
                        strokeDasharray="4 4"
                      />
                      <rect
                        x={axisLeft}
                        y={getY(activeTrade.takeProfit) - 8}
                        width="85"
                        height="16"
                        rx="3"
                        fill="#059669"
                      />
                      <text
                        x={axisLeft + 42}
                        y={getY(activeTrade.takeProfit) + 3}
                        textAnchor="middle"
                        fill="#ffffff"
                        fontSize="9"
                        fontWeight="bold"
                      >
                        TP {activeTrade.takeProfit.toFixed(1)}
                      </text>
                    </g>
                  )}
                </g>
              )}

              {/* Continuous Live Moving Price Horizontal Ray (PRD V15.0) */}
              <line
                x1="0"
                y1={getY(currentPrice)}
                x2={plotWidth + 10}
                y2={getY(currentPrice)}
                stroke="#38bdf8"
                strokeWidth="1.5"
                strokeDasharray="2 2"
              />
              <rect
                x={axisLeft}
                y={getY(currentPrice) - 10}
                width="88"
                height="20"
                rx="4"
                fill="#0284c7"
                className="shadow-lg"
              />
              <text
                x={axisLeft + 44}
                y={getY(currentPrice) + 4}
                textAnchor="middle"
                fill="#ffffff"
                fontSize="11"
                fontWeight="black"
                fontFamily="monospace"
              >
                ₹{currentPrice.toFixed(2)}
              </text>

              {/* Crosshair Lines */}
              {isCrosshairActive && hoveredCandle && (
                <g pointerEvents="none">
                  <line
                    x1={hoveredCandle.x}
                    y1={paddingY}
                    x2={hoveredCandle.x}
                    y2={chartHeight - paddingY}
                    stroke="#94a3b8"
                    strokeWidth="1"
                    strokeDasharray="3 3"
                  />
                  <line
                    x1="0"
                    y1={hoveredCandle.y}
                    x2={plotWidth + 10}
                    y2={hoveredCandle.y}
                    stroke="#94a3b8"
                    strokeWidth="1"
                    strokeDasharray="3 3"
                  />
                  <rect
                    x={axisLeft}
                    y={hoveredCandle.y - 8}
                    width="85"
                    height="16"
                    rx="3"
                    fill="#334155"
                  />
                  <text
                    x={axisLeft + 42}
                    y={hoveredCandle.y + 3}
                    textAnchor="middle"
                    fill="#ffffff"
                    fontSize="9"
                    fontFamily="monospace"
                  >
                    ₹{hoveredCandle.price.toFixed(2)}
                  </text>
                </g>
              )}
            </svg>
          </div>

          {/* Playback Controls Ribbon */}
          <div className="p-3 bg-slate-900 border-t border-slate-800 flex flex-wrap items-center justify-between gap-3 text-xs font-mono">
            <div className="flex items-center space-x-1.5">
              <button
                onClick={() => setIsPlaying(!isPlaying)}
                className={`px-4 py-1.5 rounded-xl font-bold flex items-center space-x-1.5 transition shadow-md ${
                  isPlaying
                    ? 'bg-amber-500 hover:bg-amber-600 text-slate-950'
                    : 'bg-trade-green hover:bg-emerald-500 text-slate-950'
                }`}
              >
                {isPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
                <span>{isPlaying ? 'Pause' : 'Play'}</span>
              </button>

              <button
                onClick={handleStepOneCandle}
                disabled={isPlaying}
                className="px-2.5 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-750 text-slate-300 disabled:opacity-40 font-bold flex items-center space-x-1 border border-slate-700"
                title="Step forward one candle"
              >
                <span>Step +1</span>
                <ChevronRight className="w-3.5 h-3.5" />
              </button>

              <button
                onClick={() => handleRestartSession()}
                className="p-1.5 rounded-xl bg-slate-800 hover:bg-slate-750 text-slate-300 border border-slate-700 transition"
                title="Restart Session"
              >
                <RotateCcw className="w-4 h-4" />
              </button>
            </div>

            {/* Simulation Speeds */}
            <div className="flex items-center space-x-1">
              <span className="text-slate-500 text-[10px] hidden sm:inline mr-1">Speed:</span>
              {([0.5, 1, 2, 5, 10, 25, 50] as const).map(spd => (
                <button
                  key={spd}
                  onClick={() => setPlaybackSpeed(spd)}
                  className={`px-1.5 sm:px-2 py-1 rounded-lg text-[10px] sm:text-[11px] font-bold transition ${
                    playbackSpeed === spd
                      ? 'bg-trade-accent text-white shadow'
                      : 'bg-slate-850 text-slate-400 hover:text-white'
                  }`}
                >
                  {spd}x
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Right: Virtual Trading & Live Trade Panel */}
        <div className="lg:col-span-4 space-y-4 font-mono text-xs">
          {/* Authoritative Virtual Account Balance Card (PRD V16.0 Sections 1, 2, 3, 13, 20) */}
          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-4 space-y-3 shadow-xl">
            <div className="flex items-center justify-between border-b border-slate-800 pb-2.5">
              <span className="font-bold text-white uppercase tracking-wider text-xs flex items-center space-x-1.5">
                <Wallet className="w-4 h-4 text-trade-accent" />
                <span>Virtual Paper Account</span>
              </span>
              <button
                onClick={() => setIsResetConfirmModalOpen(true)}
                className="text-[10px] text-slate-400 hover:text-amber-400 flex items-center space-x-1 py-0.5 px-2 rounded bg-slate-800 hover:bg-slate-750 transition"
                title="Reset Paper Account to ₹100,000"
              >
                <RotateCcw className="w-3 h-3" />
                <span>Reset</span>
              </button>
            </div>

            <div className="grid grid-cols-2 gap-2 text-xs">
              <div className="p-2.5 bg-slate-950 rounded-xl border border-slate-800">
                <span className="text-slate-500 text-[10px] uppercase block">{t('terminal_cashBalance', 'Virtual Cash')}</span>
                <strong className="text-sm sm:text-base font-black text-white">
                  ₹{store.paperAccount.availableCash.toLocaleString('en-IN', { minimumFractionDigits: 2 })}
                </strong>
              </div>

              <div className="p-2.5 bg-slate-950 rounded-xl border border-slate-800">
                <span className="text-slate-500 text-[10px] uppercase block">{t('dashboard_portfolio', 'Portfolio Value')}</span>
                <strong className="text-sm sm:text-base font-black text-trade-green">
                  ₹{store.paperAccount.portfolioValue.toLocaleString('en-IN', { minimumFractionDigits: 2 })}
                </strong>
              </div>
            </div>

            <div className="flex items-center justify-between pt-1 text-[11px] text-slate-400">
              <span>{t('practice_realizedPnL', 'Realized P&L')}:</span>
              <strong className={store.paperAccount.realizedPnL >= 0 ? 'text-trade-green' : 'text-trade-red'}>
                {store.paperAccount.realizedPnL >= 0 ? '+' : ''}₹{store.paperAccount.realizedPnL.toLocaleString('en-IN', { minimumFractionDigits: 2 })}
              </strong>
            </div>
          </div>

          {/* Order Placement Card */}
          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-4 space-y-4 shadow-xl">
            <div className="flex items-center justify-between border-b border-slate-800 pb-3">
              <span className="font-bold text-white uppercase tracking-wider text-xs">{t('terminal_orderTicket', 'Simulated Order Ticket')}</span>
              <span className="text-[10px] text-trade-green bg-emerald-500/10 px-2 py-0.5 rounded border border-emerald-500/20">
                Available: ₹{store.paperAccount.availableCash.toFixed(2)}
              </span>
            </div>

            <div>
              <label className="text-slate-400 block mb-1 text-[11px]">{t('terminal_quantity', 'Quantity (Shares / Units)')}</label>
              <input
                type="number"
                value={orderQuantity}
                onChange={(e) => setOrderQuantity(Math.max(1, parseInt(e.target.value) || 1))}
                className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-white font-bold"
              />
              <span className="text-[10px] text-slate-500 mt-1 block">
                Required Capital: ₹{(currentPrice * orderQuantity).toFixed(2)}
              </span>
            </div>

            <div className="grid grid-cols-2 gap-2">
              <button
                onClick={() => handleOpenTrade('BUY')}
                disabled={activeTrade !== null || store.paperAccount.availableCash < (currentPrice * orderQuantity)}
                className="py-3 rounded-xl bg-trade-green hover:bg-emerald-500 disabled:opacity-40 text-slate-950 font-black text-sm transition shadow-lg flex flex-col items-center"
              >
                <span>{t('terminal_buyLong', 'BUY MARKET')}</span>
                <span className="text-[10px] font-normal">@ ₹{currentPrice.toFixed(2)}</span>
              </button>

              <button
                onClick={() => handleOpenTrade('SELL')}
                disabled={activeTrade !== null || store.paperAccount.availableCash < (currentPrice * orderQuantity)}
                className="py-3 rounded-xl bg-trade-red hover:bg-rose-600 disabled:opacity-40 text-white font-black text-sm transition shadow-lg flex flex-col items-center"
              >
                <span>{t('terminal_sellShort', 'SELL MARKET')}</span>
                <span className="text-[10px] font-normal">@ ₹{currentPrice.toFixed(2)}</span>
              </button>
            </div>
          </div>

          {/* Active Live Position Card */}
          {activeTrade ? (
            <div className="bg-slate-900 border-2 border-trade-accent rounded-2xl p-4 space-y-3 shadow-2xl animate-fadeIn">
              <div className="flex items-center justify-between border-b border-slate-800 pb-2">
                <span className="font-bold text-white flex items-center space-x-1.5">
                  <span className={`px-1.5 py-0.5 rounded font-bold text-[10px] ${
                    activeTrade.side === 'BUY' ? 'bg-emerald-500/20 text-emerald-400' : 'bg-rose-500/20 text-rose-400'
                  }`}>
                    {activeTrade.side}
                  </span>
                  <span>{activeTrade.quantity} QTY</span>
                </span>
                <span className="text-[10px] text-slate-400">Trade #{activeTrade.tradeNumber}</span>
              </div>

              <div className="grid grid-cols-2 gap-2 text-xs">
                <div>
                  <span className="text-slate-500 block text-[10px]">{t('practice_entryPrice', 'Entry Price')}</span>
                  <strong className="text-slate-200">₹{activeTrade.entryPrice.toFixed(2)}</strong>
                </div>
                <div>
                  <span className="text-slate-500 block text-[10px]">{t('practice_currentPrice', 'Live LTP')}</span>
                  <strong className="text-white">₹{currentPrice.toFixed(2)}</strong>
                </div>
              </div>

              {/* Unrealized P&L */}
              <div className={`p-3 rounded-xl border flex items-center justify-between ${
                livePnL >= 0 ? 'bg-emerald-500/10 border-emerald-500/30' : 'bg-rose-500/10 border-rose-500/30'
              }`}>
                <div>
                  <span className="text-slate-400 block text-[10px]">{t('practice_unrealizedPnL', 'Unrealized P&L')}</span>
                  <span className={`text-lg font-black ${livePnL >= 0 ? 'text-trade-green' : 'text-trade-red'}`}>
                    {livePnL >= 0 ? '+' : ''}₹{livePnL.toFixed(2)}
                  </span>
                </div>
                <div className={`text-xs font-bold ${livePnL >= 0 ? 'text-trade-green' : 'text-trade-red'}`}>
                  {liveROI >= 0 ? '+' : ''}{liveROI.toFixed(2)}%
                </div>
              </div>

              {/* Stop Loss & Take Profit Levels */}
              <div className="space-y-2 pt-1 border-t border-slate-800">
                <div className="grid grid-cols-2 gap-2 text-[11px]">
                  <div>
                    <label className="text-rose-400 block mb-0.5 flex items-center space-x-1">
                      <Shield className="w-3 h-3" />
                      <span>{t('practice_stopLoss', 'Stop Loss')}</span>
                    </label>
                    <input
                      type="number"
                      step="0.1"
                      value={inputSL}
                      onChange={(e) => setInputSL(e.target.value)}
                      className="w-full bg-slate-950 border border-slate-800 rounded px-2 py-1 text-white"
                    />
                  </div>
                  <div>
                    <label className="text-emerald-400 block mb-0.5 flex items-center space-x-1">
                      <Target className="w-3 h-3" />
                      <span>{t('practice_takeProfit', 'Take Profit')}</span>
                    </label>
                    <input
                      type="number"
                      step="0.1"
                      value={inputTP}
                      onChange={(e) => setInputTP(e.target.value)}
                      className="w-full bg-slate-950 border border-slate-800 rounded px-2 py-1 text-white"
                    />
                  </div>
                </div>

                <button
                  onClick={handleUpdateSLTP}
                  className="w-full py-1 rounded bg-slate-800 hover:bg-slate-750 text-slate-300 text-[10px]"
                >
                  Apply SL / TP Levels
                </button>
              </div>

              <button
                onClick={() => executeCloseTrade(currentPrice, 'MANUAL')}
                className="w-full py-2.5 rounded-xl bg-slate-800 hover:bg-rose-500/20 hover:text-rose-400 hover:border-rose-500/40 text-slate-200 border border-slate-700 font-bold transition text-xs"
              >
                Close Trade Now (Market)
              </button>
            </div>
          ) : (
            <div className="bg-slate-900/60 border border-slate-800/80 rounded-2xl p-5 text-center text-slate-500 space-y-1">
              <Activity className="w-6 h-6 mx-auto text-slate-600 mb-1" />
              <p className="font-bold text-slate-400 text-xs">No Active Trade</p>
              <p className="text-[11px]">Click BUY or SELL above to open a simulated position.</p>
            </div>
          )}
        </div>
      </div>

      {/* 5. Authoritative Trade History & Analytics (PRD V16.0 Sections 20, 23, 24) */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-4 space-y-4 font-mono text-xs">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-800 pb-3">
          <h3 className="font-bold text-white uppercase tracking-wider flex items-center space-x-2">
            <Award className="w-4 h-4 text-trade-accent" />
            <span>Virtual Trade History & Settlement Ledger</span>
          </h3>

          <div className="flex items-center space-x-3 text-slate-300 text-[11px]">
            <span>Trades: <strong>{store.trades.length}</strong></span>
            <span>Win Rate: <strong className="text-trade-green">{store.paperAccount.winRate}%</strong></span>
            <span>Realized P&L: <strong className={store.paperAccount.realizedPnL >= 0 ? 'text-trade-green' : 'text-trade-red'}>
              {store.paperAccount.realizedPnL >= 0 ? '+' : ''}₹{store.paperAccount.realizedPnL.toFixed(2)}
            </strong></span>
          </div>
        </div>

        {store.trades.length === 0 ? (
          <div className="text-center py-6 text-slate-500 text-xs">
            No trades completed yet. Take a Buy or Sell trade above to test your market reading and watch real-time virtual settlement!
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs font-mono">
              <thead>
                <tr className="text-slate-500 border-b border-slate-800 pb-2 text-[11px]">
                  <th className="pb-2">Instrument</th>
                  <th className="pb-2">Side</th>
                  <th className="pb-2">Qty</th>
                  <th className="pb-2">Entry Price</th>
                  <th className="pb-2">Exit Price</th>
                  <th className="pb-2">Net P&L</th>
                  <th className="pb-2">ROI</th>
                  <th className="pb-2">Exit Reason</th>
                  <th className="pb-2">Time</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800/60">
                {store.trades.map((trade) => {
                  const isProfit = trade.pnl >= 0;
                  return (
                    <tr key={trade.id} className="hover:bg-slate-950/40">
                      <td className="py-2.5 font-bold text-slate-200">{trade.symbol}</td>
                      <td className="py-2.5">
                        <span className={`px-1.5 py-0.5 rounded text-[10px] font-bold ${
                          trade.side === 'BUY' ? 'bg-emerald-500/20 text-emerald-400' : 'bg-rose-500/20 text-rose-400'
                        }`}>
                          {trade.side}
                        </span>
                      </td>
                      <td className="py-2.5 text-slate-300">{trade.quantity}</td>
                      <td className="py-2.5 text-slate-300">₹{trade.entryPrice.toFixed(2)}</td>
                      <td className="py-2.5 text-white font-bold">₹{trade.exitPrice.toFixed(2)}</td>
                      <td className={`py-2.5 font-bold ${isProfit ? 'text-trade-green' : 'text-trade-red'}`}>
                        {isProfit ? '+' : ''}₹{trade.pnl.toFixed(2)}
                      </td>
                      <td className={`py-2.5 ${isProfit ? 'text-trade-green' : 'text-trade-red'}`}>
                        {isProfit ? '+' : ''}{trade.roi.toFixed(2)}%
                      </td>
                      <td className="py-2.5 text-slate-400">
                        <span className={`px-1.5 py-0.5 rounded text-[10px] ${
                          trade.exitReason === 'TAKE_PROFIT' ? 'bg-emerald-500/10 text-emerald-400' :
                          trade.exitReason === 'STOP_LOSS' ? 'bg-rose-500/10 text-rose-400' : 'bg-slate-800 text-slate-300'
                        }`}>
                          {trade.exitReason?.replace('_', ' ') || 'MANUAL'}
                        </span>
                      </td>
                      <td className="py-2.5 text-slate-500 text-[10px]">{trade.exitTime}</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Reset Paper Account Confirmation Modal (PRD V16.0 Section 28) */}
      {isResetConfirmModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-fadeIn">
          <div className="bg-slate-900 border-2 border-amber-500/50 rounded-2xl max-w-md w-full p-6 space-y-4 shadow-2xl font-mono">
            <div className="flex items-center space-x-3 text-amber-400">
              <AlertTriangle className="w-6 h-6 flex-shrink-0" />
              <h3 className="font-bold text-white text-base">Reset Paper Account?</h3>
            </div>

            <p className="text-xs text-slate-300 leading-relaxed font-sans">
              Reset your paper account to <strong className="text-white">₹100,000</strong>?
              <br /><br />
              All paper trades, open positions, and performance history will be cleared. This action cannot be undone.
            </p>

            <div className="flex items-center justify-end space-x-3 pt-3 border-t border-slate-800">
              <button
                onClick={() => setIsResetConfirmModalOpen(false)}
                className="px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-750 text-slate-300 font-bold text-xs"
              >
                Cancel
              </button>
              <button
                onClick={async () => {
                  const success = await store.resetPaperAccount();
                  setActiveTrade(null);
                  activeTradeRef.current = null;
                  setIsResetConfirmModalOpen(false);
                  if (success) {
                    setTradeNotice('Paper account successfully reset to ₹100,000 starting virtual capital.');
                  } else {
                    setTradeNotice('Failed to reset account. Please try again.');
                  }
                }}
                className="px-4 py-2 rounded-xl bg-red-600 hover:bg-red-500 text-white font-bold text-xs flex items-center space-x-1.5 shadow-lg shadow-red-900/30"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>Confirm Reset</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

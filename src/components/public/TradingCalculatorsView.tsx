import React, { useState, useMemo } from 'react';
import { 
  Calculator, 
  ShieldCheck, 
  TrendingUp, 
  Percent, 
  DollarSign, 
  ArrowRight, 
  Info, 
  AlertTriangle, 
  CheckCircle2, 
  RotateCcw,
  Sliders,
  Scale,
  Landmark,
  PiggyBank,
  Briefcase,
  Layers,
  Sparkles
} from 'lucide-react';

interface TradingCalculatorsViewProps {
  onOpenApp?: () => void;
}

type CalculatorTab = 'risk' | 'rr' | 'pnl' | 'fd' | 'rd' | 'ppf' | 'nps' | 'compound';

export const TradingCalculatorsView: React.FC<TradingCalculatorsViewProps> = ({ onOpenApp }) => {
  const [activeTab, setActiveTab] = useState<CalculatorTab>('risk');

  // --- 1. Risk & Position Size Calculator State ---
  const [accountBalance, setAccountBalance] = useState<number>(100000);
  const [riskPercent, setRiskPercent] = useState<number>(1.0);
  const [entryPrice, setEntryPrice] = useState<number>(24350);
  const [stopLossPrice, setStopLossPrice] = useState<number>(24200);

  // --- 2. Risk/Reward Calculator State ---
  const [rrEntry, setRrEntry] = useState<number>(500);
  const [rrStop, setRrStop] = useState<number>(480);
  const [rrTarget, setRrTarget] = useState<number>(540);
  const [rrSide, setRrSide] = useState<'BUY' | 'SELL'>('BUY');

  // --- 3. P&L Calculator State ---
  const [pnlEntry, setPnlEntry] = useState<number>(1000);
  const [pnlExit, setPnlExit] = useState<number>(1050);
  const [pnlQuantity, setPnlQuantity] = useState<number>(50);
  const [pnlSide, setPnlSide] = useState<'BUY' | 'SELL'>('BUY');

  // --- 4. Fixed Deposit (FD) State ---
  const [fdPrincipal, setFdPrincipal] = useState<number>(100000);
  const [fdRate, setFdRate] = useState<number>(7.1);
  const [fdTenureYears, setFdTenureYears] = useState<number>(3);
  const [fdCompoundingFrequency, setFdCompoundingFrequency] = useState<'quarterly' | 'monthly' | 'annual'>('quarterly');

  // --- 5. Recurring Deposit (RD) State ---
  const [rdMonthlyDeposit, setRdMonthlyDeposit] = useState<number>(5000);
  const [rdRate, setRdRate] = useState<number>(7.0);
  const [rdTenureMonths, setRdTenureMonths] = useState<number>(36);

  // --- 6. Public Provident Fund (PPF) State ---
  const [ppfAnnualContribution, setPpfAnnualContribution] = useState<number>(100000);
  const [ppfRate, setPpfRate] = useState<number>(7.1);
  const [ppfTenureYears, setPpfTenureYears] = useState<number>(15);

  // --- 7. National Pension System (NPS) State ---
  const [npsMonthlyContribution, setNpsMonthlyContribution] = useState<number>(5000);
  const [npsCurrentAge, setNpsCurrentAge] = useState<number>(25);
  const [npsRetirementAge, setNpsRetirementAge] = useState<number>(60);
  const [npsExpectedReturn, setNpsExpectedReturn] = useState<number>(10.0);
  const [npsAnnuityPercent, setNpsAnnuityPercent] = useState<number>(40);
  const [npsAnnuityRate, setNpsAnnuityRate] = useState<number>(6.0);

  // --- 8. Compound Growth & SIP State ---
  const [compoundMonthlyInvestment, setCompoundMonthlyInvestment] = useState<number>(10000);
  const [compoundInitialPrincipal, setCompoundInitialPrincipal] = useState<number>(25000);
  const [compoundAnnualRate, setCompoundAnnualRate] = useState<number>(12.0);
  const [compoundYears, setCompoundYears] = useState<number>(10);

  // -------------------------------------------------------------
  // CALCULATIONS
  // -------------------------------------------------------------

  // Calculator 1: Risk & Position Sizing
  const riskCalculations = useMemo(() => {
    const balance = Math.max(0, accountBalance || 0);
    const rPct = Math.max(0, riskPercent || 0);
    const entry = Math.max(0.01, entryPrice || 0);
    const stop = Math.max(0, stopLossPrice || 0);

    const maxRiskAmount = Math.round(balance * (rPct / 100) * 100) / 100;
    const riskPerShare = Math.max(0.01, Math.round(Math.abs(entry - stop) * 100) / 100);
    const recommendedShares = riskPerShare > 0 ? Math.floor(maxRiskAmount / riskPerShare) : 0;
    const totalOrderCost = Math.round(recommendedShares * entry * 100) / 100;
    const capitalUtilizationPercent = balance > 0 ? Math.round((totalOrderCost / balance) * 10000) / 100 : 0;

    return {
      maxRiskAmount,
      riskPerShare,
      recommendedShares,
      totalOrderCost,
      capitalUtilizationPercent,
      isOverLeveraged: totalOrderCost > balance
    };
  }, [accountBalance, riskPercent, entryPrice, stopLossPrice]);

  // Calculator 2: Risk / Reward
  const rrCalculations = useMemo(() => {
    const entry = Math.max(0.01, rrEntry || 0);
    const stop = Math.max(0, rrStop || 0);
    const target = Math.max(0, rrTarget || 0);

    const riskPerShare = rrSide === 'BUY'
      ? Math.max(0, entry - stop)
      : Math.max(0, stop - entry);

    const rewardPerShare = rrSide === 'BUY'
      ? Math.max(0, target - entry)
      : Math.max(0, entry - target);

    const ratio = riskPerShare > 0 ? rewardPerShare / riskPerShare : 0;
    const isViable = ratio >= 1.5;

    return {
      riskPerShare: Math.round(riskPerShare * 100) / 100,
      rewardPerShare: Math.round(rewardPerShare * 100) / 100,
      ratio: Math.round(ratio * 100) / 100,
      isViable,
      percentageGain: entry > 0 ? Math.round((rewardPerShare / entry) * 10000) / 100 : 0,
      percentageRisk: entry > 0 ? Math.round((riskPerShare / entry) * 10000) / 100 : 0
    };
  }, [rrEntry, rrStop, rrTarget, rrSide]);

  // Calculator 3: P&L
  const pnlCalculations = useMemo(() => {
    const entry = Math.max(0.01, pnlEntry || 0);
    const exit = Math.max(0.01, pnlExit || 0);
    const qty = Math.max(1, pnlQuantity || 1);

    const priceDiff = pnlSide === 'BUY' ? exit - entry : entry - exit;
    const grossPnL = Math.round(priceDiff * qty * 100) / 100;
    const investedCapital = Math.round(entry * qty * 100) / 100;

    const turnover = Math.round((entry + exit) * qty * 100) / 100;
    const stt = pnlSide === 'BUY' ? 0 : Math.round(turnover * 0.00025 * 100) / 100;
    const exchTxnFee = Math.round(turnover * 0.0000345 * 100) / 100;
    const gst = Math.round((exchTxnFee + 40) * 0.18 * 100) / 100;
    const brokerage = 40.0;
    const estimatedTotalFees = Math.round((brokerage + stt + exchTxnFee + gst) * 100) / 100;

    const netPnL = Math.round((grossPnL - estimatedTotalFees) * 100) / 100;
    const percentageReturn = investedCapital > 0 ? Math.round((netPnL / investedCapital) * 10000) / 100 : 0;

    return {
      grossPnL,
      netPnL,
      investedCapital,
      turnover,
      estimatedTotalFees,
      percentageReturn,
      isProfit: netPnL >= 0
    };
  }, [pnlEntry, pnlExit, pnlQuantity, pnlSide]);

  // Calculator 4: Fixed Deposit (FD)
  const fdCalculations = useMemo(() => {
    const P = Math.max(0, fdPrincipal || 0);
    const r = Math.max(0.1, fdRate || 0) / 100;
    const t = Math.max(0.25, fdTenureYears || 1);
    
    // n = compounding frequency per year (quarterly = 4)
    const n = fdCompoundingFrequency === 'quarterly' ? 4 : fdCompoundingFrequency === 'monthly' ? 12 : 1;
    
    // A = P * (1 + r/n)^(n*t)
    const maturityAmount = Math.round(P * Math.pow(1 + r / n, n * t) * 100) / 100;
    const totalInterest = Math.round((maturityAmount - P) * 100) / 100;
    const effectiveYield = P > 0 ? Math.round(((maturityAmount - P) / (P * t)) * 10000) / 100 : 0;

    return {
      principal: P,
      maturityAmount,
      totalInterest,
      effectiveYield,
      annualTdsExempt: totalInterest / t < 40000
    };
  }, [fdPrincipal, fdRate, fdTenureYears, fdCompoundingFrequency]);

  // Calculator 5: Recurring Deposit (RD)
  const rdCalculations = useMemo(() => {
    const M = Math.max(100, rdMonthlyDeposit || 0);
    const r = Math.max(0.1, rdRate || 0);
    const n = Math.max(3, rdTenureMonths || 12);

    // Standard Indian Bank quarterly compounding for monthly RD instalments:
    // Interest = sum over k=1..n of M * ((1 + r/400)^(4*(n-k+1)/12) - 1)
    let maturityAmount = 0;
    for (let k = 1; k <= n; k++) {
      const remainingMonths = n - k + 1;
      const compoundFactor = Math.pow(1 + r / 400, (4 * remainingMonths) / 12);
      maturityAmount += M * compoundFactor;
    }
    maturityAmount = Math.round(maturityAmount * 100) / 100;
    const totalInvested = Math.round(M * n * 100) / 100;
    const totalInterest = Math.round((maturityAmount - totalInvested) * 100) / 100;

    return {
      totalInvested,
      totalInterest,
      maturityAmount
    };
  }, [rdMonthlyDeposit, rdRate, rdTenureMonths]);

  // Calculator 6: Public Provident Fund (PPF)
  const ppfCalculations = useMemo(() => {
    const C = Math.min(150000, Math.max(500, ppfAnnualContribution || 0));
    const r = Math.max(0.1, ppfRate || 7.1) / 100;
    const years = Math.max(15, ppfTenureYears || 15);

    let balance = 0;
    let totalInvested = 0;
    const yearlyBreakdown: { year: number; balance: number; interest: number }[] = [];

    for (let y = 1; y <= years; y++) {
      totalInvested += C;
      const opening = balance + C;
      const interest = Math.round(opening * r * 100) / 100;
      balance = Math.round((opening + interest) * 100) / 100;
      yearlyBreakdown.push({ year: y, balance, interest });
    }

    const totalInterest = Math.round((balance - totalInvested) * 100) / 100;

    return {
      totalInvested,
      totalInterest,
      maturityAmount: balance,
      yearlyBreakdown
    };
  }, [ppfAnnualContribution, ppfRate, ppfTenureYears]);

  // Calculator 7: National Pension System (NPS)
  const npsCalculations = useMemo(() => {
    const C = Math.max(500, npsMonthlyContribution || 0);
    const currentAge = Math.max(18, Math.min(59, npsCurrentAge || 25));
    const retirementAge = Math.max(currentAge + 1, npsRetirementAge || 60);
    const years = retirementAge - currentAge;
    const months = years * 12;
    const annualReturn = Math.max(1, npsExpectedReturn || 10.0) / 100;
    const monthlyRate = annualReturn / 12;

    // FV of monthly annuity: C * (( (1+i)^N - 1 ) / i) * (1+i)
    const corpus = Math.round(C * ((Math.pow(1 + monthlyRate, months) - 1) / monthlyRate) * (1 + monthlyRate) * 100) / 100;
    const totalInvested = Math.round(C * months * 100) / 100;
    const totalGain = Math.round((corpus - totalInvested) * 100) / 100;

    const annuityPct = Math.max(40, Math.min(100, npsAnnuityPercent || 40)) / 100;
    const annuityCorpus = Math.round(corpus * annuityPct * 100) / 100;
    const lumpSumAmount = Math.round((corpus - annuityCorpus) * 100) / 100;

    const annRate = Math.max(1, npsAnnuityRate || 6.0) / 100;
    const monthlyPension = Math.round((annuityCorpus * (annRate / 12)) * 100) / 100;

    return {
      years,
      totalInvested,
      totalGain,
      corpus,
      lumpSumAmount,
      annuityCorpus,
      monthlyPension
    };
  }, [npsMonthlyContribution, npsCurrentAge, npsRetirementAge, npsExpectedReturn, npsAnnuityPercent, npsAnnuityRate]);

  // Calculator 8: Compound Growth & SIP
  const compoundCalculations = useMemo(() => {
    const P = Math.max(0, compoundInitialPrincipal || 0);
    const M = Math.max(0, compoundMonthlyInvestment || 0);
    const r = Math.max(0.1, compoundAnnualRate || 12.0) / 100;
    const t = Math.max(1, compoundYears || 10);
    const months = t * 12;
    const monthlyRate = r / 12;

    // Future Value of Initial Lump Sum: P * (1 + r)^t
    const fvLumpSum = P * Math.pow(1 + r, t);

    // Future Value of Monthly SIP: M * (( (1+i)^N - 1 ) / i) * (1+i)
    const fvSIP = monthlyRate > 0
      ? M * ((Math.pow(1 + monthlyRate, months) - 1) / monthlyRate) * (1 + monthlyRate)
      : M * months;

    const totalMaturity = Math.round((fvLumpSum + fvSIP) * 100) / 100;
    const totalInvested = Math.round((P + M * months) * 100) / 100;
    const totalInterest = Math.round((totalMaturity - totalInvested) * 100) / 100;

    return {
      totalInvested,
      totalInterest,
      totalMaturity,
      wealthMultiplier: totalInvested > 0 ? (totalMaturity / totalInvested).toFixed(2) : '1.00'
    };
  }, [compoundInitialPrincipal, compoundMonthlyInvestment, compoundAnnualRate, compoundYears]);

  return (
    <div className="space-y-8 animate-fadeIn max-w-6xl mx-auto px-4 sm:px-6">
      {/* Header */}
      <div className="text-center max-w-3xl mx-auto space-y-2">
        <span className="px-3 py-1 rounded-full bg-blue-500/10 text-blue-400 font-mono text-xs font-semibold border border-blue-500/20">
          LPU TradeLearn Institutional Tool Suite
        </span>
        <h1 className="text-3xl sm:text-4xl font-black text-white tracking-tight">
          Comprehensive Financial & Risk Calculators
        </h1>
        <p className="text-slate-400 text-sm leading-relaxed">
          Formula-driven tools built to eliminate guesswork across trading position sizing, 
          risk-to-reward ratios, and Indian wealth-building instruments (FD, RD, PPF, NPS, SIP).
        </p>
      </div>

      {/* Calculator Tab Switcher */}
      <div className="flex justify-center overflow-x-auto pb-2 scrollbar-none">
        <div className="bg-slate-900/90 p-1.5 rounded-2xl border border-slate-800 flex space-x-1">
          {[
            { id: 'risk', label: 'Position Sizing', icon: ShieldCheck },
            { id: 'rr', label: 'Risk / Reward', icon: Scale },
            { id: 'pnl', label: 'Trade P&L', icon: TrendingUp },
            { id: 'fd', label: 'Fixed Deposit (FD)', icon: Landmark },
            { id: 'rd', label: 'Recurring Deposit (RD)', icon: PiggyBank },
            { id: 'ppf', label: 'Public Provident Fund', icon: Briefcase },
            { id: 'nps', label: 'NPS Pension', icon: Layers },
            { id: 'compound', label: 'Compound / SIP', icon: Sparkles }
          ].map((tab) => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as CalculatorTab)}
                className={`px-3.5 py-2 rounded-xl font-bold text-xs sm:text-sm transition flex items-center space-x-2 whitespace-nowrap ${
                  isActive
                    ? 'bg-blue-600 text-white shadow-md'
                    : 'text-slate-400 hover:text-white hover:bg-slate-800/60'
                }`}
              >
                <Icon className="w-4 h-4" />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* ========================================================= */}
      {/* 1. POSITION SIZING CALCULATOR */}
      {/* ========================================================= */}
      {activeTab === 'risk' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 bg-slate-900/60 border border-slate-800 rounded-2xl p-5 sm:p-7">
          <div className="lg:col-span-6 space-y-5">
            <div className="border-b border-slate-800 pb-3">
              <h2 className="text-lg font-bold text-white flex items-center space-x-2">
                <Calculator className="w-5 h-5 text-blue-400" />
                <span>Trade Parameters</span>
              </h2>
              <p className="text-xs text-slate-400 mt-0.5">
                Calculate the exact number of shares to buy so a stop-out never exceeds your planned 1% risk limit.
              </p>
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-slate-300 flex justify-between">
                <span>Account Balance (₹)</span>
                <span className="font-mono text-slate-400">₹{accountBalance.toLocaleString('en-IN')}</span>
              </label>
              <input
                type="number"
                min="1000"
                step="1000"
                value={accountBalance || ''}
                onChange={(e) => setAccountBalance(parseFloat(e.target.value) || 0)}
                className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3.5 py-2.5 text-white font-mono text-sm focus:outline-none focus:border-blue-500 transition"
              />
              <div className="flex gap-1.5 pt-1">
                {[50000, 100000, 250000, 500000].map((preset) => (
                  <button
                    key={preset}
                    onClick={() => setAccountBalance(preset)}
                    className="px-2 py-0.5 rounded bg-slate-800 hover:bg-slate-700 text-[10px] font-mono text-slate-300"
                  >
                    ₹{(preset / 1000)}k
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-slate-300 flex justify-between">
                <span>Max Account Risk Percentage (%)</span>
                <span className="font-mono text-blue-400 font-bold">{riskPercent}% of capital</span>
              </label>
              <input
                type="number"
                min="0.1"
                max="10"
                step="0.1"
                value={riskPercent || ''}
                onChange={(e) => setRiskPercent(parseFloat(e.target.value) || 0)}
                className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3.5 py-2.5 text-white font-mono text-sm focus:outline-none focus:border-blue-500 transition"
              />
              <div className="flex gap-1.5 pt-1">
                {[0.5, 1.0, 1.5, 2.0].map((pct) => (
                  <button
                    key={pct}
                    onClick={() => setRiskPercent(pct)}
                    className={`px-2.5 py-1 rounded text-xs font-mono font-medium transition ${
                      riskPercent === pct
                        ? 'bg-blue-600 text-white'
                        : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
                    }`}
                  >
                    {pct}%
                  </button>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-slate-300">Entry Price (₹)</label>
                <input
                  type="number"
                  step="0.05"
                  value={entryPrice || ''}
                  onChange={(e) => setEntryPrice(parseFloat(e.target.value) || 0)}
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3.5 py-2.5 text-white font-mono text-sm focus:outline-none focus:border-blue-500 transition"
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-slate-300">Stop Loss Price (₹)</label>
                <input
                  type="number"
                  step="0.05"
                  value={stopLossPrice || ''}
                  onChange={(e) => setStopLossPrice(parseFloat(e.target.value) || 0)}
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3.5 py-2.5 text-rose-300 font-mono text-sm focus:outline-none focus:border-rose-500 transition"
                />
              </div>
            </div>
          </div>

          <div className="lg:col-span-6 bg-slate-950/80 border border-slate-800/80 rounded-xl p-5 flex flex-col justify-between space-y-4">
            <div>
              <div className="border-b border-slate-800 pb-3 flex items-center justify-between">
                <span className="text-xs font-mono text-slate-400 uppercase tracking-wider font-semibold">
                  Sizing Recommendation
                </span>
                <span className="text-xs font-mono text-slate-400">
                  Risk/Share: ₹{riskCalculations.riskPerShare.toFixed(2)}
                </span>
              </div>

              <div className="my-5 p-4 rounded-xl bg-blue-500/10 border border-blue-500/20 text-center space-y-1">
                <div className="text-xs text-blue-300 font-medium">Recommended Position Size</div>
                <div className="text-4xl font-black text-blue-400 font-mono">
                  {riskCalculations.recommendedShares.toLocaleString('en-IN')} <span className="text-sm font-normal text-slate-400">shares</span>
                </div>
                <div className="text-xs text-slate-400 font-mono">
                  Total Exposure: ₹{riskCalculations.totalOrderCost.toLocaleString('en-IN')}
                </div>
              </div>

              <div className="space-y-2 text-xs">
                <div className="flex justify-between text-slate-300">
                  <span>Max Cash at Risk:</span>
                  <span className="font-mono text-rose-400 font-bold">₹{riskCalculations.maxRiskAmount.toLocaleString('en-IN')}</span>
                </div>
                <div className="flex justify-between text-slate-300">
                  <span>Capital Utilization:</span>
                  <span className="font-mono text-white font-bold">{riskCalculations.capitalUtilizationPercent}%</span>
                </div>
                {riskCalculations.isOverLeveraged && (
                  <div className="p-2.5 rounded bg-amber-500/15 border border-amber-500/30 text-amber-300 text-xs flex items-center space-x-2">
                    <AlertTriangle className="w-4 h-4 flex-shrink-0" />
                    <span>Position cost exceeds account balance. Consider widening stop or reducing risk percentage.</span>
                  </div>
                )}
              </div>
            </div>

            <div className="pt-3 border-t border-slate-800/80 text-xs text-slate-400 flex items-center justify-between">
              <span>Formula: Shares = Max Risk ₹ ÷ |Entry - Stop|</span>
              {onOpenApp && (
                <button onClick={onOpenApp} className="text-blue-400 hover:text-blue-300 font-semibold flex items-center space-x-1">
                  <span>Open Paper Terminal</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              )}
            </div>
          </div>
        </div>
      )}

      {/* ========================================================= */}
      {/* 2. RISK / REWARD RATIO CALCULATOR */}
      {/* ========================================================= */}
      {activeTab === 'rr' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 bg-slate-900/60 border border-slate-800 rounded-2xl p-5 sm:p-7">
          <div className="lg:col-span-6 space-y-5">
            <div className="border-b border-slate-800 pb-3 flex justify-between items-center">
              <div>
                <h2 className="text-lg font-bold text-white flex items-center space-x-2">
                  <Scale className="w-5 h-5 text-blue-400" />
                  <span>Risk / Reward Setup</span>
                </h2>
                <p className="text-xs text-slate-400 mt-0.5">
                  Evaluate mathematical viability before entering. Minimum institutional threshold is 1:1.5 R:R.
                </p>
              </div>
              <div className="bg-slate-950 p-1 rounded-lg border border-slate-800 flex space-x-1">
                <button
                  onClick={() => setRrSide('BUY')}
                  className={`px-3 py-1 rounded text-xs font-bold font-mono transition ${
                    rrSide === 'BUY' ? 'bg-emerald-600 text-white' : 'text-slate-400 hover:text-white'
                  }`}
                >
                  BUY
                </button>
                <button
                  onClick={() => setRrSide('SELL')}
                  className={`px-3 py-1 rounded text-xs font-bold font-mono transition ${
                    rrSide === 'SELL' ? 'bg-rose-600 text-white' : 'text-slate-400 hover:text-white'
                  }`}
                >
                  SELL
                </button>
              </div>
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-slate-300">Planned Entry Price (₹)</label>
              <input
                type="number"
                step="0.05"
                value={rrEntry || ''}
                onChange={(e) => setRrEntry(parseFloat(e.target.value) || 0)}
                className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3.5 py-2.5 text-white font-mono text-sm focus:outline-none focus:border-blue-500 transition"
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-rose-300">Stop Loss (₹)</label>
                <input
                  type="number"
                  step="0.05"
                  value={rrStop || ''}
                  onChange={(e) => setRrStop(parseFloat(e.target.value) || 0)}
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3.5 py-2.5 text-rose-300 font-mono text-sm focus:outline-none focus:border-rose-500 transition"
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-emerald-300">Profit Target (₹)</label>
                <input
                  type="number"
                  step="0.05"
                  value={rrTarget || ''}
                  onChange={(e) => setRrTarget(parseFloat(e.target.value) || 0)}
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3.5 py-2.5 text-emerald-300 font-mono text-sm focus:outline-none focus:border-emerald-500 transition"
                />
              </div>
            </div>
          </div>

          <div className="lg:col-span-6 bg-slate-950/80 border border-slate-800/80 rounded-xl p-5 flex flex-col justify-between space-y-4">
            <div>
              <div className="border-b border-slate-800 pb-3 flex items-center justify-between">
                <span className="text-xs font-mono text-slate-400 uppercase tracking-wider font-semibold">
                  Viability Assessment
                </span>
                <span className={`px-2 py-0.5 rounded text-[11px] font-bold font-mono ${
                  rrCalculations.isViable ? 'bg-emerald-500/20 text-emerald-400' : 'bg-rose-500/20 text-rose-400'
                }`}>
                  {rrCalculations.isViable ? '✓ MATHEMATICALLY SOUND' : '⚠️ SUB-OPTIMAL R:R'}
                </span>
              </div>

              <div className="my-5 p-4 rounded-xl bg-slate-900 border border-slate-800 text-center space-y-1">
                <div className="text-xs text-slate-400 font-medium">Risk-to-Reward Ratio</div>
                <div className="text-4xl font-black text-white font-mono">
                  1 : <span className={rrCalculations.isViable ? 'text-emerald-400' : 'text-rose-400'}>{rrCalculations.ratio}</span>
                </div>
                <div className="text-xs text-slate-400 font-mono">
                  For every ₹1.00 risked, potential gain is ₹{rrCalculations.ratio.toFixed(2)}
                </div>
              </div>

              <div className="space-y-2 text-xs">
                <div className="flex justify-between text-slate-300">
                  <span>Downside Risk / Share:</span>
                  <span className="font-mono text-rose-400 font-bold">₹{rrCalculations.riskPerShare.toFixed(2)} ({rrCalculations.percentageRisk}%)</span>
                </div>
                <div className="flex justify-between text-slate-300">
                  <span>Upside Target / Share:</span>
                  <span className="font-mono text-emerald-400 font-bold">₹{rrCalculations.rewardPerShare.toFixed(2)} ({rrCalculations.percentageGain}%)</span>
                </div>
              </div>
            </div>

            <div className="pt-3 border-t border-slate-800/80 text-xs text-slate-400">
              Formula: R:R = |Target - Entry| ÷ |Entry - Stop Loss|
            </div>
          </div>
        </div>
      )}

      {/* ========================================================= */}
      {/* 3. TRADE P&L CALCULATOR */}
      {/* ========================================================= */}
      {activeTab === 'pnl' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 bg-slate-900/60 border border-slate-800 rounded-2xl p-5 sm:p-7">
          <div className="lg:col-span-6 space-y-5">
            <div className="border-b border-slate-800 pb-3 flex justify-between items-center">
              <div>
                <h2 className="text-lg font-bold text-white flex items-center space-x-2">
                  <TrendingUp className="w-5 h-5 text-blue-400" />
                  <span>Trade Execution Net P&L</span>
                </h2>
                <p className="text-xs text-slate-400 mt-0.5">
                  Calculate gross vs net realized returns accounting for realistic regulatory taxes and fees.
                </p>
              </div>
              <div className="bg-slate-950 p-1 rounded-lg border border-slate-800 flex space-x-1">
                <button
                  onClick={() => setPnlSide('BUY')}
                  className={`px-3 py-1 rounded text-xs font-bold font-mono transition ${
                    pnlSide === 'BUY' ? 'bg-emerald-600 text-white' : 'text-slate-400 hover:text-white'
                  }`}
                >
                  BUY
                </button>
                <button
                  onClick={() => setPnlSide('SELL')}
                  className={`px-3 py-1 rounded text-xs font-bold font-mono transition ${
                    pnlSide === 'SELL' ? 'bg-rose-600 text-white' : 'text-slate-400 hover:text-white'
                  }`}
                >
                  SELL
                </button>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-slate-300">Entry Price (₹)</label>
                <input
                  type="number"
                  step="0.05"
                  value={pnlEntry || ''}
                  onChange={(e) => setPnlEntry(parseFloat(e.target.value) || 0)}
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3.5 py-2.5 text-white font-mono text-sm focus:outline-none focus:border-blue-500 transition"
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-slate-300">Exit Price (₹)</label>
                <input
                  type="number"
                  step="0.05"
                  value={pnlExit || ''}
                  onChange={(e) => setPnlExit(parseFloat(e.target.value) || 0)}
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3.5 py-2.5 text-white font-mono text-sm focus:outline-none focus:border-blue-500 transition"
                />
              </div>
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-slate-300">Quantity (Shares)</label>
              <input
                type="number"
                min="1"
                step="1"
                value={pnlQuantity || ''}
                onChange={(e) => setPnlQuantity(parseInt(e.target.value, 10) || 1)}
                className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3.5 py-2.5 text-white font-mono text-sm focus:outline-none focus:border-blue-500 transition"
              />
            </div>
          </div>

          <div className="lg:col-span-6 bg-slate-950/80 border border-slate-800/80 rounded-xl p-5 flex flex-col justify-between space-y-4">
            <div>
              <div className="border-b border-slate-800 pb-3 flex items-center justify-between">
                <span className="text-xs font-mono text-slate-400 uppercase tracking-wider font-semibold">
                  Net Settlement
                </span>
                <span className="text-xs font-mono text-slate-400">
                  Invested: ₹{pnlCalculations.investedCapital.toLocaleString('en-IN')}
                </span>
              </div>

              <div className={`my-4 p-4 rounded-xl border text-center space-y-1 ${
                pnlCalculations.isProfit
                  ? 'bg-emerald-500/10 border-emerald-500/30 text-emerald-300'
                  : 'bg-rose-500/10 border-rose-500/30 text-rose-300'
              }`}>
                <div className="text-xs font-semibold">Estimated Net Realized P&L</div>
                <div className={`text-3xl font-black font-mono ${pnlCalculations.isProfit ? 'text-emerald-400' : 'text-rose-400'}`}>
                  {pnlCalculations.isProfit ? '+' : ''}₹{pnlCalculations.netPnL.toLocaleString('en-IN', { minimumFractionDigits: 2 })}
                </div>
                <div className="text-xs font-bold font-mono">
                  Return on Capital: {pnlCalculations.percentageReturn >= 0 ? '+' : ''}{pnlCalculations.percentageReturn}%
                </div>
              </div>

              <div className="bg-slate-900 rounded-lg p-3 text-xs space-y-1.5 border border-slate-800 text-slate-300">
                <div className="flex justify-between">
                  <span>Gross Profit / Loss:</span>
                  <span className={`font-mono font-bold ${pnlCalculations.isProfit ? 'text-emerald-400' : 'text-rose-400'}`}>
                    ₹{pnlCalculations.grossPnL.toLocaleString('en-IN', { minimumFractionDigits: 2 })}
                  </span>
                </div>
                <div className="flex justify-between text-slate-400 text-[11px]">
                  <span>Total Turnover:</span>
                  <span className="font-mono">₹{pnlCalculations.turnover.toLocaleString('en-IN')}</span>
                </div>
                <div className="flex justify-between text-slate-400 text-[11px]">
                  <span>Estimated Statutory Taxes & STT:</span>
                  <span className="font-mono text-rose-400">-₹{pnlCalculations.estimatedTotalFees.toFixed(2)}</span>
                </div>
              </div>
            </div>

            <div className="pt-3 border-t border-slate-800/80 text-xs text-slate-400">
              Long P&L: (Exit - Entry) × Qty | Short P&L: (Entry - Exit) × Qty
            </div>
          </div>
        </div>
      )}

      {/* ========================================================= */}
      {/* 4. FIXED DEPOSIT (FD) CALCULATOR */}
      {/* ========================================================= */}
      {activeTab === 'fd' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 bg-slate-900/60 border border-slate-800 rounded-2xl p-5 sm:p-7">
          <div className="lg:col-span-6 space-y-5">
            <div className="border-b border-slate-800 pb-3">
              <h2 className="text-lg font-bold text-white flex items-center space-x-2">
                <Landmark className="w-5 h-5 text-amber-400" />
                <span>Fixed Deposit (FD) Parameters</span>
              </h2>
              <p className="text-xs text-slate-400 mt-0.5">
                Calculate interest compounding on guaranteed bank term deposits (Standard RBI quarterly compounding).
              </p>
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-slate-300 flex justify-between">
                <span>Principal Deposit Amount (₹)</span>
                <span className="font-mono text-amber-400">₹{fdPrincipal.toLocaleString('en-IN')}</span>
              </label>
              <input
                type="number"
                min="1000"
                step="5000"
                value={fdPrincipal || ''}
                onChange={(e) => setFdPrincipal(parseFloat(e.target.value) || 0)}
                className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3.5 py-2.5 text-white font-mono text-sm focus:outline-none focus:border-amber-500 transition"
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-slate-300">Annual Interest Rate (%)</label>
                <input
                  type="number"
                  min="3.0"
                  max="12.0"
                  step="0.05"
                  value={fdRate || ''}
                  onChange={(e) => setFdRate(parseFloat(e.target.value) || 0)}
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3.5 py-2.5 text-white font-mono text-sm focus:outline-none focus:border-amber-500 transition"
                />
                <span className="text-[10px] text-slate-500 block">Benchmark: ~6.8%–7.25% (SBI/HDFC 2024–2026)</span>
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-slate-300">Tenure (Years)</label>
                <input
                  type="number"
                  min="1"
                  max="10"
                  step="0.5"
                  value={fdTenureYears || ''}
                  onChange={(e) => setFdTenureYears(parseFloat(e.target.value) || 1)}
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3.5 py-2.5 text-white font-mono text-sm focus:outline-none focus:border-amber-500 transition"
                />
              </div>
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-slate-300">Compounding Frequency</label>
              <div className="grid grid-cols-3 gap-2">
                {[
                  { id: 'quarterly', label: 'Quarterly (Standard)' },
                  { id: 'monthly', label: 'Monthly' },
                  { id: 'annual', label: 'Annual' }
                ].map((freq) => (
                  <button
                    key={freq.id}
                    onClick={() => setFdCompoundingFrequency(freq.id as any)}
                    className={`py-2 rounded-lg text-xs font-medium border transition ${
                      fdCompoundingFrequency === freq.id
                        ? 'bg-amber-500/20 border-amber-500/50 text-amber-300'
                        : 'bg-slate-950 border-slate-800 text-slate-400 hover:text-white'
                    }`}
                  >
                    {freq.label}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="lg:col-span-6 bg-slate-950/80 border border-slate-800/80 rounded-xl p-5 flex flex-col justify-between space-y-4">
            <div>
              <div className="border-b border-slate-800 pb-3 flex items-center justify-between">
                <span className="text-xs font-mono text-slate-400 uppercase tracking-wider font-semibold">
                  Maturity Projection
                </span>
                <span className="text-xs font-mono text-amber-400">
                  Rate: {fdRate}% p.a.
                </span>
              </div>

              <div className="my-5 p-4 rounded-xl bg-amber-500/10 border border-amber-500/20 text-center space-y-1">
                <div className="text-xs text-amber-300 font-medium">Total Maturity Value</div>
                <div className="text-4xl font-black text-amber-400 font-mono">
                  ₹{fdCalculations.maturityAmount.toLocaleString('en-IN', { maximumFractionDigits: 0 })}
                </div>
                <div className="text-xs text-slate-400 font-mono">
                  Total Interest Earned: +₹{fdCalculations.totalInterest.toLocaleString('en-IN', { maximumFractionDigits: 0 })}
                </div>
              </div>

              <div className="space-y-2 text-xs">
                <div className="flex justify-between text-slate-300">
                  <span>Invested Principal:</span>
                  <span className="font-mono text-white font-bold">₹{fdCalculations.principal.toLocaleString('en-IN')}</span>
                </div>
                <div className="flex justify-between text-slate-300">
                  <span>Effective Annual Yield:</span>
                  <span className="font-mono text-amber-400 font-bold">{fdCalculations.effectiveYield}%</span>
                </div>
                <div className="p-2.5 rounded bg-slate-900 border border-slate-800 text-slate-400 text-[11px] space-y-1">
                  <div className="font-semibold text-slate-300">Tax & TDS Caveats:</div>
                  <p>• TDS applies if interest exceeds ₹40,000/year (₹50,000 for senior citizens) under Section 194A.</p>
                  <p>• Interest is added to your income and taxed at your slab rate.</p>
                </div>
              </div>
            </div>

            <div className="pt-3 border-t border-slate-800/80 text-[11px] text-slate-500">
              Formula: A = P × (1 + r/n)^(n×t). Guaranteed returns based on chosen bank creditworthiness.
            </div>
          </div>
        </div>
      )}

      {/* ========================================================= */}
      {/* 5. RECURRING DEPOSIT (RD) CALCULATOR */}
      {/* ========================================================= */}
      {activeTab === 'rd' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 bg-slate-900/60 border border-slate-800 rounded-2xl p-5 sm:p-7">
          <div className="lg:col-span-6 space-y-5">
            <div className="border-b border-slate-800 pb-3">
              <h2 className="text-lg font-bold text-white flex items-center space-x-2">
                <PiggyBank className="w-5 h-5 text-emerald-400" />
                <span>Recurring Deposit (RD) Parameters</span>
              </h2>
              <p className="text-xs text-slate-400 mt-0.5">
                Simulate disciplined monthly savings with quarterly compounded interest according to Indian banking rules.
              </p>
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-slate-300 flex justify-between">
                <span>Monthly Deposit Amount (₹)</span>
                <span className="font-mono text-emerald-400">₹{rdMonthlyDeposit.toLocaleString('en-IN')} / month</span>
              </label>
              <input
                type="number"
                min="500"
                step="500"
                value={rdMonthlyDeposit || ''}
                onChange={(e) => setRdMonthlyDeposit(parseFloat(e.target.value) || 0)}
                className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3.5 py-2.5 text-white font-mono text-sm focus:outline-none focus:border-emerald-500 transition"
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-slate-300">Annual Interest Rate (%)</label>
                <input
                  type="number"
                  min="3.0"
                  max="12.0"
                  step="0.05"
                  value={rdRate || ''}
                  onChange={(e) => setRdRate(parseFloat(e.target.value) || 0)}
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3.5 py-2.5 text-white font-mono text-sm focus:outline-none focus:border-emerald-500 transition"
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-slate-300">Tenure (Months)</label>
                <input
                  type="number"
                  min="6"
                  max="120"
                  step="6"
                  value={rdTenureMonths || ''}
                  onChange={(e) => setRdTenureMonths(parseInt(e.target.value, 10) || 12)}
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3.5 py-2.5 text-white font-mono text-sm focus:outline-none focus:border-emerald-500 transition"
                />
                <span className="text-[10px] text-slate-500 block">{(rdTenureMonths / 12).toFixed(1)} years</span>
              </div>
            </div>
          </div>

          <div className="lg:col-span-6 bg-slate-950/80 border border-slate-800/80 rounded-xl p-5 flex flex-col justify-between space-y-4">
            <div>
              <div className="border-b border-slate-800 pb-3 flex items-center justify-between">
                <span className="text-xs font-mono text-slate-400 uppercase tracking-wider font-semibold">
                  Maturity Breakdown
                </span>
                <span className="text-xs font-mono text-emerald-400">
                  Total Deposits: {rdTenureMonths}
                </span>
              </div>

              <div className="my-5 p-4 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-center space-y-1">
                <div className="text-xs text-emerald-300 font-medium">Total Maturity Amount</div>
                <div className="text-4xl font-black text-emerald-400 font-mono">
                  ₹{rdCalculations.maturityAmount.toLocaleString('en-IN', { maximumFractionDigits: 0 })}
                </div>
                <div className="text-xs text-slate-400 font-mono">
                  Wealth Gain: +₹{rdCalculations.totalInterest.toLocaleString('en-IN', { maximumFractionDigits: 0 })}
                </div>
              </div>

              <div className="space-y-2 text-xs">
                <div className="flex justify-between text-slate-300">
                  <span>Total Amount Invested:</span>
                  <span className="font-mono text-white font-bold">₹{rdCalculations.totalInvested.toLocaleString('en-IN')}</span>
                </div>
                <div className="flex justify-between text-slate-300">
                  <span>Interest Earned:</span>
                  <span className="font-mono text-emerald-400 font-bold">₹{rdCalculations.totalInterest.toLocaleString('en-IN')}</span>
                </div>
              </div>
            </div>

            <div className="pt-3 border-t border-slate-800/80 text-[11px] text-slate-500">
              Note: Premature withdrawals in recurring deposits typically incur a 1% penalty on the applicable interest rate.
            </div>
          </div>
        </div>
      )}

      {/* ========================================================= */}
      {/* 6. PUBLIC PROVIDENT FUND (PPF) CALCULATOR */}
      {/* ========================================================= */}
      {activeTab === 'ppf' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 bg-slate-900/60 border border-slate-800 rounded-2xl p-5 sm:p-7">
          <div className="lg:col-span-6 space-y-5">
            <div className="border-b border-slate-800 pb-3">
              <h2 className="text-lg font-bold text-white flex items-center space-x-2">
                <Briefcase className="w-5 h-5 text-indigo-400" />
                <span>Public Provident Fund (PPF)</span>
              </h2>
              <p className="text-xs text-slate-400 mt-0.5">
                Government-backed sovereign savings scheme with 15-year maturity and tax-free EEE status.
              </p>
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-slate-300 flex justify-between">
                <span>Annual Contribution (₹)</span>
                <span className="font-mono text-indigo-400">₹{ppfAnnualContribution.toLocaleString('en-IN')} / year</span>
              </label>
              <input
                type="number"
                min="500"
                max="150000"
                step="5000"
                value={ppfAnnualContribution || ''}
                onChange={(e) => setPpfAnnualContribution(Math.min(150000, parseFloat(e.target.value) || 0))}
                className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3.5 py-2.5 text-white font-mono text-sm focus:outline-none focus:border-indigo-500 transition"
              />
              <span className="text-[10px] text-slate-500 block">Maximum legal limit: ₹1,50,000 per financial year (Section 80C)</span>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-slate-300">Govt Mandated Rate (%)</label>
                <input
                  type="number"
                  disabled
                  value={ppfRate}
                  className="w-full bg-slate-900 border border-slate-800 rounded-xl px-3.5 py-2.5 text-indigo-300 font-mono text-sm cursor-not-allowed"
                />
                <span className="text-[10px] text-slate-500 block">Quarterly reset by Ministry of Finance (7.1% p.a.)</span>
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-slate-300">Tenure (Years)</label>
                <select
                  value={ppfTenureYears}
                  onChange={(e) => setPpfTenureYears(parseInt(e.target.value, 10))}
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3.5 py-2.5 text-white font-mono text-sm focus:outline-none focus:border-indigo-500 transition"
                >
                  <option value={15}>15 Years (Base Maturity)</option>
                  <option value={20}>20 Years (1 Extension)</option>
                  <option value={25}>25 Years (2 Extensions)</option>
                  <option value={30}>30 Years (3 Extensions)</option>
                </select>
              </div>
            </div>
          </div>

          <div className="lg:col-span-6 bg-slate-950/80 border border-slate-800/80 rounded-xl p-5 flex flex-col justify-between space-y-4">
            <div>
              <div className="border-b border-slate-800 pb-3 flex items-center justify-between">
                <span className="text-xs font-mono text-slate-400 uppercase tracking-wider font-semibold">
                  Tax-Free Corpus (EEE)
                </span>
                <span className="text-xs font-mono text-indigo-400">
                  {ppfTenureYears} Year Lock-in
                </span>
              </div>

              <div className="my-5 p-4 rounded-xl bg-indigo-500/10 border border-indigo-500/20 text-center space-y-1">
                <div className="text-xs text-indigo-300 font-medium">Estimated Maturity Value</div>
                <div className="text-4xl font-black text-indigo-400 font-mono">
                  ₹{ppfCalculations.maturityAmount.toLocaleString('en-IN', { maximumFractionDigits: 0 })}
                </div>
                <div className="text-xs text-slate-400 font-mono">
                  Interest Earned: +₹{ppfCalculations.totalInterest.toLocaleString('en-IN', { maximumFractionDigits: 0 })}
                </div>
              </div>

              <div className="space-y-2 text-xs">
                <div className="flex justify-between text-slate-300">
                  <span>Total Principal Contributed:</span>
                  <span className="font-mono text-white font-bold">₹{ppfCalculations.totalInvested.toLocaleString('en-IN')}</span>
                </div>
                <div className="flex justify-between text-slate-300">
                  <span>Tax Status:</span>
                  <span className="font-mono text-emerald-400 font-bold">100% Tax Free (Exempt-Exempt-Exempt)</span>
                </div>
              </div>
            </div>

            <div className="pt-3 border-t border-slate-800/80 text-[11px] text-slate-500">
              Statutory notice: Interest is calculated monthly on the minimum balance between the 5th and last day of the month, compounded annually.
            </div>
          </div>
        </div>
      )}

      {/* ========================================================= */}
      {/* 7. NATIONAL PENSION SYSTEM (NPS) */}
      {/* ========================================================= */}
      {activeTab === 'nps' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 bg-slate-900/60 border border-slate-800 rounded-2xl p-5 sm:p-7">
          <div className="lg:col-span-6 space-y-5">
            <div className="border-b border-slate-800 pb-3">
              <h2 className="text-lg font-bold text-white flex items-center space-x-2">
                <Layers className="w-5 h-5 text-teal-400" />
                <span>NPS Retirement Corpus & Pension</span>
              </h2>
              <p className="text-xs text-slate-400 mt-0.5">
                PFRDA-regulated market-linked pension scheme with mandatory annuity conversion at age 60.
              </p>
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-slate-300 flex justify-between">
                <span>Monthly Contribution (₹)</span>
                <span className="font-mono text-teal-400">₹{npsMonthlyContribution.toLocaleString('en-IN')} / month</span>
              </label>
              <input
                type="number"
                min="500"
                step="1000"
                value={npsMonthlyContribution || ''}
                onChange={(e) => setNpsMonthlyContribution(parseFloat(e.target.value) || 0)}
                className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3.5 py-2.5 text-white font-mono text-sm focus:outline-none focus:border-teal-500 transition"
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-slate-300">Current Age</label>
                <input
                  type="number"
                  min="18"
                  max="59"
                  value={npsCurrentAge || ''}
                  onChange={(e) => setNpsCurrentAge(parseInt(e.target.value, 10) || 18)}
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3.5 py-2.5 text-white font-mono text-sm focus:outline-none focus:border-teal-500 transition"
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-slate-300">Expected Annual Return (%)</label>
                <input
                  type="number"
                  min="6.0"
                  max="15.0"
                  step="0.5"
                  value={npsExpectedReturn || ''}
                  onChange={(e) => setNpsExpectedReturn(parseFloat(e.target.value) || 10.0)}
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3.5 py-2.5 text-white font-mono text-sm focus:outline-none focus:border-teal-500 transition"
                />
              </div>
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-slate-300 flex justify-between">
                <span>Annuity Purchase Allocation (%)</span>
                <span className="font-mono text-teal-400 font-bold">{npsAnnuityPercent}% (Min 40% legal)</span>
              </label>
              <input
                type="range"
                min="40"
                max="100"
                step="5"
                value={npsAnnuityPercent}
                onChange={(e) => setNpsAnnuityPercent(parseInt(e.target.value, 10))}
                className="w-full accent-teal-500 cursor-pointer"
              />
            </div>
          </div>

          <div className="lg:col-span-6 bg-slate-950/80 border border-slate-800/80 rounded-xl p-5 flex flex-col justify-between space-y-4">
            <div>
              <div className="border-b border-slate-800 pb-3 flex items-center justify-between">
                <span className="text-xs font-mono text-slate-400 uppercase tracking-wider font-semibold">
                  Retirement Corpus & Pension at 60
                </span>
                <span className="text-xs font-mono text-teal-400">
                  {npsCalculations.years} Years Investment Horizon
                </span>
              </div>

              <div className="my-5 p-4 rounded-xl bg-teal-500/10 border border-teal-500/20 text-center space-y-1">
                <div className="text-xs text-teal-300 font-medium">Total Retirement Corpus at Age 60</div>
                <div className="text-4xl font-black text-teal-400 font-mono">
                  ₹{npsCalculations.corpus.toLocaleString('en-IN', { maximumFractionDigits: 0 })}
                </div>
                <div className="text-xs text-slate-400 font-mono">
                  Invested: ₹{npsCalculations.totalInvested.toLocaleString('en-IN')} | Gain: ₹{npsCalculations.totalGain.toLocaleString('en-IN')}
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3 text-xs">
                <div className="p-3 rounded-lg bg-slate-900 border border-slate-800 space-y-1">
                  <span className="text-slate-400 text-[10px] block">Tax-Free Lump Sum (60%)</span>
                  <span className="font-mono text-white font-bold text-sm">
                    ₹{npsCalculations.lumpSumAmount.toLocaleString('en-IN', { maximumFractionDigits: 0 })}
                  </span>
                </div>
                <div className="p-3 rounded-lg bg-slate-900 border border-slate-800 space-y-1">
                  <span className="text-slate-400 text-[10px] block">Monthly Pension (@ 6% Annuity)</span>
                  <span className="font-mono text-teal-400 font-bold text-sm">
                    ₹{npsCalculations.monthlyPension.toLocaleString('en-IN', { maximumFractionDigits: 0 })} / mo
                  </span>
                </div>
              </div>
            </div>

            <div className="pt-3 border-t border-slate-800/80 text-[11px] text-slate-500">
              Tax benefit: Deductions up to ₹1.5L under 80CCD(1) plus exclusive ₹50,000 under 80CCD(1B). Returns are market-linked and not guaranteed.
            </div>
          </div>
        </div>
      )}

      {/* ========================================================= */}
      {/* 8. COMPOUND GROWTH & SIP CALCULATOR */}
      {/* ========================================================= */}
      {activeTab === 'compound' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 bg-slate-900/60 border border-slate-800 rounded-2xl p-5 sm:p-7">
          <div className="lg:col-span-6 space-y-5">
            <div className="border-b border-slate-800 pb-3">
              <h2 className="text-lg font-bold text-white flex items-center space-x-2">
                <Sparkles className="w-5 h-5 text-purple-400" />
                <span>Compound Growth & SIP Modeler</span>
              </h2>
              <p className="text-xs text-slate-400 mt-0.5">
                Simulate long-term wealth compounding combining initial lump sum and monthly systematic contributions.
              </p>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-slate-300">Initial Lump Sum (₹)</label>
                <input
                  type="number"
                  min="0"
                  step="5000"
                  value={compoundInitialPrincipal || ''}
                  onChange={(e) => setCompoundInitialPrincipal(parseFloat(e.target.value) || 0)}
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3.5 py-2.5 text-white font-mono text-sm focus:outline-none focus:border-purple-500 transition"
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-slate-300">Monthly SIP Contribution (₹)</label>
                <input
                  type="number"
                  min="500"
                  step="1000"
                  value={compoundMonthlyInvestment || ''}
                  onChange={(e) => setCompoundMonthlyInvestment(parseFloat(e.target.value) || 0)}
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3.5 py-2.5 text-white font-mono text-sm focus:outline-none focus:border-purple-500 transition"
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-slate-300">Expected Annual Return (%)</label>
                <input
                  type="number"
                  min="1.0"
                  max="30.0"
                  step="0.5"
                  value={compoundAnnualRate || ''}
                  onChange={(e) => setCompoundAnnualRate(parseFloat(e.target.value) || 12.0)}
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3.5 py-2.5 text-white font-mono text-sm focus:outline-none focus:border-purple-500 transition"
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-slate-300">Time Horizon (Years)</label>
                <input
                  type="number"
                  min="1"
                  max="40"
                  step="1"
                  value={compoundYears || ''}
                  onChange={(e) => setCompoundYears(parseInt(e.target.value, 10) || 10)}
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3.5 py-2.5 text-white font-mono text-sm focus:outline-none focus:border-purple-500 transition"
                />
              </div>
            </div>
          </div>

          <div className="lg:col-span-6 bg-slate-950/80 border border-slate-800/80 rounded-xl p-5 flex flex-col justify-between space-y-4">
            <div>
              <div className="border-b border-slate-800 pb-3 flex items-center justify-between">
                <span className="text-xs font-mono text-slate-400 uppercase tracking-wider font-semibold">
                  Compounded Maturity Projection
                </span>
                <span className="text-xs font-mono text-purple-400">
                  {compoundYears} Years @ {compoundAnnualRate}%
                </span>
              </div>

              <div className="my-5 p-4 rounded-xl bg-purple-500/10 border border-purple-500/20 text-center space-y-1">
                <div className="text-xs text-purple-300 font-medium">Estimated Maturity Wealth</div>
                <div className="text-4xl font-black text-purple-400 font-mono">
                  ₹{compoundCalculations.totalMaturity.toLocaleString('en-IN', { maximumFractionDigits: 0 })}
                </div>
                <div className="text-xs text-slate-400 font-mono">
                  Wealth Multiplier: <strong className="text-white">{compoundCalculations.wealthMultiplier}x</strong>
                </div>
              </div>

              <div className="space-y-2 text-xs">
                <div className="flex justify-between text-slate-300">
                  <span>Total Capital Invested:</span>
                  <span className="font-mono text-white font-bold">₹{compoundCalculations.totalInvested.toLocaleString('en-IN')}</span>
                </div>
                <div className="flex justify-between text-slate-300">
                  <span>Estimated Compounded Gains:</span>
                  <span className="font-mono text-purple-400 font-bold">₹{compoundCalculations.totalInterest.toLocaleString('en-IN')}</span>
                </div>
              </div>
            </div>

            <div className="pt-3 border-t border-slate-800/80 text-[11px] text-slate-500">
              Disclaimer: Market investments in equities/mutual funds are subject to market volatility. Projections do not constitute financial advice.
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

import React from 'react';
import { 
  TrendingUp, 
  ShieldAlert, 
  CheckCircle2, 
  ArrowRight, 
  BarChart2, 
  BookOpen, 
  Crosshair, 
  Layers, 
  FileText, 
  Bot, 
  Award,
  Zap
} from 'lucide-react';
import { CandlestickChart } from '../charts/CandlestickChart';
import { generateCandlestickSeries } from '../../data/marketData';
import { BrandLogo } from '../common/BrandLogo';

interface LandingPageProps {
  onStartLearning: () => void;
  onLogin: () => void;
  onNavigatePublic?: (route: string) => void;
  onNavigateTab?: (tab: string) => void;
}

export const LandingPage: React.FC<LandingPageProps> = ({ onStartLearning, onLogin, onNavigatePublic, onNavigateTab }) => {
  const sampleCandles = generateCandlestickSeries(24362, 35, 0.002);

  return (
    <div className="min-h-screen bg-background text-slate-100 flex flex-col">
      {/* 1. Header (PRD Section 2) */}
      <header className="border-b border-slate-800 bg-background/80 backdrop-blur-md sticky top-0 z-30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <BrandLogo size="md" />

          <nav className="hidden md:flex items-center space-x-6 text-sm text-slate-300">
            <button onClick={() => onNavigatePublic ? onNavigatePublic('/learn') : window.location.assign('/learn')} className="hover:text-white transition">Academy & Guides</button>
            <button onClick={() => onNavigatePublic ? onNavigatePublic('/blog') : window.location.assign('/blog')} className="hover:text-white transition text-trade-accent font-semibold">Blog</button>
            <a href="#how-it-works" className="hover:text-white transition">How It Works</a>
            <a href="#learning" className="hover:text-white transition">Simulator</a>
            <button onClick={() => onNavigatePublic ? onNavigatePublic('/about') : window.location.assign('/about')} className="hover:text-white transition">About</button>
            <button onClick={() => onNavigatePublic ? onNavigatePublic('/faq') : window.location.assign('/faq')} className="hover:text-white transition">FAQ</button>
          </nav>

          <div className="flex items-center space-x-3">
            <button
              onClick={onLogin}
              className="px-4 py-2 text-sm font-medium text-slate-300 hover:text-white transition"
            >
              Login
            </button>
            <button
              onClick={onStartLearning}
              className="px-4 py-2 rounded-xs text-sm font-semibold bg-trade-green hover:bg-emerald-500 text-slate-950 transition btn-terminal"
            >
              Get Started
            </button>
          </div>
        </div>
      </header>

      {/* 2. Critical Disclaimer Banner (PRD Section 2) */}
      <div className="bg-amber-500/10 border-b border-amber-500/20 py-2 px-4 text-center">
        <div className="inline-flex items-center space-x-2 text-xs font-semibold text-amber-400">
          <ShieldAlert className="w-4 h-4" />
          <span>Paper Trading Only — No Real Money Trading</span>
        </div>
      </div>

      {/* 3. Hero Section (PRD Section 2) */}
      <section className="relative overflow-hidden pt-16 pb-24 border-b border-slate-800/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center max-w-3xl mx-auto">
            <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-slate-800/80 border border-slate-700 text-xs text-slate-300 font-medium mb-6">
              <Zap className="w-3.5 h-3.5 text-trade-green" />
              <span>Diagnostic-Driven Trader Skill Acceleration</span>
            </div>

            <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold tracking-tight text-white mb-6">
              Learn • Practice •{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-trade-green via-emerald-400 to-sky-400">
                Master
              </span>
            </h1>

            <p className="text-base sm:text-xl text-slate-300 mb-6 leading-relaxed">
              Learn from beginner fundamentals to advanced trading concepts using real market data, interactive chart practice, paper trading, strategy testing, and performance analytics.
            </p>

            {/* Interactive Chart Teaser Preview (Stacked directly after copy) */}
            <div className="w-full max-w-4xl mx-auto mb-8">
              <div className="bg-slate-900/90 rounded-sm border border-slate-800 p-3 sm:p-6">
                <div className="flex flex-wrap items-center justify-between mb-3 pb-2 border-b border-slate-800 gap-2">
                  <div className="flex items-center space-x-2">
                    <div className="flex space-x-1.5">
                      <div className="w-2.5 h-2.5 rounded-full bg-rose-500/80"></div>
                      <div className="w-2.5 h-2.5 rounded-full bg-amber-500/80"></div>
                      <div className="w-2.5 h-2.5 rounded-full bg-emerald-500/80"></div>
                    </div>
                    <span className="text-xs font-mono text-slate-400">NIFTY 50 (5m) • Live Paper Simulator</span>
                  </div>
                  <div className="text-[10px] sm:text-xs font-mono text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded-xs border border-emerald-500/20">
                    Pre-Trade Risk Calculator (1:3 R:R)
                  </div>
                </div>

                <CandlestickChart
                  candles={sampleCandles}
                  symbol="NIFTY 50"
                  timeframe="5 MIN"
                  height={280}
                  entryLine={24320}
                  stopLine={24290}
                  targetLine={24410}
                  showVolume={true}
                />
              </div>
            </div>

            {/* Primary & Secondary Full-Width CTAs */}
            <div className="w-full flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-4 mb-8">
              <button
                onClick={onStartLearning}
                className="w-full sm:w-auto px-8 py-4 min-h-[48px] rounded-xs text-base font-bold bg-trade-green hover:bg-emerald-500 text-slate-950 flex items-center justify-center space-x-2 transition cursor-pointer btn-terminal"
              >
                <span>START LEARNING</span>
                <ArrowRight className="w-5 h-5" />
              </button>

              <button
                onClick={onLogin}
                className="w-full sm:w-auto px-8 py-4 min-h-[48px] rounded-xs text-base font-semibold bg-slate-800 hover:bg-slate-750 text-white border border-slate-700 flex items-center justify-center space-x-2 transition cursor-pointer btn-terminal"
              >
                <span>LOGIN</span>
              </button>
            </div>

            {/* Micro Highlights */}
            <div className="w-full grid grid-cols-2 md:grid-cols-4 gap-3 text-left pt-4 border-t border-slate-800">
              <div className="flex items-center space-x-2 text-xs text-slate-400">
                <CheckCircle2 className="w-4 h-4 text-trade-green flex-shrink-0" />
                <span>Diagnostic Assessment</span>
              </div>
              <div className="flex items-center space-x-2 text-xs text-slate-400">
                <CheckCircle2 className="w-4 h-4 text-trade-green flex-shrink-0" />
                <span>₹1,00,000 Virtual Capital</span>
              </div>
              <div className="flex items-center space-x-2 text-xs text-slate-400">
                <CheckCircle2 className="w-4 h-4 text-trade-green flex-shrink-0" />
                <span>Real NIFTY 50 Candlesticks</span>
              </div>
              <div className="flex items-center space-x-2 text-xs text-slate-400">
                <CheckCircle2 className="w-4 h-4 text-trade-green flex-shrink-0" />
                <span>AI Process Review Coach</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Product Workflow Steps (PRD Section 1) */}
      <section id="how-it-works" className="py-20 bg-background-subtle border-b border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <h2 className="text-3xl font-extrabold text-white">The Structured LPU TradeLearn Flow</h2>
            <p className="text-slate-400 text-sm mt-2">
              The user chooses where they think they are. The system tests where they actually are. The platform then teaches what they need next.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-5 gap-4 relative">
            {[
              { step: '01', title: 'Experience Level', desc: 'Select your declared trading background (asked only once).' },
              { step: '02', title: 'Diagnostic Test', desc: '15 questions testing market basics, chart reading & risk sizing.' },
              { step: '03', title: 'Skill Assessment', desc: 'Detailed breakdown comparing declared vs verified skill.' },
              { step: '04', title: 'Personalized Plan', desc: '7-level locked/unlocked roadmap tailored to your gaps.' },
              { step: '05', title: 'Paper Account', desc: 'Simulate with ₹1,00,000 virtual balance & real NIFTY data.' }
            ].map((s, idx) => (
              <div key={idx} className="bg-background-card border border-slate-800 rounded-sm p-5 relative group hover:border-slate-700 transition">
                <div className="text-2xl font-extrabold font-mono text-emerald-400 mb-2">{s.step}</div>
                <h3 className="text-base font-bold text-slate-100 mb-1">{s.title}</h3>
                <p className="text-xs text-slate-400 leading-relaxed">{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Feature Highlights */}
      <section id="features" className="py-20 border-b border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <h2 className="text-3xl font-extrabold text-white">Engineered for Real Trader Competency</h2>
            <p className="text-slate-400 text-sm mt-2">
              Beyond theory: practice with hidden market replays, mandatory risk math, and structured journaling.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-background-card border border-slate-800 rounded-sm p-6 hover:border-slate-700 transition">
              <div className="w-12 h-12 rounded-xs bg-emerald-500/10 text-trade-green flex items-center justify-center mb-4">
                <Crosshair className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-bold text-white mb-2">Hidden Candle Replay Practice</h3>
              <p className="text-xs text-slate-400 leading-relaxed">
                Make decisions on historical charts before future candles are revealed. Receive automated scoring on entry, stop placement, and risk-to-reward.
              </p>
            </div>

            <div className="bg-background-card border border-slate-800 rounded-sm p-6 hover:border-slate-700 transition">
              <div className="w-12 h-12 rounded-xs bg-sky-500/10 text-sky-400 flex items-center justify-center mb-4">
                <BarChart2 className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-bold text-white mb-2">Pre-Trade Risk Calculator</h3>
              <p className="text-xs text-slate-400 leading-relaxed">
                Never place a blind trade. See exact Rupee risk per share, total monetary risk, and risk-to-reward ratio before clicking Buy or Sell.
              </p>
            </div>

            <div className="bg-background-card border border-slate-800 rounded-sm p-6 hover:border-slate-700 transition">
              <div className="w-12 h-12 rounded-xs bg-purple-500/10 text-purple-400 flex items-center justify-center mb-4">
                <Bot className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-bold text-white mb-2">Pedagogical AI Coach</h3>
              <p className="text-xs text-slate-400 leading-relaxed">
                An AI mentor that diagnoses your trade logs, explains why setups failed, and enforces discipline without ever offering financial signals.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 6. Footer */}
      <footer className="py-12 bg-background-subtle border-t border-slate-800 text-slate-400 text-xs">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          {/* Public Educational Directory Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 pt-2 pb-6 border-b border-slate-800/80">
            <div>
              <div className="text-white font-bold text-xs uppercase tracking-wider mb-3">Curriculum Guides</div>
              <ul className="space-y-2 text-slate-400">
                <li><button onClick={() => onNavigatePublic ? onNavigatePublic('/learn/trading-basics') : window.location.assign('/learn/trading-basics')} className="hover:text-white transition">Trading Basics</button></li>
                <li><button onClick={() => onNavigatePublic ? onNavigatePublic('/learn/candlesticks') : window.location.assign('/learn/candlesticks')} className="hover:text-white transition">Candlestick Patterns</button></li>
                <li><button onClick={() => onNavigatePublic ? onNavigatePublic('/learn/technical-analysis') : window.location.assign('/learn/technical-analysis')} className="hover:text-white transition">Technical Analysis</button></li>
                <li><button onClick={() => onNavigatePublic ? onNavigatePublic('/learn/risk-management') : window.location.assign('/learn/risk-management')} className="hover:text-white transition">Risk Management</button></li>
              </ul>
            </div>
            <div>
              <div className="text-white font-bold text-xs uppercase tracking-wider mb-3">Simulation Practice</div>
              <ul className="space-y-2 text-slate-400">
                <li><button onClick={() => onNavigatePublic ? onNavigatePublic('/chart-training-guide') : window.location.assign('/chart-training-guide')} className="hover:text-white transition">Chart Training Guide</button></li>
                <li><button onClick={() => onNavigatePublic ? onNavigatePublic('/paper-trading-guide') : window.location.assign('/paper-trading-guide')} className="hover:text-white transition">Paper Trading Guide</button></li>
                <li><button onClick={() => onNavigatePublic ? onNavigatePublic('/learn/trading-psychology') : window.location.assign('/learn/trading-psychology')} className="hover:text-white transition">Trading Psychology</button></li>
                <li><button onClick={() => onNavigatePublic ? onNavigatePublic('/learn') : window.location.assign('/learn')} className="hover:text-white transition">Full Academy Catalog</button></li>
              </ul>
            </div>
            <div>
              <div className="text-white font-bold text-xs uppercase tracking-wider mb-3">Platform & Research</div>
              <ul className="space-y-2 text-slate-400">
                <li><button onClick={() => onNavigatePublic ? onNavigatePublic('/blog') : window.location.assign('/blog')} className="hover:text-white transition">Trading Education Blog</button></li>
                <li><button onClick={() => onNavigatePublic ? onNavigatePublic('/about') : window.location.assign('/about')} className="hover:text-white transition">About LPU TradeLearn</button></li>
                <li><button onClick={() => onNavigatePublic ? onNavigatePublic('/faq') : window.location.assign('/faq')} className="hover:text-white transition">Frequently Asked Questions</button></li>
                <li><button onClick={() => onNavigatePublic ? onNavigatePublic('/contact') : window.location.assign('/contact')} className="hover:text-white transition">Contact & Research Team</button></li>
              </ul>
            </div>
            <div>
              <div className="text-white font-bold text-xs uppercase tracking-wider mb-3">Compliance & Ethics</div>
              <p className="text-[11px] text-slate-400 leading-relaxed mb-3">
                LPU TradeLearn operates strictly as an educational financial laboratory. All balances, orders, and portfolios are virtual simulations. Not registered as SEBI Investment Advisers.
              </p>
              <div className="flex items-center gap-2 text-[11px]">
                <button onClick={() => onNavigatePublic ? onNavigatePublic('/terms') : window.location.assign('/terms')} className="text-slate-400 hover:text-emerald-400 underline transition">Terms of Service</button>
                <span className="text-slate-600">•</span>
                <button onClick={() => onNavigatePublic ? onNavigatePublic('/privacy') : window.location.assign('/privacy')} className="text-slate-400 hover:text-emerald-400 underline transition">Privacy Policy</button>
              </div>
            </div>
          </div>

          <div className="flex flex-col md:flex-row items-center justify-between gap-4 pt-2">
            <div className="flex items-center space-x-3">
              <span className="font-mono font-bold text-slate-200 text-sm">LPU TradeLearn</span>
              <span>•</span>
              <span>Trading Education & Paper Trading Platform</span>
            </div>

            <div className="text-amber-400/90 font-medium text-center md:text-left">
              Virtual Money Only • Not registered as a SEBI Investment Adviser • Educational Purposes Only
            </div>

            <div>
              © {new Date().getFullYear()} LPU TradeLearn. All rights reserved.
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

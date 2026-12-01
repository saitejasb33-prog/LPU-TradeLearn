import React from 'react';
import { ArrowRight, BookOpen, ShieldAlert } from 'lucide-react';
import { getBlogPostBySlug } from '../../data/blogPosts';
import { BlogHome } from './BlogHome';
import { BlogArticleView } from './BlogArticleView';
import { BlogNotFound } from './BlogNotFound';
import { BrandLogo } from '../common/BrandLogo';

interface BlogLayoutProps {
  currentPath: string;
  onNavigate: (route: string) => void;
  onOpenApp: () => void;
}

export const BlogLayout: React.FC<BlogLayoutProps> = ({
  currentPath,
  onNavigate,
  onOpenApp
}) => {
  // Normalize current path to extract route/slug
  const cleanPath = (currentPath || '/blog')
    .toLowerCase()
    .trim()
    .split('?')[0]
    .split('#')[0];

  const isBlogHome = cleanPath === '/blog' || cleanPath === '/blog/';
  const articleSlug = !isBlogHome && cleanPath.startsWith('/blog/')
    ? cleanPath.replace(/^\/blog\/?/, '').replace(/\/+$/, '')
    : null;

  const article = articleSlug ? getBlogPostBySlug(articleSlug) : null;

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col font-sans selection:bg-emerald-500 selection:text-slate-950">
      {/* 1. Regulatory Warning Ribbon */}
      <div className="bg-amber-500/10 border-b border-amber-500/20 py-1.5 px-4 text-center">
        <div className="inline-flex items-center space-x-2 text-[11px] sm:text-xs font-semibold text-amber-400">
          <ShieldAlert className="w-3.5 h-3.5 flex-shrink-0" />
          <span>Educational Platform & Paper Simulator — No Real Money Investment Advice</span>
        </div>
      </div>

      {/* 2. Top Navigation Bar */}
      <header className="sticky top-0 z-40 bg-slate-950/90 backdrop-blur-md border-b border-slate-800/80 px-4 sm:px-6 py-3 flex items-center justify-between">
        {/* Brand Logo & Tag */}
        <div 
          className="flex items-center space-x-3 cursor-pointer group"
          onClick={() => onNavigate('/')}
        >
          <BrandLogo size="sm" />
          <span className="hidden sm:inline-block px-2 py-0.5 rounded-full bg-slate-900 border border-slate-800 text-[10px] text-slate-400 font-mono">
            Blog
          </span>
        </div>

        {/* Desktop Navigation Links */}
        <nav className="hidden md:flex items-center space-x-5 text-xs text-slate-300">
          <button 
            onClick={() => onNavigate('/blog')} 
            className={`hover:text-white transition ${isBlogHome ? 'text-trade-accent font-bold' : ''}`}
          >
            Blog Home
          </button>
          <button 
            onClick={() => onNavigate('/learn')} 
            className="hover:text-white transition"
          >
            Academy Curriculum
          </button>
          <button 
            onClick={() => onNavigate('/blog/what-is-paper-trading')} 
            className="hover:text-white transition"
          >
            Paper Trading
          </button>
          <button 
            onClick={() => onNavigate('/blog/risk-reward-ratio-explained')} 
            className="hover:text-white transition"
          >
            Risk & Math
          </button>
          <button 
            onClick={() => onNavigate('/about')} 
            className="hover:text-white transition"
          >
            About
          </button>
          <button 
            onClick={() => onNavigate('/faq')} 
            className="hover:text-white transition"
          >
            FAQ
          </button>
        </nav>

        {/* Simulator Launch CTA */}
        <div className="flex items-center space-x-2">
          <button
            onClick={onOpenApp}
            className="px-3.5 py-1.5 rounded-xl bg-trade-accent hover:bg-blue-600 text-white font-bold text-xs transition shadow-sm flex items-center space-x-1"
          >
            <span>Launch Simulator</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </header>

      {/* 3. Main View Switcher */}
      <main className="flex-1 w-full">
        {isBlogHome ? (
          <BlogHome
            onNavigate={onNavigate}
            onOpenApp={onOpenApp}
          />
        ) : article ? (
          <BlogArticleView
            post={article}
            onNavigate={onNavigate}
            onOpenApp={onOpenApp}
          />
        ) : (
          <BlogNotFound
            slug={articleSlug || undefined}
            onNavigate={onNavigate}
          />
        )}
      </main>

      {/* 4. Footer & Compliance Disclosure */}
      <footer className="mt-auto border-t border-slate-800/80 bg-slate-950 py-10 px-4 sm:px-6 lg:px-8 text-xs text-slate-400">
        <div className="max-w-6xl mx-auto space-y-8">
          <div className="grid grid-cols-1 sm:grid-cols-4 gap-6">
            <div>
              <div className="mb-2.5">
                <BrandLogo size="xs" />
              </div>
              <p className="text-slate-400 text-xs leading-relaxed">
                A personal trading training environment and diagnostic simulator built to help traders develop systematic discipline without capital risk.
              </p>
            </div>

            <div>
              <div className="font-bold text-white uppercase tracking-wider mb-2.5">Educational Articles</div>
              <ul className="space-y-1.5 text-xs text-slate-400">
                <li><button onClick={() => onNavigate('/blog/what-is-paper-trading')} className="hover:text-white transition">What Is Paper Trading?</button></li>
                <li><button onClick={() => onNavigate('/blog/how-to-read-candlestick-charts')} className="hover:text-white transition">Reading Candlestick Charts</button></li>
                <li><button onClick={() => onNavigate('/blog/what-is-stop-loss')} className="hover:text-white transition">Stop Loss Execution</button></li>
                <li><button onClick={() => onNavigate('/blog/risk-reward-ratio-explained')} className="hover:text-white transition">Risk-Reward Ratio</button></li>
              </ul>
            </div>

            <div>
              <div className="font-bold text-white uppercase tracking-wider mb-2.5">Trading Skills</div>
              <ul className="space-y-1.5 text-xs text-slate-400">
                <li><button onClick={() => onNavigate('/blog/position-sizing-for-beginners')} className="hover:text-white transition">Position Sizing Rules</button></li>
                <li><button onClick={() => onNavigate('/blog/support-and-resistance-explained')} className="hover:text-white transition">Support and Resistance</button></li>
                <li><button onClick={() => onNavigate('/blog/trading-psychology-for-beginners')} className="hover:text-white transition">Trading Psychology</button></li>
                <li><button onClick={() => onNavigate('/blog/how-to-build-a-trading-plan')} className="hover:text-white transition">Building a Trading Plan</button></li>
              </ul>
            </div>

            <div>
              <div className="font-bold text-white uppercase tracking-wider mb-2.5">Platform Resources</div>
              <ul className="space-y-1.5 text-xs text-slate-400">
                <li><button onClick={() => onNavigate('/learn')} className="hover:text-white transition">Academy Curriculum</button></li>
                <li><button onClick={() => onNavigate('/about')} className="hover:text-white transition">About LPU TradeLearn</button></li>
                <li><button onClick={() => onNavigate('/faq')} className="hover:text-white transition">FAQ</button></li>
                <li><button onClick={() => onNavigate('/contact')} className="hover:text-white transition">Research & Support</button></li>
              </ul>
            </div>
          </div>

          <div className="pt-6 border-t border-slate-800 text-[11px] text-slate-500 space-y-2 leading-relaxed">
            <strong className="text-slate-400 block font-semibold">Educational & Regulatory Risk Disclosure:</strong>
            <p>
              LPU TradeLearn is an educational platform and paper-trading simulator. All content published in this blog is for instructional purposes and does not constitute financial, investment, tax, or legal advice. Simulated results do not represent actual live market trading and cannot guarantee future performance. Financial trading involves substantial risk of capital loss. Not registered as SEBI Investment Advisers.
            </p>
            <div className="pt-2 flex flex-col sm:flex-row items-center justify-between text-slate-500 gap-2">
              <span>© {new Date().getFullYear()} LPU TradeLearn. All rights reserved.</span>
              <span className="text-slate-400 font-medium">Learn • Practice • Master</span>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

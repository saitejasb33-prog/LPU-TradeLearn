import React from 'react';
import { BLOG_POSTS } from '../../data/blogPosts';
import {
  BarChart2,
  BookOpen,
  Calculator,
  Cpu,
  TrendingUp,
  LogIn,
  ShieldAlert,
  ArrowRight,
  Clock,
  ChevronRight,
  Star
} from 'lucide-react';
import { BrandLogo } from '../common/BrandLogo';

interface PublicDashboardViewProps {
  onSignIn?: () => void;
  onNavigate?: (tab: string) => void;
  onNavigatePublic?: (route: string) => void;
}

const QUICK_STATS = [
  { label: 'Virtual Capital', value: '₹1,00,000', sub: 'per paper account', icon: TrendingUp, color: 'emerald' },
  { label: 'Practice Instruments', value: '20+', sub: 'NSE stocks & indices', icon: BarChart2, color: 'sky' },
  { label: 'Learning Modules', value: '12+', sub: 'structured lessons', icon: BookOpen, color: 'purple' },
];

const FEATURE_CARDS = [
  {
    id: 'markets',
    icon: BarChart2,
    title: 'Market Explorer',
    desc: 'Browse NSE instruments, view price data, filter by sector, and explore live-like charts.',
    cta: 'Explore Markets',
    color: 'emerald',
    tab: 'markets',
  },
  {
    id: 'simulator',
    icon: TrendingUp,
    title: 'Paper Trading Simulator',
    desc: 'Trade with ₹1,00,000 virtual capital — full order entry, position tracking, and P&L analytics.',
    cta: 'Start Simulating',
    color: 'sky',
    requiresAuth: true,
  },
  {
    id: 'academy',
    icon: BookOpen,
    title: 'Learning Academy',
    desc: 'Structured curriculum from Trading Basics to Advanced Technical Analysis.',
    cta: 'View Curriculum',
    color: 'purple',
    publicRoute: '/learn',
  },
  {
    id: 'tools',
    icon: Calculator,
    title: 'Trading Calculators',
    desc: 'Risk Calculator, R:R Calculator, P&L Calculator — free tools for every trader.',
    cta: 'Open Tools',
    color: 'amber',
    publicRoute: '/calculators',
  },
];

const RECENT_POSTS = BLOG_POSTS.slice(0, 3);

export const PublicDashboardView: React.FC<PublicDashboardViewProps> = ({
  onSignIn,
  onNavigate,
  onNavigatePublic,
}) => {
  const handleFeatureClick = (card: typeof FEATURE_CARDS[0]) => {
    if (card.requiresAuth) {
      onSignIn?.();
    } else if (card.tab) {
      onNavigate?.(card.tab);
    } else if (card.publicRoute) {
      onNavigatePublic?.(card.publicRoute);
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col">
      {/* Header */}
      <header className="border-b border-slate-800 bg-slate-950/90 backdrop-blur-md sticky top-0 z-30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <BrandLogo size="md" />
          <div className="flex items-center gap-3">
            <button
              onClick={onSignIn}
              className="flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium bg-slate-800 hover:bg-slate-700 text-white border border-slate-700 transition"
            >
              <LogIn className="w-4 h-4" />
              Sign In
            </button>
            <button
              onClick={onSignIn}
              className="px-4 py-2 rounded-lg text-sm font-bold bg-emerald-500 hover:bg-emerald-400 text-slate-950 transition"
            >
              Get Started
            </button>
          </div>
        </div>
      </header>

      {/* Disclaimer */}
      <div className="bg-amber-500/10 border-b border-amber-500/20 py-2 px-4 text-center">
        <div className="inline-flex items-center space-x-2 text-xs font-semibold text-amber-400">
          <ShieldAlert className="w-4 h-4" />
          <span>Paper Trading Only — All balances are virtual. Not financial advice.</span>
        </div>
      </div>

      <main className="flex-1 max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-10 space-y-12">

        {/* Welcome */}
        <div className="text-center">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-slate-800/80 border border-slate-700 text-xs text-slate-300 font-medium mb-4">
            <Cpu className="w-3.5 h-3.5 text-emerald-400" />
            Educational Trading Platform
          </div>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-white mb-3">
            Welcome to LPU TradeLearn
          </h1>
          <p className="text-slate-400 text-base max-w-xl mx-auto">
            Learn • Practice • Master — The complete paper trading education platform for aspiring traders.
          </p>
        </div>

        {/* Quick Stats */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          {QUICK_STATS.map(stat => (
            <div key={stat.label} className="bg-slate-900 border border-slate-800 rounded-xl p-5 flex items-center gap-4">
              <div className={`w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0 ${
                stat.color === 'emerald' ? 'bg-emerald-500/10 text-emerald-400' :
                stat.color === 'sky' ? 'bg-sky-500/10 text-sky-400' :
                'bg-purple-500/10 text-purple-400'
              }`}>
                <stat.icon className="w-6 h-6" />
              </div>
              <div>
                <div className="text-2xl font-extrabold text-white font-mono">{stat.value}</div>
                <div className="text-xs text-slate-400">{stat.label}</div>
                <div className="text-[11px] text-slate-600">{stat.sub}</div>
              </div>
            </div>
          ))}
        </div>

        {/* Feature Entry Cards */}
        <div>
          <h2 className="text-xl font-bold text-white mb-5">Explore the Platform</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {FEATURE_CARDS.map(card => (
              <button
                key={card.id}
                onClick={() => handleFeatureClick(card)}
                className="group bg-slate-900 border border-slate-800 rounded-xl p-6 text-left hover:border-slate-700 hover:bg-slate-800/60 transition flex flex-col gap-3"
              >
                <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${
                  card.color === 'emerald' ? 'bg-emerald-500/10 text-emerald-400' :
                  card.color === 'sky' ? 'bg-sky-500/10 text-sky-400' :
                  card.color === 'purple' ? 'bg-purple-500/10 text-purple-400' :
                  'bg-amber-500/10 text-amber-400'
                }`}>
                  <card.icon className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-bold text-white text-base mb-1">{card.title}</h3>
                  <p className="text-slate-400 text-xs leading-relaxed">{card.desc}</p>
                </div>
                <div className={`flex items-center gap-1 text-xs font-semibold mt-auto ${
                  card.requiresAuth ? 'text-slate-400' : 
                  card.color === 'emerald' ? 'text-emerald-400' :
                  card.color === 'sky' ? 'text-sky-400' :
                  card.color === 'purple' ? 'text-purple-400' :
                  'text-amber-400'
                }`}>
                  {card.requiresAuth ? (
                    <>
                      <LogIn className="w-3.5 h-3.5" />
                      Sign in to access
                    </>
                  ) : (
                    <>
                      {card.cta}
                      <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                    </>
                  )}
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* Sign-in CTA */}
        <div className="bg-slate-900 border border-emerald-500/20 rounded-xl p-6 sm:p-8">
          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-6">
            <div className="flex-1">
              <h3 className="text-white font-bold text-lg mb-2">Sign in to access your portfolio</h3>
              <ul className="space-y-1.5">
                {[
                  'Full Paper Trading Terminal with ₹1,00,000 virtual capital',
                  'Diagnostic skill assessment & personalized learning plan',
                  'Trade journal, analytics, and AI Coach',
                  'Chart training with hidden candle replay'
                ].map(b => (
                  <li key={b} className="flex items-center gap-2 text-sm text-slate-300">
                    <Star className="w-3.5 h-3.5 text-emerald-400 flex-shrink-0" />
                    {b}
                  </li>
                ))}
              </ul>
            </div>
            <div className="flex flex-col gap-3 min-w-fit">
              <button
                onClick={onSignIn}
                className="px-6 py-3 rounded-xl font-bold bg-emerald-500 hover:bg-emerald-400 text-slate-950 transition whitespace-nowrap"
              >
                Create Free Account
              </button>
              <button
                onClick={onSignIn}
                className="px-6 py-3 rounded-xl font-medium bg-slate-800 hover:bg-slate-700 text-white border border-slate-700 transition text-sm whitespace-nowrap"
              >
                Already have an account? Sign In
              </button>
            </div>
          </div>
        </div>

        {/* Blog Previews */}
        <div>
          <div className="flex items-center justify-between mb-5">
            <h2 className="text-xl font-bold text-white">Recent from the Blog</h2>
            <button
              onClick={() => onNavigatePublic?.('/blog')}
              className="flex items-center gap-1 text-sm text-emerald-400 hover:text-emerald-300 transition"
            >
              View all posts
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {RECENT_POSTS.map(post => (
              <button
                key={post.slug}
                onClick={() => onNavigatePublic?.(`/blog/${post.slug}`)}
                className="group bg-slate-900 border border-slate-800 rounded-xl p-5 text-left hover:border-slate-700 transition flex flex-col"
              >
                <div className="flex items-center gap-2 mb-3">
                  <span className="px-2 py-0.5 rounded text-[10px] font-semibold bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                    {post.category}
                  </span>
                  <span className="flex items-center gap-1 text-[10px] text-slate-500">
                    <Clock className="w-3 h-3" />
                    {post.readingTime}
                  </span>
                </div>
                <h3 className="text-sm font-bold text-white mb-2 group-hover:text-emerald-400 transition line-clamp-2">
                  {post.title}
                </h3>
                <p className="text-xs text-slate-400 line-clamp-2 flex-1">{post.description}</p>
                <div className="flex items-center gap-1 mt-3 text-xs text-emerald-400 font-medium">
                  Read more
                  <ArrowRight className="w-3 h-3 group-hover:translate-x-1 transition-transform" />
                </div>
              </button>
            ))}
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="border-t border-slate-800 py-6 px-4 text-center text-xs text-slate-500">
        © {new Date().getFullYear()} LPU TradeLearn — Paper Trading Only · Educational Use · Not Financial Advice
      </footer>
    </div>
  );
};

import React, { useState, useEffect, useMemo } from 'react';
import { 
  BookOpen, 
  Clock, 
  Calendar, 
  ChevronRight, 
  ArrowRight, 
  Sparkles, 
  Layers, 
  TrendingUp, 
  ShieldCheck, 
  Zap, 
  SearchX,
  Tag
} from 'lucide-react';
import { BlogPost, BlogCategory } from '../../types/blog';
import { getAllBlogPosts } from '../../data/blogPosts';
import { BlogSearch } from './BlogSearch';
import { updateBlogMetaTags, generateBlogHomeStructuredData } from '../../utils/blogSeo';

interface BlogHomeProps {
  onNavigate: (route: string) => void;
  onOpenApp: () => void;
}

const CATEGORIES: ('All' | BlogCategory)[] = [
  'All',
  'Trading Basics',
  'Technical Analysis',
  'Risk Management',
  'Trading Psychology',
  'Paper Trading',
  'Trading Strategies'
];

export const BlogHome: React.FC<BlogHomeProps> = ({ onNavigate, onOpenApp }) => {
  const [selectedCategory, setSelectedCategory] = useState<'All' | BlogCategory>('All');
  const [searchQuery, setSearchQuery] = useState<string>('');

  // SEO metadata & Structured Data
  useEffect(() => {
    const cleanup = updateBlogMetaTags({
      title: 'Trading Education Blog | LPU TradeLearn',
      description: 'Master stock market trading with research-backed educational guides: paper trading, candlestick chart reading, stop loss placement, risk-reward ratios, and trading psychology.',
      canonicalUrl: 'https://lputradelearn.vercel.app/blog',
      structuredData: generateBlogHomeStructuredData()
    });
    return cleanup;
  }, []);

  const allPosts = useMemo(() => getAllBlogPosts(), []);

  // Filter posts based on category and search query
  const filteredPosts = useMemo(() => {
    return allPosts.filter((post) => {
      const matchesCategory = selectedCategory === 'All' || post.category === selectedCategory;
      if (!matchesCategory) return false;

      if (!searchQuery.trim()) return true;
      const q = searchQuery.toLowerCase().trim();
      return (
        post.title.toLowerCase().includes(q) ||
        post.description.toLowerCase().includes(q) ||
        post.category.toLowerCase().includes(q) ||
        post.tags.some((tag) => tag.toLowerCase().includes(q))
      );
    });
  }, [allPosts, selectedCategory, searchQuery]);

  // Featured article (first featured post or first post in catalog)
  const featuredPost = useMemo(() => {
    return allPosts.find((p) => p.featured) || allPosts[0];
  }, [allPosts]);

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8 sm:py-12 space-y-12 animate-fadeIn">
      {/* 1. Hero Branding Section */}
      <section className="text-center max-w-3xl mx-auto space-y-4">
        <div className="inline-flex items-center space-x-2 px-3.5 py-1 rounded-full bg-trade-accent/15 text-trade-accent font-mono text-xs font-semibold border border-trade-accent/30">
          <BookOpen className="w-3.5 h-3.5" />
          <span>LPU TradeLearn Educational Blog</span>
        </div>

        <h1 className="text-3xl sm:text-5xl font-black text-white tracking-tight">
          Trading Education & Market Intelligence
        </h1>

        <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
          In-depth, research-grounded tutorials on price action, risk management, quantitative math, and trading psychology. Designed to help you build real, disciplined market skills.
        </p>

        {/* Search Input (No shortcut hints, clean ✕ clear button) */}
        <div className="pt-2">
          <BlogSearch
            value={searchQuery}
            onChange={setSearchQuery}
            onClear={() => setSearchQuery('')}
            placeholder="Search articles on candlesticks, stop-loss, risk-reward, psychology..."
          />
        </div>
      </section>

      {/* 2. Category Filter Pills */}
      <section className="flex items-center justify-start sm:justify-center overflow-x-auto pb-2 scrollbar-none gap-2 text-xs">
        {CATEGORIES.map((cat) => (
          <button
            key={cat}
            onClick={() => setSelectedCategory(cat)}
            className={`px-3.5 py-1.5 rounded-full font-medium transition whitespace-nowrap shrink-0 ${
              selectedCategory === cat
                ? 'bg-trade-accent text-white font-bold shadow-md shadow-blue-500/20'
                : 'bg-slate-900/90 text-slate-400 hover:text-white hover:bg-slate-800 border border-slate-800'
            }`}
          >
            {cat}
          </button>
        ))}
      </section>

      {/* 3. Featured Article Card (Displayed when no active search query and "All" or matching category) */}
      {!searchQuery.trim() && (selectedCategory === 'All' || featuredPost.category === selectedCategory) && (
        <section className="bg-gradient-to-br from-slate-900 via-slate-900/90 to-blue-950/30 border border-slate-800 hover:border-trade-accent/50 rounded-3xl p-6 sm:p-8 transition shadow-2xl group cursor-pointer"
          onClick={() => onNavigate(`/blog/${featuredPost.slug}`)}
        >
          <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
            <div className="space-y-3 max-w-2xl">
              <div className="flex flex-wrap items-center gap-2">
                <span className="px-2.5 py-0.5 rounded-full bg-amber-500/20 text-amber-400 font-mono text-[11px] font-bold border border-amber-500/30 flex items-center space-x-1">
                  <Sparkles className="w-3 h-3" />
                  <span>Featured Guide</span>
                </span>
                <span className="text-trade-accent font-mono text-xs font-semibold">
                  {featuredPost.category}
                </span>
                <span className="text-slate-500">•</span>
                <span className="text-slate-400 font-mono text-xs flex items-center space-x-1">
                  <Clock className="w-3 h-3" />
                  <span>{featuredPost.readingTime}</span>
                </span>
              </div>

              <h2 className="text-xl sm:text-3xl font-black text-white group-hover:text-trade-accent transition tracking-tight">
                {featuredPost.title}
              </h2>

              <p className="text-slate-300 text-xs sm:text-sm leading-relaxed">
                {featuredPost.description}
              </p>

              <div className="flex items-center space-x-4 pt-2 text-xs font-mono text-slate-400">
                <span>By {featuredPost.author.name}</span>
                <span>•</span>
                <span>{featuredPost.publishedAt}</span>
              </div>
            </div>

            <div className="shrink-0 self-end lg:self-center">
              <span className="px-5 py-2.5 rounded-xl bg-trade-accent hover:bg-blue-600 text-white font-bold text-xs flex items-center space-x-2 transition shadow-md group-hover:scale-105">
                <span>Read Featured Article</span>
                <ArrowRight className="w-4 h-4" />
              </span>
            </div>
          </div>
        </section>
      )}

      {/* 4. Article Grid */}
      <section className="space-y-6">
        <div className="flex items-center justify-between border-b border-slate-800 pb-3">
          <div className="flex items-center space-x-2">
            <Layers className="w-4 h-4 text-trade-accent" />
            <h2 className="text-lg font-bold text-white tracking-tight">
              {searchQuery ? `Search Results (${filteredPosts.length})` : selectedCategory === 'All' ? 'All Educational Guides' : `${selectedCategory} Guides`}
            </h2>
          </div>
          <span className="text-xs font-mono text-slate-400">
            {filteredPosts.length} article{filteredPosts.length !== 1 ? 's' : ''}
          </span>
        </div>

        {filteredPosts.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredPosts.map((post) => (
              <article
                key={post.slug}
                onClick={() => onNavigate(`/blog/${post.slug}`)}
                className="bg-background-card border border-slate-800 hover:border-trade-accent/50 rounded-2xl p-5 cursor-pointer transition shadow-lg flex flex-col justify-between group hover:-translate-y-0.5 duration-200"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between text-[11px] font-mono">
                    <span className="text-trade-accent font-semibold">{post.category}</span>
                    <span className="text-slate-400 flex items-center space-x-1">
                      <Clock className="w-3 h-3" />
                      <span>{post.readingTime}</span>
                    </span>
                  </div>

                  <h3 className="font-bold text-white text-base group-hover:text-trade-accent transition line-clamp-2 leading-snug">
                    {post.title}
                  </h3>

                  <p className="text-slate-400 text-xs line-clamp-3 leading-relaxed">
                    {post.description}
                  </p>

                  {/* Tags */}
                  <div className="flex flex-wrap gap-1.5 pt-1">
                    {post.tags.slice(0, 2).map((tag) => (
                      <span key={tag} className="px-2 py-0.5 rounded bg-slate-900 border border-slate-800 text-[10px] text-slate-400 font-mono">
                        #{tag}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="mt-5 pt-3 border-t border-slate-800/80 flex items-center justify-between text-xs">
                  <span className="text-slate-500 font-mono text-[11px]">{post.publishedAt}</span>
                  <div className="flex items-center space-x-1 font-semibold text-slate-300 group-hover:text-trade-accent transition">
                    <span>Read Guide</span>
                    <ChevronRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition" />
                  </div>
                </div>
              </article>
            ))}
          </div>
        ) : (
          /* Empty Search State (Zero Ads, Clear Search CTA) */
          <div className="py-16 text-center max-w-md mx-auto space-y-4">
            <div className="w-12 h-12 rounded-2xl bg-slate-900 border border-slate-800 text-slate-400 flex items-center justify-center mx-auto">
              <SearchX className="w-6 h-6 text-slate-500" />
            </div>
            <h3 className="text-lg font-bold text-white">No Articles Found</h3>
            <p className="text-xs text-slate-400 leading-relaxed">
              No educational guides matched your search query "{searchQuery}". Try searching for broader terms like "risk", "trend", "candlestick", or "psychology".
            </p>
            <button
              onClick={() => {
                setSearchQuery('');
                setSelectedCategory('All');
              }}
              className="px-4 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-700 text-slate-200 text-xs font-bold transition"
            >
              Reset Filters & Search
            </button>
          </div>
        )}
      </section>

      {/* 5. Bottom Platform Discovery CTA */}
      <section className="bg-gradient-to-r from-slate-900 via-slate-900/90 to-emerald-950/30 border border-slate-800 rounded-3xl p-6 sm:p-8 text-center space-y-4 shadow-xl">
        <span className="px-3 py-1 rounded-full bg-trade-green/15 text-trade-green font-mono text-xs font-semibold border border-trade-green/30 inline-flex items-center space-x-1.5">
          <ShieldCheck className="w-3.5 h-3.5" />
          <span>Risk-Free Simulated Trading</span>
        </span>

        <h3 className="text-2xl sm:text-3xl font-black text-white tracking-tight">
          Ready to Put Theory into Practice?
        </h3>

        <p className="text-slate-300 text-xs sm:text-sm max-w-xl mx-auto leading-relaxed">
          Test these concepts in real-time with LPU TradeLearn's simulated paper trading terminal and interactive chart training scenarios. No real money required.
        </p>

        <div className="pt-2 flex flex-wrap items-center justify-center gap-3">
          <button
            onClick={onOpenApp}
            className="px-6 py-3 rounded-xl bg-trade-green hover:bg-emerald-400 text-slate-950 font-black text-xs sm:text-sm transition shadow-lg flex items-center space-x-2"
          >
            <span>Launch Free Simulator</span>
            <ArrowRight className="w-4 h-4" />
          </button>
          <button
            onClick={() => onNavigate('/training')}
            className="px-6 py-3 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-700 text-white font-semibold text-xs sm:text-sm transition"
          >
            Interactive Chart Training
          </button>
        </div>
      </section>
    </div>
  );
};

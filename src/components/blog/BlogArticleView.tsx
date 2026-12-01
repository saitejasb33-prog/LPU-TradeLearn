import React, { useEffect, useState } from 'react';
import { 
  Clock, 
  Calendar, 
  User, 
  ChevronRight, 
  ArrowLeft, 
  ArrowRight, 
  CheckCircle2, 
  AlertTriangle, 
  HelpCircle, 
  BarChart2, 
  Share2, 
  List, 
  Sparkles,
  ShieldCheck,
  Zap
} from 'lucide-react';
import { BlogPost } from '../../types/blog';
import { getBlogPostBySlug } from '../../data/blogPosts';
import { updateBlogMetaTags, generateArticleStructuredData } from '../../utils/blogSeo';
import { AdSenseBanner } from '../adsense/AdSenseManager';

interface BlogArticleViewProps {
  post: BlogPost;
  onNavigate: (route: string) => void;
  onOpenApp: () => void;
}

export const BlogArticleView: React.FC<BlogArticleViewProps> = ({
  post,
  onNavigate,
  onOpenApp
}) => {
  const [activeTocId, setActiveTocId] = useState<string>('');
  const [copiedLink, setCopiedLink] = useState<boolean>(false);
  const [isTocOpen, setIsTocOpen] = useState<boolean>(false);

  // Synchronize SEO tags and JSON-LD structured data
  useEffect(() => {
    const cleanup = updateBlogMetaTags({
      title: `${post.seoTitle} | LPU TradeLearn`,
      description: post.seoDescription,
      canonicalUrl: `https://lputradelearn.vercel.app/blog/${post.slug}`,
      ogType: 'article',
      publishedTime: post.publishedAt,
      modifiedTime: post.updatedAt,
      authorName: post.author.name,
      structuredData: generateArticleStructuredData(post)
    });
    return cleanup;
  }, [post]);

  // Scroll to top on mount or post change
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [post.slug]);

  // Track active section for table of contents
  useEffect(() => {
    const handleScroll = () => {
      const scrollPosition = window.scrollY + 120;
      for (let i = post.tableOfContents.length - 1; i >= 0; i--) {
        const item = post.tableOfContents[i];
        const el = document.getElementById(item.id);
        if (el && el.offsetTop <= scrollPosition) {
          setActiveTocId(item.id);
          break;
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [post.tableOfContents]);

  const handleShare = () => {
    const url = window.location.href;
    if (navigator.clipboard) {
      navigator.clipboard.writeText(url);
      setCopiedLink(true);
      setTimeout(() => setCopiedLink(false), 2500);
    }
  };

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      const offset = 80;
      const elementPosition = element.getBoundingClientRect().top + window.pageYOffset;
      window.scrollTo({
        top: elementPosition - offset,
        behavior: 'smooth'
      });
      setIsTocOpen(false);
    }
  };

  return (
    <article id="article-content-root" className="max-w-4xl mx-auto px-4 sm:px-6 py-6 sm:py-10 animate-fadeIn">
      {/* 1. Breadcrumb Navigation */}
      <nav aria-label="Breadcrumbs" className="flex flex-wrap items-center space-x-1.5 sm:space-x-2 text-xs text-slate-400 font-mono mb-6">
        <button
          onClick={() => onNavigate('/')}
          className="hover:text-white transition flex items-center"
        >
          Home
        </button>
        <ChevronRight className="w-3.5 h-3.5 text-slate-600" />
        <button
          onClick={() => onNavigate('/blog')}
          className="hover:text-white transition"
        >
          Blog
        </button>
        <ChevronRight className="w-3.5 h-3.5 text-slate-600" />
        <span className="text-trade-accent font-semibold">{post.category}</span>
        <ChevronRight className="w-3.5 h-3.5 text-slate-600 hidden sm:inline" />
        <span className="text-slate-500 truncate max-w-[200px] hidden sm:inline">{post.title}</span>
      </nav>

      {/* 2. Article Header */}
      <header className="space-y-4 border-b border-slate-800/90 pb-8">
        <div className="flex flex-wrap items-center gap-2">
          <span className="px-3 py-1 rounded-full bg-trade-accent/15 text-trade-accent font-mono text-xs font-semibold border border-trade-accent/30">
            {post.category}
          </span>
          <span className="text-slate-400 font-mono text-xs flex items-center space-x-1">
            <Clock className="w-3.5 h-3.5" />
            <span>{post.readingTime}</span>
          </span>
          <span className="text-slate-600">•</span>
          <span className="text-slate-400 font-mono text-xs flex items-center space-x-1">
            <Calendar className="w-3.5 h-3.5" />
            <span>Updated {post.updatedAt}</span>
          </span>
        </div>

        <h1 className="text-2xl sm:text-4xl font-black text-white leading-tight tracking-tight">
          {post.title}
        </h1>

        <p className="text-base sm:text-lg text-slate-300 leading-relaxed font-sans">
          {post.subtitle}
        </p>

        {/* Author & Share Bar */}
        <div className="flex flex-wrap items-center justify-between pt-3 text-xs gap-3">
          <div className="flex items-center space-x-3">
            <div className="w-9 h-9 rounded-full bg-slate-800 border border-slate-700 flex items-center justify-center text-slate-300 font-bold">
              <User className="w-4 h-4 text-trade-accent" />
            </div>
            <div>
              <div className="text-white font-bold">{post.author.name}</div>
              <div className="text-slate-400 text-[11px] font-mono">{post.author.role}</div>
            </div>
          </div>

          <button
            onClick={handleShare}
            className="px-3 py-1.5 rounded-lg bg-slate-900 hover:bg-slate-800 border border-slate-700/80 text-slate-300 hover:text-white transition flex items-center space-x-1.5"
            title="Copy article link"
          >
            <Share2 className="w-3.5 h-3.5" />
            <span>{copiedLink ? 'Link Copied!' : 'Share Article'}</span>
          </button>
        </div>
      </header>

      {/* Table of Contents & Main Grid */}
      <div className="my-8 grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Table of Contents Sticky Sidebar / Collapsible Mobile */}
        <aside className="lg:col-span-4 order-2 lg:order-1">
          <div className="lg:sticky lg:top-20 bg-slate-900/90 border border-slate-800/90 rounded-2xl p-4 sm:p-5 space-y-3">
            <div 
              className="flex items-center justify-between cursor-pointer lg:cursor-default"
              onClick={() => setIsTocOpen(!isTocOpen)}
            >
              <div className="flex items-center space-x-2 text-xs font-bold text-white uppercase tracking-wider">
                <List className="w-4 h-4 text-trade-accent" />
                <span>Table of Contents</span>
              </div>
              <span className="lg:hidden text-xs text-trade-accent font-medium">
                {isTocOpen ? 'Hide' : 'Show'}
              </span>
            </div>

            <nav className={`space-y-1.5 text-xs ${isTocOpen ? 'block' : 'hidden lg:block'}`}>
              {post.tableOfContents.map((item) => (
                <button
                  key={item.id}
                  onClick={() => scrollToSection(item.id)}
                  className={`w-full text-left py-1.5 px-2.5 rounded-lg transition text-xs block ${
                    activeTocId === item.id
                      ? 'bg-trade-accent/15 text-trade-accent font-semibold border-l-2 border-trade-accent'
                      : 'text-slate-400 hover:text-white hover:bg-slate-800/60'
                  }`}
                >
                  {item.title}
                </button>
              ))}
            </nav>

            {/* Quick Link to Simulator */}
            <div className="pt-3 border-t border-slate-800 hidden lg:block">
              <button
                onClick={() => onNavigate(post.appCTA.targetRoute)}
                className="w-full py-2 px-3 rounded-xl bg-trade-green/15 hover:bg-trade-green/25 text-trade-green border border-trade-green/30 font-semibold text-xs transition flex items-center justify-center space-x-1.5"
              >
                <Zap className="w-3.5 h-3.5" />
                <span>{post.appCTA.buttonText}</span>
              </button>
            </div>
          </div>
        </aside>

        {/* Main Article Text */}
        <main className="lg:col-span-8 order-1 lg:order-2 space-y-10">
          {post.sections.map((section, idx) => {
            const sectionToc = post.tableOfContents[idx];
            const sectionId = sectionToc?.id || `section-${idx}`;

            return (
              <React.Fragment key={idx}>
                <section id={sectionId} className="space-y-4 scroll-mt-24">
                <h2 className="text-xl sm:text-2xl font-black text-white tracking-tight border-b border-slate-800/80 pb-2 flex items-baseline justify-between">
                  <span>{section.heading}</span>
                </h2>

                {section.subheading && (
                  <h3 className="text-sm font-semibold text-slate-300">
                    {section.subheading}
                  </h3>
                )}

                <div className="space-y-3.5 text-sm sm:text-base text-slate-300 leading-relaxed font-sans">
                  {section.content.map((paragraph, pIdx) => (
                    <p key={pIdx}>{paragraph}</p>
                  ))}
                </div>

                {/* Key Points Bullet List */}
                {section.keyPoints && section.keyPoints.length > 0 && (
                  <ul className="space-y-2 p-4 rounded-xl bg-slate-900/60 border border-slate-800/80 text-xs sm:text-sm text-slate-200">
                    {section.keyPoints.map((pt, kIdx) => (
                      <li key={kIdx} className="flex items-start space-x-2">
                        <CheckCircle2 className="w-4 h-4 text-trade-green mt-0.5 shrink-0" />
                        <span>{pt}</span>
                      </li>
                    ))}
                  </ul>
                )}

                {/* Callout Box */}
                {section.callout && (
                  <div className={`p-4 sm:p-5 rounded-2xl border text-xs sm:text-sm leading-relaxed ${
                    section.callout.type === 'warning'
                      ? 'bg-rose-500/10 border-rose-500/30 text-rose-200'
                      : section.callout.type === 'formula'
                        ? 'bg-indigo-500/10 border-indigo-500/30 text-indigo-200 font-mono'
                        : section.callout.type === 'tip'
                          ? 'bg-emerald-500/10 border-emerald-500/30 text-emerald-200'
                          : 'bg-trade-accent/10 border-trade-accent/30 text-sky-200'
                  }`}>
                    <strong className="block font-bold mb-1 text-white flex items-center space-x-1.5">
                      <Sparkles className="w-3.5 h-3.5 text-trade-accent" />
                      <span>{section.callout.title}</span>
                    </strong>
                    {section.callout.text}
                  </div>
                )}

                {/* Diagram / Model Representation */}
                {section.diagramDescription && (
                  <div className="p-4 rounded-xl bg-slate-900 border border-slate-800 text-xs font-mono text-slate-300 my-3 space-y-1">
                    <div className="text-[10px] uppercase font-bold text-trade-accent flex items-center space-x-1">
                      <BarChart2 className="w-3 h-3" />
                      <span>Illustrative Flow Model</span>
                    </div>
                    <div className="text-slate-300 leading-normal">{section.diagramDescription}</div>
                  </div>
                )}

                {/* Example Scenario Card */}
                {section.exampleScenario && (
                  <div className="bg-background-card border border-slate-800 rounded-2xl p-5 space-y-3 text-xs sm:text-sm">
                    <div className="text-xs font-bold text-amber-400 uppercase tracking-wider flex items-center space-x-1.5">
                      <span>Practical Case Walkthrough</span>
                    </div>
                    <div className="space-y-1.5 text-slate-300">
                      <p><strong className="text-white">Setup:</strong> {section.exampleScenario.setup}</p>
                      <p><strong className="text-white">Execution:</strong> {section.exampleScenario.action}</p>
                      <p><strong className="text-white">Market Result:</strong> {section.exampleScenario.outcome}</p>
                      <div className="p-2.5 rounded-lg bg-slate-900 border border-slate-800 text-xs text-trade-green font-medium mt-2">
                        <strong>Key Takeaway:</strong> {section.exampleScenario.lesson}
                      </div>
                    </div>
                  </div>
                )}
              </section>

              {/* Single Conservative Mid-Article Ad Placement: rendered ONLY after 2 full sections (600+ words) */}
              {idx === 1 && (
                <AdSenseBanner key="mid-article-ad" slot="blog-article-mid" isContentReady={true} />
              )}
            </React.Fragment>
            );
          })}

          {/* 6. Common Beginner Misconceptions vs Market Reality */}
          {post.beginnerMistakes && post.beginnerMistakes.length > 0 && (
            <section className="space-y-4 pt-4 border-t border-slate-800">
              <div className="flex items-center space-x-2">
                <AlertTriangle className="w-5 h-5 text-amber-400" />
                <h3 className="text-lg sm:text-xl font-bold text-white tracking-tight">
                  Common Beginner Misconceptions vs Market Reality
                </h3>
              </div>
              <div className="grid grid-cols-1 gap-3.5">
                {post.beginnerMistakes.map((m, mIdx) => (
                  <div key={mIdx} className="bg-background-card border border-slate-800 rounded-2xl p-4 sm:p-5 space-y-2.5 text-xs sm:text-sm">
                    <div className="text-rose-400 font-semibold flex items-start space-x-2">
                      <span className="font-bold shrink-0">✗ Misconception:</span>
                      <span>"{m.misconception}"</span>
                    </div>
                    <div className="text-trade-green font-medium flex items-start space-x-2 pt-2 border-t border-slate-800">
                      <span className="font-bold shrink-0">✓ Reality:</span>
                      <span>{m.reality}</span>
                    </div>
                    <div className="text-slate-400 text-xs pt-1">
                      <strong className="text-slate-300">Prevention Rule:</strong> {m.prevention}
                    </div>
                  </div>
                ))}
              </div>
            </section>
          )}

          {/* 7. Key Takeaways Summary */}
          {post.learningTakeaways && post.learningTakeaways.length > 0 && (
            <section className="bg-slate-900/90 border border-slate-800 rounded-2xl p-5 sm:p-6 space-y-3">
              <div className="flex items-center space-x-2 text-trade-accent font-bold text-xs uppercase tracking-wider">
                <ShieldCheck className="w-4 h-4" />
                <span>Key Learning Takeaways</span>
              </div>
              <ul className="space-y-2 text-xs sm:text-sm text-slate-200">
                {post.learningTakeaways.map((takeaway, tIdx) => (
                  <li key={tIdx} className="flex items-start space-x-2.5">
                    <CheckCircle2 className="w-4 h-4 text-trade-green mt-0.5 shrink-0" />
                    <span>{takeaway}</span>
                  </li>
                ))}
              </ul>
            </section>
          )}

          {/* 8. Frequently Asked Questions (FAQ) */}
          {post.faqs && post.faqs.length > 0 && (
            <section className="space-y-4 pt-4 border-t border-slate-800">
              <div className="flex items-center space-x-2">
                <HelpCircle className="w-5 h-5 text-trade-accent" />
                <h3 className="text-lg sm:text-xl font-bold text-white tracking-tight">
                  Frequently Asked Questions
                </h3>
              </div>
              <div className="space-y-3">
                {post.faqs.map((faq, fIdx) => (
                  <div key={fIdx} className="bg-background-card border border-slate-800 rounded-2xl p-4 sm:p-5 space-y-2 text-xs sm:text-sm">
                    <strong className="text-white block font-bold text-sm">
                      {faq.question}
                    </strong>
                    <p className="text-slate-400 leading-relaxed">
                      {faq.answer}
                    </p>
                  </div>
                ))}
              </div>
            </section>
          )}

          {/* 9. Contextual LPU TradeLearn Application CTA */}
          <section className="bg-gradient-to-br from-slate-900 via-slate-900/90 to-blue-950/40 border border-trade-accent/40 rounded-3xl p-6 sm:p-8 text-center sm:text-left flex flex-col sm:flex-row items-center justify-between gap-6 shadow-2xl">
            <div className="space-y-2 max-w-lg">
              {post.appCTA.badge && (
                <span className="px-2.5 py-0.5 rounded-full bg-trade-accent/20 text-trade-accent font-mono text-[10px] font-bold uppercase tracking-wider border border-trade-accent/30 inline-block">
                  {post.appCTA.badge}
                </span>
              )}
              <h4 className="text-lg sm:text-xl font-black text-white">
                {post.appCTA.title}
              </h4>
              <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                {post.appCTA.description}
              </p>
            </div>
            <button
              onClick={() => onNavigate(post.appCTA.targetRoute)}
              className="px-6 py-3 rounded-xl bg-trade-green hover:bg-emerald-400 text-slate-950 font-black text-sm transition shadow-lg shrink-0 flex items-center space-x-2 cursor-pointer"
            >
              <span>{post.appCTA.buttonText}</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </section>

          {/* 10. Related Articles Grid */}
          {post.relatedArticleSlugs && post.relatedArticleSlugs.length > 0 && (
            <section className="space-y-4 pt-6 border-t border-slate-800">
              <h3 className="text-base sm:text-lg font-bold text-white tracking-tight">
                Related Educational Guides
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {post.relatedArticleSlugs.map((slug) => {
                  const related = getBlogPostBySlug(slug);
                  if (!related) return null;
                  return (
                    <div
                      key={slug}
                      onClick={() => onNavigate(`/blog/${related.slug}`)}
                      className="bg-background-card border border-slate-800 hover:border-trade-accent/60 rounded-2xl p-4 cursor-pointer transition flex flex-col justify-between group shadow-md"
                    >
                      <div className="space-y-1.5">
                        <div className="text-[10px] font-mono text-trade-accent font-semibold">
                          {related.category} • {related.readingTime}
                        </div>
                        <h4 className="text-sm font-bold text-white group-hover:text-trade-accent transition line-clamp-2">
                          {related.title}
                        </h4>
                        <p className="text-xs text-slate-400 line-clamp-2">
                          {related.description}
                        </p>
                      </div>
                      <div className="mt-3 pt-2 border-t border-slate-800/80 flex items-center justify-between text-xs font-semibold text-slate-400 group-hover:text-white">
                        <span>Read Article</span>
                        <ChevronRight className="w-3.5 h-3.5 text-slate-500 group-hover:text-trade-accent group-hover:translate-x-0.5 transition" />
                      </div>
                    </div>
                  );
                })}
              </div>
            </section>
          )}
        </main>
      </div>
    </article>
  );
};

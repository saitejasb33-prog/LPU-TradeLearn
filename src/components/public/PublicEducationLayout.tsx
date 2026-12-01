import React, { useState } from 'react';
import { 
  BookOpen, 
  ChevronRight, 
  Clock, 
  ShieldCheck, 
  AlertTriangle, 
  Lightbulb, 
  HelpCircle, 
  ArrowRight, 
  Layers, 
  TrendingUp, 
  BarChart2, 
  CheckCircle,
  ExternalLink,
  Calculator,
  Scale,
  CheckSquare,
  Award
} from 'lucide-react';
import { EDUCATIONAL_ARTICLES, EducationalArticle } from '../../data/publicEducationalContent';
import { TradingBasicsModule } from '../learn/TradingBasicsModule';
import { TradingCalculatorsView } from './TradingCalculatorsView';
import { GlossaryView } from './GlossaryView';
import { TradingChecklistTool } from './TradingChecklistTool';
import { QuizzesView } from './QuizzesView';
import { CurriculumView } from './CurriculumView';

interface PublicEducationLayoutProps {
  currentSlug?: string;
  onNavigate: (route: string) => void;
  onOpenApp: () => void;
}

export const PublicEducationLayout: React.FC<PublicEducationLayoutProps> = ({
  currentSlug = 'learn',
  onNavigate,
  onOpenApp
}) => {
  const [showScenarioReasoning, setShowScenarioReasoning] = useState<boolean>(false);
  const normalizedSlug = (currentSlug || 'learn')
    .toLowerCase()
    .replace(/^\/learn\/?/, '')
    .replace(/^\//, '')
    .replace(/\/+$/, '') || 'learn';
  const isDirectory = normalizedSlug === 'learn' || !normalizedSlug || normalizedSlug === '/';
  const article: EducationalArticle | undefined = EDUCATIONAL_ARTICLES[normalizedSlug];

  return (
    <div className="min-h-screen bg-background text-slate-100 flex flex-col font-sans selection:bg-trade-accent selection:text-white">
      {/* Top Educational Navigation Header */}
      <header className="sticky top-0 z-40 bg-background/95 backdrop-blur border-b border-slate-800 px-4 sm:px-6 py-3 flex items-center justify-between">
        <div className="flex items-center space-x-3 cursor-pointer" onClick={() => onNavigate('/learn')}>
          <div className="w-8 h-8 rounded-lg bg-trade-accent/20 border border-trade-accent/40 flex items-center justify-center text-trade-accent font-bold text-sm">
            TL
          </div>
          <div>
            <div className="font-extrabold text-white text-sm tracking-wide">LPU TradeLearn</div>
            <div className="text-[10px] text-slate-400 font-mono">Educational Academy & Research</div>
          </div>
        </div>

        {/* Navigation Links */}
        <nav className="hidden lg:flex items-center space-x-4 text-xs text-slate-300">
          <button onClick={() => onNavigate('/guides')} className="hover:text-white transition">12-Step Academy</button>
          <button onClick={() => onNavigate('/calculators')} className="hover:text-white transition text-blue-400 font-semibold flex items-center space-x-1">
            <Calculator className="w-3.5 h-3.5" />
            <span>Calculators</span>
          </button>
          <button onClick={() => onNavigate('/trading-checklist')} className="hover:text-white transition">Checklist</button>
          <button onClick={() => onNavigate('/glossary')} className="hover:text-white transition">Glossary</button>
          <button onClick={() => onNavigate('/quizzes')} className="hover:text-white transition">Quizzes</button>
          <button onClick={() => onNavigate('/blog')} className="hover:text-white transition text-emerald-400 font-semibold">Blog</button>
          <button onClick={() => onNavigate('/about')} className="hover:text-white transition">About</button>
          <button onClick={() => onNavigate('/faq')} className="hover:text-white transition">FAQ</button>
        </nav>

        {/* Action Button to launch App */}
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

      {/* Main Content Area */}
      <main className="flex-1 max-w-5xl mx-auto w-full px-4 sm:px-6 py-8 sm:py-12">
        {normalizedSlug === 'calculators' ? (
          <TradingCalculatorsView onOpenApp={onOpenApp} />
        ) : normalizedSlug === 'glossary' ? (
          <GlossaryView onOpenApp={onOpenApp} />
        ) : normalizedSlug === 'trading-checklist' || normalizedSlug === 'checklist' ? (
          <TradingChecklistTool onOpenApp={onOpenApp} />
        ) : normalizedSlug === 'quizzes' || normalizedSlug === 'quiz' ? (
          <QuizzesView onOpenApp={onOpenApp} />
        ) : normalizedSlug === 'guides' || normalizedSlug === 'curriculum' ? (
          <CurriculumView onOpenApp={onOpenApp} />
        ) : isDirectory ? (
          /* Directory View: All Educational Modules, Practical Tools & Guides */
          <div className="space-y-10">
            <div className="text-center max-w-2xl mx-auto space-y-3">
              <span className="px-3 py-1 rounded-full bg-trade-accent/15 text-trade-accent font-mono text-xs font-semibold border border-trade-accent/30">
                Official Educational Academy
              </span>
              <h1 className="text-3xl sm:text-4xl font-black text-white tracking-tight">
                Structured Trading Curriculum & Tools
              </h1>
              <p className="text-slate-400 text-sm leading-relaxed">
                A research-grounded financial market curriculum designed to teach market mechanics, 
                price action interpretation, and risk management through structured principles.
              </p>
            </div>

            {/* Quick Access Practical Tools Banner */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              <button
                onClick={() => onNavigate('/calculators')}
                className="p-4 rounded-xl bg-blue-600/10 border border-blue-500/30 hover:border-blue-500/60 text-left transition group space-y-1.5"
              >
                <div className="p-2 w-fit rounded-lg bg-blue-500/20 text-blue-400 group-hover:scale-105 transition">
                  <Calculator className="w-4 h-4" />
                </div>
                <div className="font-bold text-white text-xs sm:text-sm">Risk Calculators</div>
                <div className="text-[11px] text-slate-400">Position size & R:R math</div>
              </button>

              <button
                onClick={() => onNavigate('/trading-checklist')}
                className="p-4 rounded-xl bg-emerald-600/10 border border-emerald-500/30 hover:border-emerald-500/60 text-left transition group space-y-1.5"
              >
                <div className="p-2 w-fit rounded-lg bg-emerald-500/20 text-emerald-400 group-hover:scale-105 transition">
                  <CheckSquare className="w-4 h-4" />
                </div>
                <div className="font-bold text-white text-xs sm:text-sm">Trade Checklist</div>
                <div className="text-[11px] text-slate-400">Pre-trade discipline test</div>
              </button>

              <button
                onClick={() => onNavigate('/guides')}
                className="p-4 rounded-xl bg-purple-600/10 border border-purple-500/30 hover:border-purple-500/60 text-left transition group space-y-1.5"
              >
                <div className="p-2 w-fit rounded-lg bg-purple-500/20 text-purple-400 group-hover:scale-105 transition">
                  <BookOpen className="w-4 h-4" />
                </div>
                <div className="font-bold text-white text-xs sm:text-sm">12-Step Academy</div>
                <div className="text-[11px] text-slate-400">Foundational path</div>
              </button>

              <button
                onClick={() => onNavigate('/quizzes')}
                className="p-4 rounded-xl bg-amber-600/10 border border-amber-500/30 hover:border-amber-500/60 text-left transition group space-y-1.5"
              >
                <div className="p-2 w-fit rounded-lg bg-amber-500/20 text-amber-400 group-hover:scale-105 transition">
                  <Award className="w-4 h-4" />
                </div>
                <div className="font-bold text-white text-xs sm:text-sm">Trader Quizzes</div>
                <div className="text-[11px] text-slate-400">Verify your knowledge</div>
              </button>
            </div>

            {/* Curriculum Cards Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {Object.values(EDUCATIONAL_ARTICLES).map((art) => (
                <div
                  key={art.slug}
                  onClick={() => onNavigate(art.slug.startsWith('/') ? art.slug : `/learn/${art.slug}`)}
                  className="bg-background-card border border-slate-800 hover:border-trade-accent/50 rounded-2xl p-5 cursor-pointer transition shadow-lg flex flex-col justify-between group"
                >
                  <div className="space-y-3">
                    <div className="flex items-center justify-between text-[11px] font-mono">
                      <span className="text-trade-accent font-semibold">{art.category}</span>
                      <span className="text-slate-400 flex items-center space-x-1">
                        <Clock className="w-3 h-3" />
                        <span>{art.readTime}</span>
                      </span>
                    </div>
                    <h3 className="font-bold text-white text-base group-hover:text-trade-accent transition">
                      {art.title}
                    </h3>
                    <p className="text-slate-400 text-xs line-clamp-3 leading-relaxed">
                      {art.subtitle}
                    </p>
                  </div>

                  <div className="mt-4 pt-3 border-t border-slate-800/80 flex items-center justify-between text-xs font-semibold text-slate-300 group-hover:text-white">
                    <span>Explore Guide</span>
                    <ChevronRight className="w-4 h-4 text-slate-500 group-hover:text-trade-accent group-hover:translate-x-0.5 transition" />
                  </div>
                </div>
              ))}
            </div>
          </div>
        ) : normalizedSlug === 'trading-basics' ? (
          /* Upgraded Interactive Trading Basics Experience */
          <article className="space-y-6 max-w-4xl mx-auto">
            {/* Breadcrumbs */}
            <div className="flex items-center space-x-2 text-xs font-mono text-slate-400">
              <button onClick={() => onNavigate('/learn')} className="hover:text-white transition">Curriculum</button>
              <ChevronRight className="w-3.5 h-3.5 text-slate-600" />
              <span className="text-trade-accent">Market Mechanics & Execution</span>
            </div>

            {/* Interactive Upgraded Trading Basics Module */}
            <TradingBasicsModule
              onNavigate={onNavigate}
              onOpenApp={onOpenApp}
              onOpenChartTraining={(scenarioId) => {
                onNavigate(`/training#${scenarioId || 'sc_beg_risk_reward_calc'}`);
              }}
              onOpenPaperTrading={onOpenApp}
              onNextLesson={() => onNavigate('/learn/candlesticks')}
            />

            {/* Regulatory Risk Disclosure Footer */}
            <footer className="pt-6 border-t border-slate-800 text-[11px] text-slate-500 space-y-2 leading-relaxed font-mono">
              <strong className="text-slate-400 block font-semibold">Educational & Simulated Practice Disclosure:</strong>
              <p>
                LPU TradeLearn is an educational platform and paper-trading simulator. All content is for instructional purposes and does not constitute financial, investment, or legal advice. Simulated paper trading results do not guarantee future live trading performance. Trading financial instruments carries substantial risk of capital loss.
              </p>
            </footer>
          </article>
        ) : article ? (
          /* Detailed Single Article View */
          <article className="space-y-8 max-w-3xl mx-auto">
            {/* Breadcrumbs */}
            <div className="flex items-center space-x-2 text-xs font-mono text-slate-400">
              <button onClick={() => onNavigate('/learn')} className="hover:text-white transition">Curriculum</button>
              <ChevronRight className="w-3.5 h-3.5 text-slate-600" />
              <span className="text-trade-accent">{article.category}</span>
            </div>

            {/* Title Header */}
            <header className="space-y-3 border-b border-slate-800 pb-6">
              <div className="flex items-center space-x-2.5">
                <span className="px-2.5 py-0.5 rounded-full bg-slate-800 text-slate-300 font-mono text-[11px]">
                  {article.level}
                </span>
                <span className="text-slate-400 font-mono text-[11px] flex items-center space-x-1">
                  <Clock className="w-3 h-3" />
                  <span>{article.readTime}</span>
                </span>
              </div>
              <h1 className="text-2xl sm:text-3xl font-black text-white leading-tight">
                {article.title}
              </h1>
              <p className="text-slate-300 text-sm leading-relaxed">
                {article.subtitle}
              </p>
            </header>

            {/* Learning Objectives Box */}
            <section className="bg-background-card border border-slate-800 rounded-2xl p-5 space-y-3">
              <div className="flex items-center space-x-2 text-trade-accent font-bold text-xs tracking-wide uppercase">
                <ShieldCheck className="w-4 h-4" />
                <span>Learning Objectives</span>
              </div>
              <p className="text-xs text-slate-400">After completing this guide, you should be able to:</p>
              <ul className="space-y-2 text-xs text-slate-200">
                {article.learningObjectives.map((obj, i) => (
                  <li key={i} className="flex items-start space-x-2">
                    <CheckCircle className="w-3.5 h-3.5 text-trade-green mt-0.5 shrink-0" />
                    <span>{obj}</span>
                  </li>
                ))}
              </ul>
            </section>

            {/* Why It Matters */}
            <section className="bg-amber-500/10 border border-amber-500/25 rounded-2xl p-4 text-xs text-amber-200 leading-relaxed flex items-start space-x-3">
              <Lightbulb className="w-4 h-4 text-amber-400 mt-0.5 shrink-0" />
              <div>
                <strong className="text-amber-300 font-semibold block mb-0.5">Why This Matters in Live Trading:</strong>
                <span>{article.whyItMatters}</span>
              </div>
            </section>

            {/* Article Content Sections */}
            <div className="space-y-8 text-sm leading-relaxed text-slate-200">
              {article.sections.map((sec, idx) => (
                <section key={idx} className="space-y-3">
                  <h2 className="text-lg font-bold text-white tracking-wide border-b border-slate-800 pb-1.5">
                    {sec.heading}
                  </h2>
                  <div className="space-y-3 text-xs sm:text-sm text-slate-300">
                    {sec.content.map((p, pIdx) => (
                      <p key={pIdx}>{p}</p>
                    ))}
                  </div>

                  {sec.diagramDescription && (
                    <div className="p-3.5 rounded-xl bg-slate-900 border border-slate-800 text-xs font-mono text-slate-300 my-2">
                      <div className="text-[10px] uppercase font-bold text-trade-accent mb-1 flex items-center space-x-1">
                        <BarChart2 className="w-3 h-3" />
                        <span>Illustrative Structural Model</span>
                      </div>
                      <div>{sec.diagramDescription}</div>
                    </div>
                  )}

                  {sec.callout && (
                    <div className={`p-4 rounded-xl border text-xs leading-relaxed ${
                      sec.callout.type === 'warning' 
                        ? 'bg-rose-500/10 border-rose-500/30 text-rose-200' 
                        : 'bg-sky-500/10 border-sky-500/30 text-sky-200'
                    }`}>
                      <strong className="block font-bold mb-1">{sec.callout.title}</strong>
                      {sec.callout.text}
                    </div>
                  )}
                </section>
              ))}
            </div>

            {/* Real World Scenario */}
            {article.realWorldScenario && (
              <section className="bg-background-card border border-slate-800 rounded-2xl p-5 space-y-3">
                <div className="flex items-center space-x-2 text-trade-accent font-bold text-xs uppercase tracking-wide">
                  <Layers className="w-4 h-4" />
                  <span>Real-World Case Scenario</span>
                </div>
                <p className="text-xs sm:text-sm text-slate-200 leading-relaxed font-serif">
                  "{article.realWorldScenario.situation}"
                </p>
                <div className="pt-2">
                  <div className="text-xs text-slate-400 font-semibold mb-2">
                    Analytical Question: {article.realWorldScenario.question}
                  </div>
                  <button
                    onClick={() => setShowScenarioReasoning(!showScenarioReasoning)}
                    className="text-xs font-bold text-trade-accent hover:underline flex items-center space-x-1"
                  >
                    <span>{showScenarioReasoning ? 'Hide Professional Analysis' : 'Reveal Professional Analysis'}</span>
                    <ChevronRight className={`w-3.5 h-3.5 transition-transform ${showScenarioReasoning ? 'rotate-90' : ''}`} />
                  </button>
                  {showScenarioReasoning && (
                    <div className="mt-3 p-3.5 rounded-xl bg-slate-900 border border-slate-800 text-xs text-slate-300 leading-relaxed animate-fadeIn">
                      <strong className="text-white block mb-1">Process Reasoning:</strong>
                      {article.realWorldScenario.reasoning}
                    </div>
                  )}
                </div>
              </section>
            )}

            {/* Common Mistakes */}
            {article.commonMistakes && article.commonMistakes.length > 0 && (
              <section className="space-y-4">
                <h3 className="text-base font-bold text-white tracking-wide flex items-center space-x-2">
                  <AlertTriangle className="w-4 h-4 text-amber-400" />
                  <span>Common Misconceptions vs Market Reality</span>
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {article.commonMistakes.map((m, mIdx) => (
                    <div key={mIdx} className="bg-background-card border border-slate-800 rounded-xl p-4 text-xs space-y-2">
                      <div className="text-rose-400 font-semibold flex items-start space-x-1.5">
                        <span className="shrink-0">✗</span>
                        <span>"{m.beginnerBelief}"</span>
                      </div>
                      <div className="text-trade-green font-medium flex items-start space-x-1.5 pt-1 border-t border-slate-800">
                        <span className="shrink-0">✓</span>
                        <span>{m.actualReality}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </section>
            )}

            {/* Key Takeaways */}
            {article.summaryPoints && (
              <section className="bg-slate-900 border border-slate-800 rounded-2xl p-5 space-y-3">
                <h3 className="text-xs font-bold text-white uppercase tracking-wider">Key Takeaways</h3>
                <ul className="space-y-1.5 text-xs text-slate-300">
                  {article.summaryPoints.map((pt, pIdx) => (
                    <li key={pIdx} className="flex items-start space-x-2">
                      <span className="text-trade-accent font-bold">•</span>
                      <span>{pt}</span>
                    </li>
                  ))}
                </ul>
              </section>
            )}

            {/* FAQs */}
            {article.faqs && article.faqs.length > 0 && (
              <section className="space-y-3">
                <h3 className="text-base font-bold text-white tracking-wide flex items-center space-x-2">
                  <HelpCircle className="w-4 h-4 text-trade-accent" />
                  <span>Frequently Asked Questions</span>
                </h3>
                <div className="space-y-2.5">
                  {article.faqs.map((f, fIdx) => (
                    <div key={fIdx} className="bg-background-card border border-slate-800 rounded-xl p-4 text-xs space-y-1.5">
                      <strong className="text-white block font-semibold">{f.question}</strong>
                      <p className="text-slate-400 leading-relaxed">{f.answer}</p>
                    </div>
                  ))}
                </div>
              </section>
            )}

            {/* Regulatory Risk Disclosure Footer */}
            <footer className="pt-6 border-t border-slate-800 text-[11px] text-slate-500 space-y-2 leading-relaxed">
              <strong className="text-slate-400 block font-semibold">Educational & Simulated Practice Disclosure:</strong>
              <p>
                LPU TradeLearn is an educational platform and paper-trading simulator. All content is for instructional purposes and does not constitute financial, investment, or legal advice. Simulated paper trading results do not guarantee future live trading performance. Trading financial instruments carries substantial risk of capital loss.
              </p>
            </footer>
          </article>
        ) : (
          /* Article Not Found Fallback */
          <div className="text-center py-16 space-y-4">
            <h2 className="text-xl font-bold text-white">Educational Guide Not Found</h2>
            <p className="text-slate-400 text-xs">The requested curriculum module does not exist.</p>
            <button
              onClick={() => onNavigate('/learn')}
              className="px-4 py-2 rounded-xl bg-trade-accent text-white text-xs font-bold"
            >
              Back to Curriculum
            </button>
          </div>
        )}
      </main>
    </div>
  );
};

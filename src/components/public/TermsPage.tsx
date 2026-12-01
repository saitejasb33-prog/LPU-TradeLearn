import React from 'react';
import { ArrowLeft, ShieldAlert } from 'lucide-react';
import { BrandLogo } from '../common/BrandLogo';

interface TermsPageProps {
  onNavigateHome: () => void;
}

export const TermsPage: React.FC<TermsPageProps> = ({ onNavigateHome }) => {
  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col">
      {/* Header */}
      <header className="border-b border-slate-800 bg-slate-950/90 backdrop-blur-md sticky top-0 z-30">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
          <button
            onClick={onNavigateHome}
            className="flex items-center gap-1.5 text-sm text-slate-400 hover:text-white transition"
          >
            <ArrowLeft className="w-4 h-4" /> Back to LPU TradeLearn
          </button>
          <BrandLogo size="sm" />
        </div>
      </header>

      {/* Critical Disclaimer */}
      <div className="bg-amber-500/10 border-b border-amber-500/20 py-2.5 px-4 text-center">
        <div className="inline-flex items-center gap-2 text-xs font-semibold text-amber-400 max-w-3xl mx-auto">
          <ShieldAlert className="w-4 h-4 flex-shrink-0" />
          <span>Educational Simulation Platform — Virtual Currency Only — Not Registered with SEBI</span>
        </div>
      </div>

      {/* Content */}
      <main className="flex-1 max-w-3xl mx-auto px-4 sm:px-6 py-10 space-y-8 text-sm leading-relaxed text-slate-300">
        <div>
          <h1 className="text-3xl font-extrabold text-white tracking-tight mb-2">Terms of Service</h1>
          <p className="text-xs text-slate-500 font-mono">Last updated: October 2026</p>
        </div>

        <section className="space-y-3">
          <h2 className="text-lg font-bold text-white">1. Nature of Service & Educational Purpose</h2>
          <p>
            LPU TradeLearn is strictly an educational financial training platform designed for market skill development, chart analysis practice, risk-to-reward calculation, and simulated paper trading.
          </p>
          <p>
            All virtual balances (including the standard ₹1,00,000 simulated capital), portfolios, positions, orders, profits, and losses displayed on LPU TradeLearn are completely fictitious and hold zero monetary value. No real currency is accepted, deposited, held, or traded on this platform.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-lg font-bold text-white">2. No Investment Advice / Not a SEBI Registered Entity</h2>
          <p>
            LPU TradeLearn, its developers, operators, and affiliates are not registered with the Securities and Exchange Board of India (SEBI) as Investment Advisers, Research Analysts, or Portfolio Managers under SEBI regulations.
          </p>
          <p>
            No content, training module, simulation scenario, AI mentor feedback, or market statistic provided on this website constitutes financial, investment, legal, or tax advice. Market trading carries substantial financial risk; practice on our simulator does not guarantee performance in real financial markets.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-lg font-bold text-white">3. User Accounts & Security</h2>
          <p>
            When you register for an account using Google authentication or email/password, you are responsible for maintaining the confidentiality of your login credentials. You agree to notify us immediately of any unauthorized access to your account.
          </p>
          <p>
            You agree to provide accurate registration information and not impersonate any other individual or entity.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-lg font-bold text-white">4. User Conduct & Acceptable Use</h2>
          <p>You agree not to:</p>
          <ul className="list-disc pl-5 space-y-1 text-slate-400">
            <li>Attempt to reverse-engineer, decompile, or compromise the platform's security mechanisms.</li>
            <li>Use automated scripts, bots, or scrapers to extract platform data or disrupt services.</li>
            <li>Misrepresent simulated trading records as genuine real-money performance to third parties.</li>
            <li>Post unlawful, abusive, or infringing material in any interactive areas.</li>
          </ul>
        </section>

        <section className="space-y-3">
          <h2 className="text-lg font-bold text-white">5. Data Privacy & Supabase Storage</h2>
          <p>
            Your account profile and virtual trading records are securely stored using Supabase PostgreSQL databases with Row Level Security (RLS) enabled. We do not sell, rent, or monetize your personal information to third-party advertisers. Detailed information is provided in our Privacy Policy.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-lg font-bold text-white">6. Modifications to Service</h2>
          <p>
            We reserve the right to modify, suspend, or discontinue any feature, educational module, or market data feed at any time without notice. We may update these Terms periodically, and your continued use of the platform constitutes acceptance of revised terms.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-lg font-bold text-white">7. Governing Law</h2>
          <p>
            These Terms shall be governed by and construed in accordance with the laws of India. Any disputes arising in connection with these Terms shall be subject to the exclusive jurisdiction of the competent courts in India.
          </p>
        </section>

        <section className="space-y-3 border-t border-slate-800 pt-6">
          <h2 className="text-lg font-bold text-white">8. Contact Us</h2>
          <p>
            For questions or feedback regarding these Terms of Service, please reach out via our contact page or at:
            <span className="block font-mono text-emerald-400 mt-1">support@lputradelearn.edu</span>
          </p>
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t border-slate-800 py-6 px-4 text-center text-xs text-slate-500">
        © {new Date().getFullYear()} LPU TradeLearn — Learn • Practice • Master — Educational Paper Trading Platform
      </footer>
    </div>
  );
};

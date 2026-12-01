import React from 'react';
import { ArrowLeft, Shield } from 'lucide-react';
import { BrandLogo } from '../common/BrandLogo';

interface PrivacyPageProps {
  onNavigateHome: () => void;
}

export const PrivacyPage: React.FC<PrivacyPageProps> = ({ onNavigateHome }) => {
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

      {/* Main Content */}
      <main className="flex-1 max-w-3xl mx-auto px-4 sm:px-6 py-10 space-y-8 text-sm leading-relaxed text-slate-300">
        <div className="flex items-start gap-3">
          <div className="p-2.5 bg-emerald-500/10 border border-emerald-500/20 rounded-xl text-emerald-400 mt-1">
            <Shield className="w-6 h-6" />
          </div>
          <div>
            <h1 className="text-3xl font-extrabold text-white tracking-tight mb-1">Privacy Policy</h1>
            <p className="text-xs text-slate-500 font-mono">Last updated: October 2026</p>
          </div>
        </div>

        <section className="space-y-3">
          <h2 className="text-lg font-bold text-white">1. Overview & Commitment</h2>
          <p>
            At LPU TradeLearn, accessible from <span className="text-emerald-400 font-mono">https://lputradelearn.vercel.app</span>, your privacy is a foundational priority. We operate strictly as an educational financial laboratory and do not sell, rent, or trade your personal information to third parties.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-lg font-bold text-white">2. Information We Collect</h2>
          <p>We collect only the minimum information necessary to provide our educational and paper trading features:</p>
          <ul className="list-disc pl-5 space-y-1.5 text-slate-400">
            <li>
              <strong className="text-slate-200">Account Information:</strong> When you register via Google OAuth or email, we receive your email address, name, and optional profile avatar. Passwords entered for email authentication are processed directly by Supabase Auth and never stored in plain text.
            </li>
            <li>
              <strong className="text-slate-200">Simulated Trading Activity:</strong> Your paper trades, virtual balances, order history, and simulated positions are stored in your private database record to maintain continuity across sessions.
            </li>
            <li>
              <strong className="text-slate-200">Learning Progress:</strong> Completed lessons, diagnostic assessment scores, and quiz results to personalize your curriculum.
            </li>
            <li>
              <strong className="text-slate-200">Preferences:</strong> Your selected interface theme (dark/light) and language (English, Hindi, Hinglish).
            </li>
          </ul>
        </section>

        <section className="space-y-3">
          <h2 className="text-lg font-bold text-white">3. How We Use Your Information</h2>
          <ul className="list-disc pl-5 space-y-1 text-slate-400">
            <li>To authenticate you and maintain your active session.</li>
            <li>To persist your virtual portfolio, trade journal, and performance analytics.</li>
            <li>To recommend relevant educational modules based on your diagnostic results.</li>
            <li>To resolve technical issues and deliver user support.</li>
          </ul>
        </section>

        <section className="space-y-3">
          <h2 className="text-lg font-bold text-white">4. Data Storage & Security (Supabase)</h2>
          <p>
            All user authentication data and simulated portfolio records are hosted on secure Supabase infrastructure utilizing PostgreSQL with Row Level Security (RLS). This ensures that only you can access your personal paper trading journal and profile data.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-lg font-bold text-white">5. Cookies & Local Storage</h2>
          <p>
            We use browser <code className="text-xs bg-slate-800 px-1.5 py-0.5 rounded text-emerald-300 font-mono">localStorage</code> strictly to store your active authentication tokens and client preferences (such as selected theme and language). We do not deploy invasive third-party tracking cookies or session replay tools that record keystrokes or passwords.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-lg font-bold text-white">6. Your Rights & Data Deletion</h2>
          <p>
            You have the right to request access to the personal data we hold about you or request the complete deletion of your account and paper trading records. To exercise these rights, please contact our support team.
          </p>
        </section>

        <section className="space-y-3 border-t border-slate-800 pt-6">
          <h2 className="text-lg font-bold text-white">7. Contact & Privacy Inquiries</h2>
          <p>
            If you have questions regarding this Privacy Policy or our data practices, please reach out to:
            <span className="block font-mono text-emerald-400 mt-1">privacy@lputradelearn.edu</span>
          </p>
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t border-slate-800 py-6 px-4 text-center text-xs text-slate-500">
        © {new Date().getFullYear()} LPU TradeLearn — Educational Paper Trading Platform
      </footer>
    </div>
  );
};

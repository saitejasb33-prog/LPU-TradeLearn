import React, { useState } from 'react';
import { 
  User, 
  Settings, 
  Award, 
  ShieldCheck, 
  Layers, 
  AlertTriangle, 
  CheckCircle2, 
  ArrowRight,
  Database,
  History,
  FileText,
  BookOpen,
  Sun,
  Moon,
  CloudMoon,
  Globe,
  Palette,
  Check,
  Bug,
  HelpCircle,
  Clock
} from 'lucide-react';
import { useTradeStore } from '../../store/tradeStore';
import { V4LevelOption, AppTheme, AppLanguage } from '../../types';
import { useAppPreferences, useTranslation } from '../../context/ThemeLanguageContext';
import { openGoogleBugReportForm } from '../../context/BugReportContext';

interface ProfileSettingsViewProps {
  onTriggerRecalibration: () => void;
}

export const ProfileSettingsView: React.FC<ProfileSettingsViewProps> = ({
  onTriggerRecalibration
}) => {
  const store = useTradeStore();
  const user = store.user;
  const profile = store.profile;
  const account = store.paperAccount;
  const { theme, language, setTheme, setLanguage } = useAppPreferences();
  const { t } = useTranslation();
  const [isChangeModalOpen, setIsChangeModalOpen] = useState(false);
  const [selectedNewLevel, setSelectedNewLevel] = useState<V4LevelOption>('INTERMEDIATE');
  const [activeTab, setActiveTab] = useState<'profile' | 'settings' | 'help'>('settings');

  // V8.0 Display Name editing state (PRD Section 2)
  const [isEditingName, setIsEditingName] = useState(false);
  const [editedName, setEditedName] = useState(user?.name || '');

  const handleSaveName = (e: React.FormEvent) => {
    e.preventDefault();
    if (editedName.trim()) {
      store.updateUserName(editedName);
      setIsEditingName(false);
    }
  };

  const handleConfirmChangeLevel = () => {
    // V4.0 (PRD Section 11 & Acceptance Criteria):
    // Preserves all historical data, closed trades, journal entries, and balances
    if (selectedNewLevel === 'I_DONT_KNOW') {
      setIsChangeModalOpen(false);
      store.changeLevel('I_DONT_KNOW');
      onTriggerRecalibration();
    } else {
      store.changeLevel(selectedNewLevel);
      setIsChangeModalOpen(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto px-4 py-8 space-y-6 animate-fadeIn">
      {/* Header */}
      <div className="border-b border-slate-800 pb-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-extrabold text-white tracking-tight">{t('settings_title')}</h1>
          <p className="text-xs sm:text-sm text-slate-400 mt-1">
            {t('settings_subtitle')}
          </p>
        </div>

        {/* Revisit Quick Guide Button (PRD Section 4 & 6) */}
        <button
          onClick={() => store.setQuickGuideModalOpen(true)}
          className="flex items-center space-x-2 px-4 py-2 rounded-xl bg-slate-850 hover:bg-slate-800 text-slate-200 border border-slate-700 text-xs font-mono font-semibold transition shadow-sm"
        >
          <BookOpen className="w-4 h-4 text-trade-green" />
          <span>{t('action_viewGuide')}</span>
        </button>
      </div>

      {/* Tabs */}
      <div className="flex flex-wrap gap-2 border-b border-slate-800 pb-3 text-xs font-mono">
        <button
          onClick={() => setActiveTab('settings')}
          className={`px-4 py-2 rounded-xl transition ${
            activeTab === 'settings'
              ? 'bg-slate-800 text-white font-bold border border-slate-700'
              : 'text-slate-400 hover:text-white'
          }`}
        >
          {t('settings_appearance')} & {t('settings_language')}
        </button>
        <button
          onClick={() => setActiveTab('profile')}
          className={`px-4 py-2 rounded-xl transition ${
            activeTab === 'profile'
              ? 'bg-slate-800 text-white font-bold border border-slate-700'
              : 'text-slate-400 hover:text-white'
          }`}
        >
          {t('settings_profileTab')}
        </button>
        <button
          onClick={() => setActiveTab('help')}
          className={`px-4 py-2 rounded-xl transition flex items-center space-x-1.5 ${
            activeTab === 'help'
              ? 'bg-slate-800 text-white font-bold border border-slate-700'
              : 'text-slate-400 hover:text-white'
          }`}
        >
          <Bug className="w-3.5 h-3.5 text-rose-400" />
          <span>Help & Bug Reports</span>
        </button>
      </div>

      {/* SETTINGS / LEARNING PREFERENCES (PRD Section 11) */}
      {activeTab === 'settings' && (
        <div className="space-y-6">
          {/* THEME / APPEARANCE SETTINGS (PRD V40 Section 1, 2, 3, 4, 5) */}
          <div className="bg-background-card border border-slate-800 rounded-2xl p-6 shadow-sm space-y-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-2 text-xs font-bold text-amber-400 uppercase tracking-wider">
                <Palette className="w-4 h-4" />
                <span>{t('settings_appearance')}</span>
              </div>
              <span className="text-[11px] font-mono px-2 py-0.5 rounded bg-slate-800 text-slate-300 border border-slate-700">
                Active: <strong className="text-amber-400">{theme}</strong>
              </span>
            </div>
            <p className="text-xs text-slate-400">
              {t('settings_appearanceDesc')}
            </p>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-3 pt-2">
              {/* Light Mode Card */}
              <button
                type="button"
                onClick={() => setTheme('LIGHT')}
                className={`p-4 rounded-xl border text-left transition relative flex flex-col justify-between ${
                  theme === 'LIGHT'
                    ? 'border-amber-400 bg-amber-500/10 ring-2 ring-amber-400/40'
                    : 'border-slate-800 bg-slate-900/70 hover:border-slate-700'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <div className="w-8 h-8 rounded-lg bg-amber-400/20 text-amber-400 flex items-center justify-center">
                      <Sun className="w-4 h-4" />
                    </div>
                    {theme === 'LIGHT' && (
                      <span className="inline-flex items-center space-x-1 text-[10px] font-bold text-amber-400 bg-amber-500/20 px-2 py-0.5 rounded-full border border-amber-400/30 font-mono">
                        <Check className="w-3 h-3" />
                        <span>ACTIVE</span>
                      </span>
                    )}
                  </div>
                  <h4 className="text-sm font-bold text-white">{t('settings_themeLight')}</h4>
                  <p className="text-[11px] text-slate-400 mt-1 leading-relaxed">
                    Crisp white background, high contrast, optimal for bright rooms & sharp chart inspection.
                  </p>
                </div>
                <div className="mt-4 pt-3 border-t border-slate-800/60 flex items-center space-x-1.5">
                  <div className="w-3 h-3 rounded-full bg-white border border-slate-300"></div>
                  <span className="text-[10px] font-mono text-slate-400">Light Slate & White</span>
                </div>
              </button>

              {/* Dark Mode Card */}
              <button
                type="button"
                onClick={() => setTheme('DARK')}
                className={`p-4 rounded-xl border text-left transition relative flex flex-col justify-between ${
                  theme === 'DARK'
                    ? 'border-trade-accent bg-trade-accent/10 ring-2 ring-trade-accent/40'
                    : 'border-slate-800 bg-slate-900/70 hover:border-slate-700'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <div className="w-8 h-8 rounded-lg bg-trade-accent/20 text-trade-accent flex items-center justify-center">
                      <Moon className="w-4 h-4" />
                    </div>
                    {theme === 'DARK' && (
                      <span className="inline-flex items-center space-x-1 text-[10px] font-bold text-trade-accent bg-trade-accent/20 px-2 py-0.5 rounded-full border border-trade-accent/30 font-mono">
                        <Check className="w-3 h-3" />
                        <span>ACTIVE</span>
                      </span>
                    )}
                  </div>
                  <h4 className="text-sm font-bold text-white">{t('settings_themeDark')}</h4>
                  <p className="text-[11px] text-slate-400 mt-1 leading-relaxed">
                    Professional trading terminal aesthetics, deep slate panels with vibrant neon accents.
                  </p>
                </div>
                <div className="mt-4 pt-3 border-t border-slate-800/60 flex items-center space-x-1.5">
                  <div className="w-3 h-3 rounded-full bg-[#0B0E14] border border-slate-700"></div>
                  <span className="text-[10px] font-mono text-slate-400">Terminal Slate</span>
                </div>
              </button>

              {/* Night Mode Card */}
              <button
                type="button"
                onClick={() => setTheme('NIGHT')}
                className={`p-4 rounded-xl border text-left transition relative flex flex-col justify-between ${
                  theme === 'NIGHT'
                    ? 'border-indigo-400 bg-indigo-500/10 ring-2 ring-indigo-400/40'
                    : 'border-slate-800 bg-slate-900/70 hover:border-slate-700'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <div className="w-8 h-8 rounded-lg bg-indigo-400/20 text-indigo-400 flex items-center justify-center">
                      <CloudMoon className="w-4 h-4" />
                    </div>
                    {theme === 'NIGHT' && (
                      <span className="inline-flex items-center space-x-1 text-[10px] font-bold text-indigo-400 bg-indigo-500/20 px-2 py-0.5 rounded-full border border-indigo-400/30 font-mono">
                        <Check className="w-3 h-3" />
                        <span>ACTIVE</span>
                      </span>
                    )}
                  </div>
                  <h4 className="text-sm font-bold text-white">{t('settings_themeNight')}</h4>
                  <p className="text-[11px] text-slate-400 mt-1 leading-relaxed">
                    Ultra low glare, reduced contrast intensity, engineered for relaxed nighttime focus.
                  </p>
                </div>
                <div className="mt-4 pt-3 border-t border-slate-800/60 flex items-center space-x-1.5">
                  <div className="w-3 h-3 rounded-full bg-[#05070A] border border-indigo-900"></div>
                  <span className="text-[10px] font-mono text-slate-400">Deep Night Low-Glare</span>
                </div>
              </button>
            </div>
          </div>

          {/* LANGUAGE SETTINGS (PRD V40 Section 7, 8, 9, 10, 11) */}
          <div className="bg-background-card border border-slate-800 rounded-2xl p-6 shadow-sm space-y-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-2 text-xs font-bold text-emerald-400 uppercase tracking-wider">
                <Globe className="w-4 h-4" />
                <span>{t('settings_language')}</span>
              </div>
              <span className="text-[11px] font-mono px-2 py-0.5 rounded bg-slate-800 text-slate-300 border border-slate-700">
                Active: <strong className="text-emerald-400">{language === 'EN' ? 'English' : language === 'HI' ? 'हिन्दी' : 'Hinglish'}</strong>
              </span>
            </div>
            <p className="text-xs text-slate-400">
              {t('settings_languageDesc')}
            </p>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-3 pt-2">
              {/* English */}
              <button
                type="button"
                onClick={() => setLanguage('EN')}
                className={`p-4 rounded-xl border text-left transition relative flex flex-col justify-between ${
                  language === 'EN'
                    ? 'border-emerald-400 bg-emerald-500/10 ring-2 ring-emerald-400/40'
                    : 'border-slate-800 bg-slate-900/70 hover:border-slate-700'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-lg font-mono font-bold text-emerald-400">EN</span>
                    {language === 'EN' && (
                      <span className="inline-flex items-center space-x-1 text-[10px] font-bold text-emerald-400 bg-emerald-500/20 px-2 py-0.5 rounded-full border border-emerald-400/30 font-mono">
                        <Check className="w-3 h-3" />
                        <span>ACTIVE</span>
                      </span>
                    )}
                  </div>
                  <h4 className="text-sm font-bold text-white">{t('settings_langEnglish')}</h4>
                  <p className="text-[11px] text-slate-400 mt-1 leading-relaxed">
                    Standard international trading terminology and global financial clarity.
                  </p>
                </div>
                <div className="mt-4 pt-3 border-t border-slate-800/60 font-mono text-[10px] text-slate-400">
                  e.g., &quot;Today&apos;s Drill&quot;, &quot;Stop Loss&quot;
                </div>
              </button>

              {/* Hindi */}
              <button
                type="button"
                onClick={() => setLanguage('HI')}
                className={`p-4 rounded-xl border text-left transition relative flex flex-col justify-between ${
                  language === 'HI'
                    ? 'border-emerald-400 bg-emerald-500/10 ring-2 ring-emerald-400/40'
                    : 'border-slate-800 bg-slate-900/70 hover:border-slate-700'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-lg font-bold text-emerald-400">हिन्दी</span>
                    {language === 'HI' && (
                      <span className="inline-flex items-center space-x-1 text-[10px] font-bold text-emerald-400 bg-emerald-500/20 px-2 py-0.5 rounded-full border border-emerald-400/30 font-mono">
                        <Check className="w-3 h-3" />
                        <span>ACTIVE</span>
                      </span>
                    )}
                  </div>
                  <h4 className="text-sm font-bold text-white">{t('settings_langHindi')}</h4>
                  <p className="text-[11px] text-slate-400 mt-1 leading-relaxed">
                    भारतीय ट्रेडर्स के लिए सहज और स्पष्ट हिन्दी, महत्वपूर्ण तकनीकी शब्दावली सुरक्षित।
                  </p>
                </div>
                <div className="mt-4 pt-3 border-t border-slate-800/60 font-mono text-[10px] text-slate-400">
                  उदा. &quot;आज का ड्रिल&quot;, &quot;Stop Loss&quot;
                </div>
              </button>

              {/* Hinglish */}
              <button
                type="button"
                onClick={() => setLanguage('HINGLISH')}
                className={`p-4 rounded-xl border text-left transition relative flex flex-col justify-between ${
                  language === 'HINGLISH'
                    ? 'border-emerald-400 bg-emerald-500/10 ring-2 ring-emerald-400/40'
                    : 'border-slate-800 bg-slate-900/70 hover:border-slate-700'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-lg font-bold text-emerald-400 font-mono">HIN</span>
                    {language === 'HINGLISH' && (
                      <span className="inline-flex items-center space-x-1 text-[10px] font-bold text-emerald-400 bg-emerald-500/20 px-2 py-0.5 rounded-full border border-emerald-400/30 font-mono">
                        <Check className="w-3 h-3" />
                        <span>ACTIVE</span>
                      </span>
                    )}
                  </div>
                  <h4 className="text-sm font-bold text-white">{t('settings_langHinglish')}</h4>
                  <p className="text-[11px] text-slate-400 mt-1 leading-relaxed">
                    Conversational Hindi + English blend. Natural practical phrasing as used by active Indian market traders.
                  </p>
                </div>
                <div className="mt-4 pt-3 border-t border-slate-800/60 font-mono text-[10px] text-slate-400">
                  e.g., &quot;Aaj ka Drill&quot;, &quot;Practice Start Karo&quot;
                </div>
              </button>
            </div>
          </div>

          <div className="bg-background-card border border-slate-800 rounded-2xl p-6 shadow-sm space-y-6">
            <div className="flex items-center space-x-2 text-xs font-bold text-trade-accent uppercase tracking-wider">
              <Settings className="w-4 h-4" />
              <span>{t('settings_learningLevel')}</span>
            </div>

            {/* Current Level Display */}
            <div className="p-4 bg-slate-900/90 rounded-xl border border-slate-800 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <span className="text-xs text-slate-400 block font-mono">Current Active Path:</span>
                <span className="text-lg font-extrabold text-white font-mono flex items-center space-x-2">
                  <span>Trading Level:</span>
                  <span className="text-trade-accent font-bold">
                    {profile?.selectedLevel || profile?.experienceLevel || 'Intermediate'}
                  </span>
                </span>
                <p className="text-xs text-slate-400 mt-1">
                  Level Source: <strong className="text-emerald-400">{profile?.levelSource === 'diagnostic_recommended' ? 'Diagnostic Assessment' : 'User Selected'}</strong>
                </p>
              </div>

              {/* CHANGE LEVEL BUTTON (PRD Section 11) */}
              <button
                onClick={() => setIsChangeModalOpen(true)}
                className="px-5 py-2.5 rounded-xl font-bold font-mono text-xs bg-trade-green hover:bg-emerald-500 text-slate-950 shadow-md transition"
              >
                CHANGE LEVEL
              </button>
            </div>

            {/* Data Preservation Assurance Box (PRD Section 11) */}
            <div className="p-4 rounded-xl bg-slate-950/60 border border-slate-800 space-y-3">
              <div className="flex items-center space-x-2 text-xs font-bold text-slate-200">
                <Database className="w-4 h-4 text-purple-400" />
                <span>100% Historical Data Preservation Guarantee</span>
              </div>
              <p className="text-xs text-slate-400 leading-relaxed">
                When you change your trading level, the platform recalibrates future lessons and practice intensity. Your past paper trades, journal entries, win rate, and simulated balances are never deleted.
              </p>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 pt-2 text-xs font-mono">
                <div className="bg-slate-900 p-2 rounded-lg border border-slate-800">
                  <span className="text-slate-500 block text-[10px]">Trades Preserved</span>
                  <span className="text-trade-green font-bold">{store.trades.length} Closed</span>
                </div>
                <div className="bg-slate-900 p-2 rounded-lg border border-slate-800">
                  <span className="text-slate-500 block text-[10px]">Journal Entries</span>
                  <span className="text-trade-accent font-bold">{store.journal.length} Saved</span>
                </div>
                <div className="bg-slate-900 p-2 rounded-lg border border-slate-800">
                  <span className="text-slate-500 block text-[10px]">Virtual Cash</span>
                  <span className="text-white font-bold">₹{account.availableCash.toLocaleString('en-IN', { minimumFractionDigits: 2 })}</span>
                </div>
                <div className="bg-slate-900 p-2 rounded-lg border border-slate-800">
                  <span className="text-slate-500 block text-[10px]">Portfolio Value</span>
                  <span className="text-trade-green font-bold">₹{account.portfolioValue.toLocaleString('en-IN', { minimumFractionDigits: 2 })}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* PROFILE DETAILS & DATA LEDGER TAB */}
      {activeTab === 'profile' && (
        <div className="space-y-6">
          <div className="bg-background-card border border-slate-800 rounded-2xl p-6 shadow-sm space-y-4 text-xs font-mono">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-4 pb-4 border-b border-slate-800">
              <div className="flex items-center space-x-3">
                <div className="w-12 h-12 rounded-full bg-slate-800 border border-slate-700 flex items-center justify-center overflow-hidden text-slate-300 shadow-md flex-shrink-0">
                  {user?.avatar && (user.avatar.startsWith('http://') || user.avatar.startsWith('https://') || user.avatar.startsWith('data:image')) ? (
                    <img 
                      src={user.avatar} 
                      alt={user.name} 
                      className="w-full h-full rounded-full object-cover" 
                      onError={(e) => {
                        (e.target as HTMLElement).style.display = 'none';
                      }}
                    />
                  ) : (
                    <User className="w-6 h-6 text-slate-300" />
                  )}
                </div>
                <div>
                  <h3 className="text-base font-bold text-white">{user?.name || 'Trader'}</h3>
                  <span className="text-slate-400 text-xs block">{user?.email || 'trader@example.com'}</span>
                  {user?.authProvider === 'google' && (
                    <span className="inline-flex items-center space-x-1 mt-1 px-2 py-0.5 rounded text-[10px] font-mono bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                      <span>Google Verified ✓</span>
                    </span>
                  )}
                </div>
              </div>
              <div className="flex items-center space-x-2">
                <span className="px-2.5 py-1 rounded-full bg-slate-800 text-slate-300 text-[11px] border border-slate-700">
                  UID: {user?.id || 'usr_zero'}
                </span>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 text-xs">
              <div className="p-3 bg-slate-900 rounded-xl border border-slate-800">
                <span className="text-slate-500 block mb-1">Available Virtual Cash:</span>
                <span className="text-white font-bold">₹{account.availableCash.toLocaleString('en-IN', { minimumFractionDigits: 2 })}</span>
              </div>
              <div className="p-3 bg-slate-900 rounded-xl border border-slate-800">
                <span className="text-slate-500 block mb-1">Portfolio Value:</span>
                <span className="text-trade-green font-bold">₹{account.portfolioValue.toLocaleString('en-IN', { minimumFractionDigits: 2 })}</span>
              </div>
              <div className="p-3 bg-slate-900 rounded-xl border border-slate-800">
                <span className="text-slate-500 block mb-1">Realized P&L:</span>
                <span className={`font-bold ${account.realizedPnL >= 0 ? 'text-trade-green' : 'text-trade-red'}`}>
                  {account.realizedPnL >= 0 ? '+' : ''}₹{account.realizedPnL.toLocaleString('en-IN', { minimumFractionDigits: 2 })}
                </span>
              </div>
              <div className="p-3 bg-slate-900 rounded-xl border border-slate-800">
                <span className="text-slate-500 block mb-1">Total Closed Trades:</span>
                <span className="text-slate-200 font-bold">{account.totalTrades}</span>
              </div>
            </div>

            {/* V16.0 Reset Paper Account (PRD V16.0 Section 28) */}
            <div className="pt-4 border-t border-slate-800 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
              <div>
                <span className="font-bold text-white block">Reset Paper Account (PRD V16.0)</span>
                <span className="text-slate-400 text-xs">
                  Reset virtual cash and portfolio value to ₹100,000. Clears paper trades and open positions.
                </span>
              </div>
              <button
                type="button"
                onClick={async () => {
                  if (window.confirm("Reset your paper account to ₹100,000?\nAll paper trades, positions and performance history will be cleared.")) {
                    const success = await store.resetPaperAccount();
                    if (success) {
                      alert('Paper account successfully reset to ₹100,000.');
                    } else {
                      alert('Failed to reset paper account. Please try again.');
                    }
                  }
                }}
                className="px-4 py-2 rounded-xl bg-rose-500/15 hover:bg-rose-500/25 text-rose-300 border border-rose-500/30 font-bold text-xs font-mono transition whitespace-nowrap"
              >
                Reset Paper Account (₹100,000)
              </button>
            </div>
          </div>

          {/* Auditable Account Ledger (PRD V16.0 Section 19) */}
          <div className="bg-background-card border border-slate-800 rounded-2xl p-6 shadow-sm space-y-4 font-mono text-xs">
            <div className="flex items-center justify-between border-b border-slate-800 pb-3">
              <div className="flex items-center space-x-2 text-white font-bold text-sm">
                <Database className="w-4 h-4 text-trade-accent" />
                <span>Authoritative Account Ledger</span>
              </div>
              <span className="text-slate-400 text-xs">{store.ledger.length} Ledger Records</span>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead>
                  <tr className="text-slate-500 border-b border-slate-800 pb-2 text-[11px]">
                    <th className="pb-2">Timestamp</th>
                    <th className="pb-2">Transaction Type</th>
                    <th className="pb-2">Description</th>
                    <th className="pb-2">P&L / Impact</th>
                    <th className="pb-2">Resulting Cash</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-800/60">
                  {store.ledger.map((entry) => {
                    const isCredit = entry.amount >= 0;
                    return (
                      <tr key={entry.id} className="hover:bg-slate-900/40">
                        <td className="py-2.5 text-slate-400 text-[11px]">
                          {new Date(entry.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' })}
                        </td>
                        <td className="py-2.5">
                          <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                            entry.type === 'STARTING_BALANCE' ? 'bg-sky-500/15 text-sky-300 border border-sky-500/30' :
                            entry.type === 'TRADE_PROFIT' ? 'bg-emerald-500/15 text-emerald-300 border border-emerald-500/30' :
                            entry.type === 'TRADE_LOSS' ? 'bg-rose-500/15 text-rose-300 border border-rose-500/30' :
                            'bg-slate-800 text-slate-300'
                          }`}>
                            {entry.type.replace('_', ' ')}
                          </span>
                        </td>
                        <td className="py-2.5 text-slate-300">{entry.description}</td>
                        <td className={`py-2.5 font-bold ${isCredit ? 'text-trade-green' : 'text-trade-red'}`}>
                          {isCredit ? '+' : ''}₹{entry.amount.toLocaleString('en-IN', { minimumFractionDigits: 2 })}
                        </td>
                        <td className="py-2.5 text-white font-bold">
                          ₹{entry.balance.toLocaleString('en-IN', { minimumFractionDigits: 2 })}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}



      {/* HELP & BUG REPORTS TAB */}
      {activeTab === 'help' && (
        <div className="space-y-6 animate-fadeIn">
          <div className="bg-background-card border border-slate-800 rounded-2xl p-6 shadow-sm space-y-4">
            <div className="flex items-center space-x-2 text-xs font-bold text-rose-400 uppercase tracking-wider font-mono">
              <Bug className="w-4 h-4" />
              <span>{t('bug_reportTitle')}</span>
            </div>
            <h3 className="text-xl font-bold text-white">
              Report an Issue or Suggest an Improvement
            </h3>
            <p className="text-xs text-slate-300 leading-relaxed max-w-2xl font-sans">
              Found a glitch in chart rendering, order placement, or module translations? You can report any bug directly to our development and engineering team. We capture safe diagnostic details automatically to speed up investigation.
            </p>

            <div className="pt-2">
              <div className="p-5 bg-slate-900/80 border border-slate-800 rounded-xl space-y-3 max-w-xl">
                <div className="flex items-center space-x-2 text-white font-bold text-sm">
                  <Bug className="w-4 h-4 text-rose-400" />
                  <span>Submit Bug Report</span>
                </div>
                <p className="text-xs text-slate-400">
                  Encountered an issue or glitch? Fill out our report form with steps to reproduce and an optional screenshot. Reports are sent directly to engineering.
                </p>
                <button
                  type="button"
                  onClick={openGoogleBugReportForm}
                  className="w-full sm:w-auto px-6 py-2.5 rounded-xl bg-trade-green hover:bg-emerald-500 text-slate-950 font-bold font-mono text-xs flex items-center justify-center space-x-2 transition shadow-md shadow-emerald-500/20 cursor-pointer"
                  title="Open Bug Report Form"
                  aria-label="Report a Bug"
                >
                  <Bug className="w-4 h-4" />
                  <span>Report a Bug</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
      {/* CHANGE LEVEL MODAL (PRD Section 11) */}
      {isChangeModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-fadeIn">
          <div className="relative w-full max-w-lg bg-background-card border border-slate-800 rounded-2xl shadow-2xl p-6 text-slate-100 font-sans">
            <div className="flex items-center space-x-2 text-amber-400 text-xs font-bold uppercase tracking-wider mb-2 font-mono">
              <AlertTriangle className="w-4 h-4" />
              <span>Change Trading Level</span>
            </div>

            <h3 className="text-xl font-bold text-white mb-2">Recalibrate Learning Level</h3>

            <div className="p-3.5 bg-slate-900/90 border border-slate-800 rounded-xl text-xs text-slate-300 leading-relaxed mb-4">
              "Changing your level will update your future learning recommendations. Your existing progress, trades, journal, and analytics will not be deleted."
            </div>

            {/* 4 Choices (PRD Section 11) */}
            <div className="space-y-2 mb-6 text-xs font-mono">
              {[
                { id: 'BEGINNER', label: 'Beginner — New to trading / learning basics' },
                { id: 'INTERMEDIATE', label: 'Intermediate — Chart reading and basic concepts' },
                { id: 'ADVANCED', label: 'Advanced — Technical analysis, execution & risk' },
                { id: 'I_DONT_KNOW', label: "I Don't Know My Level — Take diagnostic placement" },
              ].map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => setSelectedNewLevel(opt.id as V4LevelOption)}
                  className={`w-full p-3 rounded-xl border text-left transition flex items-center justify-between ${
                    selectedNewLevel === opt.id
                      ? 'bg-trade-accent/20 border-trade-accent text-white font-bold'
                      : 'bg-slate-900 border-slate-800 text-slate-400 hover:text-white'
                  }`}
                >
                  <span>{opt.label}</span>
                  {selectedNewLevel === opt.id && <CheckCircle2 className="w-4 h-4 text-trade-accent" />}
                </button>
              ))}
            </div>

            <div className="flex justify-end space-x-3 font-mono text-xs">
              <button
                type="button"
                onClick={() => setIsChangeModalOpen(false)}
                className="px-4 py-2.5 rounded-xl bg-slate-800 text-slate-300 hover:text-white transition"
              >
                CANCEL
              </button>
              <button
                type="button"
                onClick={handleConfirmChangeLevel}
                className="px-5 py-2.5 rounded-xl font-bold bg-trade-green hover:bg-emerald-500 text-slate-950 shadow-md transition"
              >
                CONFIRM CHANGE
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

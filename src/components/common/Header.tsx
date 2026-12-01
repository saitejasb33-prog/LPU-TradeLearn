import React from 'react';
import { 
  TrendingUp, 
  ShieldAlert, 
  LogOut, 
  Settings, 
  Layers, 
  BookOpen, 
  Crosshair, 
  LineChart, 
  FileText, 
  Bot, 
  BarChart3, 
  Award,
  Search,
  User as UserIcon,
  ChevronDown,
  Wallet,
  Sun,
  Moon,
  CloudMoon,
  Globe,
  Bug,
  Clock,
  Menu,
  X,
  Eye
} from 'lucide-react';
import { useTradeStore } from '../../store/tradeStore';
import { useAppPreferences, useTranslation } from '../../context/ThemeLanguageContext';
import { openGoogleBugReportForm } from '../../context/BugReportContext';
import { AppTheme, AppLanguage } from '../../types';
import { BrandLogo } from './BrandLogo';

interface HeaderProps {
  currentTab: string;
  setCurrentTab: (tab: string) => void;
  onOpenAuth: () => void;
  onOpenCommandPalette?: () => void;
}

export const Header: React.FC<HeaderProps> = ({ 
  currentTab, 
  setCurrentTab, 
  onOpenAuth,
  onOpenCommandPalette 
}) => {
  const store = useTradeStore();
  const user = store.user;
  const profile = store.profile;
  const { theme, language, setTheme, setLanguage } = useAppPreferences();
  const { t } = useTranslation();
  const [isAccountMenuOpen, setIsAccountMenuOpen] = React.useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = React.useState(false);
  const [trainDropdownOpen, setTrainDropdownOpen] = React.useState(false);
  const [tradeDropdownOpen, setTradeDropdownOpen] = React.useState(false);
  const [profileDropdownOpen, setProfileDropdownOpen] = React.useState(false);

  // PRD V22.0 Section 2: User level & real photo detection
  const declaredLevel = (
    profile?.experienceLevel || 
    profile?.verifiedSkillLevel || 
    profile?.selectedLevel || 
    'Beginner'
  ).toUpperCase();

  const isRealPhoto = Boolean(
    user?.avatar && 
    (user.avatar.startsWith('http://') || user.avatar.startsWith('https://') || user.avatar.startsWith('data:image'))
  );

  // Close menus on outside click
  React.useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      if (!target.closest('#account-menu-container')) {
        setIsAccountMenuOpen(false);
      }
      if (!target.closest('#train-menu-container')) {
        setTrainDropdownOpen(false);
      }
      if (!target.closest('#trade-menu-container')) {
        setTradeDropdownOpen(false);
      }
      if (!target.closest('#profile-menu-container')) {
        setProfileDropdownOpen(false);
      }
    };
    document.addEventListener('click', handleClickOutside);
    return () => document.removeEventListener('click', handleClickOutside);
  }, []);

  const isTrainActive = ['learn', 'training', 'practice'].includes(currentTab);
  const isTradeActive = ['simulator', 'markets', 'strategies', 'backtest'].includes(currentTab);
  const isProfileActive = ['profile', 'skill-profile', 'journal', 'analytics', 'coach'].includes(currentTab);

  return (
    <header className="sticky top-0 z-40 bg-background/95 backdrop-blur-md border-b border-slate-800 font-sans">
      {/* Top Utility & Disclaimer Bar */}
      <div className="bg-slate-900/90 border-b border-slate-800/80 px-3 sm:px-4 py-1.5 flex flex-wrap items-center justify-between text-xs gap-2">
        <div className="flex items-center space-x-2 text-amber-400 font-medium">
          <ShieldAlert className="w-3.5 h-3.5 flex-shrink-0" />
          <span className="tracking-wide text-[11px] sm:text-xs">{t('nav_paperOnly', 'Paper Trading Only — No Real Money Trading')}</span>
        </div>

        <div className="flex items-center space-x-3">
          {/* Quick Theme Switcher (PRD V40 Section 1, 2, 3, 4) */}
          <div className="flex items-center bg-slate-800/90 rounded-xs p-0.5 border border-slate-700/60" title="Theme Selector">
            <button
              onClick={() => setTheme('LIGHT')}
              className={`flex items-center space-x-1 px-1.5 py-0.5 rounded-xs text-[10px] font-medium transition ${
                theme === 'LIGHT' ? 'bg-amber-400 text-slate-950 font-bold' : 'text-slate-400 hover:text-slate-200'
              }`}
              title="Light Mode"
            >
              <Sun className="w-3 h-3" />
              <span className="hidden xl:inline">Light</span>
            </button>
            <button
              onClick={() => setTheme('DARK')}
              className={`flex items-center space-x-1 px-1.5 py-0.5 rounded-xs text-[10px] font-medium transition ${
                theme === 'DARK' ? 'bg-slate-700 text-white font-bold' : 'text-slate-400 hover:text-slate-200'
              }`}
              title="Dark Mode"
            >
              <Moon className="w-3 h-3" />
              <span className="hidden xl:inline">Dark</span>
            </button>
            <button
              onClick={() => setTheme('NIGHT')}
              className={`flex items-center space-x-1 px-1.5 py-0.5 rounded-xs text-[10px] font-medium transition ${
                theme === 'NIGHT' ? 'bg-indigo-600 text-white font-bold' : 'text-slate-400 hover:text-slate-200'
              }`}
              title="Night Mode"
            >
              <CloudMoon className="w-3 h-3" />
              <span className="hidden xl:inline">Night</span>
            </button>
          </div>

          {/* Quick Language Switcher (PRD V40 Section 7, 8, 9, 10) */}
          <div className="flex items-center bg-slate-800/90 rounded-xs p-0.5 border border-slate-700/60" title="Language Selector">
            <button
              onClick={() => setLanguage('EN')}
              className={`px-1.5 py-0.5 rounded-xs text-[10px] font-medium transition ${
                language === 'EN' ? 'bg-trade-green text-slate-950 font-bold' : 'text-slate-400 hover:text-slate-200'
              }`}
              title="English"
            >
              EN
            </button>
            <button
              onClick={() => setLanguage('HI')}
              className={`px-1.5 py-0.5 rounded-xs text-[10px] font-medium transition ${
                language === 'HI' ? 'bg-trade-green text-slate-950 font-bold' : 'text-slate-400 hover:text-slate-200'
              }`}
              title="हिन्दी (Hindi)"
            >
              हिन्दी
            </button>
            <button
              onClick={() => setLanguage('HINGLISH')}
              className={`px-1.5 py-0.5 rounded-xs text-[10px] font-medium transition ${
                language === 'HINGLISH' ? 'bg-trade-green text-slate-950 font-bold' : 'text-slate-400 hover:text-slate-200'
              }`}
              title="Hinglish (Hindi + English)"
            >
              Hinglish
            </button>
          </div>

          {/* Quick Bug Report Trigger (Accessible on all pages) */}
          <button
            type="button"
            onClick={openGoogleBugReportForm}
            className="flex items-center space-x-1 px-2.5 py-1 rounded-xs bg-rose-500/10 hover:bg-rose-500/20 text-rose-400 border border-rose-500/20 text-xs font-medium transition cursor-pointer"
            title="Open Bug Report Form"
            aria-label="Report a Bug"
          >
            <Bug className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Report a Bug</span>
          </button>

          {/* Virtual Account Balance Header Badge (Tabular Font) */}
          {profile?.paperAccountCreated && (
            <div 
              onClick={() => setCurrentTab('simulator')}
              className="flex items-center space-x-2 font-mono tabular-nums px-2.5 py-1 rounded-xs bg-slate-800/80 border border-slate-700/60 cursor-pointer hover:border-trade-green/50 transition"
              title="Click to view Paper Trading Terminal"
            >
              <Wallet className="w-3.5 h-3.5 text-trade-green flex-shrink-0" />
              <span className="text-[10px] text-slate-400 uppercase hidden md:inline">Paper:</span>
              <span className="text-white font-bold text-xs">
                ₹{store.paperAccount.portfolioValue.toLocaleString('en-IN', { minimumFractionDigits: 2 })}
              </span>
            </div>
          )}
        </div>
      </div>

      {/* Main Header Bar */}
      <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-13">
          {/* Left: Logo & Core Navigation Groups */}
          <div className="flex items-center space-x-3 sm:space-x-5">
            {/* Logo */}
            <div 
              onClick={() => setCurrentTab('dashboard')} 
              className="cursor-pointer group flex items-center"
            >
              <BrandLogo size="sm" />
            </div>

            {/* Desktop Navigation Groups (Kite / TradingView Density) */}
            {/* Desktop Navigation */}
            {user && (
              <nav className="hidden lg:flex items-center space-x-1.5 text-xs">
                {/* 1. Dashboard */}
                <button
                  onClick={() => setCurrentTab('dashboard')}
                  className={`flex items-center space-x-1.5 px-3 py-1.5 rounded-lg font-medium transition-all ${
                    currentTab === 'dashboard'
                      ? 'bg-slate-800 text-white font-semibold shadow-sm border border-slate-700/80'
                      : 'text-slate-400 hover:text-white hover:bg-slate-800/60'
                  }`}
                >
                  <BarChart3 className="w-3.5 h-3.5" />
                  <span>Dashboard</span>
                </button>

                {/* 2. Learn Dropdown */}
                <div className="relative" id="train-menu-container">
                  <button
                    onClick={() => setTrainDropdownOpen(!trainDropdownOpen)}
                    className={`flex items-center space-x-1.5 px-3 py-1.5 rounded-lg font-medium transition-all ${
                      isTrainActive
                        ? 'bg-slate-800 text-white font-semibold shadow-sm border border-slate-700/80'
                        : 'text-slate-400 hover:text-white hover:bg-slate-800/60'
                    }`}
                  >
                    <BookOpen className="w-3.5 h-3.5 text-emerald-400" />
                    <span>Learn</span>
                    <ChevronDown className="w-3 h-3 text-slate-500" />
                  </button>

                  {trainDropdownOpen && (
                    <div className="absolute left-0 mt-1.5 w-56 bg-slate-900 border border-slate-800 rounded-xl shadow-2xl p-1.5 z-50 space-y-0.5 animate-fadeIn">
                      <button
                        onClick={() => { setCurrentTab('learn'); setTrainDropdownOpen(false); }}
                        className="w-full text-left px-3 py-2 rounded-lg flex items-center space-x-2.5 text-xs text-slate-300 hover:bg-slate-800 hover:text-white transition"
                      >
                        <BookOpen className="w-4 h-4 text-emerald-400 flex-shrink-0" />
                        <div>
                          <div className="font-semibold text-white">Curriculum Modules</div>
                          <div className="text-[10px] text-slate-400">16 structured lessons & mastery</div>
                        </div>
                      </button>

                      <button
                        onClick={() => { setCurrentTab('training'); setTrainDropdownOpen(false); }}
                        className="w-full text-left px-3 py-2 rounded-lg flex items-center space-x-2.5 text-xs text-slate-300 hover:bg-slate-800 hover:text-white transition"
                      >
                        <Eye className="w-4 h-4 text-purple-400 flex-shrink-0" />
                        <div>
                          <div className="font-semibold text-white">Chart Training Arena</div>
                          <div className="text-[10px] text-slate-400">Hidden-future candle challenges</div>
                        </div>
                      </button>

                      <button
                        onClick={() => { store.setDailyDrillModalOpen(true); setTrainDropdownOpen(false); }}
                        className="w-full text-left px-3 py-2 rounded-lg flex items-center space-x-2.5 text-xs text-slate-300 hover:bg-slate-800 hover:text-white transition"
                      >
                        <Crosshair className="w-4 h-4 text-amber-400 flex-shrink-0" />
                        <div>
                          <div className="font-semibold text-white">Daily Focus Drill</div>
                          <div className="text-[10px] text-slate-400">Targeted deliberate practice</div>
                        </div>
                      </button>

                      <button
                        onClick={() => { setCurrentTab('practice'); setTrainDropdownOpen(false); }}
                        className="w-full text-left px-3 py-2 rounded-lg flex items-center space-x-2.5 text-xs text-slate-300 hover:bg-slate-800 hover:text-white transition"
                      >
                        <TrendingUp className="w-4 h-4 text-sky-400 flex-shrink-0" />
                        <div>
                          <div className="font-semibold text-white">Live Simulation Practice</div>
                          <div className="text-[10px] text-slate-400">Simulated order flow training</div>
                        </div>
                      </button>
                    </div>
                  )}
                </div>

                {/* 3. Trade Dropdown */}
                <div className="relative" id="trade-menu-container">
                  <button
                    onClick={() => setTradeDropdownOpen(!tradeDropdownOpen)}
                    className={`flex items-center space-x-1.5 px-3 py-1.5 rounded-lg font-medium transition-all ${
                      isTradeActive
                        ? 'bg-slate-800 text-white font-semibold shadow-sm border border-slate-700/80'
                        : 'text-slate-400 hover:text-white hover:bg-slate-800/60'
                    }`}
                  >
                    <TrendingUp className="w-3.5 h-3.5 text-emerald-400" />
                    <span>Trade</span>
                    <ChevronDown className="w-3 h-3 text-slate-500" />
                  </button>

                  {tradeDropdownOpen && (
                    <div className="absolute left-0 mt-1.5 w-56 bg-slate-900 border border-slate-800 rounded-xl shadow-2xl p-1.5 z-50 space-y-0.5 animate-fadeIn">
                      <button
                        onClick={() => { setCurrentTab('simulator'); setTradeDropdownOpen(false); }}
                        className="w-full text-left px-3 py-2 rounded-lg flex items-center space-x-2.5 text-xs text-slate-300 hover:bg-slate-800 hover:text-white transition"
                      >
                        <TrendingUp className="w-4 h-4 text-emerald-400 flex-shrink-0" />
                        <div>
                          <div className="font-semibold text-white">Paper Trading Terminal</div>
                          <div className="text-[10px] text-slate-400">Pro charts, depth & order tickets</div>
                        </div>
                      </button>

                      <button
                        onClick={() => { setCurrentTab('markets'); setTradeDropdownOpen(false); }}
                        className="w-full text-left px-3 py-2 rounded-lg flex items-center space-x-2.5 text-xs text-slate-300 hover:bg-slate-800 hover:text-white transition"
                      >
                        <Layers className="w-4 h-4 text-sky-400 flex-shrink-0" />
                        <div>
                          <div className="font-semibold text-white">Markets & Watchlist</div>
                          <div className="text-[10px] text-slate-400">NSE & BSE instrument scanner</div>
                        </div>
                      </button>

                      <button
                        onClick={() => { setCurrentTab('strategies'); setTradeDropdownOpen(false); }}
                        className="w-full text-left px-3 py-2 rounded-lg flex items-center space-x-2.5 text-xs text-slate-300 hover:bg-slate-800 hover:text-white transition"
                      >
                        <FileText className="w-4 h-4 text-purple-400 flex-shrink-0" />
                        <div>
                          <div className="font-semibold text-white">Strategy Builder</div>
                          <div className="text-[10px] text-slate-400">8-element rule system</div>
                        </div>
                      </button>

                      <button
                        onClick={() => { setCurrentTab('backtest'); setTradeDropdownOpen(false); }}
                        className="w-full text-left px-3 py-2 rounded-lg flex items-center space-x-2.5 text-xs text-slate-300 hover:bg-slate-800 hover:text-white transition"
                      >
                        <LineChart className="w-4 h-4 text-amber-400 flex-shrink-0" />
                        <div>
                          <div className="font-semibold text-white">Backtest Engine</div>
                          <div className="text-[10px] text-slate-400">Historical performance validation</div>
                        </div>
                      </button>
                    </div>
                  )}
                </div>

                {/* 4. Blog Direct Navigation */}
                <button
                  onClick={() => {
                    window.history.pushState({ publicRoute: '/blog' }, '', '/blog');
                    window.dispatchEvent(new Event('popstate'));
                  }}
                  className="flex items-center space-x-1.5 px-3 py-1.5 rounded-lg font-medium text-slate-400 hover:text-white hover:bg-slate-800/60 transition-all"
                >
                  <FileText className="w-3.5 h-3.5 text-emerald-400" />
                  <span>Blog</span>
                </button>

                {/* 5. Profile Dropdown */}
                <div className="relative" id="profile-menu-container">
                  <button
                    onClick={() => setProfileDropdownOpen(!profileDropdownOpen)}
                    className={`flex items-center space-x-1.5 px-3 py-1.5 rounded-lg font-medium transition-all ${
                      isProfileActive
                        ? 'bg-slate-800 text-white font-semibold shadow-sm border border-slate-700/80'
                        : 'text-slate-400 hover:text-white hover:bg-slate-800/60'
                    }`}
                  >
                    <UserIcon className="w-3.5 h-3.5 text-slate-400" />
                    <span>Profile</span>
                    <ChevronDown className="w-3 h-3 text-slate-500" />
                  </button>

                  {profileDropdownOpen && (
                    <div className="absolute left-0 mt-1.5 w-56 bg-slate-900 border border-slate-800 rounded-xl shadow-2xl p-1.5 z-50 space-y-0.5 animate-fadeIn">
                      <button
                        onClick={() => { setCurrentTab('profile'); setProfileDropdownOpen(false); }}
                        className="w-full text-left px-3 py-2 rounded-lg flex items-center space-x-2.5 text-xs text-slate-300 hover:bg-slate-800 hover:text-white transition"
                      >
                        <Settings className="w-4 h-4 text-slate-400 flex-shrink-0" />
                        <div>
                          <div className="font-semibold text-white">Trader Profile</div>
                          <div className="text-[10px] text-slate-400">Account, level & preferences</div>
                        </div>
                      </button>

                      <button
                        onClick={() => { setCurrentTab('skill-profile'); setProfileDropdownOpen(false); }}
                        className="w-full text-left px-3 py-2 rounded-lg flex items-center space-x-2.5 text-xs text-slate-300 hover:bg-slate-800 hover:text-white transition"
                      >
                        <Award className="w-4 h-4 text-amber-400 flex-shrink-0" />
                        <div>
                          <div className="font-semibold text-white">Skill Matrix</div>
                          <div className="text-[10px] text-slate-400">Process & discipline matrix</div>
                        </div>
                      </button>

                      <button
                        onClick={() => { setCurrentTab('journal'); setProfileDropdownOpen(false); }}
                        className="w-full text-left px-3 py-2 rounded-lg flex items-center space-x-2.5 text-xs text-slate-300 hover:bg-slate-800 hover:text-white transition"
                      >
                        <FileText className="w-4 h-4 text-sky-400 flex-shrink-0" />
                        <div>
                          <div className="font-semibold text-white">Trade Journal</div>
                          <div className="text-[10px] text-slate-400">Execution reflection & notes</div>
                        </div>
                      </button>

                      <button
                        onClick={() => { setCurrentTab('analytics'); setProfileDropdownOpen(false); }}
                        className="w-full text-left px-3 py-2 rounded-lg flex items-center space-x-2.5 text-xs text-slate-300 hover:bg-slate-800 hover:text-white transition"
                      >
                        <BarChart3 className="w-4 h-4 text-emerald-400 flex-shrink-0" />
                        <div>
                          <div className="font-semibold text-white">Performance Analytics</div>
                          <div className="text-[10px] text-slate-400">Expectancy & SQN metrics</div>
                        </div>
                      </button>

                      <button
                        onClick={() => { setCurrentTab('coach'); setProfileDropdownOpen(false); }}
                        className="w-full text-left px-3 py-2 rounded-lg flex items-center space-x-2.5 text-xs text-slate-300 hover:bg-slate-800 hover:text-white transition"
                      >
                        <Bot className="w-4 h-4 text-purple-400 flex-shrink-0" />
                        <div>
                          <div className="font-semibold text-white">AI Coach</div>
                          <div className="text-[10px] text-slate-400">Personalized trading mentor</div>
                        </div>
                      </button>
                    </div>
                  )}
                </div>
              </nav>
            )}
          </div>

          {/* Right: Command Palette Trigger, User Menu & Mobile Trigger */}
          <div className="flex items-center space-x-2 sm:space-x-3">
            {/* Search Trigger */}
            {user && (
              <button
                type="button"
                onClick={onOpenCommandPalette}
                className="flex items-center space-x-2 px-2.5 sm:px-3 py-1.5 rounded-xs bg-slate-900 border border-slate-800 text-slate-300 hover:text-white hover:border-slate-700 text-xs transition cursor-pointer min-h-[36px]"
                aria-label="Search"
                title="Search"
              >
                <Search className="w-3.5 h-3.5 text-slate-400" />
                <span className="hidden sm:inline text-xs font-medium">Search</span>
              </button>
            )}
            {user ? (
              <div className="relative" id="account-menu-container">
                <button
                  onClick={() => setIsAccountMenuOpen(!isAccountMenuOpen)}
                  className="flex items-center space-x-2 px-2 sm:px-2.5 py-1.5 rounded-xs bg-slate-900/90 hover:bg-slate-800 border border-slate-750 text-xs transition group"
                  aria-label="User account menu"
                >
                  {/* PRD V22.0 Section 2, 5 & 7: Small Circular Profile Icon (approx 28-36px, rounded-full) */}
                  <div className="w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-slate-800 border border-slate-700 flex items-center justify-center flex-shrink-0 overflow-hidden text-slate-300 group-hover:border-slate-600 transition">
                    {isRealPhoto ? (
                      <img 
                        src={user.avatar} 
                        alt={user.name} 
                        className="w-full h-full rounded-full object-cover" 
                        onError={(e) => {
                          (e.target as HTMLElement).style.display = 'none';
                        }}
                      />
                    ) : (
                      <UserIcon className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-slate-300" />
                    )}
                  </div>

                  {/* PRD V22.0 Section 9: Username text outside the avatar */}
                  <span className="hidden sm:inline text-slate-200 font-semibold text-xs tracking-tight">
                    {user.name}
                  </span>

                  {/* PRD V22.0 Section 2: Skill Level Badge [ BEGINNER ] */}
                  <span className="hidden md:inline-flex items-center px-1.5 py-0.5 rounded-xs text-[10px] font-mono font-bold bg-slate-800 text-slate-300 border border-slate-700 tracking-wider uppercase">
                    {declaredLevel}
                  </span>

                  {/* Chevron indicator */}
                  <ChevronDown className={`w-3.5 h-3.5 text-slate-400 transition-transform ${isAccountMenuOpen ? 'rotate-180' : ''}`} />
                </button>

                {/* Dropdown Menu (PRD V22.0 Section 10) */}
                {isAccountMenuOpen && (
                  <div className="absolute right-0 mt-2 w-64 bg-background-card border border-slate-800 rounded-sm p-3 text-xs font-sans z-50 animate-fadeIn">
                    {/* User Info Header with small circular profile icon, name, level, email */}
                    <div className="flex items-center space-x-3 p-2 border-b border-slate-800/80 pb-3 mb-2">
                      <div className="w-10 h-10 rounded-full bg-slate-800 border border-slate-700 flex items-center justify-center flex-shrink-0 overflow-hidden text-slate-300">
                        {isRealPhoto ? (
                          <img 
                            src={user.avatar} 
                            alt={user.name} 
                            className="w-full h-full rounded-full object-cover" 
                            onError={(e) => {
                              (e.target as HTMLElement).style.display = 'none';
                            }}
                          />
                        ) : (
                          <UserIcon className="w-5 h-5 text-slate-300" />
                        )}
                      </div>
                      <div className="min-w-0 flex-1">
                        <div className="font-bold text-white truncate text-sm">{user.name}</div>
                        <div className="flex items-center space-x-1.5 mt-0.5 mb-0.5">
                          <span className="inline-flex items-center px-1.5 py-0.2 rounded text-[9px] font-mono font-bold bg-trade-accent/15 text-trade-accent border border-trade-accent/30 tracking-wider">
                            {declaredLevel}
                          </span>
                          {user.authProvider === 'google' && (
                            <span className="inline-flex items-center px-1.5 py-0.2 rounded text-[9px] font-mono bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                              Google Account
                            </span>
                          )}
                        </div>
                        <div className="text-slate-400 truncate text-[11px] font-mono">{user.email}</div>
                      </div>
                    </div>

                    {/* Navigation Items (PRD Section 10) */}
                    <div className="space-y-1 font-medium">
                      <button
                        onClick={() => {
                          setCurrentTab('profile');
                          setIsAccountMenuOpen(false);
                        }}
                        className="w-full flex items-center space-x-2.5 px-3 py-2 rounded-xs text-slate-300 hover:text-white hover:bg-slate-800/70 transition text-left"
                      >
                        <UserIcon className="w-4 h-4 text-slate-300" />
                        <span>{t('nav_traderProfile')}</span>
                      </button>

                      <button
                        onClick={() => {
                          setCurrentTab('profile');
                          setIsAccountMenuOpen(false);
                        }}
                        className="w-full flex items-center space-x-2.5 px-3 py-2 rounded-xs text-slate-300 hover:text-white hover:bg-slate-800/70 transition text-left"
                      >
                        <Settings className="w-4 h-4 text-purple-400" />
                        <span>{t('nav_settings')}</span>
                      </button>

                      <button
                        onClick={() => {
                          setCurrentTab('learn');
                          setIsAccountMenuOpen(false);
                        }}
                        className="w-full flex items-center space-x-2.5 px-3 py-2 rounded-xs text-slate-300 hover:text-white hover:bg-slate-800/70 transition text-left"
                      >
                        <BookOpen className="w-4 h-4 text-emerald-400" />
                        <span>{t('nav_learn')}</span>
                      </button>

                      <button
                        onClick={() => {
                          setCurrentTab('simulator');
                          setIsAccountMenuOpen(false);
                        }}
                        className="w-full flex items-center space-x-2.5 px-3 py-2 rounded-xs text-slate-300 hover:text-white hover:bg-slate-800/70 transition text-left"
                      >
                        <Wallet className="w-4 h-4 text-amber-400" />
                        <span>{t('dashboard_paperBalance')}</span>
                      </button>

                      {/* Bug Reporting Options in User Menu */}
                      <button
                        type="button"
                        onClick={() => {
                          setIsAccountMenuOpen(false);
                          openGoogleBugReportForm();
                        }}
                        className="w-full flex items-center space-x-2.5 px-3 py-2 rounded-xs text-rose-400 hover:text-rose-300 hover:bg-rose-500/10 transition text-left text-xs font-medium cursor-pointer"
                        title="Open Bug Report Form"
                        aria-label="Report a Bug"
                      >
                        <Bug className="w-4 h-4" />
                        <span>Report a Bug</span>
                      </button>
                    </div>

                    {/* Quick Appearance & Language Selector in Dropdown */}
                    <div className="border-t border-slate-800/80 pt-2.5 mt-2 space-y-2 px-1">
                      <div className="flex items-center justify-between text-[11px] text-slate-400">
                        <span>{t('settings_appearance')}:</span>
                        <div className="flex items-center space-x-1">
                          <button
                            onClick={() => setTheme('LIGHT')}
                            className={`px-1.5 py-0.5 rounded-xs text-[10px] ${theme === 'LIGHT' ? 'bg-amber-400 text-slate-950 font-bold' : 'text-slate-400 hover:text-white'}`}
                          >
                            Light
                          </button>
                          <button
                            onClick={() => setTheme('DARK')}
                            className={`px-1.5 py-0.5 rounded-xs text-[10px] ${theme === 'DARK' ? 'bg-slate-700 text-white font-bold' : 'text-slate-400 hover:text-white'}`}
                          >
                            Dark
                          </button>
                          <button
                            onClick={() => setTheme('NIGHT')}
                            className={`px-1.5 py-0.5 rounded-xs text-[10px] ${theme === 'NIGHT' ? 'bg-indigo-600 text-white font-bold' : 'text-slate-400 hover:text-white'}`}
                          >
                            Night
                          </button>
                        </div>
                      </div>

                      <div className="flex items-center justify-between text-[11px] text-slate-400">
                        <span>{t('settings_language')}:</span>
                        <div className="flex items-center space-x-1">
                          <button
                            onClick={() => setLanguage('EN')}
                            className={`px-1.5 py-0.5 rounded-xs text-[10px] ${language === 'EN' ? 'bg-trade-green text-slate-950 font-bold' : 'text-slate-400 hover:text-white'}`}
                          >
                            EN
                          </button>
                          <button
                            onClick={() => setLanguage('HI')}
                            className={`px-1.5 py-0.5 rounded-xs text-[10px] ${language === 'HI' ? 'bg-trade-green text-slate-950 font-bold' : 'text-slate-400 hover:text-white'}`}
                          >
                            हिन्दी
                          </button>
                          <button
                            onClick={() => setLanguage('HINGLISH')}
                            className={`px-1.5 py-0.5 rounded-xs text-[10px] ${language === 'HINGLISH' ? 'bg-trade-green text-slate-950 font-bold' : 'text-slate-400 hover:text-white'}`}
                          >
                            Hinglish
                          </button>
                        </div>
                      </div>
                    </div>

                    {/* Divider & Logout */}
                    <div className="border-t border-slate-800/80 pt-2 mt-2">
                      <button
                        onClick={() => {
                          setIsAccountMenuOpen(false);
                          store.logout();
                        }}
                        className="w-full flex items-center space-x-2.5 px-3 py-2 rounded-xs text-rose-400 hover:bg-rose-500/10 transition text-left font-semibold"
                      >
                        <LogOut className="w-4 h-4" />
                        <span>{t('nav_signOut')}</span>
                      </button>
                    </div>
                  </div>
                )}
              </div>
            ) : (
              <div className="flex items-center space-x-2">
                <button
                  onClick={onOpenAuth}
                  className="px-3.5 py-1.5 rounded-xs text-xs font-medium text-slate-300 hover:text-white hover:bg-slate-800 transition btn-terminal"
                >
                  {t('auth_login', 'Login')}
                </button>
                <button
                  onClick={onOpenAuth}
                  className="px-3.5 py-1.5 rounded-xs text-xs font-semibold bg-trade-green hover:bg-emerald-500 text-slate-950 transition btn-terminal"
                >
                  {t('auth_signup', 'Get Started')}
                </button>
              </div>
            )}

            {/* Mobile Hamburger Navigation Button */}
            {user && (
              <button
                type="button"
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                className="md:hidden p-2 rounded-xs bg-slate-900 border border-slate-800 text-slate-300 hover:text-white transition flex items-center justify-center cursor-pointer btn-terminal"
                aria-label="Toggle mobile menu"
                title="Navigation Menu"
              >
                {isMobileMenuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
              </button>
            )}
          </div>
        </div>

        {/* Mobile Navigation Drawer */}
        {user && isMobileMenuOpen && (
          <div className="md:hidden border-t border-slate-800 bg-slate-950/98 backdrop-blur-xl px-3 py-3 animate-fadeIn">
            <div className="grid grid-cols-2 gap-2 text-xs font-medium font-sans">
              {[
                { id: 'dashboard', label: 'Dashboard', icon: BarChart3 },
                { id: 'learn', label: 'Learn Curriculum', icon: BookOpen },
                { id: 'simulator', label: 'Paper Terminal', icon: TrendingUp },
                { id: 'training', label: 'Chart Training', icon: Eye },
                { id: 'markets', label: 'Markets Watchlist', icon: LineChart },
                { id: 'blog', label: 'Educational Blog', icon: FileText, isPublic: true },
                { id: 'journal', label: 'Trade Journal', icon: FileText },
                { id: 'skill-profile', label: 'Skill Matrix', icon: Award },
                { id: 'coach', label: 'AI Coach', icon: Bot },
                { id: 'profile', label: 'Profile & Settings', icon: Settings },
              ].map(item => {
                const Icon = item.icon;
                const isActive = currentTab === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => {
                      setIsMobileMenuOpen(false);
                      if (item.isPublic && item.id === 'blog') {
                        window.history.pushState({ publicRoute: '/blog' }, '', '/blog');
                        window.dispatchEvent(new Event('popstate'));
                      } else {
                        setCurrentTab(item.id);
                      }
                    }}
                    className={`flex items-center space-x-2.5 px-3 py-2.5 rounded-lg text-left transition ${
                      isActive
                        ? 'bg-emerald-500/15 text-emerald-400 font-semibold border border-emerald-500/30'
                        : 'text-slate-300 hover:text-white hover:bg-slate-900 border border-transparent'
                    }`}
                  >
                    <Icon className={`w-4 h-4 flex-shrink-0 ${isActive ? 'text-emerald-400' : 'text-slate-400'}`} />
                    <span className="truncate">{item.label}</span>
                  </button>
                );
              })}
            </div>
          </div>
        )}
      </div>
    </header>
  );
};

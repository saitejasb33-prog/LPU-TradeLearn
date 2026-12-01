import React, { useState, useEffect } from 'react';
import { useTradeStore } from './store/tradeStore';
import { Header } from './components/common/Header';
import { MobileBottomNav } from './components/common/MobileBottomNav';
import { LandingPage } from './components/landing/LandingPage';
import { BrandLogo } from './components/common/BrandLogo';
import { AuthModal } from './components/auth/AuthModal';
import { QuickGuideModal } from './components/onboarding/QuickGuideModal';
import { ExperienceLevelView } from './components/onboarding/ExperienceLevelView';
import { DiagnosticView } from './components/onboarding/DiagnosticView';
import { DiagnosticResultView } from './components/onboarding/DiagnosticResultView';
import { DashboardView } from './components/dashboard/DashboardView';
import { MarketsView } from './components/markets/MarketsView';
import { PaperTradingTerminal } from './components/terminal/PaperTradingTerminal';
import { LiveTradingPracticeView } from './components/practice/LiveTradingPracticeView';
import { LearningView } from './components/learn/LearningView';
import { JournalView } from './components/journal/JournalView';
import { AICoachView } from './components/aicoach/AICoachView';
import { ProfileSettingsView } from './components/profile/ProfileSettingsView';
import { StrategiesView } from './components/strategies/StrategiesView';
import { BacktestView } from './components/backtest/BacktestView';
import { AnalyticsView } from './components/analytics/AnalyticsView';
import { ChartsView } from './components/charts/ChartsView';
import { DisclaimerBanner } from './components/common/DisclaimerBanner';
import { GlobalErrorBoundary } from './components/common/ErrorBoundary';
import { AuthLoadingScreen } from './components/auth/AuthLoadingScreen';
import { ChartTrainingView } from './components/training/ChartTrainingView';
import { TraderProfileView } from './components/profile/TraderProfileView';
import { DailyDrillModal } from './components/training/DailyDrillModal';
import { PostTradeReviewModal } from './components/terminal/PostTradeReviewModal';
import { BugReportModal } from './components/bug-report/BugReportModal';
import { PublicEducationLayout } from './components/public/PublicEducationLayout';
import { BlogLayout } from './components/blog/BlogLayout';
import { AdSenseManager } from './components/adsense/AdSenseManager';
import { CommandPalette } from './components/common/CommandPalette';
import { PublicMarketsView } from './components/public/PublicMarketsView';
import { PublicDashboardView } from './components/public/PublicDashboardView';
import { SignupPage } from './components/auth/SignupPage';
import { LoginPage } from './components/auth/LoginPage';
import { ForgotPasswordPage } from './components/auth/ForgotPasswordPage';
import { TermsPage } from './components/public/TermsPage';
import { PrivacyPage } from './components/public/PrivacyPage';
import { signInWithGoogleOAuth } from './services/supabaseAuthService';
import { useResponsiveTerminal } from './hooks/useResponsiveTerminal';
import { AlertTriangle, RefreshCw, LogIn } from 'lucide-react';

export function App() {
  const store = useTradeStore();
  const user = store.user;
  const profile = store.profile;
  const authState = store.authState;
  const { isMobile, isLandscapePhone } = useResponsiveTerminal();

  // Active navigation tab & history routing
  const VALID_TABS = [
    'dashboard',
    'training',
    'skill-profile',
    'markets',
    'simulator',
    'practice',
    'charts',
    'learn',
    'strategies',
    'backtest',
    'journal',
    'analytics',
    'coach',
    'profile'
  ];

  const [currentTab, setCurrentTab] = useState<string>(() => {
    if (typeof window !== 'undefined') {
      const pathname = window.location.pathname.toLowerCase();
      if (pathname === '/trading') return 'simulator';
      const hash = window.location.hash.replace('#', '').split('?')[0].split('&')[0].toLowerCase();
      if (hash === 'trading') return 'simulator';
      if (hash && VALID_TABS.includes(hash)) {
        return hash;
      }
    }
    return 'dashboard';
  });
  const [activeSymbol, setActiveSymbol] = useState<string>('NIFTY 50');

  // Navigation with history synchronization (PRD V40 & V50)
  const handleNavigate = React.useCallback((tab: string, replace: boolean = false) => {
    const targetTab = tab === 'trading' ? 'simulator' : tab;
    if (!VALID_TABS.includes(targetTab)) return;
    setCurrentTab(targetTab);
    const targetHash = `#${targetTab}`;
    if (window.location.hash !== targetHash) {
      if (replace) {
        window.history.replaceState({ tab: targetTab }, '', targetHash);
      } else {
        window.history.pushState({ tab: targetTab }, '', targetHash);
      }
    }
  }, []);

  // Modal controls
  const [isAuthOpen, setIsAuthOpen] = useState<boolean>(false);
  const [authInitialMode, setAuthInitialMode] = useState<'login' | 'signup'>('login');
  const [isShowingDiagnosticResult, setIsShowingDiagnosticResult] = useState<boolean>(false);
  const [isCommandPaletteOpen, setIsCommandPaletteOpen] = useState<boolean>(false);

  // Global keyboard shortcut: Ctrl+K / Cmd+K to toggle Command Palette
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setIsCommandPaletteOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  // Push modal history entry when any modal opens so browser Back closes the modal first
  useEffect(() => {
    const isAnyModalOpen = Boolean(
      store.isDailyDrillModalOpen || 
      isAuthOpen || 
      store.isPostTradeReviewModalOpen || 
      store.isQuickGuideModalOpen ||
      isCommandPaletteOpen
    );

    if (isAnyModalOpen) {
      if (!window.history.state?.modal) {
        window.history.pushState({ modal: true, tab: currentTab }, '', window.location.hash);
      }
    } else {
      if (window.history.state?.modal) {
        window.history.replaceState({ tab: currentTab }, '', window.location.hash);
      }
    }
  }, [
    store.isDailyDrillModalOpen, 
    isAuthOpen, 
    store.isPostTradeReviewModalOpen, 
    store.isQuickGuideModalOpen,
    isCommandPaletteOpen,
    currentTab
  ]);

  // Browser back button handler: close Search modal if open without reloading or navigating away
  useEffect(() => {
    const handlePopState = () => {
      if (isCommandPaletteOpen) {
        setIsCommandPaletteOpen(false);
      }
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, [isCommandPaletteOpen]);

  // Public Educational Routes (AdSense Publisher Content & Educational Tools)
  const [publicRoute, setPublicRoute] = useState<string | null>(() => {
    if (typeof window !== 'undefined') {
      const pathname = window.location.pathname.toLowerCase();
      if (
        pathname.startsWith('/learn') ||
        pathname.startsWith('/blog') ||
        pathname === '/about' ||
        pathname === '/faq' ||
        pathname === '/contact' ||
        pathname === '/chart-training-guide' ||
        pathname === '/paper-trading-guide' ||
        pathname === '/calculators' ||
        pathname === '/glossary' ||
        pathname === '/trading-checklist' ||
        pathname === '/checklist' ||
        pathname === '/quizzes' ||
        pathname === '/guides' ||
        pathname === '/signup' ||
        pathname === '/login' ||
        pathname === '/forgot-password' ||
        pathname === '/terms' ||
        pathname === '/privacy'
      ) {
        return pathname;
      }
      const hash = window.location.hash.toLowerCase();
      if (
        hash.startsWith('#learn') ||
        hash.startsWith('#blog') ||
        hash === '#about' ||
        hash === '#faq' ||
        hash === '#contact' ||
        hash === '#chart-training-guide' ||
        hash === '#paper-trading-guide' ||
        hash === '#calculators' ||
        hash === '#glossary' ||
        hash === '#trading-checklist' ||
        hash === '#checklist' ||
        hash === '#quizzes' ||
        hash === '#guides' ||
        hash === '#signup' ||
        hash === '#login' ||
        hash === '#forgot-password' ||
        hash === '#terms' ||
        hash === '#privacy'
      ) {
        return hash.replace('#', '/');
      }
    }
    return null;
  });

  const handlePublicNavigate = React.useCallback((route: string) => {
    if (route.startsWith('/training')) {
      setPublicRoute(null);
      handleNavigate('training');
      if (route.includes('#')) {
        const scenarioPart = route.split('#')[1];
        window.location.hash = `#training?scenario=${scenarioPart}`;
      }
      return;
    }
    const clean = route.startsWith('/') ? route : `/${route}`;
    setPublicRoute(clean);
    if (window.location.pathname !== clean) {
      window.history.pushState({ publicRoute: clean }, '', clean);
    }
  }, [handleNavigate]);

  const handleOpenApp = React.useCallback(() => {
    setPublicRoute(null);
    if (window.location.pathname !== '/') {
      window.history.pushState({}, '', '/#dashboard');
    }
    if (authState === 'UNAUTHENTICATED' || !user) {
      setAuthInitialMode('signup');
      setIsAuthOpen(true);
    } else {
      handleNavigate('dashboard', true);
    }
  }, [authState, user, handleNavigate]);

  // Synchronize browser back/forward and Android Back button (PRD V50: BACK != LOGOUT != EXIT)
  useEffect(() => {
    // Initial history state alignment
    const currentHash = window.location.hash.replace('#', '').split('?')[0].split('&')[0].toLowerCase();
    if (!currentHash || !VALID_TABS.includes(currentHash)) {
      window.history.replaceState({ tab: currentTab }, '', `#${currentTab}`);
    }

    const handlePopState = (e: PopStateEvent) => {
      // Priority 0: Handle public educational routes
      const pathname = window.location.pathname.toLowerCase();

      // If already authenticated, never return to signup or login pages
      if ((pathname === '/signup' || pathname === '/login') && (store.authState === 'AUTHENTICATED' || store.user)) {
        setPublicRoute(null);
        window.history.replaceState({ tab: 'dashboard' }, '', '/#dashboard');
        return;
      }

      if (
        pathname.startsWith('/learn') ||
        pathname.startsWith('/blog') ||
        pathname === '/about' ||
        pathname === '/faq' ||
        pathname === '/contact' ||
        pathname === '/chart-training-guide' ||
        pathname === '/paper-trading-guide' ||
        pathname === '/calculators' ||
        pathname === '/glossary' ||
        pathname === '/trading-checklist' ||
        pathname === '/checklist' ||
        pathname === '/quizzes' ||
        pathname === '/guides' ||
        pathname === '/signup' ||
        pathname === '/login' ||
        pathname === '/forgot-password' ||
        pathname === '/terms' ||
        pathname === '/privacy'
      ) {
        setPublicRoute(pathname);
        return;
      } else {
        setPublicRoute(null);
      }

      // Priority 1: If any modal is active, close the modal first without leaving the page or tab
      if (store.isDailyDrillModalOpen) {
        store.setDailyDrillModalOpen(false);
        return;
      }
      if (store.isPostTradeReviewModalOpen) {
        store.setPostTradeReviewModalOpen(false);
        return;
      }
      if (store.isQuickGuideModalOpen) {
        store.setQuickGuideModalOpen(false);
        return;
      }
      if (isAuthOpen) {
        setIsAuthOpen(false);
        return;
      }

      // Priority 2: Synchronize active tab from popped state or hash
      const rawStateTab = e.state?.tab;
      const stateTab = rawStateTab === 'trading' ? 'simulator' : rawStateTab;
      const rawHashTab = window.location.hash.replace('#', '').split('?')[0].split('&')[0].toLowerCase();
      const hashTab = rawHashTab === 'trading' ? 'simulator' : rawHashTab;
      const nextTab = (stateTab && VALID_TABS.includes(stateTab))
        ? stateTab
        : (hashTab && VALID_TABS.includes(hashTab))
          ? hashTab
          : 'dashboard';

      setCurrentTab(nextTab);
      // BACK NEVER LOGS OUT OR CLEARS SESSION
    };

    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, [
    store.isDailyDrillModalOpen, 
    store.isPostTradeReviewModalOpen, 
    store.isQuickGuideModalOpen, 
    isAuthOpen, 
    currentTab
  ]);

  // V48 Authoritative Onboarding Guard
  // Level-selection ONLY appears for confirmed new users — users whose profile did not
  // exist in Supabase before this login (store.isConfirmedNewUser = true).
  //
  // NEVER use field values (onboarding_completed, experience_level) to gate this.
  // A returning user may legitimately have experience_level = NULL (legacy account)
  // or onboarding_completed = false (interrupted session). They are still RETURNING
  // users and MUST go directly to the dashboard without seeing the level screen again.
  //
  // Section 10: Level screen condition: isConfirmedNewUser === true
  // ONLY render when an explicit signup provisioning result says is_new_user === true.
  // NOT !experienceLevel, NOT !onboardingCompleted, NOT created_at, NOT last_login.
  const isLevelSelectionRequired = Boolean(store.isConfirmedNewUser);

  // V50: If authentication returned with an authoritative error (e.g. Account Not Found / Account Exists),
  // open the AuthModal so the user immediately sees the notification and corrective button.
  useEffect(() => {
    if (store.authError && authState === 'UNAUTHENTICATED') {
      setIsAuthOpen(true);
      if (store.authError.includes('Create Account')) {
        setAuthInitialMode('signup');
      } else if (store.authError.includes('Log In')) {
        setAuthInitialMode('login');
      }
    }
  }, [store.authError, authState]);

  // Guard: if user becomes authenticated, immediately redirect away from /signup and /login to dashboard
  useEffect(() => {
    if ((authState === 'AUTHENTICATED' || user) && (publicRoute === '/signup' || publicRoute === '/login')) {
      store.isConfirmedNewUser = false;
      store.notify();
      setPublicRoute(null);
      window.history.replaceState({ tab: 'dashboard' }, '', '/#dashboard');
      handleNavigate('dashboard', true);
    }
  }, [authState, user, publicRoute, handleNavigate]);

  const handleAuthSuccess = async (isNewUser: boolean) => {
    setIsAuthOpen(false);
    await store.hydrateAuthAndData(true);
    store.isConfirmedNewUser = false;
    store.notify();
    setPublicRoute(null);
    window.history.replaceState({ tab: 'dashboard' }, '', '/#dashboard');
    handleNavigate('dashboard', true);
  };

  const handleSelectMarketInstrument = (symbol: string, action: 'chart' | 'trade' = 'trade') => {
    setActiveSymbol(symbol);
    if (action === 'chart') {
      handleNavigate('charts');
    } else {
      handleNavigate('simulator');
    }
  };

  return (
    <>
      <GlobalErrorBoundary onReset={() => handleNavigate('dashboard', true)}>
      {/* Route-Aware AdSense Script & Impression Manager (Strict Separation) */}
      <AdSenseManager />

      {/* 1. LOADING STATE (PRD V19.0 Section 3, 5, 29) */}
      {!publicRoute && authState === 'LOADING' && (
        <AuthLoadingScreen onComplete={() => {
          setPublicRoute(null);
          window.history.replaceState({ tab: 'dashboard' }, '', '/#dashboard');
          handleNavigate('dashboard', true);
        }} />
      )}

      {/* 2. ERROR STATE (PRD V19.0 Section 3, 6, 27) */}
      {authState === 'ERROR' && (
        <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col items-center justify-center p-6 font-sans">
          <div className="w-full max-w-md bg-background-card border border-rose-500/30 rounded-3xl p-8 shadow-2xl space-y-5 text-center animate-fadeIn">
            <div className="w-14 h-14 rounded-2xl bg-rose-500/15 border border-rose-500/30 flex items-center justify-center mx-auto text-rose-400">
              <AlertTriangle className="w-7 h-7" />
            </div>
            <div className="space-y-1.5">
              <h2 className="text-xl font-bold text-white">Authentication / Session Issue</h2>
              <p className="text-xs text-slate-400">
                {store.authError || 'We could not complete your session initialization. Please try again.'}
              </p>
            </div>
            <div className="flex items-center justify-center gap-3 pt-2 font-mono text-xs">
              <button
                onClick={() => store.hydrateAuthAndData()}
                className="px-4 py-2 rounded-xl bg-trade-green hover:bg-emerald-500 text-slate-950 font-bold flex items-center space-x-1.5 transition"
              >
                <RefreshCw className="w-4 h-4" />
                <span>Retry</span>
              </button>
              <button
                onClick={() => store.logout()}
                className="px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-750 text-white border border-slate-700 flex items-center space-x-1.5 transition"
              >
                <LogIn className="w-4 h-4" />
                <span>Return to Login</span>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* 3. PUBLIC EDUCATIONAL CONTENT, GUIDES & BLOG (Eligible for AdSense Publisher Content) */}
      {publicRoute && (
        <div className="min-h-screen bg-slate-950 flex flex-col w-full">
          {publicRoute === '/signup' ? (
            <SignupPage
              onNavigateLogin={() => handlePublicNavigate('/login')}
              onNavigateHome={() => { setPublicRoute(null); window.history.pushState({}, '', '/'); }}
              onNavigateTerms={() => handlePublicNavigate('/terms')}
              onNavigatePrivacy={() => handlePublicNavigate('/privacy')}
              onGoogleSignup={() => signInWithGoogleOAuth('signup')}
              onSuccess={async (session) => {
                await store.hydrateAuthAndData(true, session);
                store.isConfirmedNewUser = false;
                store.notify();
                setPublicRoute(null);
                window.history.replaceState({ tab: 'dashboard' }, '', '/#dashboard');
                handleNavigate('dashboard', true);
              }}
            />
          ) : publicRoute === '/login' ? (
            <LoginPage
              onNavigateSignup={() => handlePublicNavigate('/signup')}
              onNavigateHome={() => { setPublicRoute(null); window.history.pushState({}, '', '/'); }}
              onNavigateForgotPassword={() => handlePublicNavigate('/forgot-password')}
              onGoogleLogin={() => signInWithGoogleOAuth('login')}
              onSuccess={async (session) => {
                await store.hydrateAuthAndData(true, session);
                store.isConfirmedNewUser = false;
                store.notify();
                setPublicRoute(null);
                window.history.replaceState({ tab: 'dashboard' }, '', '/#dashboard');
                handleNavigate('dashboard', true);
              }}
            />
          ) : publicRoute === '/forgot-password' ? (
            <ForgotPasswordPage
              onNavigateLogin={() => handlePublicNavigate('/login')}
              onNavigateHome={() => { setPublicRoute(null); window.history.pushState({}, '', '/'); }}
            />
          ) : publicRoute === '/terms' ? (
            <TermsPage onNavigateHome={() => { setPublicRoute(null); window.history.pushState({}, '', '/'); }} />
          ) : publicRoute === '/privacy' ? (
            <PrivacyPage onNavigateHome={() => { setPublicRoute(null); window.history.pushState({}, '', '/'); }} />
          ) : publicRoute.startsWith('/blog') ? (
            <BlogLayout
              currentPath={publicRoute}
              onNavigate={handlePublicNavigate}
              onOpenApp={handleOpenApp}
            />
          ) : (
            <PublicEducationLayout
              currentSlug={publicRoute.replace(/^\/learn\/?/, '').replace(/^\//, '').replace(/\/+$/, '') || 'learn'}
              onNavigate={handlePublicNavigate}
              onOpenApp={handleOpenApp}
            />
          )}
          <AuthModal
            isOpen={isAuthOpen}
            onClose={() => setIsAuthOpen(false)}
            initialMode={authInitialMode}
            onAuthSuccess={handleAuthSuccess}
          />
        </div>
      )}

      {/* 4. UNAUTHENTICATED (PRD V19.0 Section 3, 12) */}
      {!publicRoute && authState === 'UNAUTHENTICATED' && !user && (
        <div className="min-h-screen bg-background flex flex-col w-full">
          {/* Show PublicMarketsView or PublicDashboardView based on tab */}
          {currentTab === 'markets' ? (
            <PublicMarketsView
              onSelectInstrument={(symbol) => {
                setActiveSymbol(symbol);
                handlePublicNavigate('/signup');
              }}
              onSignIn={() => handlePublicNavigate('/login')}
            />
          ) : currentTab === 'dashboard' ? (
            <PublicDashboardView
              onSignIn={() => handlePublicNavigate('/login')}
              onNavigate={handleNavigate}
              onNavigatePublic={handlePublicNavigate}
            />
          ) : (
            <LandingPage
              onStartLearning={() => handlePublicNavigate('/signup')}
              onLogin={() => handlePublicNavigate('/login')}
              onNavigatePublic={handlePublicNavigate}
              onNavigateTab={handleNavigate}
            />
          )}
          <AuthModal
            isOpen={isAuthOpen}
            onClose={() => setIsAuthOpen(false)}
            initialMode={authInitialMode}
            onAuthSuccess={handleAuthSuccess}
          />
        </div>
      )}

      {/* 5. MANDATORY EXPERIENCE LEVEL ONBOARDING (PRD V24.0 Section 1, 2, 6, 8, 18, 19, 28) */}
      {!publicRoute && (authState === 'AUTHENTICATED' || user) && authState !== 'LOADING' && isLevelSelectionRequired && (
        <div className="min-h-screen bg-slate-950 flex flex-col w-full text-slate-100 font-sans google-anno-skip" data-ad-exclude="true">
          <header className="w-full border-b border-slate-800/80 bg-slate-950/90 backdrop-blur px-4 sm:px-8 py-3.5 flex items-center justify-between">
            <BrandLogo size="xs" />
            <div className="flex items-center space-x-4">
              <span className="text-xs text-slate-400 font-mono hidden sm:inline">{user?.email}</span>
              <button
                onClick={() => store.logout()}
                className="text-xs text-slate-400 hover:text-white px-3 py-1.5 rounded-lg border border-slate-800 hover:bg-slate-900 transition font-mono"
              >
                Sign Out
              </button>
            </div>
          </header>

          <main className="flex-1 flex flex-col items-center justify-center p-4 sm:p-6 overflow-y-auto">
            {profile?.onboardingStatus === 'diagnostic' && !isShowingDiagnosticResult ? (
              <div className="w-full max-w-4xl animate-fadeIn">
                <DiagnosticView
                  onComplete={() => {
                    setIsShowingDiagnosticResult(true);
                  }}
                />
              </div>
            ) : isShowingDiagnosticResult && store.diagnosticResult ? (
              <div className="w-full max-w-4xl animate-fadeIn">
                <DiagnosticResultView
                  onBuildPlan={() => {
                    store.isConfirmedNewUser = false;
                    setIsShowingDiagnosticResult(false);
                    handleNavigate('dashboard');
                  }}
                />
              </div>
            ) : (
              <div className="w-full max-w-3xl animate-fadeIn">
                <ExperienceLevelView
                  onSelectKnownLevel={() => {
                    store.isConfirmedNewUser = false;
                    handleNavigate('dashboard');
                  }}
                  onSelectUnknownLevel={() => {
                    setIsShowingDiagnosticResult(false);
                  }}
                />
              </div>
            )}
          </main>
        </div>
      )}

      {/* 6. AUTHENTICATED APPLICATION WORKSPACE (PRD V19.0 & PRD V24.0 Section 13, 19) */}
      {!publicRoute && (authState === 'AUTHENTICATED' || user) && authState !== 'LOADING' && !isLevelSelectionRequired && (
        <div className="min-h-screen bg-slate-950 flex flex-col w-full google-anno-skip" data-ad-exclude="true">
          <div className="w-full flex-1 flex flex-col google-anno-skip" data-ad-exclude="true">
            <div className={(currentTab === 'simulator' && (isMobile || isLandscapePhone)) ? 'hidden' : 'block'}>
              <DisclaimerBanner />
              <Header
                currentTab={currentTab}
                setCurrentTab={handleNavigate}
                onOpenAuth={() => setIsAuthOpen(true)}
                onOpenCommandPalette={() => setIsCommandPaletteOpen(true)}
              />
            </div>

            <main className={currentTab === 'simulator' ? 'flex-1 pb-0 overflow-x-hidden' : 'flex-1 pb-20 md:pb-10 overflow-x-hidden'}>
              {currentTab === 'dashboard' && <DashboardView onNavigate={handleNavigate} />}
              {currentTab === 'training' && <ChartTrainingView />}
              {currentTab === 'skill-profile' && (
                <TraderProfileView onNavigateToTraining={() => handleNavigate('training')} />
              )}
              {currentTab === 'markets' && (
                <MarketsView onSelectInstrument={handleSelectMarketInstrument} />
              )}
              {currentTab === 'simulator' && (
                <PaperTradingTerminal 
                  initialSymbol={activeSymbol}
                  onOpenJournalModal={() => handleNavigate('journal')} 
                />
              )}
              {currentTab === 'practice' && <LiveTradingPracticeView />}
              {currentTab === 'charts' && <ChartsView />}
              {currentTab === 'learn' && <LearningView />}
              {currentTab === 'strategies' && <StrategiesView />}
              {currentTab === 'backtest' && <BacktestView />}
              {currentTab === 'journal' && <JournalView />}
              {currentTab === 'analytics' && <AnalyticsView />}
              {currentTab === 'coach' && <AICoachView />}
              {currentTab === 'profile' && (
                <ProfileSettingsView
                  onTriggerRecalibration={() => {
                    store.startDiagnosticFlow();
                  }}
                />
              )}
            </main>

            {/* Daily Trading Drill Modal (PRD Section 30) */}
            <DailyDrillModal
              isOpen={store.isDailyDrillModalOpen}
              onClose={() => store.setDailyDrillModalOpen(false)}
              onNavigateToTraining={() => {
                store.setDailyDrillModalOpen(false);
                handleNavigate('training');
              }}
            />

            {/* Post-Trade Structured Review Modal (PRD Section 9, 10, 17) */}
            <PostTradeReviewModal
              isOpen={store.isPostTradeReviewModalOpen}
              onClose={() => store.setPostTradeReviewModalOpen(false)}
              onNavigateToTraining={() => {
                store.setPostTradeReviewModalOpen(false);
                handleNavigate('training');
              }}
            />

            {/* Quick Guide Modal when explicitly opened from profile or help */}
            <QuickGuideModal
              isOpen={store.isQuickGuideModalOpen}
              onClose={() => store.setQuickGuideModalOpen(false)}
              onFinish={() => store.setQuickGuideModalOpen(false)}
              isRevisit={true}
            />

            {/* Mobile Bottom Navigation */}
            {currentTab !== 'simulator' && (
              <MobileBottomNav
                currentTab={currentTab}
                onSelectTab={handleNavigate}
              />
            )}
          </div>
        </div>
      )}
    </GlobalErrorBoundary>

    {/* Search Dialog */}
    <CommandPalette
      isOpen={isCommandPaletteOpen}
      onClose={() => setIsCommandPaletteOpen(false)}
      onNavigate={handleNavigate}
    />

    {/* Bug Reporting System Modal */}
    <BugReportModal />
  </>
  );
}

export default App;

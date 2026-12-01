import React from 'react';
import { BarChart3, BookOpen, TrendingUp, FileText, User } from 'lucide-react';
import { useTranslation } from '../../context/ThemeLanguageContext';

interface MobileBottomNavProps {
  currentTab: string;
  onSelectTab: (tab: string) => void;
}

export const MobileBottomNav: React.FC<MobileBottomNavProps> = ({ currentTab, onSelectTab }) => {
  const { t } = useTranslation();
  const tabs = [
    { id: 'dashboard', label: 'Dashboard', icon: BarChart3 },
    { id: 'learn', label: 'Learn', icon: BookOpen },
    { id: 'simulator', label: 'Trade', icon: TrendingUp },
    { id: 'blog', label: 'Blog', icon: FileText },
    { id: 'profile', label: 'Profile', icon: User },
  ];

  const handleTabClick = (tabId: string) => {
    if (tabId === 'blog') {
      window.history.pushState({ publicRoute: '/blog' }, '', '/blog');
      window.dispatchEvent(new Event('popstate'));
    } else {
      onSelectTab(tabId);
    }
  };

  return (
    <nav 
      aria-label="Mobile Bottom Navigation"
      className="md:hidden fixed bottom-0 left-0 right-0 z-40 bg-slate-950/95 backdrop-blur-md border-t border-slate-800/80 px-2 py-1.5 flex items-center justify-around shadow-2xl safe-area-bottom"
    >
      {tabs.map((tab) => {
        const Icon = tab.icon;
        const isActive = tab.id === 'simulator' 
          ? ['simulator', 'markets', 'strategies'].includes(currentTab)
          : tab.id === 'learn'
            ? ['learn', 'training', 'practice'].includes(currentTab)
            : tab.id === 'profile'
              ? ['profile', 'skill-profile', 'journal', 'analytics', 'coach'].includes(currentTab)
              : currentTab === tab.id;

        return (
          <button
            key={tab.id}
            onClick={() => handleTabClick(tab.id)}
            className={`flex flex-col items-center justify-center py-1 px-3 rounded-lg transition-all ${
              isActive
                ? 'text-emerald-400 font-semibold'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            <Icon className={`w-4 h-4 mb-1 transition-transform ${isActive ? 'text-emerald-400 scale-110' : 'text-slate-400'}`} />
            <span className="text-[10px] tracking-tight">{tab.label}</span>
          </button>
        );
      })}
    </nav>
  );
};

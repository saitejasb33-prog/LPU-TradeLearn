import React, { useState, useEffect, useRef } from 'react';
import { 
  Search, 
  BookOpen, 
  Crosshair, 
  TrendingUp, 
  Layers, 
  FileText, 
  BarChart3, 
  Award, 
  Bot, 
  RotateCcw, 
  X,
  ArrowRight,
  Compass
} from 'lucide-react';
import { useTradeStore } from '../../store/tradeStore';

export interface CommandPaletteProps {
  isOpen: boolean;
  onClose: () => void;
  onNavigate: (tab: string) => void;
}

interface CommandItem {
  id: string;
  title: string;
  category: 'TRAIN' | 'TRADE' | 'ANALYZE' | 'SYSTEM';
  icon: React.ElementType;
  action: () => void;
}

export const CommandPalette: React.FC<CommandPaletteProps> = ({ isOpen, onClose, onNavigate }) => {
  const store = useTradeStore();
  const [query, setQuery] = useState('');
  const [selectedIndex, setSelectedIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);

  const commands: CommandItem[] = [
    {
      id: 'cmd_learn',
      title: 'Continue Learning & Curriculum',
      category: 'TRAIN',
      icon: BookOpen,
      action: () => { onNavigate('learn'); onClose(); }
    },
    {
      id: 'cmd_drill',
      title: "Today's Focus Drill",
      category: 'TRAIN',
      icon: Crosshair,
      action: () => { store.setDailyDrillModalOpen(true); onClose(); }
    },
    {
      id: 'cmd_training',
      title: 'Historical Chart Training',
      category: 'TRAIN',
      icon: Compass,
      action: () => { onNavigate('training'); onClose(); }
    },
    {
      id: 'cmd_practice',
      title: 'Live Practice Simulation',
      category: 'TRAIN',
      icon: Crosshair,
      action: () => { onNavigate('practice'); onClose(); }
    },
    {
      id: 'cmd_terminal',
      title: 'Paper Trading Terminal',
      category: 'TRADE',
      icon: TrendingUp,
      action: () => { onNavigate('simulator'); onClose(); }
    },
    {
      id: 'cmd_markets',
      title: 'Markets & Instruments Depth',
      category: 'TRADE',
      icon: Layers,
      action: () => { onNavigate('markets'); onClose(); }
    },
    {
      id: 'cmd_journal',
      title: 'Trading Journal & Reflections',
      category: 'ANALYZE',
      icon: FileText,
      action: () => { onNavigate('journal'); onClose(); }
    },
    {
      id: 'cmd_analytics',
      title: 'Performance & Analytics',
      category: 'ANALYZE',
      icon: BarChart3,
      action: () => { onNavigate('analytics'); onClose(); }
    },
    {
      id: 'cmd_profile',
      title: 'Trader Skill Profile & Weaknesses',
      category: 'ANALYZE',
      icon: Award,
      action: () => { onNavigate('skill-profile'); onClose(); }
    },
    {
      id: 'cmd_coach',
      title: 'Ask AI Coach & Review My Trading',
      category: 'SYSTEM',
      icon: Bot,
      action: () => { onNavigate('coach'); onClose(); }
    },
    {
      id: 'cmd_reset',
      title: 'Reset Paper Account (₹100,000 Starting Virtual Capital)',
      category: 'SYSTEM',
      icon: RotateCcw,
      action: async () => { 
        if (window.confirm('Reset virtual paper trading capital to ₹100,000? All open positions and orders will be cleared.')) {
          await store.resetPaperAccount();
        }
        onClose(); 
      }
    }
  ];

  const filteredCommands = commands.filter(c => 
    c.title.toLowerCase().includes(query.toLowerCase()) || 
    c.category.toLowerCase().includes(query.toLowerCase())
  );

  useEffect(() => {
    if (isOpen) {
      setQuery('');
      setSelectedIndex(0);
      const timer = setTimeout(() => {
        inputRef.current?.focus();
      }, 50);
      return () => clearTimeout(timer);
    } else {
      if (inputRef.current && document.activeElement === inputRef.current) {
        inputRef.current.blur();
      }
    }
  }, [isOpen]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (!isOpen) return;

      if (e.key === 'Escape') {
        e.preventDefault();
        inputRef.current?.blur();
        onClose();
      } else if (e.key === 'ArrowDown') {
        e.preventDefault();
        setSelectedIndex(prev => (prev + 1) % (filteredCommands.length || 1));
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        setSelectedIndex(prev => (prev - 1 + filteredCommands.length) % (filteredCommands.length || 1));
      } else if (e.key === 'Enter') {
        e.preventDefault();
        if (filteredCommands[selectedIndex]) {
          inputRef.current?.blur();
          filteredCommands[selectedIndex].action();
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, selectedIndex, filteredCommands, onClose]);

  if (!isOpen) return null;

  return (
    <div 
      className="fixed inset-0 z-50 flex items-start justify-center pt-3 sm:pt-20 px-3 sm:px-4 bg-slate-950/80 backdrop-blur-xs animate-fadeIn overflow-y-auto"
      onClick={() => {
        inputRef.current?.blur();
        onClose();
      }}
    >
      <div 
        className="w-full max-w-xl bg-slate-900 border border-slate-800 rounded-sm shadow-2xl overflow-hidden font-sans flex flex-col my-auto sm:my-0"
        onClick={e => e.stopPropagation()}
      >
        {/* Search Header Bar with Input & Real Functional 44x44 X Close Button */}
        <div className="flex items-center justify-between px-3 sm:px-4 py-2 border-b border-slate-800 bg-slate-950 gap-2">
          <div className="flex items-center flex-1 min-w-0">
            <Search className="w-4 h-4 text-slate-400 mr-2.5 flex-shrink-0" />
            <input
              ref={inputRef}
              type="text"
              value={query}
              onChange={e => { setQuery(e.target.value); setSelectedIndex(0); }}
              placeholder="Search learning, markets, terminal..."
              className="w-full bg-transparent text-sm text-white placeholder-slate-500 focus:outline-none py-1.5 font-sans"
              autoComplete="off"
              autoCorrect="off"
              spellCheck="false"
            />
            {query && (
              <button 
                type="button" 
                onClick={() => { setQuery(''); inputRef.current?.focus(); }}
                className="p-1 text-slate-400 hover:text-white rounded-xs transition-colors cursor-pointer mr-1 flex-shrink-0"
                aria-label="Clear search input"
                title="Clear input"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            )}
          </div>

          {/* Real Functional X Close Button (min 44x44px hit area, accessible label) */}
          <button
            type="button"
            onClick={() => {
              inputRef.current?.blur();
              onClose();
            }}
            aria-label="Close search"
            className="flex items-center justify-center w-11 h-11 min-w-[44px] min-h-[44px] text-slate-400 hover:text-white hover:bg-slate-800 rounded-xs transition-colors cursor-pointer flex-shrink-0"
            title="Close search"
          >
            <X className="w-5 h-5 text-slate-300" />
          </button>
        </div>

        {/* Results List */}
        <div className="max-h-[60vh] sm:max-h-80 overflow-y-auto p-1.5 space-y-0.5 font-sans">
          {filteredCommands.length > 0 ? (
            filteredCommands.map((cmd, idx) => {
              const Icon = cmd.icon;
              const isSelected = idx === selectedIndex;
              return (
                <button
                  key={cmd.id}
                  type="button"
                  onClick={() => {
                    inputRef.current?.blur();
                    cmd.action();
                  }}
                  onMouseEnter={() => setSelectedIndex(idx)}
                  className={`w-full text-left px-3 py-2.5 rounded-xs flex items-center justify-between transition text-xs cursor-pointer ${
                    isSelected
                      ? 'bg-slate-800 text-white font-medium'
                      : 'text-slate-300 hover:bg-slate-850 hover:text-white'
                  }`}
                >
                  <div className="flex items-center space-x-3 min-w-0">
                    <Icon className={`w-4 h-4 flex-shrink-0 ${isSelected ? 'text-trade-green' : 'text-slate-400'}`} />
                    <span className="truncate">{cmd.title}</span>
                  </div>
                  <span className="text-[10px] font-mono px-1.5 py-0.5 rounded-xs bg-slate-950 text-slate-400 border border-slate-800 flex-shrink-0 ml-2">
                    {cmd.category}
                  </span>
                </button>
              );
            })
          ) : (
            <div className="py-8 text-center text-xs text-slate-500 font-mono">
              No matching results found.
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

import React from 'react';
import { Search, X } from 'lucide-react';

interface BlogSearchProps {
  value: string;
  onChange: (value: string) => void;
  onClear: () => void;
  placeholder?: string;
  className?: string;
}

export const BlogSearch: React.FC<BlogSearchProps> = ({
  value,
  onChange,
  onClear,
  placeholder = 'Search articles by title, topic, or keyword...',
  className = ''
}) => {
  return (
    <div className={`relative w-full max-w-xl mx-auto ${className}`}>
      <div className="relative flex items-center">
        <div className="absolute left-3.5 text-slate-400 pointer-events-none flex items-center justify-center">
          <Search className="w-4 h-4" />
        </div>
        <input
          type="text"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder={placeholder}
          aria-label="Search trading articles"
          className="w-full pl-10 pr-12 py-3 bg-slate-900/90 hover:bg-slate-900 focus:bg-slate-900 border border-slate-700/80 focus:border-trade-accent rounded-xl text-sm text-white placeholder-slate-400 outline-none transition shadow-inner font-sans"
        />
        {value && (
          <button
            type="button"
            onClick={onClear}
            aria-label="Clear search"
            className="absolute right-1.5 w-9 h-9 min-w-[36px] min-h-[36px] flex items-center justify-center rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition focus:outline-none"
            title="Clear search text"
          >
            <X className="w-4 h-4" />
          </button>
        )}
      </div>
    </div>
  );
};

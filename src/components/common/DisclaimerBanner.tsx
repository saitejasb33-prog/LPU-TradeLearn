import React, { useState } from 'react';
import { ShieldAlert, Info, X } from 'lucide-react';
import { useTranslation } from '../../context/ThemeLanguageContext';

export const DisclaimerBanner: React.FC = () => {
  const { t } = useTranslation();
  const [isExpanded, setIsExpanded] = useState(false);

  return (
    <div className="bg-amber-950/70 border-b border-amber-600/30 text-amber-200 px-3 py-1.5 text-[11px] font-mono select-none">
      <div className="max-w-7xl mx-auto flex items-center justify-between gap-2">
        <div className="flex items-center space-x-2 truncate">
          <ShieldAlert className="w-3.5 h-3.5 text-amber-400 flex-shrink-0" />
          <span className="font-bold text-amber-300 uppercase tracking-wide">
            {t('nav_paperOnly', 'Educational Paper-Trading & Simulation Notice:')}:
          </span>
          <span className="truncate text-amber-200/90 hidden sm:inline">
            Prices, charts, fills & P&L are simulated or historical practice data. NOT real-time exchange feeds. No real money involved.
          </span>
        </div>

        <button
          onClick={() => setIsExpanded(!isExpanded)}
          className="underline hover:text-white flex-shrink-0 text-[10px] font-bold"
        >
          {isExpanded ? 'Collapse Notice' : 'Full Disclaimer'}
        </button>
      </div>

      {isExpanded && (
        <div className="mt-2 pt-2 border-t border-amber-600/20 text-[11px] text-amber-200/90 leading-relaxed max-w-7xl mx-auto animate-fadeIn">
          <p>
            <strong>MANDATORY REGULATORY DISCLAIMER:</strong> LPU TradeLearn is an educational paper-trading platform. Prices, candles, charts, volume, orders, fills, P&L and other market values shown in Practice/Simulation mode are simulated or historical practice data and are <strong>NOT</strong> real-time market prices. They are provided for learning and practice only. Nothing in LPU TradeLearn is financial advice, a recommendation to buy or sell, or a guarantee of profit. Do not use simulated results as proof of future real-market performance.
          </p>
        </div>
      )}
    </div>
  );
};

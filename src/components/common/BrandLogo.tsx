import React from 'react';

interface BrandLogoProps {
  size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl';
  showTagline?: boolean;
  showText?: boolean;
  className?: string;
}

export const BrandLogo: React.FC<BrandLogoProps> = ({
  size = 'md',
  showTagline = false,
  showText = true,
  className = '',
}) => {
  // Dimension mappings for image
  const sizeMap = {
    xs: { img: 'w-6 h-6', text: 'text-sm', tag: 'text-[9px]' },
    sm: { img: 'w-7 h-7', text: 'text-base', tag: 'text-[10px]' },
    md: { img: 'w-9 h-9', text: 'text-lg', tag: 'text-[11px]' },
    lg: { img: 'w-12 h-12', text: 'text-2xl', tag: 'text-xs' },
    xl: { img: 'w-16 h-16', text: 'text-3xl', tag: 'text-sm' },
  };

  const { img, text, tag } = sizeMap[size] || sizeMap.md;

  return (
    <div className={`flex items-center space-x-2.5 select-none ${className}`}>
      <div className="relative flex-shrink-0 flex items-center justify-center">
        <img
          src="/lpu-tradelearn-logo.jpg"
          alt="LPU TradeLearn"
          className={`${img} rounded-lg object-contain shadow-md border border-slate-700/60 transition-transform duration-200 group-hover:scale-105`}
          onError={(e) => {
            // Fallback to /logo.jpg if lpu-tradelearn-logo.jpg fails
            const target = e.currentTarget;
            if (target.src !== `${window.location.origin}/logo.jpg`) {
              target.src = '/logo.jpg';
            }
          }}
        />
      </div>
      {showText && (
        <div className="flex flex-col leading-tight">
          <div className="flex items-center space-x-0.5">
            <span className={`${text} font-black tracking-tight text-white font-sans`}>
              LPU <span className="text-emerald-400">TradeLearn</span>
            </span>
          </div>
          {showTagline && (
            <span className={`${tag} text-slate-400 font-medium tracking-wide`}>
              Learn • Practice • Master
            </span>
          )}
        </div>
      )}
    </div>
  );
};

export default BrandLogo;

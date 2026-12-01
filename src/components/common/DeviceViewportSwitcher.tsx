import React from 'react';
import { Monitor, Tablet, Smartphone, Sparkles } from 'lucide-react';
import { useTradeStore } from '../../store/tradeStore';
import { DeviceViewportMode } from '../../types';

export const DeviceViewportSwitcher: React.FC = () => {
  const store = useTradeStore();
  const currentMode = store.deviceViewport;

  const modes: { id: DeviceViewportMode; label: string; icon: any }[] = [
    { id: 'RESPONSIVE', label: 'Auto Responsive', icon: Sparkles },
    { id: 'DESKTOP', label: 'Desktop (1280px)', icon: Monitor },
    { id: 'TABLET', label: 'Tablet (768px)', icon: Tablet },
    { id: 'MOBILE', label: 'Mobile (390px)', icon: Smartphone },
  ];

  return (
    <div className="hidden sm:flex items-center space-x-1 bg-slate-900/90 border border-slate-700/80 rounded-xl px-2 py-1 text-xs font-mono">
      <span className="text-slate-400 text-[10px] mr-1 hidden lg:inline">Device View:</span>
      {modes.map((m) => {
        const Icon = m.icon;
        const isActive = currentMode === m.id;

        return (
          <button
            key={m.id}
            onClick={() => store.setDeviceViewport(m.id)}
            className={`flex items-center space-x-1 px-2 py-0.5 rounded-lg text-[10px] font-semibold transition ${
              isActive
                ? 'bg-trade-accent text-white shadow-sm'
                : 'text-slate-400 hover:text-white'
            }`}
            title={`Preview ${m.label}`}
          >
            <Icon className="w-3 h-3" />
            <span className="hidden md:inline">{m.label.split(' ')[0]}</span>
          </button>
        );
      })}
    </div>
  );
};

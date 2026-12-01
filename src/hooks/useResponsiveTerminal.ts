import { useState, useEffect, useCallback } from 'react';

export type LpuBreakpoint = 'xs' | 'sm' | 'md' | 'lg' | 'xl' | '2xl' | '3xl' | 'uw';

export interface ResponsiveState {
  width: number;
  height: number;
  breakpoint: LpuBreakpoint;
  isMobile: boolean; // xs + sm (0-639px)
  isTablet: boolean; // lg (768-1023px)
  isXL: boolean;     // xl (1024-1279px)
  is2XL: boolean;    // 2xl (1280-1439px)
  is3XL: boolean;    // 3xl (1440-1919px)
  isUW: boolean;     // uw (1920px+)
  isLandscapePhone: boolean; // phone in landscape (width > height && height <= 500)
  isDesktop: boolean; // >= 1024px
}

export function getLpuBreakpoint(width: number): LpuBreakpoint {
  if (width < 390) return 'xs';
  if (width < 640) return 'sm';
  if (width < 768) return 'md';
  if (width < 1024) return 'lg';
  if (width < 1280) return 'xl';
  if (width < 1440) return '2xl';
  if (width < 1920) return '3xl';
  return 'uw';
}

export function useResponsiveTerminal() {
  const [state, setState] = useState<ResponsiveState>(() => {
    const w = typeof window !== 'undefined' ? window.innerWidth : 1280;
    const h = typeof window !== 'undefined' ? window.innerHeight : 800;
    const bp = getLpuBreakpoint(w);
    const isLandscape = w > h && h <= 500 && w <= 950;
    return {
      width: w,
      height: h,
      breakpoint: bp,
      isMobile: w < 640,
      isTablet: w >= 768 && w < 1024,
      isXL: w >= 1024 && w < 1280,
      is2XL: w >= 1280 && w < 1440,
      is3XL: w >= 1440 && w < 1920,
      isUW: w >= 1920,
      isLandscapePhone: isLandscape,
      isDesktop: w >= 1024,
    };
  });

  useEffect(() => {
    let timeoutId: any = null;

    const handleResize = () => {
      clearTimeout(timeoutId);
      timeoutId = setTimeout(() => {
        const w = window.innerWidth;
        const h = window.innerHeight;
        const bp = getLpuBreakpoint(w);
        const isLandscape = w > h && h <= 500 && w <= 950;
        setState({
          width: w,
          height: h,
          breakpoint: bp,
          isMobile: w < 640,
          isTablet: w >= 768 && w < 1024,
          isXL: w >= 1024 && w < 1280,
          is2XL: w >= 1280 && w < 1440,
          is3XL: w >= 1440 && w < 1920,
          isUW: w >= 1920,
          isLandscapePhone: isLandscape,
          isDesktop: w >= 1024,
        });
      }, 50);
    };

    window.addEventListener('resize', handleResize);
    window.addEventListener('orientationchange', handleResize);

    return () => {
      clearTimeout(timeoutId);
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('orientationchange', handleResize);
    };
  }, []);

  return state;
}

/**
 * Desktop trading keyboard shortcut hook:
 * B -> Buy
 * S -> Sell
 * ESC -> Close modal / sheet / overlay
 * Strictly ignores events when typing in inputs/textareas/selects.
 */
export function useTradingKeyboardShortcuts({
  onBuy,
  onSell,
  onEscape,
  enabled = true,
}: {
  onBuy?: () => void;
  onSell?: () => void;
  onEscape?: () => void;
  enabled?: boolean;
}) {
  useEffect(() => {
    if (!enabled) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      if (
        target &&
        (target.tagName === 'INPUT' ||
          target.tagName === 'TEXTAREA' ||
          target.tagName === 'SELECT' ||
          target.isContentEditable)
      ) {
        return;
      }

      if (e.key === 'b' || e.key === 'B') {
        if (!e.ctrlKey && !e.altKey && !e.metaKey) {
          e.preventDefault();
          onBuy?.();
        }
      } else if (e.key === 's' || e.key === 'S') {
        if (!e.ctrlKey && !e.altKey && !e.metaKey) {
          e.preventDefault();
          onSell?.();
        }
      } else if (e.key === 'Escape') {
        e.preventDefault();
        onEscape?.();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [enabled, onBuy, onSell, onEscape]);
}

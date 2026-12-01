import React, { useEffect, useState } from 'react';

export const ADSENSE_CLIENT_ID = 'ca-pub-3157817870751779';

/**
 * STRICT FAIL-CLOSED ADSENSE WHITELIST (Policy Resolution)
 * Google ads are authorized ONLY on these 10 substantive public educational articles.
 * All other routes (homepage, directory, utility guides, private app, learning academy,
 * search, 404, loading, and error states) strictly fail closed.
 */
export const ADSENSE_ELIGIBLE_ROUTES = [
  '/blog/what-is-paper-trading',
  '/blog/how-to-read-candlestick-charts',
  '/blog/what-is-stop-loss',
  '/blog/risk-reward-ratio-explained',
  '/blog/position-sizing-for-beginners',
  '/blog/support-and-resistance-explained',
  '/blog/how-to-identify-a-market-trend',
  '/blog/rsi-explained-for-beginners',
  '/blog/trading-psychology-for-beginners',
  '/blog/how-to-build-a-trading-plan',
] as const;

export const SUBSTANTIVE_ARTICLE_SLUGS = [
  'what-is-paper-trading',
  'how-to-read-candlestick-charts',
  'what-is-stop-loss',
  'risk-reward-ratio-explained',
  'position-sizing-for-beginners',
  'support-and-resistance-explained',
  'how-to-identify-a-market-trend',
  'rsi-explained-for-beginners',
  'trading-psychology-for-beginners',
  'how-to-build-a-trading-plan',
] as const;

/**
 * Validates whether the given URL / path is strictly authorized for AdSense.
 * 
 * Rules:
 * - Reject any undefined / empty path.
 * - Reject any route containing search / query parameters (e.g. ?search=, ?q=, ?query=).
 * - Normalize slashes, hashes, case, and whitespace.
 * - Require EXACT match to one of the 10 approved substantive article paths.
 * - Default: FAIL CLOSED (returns false).
 */
export function isRouteAdSenseEligible(path?: string): boolean {
  if (typeof window === 'undefined' && !path) return false;

  let pathname = '';
  let search = '';

  if (path !== undefined) {
    const parts = path.split('?');
    pathname = parts[0] || '';
    search = parts[1] ? `?${parts[1]}` : '';
  } else {
    pathname = window.location.pathname !== '/'
      ? window.location.pathname
      : (window.location.hash.replace(/^#/, '') || '/');
    search = window.location.search || '';
  }

  if (!pathname) return false;

  // Strict Policy: Disallow any URL with search or filter query parameters
  if (search) {
    const lowerSearch = search.toLowerCase();
    if (
      lowerSearch.includes('search') ||
      lowerSearch.includes('q=') ||
      lowerSearch.includes('query=') ||
      lowerSearch.includes('filter')
    ) {
      return false;
    }
  }

  // 1. Strip hash
  const noHash = pathname.replace(/^#/, '').split('#')[0];
  // 2. Lowercase & trim
  const trimmed = noHash.toLowerCase().trim();
  // 3. Normalize leading slash
  const withLeading = trimmed.startsWith('/') ? trimmed : `/${trimmed}`;
  // 4. Normalize trailing slash
  const cleanPath = withLeading.length > 1 ? withLeading.replace(/\/+$/, '') : withLeading;

  // STRICT WHITELIST CHECK — Fail Closed
  return (ADSENSE_ELIGIBLE_ROUTES as readonly string[]).includes(cleanPath);
}

/**
 * Dynamically loads the official Google AdSense script only when on eligible public content.
 */
export function loadAdSenseScript(): void {
  if (typeof window === 'undefined') return;
  const existingScript = document.getElementById('adsense-script');
  if (existingScript) return;

  const script = document.createElement('script');
  script.id = 'adsense-script';
  script.async = true;
  script.crossOrigin = 'anonymous';
  script.src = `https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${ADSENSE_CLIENT_ID}`;
  document.head.appendChild(script);
}

// Patch history methods to guarantee route lifecycle events in Single Page App navigation
if (typeof window !== 'undefined' && !(window as any).__hasPatchedHistoryForAdSense) {
  (window as any).__hasPatchedHistoryForAdSense = true;
  const originalPush = window.history.pushState;
  window.history.pushState = function(this: any, ...args: any[]) {
    const res = originalPush.apply(this, args as any);
    window.dispatchEvent(new Event('locationchange'));
    window.dispatchEvent(new Event('popstate'));
    return res;
  };
  const originalReplace = window.history.replaceState;
  window.history.replaceState = function(this: any, ...args: any[]) {
    const res = originalReplace.apply(this, args as any);
    window.dispatchEvent(new Event('locationchange'));
    window.dispatchEvent(new Event('popstate'));
    return res;
  };
}

/**
 * Actively cleans up any Google Auto-Ads injected elements when on non-article or app screens.
 * Prevents Google-served ads from leaking onto trading terminals, charts, or orders.
 */
export function cleanupAutoAdsFromAppScreens(): void {
  if (typeof document === 'undefined') return;
  try {
    const autoPlaced = document.querySelectorAll(
      '.google-auto-placed, ins.adsbygoogle, iframe[id^="aswift_"], iframe[id^="google_ads_iframe"], #google_esf'
    );
    autoPlaced.forEach(el => {
      try {
        el.remove();
      } catch {
        // Safe ignore
      }
    });
  } catch {
    // Safe ignore
  }
}

/**
 * Component for designated educational article ad placements.
 * Self-protecting defense in depth:
 * 1. Synchronously returns null if the current path is NOT whitelisted.
 * 2. Does NOT initialize or request AdSense during loading or before publisher content is confirmed in the DOM.
 * 3. Never renders DOM, empty rectangles, or pushes ad requests if outside the approved whitelist.
 */
export const AdSenseBanner: React.FC<{
  slot?: string;
  format?: 'auto' | 'fluid' | 'rectangle';
  responsive?: boolean;
  className?: string;
  isContentReady?: boolean;
}> = ({
  slot = 'default',
  format = 'auto',
  responsive = true,
  className = '',
  isContentReady = true
}) => {
  const [canRender, setCanRender] = useState(false);
  const [hasRequested, setHasRequested] = useState(false);

  useEffect(() => {
    // Immediate check: abort if ineligible or content flag is false
    if (!isRouteAdSenseEligible() || !isContentReady) {
      setCanRender(false);
      return;
    }

    // Defer initialization to ensure article content is fully mounted in the DOM
    const timer = setTimeout(() => {
      // Re-verify eligibility after timeout
      if (!isRouteAdSenseEligible()) {
        setCanRender(false);
        return;
      }

      // Confirm substantial publisher content exists in DOM
      const articleEl = document.querySelector('article');
      const textLength = articleEl?.textContent?.trim().length || 0;
      if (textLength < 500) {
        // Content not yet substantive or empty screen, abort
        setCanRender(false);
        return;
      }

      setCanRender(true);
      loadAdSenseScript();

      if (!hasRequested) {
        try {
          const adsbygoogle = (window as any).adsbygoogle || [];
          adsbygoogle.push({});
          setHasRequested(true);
        } catch {
          // Benign duplicate push suppression
        }
      }
    }, 120);

    return () => {
      clearTimeout(timer);
    };
  }, [isContentReady, hasRequested]);

  // Synchronous defense-in-depth: never render DOM if current route is ineligible or not ready
  if (!canRender || !isRouteAdSenseEligible()) {
    return null;
  }

  return (
    <div className={`adsense-educational-slot my-8 flex flex-col items-center justify-center overflow-hidden ad-protected ${className}`}>
      <div className="text-[10px] text-slate-400 dark:text-slate-500 uppercase tracking-wider mb-1.5 font-mono">
        Advertisement
      </div>
      <ins
        className="adsbygoogle"
        style={{ display: 'block', minWidth: '280px', width: '100%' }}
        data-ad-client={ADSENSE_CLIENT_ID}
        data-ad-slot={slot}
        data-ad-format={format}
        data-full-width-responsive={responsive ? 'true' : 'false'}
      />
    </div>
  );
};

export const AdSenseManager: React.FC = () => {
  useEffect(() => {
    const handleRouteCheck = () => {
      if (isRouteAdSenseEligible()) {
        loadAdSenseScript();
      } else {
        cleanupAutoAdsFromAppScreens();
      }
    };

    handleRouteCheck();
    window.addEventListener('popstate', handleRouteCheck);
    window.addEventListener('hashchange', handleRouteCheck);
    window.addEventListener('locationchange', handleRouteCheck);
    return () => {
      window.removeEventListener('popstate', handleRouteCheck);
      window.removeEventListener('hashchange', handleRouteCheck);
      window.removeEventListener('locationchange', handleRouteCheck);
    };
  }, []);

  return null;
};

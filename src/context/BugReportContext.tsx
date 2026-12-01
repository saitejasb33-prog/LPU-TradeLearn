import React, { createContext, useContext, useState, useEffect, useCallback, ReactNode } from 'react';
import { CreateBugReportInput } from '../types';

interface BugReportContextValue {
  isReportModalOpen: boolean;
  prefillData: Partial<CreateBugReportInput> | null;
  openBugReportModal: (prefill?: Partial<CreateBugReportInput>) => void;
  closeBugReportModal: () => void;
}

const BugReportContext = createContext<BugReportContextValue | undefined>(undefined);

export const GOOGLE_BUG_REPORT_FORM_URL =
  'https://docs.google.com/forms/d/e/1FAIpQLSegv4pc_C8hJZQc2HEKZDsyvzlaJKJZvjgWSuZIs8hnVFhPlg/viewform?usp=publish-editor';

/**
 * Opens the official Google Bug Report Form in a new browser tab.
 * Uses window.open with '_blank' and 'noopener,noreferrer' to ensure the current tab remains open.
 */
export function openGoogleBugReportForm(): void {
  if (typeof window !== 'undefined') {
    window.open(GOOGLE_BUG_REPORT_FORM_URL, '_blank', 'noopener,noreferrer');
  }
}

export const BUG_REPORT_EVENT = 'trademaster:open-bug-report';

/**
 * Standalone trigger that can be safely invoked anywhere, even from outside React tree or inside ErrorBoundaries.
 */
export function triggerOpenBugReport(_prefill?: Partial<CreateBugReportInput>) {
  openGoogleBugReportForm();
}

export function BugReportProvider({ children }: { children: ReactNode }) {
  const [isReportModalOpen, setIsReportModalOpen] = useState(false);
  const [prefillData, setPrefillData] = useState<Partial<CreateBugReportInput> | null>(null);

  const openBugReportModal = useCallback((_prefill?: Partial<CreateBugReportInput>) => {
    openGoogleBugReportForm();
  }, []);

  const closeBugReportModal = useCallback(() => {
    setIsReportModalOpen(false);
    setPrefillData(null);
  }, []);

  // Listen to standalone custom event
  useEffect(() => {
    const handleCustomEvent = (_e: Event) => {
      openGoogleBugReportForm();
    };

    window.addEventListener(BUG_REPORT_EVENT, handleCustomEvent);
    return () => window.removeEventListener(BUG_REPORT_EVENT, handleCustomEvent);
  }, []);

  return (
    <BugReportContext.Provider
      value={{
        isReportModalOpen: false,
        prefillData,
        openBugReportModal,
        closeBugReportModal
      }}
    >
      {children}
    </BugReportContext.Provider>
  );
}

export function useBugReport(): BugReportContextValue {
  const ctx = useContext(BugReportContext);
  if (!ctx) {
    // Fallback safe implementation if called outside provider
    return {
      isReportModalOpen: false,
      prefillData: null,
      openBugReportModal: openGoogleBugReportForm,
      closeBugReportModal: () => {}
    };
  }
  return ctx;
}

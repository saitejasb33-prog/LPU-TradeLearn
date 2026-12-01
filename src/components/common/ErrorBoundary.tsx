import React, { Component, ErrorInfo, ReactNode } from 'react';
import { AlertTriangle, RefreshCw, Home, ShieldAlert, Bug } from 'lucide-react';
import { openGoogleBugReportForm } from '../../context/BugReportContext';

interface GlobalErrorBoundaryProps {
  children: ReactNode;
  fallbackTitle?: string;
  onReset?: () => void;
}

interface GlobalErrorBoundaryState {
  hasError: boolean;
  error: Error | null;
  errorInfo: ErrorInfo | null;
}

/**
 * PRD V19.0 Section 15: Global Error Boundary
 * Traps unhandled React rendering exceptions and renders a branded recovery UI instead of a blank screen.
 */
export class GlobalErrorBoundary extends Component<GlobalErrorBoundaryProps, GlobalErrorBoundaryState> {
  constructor(props: GlobalErrorBoundaryProps) {
    super(props);
    this.state = {
      hasError: false,
      error: null,
      errorInfo: null
    };
  }

  static getDerivedStateFromError(error: Error): Partial<GlobalErrorBoundaryState> {
    return { hasError: true, error };
  }

  componentDidCatch(error: Error, errorInfo: ErrorInfo): void {
    console.error('[LPU TradeLearn GlobalErrorBoundary caught error]:', error, errorInfo);
    this.setState({ errorInfo });
  }

  handleReset = () => {
    this.setState({ hasError: false, error: null, errorInfo: null });
    if (this.props.onReset) {
      this.props.onReset();
    }
  };

  handleReload = () => {
    window.location.reload();
  };

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col items-center justify-center p-6 font-sans">
          <div className="w-full max-w-lg bg-background-card border border-rose-500/30 rounded-3xl p-8 shadow-2xl space-y-6 animate-fadeIn text-center relative overflow-hidden">
            <div className="absolute -right-16 -top-16 w-40 h-40 bg-rose-500/10 rounded-full blur-2xl pointer-events-none"></div>

            <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-rose-500/10 border border-rose-500/20 text-rose-400 text-xs font-mono font-bold">
              <ShieldAlert className="w-4 h-4" />
              <span>LPU TradeLearn System Guard</span>
            </div>

            <div className="w-16 h-16 rounded-2xl bg-rose-500/15 border border-rose-500/30 flex items-center justify-center mx-auto text-rose-400 shadow-lg">
              <AlertTriangle className="w-8 h-8" />
            </div>

            <div className="space-y-2">
              <h1 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
                {this.props.fallbackTitle || 'Something went wrong.'}
              </h1>
              <p className="text-xs sm:text-sm text-slate-400 max-w-sm mx-auto leading-relaxed">
                An unexpected interface issue occurred. Your paper account, virtual capital, and trade records are safe.
              </p>
            </div>

            {/* Developer context snippet in development */}
            {this.state.error && (
              <div className="p-3 bg-slate-900/90 border border-slate-800 rounded-xl text-left text-[11px] font-mono text-rose-300 max-h-24 overflow-auto">
                <span className="text-slate-500 block mb-0.5 font-bold">Error detail:</span>
                {this.state.error.message}
              </div>
            )}

            <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2 font-mono text-xs">
              <button
                onClick={this.handleReset}
                className="w-full sm:w-auto px-5 py-2.5 rounded-xl bg-trade-green hover:bg-emerald-500 text-slate-950 font-bold flex items-center justify-center space-x-2 transition shadow-md shadow-emerald-500/20"
              >
                <RefreshCw className="w-4 h-4" />
                <span>Try Again</span>
              </button>

              <button
                onClick={() => {
                  this.handleReset();
                  window.location.hash = '';
                }}
                className="w-full sm:w-auto px-5 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-750 text-white border border-slate-700 flex items-center justify-center space-x-2 transition"
              >
                <Home className="w-4 h-4 text-trade-accent" />
                <span>Go to Dashboard</span>
              </button>

              <button
                onClick={this.handleReload}
                className="w-full sm:w-auto px-4 py-2.5 rounded-xl bg-slate-900 hover:bg-slate-850 text-slate-300 border border-slate-800 flex items-center justify-center space-x-1.5 transition"
              >
                <span>Refresh</span>
              </button>

              <button
                type="button"
                onClick={openGoogleBugReportForm}
                className="w-full sm:w-auto px-4 py-2.5 rounded-xl bg-rose-500/15 hover:bg-rose-500/25 text-rose-300 border border-rose-500/30 flex items-center justify-center space-x-1.5 transition cursor-pointer"
                title="Open Bug Report Form"
                aria-label="Report a Bug"
              >
                <Bug className="w-4 h-4 text-rose-400" />
                <span>Report a Bug</span>
              </button>
            </div>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}

interface ComponentErrorBoundaryProps {
  children: ReactNode;
  componentName?: string;
  fallbackMessage?: string;
}

interface ComponentErrorBoundaryState {
  hasError: boolean;
  errorMessage: string | null;
}

/**
 * PRD V19.0 Section 14: Component-Level Error Boundary
 * Prevents single-component failures from crashing the whole page.
 */
export class ComponentErrorBoundary extends Component<ComponentErrorBoundaryProps, ComponentErrorBoundaryState> {
  constructor(props: ComponentErrorBoundaryProps) {
    super(props);
    this.state = {
      hasError: false,
      errorMessage: null
    };
  }

  static getDerivedStateFromError(error: Error): Partial<ComponentErrorBoundaryState> {
    return { hasError: true, errorMessage: error.message };
  }

  componentDidCatch(error: Error, errorInfo: ErrorInfo): void {
    console.warn(`[ComponentErrorBoundary: ${this.props.componentName || 'Widget'} failed]:`, error, errorInfo);
  }

  handleRetry = () => {
    this.setState({ hasError: false, errorMessage: null });
  };

  render() {
    if (this.state.hasError) {
      return (
        <div className="p-4 bg-background-card border border-rose-500/30 rounded-2xl text-slate-200 text-xs font-mono space-y-3">
          <div className="flex items-center space-x-2 text-rose-400 font-bold">
            <AlertTriangle className="w-4 h-4" />
            <span>{this.props.fallbackMessage || `${this.props.componentName || 'Component'} couldn't be loaded.`}</span>
          </div>
          <p className="text-slate-400 text-[11px] font-sans">
            A temporary display error occurred in this section. The rest of LPU TradeLearn remains functional.
          </p>
          <div className="flex items-center space-x-2">
            <button
              onClick={this.handleRetry}
              className="px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-white font-bold text-xs border border-slate-700 transition"
            >
              Retry
            </button>
            <button
              type="button"
              onClick={openGoogleBugReportForm}
              className="px-3 py-1.5 rounded-lg bg-rose-500/15 hover:bg-rose-500/25 text-rose-300 font-bold text-xs border border-rose-500/30 transition flex items-center space-x-1.5 cursor-pointer"
              title="Open Bug Report Form"
              aria-label="Report a Bug"
            >
              <Bug className="w-3.5 h-3.5 text-rose-400" />
              <span>Report a Bug</span>
            </button>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}

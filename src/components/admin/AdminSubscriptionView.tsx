import React, { useEffect, useState } from 'react';
import { 
  Users, 
  Crown, 
  IndianRupee, 
  TrendingUp, 
  AlertTriangle, 
  XCircle, 
  RefreshCw,
  Clock,
  ShieldCheck
} from 'lucide-react';
import { fetchAdminMetrics } from '../../services/subscriptionService';

export const AdminSubscriptionView: React.FC = () => {
  const [metrics, setMetrics] = useState<any>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const loadData = async () => {
    setIsLoading(true);
    setError(null);
    try {
      const data = await fetchAdminMetrics();
      setMetrics(data);
    } catch (err: any) {
      setError(err?.message || 'Failed to load admin metrics');
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  return (
    <div className="max-w-6xl mx-auto px-4 py-8 space-y-8 animate-fadeIn">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-800 pb-5">
        <div>
          <div className="inline-flex items-center space-x-2 px-2.5 py-1 rounded-md bg-amber-500/10 border border-amber-500/30 text-amber-400 text-xs font-mono font-semibold mb-2">
            <ShieldCheck className="w-3.5 h-3.5" />
            <span>ADMIN SUBSCRIPTION DASHBOARD</span>
          </div>
          <h1 className="text-3xl font-extrabold text-white tracking-tight">Subscription Analytics & Revenue</h1>
          <p className="text-xs sm:text-sm text-slate-400 mt-1">
            Real-time subscriber lifecycle metrics, plan distribution, and recurring revenue.
          </p>
        </div>

        <button
          onClick={loadData}
          disabled={isLoading}
          className="flex items-center space-x-2 px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-750 text-slate-200 border border-slate-700 text-xs font-mono transition disabled:opacity-50"
        >
          <RefreshCw className={`w-3.5 h-3.5 ${isLoading ? 'animate-spin' : ''}`} />
          <span>Refresh Data</span>
        </button>
      </div>

      {error && (
        <div className="p-4 rounded-xl bg-rose-500/10 border border-rose-500/30 text-rose-400 text-xs">
          {error}
        </div>
      )}

      {/* Primary KPI Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Total Users */}
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 space-y-2">
          <div className="flex items-center justify-between text-slate-400 text-xs font-mono">
            <span>TOTAL USERS</span>
            <Users className="w-4 h-4 text-sky-400" />
          </div>
          <div className="text-3xl font-black text-white font-mono">
            {metrics ? metrics.totalUsers : '—'}
          </div>
          <p className="text-[11px] text-slate-500">Registered platform accounts</p>
        </div>

        {/* PRO Subscribers */}
        <div className="bg-slate-900 border border-emerald-500/30 rounded-2xl p-5 space-y-2">
          <div className="flex items-center justify-between text-emerald-400 text-xs font-mono">
            <span>TOTAL PRO USERS</span>
            <Crown className="w-4 h-4 text-emerald-400" />
          </div>
          <div className="text-3xl font-black text-emerald-400 font-mono">
            {metrics ? metrics.proUsers : '—'}
          </div>
          <p className="text-[11px] text-emerald-500/70">
            {metrics?.paidProUsers ?? 0} Paid • {metrics?.developmentProUsers ?? 0} Dev Free
          </p>
        </div>

        {/* Monthly Recurring Revenue */}
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 space-y-2">
          <div className="flex items-center justify-between text-slate-400 text-xs font-mono">
            <span>MONTHLY MRR</span>
            <IndianRupee className="w-4 h-4 text-emerald-400" />
          </div>
          <div className="text-3xl font-black text-white font-mono">
            ₹{metrics ? metrics.revenue?.monthlySubscriptionRevenue?.toLocaleString('en-IN') : '0'}
          </div>
          <p className="text-[11px] text-slate-500">Excludes free development activations</p>
        </div>

        {/* Total Revenue */}
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 space-y-2">
          <div className="flex items-center justify-between text-slate-400 text-xs font-mono">
            <span>TOTAL REVENUE</span>
            <TrendingUp className="w-4 h-4 text-teal-400" />
          </div>
          <div className="text-3xl font-black text-teal-400 font-mono">
            ₹{metrics ? metrics.revenue?.totalSubscriptionRevenue?.toLocaleString('en-IN') : '0'}
          </div>
          <p className="text-[11px] text-slate-500">Cumulative paid subscriptions</p>
        </div>
      </div>

      {/* Subscription Breakdown Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Subscriber States */}
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 space-y-4">
          <h3 className="text-sm font-bold text-white font-mono tracking-wide">SUBSCRIPTION STATUS BREAKDOWN</h3>
          <div className="space-y-3">
            <div className="flex items-center justify-between p-3 rounded-xl bg-slate-850 border border-slate-800 text-xs">
              <span className="text-slate-300">Free Tier Users</span>
              <span className="font-bold text-slate-400 font-mono">{metrics?.freeUsers ?? 0}</span>
            </div>
            <div className="flex items-center justify-between p-3 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-xs">
              <span className="text-emerald-300">Internal / Development PRO Users (₹0)</span>
              <span className="font-bold text-emerald-400 font-mono">{metrics?.developmentProUsers ?? 0}</span>
            </div>
            <div className="flex items-center justify-between p-3 rounded-xl bg-slate-850 border border-slate-800 text-xs">
              <span className="text-slate-300">Paid Active PRO Subscriptions (₹40)</span>
              <span className="font-bold text-teal-400 font-mono">{metrics?.paidProUsers ?? 0}</span>
            </div>
            <div className="flex items-center justify-between p-3 rounded-xl bg-slate-850 border border-slate-800 text-xs">
              <span className="text-slate-300 flex items-center space-x-1.5">
                <Clock className="w-3.5 h-3.5 text-amber-400" />
                <span>Cancelled (Ending at Period End)</span>
              </span>
              <span className="font-bold text-amber-400 font-mono">{metrics?.cancelledSubscriptions ?? 0}</span>
            </div>
            <div className="flex items-center justify-between p-3 rounded-xl bg-slate-850 border border-slate-800 text-xs">
              <span className="text-slate-300 flex items-center space-x-1.5">
                <AlertTriangle className="w-3.5 h-3.5 text-rose-400" />
                <span>Past Due Subscriptions</span>
              </span>
              <span className="font-bold text-rose-400 font-mono">{metrics?.pastDueSubscriptions ?? 0}</span>
            </div>
            <div className="flex items-center justify-between p-3 rounded-xl bg-slate-850 border border-slate-800 text-xs">
              <span className="text-slate-300 flex items-center space-x-1.5">
                <XCircle className="w-3.5 h-3.5 text-slate-500" />
                <span>Expired Subscriptions</span>
              </span>
              <span className="font-bold text-slate-500 font-mono">{metrics?.expiredSubscriptions ?? 0}</span>
            </div>
          </div>
        </div>

        {/* Pricing & Plan Details */}
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 space-y-4">
          <h3 className="text-sm font-bold text-white font-mono tracking-wide">ACTIVE PRICING TIERS</h3>
          <div className="p-4 rounded-xl bg-slate-850 border border-slate-750 space-y-3">
            <div className="flex items-center justify-between">
              <div>
                <span className="text-sm font-bold text-white">LPU TradeLearn PRO</span>
                <span className="ml-2 text-[10px] font-mono text-emerald-400 bg-emerald-500/15 px-2 py-0.5 rounded-full border border-emerald-500/30">
                  INTRODUCTORY LAUNCH
                </span>
              </div>
              <span className="text-lg font-black text-white font-mono">₹40 / mo</span>
            </div>
            <p className="text-xs text-slate-400 leading-relaxed">
              Provides full access to Advanced AI Coach, Strategy Builder, Multi-Timeframe Backtester, and Advanced Analytics. Managed authoritatively via MongoDB `plans` collection.
            </p>
            <div className="text-[11px] font-mono text-slate-500 pt-2 border-t border-slate-800 flex items-center justify-between">
              <span>Provider: Razorpay Subscriptions (INR)</span>
              <span>Mode: {metrics?.paymentMode || 'test'}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

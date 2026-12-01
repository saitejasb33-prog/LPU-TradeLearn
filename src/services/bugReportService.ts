import {
  BugReport,
  CreateBugReportInput,
  BugReportFilterOptions,
  BugReportStats,
  BugStatus
} from '../types';
import { getActiveSessionUserId } from './userAccountService';
import { saveBugReportToSupabase } from './supabaseDbService';

const API_BASE = '/api';

function getAuthHeaders(explicitUserId?: string): HeadersInit {
  const userId = explicitUserId || getActiveSessionUserId() || 'guest_user';
  return {
    'Content-Type': 'application/json',
    'x-user-id': userId,
    'Authorization': 'Bearer ' + userId
  };
}

export const BUG_REPORT_EMAIL_DESTINATION = 'creator197681@gmail.com';

/**
 * Collects safe, non-sensitive client diagnostics for bug reports.
 * NEVER captures passwords, auth tokens, or private secrets.
 */
export function collectSafeClientDiagnostics(): {
  browser: string;
  operatingSystem: string;
  device: string;
  screenWidth: number;
  screenHeight: number;
  appVersion: string;
} {
  const ua = typeof navigator !== 'undefined' ? navigator.userAgent : '';
  
  // Detect Browser
  let browser = 'Unknown Browser';
  if (ua.includes('Edg/')) {
    browser = 'Microsoft Edge ' + (ua.match(/Edg\/([\d.]+)/)?.[1] || '');
  } else if (ua.includes('Chrome/')) {
    browser = 'Google Chrome ' + (ua.match(/Chrome\/([\d.]+)/)?.[1] || '');
  } else if (ua.includes('Firefox/')) {
    browser = 'Mozilla Firefox ' + (ua.match(/Firefox\/([\d.]+)/)?.[1] || '');
  } else if (ua.includes('Safari/') && !ua.includes('Chrome')) {
    browser = 'Apple Safari ' + (ua.match(/Version\/([\d.]+)/)?.[1] || '');
  }

  // Detect OS
  let operatingSystem = 'Unknown OS';
  if (ua.includes('Windows NT 10.0')) operatingSystem = 'Windows 10 / 11';
  else if (ua.includes('Windows NT')) operatingSystem = 'Windows';
  else if (ua.includes('Mac OS X')) operatingSystem = 'macOS ' + (ua.match(/Mac OS X ([\d_]+)/)?.[1]?.replace(/_/g, '.') || '');
  else if (ua.includes('Android')) operatingSystem = 'Android';
  else if (ua.includes('iPhone') || ua.includes('iPad')) operatingSystem = 'iOS';
  else if (ua.includes('Linux')) operatingSystem = 'Linux';

  // Detect Device
  const width = typeof window !== 'undefined' ? window.innerWidth : 1280;
  const height = typeof window !== 'undefined' ? window.innerHeight : 800;
  let device = 'Desktop';
  if (width < 768) device = 'Mobile';
  else if (width < 1024) device = 'Tablet';

  return {
    browser: browser.trim(),
    operatingSystem,
    device,
    screenWidth: width,
    screenHeight: height,
    appVersion: 'v41.2.0'
  };
}

/**
 * Submits a new bug report to the backend.
 * Delivers directly to creator197681@gmail.com and records safe diagnostics.
 */
export async function createBugReport(
  input: CreateBugReportInput,
  userId?: string
): Promise<{
  bugReport: BugReport;
  emailSent: boolean;
  message: string;
}> {
  const diagnostics = collectSafeClientDiagnostics();
  
  const payload = {
    ...diagnostics,
    ...input
  };

  const res = await fetch(API_BASE + '/bug-reports', {
    method: 'POST',
    headers: getAuthHeaders(userId),
    body: JSON.stringify(payload)
  });

  const data = await res.json().catch(() => ({}));
  if (!res.ok || data.emailSent === false) {
    throw new Error(data?.error?.message || data?.message || 'Unable to send the bug report right now. Please try again.');
  }

  // Authoritatively record to Supabase public.bug_reports table (V44 Section 17, 27)
  saveBugReportToSupabase({
    userId,
    referenceId: data.bugReport?.referenceId || `BUG-${Date.now()}`,
    title: input.title,
    description: input.description,
    category: input.category,
    severity: input.severity,
    stepsToReproduce: input.stepsToReproduce,
    expectedResult: input.expectedResult,
    actualResult: input.actualResult,
    screenshotUrl: input.screenshotUrl,
    currentPage: input.currentPage,
    device: diagnostics.device,
    browser: diagnostics.browser
  }).catch(err => console.warn('[BugReportService] Supabase bug report save notice:', err));

  return {
    bugReport: data.bugReport,
    emailSent: true,
    message: data.message || 'Bug report submitted successfully.'
  };
}

/**
 * Admin: Fetches filtered list of bug reports with stats.
 */
export async function getAdminBugReports(
  options: BugReportFilterOptions = {}
): Promise<{ total: number; bugReports: BugReport[]; stats: BugReportStats }> {
  const params = new URLSearchParams();
  if (options.status && options.status !== 'ALL') params.set('status', options.status);
  if (options.category && options.category !== 'ALL') params.set('category', options.category);
  if (options.severity && options.severity !== 'ALL') params.set('severity', options.severity);
  if (options.search) params.set('search', options.search);
  if (options.page) params.set('page', String(options.page));
  if (options.limit) params.set('limit', String(options.limit));

  const qs = params.toString() ? '?' + params.toString() : '';
  const res = await fetch(API_BASE + '/admin/bug-reports' + qs, {
    headers: getAuthHeaders()
  });

  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    throw new Error(data?.error?.message || 'Failed to fetch admin bug reports');
  }

  return {
    total: data.total || 0,
    bugReports: data.bugReports || [],
    stats: data.stats || {
      total: 0,
      open: 0,
      inReview: 0,
      inProgress: 0,
      resolved: 0,
      closed: 0,
      duplicate: 0,
      wontFix: 0,
      critical: 0,
      high: 0
    }
  };
}

/**
 * Admin: Updates bug report status and/or admin response notes.
 */
export async function updateBugReportStatus(
  id: string,
  status?: BugStatus,
  adminNotes?: string
): Promise<BugReport> {
  const res = await fetch(API_BASE + '/admin/bug-reports/' + id, {
    method: 'PATCH',
    headers: getAuthHeaders(),
    body: JSON.stringify({ status, adminNotes })
  });

  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    throw new Error(data?.error?.message || 'Failed to update bug report');
  }

  return data.bugReport;
}

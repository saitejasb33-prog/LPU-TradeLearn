import { getCollection } from '../db.ts';

export const BUG_CATEGORIES = [
  'LOGIN / AUTHENTICATION',
  'GOOGLE LOGIN',
  'DASHBOARD',
  'LEARNING',
  'CHARTS',
  'CHART TRAINING',
  'LIVE PRACTICE',
  'PAPER TRADING',
  'ORDERS',
  'POSITIONS',
  'P&L / BALANCE',
  'PORTFOLIO',
  'JOURNAL',
  'STRATEGIES',
  'BACKTESTING',
  'ANALYTICS',
  'AI COACH',
  'PROFILE',
  'LANGUAGE',
  'THEME',
  'RESPONSIVE / MOBILE',
  'UI / DESIGN',
  'PERFORMANCE',
  'OTHER'
] as const;

export type BugCategory = (typeof BUG_CATEGORIES)[number];

export type BugSeverity = 'LOW' | 'MEDIUM' | 'HIGH' | 'CRITICAL';

export type BugStatus = 
  | 'OPEN' 
  | 'IN_REVIEW' 
  | 'IN_PROGRESS' 
  | 'RESOLVED' 
  | 'CLOSED' 
  | 'DUPLICATE' 
  | 'WONT_FIX';

export interface BugReportDocument {
  _id: string;
  referenceId: string;
  userId: string;
  userEmail?: string;
  userName?: string;
  title: string;
  description: string;
  category: BugCategory;
  severity: BugSeverity;
  stepsToReproduce?: string;
  expectedResult?: string;
  actualResult?: string;
  screenshotUrl?: string; // Base64 data URL or uploaded asset path
  currentPage: string;
  device: string;
  browser: string;
  operatingSystem: string;
  screenWidth: number;
  screenHeight: number;
  language: string;
  theme: string;
  experienceLevel: string;
  appVersion: string;
  errorId?: string;
  errorStack?: string;
  status: BugStatus;
  adminNotes?: string;
  emailSent?: boolean;
  emailSentAt?: string;
  emailError?: string;
  createdAt: string;
  updatedAt: string;
  resolvedAt?: string;
}

export interface BugReportFilterOptions {
  status?: BugStatus | 'ALL';
  category?: BugCategory | 'ALL';
  severity?: BugSeverity | 'ALL';
  search?: string;
  page?: number;
  limit?: number;
}

export interface BugReportStats {
  total: number;
  open: number;
  inReview: number;
  inProgress: number;
  resolved: number;
  closed: number;
  duplicate: number;
  wontFix: number;
  critical: number;
  high: number;
}

export async function initBugReportCollection() {
  try {
    const col = await getCollection('bugReports');
    await col.createIndex({ referenceId: 1 }, { unique: true });
    await col.createIndex({ userId: 1, createdAt: -1 });
    await col.createIndex({ status: 1, createdAt: -1 });
    await col.createIndex({ category: 1 });
    await col.createIndex({ severity: 1 });
    await col.createIndex({ createdAt: -1 });
    console.log('[BugReportModel] Collection & indexes initialized successfully');
  } catch (err) {
    console.error('[BugReportModel] Error initializing bug report indexes:', err);
  }
}

function generateReferenceId(): string {
  const num = Math.floor(1000 + Math.random() * 9000);
  return `TM-BUG-${num}`;
}

export async function createBugReportInDb(
  reportData: Omit<BugReportDocument, '_id' | 'referenceId' | 'status' | 'createdAt' | 'updatedAt'>
): Promise<BugReportDocument> {
  const col = await getCollection('bugReports');
  const now = new Date().toISOString();
  
  // Try up to 5 times to generate a collision-free reference ID
  let referenceId = generateReferenceId();
  for (let i = 0; i < 5; i++) {
    const existing = await col.findOne({ referenceId });
    if (!existing) break;
    referenceId = generateReferenceId();
  }

  const docId = `bug_${Date.now()}_${Math.random().toString(36).substring(2, 9)}`;
  const doc: BugReportDocument = {
    _id: docId,
    referenceId,
    ...reportData,
    status: 'OPEN',
    emailSent: reportData.emailSent ?? false,
    emailSentAt: reportData.emailSentAt,
    emailError: reportData.emailError,
    createdAt: now,
    updatedAt: now
  };

  await col.insertOne(doc);
  return doc;
}

export async function updateBugReportEmailStatusInDb(
  id: string,
  emailSent: boolean,
  emailSentAt?: string,
  emailError?: string
): Promise<void> {
  const col = await getCollection('bugReports');
  const now = new Date().toISOString();
  await col.updateOne(
    { _id: id },
    {
      $set: {
        emailSent,
        emailSentAt: emailSentAt || (emailSent ? now : undefined),
        emailError: emailError || undefined,
        updatedAt: now
      }
    }
  );
}

export async function findBugReportsByUserId(userId: string): Promise<BugReportDocument[]> {
  const col = await getCollection('bugReports');
  const cursor: any = await col.find({ userId });
  return await cursor.sort({ createdAt: -1 }).toArray();
}

export async function findBugReportById(id: string): Promise<BugReportDocument | null> {
  const col = await getCollection('bugReports');
  return await col.findOne({ $or: [{ _id: id }, { referenceId: id }] });
}

export async function findAllBugReportsAdmin(
  options: BugReportFilterOptions = {}
): Promise<{ reports: BugReportDocument[]; total: number }> {
  const col = await getCollection('bugReports');
  const query: any = {};

  if (options.status && options.status !== 'ALL') {
    query.status = options.status;
  }
  if (options.category && options.category !== 'ALL') {
    query.category = options.category;
  }
  if (options.severity && options.severity !== 'ALL') {
    query.severity = options.severity;
  }
  if (options.search && options.search.trim()) {
    const term = options.search.trim();
    const regex = new RegExp(term, 'i');
    query.$or = [
      { referenceId: regex },
      { title: regex },
      { description: regex },
      { userEmail: regex },
      { userName: regex }
    ];
  }

  const page = Math.max(1, options.page || 1);
  const limit = Math.max(1, Math.min(100, options.limit || 50));
  const skip = (page - 1) * limit;

  const cursor: any = await col.find(query);
  const [reports, total] = await Promise.all([
    cursor.sort({ createdAt: -1 }).skip(skip).limit(limit).toArray(),
    col.countDocuments(query)
  ]);

  return { reports, total };
}

export async function updateBugReportAdmin(
  id: string,
  update: {
    status?: BugStatus;
    adminNotes?: string;
  }
): Promise<BugReportDocument | null> {
  const col = await getCollection('bugReports');
  const now = new Date().toISOString();
  
  const setFields: any = {
    updatedAt: now
  };

  if (update.status) {
    setFields.status = update.status;
    if (update.status === 'RESOLVED' || update.status === 'CLOSED') {
      setFields.resolvedAt = now;
    }
  }

  if (typeof update.adminNotes === 'string') {
    setFields.adminNotes = update.adminNotes;
  }

  const result = await col.findOneAndUpdate(
    { $or: [{ _id: id }, { referenceId: id }] },
    { $set: setFields },
    { returnDocument: 'after' }
  );

  return (result as any)?.value || (result as any) || null;
}

export async function getBugReportMetrics(): Promise<BugReportStats> {
  const col = await getCollection('bugReports');
  const cursor: any = await col.find({});
  const allReports = await cursor.toArray();

  const stats: BugReportStats = {
    total: allReports.length,
    open: 0,
    inReview: 0,
    inProgress: 0,
    resolved: 0,
    closed: 0,
    duplicate: 0,
    wontFix: 0,
    critical: 0,
    high: 0
  };

  for (const r of allReports) {
    if (r.status === 'OPEN') stats.open++;
    else if (r.status === 'IN_REVIEW') stats.inReview++;
    else if (r.status === 'IN_PROGRESS') stats.inProgress++;
    else if (r.status === 'RESOLVED') stats.resolved++;
    else if (r.status === 'CLOSED') stats.closed++;
    else if (r.status === 'DUPLICATE') stats.duplicate++;
    else if (r.status === 'WONT_FIX') stats.wontFix++;

    if (r.severity === 'CRITICAL') stats.critical++;
    else if (r.severity === 'HIGH') stats.high++;
  }

  return stats;
}

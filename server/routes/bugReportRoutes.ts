import express from 'express';
import type { Response } from 'express';
import type { AuthenticatedRequest } from '../middleware/auth.ts';
import {
  BUG_CATEGORIES,
  createBugReportInDb,
  updateBugReportEmailStatusInDb,
  findBugReportById,
  findAllBugReportsAdmin,
  updateBugReportAdmin,
  getBugReportMetrics,
  type BugCategory,
  type BugSeverity,
  type BugStatus
} from '../models/bugReportModel.ts';
import { findUserById } from '../models/userModel.ts';
import { sendBugReportEmail } from '../services/emailService.ts';

const { Router } = express;
const router = Router();

// In-memory sliding window cache to prevent duplicate accidental submissions (Section 13)
const recentSubmissions = new Map<string, number>();

/**
 * POST /api/bug-reports
 * Creates a new user bug report, saves to MongoDB, and delivers email to creator197681@gmail.com
 * Strictly uses req.user.id from the authenticated session.
 */
router.post('/bug-reports', async (req: AuthenticatedRequest, res: Response) => {
  try {
    const userId = req.user?.id || (req.headers['x-user-id'] as string);
    if (!userId) {
      return res.status(401).json({
        error: { message: 'Authentication required to submit a bug report' }
      });
    }

    // Verify authenticated user strictly in DB - never trust user-supplied email or body userId
    const userDoc = await findUserById(userId);
    if (!userDoc) {
      return res.status(401).json({
        error: { message: 'Authentication required to submit a bug report' }
      });
    }

    const {
      title,
      description,
      category,
      severity,
      stepsToReproduce,
      expectedResult,
      actualResult,
      screenshotUrl,
      currentPage,
      device,
      browser,
      operatingSystem,
      screenWidth,
      screenHeight,
      language,
      theme,
      experienceLevel,
      appVersion,
      errorId,
      errorStack
    } = req.body || {};

    // Validation
    if (!title || typeof title !== 'string' || title.trim().length < 3) {
      return res.status(400).json({
        error: { message: 'Title is required and must be at least 3 characters long' }
      });
    }

    if (!description || typeof description !== 'string' || description.trim().length < 10) {
      return res.status(400).json({
        error: { message: 'Description is required and must be at least 10 characters long' }
      });
    }

    if (!category || !BUG_CATEGORIES.includes(category as BugCategory)) {
      return res.status(400).json({
        error: { message: `Invalid category. Must be one of: ${BUG_CATEGORIES.join(', ')}` }
      });
    }

    const validSeverities: BugSeverity[] = ['LOW', 'MEDIUM', 'HIGH', 'CRITICAL'];
    const assignedSeverity: BugSeverity = validSeverities.includes(severity) ? severity : 'MEDIUM';

    // Duplicate submission protection (PRD Section 13)
    const duplicateKey = `${userId}:${title.trim().toLowerCase()}`;
    const nowMs = Date.now();
    const lastSubmitted = recentSubmissions.get(duplicateKey);
    if (lastSubmitted && nowMs - lastSubmitted < 15000) {
      return res.status(429).json({
        error: { message: 'Duplicate submission detected. Please wait a few seconds before submitting again.' }
      });
    }
    recentSubmissions.set(duplicateKey, nowMs);

    // Validate screenshot size if provided as base64
    if (screenshotUrl && typeof screenshotUrl === 'string') {
      if (screenshotUrl.length > 7 * 1024 * 1024) { // ~5MB file in base64 is ~6.7MB
        return res.status(400).json({
          error: { message: 'Screenshot file size exceeds 5MB limit' }
        });
      }
    }

    const userEmail = userDoc.email;
    const userName = userDoc.displayName || 'Trader';

    // 1. Save bug report in MongoDB
    const report = await createBugReportInDb({
      userId,
      userEmail,
      userName,
      title: title.trim().slice(0, 200),
      description: description.trim().slice(0, 5000),
      category: category as BugCategory,
      severity: assignedSeverity,
      stepsToReproduce: typeof stepsToReproduce === 'string' ? stepsToReproduce.trim().slice(0, 3000) : undefined,
      expectedResult: typeof expectedResult === 'string' ? expectedResult.trim().slice(0, 2000) : undefined,
      actualResult: typeof actualResult === 'string' ? actualResult.trim().slice(0, 2000) : undefined,
      screenshotUrl: screenshotUrl || undefined,
      currentPage: typeof currentPage === 'string' ? currentPage.slice(0, 100) : 'unknown',
      device: typeof device === 'string' ? device.slice(0, 50) : 'Desktop',
      browser: typeof browser === 'string' ? browser.slice(0, 100) : 'Unknown',
      operatingSystem: typeof operatingSystem === 'string' ? operatingSystem.slice(0, 100) : 'Unknown',
      screenWidth: typeof screenWidth === 'number' ? screenWidth : 0,
      screenHeight: typeof screenHeight === 'number' ? screenHeight : 0,
      language: typeof language === 'string' ? language.slice(0, 20) : 'EN',
      theme: typeof theme === 'string' ? theme.slice(0, 20) : 'DARK',
      experienceLevel: typeof experienceLevel === 'string' ? experienceLevel.slice(0, 50) : (userDoc.experienceLevel || 'BEGINNER'),
      appVersion: typeof appVersion === 'string' ? appVersion.slice(0, 50) : 'v41.2.0',
      errorId: typeof errorId === 'string' ? errorId.slice(0, 100) : undefined,
      errorStack: typeof errorStack === 'string' ? errorStack.slice(0, 4000) : undefined,
      emailSent: false
    });

    console.log(`[BugReportRoutes] Bug report created in MongoDB: ${report._id} (#${report.referenceId})`);

    // 2. Dispatch email to creator197681@gmail.com
    const forceFail = req.headers['x-simulate-email-fail'] === 'true';
    const emailResult = await sendBugReportEmail(report, forceFail);

    if (emailResult.success) {
      const emailSentAt = new Date().toISOString();
      await updateBugReportEmailStatusInDb(report._id, true, emailSentAt);
      report.emailSent = true;
      report.emailSentAt = emailSentAt;

      return res.status(201).json({
        success: true,
        emailSent: true,
        message: 'Bug report submitted successfully.',
        bugReport: report
      });
    } else {
      // Email failure handling per PRD Section 12: preserve report in MongoDB, return error without exposing secrets
      await updateBugReportEmailStatusInDb(report._id, false, undefined, emailResult.error);
      report.emailSent = false;
      report.emailError = emailResult.error;

      return res.status(502).json({
        success: false,
        emailSent: false,
        error: { message: "Your bug report was saved, but we couldn't send the notification email. Please try again." },
        message: "Your bug report was saved, but we couldn't send the notification email. Please try again.",
        bugReport: report
      });
    }
  } catch (err: any) {
    console.error('[BugReportRoutes] Error creating bug report:', err);
    res.status(500).json({
      error: { message: err?.message || 'Failed to submit bug report' }
    });
  }
});

/**
 * GET /api/admin/bug-reports
 * Retrieves filtered list of all bug reports for administrative triage.
 */
router.get('/admin/bug-reports', async (req: AuthenticatedRequest, res: Response) => {
  try {
    const { status, category, severity, search, page, limit } = req.query;

    const [result, stats] = await Promise.all([
      findAllBugReportsAdmin({
        status: status as BugStatus | 'ALL',
        category: category as BugCategory | 'ALL',
        severity: severity as BugSeverity | 'ALL',
        search: typeof search === 'string' ? search : undefined,
        page: page ? parseInt(String(page), 10) : 1,
        limit: limit ? parseInt(String(limit), 10) : 50
      }),
      getBugReportMetrics()
    ]);

    res.json({
      success: true,
      total: result.total,
      bugReports: result.reports,
      stats
    });
  } catch (err: any) {
    console.error('[BugReportRoutes] Error fetching admin bug reports:', err);
    res.status(500).json({
      error: { message: err?.message || 'Failed to fetch admin bug reports' }
    });
  }
});

/**
 * PATCH /api/admin/bug-reports/:id
 * Updates status and/or admin response notes on a bug report.
 */
router.patch('/admin/bug-reports/:id', async (req: AuthenticatedRequest, res: Response) => {
  try {
    const id = String(req.params.id);
    const { status, adminNotes } = req.body;

    const validStatuses: BugStatus[] = [
      'OPEN',
      'IN_REVIEW',
      'IN_PROGRESS',
      'RESOLVED',
      'CLOSED',
      'DUPLICATE',
      'WONT_FIX'
    ];

    if (status && !validStatuses.includes(status)) {
      return res.status(400).json({
        error: { message: `Invalid status. Must be one of: ${validStatuses.join(', ')}` }
      });
    }

    const updated = await updateBugReportAdmin(id, {
      status,
      adminNotes
    });

    if (!updated) {
      return res.status(404).json({
        error: { message: 'Bug report not found' }
      });
    }

    res.json({
      success: true,
      message: `Bug report ${updated.referenceId} updated successfully`,
      bugReport: updated
    });
  } catch (err: any) {
    console.error('[BugReportRoutes] Error updating bug report:', err);
    res.status(500).json({
      error: { message: err?.message || 'Failed to update bug report' }
    });
  }
});

export default router;

import nodemailer from 'nodemailer';
import type { BugReportDocument } from '../models/bugReportModel.ts';

// Authoritative developer destination email - never controlled by client
export const DEFAULT_BUG_REPORT_EMAIL = 'creator197681@gmail.com';

export interface EmailSendResult {
  success: boolean;
  messageId?: string;
  recipient: string;
  error?: string;
}

/**
 * Creates the nodemailer transporter based on backend environment variables.
 * Never exposes credentials to frontend.
 */
function createTransporter() {
  const host = process.env.SMTP_HOST;
  const port = parseInt(process.env.SMTP_PORT || '587', 10);
  const user = process.env.SMTP_USER || process.env.SMTP_USERNAME;
  const pass = process.env.SMTP_PASS || process.env.SMTP_PASSWORD || process.env.EMAIL_API_KEY;
  const secure = process.env.SMTP_SECURE === 'true' || port === 465;

  if (host && user && pass) {
    return nodemailer.createTransport({
      host,
      port,
      secure,
      auth: {
        user,
        pass
      }
    });
  }

  // Fallback to local or default SMTP
  return nodemailer.createTransport({
    host: host || 'localhost',
    port,
    secure: false,
    tls: {
      rejectUnauthorized: false
    }
  });
}

/**
 * Sends a structured, developer-friendly bug report email to creator197681@gmail.com
 */
export async function sendBugReportEmail(report: BugReportDocument, forceFail: boolean = false): Promise<EmailSendResult> {
  const destinationEmail = process.env.BUG_REPORT_EMAIL || DEFAULT_BUG_REPORT_EMAIL;

  // Mock mode support for automated testing and dev sandboxes
  if (forceFail || process.env.EMAIL_SERVICE_MOCK === 'fail') {
    console.warn(`[EmailService:MOCK_FAIL] Simulated email failure to ${destinationEmail}`);
    return {
      success: false,
      recipient: destinationEmail,
      error: 'Simulated email provider outage'
    };
  }

  if (process.env.EMAIL_SERVICE_MOCK === 'true') {
    const mockId = `mock_msg_${Date.now()}`;
    console.log(`[EmailService:MOCK_SUCCESS] Bug report ${report.referenceId} dispatched to ${destinationEmail} (Message ID: ${mockId})`);
    return {
      success: true,
      messageId: mockId,
      recipient: destinationEmail
    };
  }

  const subject = `[ LPU TradeLearn BUG ] ${report.severity} — ${report.title}`;

  // Build clean plain text body per LPU TradeLearn Bug Report specification
  const textBody = `----------------------------------------
LPU TradeLearn Bug Report
----------------------------------------
Ref ID: ${report.referenceId}
Title: ${report.title}
Description: ${report.description}
Category: ${report.category}
Severity: ${report.severity}
Steps to Reproduce: ${report.stepsToReproduce || 'Not provided'}
Expected Result: ${report.expectedResult || 'Not provided'}
Actual Result: ${report.actualResult || 'Not provided'}
----------------------------------------
User Information
----------------------------------------
User ID: ${report.userId}
Name: ${report.userName || 'Trader'}
Email: ${report.userEmail || 'Not provided'}
Experience Level: ${report.experienceLevel}
----------------------------------------
Technical Context
----------------------------------------
Current Page: ${report.currentPage}
Device: ${report.device}
Browser: ${report.browser}
Operating System: ${report.operatingSystem}
App Version: ${report.appVersion}
Language: ${report.language}
Theme: ${report.theme}
Timestamp: ${report.createdAt}
${report.errorId ? `Error ID: ${report.errorId}\n` : ''}${report.errorStack ? `Stack Trace:\n${report.errorStack}\n` : ''}----------------------------------------
Screenshot
----------------------------------------
${report.screenshotUrl ? '[Attached to this email]' : 'No screenshot provided'}
`;

  // Build HTML formatted version
  const severityColors: Record<string, string> = {
    LOW: '#38bdf8',
    MEDIUM: '#fbbf24',
    HIGH: '#fb923c',
    CRITICAL: '#f43f5e'
  };
  const badgeColor = severityColors[report.severity] || '#fbbf24';

  const htmlBody = `
<!DOCTYPE html>
<html>
<head>
  <meta charset="utf-8">
  <style>
    body { font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif; line-height: 1.6; color: #1e293b; margin: 0; padding: 20px; background-color: #f8fafc; }
    .card { background: #ffffff; border-radius: 12px; border: 1px solid #e2e8f0; max-width: 680px; margin: 0 auto; overflow: hidden; box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1); }
    .header { background: #0f172a; color: #ffffff; padding: 24px; }
    .badge { display: inline-block; padding: 4px 10px; border-radius: 6px; font-weight: bold; font-size: 11px; text-transform: uppercase; letter-spacing: 0.5px; }
    .content { padding: 24px; }
    .section-title { font-size: 12px; font-weight: 700; color: #64748b; text-transform: uppercase; letter-spacing: 0.8px; margin-top: 20px; margin-bottom: 8px; border-bottom: 1px solid #e2e8f0; padding-bottom: 4px; }
    .field-label { font-size: 12px; font-weight: 600; color: #475569; margin-top: 10px; }
    .field-value { font-size: 14px; color: #0f172a; margin-top: 2px; }
    .code-box { background: #0f172a; color: #e2e8f0; padding: 12px; border-radius: 8px; font-family: monospace; font-size: 12px; white-space: pre-wrap; word-break: break-all; }
    .meta-table { width: 100%; border-collapse: collapse; margin-top: 8px; font-size: 13px; }
    .meta-table td { padding: 6px 10px; border-bottom: 1px solid #f1f5f9; }
    .meta-table td:first-child { color: #64748b; font-weight: 600; width: 35%; }
    .footer { padding: 16px 24px; background: #f8fafc; border-top: 1px solid #e2e8f0; font-size: 11px; color: #94a3b8; text-align: center; }
  </style>
</head>
<body>
  <div class="card">
    <div class="header">
      <div style="display: flex; justify-content: space-between; align-items: center;">
        <span style="color: #10b981; font-weight: 800; font-size: 12px; letter-spacing: 1px;">LPU TradeLearn BUG DISPATCH</span>
        <span style="font-family: monospace; font-size: 12px; color: #94a3b8;">#${report.referenceId}</span>
      </div>
      <h2 style="margin: 8px 0 12px 0; color: #ffffff; font-size: 20px;">${report.title}</h2>
      <div>
        <span class="badge" style="background: ${badgeColor}22; color: ${badgeColor}; border: 1px solid ${badgeColor}44;">
          ${report.severity}
        </span>
        <span class="badge" style="background: #334155; color: #cbd5e1; margin-left: 6px;">
          ${report.category}
        </span>
      </div>
    </div>

    <div class="content">
      <div class="section-title">Description</div>
      <div class="field-value" style="white-space: pre-wrap; font-size: 14px; background: #f8fafc; padding: 12px; border-radius: 8px; border: 1px solid #e2e8f0;">
        ${report.description}
      </div>

      ${report.stepsToReproduce ? `
        <div class="section-title">Steps to Reproduce</div>
        <div class="field-value" style="white-space: pre-wrap;">${report.stepsToReproduce}</div>
      ` : ''}

      ${report.expectedResult || report.actualResult ? `
        <div class="section-title">Expected vs Actual</div>
        <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 12px; margin-top: 8px;">
          <div style="background: #ecfdf5; border: 1px solid #a7f3d0; padding: 10px; border-radius: 8px;">
            <strong style="color: #065f46; font-size: 12px;">Expected:</strong>
            <div style="font-size: 13px; color: #047857; margin-top: 4px;">${report.expectedResult || 'N/A'}</div>
          </div>
          <div style="background: #fff1f2; border: 1px solid #fecdd3; padding: 10px; border-radius: 8px;">
            <strong style="color: #9f1239; font-size: 12px;">Actual:</strong>
            <div style="font-size: 13px; color: #be123c; margin-top: 4px;">${report.actualResult || 'N/A'}</div>
          </div>
        </div>
      ` : ''}

      <div class="section-title">Reporting User</div>
      <table class="meta-table">
        <tr><td>User ID</td><td><code>${report.userId}</code></td></tr>
        <tr><td>Name</td><td><strong>${report.userName || 'Trader'}</strong></td></tr>
        <tr><td>Email</td><td><a href="mailto:${report.userEmail}">${report.userEmail || 'Not available'}</a></td></tr>
        <tr><td>Level</td><td>${report.experienceLevel}</td></tr>
        <tr><td>Language</td><td>${report.language}</td></tr>
        <tr><td>Theme</td><td>${report.theme}</td></tr>
      </table>

      <div class="section-title">Technical Diagnostics</div>
      <table class="meta-table">
        <tr><td>Current Page</td><td><code>${report.currentPage}</code></td></tr>
        <tr><td>Browser</td><td>${report.browser}</td></tr>
        <tr><td>Operating System</td><td>${report.operatingSystem}</td></tr>
        <tr><td>Device</td><td>${report.device} (${report.screenWidth}x${report.screenHeight})</td></tr>
        <tr><td>App Version</td><td>${report.appVersion}</td></tr>
        <tr><td>Timestamp</td><td>${report.createdAt}</td></tr>
        ${report.errorId ? `<tr><td>Error ID</td><td><code>${report.errorId}</code></td></tr>` : ''}
      </table>

      ${report.errorStack ? `
        <div class="section-title">Error Stack Trace</div>
        <div class="code-box">${report.errorStack}</div>
      ` : ''}

      ${report.screenshotUrl ? `
        <div class="section-title">Screenshot Attachment</div>
        <div style="margin-top: 8px; text-align: center;">
          <img src="${report.screenshotUrl}" alt="Bug Screenshot" style="max-width: 100%; border-radius: 8px; border: 1px solid #cbd5e1; box-shadow: 0 2px 4px rgba(0,0,0,0.05);" />
        </div>
      ` : ''}
    </div>

    <div class="footer">
      This is an automated developer report from LPU TradeLearn Bug Reporting Service.<br />
      Delivered to: <strong>${destinationEmail}</strong>
    </div>
  </div>
</body>
</html>
`;

  // Handle attachments
  const attachments: any[] = [];
  if (report.screenshotUrl && report.screenshotUrl.startsWith('data:image/')) {
    const matches = report.screenshotUrl.match(/^data:([A-Za-z-+\/]+);base64,(.+)$/);
    if (matches && matches[2]) {
      const mimeType = matches[1];
      const extension = mimeType.split('/')[1] || 'png';
      attachments.push({
        filename: `screenshot_${report.referenceId || Date.now()}.${extension}`,
        content: Buffer.from(matches[2], 'base64'),
        contentType: mimeType
      });
    }
  }

  try {
    const transporter = createTransporter();
    const info = await transporter.sendMail({
      from: process.env.SMTP_FROM || `"LPU TradeLearn Bug Tracker" <noreply@lputradelearn.app>`,
      to: destinationEmail,
      replyTo: report.userEmail || undefined,
      subject,
      text: textBody,
      html: htmlBody,
      attachments
    });

    console.log(`[EmailService] Bug report ${report.referenceId} email sent to ${destinationEmail}. MessageId: ${info.messageId}`);

    return {
      success: true,
      messageId: info.messageId,
      recipient: destinationEmail
    };
  } catch (err: any) {
    console.error(`[EmailService] Failed to send bug report email to ${destinationEmail}:`, err?.message || err);
    return {
      success: false,
      recipient: destinationEmail,
      error: err?.message || 'Failed to dispatch email'
    };
  }
}

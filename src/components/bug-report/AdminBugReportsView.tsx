import React, { useState, useEffect } from 'react';
import { 
  Bug, 
  Search, 
  Filter, 
  RefreshCw, 
  CheckCircle2, 
  Clock, 
  AlertTriangle, 
  ChevronRight, 
  MessageSquare, 
  Send, 
  Image as ImageIcon,
  X,
  ShieldAlert
} from 'lucide-react';
import { BugReport, BugStatus, BugCategory, BugSeverity, BugReportStats, BUG_CATEGORIES } from '../../types';
import { getAdminBugReports, updateBugReportStatus } from '../../services/bugReportService';

export const AdminBugReportsView: React.FC = () => {
  const [reports, setReports] = useState<BugReport[]>([]);
  const [stats, setStats] = useState<BugReportStats>({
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
  });

  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Filters
  const [statusFilter, setStatusFilter] = useState<BugStatus | 'ALL'>('ALL');
  const [categoryFilter, setCategoryFilter] = useState<BugCategory | 'ALL'>('ALL');
  const [severityFilter, setSeverityFilter] = useState<BugSeverity | 'ALL'>('ALL');
  const [searchQuery, setSearchQuery] = useState('');

  // Selected Report for Detail Drawer / Modal
  const [selectedReport, setSelectedReport] = useState<BugReport | null>(null);
  const [adminNoteInput, setAdminNoteInput] = useState('');
  const [isUpdating, setIsUpdating] = useState(false);
  const [previewImage, setPreviewImage] = useState<string | null>(null);

  const fetchReports = async () => {
    setIsLoading(true);
    setError(null);
    try {
      const data = await getAdminBugReports({
        status: statusFilter,
        category: categoryFilter,
        severity: severityFilter,
        search: searchQuery.trim() || undefined
      });
      setReports(data.bugReports);
      setStats(data.stats);
    } catch (err: any) {
      console.error('[AdminBugReportsView] Error loading bug reports:', err);
      setError(err?.message || 'Failed to fetch admin bug reports');
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchReports();
  }, [statusFilter, categoryFilter, severityFilter]);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    fetchReports();
  };

  const handleUpdateStatus = async (reportId: string, newStatus: BugStatus) => {
    setIsUpdating(true);
    try {
      const updated = await updateBugReportStatus(reportId, newStatus, adminNoteInput.trim() || undefined);
      setSelectedReport(updated);
      setReports((prev) => prev.map((r) => (r._id === reportId ? updated : r)));
      fetchReports();
    } catch (err: any) {
      alert(err?.message || 'Failed to update status');
    } finally {
      setIsUpdating(false);
    }
  };

  const handleSaveNote = async () => {
    if (!selectedReport) return;
    setIsUpdating(true);
    try {
      const updated = await updateBugReportStatus(selectedReport._id, undefined, adminNoteInput.trim());
      setSelectedReport(updated);
      setReports((prev) => prev.map((r) => (r._id === selectedReport._id ? updated : r)));
    } catch (err: any) {
      alert(err?.message || 'Failed to save admin note');
    } finally {
      setIsUpdating(false);
    }
  };

  return (
    <div className="space-y-6 animate-fadeIn">
      {/* Metric Summary Cards */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 font-mono">
        <div className="bg-background-card border border-slate-800 rounded-2xl p-4 shadow-sm">
          <div className="text-[11px] text-slate-400 font-bold uppercase">Total Reports</div>
          <div className="text-2xl font-extrabold text-white mt-1">{stats.total}</div>
        </div>
        <div className="bg-background-card border border-sky-500/30 rounded-2xl p-4 shadow-sm bg-sky-500/5">
          <div className="text-[11px] text-sky-400 font-bold uppercase">Open</div>
          <div className="text-2xl font-extrabold text-sky-300 mt-1">{stats.open}</div>
        </div>
        <div className="bg-background-card border border-amber-500/30 rounded-2xl p-4 shadow-sm bg-amber-500/5">
          <div className="text-[11px] text-amber-400 font-bold uppercase">In Review</div>
          <div className="text-2xl font-extrabold text-amber-300 mt-1">{stats.inReview}</div>
        </div>
        <div className="bg-background-card border border-purple-500/30 rounded-2xl p-4 shadow-sm bg-purple-500/5">
          <div className="text-[11px] text-purple-400 font-bold uppercase">In Progress</div>
          <div className="text-2xl font-extrabold text-purple-300 mt-1">{stats.inProgress}</div>
        </div>
        <div className="bg-background-card border border-emerald-500/30 rounded-2xl p-4 shadow-sm bg-emerald-500/5">
          <div className="text-[11px] text-emerald-400 font-bold uppercase">Resolved</div>
          <div className="text-2xl font-extrabold text-emerald-300 mt-1">{stats.resolved}</div>
        </div>
        <div className="bg-background-card border border-rose-500/30 rounded-2xl p-4 shadow-sm bg-rose-500/5">
          <div className="text-[11px] text-rose-400 font-bold uppercase">Critical</div>
          <div className="text-2xl font-extrabold text-rose-400 mt-1">{stats.critical}</div>
        </div>
      </div>

      {/* Search & Filter Toolbar */}
      <div className="bg-background-card border border-slate-800 rounded-2xl p-4 shadow-sm space-y-3">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
          <form onSubmit={handleSearchSubmit} className="relative flex-1">
            <Search className="w-4 h-4 text-slate-500 absolute left-3 top-3" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search reference #TM-XXXX, title, description, or user email..."
              className="w-full pl-9 pr-20 py-2 rounded-xl bg-slate-900 border border-slate-800 text-xs text-white placeholder-slate-500 outline-none focus:border-trade-accent transition font-mono"
            />
            <button
              type="submit"
              className="absolute right-1.5 top-1.5 px-3 py-1 rounded-lg bg-slate-800 hover:bg-slate-700 text-[11px] font-mono text-slate-200 transition"
            >
              Search
            </button>
          </form>

          <button
            onClick={fetchReports}
            disabled={isLoading}
            className="px-3.5 py-2 rounded-xl bg-slate-850 hover:bg-slate-800 text-slate-300 border border-slate-700 text-xs font-mono flex items-center space-x-1.5 transition self-end md:self-auto"
          >
            <RefreshCw className={`w-3.5 h-3.5 ${isLoading ? 'animate-spin' : ''}`} />
            <span>Refresh</span>
          </button>
        </div>

        {/* Dropdown Filters */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 text-xs font-mono">
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value as any)}
            className="px-3 py-2 rounded-xl bg-slate-900 border border-slate-800 text-slate-300 outline-none"
          >
            <option value="ALL">Status: All</option>
            <option value="OPEN">Status: OPEN</option>
            <option value="IN_REVIEW">Status: IN REVIEW</option>
            <option value="IN_PROGRESS">Status: IN PROGRESS</option>
            <option value="RESOLVED">Status: RESOLVED</option>
            <option value="CLOSED">Status: CLOSED</option>
            <option value="DUPLICATE">Status: DUPLICATE</option>
            <option value="WONT_FIX">Status: WON'T FIX</option>
          </select>

          <select
            value={categoryFilter}
            onChange={(e) => setCategoryFilter(e.target.value as any)}
            className="px-3 py-2 rounded-xl bg-slate-900 border border-slate-800 text-slate-300 outline-none"
          >
            <option value="ALL">Category: All</option>
            {BUG_CATEGORIES.map((cat) => (
              <option key={cat} value={cat}>{cat}</option>
            ))}
          </select>

          <select
            value={severityFilter}
            onChange={(e) => setSeverityFilter(e.target.value as any)}
            className="px-3 py-2 rounded-xl bg-slate-900 border border-slate-800 text-slate-300 outline-none"
          >
            <option value="ALL">Severity: All</option>
            <option value="LOW">Severity: LOW</option>
            <option value="MEDIUM">Severity: MEDIUM</option>
            <option value="HIGH">Severity: HIGH</option>
            <option value="CRITICAL">Severity: CRITICAL</option>
          </select>
        </div>
      </div>

      {/* Reports List / Table */}
      <div className="bg-background-card border border-slate-800 rounded-2xl shadow-sm overflow-hidden">
        {error && (
          <div className="p-4 bg-rose-500/10 border-b border-rose-500/20 text-rose-400 text-xs font-mono">
            {error}
          </div>
        )}

        {isLoading ? (
          <div className="p-16 text-center text-xs font-mono text-slate-400 space-y-2">
            <RefreshCw className="w-6 h-6 animate-spin mx-auto text-trade-accent" />
            <div>Loading bug reports...</div>
          </div>
        ) : reports.length === 0 ? (
          <div className="p-16 text-center text-xs font-mono text-slate-500 space-y-2">
            <CheckCircle2 className="w-8 h-8 mx-auto text-emerald-400/60" />
            <div className="text-sm font-bold text-slate-300">No Bug Reports Found</div>
            <div>Try adjusting your search filters or check back later.</div>
          </div>
        ) : (
          <div className="divide-y divide-slate-800/80">
            {reports.map((report) => (
              <div
                key={report._id}
                onClick={() => {
                  setSelectedReport(report);
                  setAdminNoteInput(report.adminNotes || '');
                }}
                className={`p-4 hover:bg-slate-900/50 cursor-pointer transition flex flex-col sm:flex-row sm:items-center justify-between gap-3 ${
                  selectedReport?._id === report._id ? 'bg-slate-900/80 border-l-4 border-l-trade-accent' : ''
                }`}
              >
                <div className="space-y-1.5 min-w-0">
                  <div className="flex flex-wrap items-center gap-2 font-mono text-[10px]">
                    <span className="px-2 py-0.5 rounded bg-slate-800 text-white font-bold border border-slate-700">
                      #{report.referenceId}
                    </span>
                    <span className={`px-2 py-0.5 rounded font-bold ${
                      report.status === 'OPEN' ? 'bg-sky-500/15 text-sky-400 border border-sky-500/30' :
                      report.status === 'IN_REVIEW' ? 'bg-amber-500/15 text-amber-400 border border-amber-500/30' :
                      report.status === 'IN_PROGRESS' ? 'bg-purple-500/15 text-purple-400 border border-purple-500/30' :
                      report.status === 'RESOLVED' ? 'bg-emerald-500/15 text-emerald-400 border border-emerald-500/30' :
                      'bg-slate-800 text-slate-400'
                    }`}>
                      {report.status}
                    </span>
                    <span className={`px-2 py-0.5 rounded font-bold ${
                      report.severity === 'CRITICAL' ? 'bg-rose-500/15 text-rose-400 border border-rose-500/30' :
                      report.severity === 'HIGH' ? 'bg-orange-500/15 text-orange-400 border border-orange-500/30' :
                      'bg-slate-800 text-slate-300'
                    }`}>
                      {report.severity}
                    </span>
                    <span className="text-slate-500">
                      User: {report.userEmail || report.userName || report.userId}
                    </span>
                  </div>

                  <div className="text-sm font-bold text-white truncate">
                    {report.title}
                  </div>

                  <div className="flex items-center space-x-3 text-[11px] text-slate-400 font-mono">
                    <span>Category: <strong className="text-slate-300">{report.category}</strong></span>
                    <span>•</span>
                    <span>Route: <strong className="text-slate-300">{report.currentPage}</strong></span>
                    <span>•</span>
                    <span>{new Date(report.createdAt).toLocaleString([], { month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' })}</span>
                  </div>
                </div>

                <div className="flex items-center space-x-2 self-end sm:self-auto">
                  {report.screenshotUrl && (
                    <span className="px-2 py-1 rounded bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-[10px] font-mono flex items-center space-x-1">
                      <ImageIcon className="w-3 h-3" />
                      <span>Has Image</span>
                    </span>
                  )}
                  {report.adminNotes && (
                    <span className="px-2 py-1 rounded bg-trade-accent/10 text-trade-accent border border-trade-accent/20 text-[10px] font-mono flex items-center space-x-1">
                      <MessageSquare className="w-3 h-3" />
                      <span>Replied</span>
                    </span>
                  )}
                  <ChevronRight className="w-4 h-4 text-slate-600" />
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Detail Inspector Modal */}
      {selectedReport && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-black/80 backdrop-blur-sm overflow-y-auto animate-fadeIn">
          <div className="relative w-full max-w-3xl bg-background-card border border-slate-800 rounded-2xl shadow-2xl overflow-hidden my-6 text-slate-100 font-sans">
            {/* Inspector Top Bar */}
            <div className="flex items-center justify-between px-6 py-4 border-b border-slate-800 bg-slate-900/70">
              <div className="flex items-center space-x-2.5">
                <div className="w-9 h-9 rounded-xl bg-slate-800 border border-slate-700 flex items-center justify-center text-trade-accent font-mono font-bold text-xs">
                  TM
                </div>
                <div>
                  <div className="flex items-center space-x-2">
                    <h3 className="text-base font-bold text-white">
                      Bug Report #{selectedReport.referenceId}
                    </h3>
                    <span className="px-2 py-0.5 rounded text-[10px] font-mono font-bold bg-slate-800 text-slate-300 border border-slate-700">
                      {selectedReport.status}
                    </span>
                  </div>
                  <div className="text-xs text-slate-400 font-mono">
                    Reported by {selectedReport.userEmail || selectedReport.userName} on {new Date(selectedReport.createdAt).toLocaleString()}
                  </div>
                </div>
              </div>

              <button
                type="button"
                onClick={() => setSelectedReport(null)}
                className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Inspector Body */}
            <div className="p-6 max-h-[75vh] overflow-y-auto space-y-5 text-xs font-sans">
              <div className="space-y-1">
                <label className="text-[11px] font-mono font-bold text-slate-400 uppercase">Title</label>
                <div className="text-base font-bold text-white bg-slate-900 p-3 rounded-xl border border-slate-800">
                  {selectedReport.title}
                </div>
              </div>

              <div className="space-y-1">
                <label className="text-[11px] font-mono font-bold text-slate-400 uppercase">Description</label>
                <div className="text-xs text-slate-200 bg-slate-900 p-3 rounded-xl border border-slate-800 leading-relaxed whitespace-pre-wrap">
                  {selectedReport.description}
                </div>
              </div>

              {/* Steps, Expected, Actual */}
              {(selectedReport.stepsToReproduce || selectedReport.expectedResult || selectedReport.actualResult) && (
                <div className="space-y-3 p-3.5 bg-slate-900/60 rounded-xl border border-slate-800">
                  {selectedReport.stepsToReproduce && (
                    <div>
                      <label className="text-[11px] font-mono font-bold text-slate-400 uppercase">Steps to Reproduce</label>
                      <div className="text-xs text-slate-300 whitespace-pre-wrap mt-0.5">{selectedReport.stepsToReproduce}</div>
                    </div>
                  )}
                  {selectedReport.expectedResult && (
                    <div>
                      <label className="text-[11px] font-mono font-bold text-slate-400 uppercase">Expected Result</label>
                      <div className="text-xs text-slate-300 mt-0.5">{selectedReport.expectedResult}</div>
                    </div>
                  )}
                  {selectedReport.actualResult && (
                    <div>
                      <label className="text-[11px] font-mono font-bold text-slate-400 uppercase">Actual Result</label>
                      <div className="text-xs text-slate-300 mt-0.5">{selectedReport.actualResult}</div>
                    </div>
                  )}
                </div>
              )}

              {/* Screenshot preview */}
              {selectedReport.screenshotUrl && (
                <div className="space-y-1.5">
                  <label className="text-[11px] font-mono font-bold text-slate-400 uppercase">Attached Screenshot</label>
                  <div className="p-2 bg-slate-900 rounded-xl border border-slate-800 text-center">
                    <img 
                      src={selectedReport.screenshotUrl} 
                      alt="Bug Attachment" 
                      onClick={() => setPreviewImage(selectedReport.screenshotUrl || null)}
                      className="max-h-60 max-w-full mx-auto rounded-lg object-contain cursor-pointer hover:opacity-90 transition"
                    />
                    <div className="text-[10px] text-slate-500 font-mono mt-1.5">Click image to enlarge</div>
                  </div>
                </div>
              )}

              {/* Diagnostics Grid */}
              <div className="p-3.5 bg-slate-950 rounded-xl border border-slate-800 font-mono text-[11px] text-slate-400 space-y-2">
                <div className="text-slate-300 font-bold border-b border-slate-800 pb-1 flex items-center space-x-1.5">
                  <ShieldAlert className="w-3.5 h-3.5 text-trade-accent" />
                  <span>Technical Diagnostics</span>
                </div>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-[10px]">
                  <div><span className="text-slate-500">Route:</span> {selectedReport.currentPage}</div>
                  <div><span className="text-slate-500">Device:</span> {selectedReport.device}</div>
                  <div><span className="text-slate-500">Browser:</span> {selectedReport.browser}</div>
                  <div><span className="text-slate-500">OS:</span> {selectedReport.operatingSystem}</div>
                  <div><span className="text-slate-500">Resolution:</span> {selectedReport.screenWidth}x{selectedReport.screenHeight}</div>
                  <div><span className="text-slate-500">Language:</span> {selectedReport.language}</div>
                  <div><span className="text-slate-500">Theme:</span> {selectedReport.theme}</div>
                  <div><span className="text-slate-500">Level:</span> {selectedReport.experienceLevel}</div>
                  <div><span className="text-slate-500">App Version:</span> {selectedReport.appVersion}</div>
                  <div><span className="text-slate-500">Error ID:</span> {selectedReport.errorId || 'N/A'}</div>
                </div>
                {selectedReport.errorStack && (
                  <div className="pt-2 text-[10px] text-rose-400 overflow-x-auto max-h-24 bg-slate-900 p-2 rounded">
                    {selectedReport.errorStack}
                  </div>
                )}
              </div>

              {/* Status Update Actions */}
              <div className="space-y-2 pt-2 border-t border-slate-800">
                <label className="text-[11px] font-mono font-bold text-slate-300 uppercase">Change Status</label>
                <div className="flex flex-wrap gap-2 font-mono text-xs">
                  {(['OPEN', 'IN_REVIEW', 'IN_PROGRESS', 'RESOLVED', 'CLOSED', 'DUPLICATE', 'WONT_FIX'] as BugStatus[]).map((st) => (
                    <button
                      key={st}
                      type="button"
                      disabled={isUpdating}
                      onClick={() => handleUpdateStatus(selectedReport._id, st)}
                      className={`px-3 py-1.5 rounded-lg border transition ${
                        selectedReport.status === st
                          ? 'bg-trade-accent text-white font-bold border-trade-accent'
                          : 'bg-slate-900 text-slate-400 border-slate-800 hover:text-white hover:bg-slate-800'
                      }`}
                    >
                      {st.replace('_', ' ')}
                    </button>
                  ))}
                </div>
              </div>

              {/* Admin Note / Response */}
              <div className="space-y-2">
                <label className="text-[11px] font-mono font-bold text-slate-300 uppercase">
                  Engineering Response Note (Visible to User)
                </label>
                <div className="flex gap-2">
                  <textarea
                    value={adminNoteInput}
                    onChange={(e) => setAdminNoteInput(e.target.value)}
                    placeholder="Enter notes or updates for the user regarding this bug..."
                    rows={2}
                    className="flex-1 px-3 py-2 rounded-xl bg-slate-900 border border-slate-800 text-xs text-white placeholder-slate-500 outline-none focus:border-trade-accent transition font-sans"
                  />
                  <button
                    type="button"
                    disabled={isUpdating}
                    onClick={handleSaveNote}
                    className="px-4 rounded-xl bg-trade-green hover:bg-emerald-500 text-slate-950 font-bold font-mono text-xs flex items-center justify-center space-x-1.5 transition shadow-sm"
                  >
                    <Send className="w-3.5 h-3.5" />
                    <span>Save</span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Enlarged Screenshot Modal */}
      {previewImage && (
        <div 
          className="fixed inset-0 z-60 flex items-center justify-center p-4 bg-black/90 backdrop-blur-md animate-fadeIn"
          onClick={() => setPreviewImage(null)}
        >
          <div className="relative max-w-4xl max-h-[90vh] bg-slate-900 border border-slate-800 rounded-2xl overflow-hidden shadow-2xl p-2">
            <button
              type="button"
              onClick={() => setPreviewImage(null)}
              className="absolute top-4 right-4 p-2 rounded-full bg-slate-950/80 text-white hover:bg-rose-500 transition z-10"
            >
              <X className="w-5 h-5" />
            </button>
            <img 
              src={previewImage} 
              alt="Enlarged Bug Screenshot" 
              className="max-h-[80vh] w-auto mx-auto object-contain rounded-xl"
            />
          </div>
        </div>
      )}
    </div>
  );
};

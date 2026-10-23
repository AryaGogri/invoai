import React from 'react';
import { UserAccount, DocumentItem, AuditLogEntry } from '../../types';
import { 
  Building2, 
  TrendingUp, 
  ShieldCheck, 
  AlertTriangle, 
  FileText, 
  Users, 
  Cpu, 
  History, 
  Settings, 
  ArrowUpRight,
  CheckCircle2,
  Clock,
  Layers,
  Search
} from 'lucide-react';

interface ExecutiveDashboardProps {
  currentUser: UserAccount;
  documents: DocumentItem[];
  auditLogs: AuditLogEntry[];
  onNavigate: (view: string) => void;
  onSelectDocument: (doc: DocumentItem) => void;
}

export const ExecutiveDashboard: React.FC<ExecutiveDashboardProps> = ({
  currentUser,
  documents,
  auditLogs,
  onNavigate,
  onSelectDocument,
}) => {
  const pendingDocs = documents.filter(d => ['submitted', 'processing', 'under_review'].includes(d.status));
  const duplicateDocs = documents.filter(d => (d.duplicateDetected || d.status === 'flagged_duplicate') && !['approved', 'rejected'].includes(d.status));
  const approvedDocs = documents.filter(d => d.status === 'approved');
  const totalValueApproved = approvedDocs.reduce((acc, curr) => acc + (curr.amount || 0), 0);

  return (
    <div className="space-y-6 font-sans text-slate-100">
      {/* Top Banner */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-[#0A0A0A] border border-white/10 rounded-2xl p-5 shadow-xl backdrop-blur-xl">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-500/10 text-indigo-300 border border-indigo-500/30 text-xs font-semibold mb-1">
            <Building2 className="w-3.5 h-3.5" />
            <span>Executive Chief Banking Control Console</span>
          </div>
          <h1 className="text-xl font-extrabold text-white">InvoAI Executive Command Overview</h1>
          <p className="text-xs text-slate-400">
            Real-time multi-department AI document pipeline throughput, SLA monitoring & system health
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={() => onNavigate('documents')}
            className="px-3.5 py-2 bg-indigo-600/20 hover:bg-indigo-600/30 text-indigo-300 border border-indigo-500/30 rounded-xl text-xs font-bold flex items-center gap-1.5 transition-all cursor-pointer"
          >
            <FileText className="w-3.5 h-3.5" />
            <span>View Document Queue</span>
          </button>
          <button
            onClick={() => onNavigate('settings')}
            className="px-3.5 py-2 bg-[#050505] hover:bg-white/10 text-slate-300 border border-white/10 rounded-xl text-xs font-bold flex items-center gap-1.5 transition-all cursor-pointer"
          >
            <Settings className="w-3.5 h-3.5" />
            <span>System Admin</span>
          </button>
        </div>
      </div>

      {/* KPI Overview Metrics */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-[#0A0A0A] border border-white/10 rounded-2xl p-4 space-y-2 shadow-sm">
          <div className="flex items-center justify-between text-xs text-slate-400">
            <span>Total Ingested Volume</span>
            <Layers className="w-4 h-4 text-indigo-400" />
          </div>
          <div className="text-2xl font-extrabold text-white">{documents.length} Docs</div>
          <div className="text-[10px] text-emerald-400 flex items-center gap-1 font-semibold">
            <TrendingUp className="w-3 h-3" />
            <span>+14.2% vs last week</span>
          </div>
        </div>

        <div className="bg-[#0A0A0A] border border-white/10 rounded-2xl p-4 space-y-2 shadow-sm">
          <div className="flex items-center justify-between text-xs text-slate-400">
            <span>Active Queue (Awaiting Action)</span>
            <Clock className="w-4 h-4 text-amber-400" />
          </div>
          <div className="text-2xl font-extrabold text-amber-400">{pendingDocs.length} Pending</div>
          <div className="text-[10px] text-slate-500">
            Average clearance time: <span className="text-slate-300 font-mono font-bold">1.4 mins</span>
          </div>
        </div>

        <div className="bg-[#0A0A0A] border border-white/10 rounded-2xl p-4 space-y-2 shadow-sm">
          <div className="flex items-center justify-between text-xs text-slate-400">
            <span>Duplicates Intercepted</span>
            <AlertTriangle className="w-4 h-4 text-rose-400" />
          </div>
          <div className="text-2xl font-extrabold text-rose-400">{duplicateDocs.length} Flagged</div>
          <div className="text-[10px] text-rose-300 font-mono font-semibold">
            Prevented ₹42,50,000 double payout loss
          </div>
        </div>

        <div className="bg-[#0A0A0A] border border-white/10 rounded-2xl p-4 space-y-2 shadow-sm">
          <div className="flex items-center justify-between text-xs text-slate-400">
            <span>Approved Cleared Value</span>
            <ShieldCheck className="w-4 h-4 text-emerald-400" />
          </div>
          <div className="text-2xl font-extrabold text-emerald-400 font-mono">
            ₹{totalValueApproved.toLocaleString('en-IN')}
          </div>
          <div className="text-[10px] text-slate-500">Across GSTN & RBI policy audits</div>
        </div>
      </div>

      {/* Main Grid: Department Queues & Recent Audit Stream */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left Column (2 spans): Department Ingestion Queues */}
        <div className="lg:col-span-2 space-y-6">
          {/* Department Breakdown */}
          <div className="bg-[#0A0A0A] border border-white/10 rounded-2xl p-5 shadow-xl space-y-4">
            <div className="flex justify-between items-center border-b border-white/10 pb-3">
              <div>
                <h3 className="text-sm font-bold text-white">Departmental Operations Breakdown</h3>
                <p className="text-[11px] text-slate-400">Commercial Finance, Insurance Claims, Loan Processing & Branch Expenses</p>
              </div>
              <button
                onClick={() => onNavigate('documents')}
                className="text-xs text-indigo-400 hover:text-indigo-300 font-semibold flex items-center gap-1 cursor-pointer"
              >
                <span>Full Queue</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div className="p-3.5 rounded-xl bg-[#050505] border border-white/10 space-y-1.5">
                <div className="text-xs font-bold text-slate-300">Commercial Finance</div>
                <div className="text-lg font-extrabold text-indigo-400">
                  {documents.filter(d => d.category === 'invoice').length} Invoices
                </div>
                <p className="text-[10px] text-slate-500">GSTN 2B Reconciled • Vendor Bills</p>
              </div>

              <div className="p-3.5 rounded-xl bg-[#050505] border border-white/10 space-y-1.5">
                <div className="text-xs font-bold text-slate-300">Insurance Operations</div>
                <div className="text-lg font-extrabold text-sky-400">
                  {documents.filter(d => d.category === 'claim').length} Claims
                </div>
                <p className="text-[10px] text-slate-500">Health, Auto & Property Claims</p>
              </div>

              <div className="p-3.5 rounded-xl bg-[#050505] border border-white/10 space-y-1.5">
                <div className="text-xs font-bold text-slate-300">Loans & Retail KYC</div>
                <div className="text-lg font-extrabold text-emerald-400">
                  {documents.filter(d => d.category === 'kyc').length} Applications
                </div>
                <p className="text-[10px] text-slate-[500]">Income Statements & Aadhaar/PAN</p>
              </div>
            </div>
          </div>

          {/* Priority Documents In Queue */}
          <div className="bg-[#0A0A0A] border border-white/10 rounded-2xl p-5 shadow-xl space-y-4">
            <div className="flex justify-between items-center border-b border-white/10 pb-3">
              <h3 className="text-sm font-bold text-white">Recent Documents In Ingestion Stream</h3>
              <span className="text-xs text-slate-400">Click row for deep inspection</span>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead>
                  <tr className="border-b border-white/10 text-slate-400 text-[11px] font-semibold uppercase tracking-wider">
                    <th className="pb-3 pl-2">Document</th>
                    <th className="pb-3">Category</th>
                    <th className="pb-3">Amount</th>
                    <th className="pb-3">Risk</th>
                    <th className="pb-3 text-right pr-2">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/5">
                  {documents.slice(0, 5).map((doc) => (
                    <tr
                      key={doc.id}
                      onClick={() => onSelectDocument(doc)}
                      className="hover:bg-white/5 transition-colors cursor-pointer group"
                    >
                      <td className="py-3 pl-2">
                        <div className="font-bold text-white group-hover:text-indigo-300 transition-colors">
                          {doc.title}
                        </div>
                        <div className="text-[10px] text-slate-500 font-mono">{doc.id}</div>
                      </td>
                      <td className="py-3 text-slate-300 capitalize text-[11px]">
                        {doc.subCategory ? doc.subCategory.replace('_', ' ') : doc.category}
                      </td>
                      <td className="py-3 font-mono font-semibold text-white">
                        {doc.amount > 0 ? `₹${doc.amount.toLocaleString('en-IN')}` : 'N/A'}
                      </td>
                      <td className="py-3">
                        <span
                          className={`px-2 py-0.5 rounded text-[10px] font-bold font-mono ${
                            doc.riskScore < 30
                              ? 'bg-emerald-500/20 text-emerald-300'
                              : doc.riskScore < 60
                              ? 'bg-amber-500/20 text-amber-300'
                              : 'bg-rose-500/20 text-rose-300'
                          }`}
                        >
                          {doc.riskScore}/100
                        </span>
                      </td>
                      <td className="py-3 text-right pr-2">
                        <span
                          className={`px-2 py-0.5 rounded text-[10px] font-bold uppercase ${
                            doc.status === 'approved'
                              ? 'bg-emerald-500/20 text-emerald-400'
                              : doc.status === 'rejected'
                              ? 'bg-rose-500/20 text-rose-400'
                              : 'bg-amber-500/20 text-amber-300'
                          }`}
                        >
                          {doc.status.replace('_', ' ')}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        {/* Right Column (1 span): Real-time Audit Stream & Shortcuts */}
        <div className="space-y-6">
          {/* Real-time Audit Activity Stream */}
          <div className="bg-[#0A0A0A] border border-white/10 rounded-2xl p-5 shadow-xl space-y-4">
            <div className="flex justify-between items-center border-b border-white/10 pb-3">
              <h3 className="text-sm font-bold text-white flex items-center gap-2">
                <History className="w-4 h-4 text-indigo-400" />
                <span>Live Audit Ledger Stream</span>
              </h3>
              <button
                onClick={() => onNavigate('audit_logs')}
                className="text-[11px] text-indigo-400 hover:text-indigo-300 font-semibold cursor-pointer"
              >
                View Audit Trail
              </button>
            </div>

            <div className="space-y-3">
              {(auditLogs || []).slice(0, 5).map((log) => (
                <div key={log.id} className="p-3 rounded-xl bg-[#050505] border border-white/10 space-y-1">
                  <div className="flex justify-between items-center text-[10px]">
                    <span className="font-bold text-indigo-300 uppercase">{log.action}</span>
                    <span className="text-slate-500 font-mono">
                      {new Date(log.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                    </span>
                  </div>
                  <div className="text-xs text-slate-200 font-medium">
                    {log.documentTitle || log.docTitle || log.docId || 'Document Audit Event'}
                  </div>
                  <div className="text-[10px] text-slate-400 flex items-center justify-between">
                    <span>By: {log.user || log.userName || log.userEmail || 'System AI'}</span>
                    <span className="font-mono text-slate-500">{log.ipAddress || '10.240.0.12'}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Quick Admin Actions Box */}
          <div className="bg-[#0A0A0A] border border-white/10 rounded-2xl p-5 shadow-xl space-y-3">
            <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider">Quick Management Actions</h3>
            <div className="space-y-2">
              <button
                onClick={() => onNavigate('settings')}
                className="w-full p-3 rounded-xl bg-[#050505] hover:bg-white/5 border border-white/10 text-xs text-left font-bold text-white flex items-center justify-between transition-all cursor-pointer"
              >
                <div className="flex items-center gap-2.5">
                  <Settings className="w-4 h-4 text-indigo-400" />
                  <span>Configure User Roles (RBAC)</span>
                </div>
                <ArrowUpRight className="w-4 h-4 text-slate-500" />
              </button>

              <button
                onClick={() => onNavigate('settings')}
                className="w-full p-3 rounded-xl bg-[#050505] hover:bg-white/5 border border-white/10 text-xs text-left font-bold text-white flex items-center justify-between transition-all cursor-pointer"
              >
                <div className="flex items-center gap-2.5">
                  <Cpu className="w-4 h-4 text-emerald-400" />
                  <span>Adjust AI Auto-Approval Thresholds</span>
                </div>
                <ArrowUpRight className="w-4 h-4 text-slate-500" />
              </button>

              <button
                onClick={() => onNavigate('policies')}
                className="w-full p-3 rounded-xl bg-[#050505] hover:bg-white/5 border border-white/10 text-xs text-left font-bold text-white flex items-center justify-between transition-all cursor-pointer"
              >
                <div className="flex items-center gap-2.5">
                  <ShieldCheck className="w-4 h-4 text-sky-400" />
                  <span>RBI RAG Policy Knowledge Base</span>
                </div>
                <ArrowUpRight className="w-4 h-4 text-slate-500" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

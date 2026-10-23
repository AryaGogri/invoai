import React from 'react';
import { DocumentItem, UserAccount } from '../../types';
import { 
  UploadCloud, 
  Clock, 
  CheckCircle2, 
  XCircle, 
  FileText, 
  Sparkles, 
  ArrowRight, 
  Receipt, 
  HeartPulse,
  ChevronRight
} from 'lucide-react';

interface CustomerDashboardProps {
  currentUser: UserAccount;
  documents: DocumentItem[];
  onSelectDocument: (doc: DocumentItem) => void;
  onOpenUpload: () => void;
  onOpenAssistant: () => void;
}

export const CustomerDashboard: React.FC<CustomerDashboardProps> = ({
  currentUser,
  documents,
  onSelectDocument,
  onOpenUpload,
  onOpenAssistant,
}) => {
  const myDocs = documents; // Customer view of their uploaded applications
  const pendingCount = myDocs.filter(d => ['submitted', 'processing', 'under_review'].includes(d.status)).length;
  const approvedCount = myDocs.filter(d => d.status === 'approved').length;
  const escalatedCount = myDocs.filter(d => ['escalated', 'flagged_duplicate', 'rejected'].includes(d.status)).length;

  return (
    <div className="space-y-6 font-sans text-slate-100">
      {/* Welcome Hero Banner */}
      <div className="bg-gradient-to-r from-indigo-950/60 via-[#0A0A0A] to-blue-950/40 border border-white/10 rounded-2xl p-6 shadow-xl relative overflow-hidden backdrop-blur-xl">
        <div className="absolute right-0 top-0 bottom-0 w-1/3 bg-[radial-gradient(ellipse_at_top_right,#6366f120_0%,transparent_70%)] pointer-events-none" />
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 z-10 relative">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-500/10 border border-indigo-500/30 text-indigo-300 text-xs font-semibold mb-2">
              <Sparkles className="w-3.5 h-3.5" />
              <span>InvoAI Banking Self-Service Portal</span>
            </div>
            <h1 className="text-2xl font-extrabold text-white">Welcome back, {currentUser.name}!</h1>
            <p className="text-xs text-slate-300 max-w-xl mt-1">
              Submit invoices and insurance claims for instant AI verification. Track real-time RBI compliance and approval timelines.
            </p>
          </div>

          <div className="flex items-center gap-3 shrink-0">
            <button
              onClick={onOpenAssistant}
              className="px-4 py-2.5 rounded-xl bg-[#050505] hover:bg-white/5 border border-white/10 text-slate-200 text-xs font-semibold flex items-center gap-2 transition-all cursor-pointer"
            >
              <Sparkles className="w-4 h-4 text-indigo-400" />
              <span>Ask AI Copilot</span>
            </button>

            <button
              onClick={onOpenUpload}
              className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-indigo-600 via-blue-600 to-indigo-700 hover:from-indigo-500 hover:to-blue-500 text-white text-xs font-bold shadow-lg shadow-indigo-600/20 flex items-center gap-2 transition-all cursor-pointer"
            >
              <UploadCloud className="w-4 h-4" />
              <span>Submit New Document</span>
            </button>
          </div>
        </div>
      </div>

      {/* KPI Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="bg-[#0A0A0A] border border-white/10 rounded-2xl p-4 flex items-center justify-between shadow-sm">
          <div>
            <div className="text-xs text-slate-400">Applications In Review</div>
            <div className="text-2xl font-extrabold text-indigo-400 mt-1">{pendingCount}</div>
            <div className="text-[10px] text-slate-500">Average time: ~12 mins</div>
          </div>
          <div className="w-10 h-10 rounded-xl bg-indigo-500/10 text-indigo-400 flex items-center justify-center border border-indigo-500/20">
            <Clock className="w-5 h-5" />
          </div>
        </div>

        <div className="bg-[#0A0A0A] border border-white/10 rounded-2xl p-4 flex items-center justify-between shadow-sm">
          <div>
            <div className="text-xs text-slate-400">Approved & Settled</div>
            <div className="text-2xl font-extrabold text-emerald-400 mt-1">{approvedCount}</div>
            <div className="text-[10px] text-slate-500">Instant RBI GST cleared</div>
          </div>
          <div className="w-10 h-10 rounded-xl bg-emerald-500/10 text-emerald-400 flex items-center justify-center border border-emerald-500/20">
            <CheckCircle2 className="w-5 h-5" />
          </div>
        </div>

        <div className="bg-[#0A0A0A] border border-white/10 rounded-2xl p-4 flex items-center justify-between shadow-sm">
          <div>
            <div className="text-xs text-slate-400">Attention / Action Required</div>
            <div className="text-2xl font-extrabold text-amber-400 mt-1">{escalatedCount}</div>
            <div className="text-[10px] text-slate-500">Missing documents or policy review</div>
          </div>
          <div className="w-10 h-10 rounded-xl bg-amber-500/10 text-amber-400 flex items-center justify-center border border-amber-500/20">
            <XCircle className="w-5 h-5" />
          </div>
        </div>
      </div>

      {/* Recent Document Submissions Table */}
      <div className="bg-[#0A0A0A] border border-white/10 rounded-2xl p-5 shadow-xl space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-sm font-bold text-white flex items-center gap-2">
            <FileText className="w-4 h-4 text-indigo-400" /> Recent Document Submissions
          </h2>
          <span className="text-xs text-slate-400">Showing {myDocs.length} applications</span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="border-b border-white/10 text-slate-400 text-[11px] font-semibold uppercase tracking-wider">
                <th className="pb-3 pl-2">Document ID & Title</th>
                <th className="pb-3">Category</th>
                <th className="pb-3">Amount</th>
                <th className="pb-3">Risk Rating</th>
                <th className="pb-3">Status</th>
                <th className="pb-3 text-right pr-2">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5">
              {myDocs.map((doc) => (
                <tr key={doc.id} className="hover:bg-white/5 transition-colors group">
                  <td className="py-3.5 pl-2">
                    <div className="font-bold text-white group-hover:text-indigo-300 transition-colors">{doc.title}</div>
                    <div className="text-[10px] text-slate-500 font-mono">{doc.id} • {doc.vendorOrApplicant}</div>
                  </td>
                  <td className="py-3.5">
                    <span className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded text-[10px] font-semibold bg-[#050505] text-slate-300 border border-white/10 capitalize">
                      {doc.category === 'invoice' ? <Receipt className="w-3 h-3 text-indigo-400" /> : <HeartPulse className="w-3.5 h-3.5 text-purple-400" />}
                      {doc.subCategory.replace('_', ' ')}
                    </span>
                  </td>
                  <td className="py-3.5 font-bold text-white font-mono">
                    ₹{doc.amount.toLocaleString('en-IN')}
                  </td>
                  <td className="py-3.5">
                    <span className={`px-2 py-0.5 rounded text-[10px] font-bold uppercase ${
                      doc.riskLevel === 'low' ? 'bg-emerald-500/10 text-emerald-400' : doc.riskLevel === 'medium' ? 'bg-blue-500/10 text-blue-400' : 'bg-amber-500/10 text-amber-400'
                    }`}>
                      {doc.riskLevel} ({doc.riskScore})
                    </span>
                  </td>
                  <td className="py-3.5">
                    <span className={`px-2.5 py-1 rounded-full text-[10px] font-extrabold uppercase ${
                      doc.status === 'approved' ? 'bg-emerald-500/20 text-emerald-400' : doc.status === 'under_review' ? 'bg-blue-500/20 text-blue-400' : 'bg-amber-500/20 text-amber-400'
                    }`}>
                      {doc.status.replace('_', ' ')}
                    </span>
                  </td>
                  <td className="py-3.5 text-right pr-2">
                    <button
                      onClick={() => onSelectDocument(doc)}
                      className="px-3 py-1 rounded-xl bg-[#050505] hover:bg-indigo-600 text-slate-200 hover:text-white font-semibold text-[11px] transition-all cursor-pointer border border-white/10"
                    >
                      Inspect AI Summary
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

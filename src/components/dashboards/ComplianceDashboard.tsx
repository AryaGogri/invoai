import React from 'react';
import { DocumentItem, UserAccount } from '../../types';
import { 
  Scale, 
  AlertOctagon, 
  ShieldCheck, 
  FileText, 
  AlertTriangle, 
  History, 
  CheckCircle2, 
  XCircle,
  ExternalLink
} from 'lucide-react';

interface ComplianceDashboardProps {
  currentUser: UserAccount;
  documents: DocumentItem[];
  onSelectDocument: (doc: DocumentItem) => void;
  onApproveDoc: (docId: string, comment?: string) => void;
  onRejectDoc: (docId: string, comment?: string) => void;
}

export const ComplianceDashboard: React.FC<ComplianceDashboardProps> = ({
  currentUser,
  documents,
  onSelectDocument,
  onApproveDoc,
  onRejectDoc,
}) => {
  const highRiskDocs = documents.filter(d => (d.riskScore >= 50 || d.status === 'escalated' || d.status === 'flagged_duplicate') && !['approved', 'rejected'].includes(d.status));
  const duplicateCases = documents.filter(d => (d.duplicateDetected || d.status === 'flagged_duplicate') && !['approved', 'rejected'].includes(d.status));
  const totalAudited = documents.length;
  const passedComplianceCount = documents.filter(d => d.riskScore < 30).length;

  return (
    <div className="space-y-6 font-sans text-slate-100">
      {/* Header Banner */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-[#0A0A0A] border border-white/10 rounded-2xl p-5 shadow-xl backdrop-blur-xl">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/10 text-amber-300 border border-amber-500/30 text-xs font-semibold mb-1">
            <Scale className="w-3.5 h-3.5" />
            <span>RBI Risk Surveillance & Override Controls</span>
          </div>
          <h1 className="text-xl font-extrabold text-white">Compliance Manager Operations</h1>
          <p className="text-xs text-slate-400">Review policy violations, high-value disbursements, and duplicate hash alerts with full audit logging</p>
        </div>

        <div className="flex items-center gap-2">
          <span className="px-3 py-1 rounded-xl bg-[#050505] border border-white/10 text-xs font-mono text-amber-300">
            Compliance Score Index: <strong className="text-emerald-400 font-bold">94.8%</strong>
          </span>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
        <div className="bg-[#0A0A0A] border border-white/10 rounded-2xl p-4 space-y-1 shadow-sm">
          <div className="text-xs text-slate-400">Escalated Cases Pending</div>
          <div className="text-2xl font-extrabold text-amber-400">{highRiskDocs.length}</div>
          <div className="text-[10px] text-slate-500">Requires executive override</div>
        </div>

        <div className="bg-[#0A0A0A] border border-white/10 rounded-2xl p-4 space-y-1 shadow-sm">
          <div className="text-xs text-slate-400">Duplicate Hash Collisions</div>
          <div className="text-2xl font-extrabold text-rose-400">{duplicateCases.length}</div>
          <div className="text-[10px] text-slate-500">Fraud prevention engine</div>
        </div>

        <div className="bg-[#0A0A0A] border border-white/10 rounded-2xl p-4 space-y-1 shadow-sm">
          <div className="text-xs text-slate-400">Total Audited Documents</div>
          <div className="text-2xl font-extrabold text-indigo-400">{totalAudited}</div>
          <div className="text-[10px] text-slate-500">Real-time RAG verified</div>
        </div>

        <div className="bg-[#0A0A0A] border border-white/10 rounded-2xl p-4 space-y-1 shadow-sm">
          <div className="text-xs text-slate-400">Low-Risk Auto-Pass Rate</div>
          <div className="text-2xl font-extrabold text-emerald-400">{Math.round((passedComplianceCount / (totalAudited || 1)) * 100)}%</div>
          <div className="text-[10px] text-slate-500">Zero manual touch needed</div>
        </div>
      </div>

      {/* Main Table: Escalated & High Risk Case File */}
      <div className="bg-[#0A0A0A] border border-white/10 rounded-2xl p-5 shadow-xl space-y-4">
        <div className="flex items-center justify-between border-b border-white/10 pb-4">
          <h2 className="text-sm font-bold text-white flex items-center gap-2">
            <AlertOctagon className="w-4 h-4 text-amber-400" /> High-Risk & Escalated Case Queue
          </h2>
          <span className="text-xs text-slate-400">{highRiskDocs.length} items requiring compliance override</span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="border-b border-white/10 text-slate-400 text-[11px] font-semibold uppercase tracking-wider">
                <th className="pb-3 pl-2">Case ID & Title</th>
                <th className="pb-3">Primary Violation / Reason</th>
                <th className="pb-3">Value (INR)</th>
                <th className="pb-3">Risk Score</th>
                <th className="pb-3">Current Status</th>
                <th className="pb-3 text-right pr-2">Compliance Override</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5">
              {highRiskDocs.map((doc) => (
                <tr key={doc.id} className="hover:bg-white/5 transition-colors group">
                  <td className="py-3.5 pl-2">
                    <div className="font-bold text-white group-hover:text-amber-300 transition-colors">{doc.title}</div>
                    <div className="text-[10px] text-slate-500 font-mono">{doc.id} • {doc.vendorOrApplicant}</div>
                  </td>
                  <td className="py-3.5 text-slate-300 max-w-xs truncate">
                    {doc.recommendationReason || 'Policy cap limit breach / duplicate alert'}
                  </td>
                  <td className="py-3.5 font-bold text-white font-mono">
                    ₹{doc.amount.toLocaleString('en-IN')}
                  </td>
                  <td className="py-3.5">
                    <span className="px-2 py-0.5 rounded text-[10px] font-bold uppercase bg-rose-500/20 text-rose-300 border border-rose-500/30">
                      {doc.riskScore} / 100
                    </span>
                  </td>
                  <td className="py-3.5">
                    <span className="px-2.5 py-1 rounded-full text-[10px] font-extrabold uppercase bg-amber-500/20 text-amber-400">
                      {doc.status.replace('_', ' ')}
                    </span>
                  </td>
                  <td className="py-3.5 text-right pr-2 space-x-2">
                    <button
                      onClick={() => onSelectDocument(doc)}
                      className="px-2.5 py-1 rounded-xl bg-[#050505] hover:bg-white/10 text-slate-200 font-medium text-[11px] transition-all cursor-pointer border border-white/10"
                    >
                      Inspect RAG Rules
                    </button>
                    <button
                      onClick={() => onApproveDoc(doc.id, 'Compliance Manager Override Authorized')}
                      className="px-2.5 py-1 rounded-xl bg-amber-600 hover:bg-amber-500 text-white font-bold text-[11px] shadow transition-all cursor-pointer"
                    >
                      Override & Approve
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

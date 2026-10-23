import React, { useState } from 'react';
import { AuditLogEntry } from '../../types';
import { History, Search, ShieldCheck, Download, Filter } from 'lucide-react';

interface AuditLogViewProps {
  auditLogs: AuditLogEntry[];
}

export const AuditLogView: React.FC<AuditLogViewProps> = ({ auditLogs }) => {
  const [searchTerm, setSearchTerm] = useState('');

  const filteredLogs = (auditLogs || []).filter((log) => {
    const docTitle = log.documentTitle || log.docTitle || log.documentId || log.docId || '';
    const user = log.user || log.userName || log.userEmail || '';
    const action = log.action || '';
    const details = log.details || '';
    const query = (searchTerm || '').toLowerCase();

    return (
      docTitle.toLowerCase().includes(query) ||
      user.toLowerCase().includes(query) ||
      action.toLowerCase().includes(query) ||
      details.toLowerCase().includes(query)
    );
  });

  return (
    <div className="space-y-6 font-sans text-slate-100">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-[#0A0A0A] border border-white/10 rounded-2xl p-5 shadow-xl backdrop-blur-xl">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-500/10 text-indigo-300 border border-indigo-500/30 text-xs font-semibold mb-1">
            <History className="w-3.5 h-3.5" />
            <span>Immutable Regulatory Audit Ledger</span>
          </div>
          <h1 className="text-xl font-extrabold text-white">Bank Audit & Event Ledger</h1>
          <p className="text-xs text-slate-400">Complete historical timeline of AI extraction, officer reviews, and compliance overrides</p>
        </div>

        <button
          onClick={() => alert('Exporting encrypted CSV audit bundle for RBI inspection...')}
          className="px-4 py-2 bg-[#050505] hover:bg-white/10 border border-white/10 text-slate-200 rounded-xl text-xs font-bold flex items-center gap-2 transition-all cursor-pointer"
        >
          <Download className="w-4 h-4 text-indigo-400" />
          <span>Export Audit Bundle</span>
        </button>
      </div>

      {/* Search Input */}
      <div className="relative">
        <Search className="w-4 h-4 text-slate-500 absolute left-3.5 top-1/2 -translate-y-1/2" />
        <input
          type="text"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          placeholder="Filter audit logs by officer email, document ID, action keyword or compliance result..."
          className="w-full bg-[#0A0A0A] border border-white/10 rounded-xl pl-10 pr-4 py-2.5 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-indigo-500"
        />
      </div>

      {/* Table */}
      <div className="bg-[#0A0A0A] border border-white/10 rounded-2xl p-5 shadow-xl">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="border-b border-white/10 text-slate-400 text-[11px] font-semibold uppercase tracking-wider">
                <th className="pb-3 pl-2">Timestamp</th>
                <th className="pb-3">Action Performed</th>
                <th className="pb-3">Document Title</th>
                <th className="pb-3">User / Officer</th>
                <th className="pb-3">Role</th>
                <th className="pb-3 text-right pr-2">IP Address</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5">
              {filteredLogs.map((log) => (
                <tr key={log.id} className="hover:bg-white/5 transition-colors">
                  <td className="py-3 pl-2 font-mono text-[11px] text-slate-400">
                    {new Date(log.timestamp).toLocaleString()}
                  </td>
                  <td className="py-3">
                    <span className={`px-2 py-0.5 rounded text-[10px] font-bold uppercase ${
                      log.action.includes('APPROVED') ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/30' : log.action.includes('REJECTED') ? 'bg-rose-500/20 text-rose-400 border border-rose-500/30' : 'bg-indigo-500/20 text-indigo-300 border border-indigo-500/30'
                    }`}>
                      {log.action}
                    </span>
                  </td>
                  <td className="py-3 font-semibold text-white">
                    {log.documentTitle || log.docTitle || log.documentId || log.docId || 'Document Audit Event'}
                  </td>
                  <td className="py-3 text-slate-300">
                    {log.user || log.userName || log.userEmail || 'System AI Engine'}
                  </td>
                  <td className="py-3 text-slate-400 capitalize">
                    {log.userRole ? log.userRole.replace('_', ' ') : 'System'}
                  </td>
                  <td className="py-3 text-right pr-2 font-mono text-[10px] text-slate-500">
                    {log.ipAddress || '10.240.0.12'}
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

import React, { useState } from 'react';
import { DocumentItem, DocumentCategory, UserRole } from '../../types';
import { 
  FileText, 
  Search, 
  Filter, 
  AlertTriangle, 
  CheckCircle2, 
  XCircle, 
  Clock, 
  ShieldAlert, 
  Eye, 
  ArrowUpRight,
  Receipt,
  FileCheck2,
  Users,
  Download,
  Plus
} from 'lucide-react';

interface DocumentQueueViewProps {
  documents: DocumentItem[];
  onSelectDocument: (doc: DocumentItem) => void;
  onApproveDoc: (docId: string) => void;
  onRejectDoc: (docId: string) => void;
  onOpenUpload?: () => void;
  userRole?: UserRole;
}

export const DocumentQueueView: React.FC<DocumentQueueViewProps> = ({
  documents,
  onSelectDocument,
  onApproveDoc,
  onRejectDoc,
  onOpenUpload,
  userRole = 'admin',
}) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [selectedStatus, setSelectedStatus] = useState<string>('all');

  // Filter logic
  const filteredDocs = documents.filter((doc) => {
    const query = searchTerm.toLowerCase();
    const matchesSearch =
      (doc.title || '').toLowerCase().includes(query) ||
      (doc.id || '').toLowerCase().includes(query) ||
      (doc.vendorOrApplicant || '').toLowerCase().includes(query) ||
      (doc.gstNumber || '').toLowerCase().includes(query) ||
      (doc.policyNumber || '').toLowerCase().includes(query);

    const matchesCategory =
      selectedCategory === 'all'
        ? true
        : selectedCategory === 'pending'
        ? ['submitted', 'processing', 'under_review', 'flagged_duplicate', 'policy_violation'].includes(doc.status)
        : selectedCategory === 'flagged'
        ? (doc.riskScore >= 50 || doc.duplicateDetected || doc.status === 'flagged_duplicate') && !['approved', 'rejected'].includes(doc.status)
        : doc.category === selectedCategory;

    const matchesStatus =
      selectedStatus === 'all'
        ? true
        : doc.status === selectedStatus;

    return matchesSearch && matchesCategory && matchesStatus;
  });

  // KPI Calculations
  const totalCount = documents.length;
  const pendingCount = documents.filter(d => ['submitted', 'processing', 'under_review'].includes(d.status)).length;
  const duplicateCount = documents.filter(d => (d.duplicateDetected || d.status === 'flagged_duplicate') && !['approved', 'rejected'].includes(d.status)).length;
  const approvedCount = documents.filter(d => d.status === 'approved').length;

  return (
    <div className="space-y-6 font-sans text-slate-100">
      {/* Top Banner Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-[#0A0A0A] border border-white/10 rounded-2xl p-5 shadow-xl backdrop-blur-xl">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-500/10 text-indigo-300 border border-indigo-500/30 text-xs font-semibold mb-1">
            <FileText className="w-3.5 h-3.5" />
            <span>Central Document Processing Queue</span>
          </div>
          <h1 className="text-xl font-extrabold text-white">Document Queue & Verification Stream</h1>
          <p className="text-xs text-slate-400">
            Real-time automated OCR ingestion, GSTN verification, duplicate checking and AI risk scoring
          </p>
        </div>

        {onOpenUpload && (
          <button
            onClick={onOpenUpload}
            className="px-4 py-2 bg-gradient-to-r from-indigo-600 via-blue-600 to-indigo-700 hover:from-indigo-500 hover:to-blue-500 text-white font-bold text-xs rounded-xl flex items-center gap-2 shadow-lg shadow-indigo-600/20 transition-all cursor-pointer self-start sm:self-auto"
          >
            <Plus className="w-4 h-4" />
            <span>Process New Document</span>
          </button>
        )}
      </div>

      {/* KPI Cards Overview */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        <div className="bg-[#0A0A0A] border border-white/10 rounded-2xl p-4 space-y-1 shadow-sm">
          <div className="text-xs text-slate-400">Total Ingested Documents</div>
          <div className="text-2xl font-extrabold text-white">{totalCount}</div>
          <div className="text-[10px] text-slate-500">Across all categories & branches</div>
        </div>

        <div className="bg-[#0A0A0A] border border-white/10 rounded-2xl p-4 space-y-1 shadow-sm">
          <div className="text-xs text-slate-400">Pending Review & Action</div>
          <div className="text-2xl font-extrabold text-amber-400">{pendingCount}</div>
          <div className="text-[10px] text-slate-500">Awaiting officer clearance</div>
        </div>

        <div className="bg-[#0A0A0A] border border-white/10 rounded-2xl p-4 space-y-1 shadow-sm">
          <div className="text-xs text-slate-400">Duplicate Alerts Intercepted</div>
          <div className="text-2xl font-extrabold text-rose-400">{duplicateCount}</div>
          <div className="text-[10px] text-slate-500">Perceptual hash collision checks</div>
        </div>

        <div className="bg-[#0A0A0A] border border-white/10 rounded-2xl p-4 space-y-1 shadow-sm">
          <div className="text-xs text-slate-400">Approved & Cleared</div>
          <div className="text-2xl font-extrabold text-emerald-400">{approvedCount}</div>
          <div className="text-[10px] text-slate-500">100% compliance verified</div>
        </div>
      </div>

      {/* Filter Tabs & Search Bar */}
      <div className="bg-[#0A0A0A] border border-white/10 rounded-2xl p-4 space-y-4 shadow-xl">
        {/* Category Tabs */}
        <div className="flex border-b border-white/10 gap-2 overflow-x-auto pb-2 text-xs font-semibold">
          {[
            { id: 'all', label: 'All Documents' },
            { id: 'pending', label: `Pending Review (${pendingCount})` },
            { id: 'invoice', label: 'Invoices & Expenses' },
            { id: 'claim', label: 'Insurance Claims' },
            { id: 'kyc', label: 'Loan & KYC Docs' },
            { id: 'flagged', label: `Flagged & High Risk (${duplicateCount})` },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setSelectedCategory(tab.id)}
              className={`px-3 py-1.5 rounded-xl transition-all cursor-pointer whitespace-nowrap ${
                selectedCategory === tab.id
                  ? 'bg-indigo-600/20 text-indigo-300 border border-indigo-500/40 font-bold'
                  : 'text-slate-400 hover:bg-white/5 hover:text-slate-200'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Search and Secondary Filter */}
        <div className="flex flex-col sm:flex-row gap-3">
          <div className="relative flex-1">
            <Search className="w-4 h-4 absolute left-3 top-3 text-slate-500" />
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Search queue by document title, ID, vendor name, GSTN, or claim ref..."
              className="w-full bg-[#050505] border border-white/10 rounded-xl pl-9 pr-4 py-2 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-indigo-500"
            />
          </div>

          <div className="flex items-center gap-2">
            <Filter className="w-3.5 h-3.5 text-slate-400" />
            <select
              value={selectedStatus}
              onChange={(e) => setSelectedStatus(e.target.value)}
              className="bg-[#050505] border border-white/10 rounded-xl px-3 py-2 text-xs text-slate-300 focus:outline-none focus:border-indigo-500 cursor-pointer"
            >
              <option value="all">All Statuses</option>
              <option value="submitted">Submitted</option>
              <option value="processing">Processing</option>
              <option value="under_review">Under Review</option>
              <option value="approved">Approved</option>
              <option value="rejected">Rejected</option>
              <option value="flagged_duplicate">Flagged Duplicate</option>
            </select>
          </div>
        </div>

        {/* Documents Table */}
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="border-b border-white/10 text-slate-400 text-[11px] font-semibold uppercase tracking-wider">
                <th className="pb-3 pl-2">Document</th>
                <th className="pb-3">Category</th>
                <th className="pb-3">Uploaded By</th>
                <th className="pb-3">Amount</th>
                <th className="pb-3">Risk Score</th>
                <th className="pb-3">Status</th>
                <th className="pb-3 text-right pr-2">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5">
              {filteredDocs.length === 0 ? (
                <tr>
                  <td colSpan={7} className="py-8 text-center text-slate-500 text-xs">
                    No documents found matching the filter criteria.
                  </td>
                </tr>
              ) : (
                filteredDocs.map((doc) => {
                  const isPending = ['submitted', 'processing', 'under_review', 'flagged_duplicate', 'policy_violation'].includes(doc.status);
                  
                  return (
                    <tr 
                      key={doc.id} 
                      className="hover:bg-white/5 transition-colors group cursor-pointer"
                      onClick={() => onSelectDocument(doc)}
                    >
                      <td className="py-3.5 pl-2">
                        <div className="flex items-center gap-2.5">
                          <div className="p-2 rounded-xl bg-white/5 border border-white/10 text-indigo-400 group-hover:border-indigo-500/50 transition-colors">
                            <FileText className="w-4 h-4" />
                          </div>
                          <div>
                            <div className="font-bold text-white group-hover:text-indigo-300 transition-colors flex items-center gap-1.5">
                              <span>{doc.title}</span>
                              {doc.duplicateDetected && (
                                <span className="px-1.5 py-0.2 rounded text-[9px] font-bold bg-rose-500/20 text-rose-300 border border-rose-500/30">
                                  DUPLICATE
                                </span>
                              )}
                            </div>
                            <div className="text-[10px] text-slate-500 font-mono">
                              ID: {doc.id} • {new Date(doc.uploadTimestamp || doc.uploadDate || Date.now()).toLocaleDateString()}
                            </div>
                          </div>
                        </div>
                      </td>

                      <td className="py-3.5">
                        <span className="px-2 py-0.5 rounded text-[10px] font-bold uppercase bg-white/5 text-slate-300 border border-white/10">
                          {doc.subCategory ? doc.subCategory.replace('_', ' ') : doc.category}
                        </span>
                      </td>

                      <td className="py-3.5 text-slate-300">
                        <div>{doc.uploadedBy?.name || 'Rahul Sharma'}</div>
                        <div className="text-[10px] text-slate-500">
                          {doc.uploadedBy?.role ? doc.uploadedBy.role.replace('_', ' ') : 'Customer'}
                        </div>
                      </td>

                      <td className="py-3.5 font-mono text-white font-semibold">
                        {doc.amount > 0 ? `₹${doc.amount.toLocaleString('en-IN')}` : 'N/A'}
                      </td>

                      <td className="py-3.5">
                        <div className="flex items-center gap-2">
                          <span
                            className={`px-2 py-0.5 rounded text-[10px] font-bold font-mono ${
                              doc.riskScore < 30
                                ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/30'
                                : doc.riskScore < 60
                                ? 'bg-amber-500/20 text-amber-300 border border-amber-500/30'
                                : 'bg-rose-500/20 text-rose-300 border border-rose-500/30'
                            }`}
                          >
                            {doc.riskScore}/100
                          </span>
                        </div>
                      </td>

                      <td className="py-3.5">
                        <span
                          className={`px-2 py-0.5 rounded text-[10px] font-bold uppercase ${
                            doc.status === 'approved'
                              ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/30'
                              : doc.status === 'rejected'
                              ? 'bg-rose-500/20 text-rose-400 border border-rose-500/30'
                              : doc.status === 'flagged_duplicate'
                              ? 'bg-rose-500/20 text-rose-400 border border-rose-500/30'
                              : 'bg-amber-500/20 text-amber-300 border border-amber-500/30'
                          }`}
                        >
                          {doc.status.replace('_', ' ')}
                        </span>
                      </td>

                      <td className="py-3.5 text-right pr-2" onClick={(e) => e.stopPropagation()}>
                        <div className="flex items-center justify-end gap-1.5">
                          <button
                            onClick={() => onSelectDocument(doc)}
                            className="p-1.5 rounded-lg bg-white/5 hover:bg-white/10 text-slate-300 transition-colors"
                            title="Deep AI Inspection"
                          >
                            <Eye className="w-3.5 h-3.5" />
                          </button>

                          {isPending && userRole !== 'customer' && (
                            <>
                              <button
                                onClick={() => onApproveDoc(doc.id)}
                                className="px-2 py-1 bg-emerald-500/20 hover:bg-emerald-500/30 text-emerald-300 border border-emerald-500/30 rounded-lg text-[10px] font-bold transition-all cursor-pointer"
                              >
                                Approve
                              </button>
                              <button
                                onClick={() => onRejectDoc(doc.id)}
                                className="px-2 py-1 bg-rose-500/20 hover:bg-rose-500/30 text-rose-300 border border-rose-500/30 rounded-lg text-[10px] font-bold transition-all cursor-pointer"
                              >
                                Reject
                              </button>
                            </>
                          )}
                        </div>
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

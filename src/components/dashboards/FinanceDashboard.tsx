import React, { useState } from 'react';
import { DocumentItem, UserAccount } from '../../types';
import { 
  Receipt, 
  CheckCircle2, 
  AlertTriangle, 
  Clock, 
  ShieldCheck, 
  DollarSign, 
  Search, 
  Filter, 
  Building, 
  AlertOctagon,
  ArrowUpRight
} from 'lucide-react';

interface FinanceDashboardProps {
  currentUser: UserAccount;
  documents: DocumentItem[];
  onSelectDocument: (doc: DocumentItem) => void;
  onApproveDoc: (docId: string) => void;
  onRejectDoc: (docId: string) => void;
}

export const FinanceDashboard: React.FC<FinanceDashboardProps> = ({
  currentUser,
  documents,
  onSelectDocument,
  onApproveDoc,
  onRejectDoc,
}) => {
  const [filterSubCat, setFilterSubCat] = useState<string>('all');

  // Filter only invoices
  const invoices = documents.filter(d => d.category === 'invoice');
  const pendingInvoices = invoices.filter(d => ['submitted', 'processing', 'under_review'].includes(d.status));
  const duplicateAlerts = invoices.filter(d => (d.duplicateDetected || d.status === 'flagged_duplicate') && !['approved', 'rejected'].includes(d.status));
  const highValueInvoices = invoices.filter(d => d.amount >= 500000);
  const totalInvoiceAmountApproved = invoices.filter(d => d.status === 'approved').reduce((acc, curr) => acc + curr.amount, 0);

  const filteredInvoices = filterSubCat === 'all' 
    ? invoices 
    : invoices.filter(d => d.subCategory === filterSubCat);

  return (
    <div className="space-y-6 font-sans text-slate-100">
      {/* Top Header Banner */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-[#0A0A0A] border border-white/10 rounded-2xl p-5 shadow-xl backdrop-blur-xl">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 text-emerald-300 border border-emerald-500/30 text-xs font-semibold mb-1">
            <ShieldCheck className="w-3.5 h-3.5" />
            <span>Commercial Finance & GST Reconciliation Hub</span>
          </div>
          <h1 className="text-xl font-extrabold text-white">Finance Officer Queue</h1>
          <p className="text-xs text-slate-400">Verifying vendor invoices, ATM maintenance bills, and branch expenses under RBI guidelines</p>
        </div>

        <div className="flex items-center gap-2">
          <span className="px-3 py-1 rounded-xl bg-[#050505] border border-white/10 text-xs font-mono text-slate-300">
            GSTN Live Lookup: <strong className="text-emerald-400 font-bold">ONLINE</strong>
          </span>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
        <div className="bg-[#0A0A0A] border border-white/10 rounded-2xl p-4 space-y-1 shadow-sm">
          <div className="text-xs text-slate-400">Pending Invoice Approvals</div>
          <div className="text-2xl font-extrabold text-indigo-400">{pendingInvoices.length}</div>
          <div className="text-[10px] text-slate-500">Requires finance officer sign-off</div>
        </div>

        <div className="bg-[#0A0A0A] border border-white/10 rounded-2xl p-4 space-y-1 shadow-sm">
          <div className="text-xs text-slate-400">Duplicate Alerts Intercepted</div>
          <div className="text-2xl font-extrabold text-rose-400">{duplicateAlerts.length}</div>
          <div className="text-[10px] text-slate-500">Perceptual hash matches</div>
        </div>

        <div className="bg-[#0A0A0A] border border-white/10 rounded-2xl p-4 space-y-1 shadow-sm">
          <div className="text-xs text-slate-400">High-Value Invoices (&gt;₹5L)</div>
          <div className="text-2xl font-extrabold text-amber-400">{highValueInvoices.length}</div>
          <div className="text-[10px] text-slate-500">Triggers dual sign-off gate</div>
        </div>

        <div className="bg-[#0A0A0A] border border-white/10 rounded-2xl p-4 space-y-1 shadow-sm">
          <div className="text-xs text-slate-400">Total Approved Disbursement</div>
          <div className="text-xl font-extrabold text-emerald-400 font-mono">₹{totalInvoiceAmountApproved.toLocaleString('en-IN')}</div>
          <div className="text-[10px] text-slate-500">YTD Settled Invoices</div>
        </div>
      </div>

      {/* Duplicate Alert Banner if any */}
      {duplicateAlerts.length > 0 && (
        <div className="p-4 rounded-2xl bg-rose-500/10 border border-rose-500/30 flex items-center justify-between gap-4 backdrop-blur-xl">
          <div className="flex items-center gap-3">
            <AlertTriangle className="w-6 h-6 text-rose-400 shrink-0" />
            <div>
              <h3 className="text-xs font-bold text-rose-300 uppercase tracking-wider">Duplicate Invoice Submission Detected</h3>
              <p className="text-xs text-slate-300">
                Claim {duplicateAlerts[0].id} matches previously paid hotel folio. Prevented double disbursement of ₹{duplicateAlerts[0].amount.toLocaleString('en-IN')}.
              </p>
            </div>
          </div>
          <button
            onClick={() => onSelectDocument(duplicateAlerts[0])}
            className="px-3.5 py-1.5 rounded-xl bg-rose-600 hover:bg-rose-500 text-white font-bold text-xs shrink-0 transition-all cursor-pointer shadow-lg shadow-rose-600/20"
          >
            Review Flag
          </button>
        </div>
      )}

      {/* Invoice Filter & Main Table Queue */}
      <div className="bg-[#0A0A0A] border border-white/10 rounded-2xl p-5 shadow-xl space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-white/10 pb-4">
          <h2 className="text-sm font-bold text-white flex items-center gap-2">
            <Receipt className="w-4 h-4 text-emerald-400" /> Commercial Invoices Queue
          </h2>

          <div className="flex items-center gap-2">
            <Filter className="w-3.5 h-3.5 text-slate-400" />
            <select
              value={filterSubCat}
              onChange={(e) => setFilterSubCat(e.target.value)}
              className="bg-[#050505] border border-white/10 rounded-xl px-3 py-1.5 text-xs text-slate-200 focus:outline-none focus:border-indigo-500"
            >
              <option value="all">All Sub-Categories</option>
              <option value="vendor_invoice">Vendor Invoice</option>
              <option value="atm_maintenance">ATM Maintenance</option>
              <option value="branch_expense">Branch Expense</option>
              <option value="travel_reimbursement">Travel Expense</option>
            </select>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="border-b border-white/10 text-slate-400 text-[11px] font-semibold uppercase tracking-wider">
                <th className="pb-3 pl-2">Invoice Ref & Vendor</th>
                <th className="pb-3">GSTIN / Tax ID</th>
                <th className="pb-3">Sub-Category</th>
                <th className="pb-3">Amount (INR)</th>
                <th className="pb-3">Risk Level</th>
                <th className="pb-3">Status</th>
                <th className="pb-3 text-right pr-2">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5">
              {filteredInvoices.map((doc) => (
                <tr key={doc.id} className="hover:bg-white/5 transition-colors group">
                  <td className="py-3.5 pl-2">
                    <div className="font-bold text-white group-hover:text-indigo-300 transition-colors">{doc.title}</div>
                    <div className="text-[10px] text-slate-500 font-mono">{doc.id} • {doc.vendorOrApplicant}</div>
                  </td>
                  <td className="py-3.5 font-mono text-[11px] text-slate-300">
                    {doc.gstNumber || 'N/A'}
                  </td>
                  <td className="py-3.5">
                    <span className="px-2 py-0.5 rounded text-[10px] font-medium bg-[#050505] text-slate-300 border border-white/10 capitalize">
                      {doc.subCategory.replace('_', ' ')}
                    </span>
                  </td>
                  <td className="py-3.5 font-bold text-white font-mono">
                    ₹{doc.amount.toLocaleString('en-IN')}
                  </td>
                  <td className="py-3.5">
                    <span className={`px-2 py-0.5 rounded text-[10px] font-bold uppercase ${
                      doc.riskLevel === 'low' ? 'bg-emerald-500/10 text-emerald-400' : doc.riskLevel === 'high' ? 'bg-amber-500/10 text-amber-400' : 'bg-rose-500/10 text-rose-400'
                    }`}>
                      {doc.riskLevel} ({doc.riskScore})
                    </span>
                  </td>
                  <td className="py-3.5">
                    <span className={`px-2.5 py-1 rounded-full text-[10px] font-extrabold uppercase ${
                      doc.status === 'approved' ? 'bg-emerald-500/20 text-emerald-400' : doc.status === 'under_review' ? 'bg-blue-500/20 text-blue-400' : 'bg-rose-500/20 text-rose-400'
                    }`}>
                      {doc.status.replace('_', ' ')}
                    </span>
                  </td>
                  <td className="py-3.5 text-right pr-2 space-x-2">
                    <button
                      onClick={() => onSelectDocument(doc)}
                      className="px-2.5 py-1 rounded-xl bg-[#050505] hover:bg-white/10 text-slate-200 font-medium text-[11px] transition-all cursor-pointer border border-white/10"
                    >
                      Audit
                    </button>
                    {doc.status !== 'approved' && (
                      <button
                        onClick={() => onApproveDoc(doc.id)}
                        className="px-2.5 py-1 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-[11px] shadow transition-all cursor-pointer"
                      >
                        Approve
                      </button>
                    )}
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

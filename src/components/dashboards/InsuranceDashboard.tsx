import React, { useState } from 'react';
import { DocumentItem, UserAccount } from '../../types';
import { 
  HeartPulse, 
  ShieldAlert, 
  CheckCircle2, 
  AlertTriangle, 
  FileText, 
  Filter, 
  Car, 
  Building, 
  Activity,
  AlertOctagon
} from 'lucide-react';

interface InsuranceDashboardProps {
  currentUser: UserAccount;
  documents: DocumentItem[];
  onSelectDocument: (doc: DocumentItem) => void;
  onApproveDoc: (docId: string) => void;
  onRejectDoc: (docId: string) => void;
  onEscalateDoc: (docId: string) => void;
}

export const InsuranceDashboard: React.FC<InsuranceDashboardProps> = ({
  currentUser,
  documents,
  onSelectDocument,
  onApproveDoc,
  onRejectDoc,
  onEscalateDoc,
}) => {
  const [filterSubCat, setFilterSubCat] = useState<string>('all');

  const claims = documents.filter(d => d.category === 'insurance_claim');
  const pendingClaims = claims.filter(d => ['submitted', 'processing', 'under_review'].includes(d.status));
  const highRiskClaims = claims.filter(d => d.riskScore > 60 || d.riskLevel === 'high' || d.riskLevel === 'critical');
  const claimsWithMissingDocs = claims.filter(d => d.missingDocuments && d.missingDocuments.length > 0 && !['approved', 'rejected'].includes(d.status));

  const filteredClaims = filterSubCat === 'all'
    ? claims
    : claims.filter(d => d.subCategory === filterSubCat);

  return (
    <div className="space-y-6 font-sans text-slate-100">
      {/* Top Banner */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-[#0A0A0A] border border-white/10 rounded-2xl p-5 shadow-xl backdrop-blur-xl">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-purple-500/10 text-purple-300 border border-purple-500/30 text-xs font-semibold mb-1">
            <HeartPulse className="w-3.5 h-3.5" />
            <span>Health & Motor Insurance Adjudication Engine</span>
          </div>
          <h1 className="text-xl font-extrabold text-white">Insurance Officer Queue</h1>
          <p className="text-xs text-slate-400">Automated medical bill audit, IRDAI policy coverage validation & surveyor geotag inspection</p>
        </div>

        <div className="flex items-center gap-2">
          <span className="px-3 py-1 rounded-xl bg-[#050505] border border-white/10 text-xs font-mono text-purple-300">
            IRDAI Fraud Engine: <strong className="text-purple-400 font-bold">ACTIVE</strong>
          </span>
        </div>
      </div>

      {/* KPI Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="bg-[#0A0A0A] border border-white/10 rounded-2xl p-4 space-y-1 shadow-sm">
          <div className="text-xs text-slate-400">Claims Pending Review</div>
          <div className="text-2xl font-extrabold text-purple-400">{pendingClaims.length}</div>
          <div className="text-[10px] text-slate-500">Awaiting medical officer sign-off</div>
        </div>

        <div className="bg-[#0A0A0A] border border-white/10 rounded-2xl p-4 space-y-1 shadow-sm">
          <div className="text-xs text-slate-400">High Risk & Cap Breaches</div>
          <div className="text-2xl font-extrabold text-amber-400">{highRiskClaims.length}</div>
          <div className="text-[10px] text-slate-500">Exceeds sum insured cap limit</div>
        </div>

        <div className="bg-[#0A0A0A] border border-white/10 rounded-2xl p-4 space-y-1 shadow-sm">
          <div className="text-xs text-slate-400">Missing Document Flags</div>
          <div className="text-2xl font-extrabold text-rose-400">{claimsWithMissingDocs.length}</div>
          <div className="text-[10px] text-slate-500">e.g. Discharge page 3, EXIF geotag</div>
        </div>
      </div>

      {/* Missing Document Alert Banner if any */}
      {claimsWithMissingDocs.length > 0 && (
        <div className="p-4 rounded-2xl bg-amber-500/10 border border-amber-500/30 flex items-center justify-between gap-4 backdrop-blur-xl">
          <div className="flex items-center gap-3">
            <AlertTriangle className="w-6 h-6 text-amber-400 shrink-0" />
            <div>
              <h3 className="text-xs font-bold text-amber-300 uppercase tracking-wider">Missing Supporting Documents Flagged</h3>
              <p className="text-xs text-slate-300">
                Claim {claimsWithMissingDocs[0].id} ({claimsWithMissingDocs[0].vendorOrApplicant}) is missing {claimsWithMissingDocs[0].missingDocuments?.join(', ')}.
              </p>
            </div>
          </div>
          <button
            onClick={() => onSelectDocument(claimsWithMissingDocs[0])}
            className="px-3.5 py-1.5 rounded-xl bg-amber-600 hover:bg-amber-500 text-white font-bold text-xs shrink-0 transition-all cursor-pointer shadow-lg shadow-amber-600/20"
          >
            Inspect Claim
          </button>
        </div>
      )}

      {/* Claims Table */}
      <div className="bg-[#0A0A0A] border border-white/10 rounded-2xl p-5 shadow-xl space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-white/10 pb-4">
          <h2 className="text-sm font-bold text-white flex items-center gap-2">
            <HeartPulse className="w-4 h-4 text-purple-400" /> Insurance Claims Queue
          </h2>

          <div className="flex items-center gap-2">
            <Filter className="w-3.5 h-3.5 text-slate-400" />
            <select
              value={filterSubCat}
              onChange={(e) => setFilterSubCat(e.target.value)}
              className="bg-[#050505] border border-white/10 rounded-xl px-3 py-1.5 text-xs text-slate-200 focus:outline-none focus:border-purple-500"
            >
              <option value="all">All Claim Types</option>
              <option value="medical_claim">Medical Bills</option>
              <option value="vehicle_damage">Vehicle Damage</option>
              <option value="property_claim">Property Claim</option>
              <option value="death_claim">Death Claim</option>
            </select>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="border-b border-white/10 text-slate-400 text-[11px] font-semibold uppercase tracking-wider">
                <th className="pb-3 pl-2">Claim ID & Policyholder</th>
                <th className="pb-3">Policy Number</th>
                <th className="pb-3">Sub-Category</th>
                <th className="pb-3">Claim Amount</th>
                <th className="pb-3">Risk Rating</th>
                <th className="pb-3">Status</th>
                <th className="pb-3 text-right pr-2">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5">
              {filteredClaims.map((doc) => (
                <tr key={doc.id} className="hover:bg-white/5 transition-colors group">
                  <td className="py-3.5 pl-2">
                    <div className="font-bold text-white group-hover:text-purple-300 transition-colors">{doc.title}</div>
                    <div className="text-[10px] text-slate-500 font-mono">{doc.id} • {doc.vendorOrApplicant}</div>
                  </td>
                  <td className="py-3.5 font-mono text-[11px] text-purple-300">
                    {doc.policyNumber || 'N/A'}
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
                      doc.riskLevel === 'low' ? 'bg-emerald-500/10 text-emerald-400' : doc.riskLevel === 'medium' ? 'bg-blue-500/10 text-blue-400' : 'bg-amber-500/10 text-amber-400'
                    }`}>
                      {doc.riskLevel} ({doc.riskScore})
                    </span>
                  </td>
                  <td className="py-3.5">
                    <span className={`px-2.5 py-1 rounded-full text-[10px] font-extrabold uppercase ${
                      doc.status === 'approved' ? 'bg-emerald-500/20 text-emerald-400' : doc.status === 'escalated' ? 'bg-amber-500/20 text-amber-400' : 'bg-purple-500/20 text-purple-400'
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
                        className="px-2.5 py-1 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-[11px] transition-all cursor-pointer shadow"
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

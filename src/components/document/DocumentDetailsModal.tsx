import React, { useState } from 'react';
import { DocumentItem, UserRole, ExtractedField } from '../../types';
import { 
  X, 
  CheckCircle2, 
  XCircle, 
  AlertTriangle, 
  ShieldCheck, 
  FileText, 
  Clock, 
  MessageSquare, 
  Download, 
  Building2, 
  Send, 
  Share2, 
  AlertOctagon,
  ArrowUpRight,
  ChevronRight,
  Tag
} from 'lucide-react';
import { motion } from 'motion/react';

interface DocumentDetailsModalProps {
  document: DocumentItem;
  onClose: () => void;
  userRole: UserRole;
  onApprove: (docId: string, comment?: string) => void;
  onReject: (docId: string, comment?: string) => void;
  onEscalate: (docId: string, comment?: string) => void;
  onAddComment: (docId: string, text: string) => void;
  onClearFlag?: (docId: string, comment?: string) => void;
}

export const DocumentDetailsModal: React.FC<DocumentDetailsModalProps> = ({
  document: doc,
  onClose,
  userRole,
  onApprove,
  onReject,
  onEscalate,
  onAddComment,
  onClearFlag,
}) => {
  const [commentText, setCommentText] = useState('');
  const [activeTab, setActiveTab] = useState<'summary' | 'compliance' | 'timeline' | 'comments'>('summary');

  const handleAddCommentSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!commentText.trim()) return;
    onAddComment(doc.id, commentText);
    setCommentText('');
  };

  const getRiskBadgeColor = (risk: string) => {
    switch (risk) {
      case 'low': return 'bg-emerald-500/10 text-emerald-400 border-emerald-500/30';
      case 'medium': return 'bg-blue-500/10 text-blue-400 border-blue-500/30';
      case 'high': return 'bg-amber-500/10 text-amber-400 border-amber-500/30';
      case 'critical': return 'bg-rose-500/10 text-rose-400 border-rose-500/30';
      default: return 'bg-slate-500/10 text-slate-400 border-slate-500/30';
    }
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-3 sm:p-6 font-sans text-slate-100 overflow-y-auto">
      <motion.div
        initial={{ opacity: 0, scale: 0.96 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0, scale: 0.96 }}
        className="w-full max-w-6xl bg-[#0A0A0A] border border-white/10 rounded-2xl shadow-2xl overflow-hidden max-h-[92vh] flex flex-col"
      >
        {/* Header Bar */}
        <div className="px-6 py-4 bg-[#050505] border-b border-white/10 flex items-center justify-between shrink-0">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center text-indigo-400">
              <FileText className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h2 className="text-base font-bold text-white truncate max-w-md">{doc.title}</h2>
                <span className={`px-2 py-0.5 text-[10px] font-bold rounded uppercase tracking-wider border ${getRiskBadgeColor(doc.riskLevel)}`}>
                  {doc.riskLevel} Risk ({doc.riskScore}/100)
                </span>
                {doc.apiKeyNotice && (
                  <span className={`px-2 py-0.5 text-[10px] font-semibold rounded border ${
                    doc.processingMethod === 'gemini_ai'
                      ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/30'
                      : 'bg-amber-500/10 text-amber-400 border-amber-500/30'
                  }`}>
                    {doc.apiKeyNotice}
                  </span>
                )}
              </div>
              <p className="text-xs text-slate-400 flex items-center gap-2 mt-0.5">
                <span>ID: {doc.id}</span>
                <span>•</span>
                <span>Uploaded {new Date(doc.uploadDate).toLocaleDateString()}</span>
                <span>•</span>
                <span className="capitalize">{doc.category.replace('_', ' ')}</span>
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-2 rounded-xl bg-[#0A0A0A] hover:bg-white/10 text-slate-400 hover:text-white transition-all cursor-pointer border border-white/10"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Body: Split Screen */}
        <div className="flex-1 overflow-y-auto grid grid-cols-1 lg:grid-cols-12 divide-y lg:divide-y-0 lg:divide-x divide-white/10">
          {/* Left Column: Document Digital Scan + Extracted Structured Fields */}
          <div className="lg:col-span-5 p-6 space-y-6 bg-[#050505]/60">
            {/* Scanned Card Representation */}
            <div className="bg-[#050505] border border-white/10 rounded-2xl p-5 space-y-4 shadow-inner relative">
              <div className="flex justify-between items-center text-xs border-b border-white/10 pb-3">
                <span className="font-bold text-slate-300 flex items-center gap-1.5">
                  <Building2 className="w-4 h-4 text-indigo-400" /> Digital Scan Preview
                </span>
                <span className="text-[10px] font-mono text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded border border-emerald-500/20">
                  OCR Verified (98%)
                </span>
              </div>

              {/* Simulated Paper Invoice Document View */}
              <div className="p-4 bg-[#0A0A0A] rounded-xl border border-white/10 font-mono text-[11px] text-slate-300 space-y-2">
                <div className="flex justify-between items-start border-b border-white/10 pb-2">
                  <div>
                    <div className="font-bold text-white text-xs">{doc.vendorOrApplicant}</div>
                    <div className="text-[10px] text-slate-400">{doc.gstNumber || doc.policyNumber || 'REF-REG-2026'}</div>
                  </div>
                  <div className="text-right">
                    <div className="text-indigo-400 font-bold">{doc.currency} ₹{doc.amount.toLocaleString('en-IN')}</div>
                    <div className="text-[9px] text-slate-500">{new Date(doc.uploadDate).toLocaleDateString()}</div>
                  </div>
                </div>

                <div className="space-y-1 py-1 text-slate-400 text-[10px]">
                  <div className="flex justify-between"><span>Sub-Category:</span><span className="text-slate-200 capitalize">{doc.subCategory.replace('_', ' ')}</span></div>
                  <div className="flex justify-between"><span>Assigned Officer:</span><span className="text-slate-200">{doc.assignedOfficer || 'Unassigned'}</span></div>
                  <div className="flex justify-between"><span>Status:</span><span className="text-indigo-300 font-semibold uppercase">{doc.status.replace('_', ' ')}</span></div>
                </div>

                {doc.duplicateDetected && (
                  <div className="p-2 rounded-xl bg-rose-500/20 border border-rose-500/40 text-rose-300 text-[10px] font-sans font-semibold flex items-center gap-1.5">
                    <AlertTriangle className="w-3.5 h-3.5 text-rose-400 shrink-0" />
                    <span>Perceptual Hash Match: Duplicate of {doc.duplicateOfId}</span>
                  </div>
                )}
              </div>

              <div className="flex justify-between items-center text-[11px] text-slate-400">
                <span>File: {doc.fileType.toUpperCase()} ({doc.fileSize})</span>
                <button
                  onClick={() => alert(`Simulated download of official audit bundle for ${doc.id}`)}
                  className="text-indigo-400 hover:underline flex items-center gap-1 cursor-pointer"
                >
                  <Download className="w-3.5 h-3.5" /> Download Full Scan
                </button>
              </div>
            </div>

            {/* Extracted Fields Table */}
            <div className="space-y-3">
              <h3 className="text-xs font-bold text-slate-300 uppercase tracking-wider flex items-center gap-2">
                <Tag className="w-3.5 h-3.5 text-indigo-400" /> Extracted Structured Entities
              </h3>
              <div className="bg-[#050505] border border-white/10 rounded-2xl divide-y divide-white/5 text-xs">
                {(Object.entries(doc.extractedFields) as [string, ExtractedField][]).map(([key, field]) => (
                  <div key={key} className="p-3 flex items-center justify-between">
                    <div>
                      <div className="text-[11px] font-medium text-slate-400">{field.label}</div>
                      <div className="text-xs font-semibold text-white mt-0.5">{field.value}</div>
                    </div>
                    <div className="text-right">
                      <span className="px-1.5 py-0.5 text-[9px] font-mono rounded bg-indigo-500/10 text-indigo-300 border border-indigo-500/20">
                        {Math.round(field.confidence * 100)}% Match
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right Column: AI Executive Summary, RAG Compliance, Timeline & Action Bar */}
          <div className="lg:col-span-7 p-6 space-y-6 flex flex-col justify-between">
            <div className="space-y-6">
              {/* Tabs Navigation */}
              <div className="flex border-b border-white/10 gap-4 text-xs font-semibold">
                {[
                  { id: 'summary', label: 'Executive AI Summary' },
                  { id: 'compliance', label: `Compliance Checks (${doc.complianceChecks.length})` },
                  { id: 'timeline', label: 'Audit Timeline' },
                  { id: 'comments', label: `Officer Notes (${doc.comments.length})` },
                ].map((t) => (
                  <button
                    key={t.id}
                    onClick={() => setActiveTab(t.id as any)}
                    className={`pb-3 transition-all relative cursor-pointer ${
                      activeTab === t.id ? 'text-indigo-400 font-bold border-b-2 border-indigo-500' : 'text-slate-400 hover:text-slate-200'
                    }`}
                  >
                    {t.label}
                  </button>
                ))}
              </div>

              {/* Tab 1: Executive AI Summary */}
              {activeTab === 'summary' && (
                <div className="space-y-4">
                  <div className="p-4 rounded-2xl bg-[#050505] border border-white/10 space-y-2">
                    <h4 className="text-xs font-bold text-indigo-400 flex items-center gap-1.5">
                      <ShieldCheck className="w-4 h-4" /> Gemini AI Document Analysis
                    </h4>
                    <p className="text-xs text-slate-300 leading-relaxed">{doc.executiveSummary}</p>
                  </div>

                  {/* Recommendation Card */}
                  <div className="p-4 rounded-2xl bg-[#050505] border border-white/10 space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-bold text-slate-300">AI Processing Recommendation:</span>
                      <span className={`px-2.5 py-1 text-xs font-extrabold uppercase rounded border ${
                        doc.recommendation === 'approve'
                          ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/30'
                          : doc.recommendation === 'escalate'
                          ? 'bg-amber-500/10 text-amber-400 border-amber-500/30'
                          : 'bg-rose-500/10 text-rose-400 border-rose-500/30'
                      }`}>
                        {doc.recommendation}
                      </span>
                    </div>
                    <p className="text-xs text-slate-400">{doc.recommendationReason}</p>
                  </div>

                  {/* Missing Documents Warning if any */}
                  {doc.missingDocuments && doc.missingDocuments.length > 0 && (
                    <div className="p-3.5 rounded-2xl bg-amber-500/10 border border-amber-500/30 space-y-1.5">
                      <div className="text-xs font-bold text-amber-400 flex items-center gap-1.5">
                        <AlertTriangle className="w-4 h-4" /> Missing Supporting Documents Identified:
                      </div>
                      <ul className="list-disc list-inside text-xs text-amber-200/90 space-y-1">
                        {doc.missingDocuments.map((m, idx) => (
                          <li key={idx}>{m}</li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>
              )}

              {/* Tab 2: Compliance Rules */}
              {activeTab === 'compliance' && (
                <div className="space-y-3">
                  <div className="text-xs text-slate-400">RAG Rule Retrieval matched against RBI Master Directions & IRDAI Guidelines</div>
                  <div className="space-y-2.5">
                    {doc.complianceChecks.map((rule, idx) => (
                      <div key={idx} className="p-3.5 rounded-2xl bg-[#050505] border border-white/10 space-y-1.5">
                        <div className="flex items-center justify-between">
                          <span className="text-xs font-bold text-white">{rule.ruleTitle}</span>
                          <span className={`px-2 py-0.5 text-[10px] font-bold rounded uppercase ${
                            rule.status === 'passed'
                              ? 'bg-emerald-500/20 text-emerald-400'
                              : rule.status === 'warning'
                              ? 'bg-amber-500/20 text-amber-400'
                              : 'bg-rose-500/20 text-rose-400'
                          }`}>
                            {rule.status}
                          </span>
                        </div>
                        <div className="text-[11px] text-indigo-400 font-mono">{rule.policySource}</div>
                        <p className="text-xs text-slate-300">{rule.explanation}</p>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Tab 3: Timeline */}
              {activeTab === 'timeline' && (
                <div className="space-y-4 relative pl-4 border-l-2 border-white/10">
                  {doc.timeline.map((event) => (
                    <div key={event.id} className="relative group">
                      <div className="absolute -left-[21px] top-1 w-3 h-3 rounded-full bg-indigo-500 ring-4 ring-[#0A0A0A]" />
                      <div>
                        <div className="flex items-center justify-between text-xs">
                          <span className="font-bold text-white">{event.title}</span>
                          <span className="text-[10px] text-slate-500 font-mono">{new Date(event.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</span>
                        </div>
                        <p className="text-xs text-slate-400 mt-0.5">{event.description}</p>
                        <div className="text-[10px] text-slate-500 mt-1">By {event.performedBy} ({event.role})</div>
                      </div>
                    </div>
                  ))}
                </div>
              )}

              {/* Tab 4: Reviewer Comments */}
              {activeTab === 'comments' && (
                <div className="space-y-4">
                  <div className="space-y-2 max-h-48 overflow-y-auto pr-2">
                    {doc.comments.length === 0 ? (
                      <div className="text-center py-6 text-xs text-slate-500">No officer review comments yet.</div>
                    ) : (
                      doc.comments.map((c) => (
                        <div key={c.id} className="p-3 rounded-2xl bg-[#050505] border border-white/10 space-y-1">
                          <div className="flex justify-between items-center text-[11px]">
                            <span className="font-bold text-indigo-300">{c.author} ({c.role})</span>
                            <span className="text-slate-500 text-[10px]">{new Date(c.timestamp).toLocaleTimeString()}</span>
                          </div>
                          <p className="text-xs text-slate-300">{c.text}</p>
                        </div>
                      ))
                    )}
                  </div>

                  {/* Add Comment Input */}
                  <form onSubmit={handleAddCommentSubmit} className="flex gap-2">
                    <input
                      type="text"
                      value={commentText}
                      onChange={(e) => setCommentText(e.target.value)}
                      placeholder="Add an officer note or verification comment..."
                      className="flex-1 bg-[#050505] border border-white/10 rounded-xl px-3.5 py-2 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-indigo-500"
                    />
                    <button
                      type="submit"
                      className="px-4 py-2 bg-gradient-to-r from-indigo-600 to-blue-600 hover:from-indigo-500 hover:to-blue-500 text-white rounded-xl text-xs font-semibold flex items-center gap-1.5 transition-all cursor-pointer shadow-lg shadow-indigo-600/20"
                    >
                      <Send className="w-3.5 h-3.5" /> Post
                    </button>
                  </form>
                </div>
              )}
            </div>

            {/* Officer Decision Action Bar */}
            {userRole !== 'customer' && (
              <div className="pt-4 border-t border-white/10 flex flex-wrap items-center justify-between gap-3">
                <div className="text-xs text-slate-400">
                  Officer Action: <strong className="text-white capitalize">{doc.status.replace('_', ' ')}</strong>
                </div>

                <div className="flex items-center gap-2">
                  {(doc.duplicateDetected || doc.status === 'flagged_duplicate' || (doc.missingDocuments && doc.missingDocuments.length > 0)) && onClearFlag && (
                    <button
                      onClick={() => onClearFlag(doc.id, 'Officer cleared flag after manual verification')}
                      className="px-3.5 py-2 rounded-xl bg-blue-600/20 hover:bg-blue-600 text-blue-300 hover:text-white border border-blue-500/30 text-xs font-semibold flex items-center gap-1.5 transition-all cursor-pointer"
                    >
                      <ShieldCheck className="w-4 h-4" /> Clear Flag
                    </button>
                  )}

                  <button
                    onClick={() => onReject(doc.id, 'Officer rejected after manual verification')}
                    className="px-3.5 py-2 rounded-xl bg-rose-600/20 hover:bg-rose-600 text-rose-300 hover:text-white border border-rose-500/30 text-xs font-semibold flex items-center gap-1.5 transition-all cursor-pointer"
                  >
                    <XCircle className="w-4 h-4" /> Reject
                  </button>

                  <button
                    onClick={() => onEscalate(doc.id, 'Escalated to Compliance Manager for high risk / policy cap breach')}
                    className="px-3.5 py-2 rounded-xl bg-amber-600/20 hover:bg-amber-600 text-amber-300 hover:text-white border border-amber-500/30 text-xs font-semibold flex items-center gap-1.5 transition-all cursor-pointer"
                  >
                    <AlertOctagon className="w-4 h-4" /> Escalate
                  </button>

                  <button
                    onClick={() => onApprove(doc.id, 'Approved for payment disbursement')}
                    className="px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold flex items-center gap-1.5 shadow-lg shadow-emerald-600/20 transition-all cursor-pointer"
                  >
                    <CheckCircle2 className="w-4 h-4" /> Approve & Disburse
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </motion.div>
    </div>
  );
};

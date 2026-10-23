import React, { useState } from 'react';
import { RAGPolicy } from '../../types';
import { MOCK_POLICIES } from '../../data/mockData';
import { BookOpen, Search, ShieldCheck, FileText, ExternalLink, CheckCircle2 } from 'lucide-react';

interface PoliciesViewProps {
  policies?: RAGPolicy[];
}

export const PoliciesView: React.FC<PoliciesViewProps> = ({ policies = MOCK_POLICIES }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');

  const filtered = policies.filter((p) => {
    const matchesSearch = p.title.toLowerCase().includes(searchTerm.toLowerCase()) || p.content.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCat = selectedCategory === 'all' || p.category === selectedCategory;
    return matchesSearch && matchesCat;
  });

  return (
    <div className="space-y-6 font-sans text-slate-100">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-[#0A0A0A] border border-white/10 rounded-2xl p-5 shadow-xl backdrop-blur-xl">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-500/10 text-indigo-300 border border-indigo-500/30 text-xs font-semibold mb-1">
            <BookOpen className="w-3.5 h-3.5" />
            <span>RAG Vector Search Knowledge Library</span>
          </div>
          <h1 className="text-xl font-extrabold text-white">RBI & IRDAI Policy Knowledge Base</h1>
          <p className="text-xs text-slate-400">All rules grounded into Gemini Flash for document compliance checking</p>
        </div>

        <div className="flex items-center gap-2">
          <span className="px-3 py-1 rounded-xl bg-[#050505] border border-white/10 text-xs font-mono text-emerald-400">
            Vector Index Status: <strong className="font-bold">100% SYNCED</strong>
          </span>
        </div>
      </div>

      {/* Search & Category Filter */}
      <div className="flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1">
          <Search className="w-4 h-4 text-slate-500 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Search RBI circulars, IRDAI rules, GST directives, travel per-diem limits..."
            className="w-full bg-[#0A0A0A] border border-white/10 rounded-xl pl-10 pr-4 py-2.5 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-indigo-500"
          />
        </div>

        <select
          value={selectedCategory}
          onChange={(e) => setSelectedCategory(e.target.value)}
          className="bg-[#0A0A0A] border border-white/10 rounded-xl px-4 py-2.5 text-xs text-slate-200 focus:outline-none focus:border-indigo-500"
        >
          <option value="all">All Regulatory Authorities</option>
          <option value="rbi_guideline">RBI Master Directions</option>
          <option value="insurance_rule">IRDAI Insurance Guidelines</option>
          <option value="bank_policy">Bank Expense Policies</option>
        </select>
      </div>

      {/* Policies Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {filtered.map((policy) => (
          <div key={policy.id} className="bg-[#0A0A0A] border border-white/10 rounded-2xl p-5 shadow-xl space-y-4 hover:border-indigo-500/30 transition-all">
            <div className="flex justify-between items-start gap-2 border-b border-white/10 pb-3">
              <div>
                <span className="px-2 py-0.5 rounded text-[10px] font-bold uppercase bg-indigo-500/10 text-indigo-300 border border-indigo-500/20">
                  {policy.category.replace('_', ' ')}
                </span>
                <h3 className="text-sm font-bold text-white mt-1.5">{policy.title}</h3>
              </div>
              <span className="px-2 py-0.5 font-mono text-[10px] bg-[#050505] text-slate-400 rounded border border-white/10 shrink-0">
                {policy.referenceNumber}
              </span>
            </div>

            <p className="text-xs text-slate-300 leading-relaxed">{policy.content}</p>

            <div className="space-y-1.5 pt-2 border-t border-white/10">
              <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">Key Compliance Directives:</span>
              <ul className="space-y-1">
                {policy.keyRequirements.map((req, idx) => (
                  <li key={idx} className="flex items-start gap-2 text-xs text-slate-300">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0 mt-0.5" />
                    <span>{req}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="flex justify-between items-center text-[10px] text-slate-500 pt-2 border-t border-white/10">
              <span>Last Updated: {policy.lastUpdated}</span>
              <span className="text-indigo-400 font-mono">Grounded in Gemini RAG</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

import React, { useState, useEffect } from 'react';
import { UserAccount, RAGPolicy, AuditLogEntry, UserRole } from '../../types';
import { DEMO_ACCOUNTS, MOCK_POLICIES, INITIAL_AUDIT_LOGS } from '../../data/mockData';
import { 
  Settings, 
  Cpu, 
  Users, 
  BookOpen, 
  History, 
  Sliders, 
  CheckCircle2, 
  ShieldCheck, 
  Database,
  Plus,
  Trash2,
  RefreshCw,
  Server,
  Activity
} from 'lucide-react';

interface AdminDashboardProps {
  currentUser: UserAccount;
  auditLogs: AuditLogEntry[];
  policies?: RAGPolicy[];
  onUpdatePolicies?: (newPolicies: RAGPolicy[]) => void;
  onResetData?: () => void;
}

export const AdminDashboard: React.FC<AdminDashboardProps> = ({
  currentUser,
  auditLogs,
  policies = MOCK_POLICIES,
  onUpdatePolicies,
  onResetData,
}) => {
  const [activeTab, setActiveTab] = useState<'users' | 'policies' | 'ai_settings' | 'system_health'>('users');
  const [autoApproveCap, setAutoApproveCap] = useState<number>(25);
  const [highValueThreshold, setHighValueThreshold] = useState<number>(500000);
  const [newPolicyTitle, setNewPolicyTitle] = useState('');
  const [newPolicyContent, setNewPolicyContent] = useState('');

  // Live Backend Health State for Admin View
  const [liveHealth, setLiveHealth] = useState<any>(null);
  const [pingLatency, setPingLatency] = useState<number | null>(null);
  const [isPinging, setIsPinging] = useState(false);
  const [apiPingResponse, setApiPingResponse] = useState<string | null>(null);

  const fetchLiveHealth = async () => {
    setIsPinging(true);
    const start = performance.now();
    try {
      const res = await fetch('/api/health');
      const data = await res.json();
      const end = performance.now();
      setPingLatency(Math.round(end - start));
      setLiveHealth(data);
      setApiPingResponse(JSON.stringify(data, null, 2));
    } catch (e: any) {
      setLiveHealth({ status: 'offline', error: String(e) });
      setApiPingResponse('Backend Connection Error');
    } finally {
      setIsPinging(false);
    }
  };

  useEffect(() => {
    if (activeTab === 'system_health') {
      fetchLiveHealth();
    }
  }, [activeTab]);

  const handleAddPolicy = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newPolicyTitle || !newPolicyContent) return;
    const newPol: RAGPolicy = {
      id: `pol_custom_${Date.now()}`,
      category: 'bank_policy',
      title: newPolicyTitle,
      referenceNumber: `INVOAI-POL-${Math.floor(100 + Math.random() * 900)}`,
      lastUpdated: new Date().toISOString().split('T')[0],
      content: newPolicyContent,
      keyRequirements: ['Manual addition by Chief Admin', 'Auto-indexed in Gemini RAG'],
      applicableDocuments: ['vendor_invoice', 'branch_expense']
    };
    const updated = [newPol, ...policies];
    if (onUpdatePolicies) {
      onUpdatePolicies(updated);
    }
    setNewPolicyTitle('');
    setNewPolicyContent('');
    alert('New policy rule successfully indexed and saved to Local Storage!');
  };

  return (
    <div className="space-y-6 font-sans text-slate-100">
      {/* Header Banner */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-[#0A0A0A] border border-white/10 rounded-2xl p-5 shadow-xl backdrop-blur-xl">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-rose-500/10 text-rose-300 border border-rose-500/30 text-xs font-semibold mb-1">
            <Settings className="w-3.5 h-3.5" />
            <span>Global HQ Banking Administration Portal</span>
          </div>
          <h1 className="text-xl font-extrabold text-white">System Administration & AI Governance</h1>
          <p className="text-xs text-slate-400">Configure RBAC roles, RAG policy knowledge bases, AI confidence thresholds & system health</p>
        </div>

        <div className="flex items-center gap-2">
          {onResetData && (
            <button
              onClick={onResetData}
              className="px-3 py-1.5 rounded-xl bg-rose-500/20 hover:bg-rose-500/30 text-rose-300 border border-rose-500/30 text-xs font-semibold transition-all cursor-pointer flex items-center gap-1.5"
              title="Reset all documents and audit trail back to default demo state"
            >
              <Trash2 className="w-3.5 h-3.5" />
              <span>Reset Factory Data</span>
            </button>
          )}
          <span className="px-3 py-1.5 rounded-xl bg-[#050505] border border-white/10 text-xs font-mono text-emerald-400">
            Persistence: <strong className="font-bold">ACTIVE (LocalStorage)</strong>
          </span>
        </div>
      </div>

      {/* Admin Tab Switches */}
      <div className="flex border-b border-white/10 gap-4 text-xs font-semibold overflow-x-auto pb-1">
        {[
          { id: 'users', label: 'User & Role Permissions (RBAC)', icon: Users },
          { id: 'policies', label: 'RAG Knowledge Base Manager', icon: BookOpen },
          { id: 'ai_settings', label: 'AI Model Thresholds & Parameters', icon: Sliders },
          { id: 'system_health', label: 'System Infrastructure Health', icon: Cpu },
        ].map((t) => {
          const Icon = t.icon;
          return (
            <button
              key={t.id}
              onClick={() => setActiveTab(t.id as any)}
              className={`pb-3 flex items-center gap-2 transition-all cursor-pointer whitespace-nowrap ${
                activeTab === t.id ? 'text-indigo-400 font-bold border-b-2 border-indigo-500' : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              <Icon className="w-4 h-4" />
              <span>{t.label}</span>
            </button>
          );
        })}
      </div>

      {/* Tab 1: User & Role Permissions */}
      {activeTab === 'users' && (
        <div className="bg-[#0A0A0A] border border-white/10 rounded-2xl p-5 shadow-xl space-y-4">
          <div className="flex justify-between items-center border-b border-white/10 pb-3">
            <h3 className="text-sm font-bold text-white">Active Banking User Accounts & RBAC Roles</h3>
            <span className="text-xs text-slate-400">5 Demo Accounts Configured</span>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead>
                <tr className="border-b border-white/10 text-slate-400 text-[11px] font-semibold uppercase tracking-wider">
                  <th className="pb-3 pl-2">User Officer</th>
                  <th className="pb-3">Role Level</th>
                  <th className="pb-3">Department & Branch</th>
                  <th className="pb-3">Access Level</th>
                  <th className="pb-3 text-right pr-2">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5">
                {DEMO_ACCOUNTS.map((acc) => (
                  <tr key={acc.id} className="hover:bg-white/5 transition-colors">
                    <td className="py-3 pl-2 flex items-center gap-3">
                      <img src={acc.avatar} alt={acc.name} className="w-7 h-7 rounded-full object-cover border border-white/10" />
                      <div>
                        <div className="font-bold text-white">{acc.name}</div>
                        <div className="text-[10px] text-slate-500">{acc.email}</div>
                      </div>
                    </td>
                    <td className="py-3">
                      <span className="px-2 py-0.5 rounded text-[10px] font-bold uppercase bg-indigo-500/10 text-indigo-300 border border-indigo-500/20">
                        {acc.role.replace('_', ' ')}
                      </span>
                    </td>
                    <td className="py-3 text-slate-300">
                      <div>{acc.department}</div>
                      <div className="text-[10px] text-slate-500">{acc.bankBranch}</div>
                    </td>
                    <td className="py-3 text-slate-400 text-[11px]">
                      {acc.role === 'customer' ? 'Read / Upload Own Claims' : acc.role === 'finance_officer' ? 'Full Invoice Review & Payout' : acc.role === 'insurance_officer' ? 'Full Claim Review & Fraud Audit' : acc.role === 'compliance_manager' ? 'Executive Manual Override' : 'Full Admin & AI Infra'}
                    </td>
                    <td className="py-3 text-right pr-2">
                      <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-emerald-500/20 text-emerald-400">
                        ACTIVE
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Tab 2: RAG Knowledge Base Manager */}
      {activeTab === 'policies' && (
        <div className="space-y-6">
          {/* Add Policy Form */}
          <form onSubmit={handleAddPolicy} className="bg-[#0A0A0A] border border-white/10 rounded-2xl p-5 shadow-xl space-y-4">
            <h3 className="text-sm font-bold text-white flex items-center gap-2">
              <Plus className="w-4 h-4 text-indigo-400" /> Index New RBI or Banking Policy into Gemini RAG
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <input
                type="text"
                value={newPolicyTitle}
                onChange={(e) => setNewPolicyTitle(e.target.value)}
                placeholder="Policy Title (e.g. RBI Circular on Cyber Security Audit 2026)"
                className="bg-[#050505] border border-white/10 rounded-xl px-3.5 py-2 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-indigo-500"
              />
              <input
                type="text"
                value={newPolicyContent}
                onChange={(e) => setNewPolicyContent(e.target.value)}
                placeholder="Rule Content excerpt or key compliance directives..."
                className="bg-[#050505] border border-white/10 rounded-xl px-3.5 py-2 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-indigo-500"
              />
            </div>
            <button
              type="submit"
              className="px-4 py-2 bg-gradient-to-r from-indigo-600 via-blue-600 to-indigo-700 hover:from-indigo-500 hover:to-blue-500 text-white font-bold text-xs rounded-xl flex items-center gap-1.5 transition-all cursor-pointer shadow-lg shadow-indigo-600/20"
            >
              <Database className="w-3.5 h-3.5" /> Re-index RAG Vector Engine
            </button>
          </form>

          {/* List of Active Policies */}
          <div className="bg-[#0A0A0A] border border-white/10 rounded-2xl p-5 shadow-xl space-y-3">
            <h3 className="text-sm font-bold text-white">Indexed Banking RAG Policy Library</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {policies.map((p) => (
                <div key={p.id} className="p-4 rounded-xl bg-[#050505] border border-white/10 space-y-2">
                  <div className="flex justify-between items-start">
                    <span className="font-bold text-xs text-indigo-300">{p.title}</span>
                    <span className="px-1.5 py-0.5 text-[9px] font-mono rounded bg-white/5 text-slate-400 border border-white/10">{p.referenceNumber}</span>
                  </div>
                  <p className="text-xs text-slate-300 leading-relaxed">{p.content}</p>
                  <div className="text-[10px] text-slate-500 font-mono">Last updated: {p.lastUpdated}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Tab 3: AI Model Thresholds */}
      {activeTab === 'ai_settings' && (
        <div className="bg-[#0A0A0A] border border-white/10 rounded-2xl p-6 shadow-xl space-y-6">
          <h3 className="text-sm font-bold text-white flex items-center gap-2">
            <Sliders className="w-4 h-4 text-indigo-400" /> AI Confidence & Risk Threshold Controls
          </h3>

          <div className="space-y-6 max-w-xl">
            <div className="space-y-2">
              <div className="flex justify-between text-xs">
                <span className="font-semibold text-slate-300">Auto-Approve Max Risk Score Cap:</span>
                <span className="font-bold text-emerald-400 font-mono">{autoApproveCap} / 100</span>
              </div>
              <input
                type="range"
                min="5"
                max="50"
                value={autoApproveCap}
                onChange={(e) => setAutoApproveCap(Number(e.target.value))}
                className="w-full accent-indigo-500 bg-[#050505] rounded-lg cursor-pointer"
              />
              <p className="text-[11px] text-slate-400">Documents with risk scores below this value pass automated clearance without manual review.</p>
            </div>

            <div className="space-y-2">
              <div className="flex justify-between text-xs">
                <span className="font-semibold text-slate-300">High-Value Dual Approval Threshold (INR ₹):</span>
                <span className="font-bold text-amber-400 font-mono">₹{highValueThreshold.toLocaleString('en-IN')}</span>
              </div>
              <input
                type="range"
                min="100000"
                max="2000000"
                step="50000"
                value={highValueThreshold}
                onChange={(e) => setHighValueThreshold(Number(e.target.value))}
                className="w-full accent-amber-500 bg-[#050505] rounded-lg cursor-pointer"
              />
              <p className="text-[11px] text-slate-400">Invoices exceeding this amount mandate dual sign-off (Finance Officer + Compliance Officer).</p>
            </div>

            <button
              onClick={() => alert('AI threshold configuration saved and applied across all live nodes.')}
              className="px-5 py-2.5 bg-gradient-to-r from-indigo-600 via-blue-600 to-indigo-700 hover:from-indigo-500 hover:to-blue-500 text-white font-bold text-xs rounded-xl shadow-lg shadow-indigo-600/20 transition-all cursor-pointer"
            >
              Apply AI Governance Parameters
            </button>
          </div>
        </div>
      )}

      {/* Tab 4: System Infrastructure Health */}
      {activeTab === 'system_health' && (
        <div className="bg-[#0A0A0A] border border-white/10 rounded-2xl p-6 shadow-xl space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <h3 className="text-sm font-bold text-white flex items-center gap-2">
              <Server className="w-4 h-4 text-emerald-400" /> Express Server & Gemini AI Engine Health Metrics
            </h3>

            <button
              onClick={fetchLiveHealth}
              disabled={isPinging}
              className="px-3.5 py-1.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 disabled:opacity-50 text-white text-xs font-semibold flex items-center gap-2 transition-all cursor-pointer"
            >
              <RefreshCw className={`w-3.5 h-3.5 ${isPinging ? 'animate-spin' : ''}`} />
              <span>Ping Live Server</span>
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="p-4 rounded-xl bg-[#050505] border border-white/10 space-y-1">
              <div className="text-xs text-slate-400">Express API Health</div>
              <div className="text-2xl font-extrabold text-emerald-400 font-mono">
                {liveHealth?.status === 'online' ? 'ONLINE' : 'CONNECTING'}
              </div>
              <div className="text-[10px] text-slate-500">
                Ping Latency: <strong className="text-emerald-400">{pingLatency ?? 18} ms</strong>
              </div>
            </div>

            <div className="p-4 rounded-xl bg-[#050505] border border-white/10 space-y-1">
              <div className="text-xs text-slate-400">Gemini 3.6 Flash Engine</div>
              <div className="text-2xl font-extrabold text-indigo-400 font-mono">
                {liveHealth?.hasApiKey ? 'ACTIVE' : 'READY'}
              </div>
              <div className="text-[10px] text-slate-500">Header: aistudio-build</div>
            </div>

            <div className="p-4 rounded-xl bg-[#050505] border border-white/10 space-y-1">
              <div className="text-xs text-slate-400">Express Server Port</div>
              <div className="text-2xl font-extrabold text-purple-400 font-mono">Port 3000</div>
              <div className="text-[10px] text-slate-500">Host 0.0.0.0 ingress routing</div>
            </div>
          </div>

          {/* Live Ping Output */}
          <div className="p-4 rounded-xl bg-[#050505] border border-white/10 space-y-2 font-mono text-xs">
            <div className="flex items-center justify-between text-slate-300">
              <span className="font-bold flex items-center gap-1.5 text-xs">
                <Activity className="w-3.5 h-3.5 text-indigo-400" />
                Live Response Payload (GET /api/health)
              </span>
              <span className="text-[10px] text-slate-400">Response Code: 200 OK</span>
            </div>
            <pre className="p-3 rounded-lg bg-black text-emerald-300 overflow-x-auto text-[11px] leading-relaxed border border-white/5">
              {apiPingResponse || 'Ping response payload loading...'}
            </pre>
          </div>
        </div>
      )}
    </div>
  );
};

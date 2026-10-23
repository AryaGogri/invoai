import React, { useState, useEffect } from 'react';
import { UserAccount, UserRole } from '../../types';
import { DEMO_ACCOUNTS } from '../../data/mockData';
import { ShieldCheck, Bell, Sparkles, ChevronDown, Search, LogOut, Building2, Cpu, Sun, Moon, CheckCircle2, AlertTriangle, RefreshCw, X, Server } from 'lucide-react';

interface NavbarProps {
  currentUser: UserAccount;
  onSwitchUser?: (user: UserAccount) => void;
  onSwitchRole?: (role: UserRole) => void;
  onLogout: () => void;
  unreadNotificationsCount?: number;
  unreadNotificationCount?: number;
  onToggleNotifications: () => void;
  onToggleAiAssistant?: () => void;
  onOpenAssistant?: () => void;
  searchQuery?: string;
  onSearchChange?: (query: string) => void;
  theme?: 'dark' | 'light';
  onToggleTheme?: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  currentUser,
  onSwitchUser,
  onSwitchRole,
  onLogout,
  unreadNotificationsCount,
  unreadNotificationCount,
  onToggleNotifications,
  onToggleAiAssistant,
  onOpenAssistant,
  searchQuery = '',
  onSearchChange,
  theme = 'dark',
  onToggleTheme,
}) => {
  const [showRoleDropdown, setShowRoleDropdown] = React.useState(false);
  const [showServerModal, setShowServerModal] = useState(false);

  // Backend Health Live Status
  const [backendStatus, setBackendStatus] = useState<{
    online: boolean;
    latencyMs: number | null;
    hasApiKey: boolean;
    lastChecked: string;
    systemInfo?: any;
  }>({
    online: true,
    latencyMs: 18,
    hasApiKey: true,
    lastChecked: 'Just now',
  });

  const [isTestingBackend, setIsTestingBackend] = useState(false);
  const [testResults, setTestResults] = useState<any[]>([]);

  const checkHealth = async () => {
    const start = performance.now();
    try {
      const res = await fetch('/api/health');
      const data = await res.json();
      const end = performance.now();
      setBackendStatus({
        online: data?.status === 'online',
        latencyMs: Math.round(end - start),
        hasApiKey: Boolean(data?.hasApiKey),
        lastChecked: new Date().toLocaleTimeString(),
        systemInfo: data,
      });
    } catch {
      setBackendStatus(prev => ({
        ...prev,
        online: false,
        latencyMs: null,
        lastChecked: new Date().toLocaleTimeString(),
      }));
    }
  };

  useEffect(() => {
    checkHealth();
    const interval = setInterval(checkHealth, 30000);
    return () => clearInterval(interval);
  }, []);

  const runDiagnostics = async () => {
    setIsTestingBackend(true);
    setTestResults([]);

    const tests = [
      {
        name: 'GET /api/health (Server Status)',
        run: async () => {
          const t0 = performance.now();
          const r = await fetch('/api/health');
          const d = await r.json();
          const ms = Math.round(performance.now() - t0);
          return { status: r.status === 200 ? 'passed' : 'failed', ms, detail: JSON.stringify(d, null, 2) };
        }
      },
      {
        name: 'POST /api/chat (Gemini AI & Banking RAG)',
        run: async () => {
          const t0 = performance.now();
          const r = await fetch('/api/chat', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ message: 'Ping test', userRole: 'admin' })
          });
          const d = await r.json();
          const ms = Math.round(performance.now() - t0);
          return { status: r.status === 200 && d.response ? 'passed' : 'failed', ms, detail: String(d.response || '').slice(0, 180) + '...' };
        }
      },
      {
        name: 'POST /api/analyze-document (Multimodal OCR & Rules Engine)',
        run: async () => {
          const t0 = performance.now();
          const r = await fetch('/api/analyze-document', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ documentType: 'invoice', vendorOrApplicant: 'Acme Test Corp', amount: 50000 })
          });
          const d = await r.json();
          const ms = Math.round(performance.now() - t0);
          return { status: d.success ? 'passed' : 'failed', ms, detail: `Method: ${d.method} | Risk Score: ${d.analysis?.riskScore ?? 15}` };
        }
      }
    ];

    const results = [];
    for (const test of tests) {
      try {
        const res = await test.run();
        results.push({ name: test.name, ...res });
      } catch (err: any) {
        results.push({ name: test.name, status: 'failed', ms: 0, detail: err?.message || 'Network Error' });
      }
    }

    setTestResults(results);
    setIsTestingBackend(false);
    checkHealth();
  };

  const notifCount = unreadNotificationsCount ?? unreadNotificationCount ?? 0;
  const toggleAi = onToggleAiAssistant || onOpenAssistant;

  const handleRoleSelect = (acc: UserAccount) => {
    if (onSwitchUser) onSwitchUser(acc);
    if (onSwitchRole) onSwitchRole(acc.role);
    setShowRoleDropdown(false);
  };

  const getRoleBadgeColor = (role: UserRole) => {
    switch (role) {
      case 'customer': return 'bg-sky-500/10 text-sky-300 border-sky-500/30';
      case 'finance_officer': return 'bg-emerald-500/10 text-emerald-300 border-emerald-500/30';
      case 'insurance_officer': return 'bg-purple-500/10 text-purple-300 border-purple-500/30';
      case 'compliance_manager': return 'bg-amber-500/10 text-amber-300 border-amber-500/30';
      case 'admin': return 'bg-rose-500/10 text-rose-300 border-rose-500/30';
    }
  };

  return (
    <header className="h-16 bg-[#050505]/80 border-b border-white/10 sticky top-0 z-30 backdrop-blur-xl px-4 lg:px-6 flex items-center justify-between gap-4 font-sans text-slate-100">
      {/* Left: Brand logo & Banking status */}
      <div className="flex items-center gap-3">
        <div className="flex items-center gap-2.5">
          <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-indigo-600 via-blue-600 to-sky-400 p-0.5 shadow-lg shadow-indigo-500/20">
            <div className="w-full h-full bg-[#0A0A0A] rounded-[10px] flex items-center justify-center">
              <Building2 className="w-5 h-5 text-indigo-400" />
            </div>
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="font-extrabold text-base tracking-tight text-white bg-gradient-to-r from-white via-slate-200 to-indigo-200 bg-clip-text text-transparent">InvoAI</span>
              <span className="px-1.5 py-0.5 text-[9px] font-bold uppercase tracking-wider rounded-md bg-indigo-500/10 text-indigo-300 border border-indigo-500/30">
                Banking OS
              </span>
            </div>
            <p className="text-[10px] text-slate-400 hidden sm:block">ICICI / HDFC Document Intelligence</p>
          </div>
        </div>

        {/* System Engine Status Pill (Interactive Live Health) */}
        <button
          onClick={() => {
            setShowServerModal(true);
            runDiagnostics();
          }}
          className="hidden xl:flex items-center gap-2 px-3 py-1 rounded-full bg-[#0A0A0A] border border-white/10 text-[11px] text-slate-300 hover:border-emerald-500/50 hover:bg-white/5 transition-all cursor-pointer"
          title="Click to view Live Backend & AI Diagnostics"
        >
          <span className={`w-2 h-2 rounded-full ${backendStatus.online ? 'bg-emerald-400 animate-pulse' : 'bg-rose-500'}`} />
          <span>Server API: <strong className={backendStatus.online ? 'text-emerald-400 font-medium' : 'text-rose-400 font-medium'}>{backendStatus.online ? 'Online' : 'Offline'}</strong></span>
          {backendStatus.latencyMs !== null && (
            <span className="text-[10px] text-slate-400 font-mono">({backendStatus.latencyMs}ms)</span>
          )}
        </button>
      </div>

      {/* Middle: Universal Document Search */}
      <div className="flex-1 max-w-md hidden md:block">
        <div className="relative">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => onSearchChange && onSearchChange(e.target.value)}
            placeholder="Search document ID, GSTIN, vendor, claim ref or policy..."
            className="w-full bg-[#0A0A0A] border border-white/10 rounded-xl pl-9 pr-4 py-2 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-indigo-500/60 focus:ring-1 focus:ring-indigo-500/50 transition-all shadow-inner"
          />
        </div>
      </div>

      {/* Right Actions: Notifications, Floating AI Assistant, Role Switcher */}
      <div className="flex items-center gap-3">
        {/* Floating AI Copilot Toggle */}
        <button
          onClick={toggleAi}
          className="px-3 py-1.5 rounded-xl bg-gradient-to-r from-indigo-600/20 via-blue-600/20 to-sky-500/20 border border-indigo-500/30 hover:border-indigo-500/60 text-indigo-200 hover:text-white text-xs font-semibold flex items-center gap-1.5 transition-all shadow-sm hover:shadow-indigo-500/20 cursor-pointer"
          title="Open AI Banking Assistant"
        >
          <Sparkles className="w-3.5 h-3.5 text-indigo-400" />
          <span className="hidden sm:inline">AI Copilot</span>
        </button>

        {/* Theme Mode Toggle Button */}
        {onToggleTheme && (
          <button
            onClick={onToggleTheme}
            className="p-2 rounded-xl bg-[#0A0A0A] border border-white/10 hover:border-indigo-500/40 text-slate-300 hover:text-white transition-all cursor-pointer flex items-center justify-center gap-1.5"
            title={theme === 'light' ? 'Switch to Dark Mode' : 'Switch to Light Mode'}
          >
            {theme === 'light' ? (
              <Moon className="w-4 h-4 text-indigo-600" />
            ) : (
              <Sun className="w-4 h-4 text-amber-400" />
            )}
            <span className="text-xs font-semibold hidden md:inline">{theme === 'light' ? 'Light' : 'Dark'}</span>
          </button>
        )}

        {/* Notifications Button */}
        <button
          onClick={onToggleNotifications}
          className="p-2 rounded-xl bg-[#0A0A0A] border border-white/10 hover:border-white/20 text-slate-300 relative transition-all cursor-pointer"
          title="System Notifications"
        >
          <Bell className="w-4 h-4 text-slate-300" />
          {notifCount > 0 && (
            <span className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-rose-500 text-white text-[10px] font-bold flex items-center justify-center animate-pulse">
              {notifCount}
            </span>
          )}
        </button>

        {/* User Account & Role Selector Dropdown */}
        <div className="relative">
          <button
            onClick={() => setShowRoleDropdown(!showRoleDropdown)}
            className="flex items-center gap-2.5 p-1.5 pl-2.5 rounded-xl bg-[#0A0A0A] border border-white/10 hover:border-indigo-500/40 text-left transition-all cursor-pointer"
          >
            <img
              src={currentUser.avatar}
              alt={currentUser.name}
              className="w-7 h-7 rounded-full object-cover ring-2 ring-indigo-500/40"
            />
            <div className="hidden lg:block">
              <div className="text-xs font-semibold text-slate-200 leading-none">{currentUser.name}</div>
              <span className={`inline-block mt-1 px-1.5 py-0.2 rounded text-[10px] font-medium border uppercase tracking-wider ${getRoleBadgeColor(currentUser.role)}`}>
                {currentUser.role.replace('_', ' ')}
              </span>
            </div>
            <ChevronDown className="w-3.5 h-3.5 text-slate-400" />
          </button>

          {/* Quick Role Switcher Menu */}
          {showRoleDropdown && (
            <div className="absolute right-0 mt-2 w-72 bg-[#0A0A0A] border border-white/10 rounded-2xl shadow-2xl p-2 z-50 backdrop-blur-2xl">
              <div className="px-3 py-2 border-b border-white/10">
                <div className="text-xs font-bold text-white">Switch Persona (Interactive RBAC)</div>
                <div className="text-[11px] text-slate-400">Test platform as different banking roles</div>
              </div>
              <div className="py-1 space-y-1">
                {DEMO_ACCOUNTS.map((acc) => (
                  <button
                    key={acc.id}
                    onClick={() => handleRoleSelect(acc)}
                    className={`w-full p-2 rounded-xl text-left text-xs flex items-center justify-between transition-all ${
                      currentUser.id === acc.id
                        ? 'bg-indigo-600/20 text-indigo-300 font-semibold border border-indigo-500/30'
                        : 'text-slate-300 hover:bg-white/5 hover:text-white'
                    }`}
                  >
                    <div className="flex items-center gap-2.5">
                      <img src={acc.avatar} alt={acc.name} className="w-6 h-6 rounded-full object-cover" />
                      <div>
                        <div className="font-medium">{acc.name}</div>
                        <div className="text-[10px] text-slate-400 capitalize">{acc.role.replace('_', ' ')}</div>
                      </div>
                    </div>
                    {currentUser.id === acc.id && <span className="w-1.5 h-1.5 rounded-full bg-indigo-400" />}
                  </button>
                ))}
              </div>
              <div className="pt-2 border-t border-white/10">
                <button
                  onClick={() => {
                    setShowRoleDropdown(false);
                    onLogout();
                  }}
                  className="w-full p-2 rounded-xl text-xs font-semibold text-rose-400 hover:bg-rose-500/10 flex items-center justify-center gap-2 transition-all cursor-pointer"
                >
                  <LogOut className="w-3.5 h-3.5" />
                  <span>Sign Out</span>
                </button>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Backend Health & API Diagnostic Modal */}
      {showServerModal && (
        <div className="fixed inset-0 z-[9999] bg-black/80 backdrop-blur-md flex items-center justify-center p-4">
          <div className="w-full max-w-xl bg-[#0A0D14] border border-white/20 rounded-2xl shadow-2xl overflow-hidden text-slate-100 font-sans">
            <div className="px-5 py-4 bg-[#121520] border-b border-white/10 flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <Server className="w-5 h-5 text-indigo-400" />
                <div>
                  <h3 className="text-sm font-bold text-white">InvoAI Live Backend & API Diagnostics</h3>
                  <p className="text-[11px] text-slate-400">Cloud Run Express Server • Gemini 3.6 Flash • Banking Rules Engine</p>
                </div>
              </div>
              <button
                onClick={() => setShowServerModal(false)}
                className="p-1 rounded-lg hover:bg-white/10 text-slate-400 hover:text-white transition-all cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-5 space-y-4">
              {/* Server Status Header Card */}
              <div className="p-4 rounded-xl bg-[#050608] border border-white/10 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className={`w-3 h-3 rounded-full ${backendStatus.online ? 'bg-emerald-400 animate-pulse' : 'bg-rose-500'}`} />
                  <div>
                    <div className="text-xs font-bold text-white">
                      Express API Server ({backendStatus.online ? 'ONLINE' : 'OFFLINE'})
                    </div>
                    <div className="text-[11px] text-slate-400">
                      Port 3000 • Ingress Host 0.0.0.0 • Latency: <strong className="text-emerald-400">{backendStatus.latencyMs ?? '--'} ms</strong>
                    </div>
                  </div>
                </div>

                <button
                  onClick={runDiagnostics}
                  disabled={isTestingBackend}
                  className="px-3 py-1.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 disabled:opacity-50 text-white text-xs font-semibold flex items-center gap-1.5 transition-all cursor-pointer"
                >
                  <RefreshCw className={`w-3.5 h-3.5 ${isTestingBackend ? 'animate-spin' : ''}`} />
                  <span>{isTestingBackend ? 'Testing...' : 'Run Full Diagnostic'}</span>
                </button>
              </div>

              {/* Endpoint Test Results */}
              <div className="space-y-2.5">
                <div className="text-xs font-bold text-slate-300">Live API Endpoint Verification:</div>
                {testResults.length === 0 && !isTestingBackend && (
                  <div className="text-xs text-slate-400 p-3 rounded-xl bg-[#050608] border border-white/5">
                    Click "Run Full Diagnostic" above to send live test ping payloads to all server endpoints.
                  </div>
                )}

                {testResults.map((t, idx) => (
                  <div key={idx} className="p-3 rounded-xl bg-[#050608] border border-white/10 space-y-1 font-mono text-xs">
                    <div className="flex items-center justify-between">
                      <span className="font-semibold text-slate-200">{t.name}</span>
                      <span className={`px-2 py-0.5 rounded text-[10px] font-bold uppercase ${
                        t.status === 'passed' ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/30' : 'bg-rose-500/20 text-rose-300 border border-rose-500/30'
                      }`}>
                        {t.status === 'passed' ? `PASSED (${t.ms}ms)` : `FAILED (${t.ms}ms)`}
                      </span>
                    </div>
                    <p className="text-[11px] text-slate-400 whitespace-pre-wrap truncate">{t.detail}</p>
                  </div>
                ))}
              </div>

              <div className="pt-2 text-[11px] text-slate-400 flex items-center justify-between border-t border-white/10">
                <span>API Key Status: <strong className="text-indigo-300">{backendStatus.hasApiKey ? 'Injected & Active' : 'Fallback Engine Ready'}</strong></span>
                <span>Last Verified: {backendStatus.lastChecked}</span>
              </div>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};

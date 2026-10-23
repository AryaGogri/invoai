import React, { useState } from 'react';
import { UserAccount, UserRole } from '../../types';
import { DEMO_ACCOUNTS } from '../../data/mockData';
import { ShieldCheck, Building2, Lock, ArrowRight, UserCheck, Sparkles, CheckCircle2, Sun, Moon } from 'lucide-react';
import { motion } from 'motion/react';

interface LoginPageProps {
  onLogin?: (user: UserAccount) => void;
  onSelectRole?: (role: UserRole) => void;
  theme?: 'dark' | 'light';
  onToggleTheme?: () => void;
}

export const LoginPage: React.FC<LoginPageProps> = ({ onLogin, onSelectRole, theme = 'dark', onToggleTheme }) => {
  const [selectedRole, setSelectedRole] = useState<UserRole>('finance_officer');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('••••••••••••');
  const [rememberMe, setRememberMe] = useState(true);

  // Get demo user matching current selected role
  const activeDemoUser = DEMO_ACCOUNTS.find((u) => u.role === selectedRole) || DEMO_ACCOUNTS[0];

  const handleQuickDemoSelect = (user: UserAccount) => {
    setSelectedRole(user.role);
    setEmail(user.email);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (onLogin) {
      onLogin(activeDemoUser);
    } else if (onSelectRole) {
      onSelectRole(selectedRole);
    }
  };

  return (
    <div className={`min-h-screen w-full glossy-black-metal-bg text-slate-100 flex items-center justify-center relative overflow-hidden p-4 sm:p-6 font-sans ${theme === 'light' ? 'light-theme' : 'dark-theme'}`}>
      {/* Top right Theme Toggle */}
      {onToggleTheme && (
        <div className="absolute top-4 right-4 z-50">
          <button
            onClick={onToggleTheme}
            className="p-2.5 rounded-2xl bg-[#0A0A0A] border border-white/10 hover:border-indigo-500/40 text-slate-300 hover:text-white transition-all cursor-pointer flex items-center gap-2 shadow-lg"
            title={theme === 'light' ? 'Switch to Dark Mode' : 'Switch to Light Mode'}
          >
            {theme === 'light' ? (
              <Moon className="w-4 h-4 text-indigo-600" />
            ) : (
              <Sun className="w-4 h-4 text-amber-400" />
            )}
            <span className="text-xs font-semibold">{theme === 'light' ? 'Light Theme' : 'Dark Theme'}</span>
          </button>
        </div>
      )}

      {/* Glossy Metal Shining Light Sweep Overlay */}
      <div className="metal-shine-overlay" />
      <div className="metal-gloss-top-reflection" />

      {/* Ambient Animated Gradient Background Elements */}
      <div className="absolute top-1/4 -left-32 w-96 h-96 bg-indigo-600/15 rounded-full blur-3xl pointer-events-none animate-pulse" />
      <div className="absolute bottom-1/4 -right-32 w-96 h-96 bg-blue-600/15 rounded-full blur-3xl pointer-events-none animate-pulse" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-sky-500/10 rounded-full blur-3xl pointer-events-none" />

      {/* Grid Pattern Overlay */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff05_1px,transparent_1px),linear-gradient(to_bottom,#ffffff05_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_50%,#000_70%,transparent_100%)] pointer-events-none" />

      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="w-full max-w-5xl grid grid-cols-1 lg:grid-cols-12 gap-8 items-center z-10"
      >
        {/* Left Column: Bank Identity & Value Proposition */}
        <div className="lg:col-span-5 space-y-6 text-left">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-indigo-300 text-xs font-semibold tracking-wide shadow-sm">
            <ShieldCheck className="w-4 h-4 text-indigo-400" />
            <span>RBI & IRDAI Compliant AI Platform</span>
          </div>

          <div className="space-y-3">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-indigo-600 via-blue-600 to-sky-400 p-0.5 shadow-xl shadow-indigo-500/20">
                <div className="w-full h-full bg-[#0A0A0A] rounded-[14px] flex items-center justify-center">
                  <Building2 className="w-6 h-6 text-indigo-400" />
                </div>
              </div>
              <div>
                <h1 className="text-3xl font-extrabold tracking-tight text-white bg-gradient-to-r from-white via-slate-100 to-indigo-200 bg-clip-text text-transparent">InvoAI</h1>
                <p className="text-xs text-slate-400 font-medium">Banking Operations Engine v2.4</p>
              </div>
            </div>
            <p className="text-slate-300 text-sm leading-relaxed">
              Enterprise AI document intelligence for automated invoice verification, insurance claim adjudication, and instant RBI RAG compliance checking.
            </p>
          </div>

          {/* Core Highlights */}
          <div className="space-y-3 pt-2">
            {[
              { title: "GSTN & e-Invoice Live Audit", desc: "100% tax mismatch & QR code validation" },
              { title: "Insurance Fraud & Duplicate Hash", desc: "Perceptual image hash collision engine" },
              { title: "Gemini RAG Compliance Copilot", desc: "Grounded with RBI Master Directions 2026" },
            ].map((feature, idx) => (
              <div key={idx} className="flex items-start gap-3 p-3.5 rounded-2xl bg-[#0A0A0A] border border-white/10 backdrop-blur-xl">
                <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
                <div>
                  <h4 className="text-xs font-semibold text-slate-200">{feature.title}</h4>
                  <p className="text-[11px] text-slate-400">{feature.desc}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="pt-2 flex items-center gap-4 text-xs text-slate-400">
            <span className="flex items-center gap-1.5"><span className="w-2 h-2 rounded-full bg-emerald-500 animate-ping" /> System Operational</span>
            <span>•</span>
            <span>ICICI / HDFC / SBI Grid Compatible</span>
          </div>
        </div>

        {/* Right Column: Glassmorphism Login Form */}
        <div className="lg:col-span-7">
          <div className="bg-[#0A0A0A]/90 border border-white/10 rounded-[24px] p-6 sm:p-8 backdrop-blur-2xl shadow-2xl shadow-black/80 space-y-6">
            <div className="flex items-center justify-between border-b border-white/10 pb-4">
              <div>
                <h2 className="text-xl font-bold text-white">Banking Officer Portal</h2>
                <p className="text-xs text-slate-400">Select your role or choose a 1-click demo account</p>
              </div>
              <span className="px-2.5 py-1 text-[11px] font-mono rounded-lg bg-white/5 text-slate-300 border border-white/10">
                256-Bit SSL
              </span>
            </div>

            {/* Role Selection Tabs */}
            <div className="space-y-2">
              <label className="text-xs font-medium text-slate-300 flex items-center justify-between">
                <span>Select User Access Level</span>
                <span className="text-indigo-400 text-[11px]">Role-Based Controls</span>
              </label>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                {[
                  { role: 'customer', label: 'Customer', icon: '👤' },
                  { role: 'finance_officer', label: 'Finance Officer', icon: '💳' },
                  { role: 'insurance_officer', label: 'Insurance Officer', icon: '🏥' },
                  { role: 'compliance_manager', label: 'Compliance Mgr', icon: '⚖️' },
                  { role: 'admin', label: 'System Admin', icon: '⚙️' },
                ].map((item) => (
                  <button
                    key={item.role}
                    type="button"
                    onClick={() => setSelectedRole(item.role as UserRole)}
                    className={`px-3 py-2.5 rounded-xl text-xs font-medium border text-left transition-all flex items-center gap-2 cursor-pointer ${
                      selectedRole === item.role
                        ? 'bg-indigo-600/20 border-indigo-500 text-indigo-300 shadow-sm shadow-indigo-500/20 ring-1 ring-indigo-500/50'
                        : 'bg-[#050505] border-white/10 text-slate-400 hover:border-white/20 hover:text-slate-200'
                    }`}
                  >
                    <span>{item.icon}</span>
                    <span className="truncate">{item.label}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Quick Demo Account Selector Chips */}
            <div className="p-3.5 bg-[#050505]/60 rounded-2xl border border-white/10 space-y-2.5">
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold text-slate-300 flex items-center gap-1.5">
                  <UserCheck className="w-3.5 h-3.5 text-indigo-400" /> Fast 1-Click Demo Login:
                </span>
                <span className="text-[10px] text-slate-400">Pre-configured personas</span>
              </div>
              <div className="flex flex-wrap gap-2">
                {DEMO_ACCOUNTS.map((acc) => (
                  <button
                    key={acc.id}
                    type="button"
                    onClick={() => handleQuickDemoSelect(acc)}
                    className={`px-2.5 py-1 rounded-lg text-[11px] border transition-all flex items-center gap-1.5 cursor-pointer ${
                      selectedRole === acc.role
                        ? 'bg-gradient-to-r from-indigo-600 to-blue-600 text-white border-indigo-400 font-semibold shadow-sm'
                        : 'bg-[#0A0A0A] border-white/10 text-slate-300 hover:bg-white/5'
                    }`}
                  >
                    <img src={acc.avatar} alt={acc.name} className="w-4 h-4 rounded-full object-cover" />
                    <span>{acc.name.split(' ')[0]}</span>
                    <span className="text-[9px] opacity-70">({acc.role.replace('_', ' ')})</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Main Login Form */}
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="space-y-1.5">
                <label className="text-xs font-medium text-slate-300">Corporate Banking Email / Employee ID</label>
                <div className="relative">
                  <input
                    type="email"
                    required
                    value={email || activeDemoUser.email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full bg-[#050505] border border-white/10 rounded-xl px-3.5 py-2.5 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 transition-all"
                    placeholder="officer.id@invoai-bank.com"
                  />
                  <div className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-500 text-xs">
                    {activeDemoUser.bankBranch}
                  </div>
                </div>
              </div>

              <div className="space-y-1.5">
                <div className="flex justify-between items-center text-xs">
                  <label className="font-medium text-slate-300">Passcode / MFA Token</label>
                  <a href="#forgot" onClick={(e) => { e.preventDefault(); alert('Demo password reset token generated: INVO-2026-RESET'); }} className="text-indigo-400 hover:underline">Forgot password?</a>
                </div>
                <div className="relative">
                  <input
                    type="password"
                    required
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="w-full bg-[#050505] border border-white/10 rounded-xl px-3.5 py-2.5 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 transition-all"
                  />
                  <Lock className="w-4 h-4 text-slate-500 absolute right-3 top-1/2 -translate-y-1/2" />
                </div>
              </div>

              <div className="flex items-center justify-between pt-1">
                <label className="flex items-center gap-2 cursor-pointer text-xs text-slate-400">
                  <input
                    type="checkbox"
                    checked={rememberMe}
                    onChange={(e) => setRememberMe(e.target.checked)}
                    className="rounded bg-[#050505] border-white/10 text-indigo-600 focus:ring-indigo-500"
                  />
                  <span>Remember session on this device</span>
                </label>
                <span className="text-[11px] text-slate-400">Target Role: <strong className="text-indigo-300 capitalize">{selectedRole.replace('_', ' ')}</strong></span>
              </div>

              <button
                type="submit"
                className="w-full py-3 px-4 rounded-xl font-semibold text-xs text-white bg-gradient-to-r from-indigo-600 via-blue-600 to-indigo-700 hover:from-indigo-500 hover:to-blue-500 border border-indigo-500/30 shadow-lg shadow-indigo-600/25 transition-all duration-200 flex items-center justify-center gap-2 group cursor-pointer"
              >
                <span>Authenticate & Access {selectedRole.replace('_', ' ')} Dashboard</span>
                <ArrowRight className="w-4 h-4 text-white group-hover:translate-x-1 transition-transform" />
              </button>
            </form>
          </div>
        </div>
      </motion.div>
    </div>
  );
};

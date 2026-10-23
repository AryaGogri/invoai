import React from 'react';
import { UserRole } from '../../types';
import { 
  LayoutDashboard, 
  FileText, 
  UploadCloud, 
  BarChart3, 
  BookOpen, 
  ShieldAlert, 
  Settings, 
  History, 
  Receipt, 
  FileCheck2,
  Users
} from 'lucide-react';

export type NavTab = 
  | 'dashboard'
  | 'documents'
  | 'upload_wizard'
  | 'analytics'
  | 'policies'
  | 'audit_logs'
  | 'settings';

interface SidebarProps {
  activeTab?: NavTab;
  currentView?: string;
  onTabChange?: (tab: NavTab) => void;
  onSelectView?: (view: string) => void;
  userRole: UserRole;
  pendingCount?: number;
  duplicateAlertsCount?: number;
  onOpenUpload?: () => void;
}

export const Sidebar: React.FC<SidebarProps> = ({
  activeTab,
  currentView,
  onTabChange,
  onSelectView,
  userRole,
  pendingCount = 0,
  duplicateAlertsCount = 0,
  onOpenUpload,
}) => {
  const normalizedView =
    currentView === 'audit'
      ? 'audit_logs'
      : currentView === 'admin'
      ? 'settings'
      : currentView;

  const selectedTab = (activeTab || normalizedView || 'dashboard') as NavTab;

  const handleTabClick = (id: NavTab) => {
    if (onTabChange) onTabChange(id);
    if (onSelectView) onSelectView(id);
  };

  const getNavItems = () => {
    const items = [
      { id: 'dashboard' as NavTab, label: 'Dashboard', icon: LayoutDashboard },
      { 
        id: 'documents' as NavTab, 
        label: userRole === 'customer' ? 'My Applications' : 'Document Queue', 
        icon: FileText,
        badge: pendingCount > 0 ? pendingCount : undefined,
        badgeColor: 'bg-indigo-500/20 text-indigo-300 border border-indigo-500/30'
      },
      { id: 'upload_wizard' as NavTab, label: 'New AI Processing', icon: UploadCloud, highlight: true },
      { id: 'analytics' as NavTab, label: 'Analytics & Risk', icon: BarChart3 },
      { id: 'policies' as NavTab, label: 'RBI RAG Rules', icon: BookOpen },
      { 
        id: 'audit_logs' as NavTab, 
        label: 'Audit Trail', 
        icon: History,
        badge: duplicateAlertsCount > 0 ? duplicateAlertsCount : undefined,
        badgeColor: 'bg-rose-500/20 text-rose-300 border border-rose-500/30'
      },
      { id: 'settings' as NavTab, label: 'System Admin', icon: Settings },
    ];

    if (userRole === 'customer') {
      return items.filter(i => ['dashboard', 'documents', 'upload_wizard', 'policies'].includes(i.id));
    }
    return items;
  };

  const items = getNavItems();

  return (
    <aside className="w-64 bg-[#050505]/90 border-r border-white/10 flex flex-col justify-between p-4 shrink-0 font-sans text-slate-300 hidden md:flex backdrop-blur-xl">
      {/* Upper Navigation Links */}
      <div className="space-y-6">
        {/* Role Workspace Banner */}
        <div className="p-3.5 bg-[#0A0A0A] rounded-2xl border border-white/10 space-y-1 shadow-sm">
          <div className="text-[10px] uppercase font-bold text-slate-400 tracking-wider">Active Workspace</div>
          <div className="text-xs font-bold text-white capitalize flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-indigo-400 animate-ping" />
            <span>{userRole.replace('_', ' ')} Portal</span>
          </div>
        </div>

        {/* Navigation Items */}
        <nav className="space-y-1.5">
          {items.map((item) => {
            const Icon = item.icon;
            const isActive = selectedTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => handleTabClick(item.id)}
                className={`w-full px-3.5 py-2.5 rounded-xl text-xs font-semibold flex items-center justify-between transition-all cursor-pointer ${
                  isActive
                    ? 'bg-gradient-to-r from-indigo-600/20 to-blue-600/20 text-indigo-300 border border-indigo-500/40 shadow-sm shadow-indigo-500/10 font-bold'
                    : item.highlight
                    ? 'bg-gradient-to-r from-indigo-600/15 via-blue-600/10 to-sky-500/10 border border-indigo-500/30 text-indigo-300 hover:border-indigo-500/50 hover:text-white'
                    : 'text-slate-400 hover:bg-white/5 hover:text-slate-200'
                }`}
              >
                <div className="flex items-center gap-3">
                  <Icon className={`w-4 h-4 ${isActive ? 'text-indigo-400' : 'text-slate-400'}`} />
                  <span>{item.label}</span>
                </div>
                {item.badge && (
                  <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${item.badgeColor}`}>
                    {item.badge}
                  </span>
                )}
              </button>
            );
          })}
        </nav>
      </div>

      {/* Bottom Info Card */}
      <div className="p-3.5 rounded-2xl bg-[#0A0A0A] border border-white/10 space-y-2.5">
        <div className="flex items-center justify-between text-[11px] text-slate-400">
          <span>RAG Knowledge Base</span>
          <span className="text-emerald-400 font-mono font-bold">100% Sync</span>
        </div>
        <div className="w-full h-1.5 rounded-full bg-slate-800 overflow-hidden">
          <div className="h-full bg-gradient-to-r from-indigo-500 via-blue-500 to-emerald-400 rounded-full w-full" />
        </div>
        <p className="text-[10px] text-slate-400 leading-relaxed">
          RBI Master Directions, IRDAI Guidelines & GST Section 16 synced.
        </p>
      </div>
    </aside>
  );
};

import React from 'react';
import { X, Bell, AlertTriangle, CheckCircle2, ShieldAlert, FileText } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface NotificationItem {
  id: string;
  title: string;
  message: string;
  timestamp: string;
  type: 'info' | 'warning' | 'alert' | 'success';
  read: boolean;
}

interface NotificationDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  notifications: NotificationItem[];
  onMarkAllRead: () => void;
}

export const NotificationDrawer: React.FC<NotificationDrawerProps> = ({
  isOpen,
  onClose,
  notifications,
  onMarkAllRead,
}) => {
  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-md flex justify-end font-sans text-slate-100">
        <motion.div
          initial={{ x: '100%' }}
          animate={{ x: 0 }}
          exit={{ x: '100%' }}
          transition={{ type: 'spring', damping: 25, stiffness: 200 }}
          className="w-full max-w-sm bg-[#0A0A0A] border-l border-white/10 h-full flex flex-col shadow-2xl backdrop-blur-xl"
        >
          {/* Header */}
          <div className="p-4 bg-[#050505] border-b border-white/10 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Bell className="w-4 h-4 text-indigo-400" />
              <h3 className="text-sm font-bold text-white">System Alerts & Notifications</h3>
            </div>

            <div className="flex items-center gap-2">
              <button
                onClick={onMarkAllRead}
                className="text-[10px] text-indigo-400 hover:underline font-semibold cursor-pointer"
              >
                Mark all read
              </button>
              <button
                onClick={onClose}
                className="p-1.5 rounded-xl bg-[#0A0A0A] hover:bg-white/10 text-slate-400 hover:text-white transition-all cursor-pointer border border-white/10"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* List */}
          <div className="flex-1 overflow-y-auto p-4 space-y-3 divide-y divide-white/5">
            {notifications.length === 0 ? (
              <div className="text-center py-12 text-xs text-slate-500">No unread notifications.</div>
            ) : (
              notifications.map((n) => (
                <div key={n.id} className="pt-3 first:pt-0 space-y-1">
                  <div className="flex justify-between items-start">
                    <span className="text-xs font-bold text-white flex items-center gap-1.5">
                      {n.type === 'alert' && <ShieldAlert className="w-3.5 h-3.5 text-rose-400 shrink-0" />}
                      {n.type === 'warning' && <AlertTriangle className="w-3.5 h-3.5 text-amber-400 shrink-0" />}
                      {n.type === 'success' && <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0" />}
                      {n.type === 'info' && <FileText className="w-3.5 h-3.5 text-indigo-400 shrink-0" />}
                      {n.title}
                    </span>
                    <span className="text-[9px] text-slate-500 font-mono">{n.timestamp}</span>
                  </div>
                  <p className="text-xs text-slate-300 leading-relaxed pl-5">{n.message}</p>
                </div>
              ))
            )}
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};

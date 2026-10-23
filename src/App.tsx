import React, { useState, useEffect } from 'react';
import { UserAccount, DocumentItem, AuditLogEntry, RAGPolicy } from './types';
import { DEMO_ACCOUNTS, INITIAL_DOCUMENTS, INITIAL_AUDIT_LOGS, MOCK_POLICIES } from './data/mockData';
import { LoginPage } from './components/auth/LoginPage';
import { Navbar } from './components/layout/Navbar';
import { Sidebar } from './components/layout/Sidebar';
import { CustomerDashboard } from './components/dashboards/CustomerDashboard';
import { FinanceDashboard } from './components/dashboards/FinanceDashboard';
import { InsuranceDashboard } from './components/dashboards/InsuranceDashboard';
import { ComplianceDashboard } from './components/dashboards/ComplianceDashboard';
import { AdminDashboard } from './components/dashboards/AdminDashboard';
import { ExecutiveDashboard } from './components/dashboards/ExecutiveDashboard';
import { DocumentQueueView } from './components/document/DocumentQueueView';
import { UploadWizard } from './components/upload/UploadWizard';
import { DocumentDetailsModal } from './components/document/DocumentDetailsModal';
import { FloatingAssistant } from './components/chat/FloatingAssistant';
import { NotificationDrawer } from './components/notifications/NotificationDrawer';
import { AnalyticsView } from './components/analytics/AnalyticsView';
import { PoliciesView } from './components/policies/PoliciesView';
import { AuditLogView } from './components/audit/AuditLogView';
import { X } from 'lucide-react';

export default function App() {
  // 1. Current User Session Persistence
  const [currentUser, setCurrentUser] = useState<UserAccount | null>(() => {
    try {
      const saved = localStorage.getItem('invoai_current_user_v3');
      return saved ? JSON.parse(saved) : null;
    } catch (e) {
      console.error('Failed to parse saved user session:', e);
      return null;
    }
  });

  // 2. Documents Queue Persistence
  const [documents, setDocuments] = useState<DocumentItem[]>(() => {
    try {
      const saved = localStorage.getItem('invoai_documents_v3');
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length > 0) return parsed;
      }
    } catch (e) {
      console.error('Failed to parse saved documents:', e);
    }
    return INITIAL_DOCUMENTS;
  });

  // 3. Audit Logs Trail Persistence
  const [auditLogs, setAuditLogs] = useState<AuditLogEntry[]>(() => {
    try {
      const saved = localStorage.getItem('invoai_audit_logs_v3');
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length > 0) return parsed;
      }
    } catch (e) {
      console.error('Failed to parse saved audit logs:', e);
    }
    return INITIAL_AUDIT_LOGS;
  });

  // 4. Notifications State Persistence
  const [notifications, setNotifications] = useState(() => {
    try {
      const saved = localStorage.getItem('invoai_notifications_v3');
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length > 0) return parsed;
      }
    } catch (e) {
      console.error('Failed to parse saved notifications:', e);
    }
    return [
      {
        id: 'notif_1',
        title: 'Duplicate Invoice Intercepted',
        message: 'Claim DOC-INV-2026-003 matched perceptual hash of previously cleared hotel folio.',
        timestamp: '10 mins ago',
        type: 'alert' as const,
        read: false,
      },
      {
        id: 'notif_2',
        title: 'High-Value Invoice Uploaded',
        message: 'ATM Maintenance Bill DOC-INV-2026-002 (₹6,40,000) triggered dual sign-off gate.',
        timestamp: '25 mins ago',
        type: 'warning' as const,
        read: false,
      },
    ];
  });

  // 5. RAG Policies Persistence
  const [policies, setPolicies] = useState<RAGPolicy[]>(() => {
    try {
      const saved = localStorage.getItem('invoai_policies_v3');
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length > 0) return parsed;
      }
    } catch (e) {
      console.error('Failed to parse saved policies:', e);
    }
    return MOCK_POLICIES;
  });

  // Theme state ('dark' | 'light')
  const [theme, setTheme] = useState<'dark' | 'light'>(() => {
    return (localStorage.getItem('invoai_theme') as 'dark' | 'light') || 'dark';
  });

  // Auto Save Hooks to LocalStorage
  useEffect(() => {
    try {
      if (currentUser) {
        localStorage.setItem('invoai_current_user_v3', JSON.stringify(currentUser));
      } else {
        localStorage.removeItem('invoai_current_user_v3');
      }
    } catch (e) {
      console.error('Failed to save currentUser to localStorage', e);
    }
  }, [currentUser]);

  useEffect(() => {
    try {
      localStorage.setItem('invoai_documents_v3', JSON.stringify(documents));
    } catch (e) {
      console.error('Failed to save documents to localStorage', e);
    }
  }, [documents]);

  useEffect(() => {
    try {
      localStorage.setItem('invoai_audit_logs_v3', JSON.stringify(auditLogs));
    } catch (e) {
      console.error('Failed to save audit logs to localStorage', e);
    }
  }, [auditLogs]);

  useEffect(() => {
    try {
      localStorage.setItem('invoai_notifications_v3', JSON.stringify(notifications));
    } catch (e) {
      console.error('Failed to save notifications to localStorage', e);
    }
  }, [notifications]);

  useEffect(() => {
    try {
      localStorage.setItem('invoai_policies_v3', JSON.stringify(policies));
    } catch (e) {
      console.error('Failed to save policies to localStorage', e);
    }
  }, [policies]);

  useEffect(() => {
    localStorage.setItem('invoai_theme', theme);
    if (theme === 'light') {
      document.documentElement.classList.add('light-theme');
      document.body.classList.add('light-theme');
    } else {
      document.documentElement.classList.remove('light-theme');
      document.body.classList.remove('light-theme');
    }
  }, [theme]);

  const toggleTheme = () => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  };

  // Factory Reset / Clear Saved Data
  const handleResetAllData = () => {
    if (window.confirm('Reset all saved documents, audit logs, notifications & policies to factory demo defaults?')) {
      localStorage.removeItem('invoai_documents_v3');
      localStorage.removeItem('invoai_audit_logs_v3');
      localStorage.removeItem('invoai_notifications_v3');
      localStorage.removeItem('invoai_policies_v3');
      setDocuments(INITIAL_DOCUMENTS);
      setAuditLogs(INITIAL_AUDIT_LOGS);
      setNotifications([
        {
          id: 'notif_1',
          title: 'Duplicate Invoice Intercepted',
          message: 'Claim DOC-INV-2026-003 matched perceptual hash of previously cleared hotel folio.',
          timestamp: '10 mins ago',
          type: 'alert' as const,
          read: false,
        },
        {
          id: 'notif_2',
          title: 'High-Value Invoice Uploaded',
          message: 'ATM Maintenance Bill DOC-INV-2026-002 (₹6,40,000) triggered dual sign-off gate.',
          timestamp: '25 mins ago',
          type: 'warning' as const,
          read: false,
        },
      ]);
      setPolicies(MOCK_POLICIES);
      setSelectedDocument(null);
      alert('Data reset successfully! Original factory demo data restored.');
    }
  };

  // Navigation & Modals
  const [currentView, setCurrentView] = useState<string>('dashboard');
  const [selectedDocument, setSelectedDocument] = useState<DocumentItem | null>(null);
  const [isUploadOpen, setIsUploadOpen] = useState(false);
  const [isChatOpen, setIsChatOpen] = useState(false);
  const [isNotificationsOpen, setIsNotificationsOpen] = useState(false);

  const handleSelectRole = (role: UserAccount['role']) => {
    const acc = DEMO_ACCOUNTS.find((a) => a.role === role) || DEMO_ACCOUNTS[0];
    setCurrentUser(acc);
    setCurrentView('dashboard');
  };

  const handleLogout = () => {
    setCurrentUser(null);
    localStorage.removeItem('invoai_current_user_v3');
  };

  const handleDocumentUploaded = (newDoc: DocumentItem) => {
    setDocuments((prev) => [newDoc, ...prev]);
    // Add Audit Log
    const newAudit: AuditLogEntry = {
      id: `audit_${Date.now()}`,
      timestamp: new Date().toISOString(),
      action: 'DOCUMENT_UPLOADED',
      docId: newDoc.id,
      docTitle: newDoc.title,
      userId: currentUser?.id || 'usr_cust_1',
      userName: currentUser?.name || 'Customer User',
      userRole: currentUser?.role || 'customer',
      userEmail: currentUser?.email || 'customer@example.com',
      ipAddress: '127.0.0.1',
    };
    setAuditLogs((prev) => [newAudit, ...prev]);
  };

  const handleApproveDoc = (docId: string, comment?: string) => {
    setDocuments((prev) =>
      prev.map((d) =>
        d.id === docId
          ? {
              ...d,
              status: 'approved',
              duplicateDetected: false,
              missingDocuments: [],
              riskLevel: 'low',
              riskScore: Math.min(d.riskScore, 15),
              recommendationReason: comment || 'Approved and cleared by officer',
            }
          : d
      )
    );
    if (selectedDocument && selectedDocument.id === docId) {
      setSelectedDocument((prev) =>
        prev
          ? {
              ...prev,
              status: 'approved',
              duplicateDetected: false,
              missingDocuments: [],
              riskLevel: 'low',
              riskScore: Math.min(prev.riskScore, 15),
              recommendationReason: comment || 'Approved and cleared by officer',
            }
          : null
      );
    }
    const doc = documents.find((d) => d.id === docId);
    const newAudit: AuditLogEntry = {
      id: `audit_${Date.now()}`,
      timestamp: new Date().toISOString(),
      action: 'APPROVED_AND_DISBURSED',
      docId,
      docTitle: doc?.title || docId,
      userId: currentUser?.id || 'sys',
      userName: currentUser?.name || 'Officer',
      userRole: currentUser?.role || 'finance_officer',
      userEmail: currentUser?.email || 'officer@icicibank.com',
      ipAddress: '127.0.0.1',
    };
    setAuditLogs((prev) => [newAudit, ...prev]);
  };

  const handleRejectDoc = (docId: string, comment?: string) => {
    setDocuments((prev) =>
      prev.map((d) =>
        d.id === docId
          ? {
              ...d,
              status: 'rejected',
              duplicateDetected: false,
              missingDocuments: [],
              recommendationReason: comment || 'Rejected by officer',
            }
          : d
      )
    );
    if (selectedDocument && selectedDocument.id === docId) {
      setSelectedDocument((prev) =>
        prev
          ? {
              ...prev,
              status: 'rejected',
              duplicateDetected: false,
              missingDocuments: [],
              recommendationReason: comment || 'Rejected by officer',
            }
          : null
      );
    }
    const doc = documents.find((d) => d.id === docId);
    const newAudit: AuditLogEntry = {
      id: `audit_${Date.now()}`,
      timestamp: new Date().toISOString(),
      action: 'CLAIM_REJECTED',
      docId,
      docTitle: doc?.title || docId,
      userId: currentUser?.id || 'sys',
      userName: currentUser?.name || 'Officer',
      userRole: currentUser?.role || 'compliance_manager',
      userEmail: currentUser?.email || 'compliance@icicibank.com',
      ipAddress: '127.0.0.1',
    };
    setAuditLogs((prev) => [newAudit, ...prev]);
  };

  const handleEscalateDoc = (docId: string, comment?: string) => {
    setDocuments((prev) =>
      prev.map((d) =>
        d.id === docId
          ? {
              ...d,
              status: 'escalated',
              recommendationReason: comment || 'Escalated to Compliance Manager',
            }
          : d
      )
    );
    if (selectedDocument && selectedDocument.id === docId) {
      setSelectedDocument((prev) =>
        prev
          ? {
              ...prev,
              status: 'escalated',
              recommendationReason: comment || 'Escalated to Compliance Manager',
            }
          : null
      );
    }
    const doc = documents.find((d) => d.id === docId);
    const newAudit: AuditLogEntry = {
      id: `audit_${Date.now()}`,
      timestamp: new Date().toISOString(),
      action: 'ESCALATED_TO_COMPLIANCE',
      docId,
      docTitle: doc?.title || docId,
      userId: currentUser?.id || 'sys',
      userName: currentUser?.name || 'Officer',
      userRole: currentUser?.role || 'insurance_officer',
      userEmail: currentUser?.email || 'insurance@icicibank.com',
      ipAddress: '127.0.0.1',
    };
    setAuditLogs((prev) => [newAudit, ...prev]);
  };

  const handleClearFlagDoc = (docId: string, comment?: string) => {
    setDocuments((prev) =>
      prev.map((d) =>
        d.id === docId
          ? {
              ...d,
              duplicateDetected: false,
              missingDocuments: [],
              status: d.status === 'flagged_duplicate' ? 'under_review' : d.status,
              riskLevel: d.riskLevel === 'critical' ? 'medium' : d.riskLevel,
              riskScore: Math.min(d.riskScore, 35),
              recommendationReason: comment || 'Flag cleared after manual inspection',
            }
          : d
      )
    );
    if (selectedDocument && selectedDocument.id === docId) {
      setSelectedDocument((prev) =>
        prev
          ? {
              ...prev,
              duplicateDetected: false,
              missingDocuments: [],
              status: prev.status === 'flagged_duplicate' ? 'under_review' : prev.status,
              riskLevel: prev.riskLevel === 'critical' ? 'medium' : prev.riskLevel,
              riskScore: Math.min(prev.riskScore, 35),
              recommendationReason: comment || 'Flag cleared after manual inspection',
            }
          : null
      );
    }
    const doc = documents.find((d) => d.id === docId);
    const newAudit: AuditLogEntry = {
      id: `audit_${Date.now()}`,
      timestamp: new Date().toISOString(),
      action: 'FLAG_CLEARED_BY_OFFICER',
      docId,
      docTitle: doc?.title || docId,
      userId: currentUser?.id || 'sys',
      userName: currentUser?.name || 'Officer',
      userRole: currentUser?.role || 'compliance_manager',
      userEmail: currentUser?.email || 'officer@icicibank.com',
      ipAddress: '127.0.0.1',
    };
    setAuditLogs((prev) => [newAudit, ...prev]);
  };

  const handleAddComment = (docId: string, text: string) => {
    const newComment = {
      id: `cmt_${Date.now()}`,
      author: currentUser?.name || 'Banking Officer',
      role: currentUser?.role || 'finance_officer',
      timestamp: new Date().toISOString(),
      text,
    };
    setDocuments((prev) =>
      prev.map((d) =>
        d.id === docId ? { ...d, comments: [...d.comments, newComment] } : d
      )
    );
    if (selectedDocument && selectedDocument.id === docId) {
      setSelectedDocument((prev) =>
        prev ? { ...prev, comments: [...prev.comments, newComment] } : null
      );
    }
  };

  // Render Login Page if not authenticated
  if (!currentUser) {
    return <LoginPage onSelectRole={handleSelectRole} theme={theme} onToggleTheme={toggleTheme} />;
  }

  // Render Main App Dashboard
  return (
    <div className={`h-screen glossy-black-metal-bg text-slate-100 font-sans flex flex-col overflow-hidden selection:bg-indigo-500 selection:text-white relative ${theme === 'light' ? 'light-theme' : 'dark-theme'}`}>
      {/* Glossy Metal Shining Light Sweep Overlay */}
      <div className="metal-shine-overlay" />
      <div className="metal-gloss-top-reflection" />

      {/* Top Navbar */}
      <Navbar
        currentUser={currentUser}
        onSwitchRole={handleSelectRole}
        onLogout={handleLogout}
        onOpenAssistant={() => setIsChatOpen(true)}
        unreadNotificationCount={notifications.filter((n) => !n.read).length}
        onToggleNotifications={() => setIsNotificationsOpen(true)}
        theme={theme}
        onToggleTheme={toggleTheme}
      />

      {/* Main Content Area with Sidebar */}
      <div className="flex-1 flex overflow-hidden">
        {/* Left Sidebar Navigation */}
        <Sidebar
          userRole={currentUser.role}
          currentView={currentView}
          onSelectView={setCurrentView}
          onOpenUpload={() => setIsUploadOpen(true)}
        />

        {/* Dynamic View Body */}
        <main className="flex-1 overflow-y-auto p-4 sm:p-6 lg:p-8 space-y-6">
          {currentView === 'dashboard' && (
            <>
              {currentUser.role === 'customer' && (
                <CustomerDashboard
                  currentUser={currentUser}
                  documents={documents}
                  onSelectDocument={setSelectedDocument}
                  onOpenUpload={() => setIsUploadOpen(true)}
                  onOpenAssistant={() => setIsChatOpen(true)}
                />
              )}

              {currentUser.role === 'finance_officer' && (
                <FinanceDashboard
                  currentUser={currentUser}
                  documents={documents}
                  onSelectDocument={setSelectedDocument}
                  onApproveDoc={handleApproveDoc}
                  onRejectDoc={handleRejectDoc}
                />
              )}

              {currentUser.role === 'insurance_officer' && (
                <InsuranceDashboard
                  currentUser={currentUser}
                  documents={documents}
                  onSelectDocument={setSelectedDocument}
                  onApproveDoc={handleApproveDoc}
                  onRejectDoc={handleRejectDoc}
                  onEscalateDoc={handleEscalateDoc}
                />
              )}

              {currentUser.role === 'compliance_manager' && (
                <ComplianceDashboard
                  currentUser={currentUser}
                  documents={documents}
                  onSelectDocument={setSelectedDocument}
                  onApproveDoc={handleApproveDoc}
                  onRejectDoc={handleRejectDoc}
                />
              )}

              {currentUser.role === 'admin' && (
                <ExecutiveDashboard
                  currentUser={currentUser}
                  documents={documents}
                  auditLogs={auditLogs}
                  onNavigate={setCurrentView}
                  onSelectDocument={setSelectedDocument}
                />
              )}
            </>
          )}

          {(currentView === 'documents' || currentView === 'invoices' || currentView === 'claims') && (
            <DocumentQueueView
              documents={documents}
              onSelectDocument={setSelectedDocument}
              onApproveDoc={handleApproveDoc}
              onRejectDoc={handleRejectDoc}
              onOpenUpload={() => setIsUploadOpen(true)}
              userRole={currentUser.role}
            />
          )}

          {currentView === 'upload_wizard' && (
            <UploadWizard
              userRole={currentUser.role}
              onDocumentCreated={(newDoc) => {
                handleDocumentUploaded(newDoc);
                setCurrentView('documents');
              }}
              onCancel={() => setCurrentView('dashboard')}
            />
          )}

          {currentView === 'analytics' && <AnalyticsView documents={documents} />}

          {currentView === 'policies' && <PoliciesView policies={policies} />}

          {(currentView === 'audit' || currentView === 'audit_logs') && (
            <AuditLogView auditLogs={auditLogs} />
          )}

          {(currentView === 'settings' || currentView === 'admin') && (
            <AdminDashboard
              currentUser={currentUser}
              auditLogs={auditLogs}
              policies={policies}
              onUpdatePolicies={setPolicies}
              onResetData={handleResetAllData}
            />
          )}
        </main>
      </div>

      {/* Upload Document Wizard Modal Overlay */}
      {isUploadOpen && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4 sm:p-6 overflow-y-auto">
          <div className="w-full max-w-4xl max-h-[92vh] overflow-y-auto bg-[#0A0A0A] border border-white/10 rounded-2xl shadow-2xl p-4 relative">
            <UploadWizard
              userRole={currentUser.role}
              onDocumentCreated={(newDoc) => {
                handleDocumentUploaded(newDoc);
                setIsUploadOpen(false);
                setCurrentView('documents');
              }}
              onCancel={() => setIsUploadOpen(false)}
            />
          </div>
        </div>
      )}

      {/* Document Details Deep Audit Modal */}
      {selectedDocument && (
        <DocumentDetailsModal
          document={selectedDocument}
          onClose={() => setSelectedDocument(null)}
          userRole={currentUser.role}
          onApprove={handleApproveDoc}
          onReject={handleRejectDoc}
          onEscalate={handleEscalateDoc}
          onAddComment={handleAddComment}
          onClearFlag={handleClearFlagDoc}
        />
      )}

      {/* Persistent AI Banking Assistant Drawer */}
      <FloatingAssistant
        isOpen={isChatOpen}
        onClose={() => setIsChatOpen(false)}
        userRole={currentUser.role}
        activeDocument={selectedDocument}
      />

      {/* Slide-Over Notification Drawer */}
      <NotificationDrawer
        isOpen={isNotificationsOpen}
        onClose={() => setIsNotificationsOpen(false)}
        notifications={notifications}
        onMarkAllRead={() =>
          setNotifications((prev) => prev.map((n) => ({ ...n, read: true })))
        }
      />
    </div>
  );
}

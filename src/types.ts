export type UserRole = 
  | 'customer'
  | 'finance_officer'
  | 'insurance_officer'
  | 'compliance_manager'
  | 'admin';

export interface UserAccount {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  avatar: string;
  department: string;
  bankBranch: string;
}

export type DocumentCategory = 'invoice' | 'insurance_claim';

export type SubCategory =
  | 'vendor_invoice'
  | 'atm_maintenance'
  | 'branch_expense'
  | 'travel_reimbursement'
  | 'utility_bill'
  | 'medical_claim'
  | 'vehicle_damage'
  | 'property_claim'
  | 'death_claim';

export type RiskLevel = 'low' | 'medium' | 'high' | 'critical';

export type DocumentStatus = 
  | 'submitted'
  | 'processing'
  | 'under_review'
  | 'approved'
  | 'rejected'
  | 'escalated'
  | 'flagged_duplicate';

export interface ExtractedField {
  label: string;
  value: string;
  confidence: number; // 0 to 1
  isVerified?: boolean;
  hasMismatch?: boolean;
}

export interface ComplianceCheckResult {
  ruleId: string;
  ruleTitle: string;
  policySource: string; // e.g. "RBI Master Direction Sec 4.2" or "Corporate Expense Policy 2026"
  status: 'passed' | 'failed' | 'warning';
  explanation: string;
  suggestiveAction?: string;
}

export interface TimelineEvent {
  id: string;
  timestamp: string;
  title: string;
  description: string;
  performedBy: string;
  role: UserRole;
  type: 'system' | 'ai' | 'human';
}

export interface AuditLogEntry {
  id: string;
  timestamp: string;
  docId?: string;
  documentId?: string;
  docTitle?: string;
  documentTitle?: string;
  userId?: string;
  userName?: string;
  user?: string;
  userRole: UserRole;
  userEmail?: string;
  action: string;
  details?: string;
  riskScore?: number;
  ipAddress: string;
}

export interface DocumentItem {
  id: string;
  title: string;
  category: DocumentCategory;
  subCategory: SubCategory;
  uploadDate: string;
  uploadTimestamp?: string;
  uploadedBy?: {
    id?: string;
    name?: string;
    email?: string;
    role?: string;
  };
  amount: number;
  currency: string;
  vendorOrApplicant: string;
  gstNumber?: string;
  policyNumber?: string;
  status: DocumentStatus;
  riskLevel: RiskLevel;
  riskScore: number; // 0 to 100
  assignedOfficer?: string;
  assignedRole?: UserRole;
  fileUrl?: string;
  fileType: 'pdf' | 'image';
  fileSize: string;
  extractedFields: Record<string, ExtractedField>;
  executiveSummary: string;
  complianceChecks: ComplianceCheckResult[];
  duplicateDetected: boolean;
  duplicateOfId?: string;
  missingDocuments?: string[];
  recommendation: 'approve' | 'reject' | 'escalate' | 'request_info';
  recommendationReason: string;
  processingMethod?: string;
  apiKeyNotice?: string;
  quotaExceeded?: boolean;
  timeline: TimelineEvent[];
  comments: {
    id: string;
    author: string;
    role: UserRole;
    text: string;
    timestamp: string;
  }[];
}

export interface RAGPolicy {
  id: string;
  category: 'rbi_guideline' | 'bank_policy' | 'gst_tax_rule' | 'insurance_rule';
  title: string;
  referenceNumber: string;
  lastUpdated: string;
  content: string;
  keyRequirements: string[];
  applicableDocuments: SubCategory[];
}

export interface ChatMessage {
  id: string;
  sender: 'user' | 'assistant' | 'system';
  text: string;
  timestamp: string;
  documentContextId?: string;
  citations?: {
    policyTitle: string;
    refNumber: string;
    excerpt: string;
  }[];
  actions?: {
    label: string;
    actionType: 'view_doc' | 'approve_doc' | 'filter_list';
    targetId?: string;
  }[];
}

export interface AnalyticsSummary {
  totalProcessed: number;
  approvedCount: number;
  rejectedCount: number;
  pendingCount: number;
  duplicateAlerts: number;
  fraudAlertsCount: number;
  avgProcessingTimeMinutes: number;
  totalInvoiceAmount: number;
  totalClaimAmount: number;
}

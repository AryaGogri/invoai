import { DocumentItem, UserAccount, RAGPolicy, AuditLogEntry } from '../types';

export const DEMO_ACCOUNTS: UserAccount[] = [
  {
    id: 'usr_cust_01',
    name: 'Rahul Sharma',
    email: 'rahul.sharma@enterprise-client.com',
    role: 'customer',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80',
    department: 'Corporate Client Portal',
    bankBranch: 'Mumbai Fort Branch (ICICI/HDFC Zone)',
  },
  {
    id: 'usr_fin_01',
    name: 'Priya Nair',
    email: 'priya.nair@invoai-bank.com',
    role: 'finance_officer',
    avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=150&auto=format&fit=crop&q=80',
    department: 'Commercial Finance & Disbursements',
    bankBranch: 'BKC Treasury Hub, Mumbai',
  },
  {
    id: 'usr_ins_01',
    name: 'Vikram Mehta',
    email: 'vikram.mehta@invoai-bank.com',
    role: 'insurance_officer',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80',
    department: 'Health & Asset Claims Adjudication',
    bankBranch: 'Connaught Place Regional Hub, New Delhi',
  },
  {
    id: 'usr_comp_01',
    name: 'Ananya Roy',
    email: 'ananya.roy@invoai-bank.com',
    role: 'compliance_manager',
    avatar: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=150&auto=format&fit=crop&q=80',
    department: 'RBI Risk & Anti-Fraud Surveillance',
    bankBranch: 'Central Compliance Tower, Bengaluru',
  },
  {
    id: 'usr_admin_01',
    name: 'Rajesh Verma',
    email: 'rajesh.verma@invoai-bank.com',
    role: 'admin',
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&auto=format&fit=crop&q=80',
    department: 'Global Banking Operations & AI Infra',
    bankBranch: 'Global HQ, Cyber City, Gurugram',
  },
];

export const MOCK_POLICIES: RAGPolicy[] = [
  {
    id: 'pol_rbi_01',
    category: 'rbi_guideline',
    title: 'RBI Master Direction - Vendor Payment & GST Reconciliation 2026',
    referenceNumber: 'RBI/2026-27/84/FIDD.CO.FSD.BC.No.12',
    lastUpdated: '2026-04-15',
    content: 'All commercial vendor invoices exceeding ₹50,000 processed by scheduled commercial banks must possess a valid 15-digit GSTIN verified against the GSTN database API. TDS under section 194C/194Q must be auto-calculated prior to disbursement.',
    keyRequirements: [
      'Valid 15-digit GSTIN active status',
      'Invoice timestamp matching purchase order date range within 90 days',
      'Mandatory e-Invoice QR code verification for turnover > ₹5 Crore',
      'No duplicate invoice numbers across same vendor within 3 fiscal years'
    ],
    applicableDocuments: ['vendor_invoice', 'atm_maintenance', 'branch_expense', 'utility_bill'],
  },
  {
    id: 'pol_bank_exp_02',
    category: 'bank_policy',
    title: 'ICICI/HDFC Corporate Travel & Expense Limits Standard 2026',
    referenceNumber: 'INVOAI-POL-FIN-2026-09',
    lastUpdated: '2026-02-10',
    content: 'Branch managers and field officers are subject to daily per diem caps of ₹7,500 for Metro cities and ₹5,000 for non-Metro. Air travel tickets must be booked via approved corporate travel desk. Boarding passes and itemized bills are required.',
    keyRequirements: [
      'Original GST invoice with breakdown of CGST, SGST, IGST',
      'Pre-approval token for expenses exceeding ₹25,000',
      'Submission within 30 days of expense occurrence'
    ],
    applicableDocuments: ['travel_reimbursement', 'branch_expense'],
  },
  {
    id: 'pol_ins_claim_03',
    category: 'insurance_rule',
    title: 'IRDAI Health Insurance Claim Settlement & Fraud Protocol',
    referenceNumber: 'IRDAI/HLT/REG/CIR/033/2026',
    lastUpdated: '2026-01-20',
    content: 'Cashless and reimbursement claims for inpatient hospitalization must include detailed discharge summary, diagnostic lab reports, itemized pharmacy bill, and hospital registration code. Suspicious billing spikes >40% above NABH room rate tariff require mandatory fraud audit.',
    keyRequirements: [
      'Original Hospital Discharge Summary with Doctor Registration Number',
      'Itemized Pharmacy Bills matching prescription dates',
      'Cross-check hospital accreditation against IRDAI Blacklist',
      'Duplicate bill scanning across national insurance repository'
    ],
    applicableDocuments: ['medical_claim', 'death_claim'],
  },
  {
    id: 'pol_auto_04',
    category: 'insurance_rule',
    title: 'Motor Insurance Damage Assessment & Surveyor Standard',
    referenceNumber: 'IRDAI/MOT/SURV/2026-11',
    lastUpdated: '2026-03-01',
    content: 'Vehicle damage repair estimates above ₹30,000 require photographic evidence with geotag metadata. Parts replacement must be cross-checked with manufacturer OEM prices.',
    keyRequirements: [
      'Surveyor Inspection Report with IRDAI License Number',
      'High-resolution damage photos with EXIF timestamp',
      ' chassis & engine number match with RC book'
    ],
    applicableDocuments: ['vehicle_damage', 'property_claim'],
  }
];

export const INITIAL_DOCUMENTS: DocumentItem[] = [
  {
    id: 'DOC-2026-8801',
    title: 'Diebold Nixdorf ATM Maintenance Invoice Q2',
    category: 'invoice',
    subCategory: 'atm_maintenance',
    uploadDate: '2026-07-22T10:30:00Z',
    amount: 248500,
    currency: 'INR',
    vendorOrApplicant: 'Diebold Nixdorf India Pvt Ltd',
    gstNumber: '27AAACD4512E1ZB',
    status: 'under_review',
    riskLevel: 'low',
    riskScore: 12,
    assignedOfficer: 'Priya Nair',
    assignedRole: 'finance_officer',
    fileType: 'pdf',
    fileSize: '1.8 MB',
    extractedFields: {
      invoiceNumber: { label: 'Invoice Number', value: 'DN-IN-2026-4491', confidence: 0.99, isVerified: true },
      invoiceDate: { label: 'Invoice Date', value: '18/07/2026', confidence: 0.98, isVerified: true },
      vendorGst: { label: 'Vendor GSTIN', value: '27AAACD4512E1ZB', confidence: 0.99, isVerified: true },
      baseAmount: { label: 'Base Amount', value: '₹2,10,593.22', confidence: 0.97, isVerified: true },
      gstTaxAmount: { label: 'GST Tax (18%)', value: '₹37,906.78', confidence: 0.96, isVerified: true },
      grandTotal: { label: 'Grand Total', value: '₹2,48,500.00', confidence: 0.99, isVerified: true },
      poNumber: { label: 'Purchase Order Ref', value: 'PO-BKC-2026-0042', confidence: 0.95, isVerified: true },
      bankBranch: { label: 'Target Branch', value: 'BKC ATM Network Zone 3', confidence: 0.94, isVerified: true }
    },
    executiveSummary: 'Quarterly maintenance billing for 45 Diebold Nixdorf ATMs across Mumbai BKC zone. GST verification passed via GSTN live lookup. Purchase order PO-BKC-2026-0042 matched with exact contract SLA parameters.',
    complianceChecks: [
      {
        ruleId: 'pol_rbi_01',
        ruleTitle: 'RBI GSTIN & e-Invoice Verification',
        policySource: 'RBI Master Direction Sec 4.2',
        status: 'passed',
        explanation: 'Active GSTIN 27AAACD4512E1ZB verified with valid e-Invoice QR hash. No tax mismatch.'
      },
      {
        ruleId: 'pol_bank_exp_02',
        ruleTitle: 'PO Budget Match & SLA Audit',
        policySource: 'Corporate Procurement Standard',
        status: 'passed',
        explanation: 'Invoice amount ₹2,48,500 is within allocated PO budget limit of ₹2,50,000.'
      },
      {
        ruleId: 'dup_check',
        ruleTitle: 'Duplicate Hash Engine Search',
        policySource: 'Anti-Duplicate Clearing System',
        status: 'passed',
        explanation: 'No duplicate invoice number or identical vendor amount found in last 3 years.'
      }
    ],
    duplicateDetected: false,
    recommendation: 'approve',
    recommendationReason: 'All compliance rules passed. High OCR confidence (98%). Valid e-Invoice and budget allocation.',
    timeline: [
      {
        id: 'tl_1',
        timestamp: '2026-07-22T10:30:00Z',
        title: 'Document Uploaded',
        description: 'Uploaded by Diebold Nixdorf Portal Vendor Agent',
        performedBy: 'Rahul Sharma',
        role: 'customer',
        type: 'human'
      },
      {
        id: 'tl_2',
        timestamp: '2026-07-22T10:30:12Z',
        title: 'OCR & Document Intelligence Engine',
        description: 'Extracted 8 structured key fields using Gemini Vision & Layout Parsing',
        performedBy: 'InvoAI AI Engine',
        role: 'admin',
        type: 'ai'
      },
      {
        id: 'tl_3',
        timestamp: '2026-07-22T10:30:18Z',
        title: 'RAG Compliance & GST Verification Passed',
        description: 'GSTIN active status confirmed. Risk Score evaluated at 12 (Low).',
        performedBy: 'InvoAI AI Engine',
        role: 'admin',
        type: 'ai'
      }
    ],
    comments: [
      {
        id: 'c1',
        author: 'Priya Nair',
        role: 'finance_officer',
        text: 'Verified against SLA log sheets for ATM uptime. All 45 units operational. Ready for disbursement.',
        timestamp: '2026-07-22T11:05:00Z'
      }
    ]
  },
  {
    id: 'DOC-2026-8802',
    title: 'Apollo Hospitals Emergency Cardiac Procedure Claim',
    category: 'insurance_claim',
    subCategory: 'medical_claim',
    uploadDate: '2026-07-21T14:15:00Z',
    amount: 520000,
    currency: 'INR',
    vendorOrApplicant: 'Suresh Chandra (Policyholder)',
    policyNumber: 'HDFC-ERGO-HLT-994120',
    status: 'escalated',
    riskLevel: 'high',
    riskScore: 78,
    assignedOfficer: 'Vikram Mehta',
    assignedRole: 'insurance_officer',
    fileType: 'pdf',
    fileSize: '4.2 MB',
    extractedFields: {
      patientName: { label: 'Patient Name', value: 'Suresh Chandra', confidence: 0.98, isVerified: true },
      hospitalName: { label: 'Hospital Name', value: 'Apollo Hospitals, Navi Mumbai', confidence: 0.99, isVerified: true },
      admissionDate: { label: 'Admission Date', value: '10/07/2026', confidence: 0.96, isVerified: true },
      dischargeDate: { label: 'Discharge Date', value: '16/07/2026', confidence: 0.96, isVerified: true },
      claimedAmount: { label: 'Claimed Amount', value: '₹5,20,000.00', confidence: 0.99, isVerified: true },
      policyCapLimit: { label: 'Policy Coverage Cap', value: '₹5,00,000.00', confidence: 0.97, isVerified: true },
      doctorRegNo: { label: 'Attending Doctor Reg', value: 'MMC-2012-08-3312', confidence: 0.91, isVerified: false }
    },
    executiveSummary: 'Emergency Coronary Angioplasty reimbursement claim submitted. Total bill ₹5,20,000 exceeds maximum sum insured cap of ₹5,00,000 by ₹20,000. Discharge summary is missing page 3 containing ICU pharmacy itemized breakdown.',
    complianceChecks: [
      {
        ruleId: 'pol_ins_claim_03',
        ruleTitle: 'IRDAI Sum Insured Cap Audit',
        policySource: 'IRDAI Policy Clause 8.1',
        status: 'failed',
        explanation: 'Claimed amount (₹5.20L) exceeds Sum Insured limit of ₹5.00L. Cap truncation required.'
      },
      {
        ruleId: 'doc_completeness',
        ruleTitle: 'Mandatory Medical Document Inspection',
        policySource: 'IRDAI Medical Verification Code',
        status: 'warning',
        explanation: 'Missing Page 3 of Discharge Summary (ICU Medicines & Implants Invoice).'
      },
      {
        ruleId: 'fraud_check',
        ruleTitle: 'Duplicate Claim & Hospital Rate Analysis',
        policySource: 'IRDAI Anti-Fraud Repository',
        status: 'passed',
        explanation: 'Hospital registration active. No duplicate claim detected across insurer network.'
      }
    ],
    duplicateDetected: false,
    missingDocuments: ['Itemized ICU Stent Implants Invoice', 'Discharge Summary Page 3'],
    recommendation: 'escalate',
    recommendationReason: 'Claim exceeds policy sum insured cap (₹5L max) and missing detailed stent implants invoice. Requires Compliance Manager review.',
    timeline: [
      {
        id: 'tl_101',
        timestamp: '2026-07-21T14:15:00Z',
        title: 'Claim Submitted by Customer',
        description: 'Uploaded scanned medical bill package',
        performedBy: 'Rahul Sharma',
        role: 'customer',
        type: 'human'
      },
      {
        id: 'tl_102',
        timestamp: '2026-07-21T14:15:20Z',
        title: 'AI Policy & Fraud Risk Engine',
        description: 'Calculated Risk Score 78 (High Risk) due to sum cap excess & missing implants bill',
        performedBy: 'InvoAI AI Engine',
        role: 'admin',
        type: 'ai'
      },
      {
        id: 'tl_103',
        timestamp: '2026-07-21T15:30:00Z',
        title: 'Escalated to Compliance Manager',
        description: 'Automated escalation triggered by high-risk score (>75)',
        performedBy: 'Vikram Mehta',
        role: 'insurance_officer',
        type: 'human'
      }
    ],
    comments: [
      {
        id: 'c101',
        author: 'Vikram Mehta',
        role: 'insurance_officer',
        text: 'Policyholder confirmed emergency admission. Escalated to Ananya Roy (Compliance) for partial approval up to ₹5.00L subject to missing stent receipt.',
        timestamp: '2026-07-21T15:32:00Z'
      }
    ]
  },
  {
    id: 'DOC-2026-8803',
    title: 'Duplicate Travel Reimbursement Expense Claim',
    category: 'invoice',
    subCategory: 'travel_reimbursement',
    uploadDate: '2026-07-20T09:12:00Z',
    amount: 48500,
    currency: 'INR',
    vendorOrApplicant: 'Anil Kulkarni (Senior Audit Executive)',
    gstNumber: '27AABCT9981F1Z2',
    status: 'flagged_duplicate',
    riskLevel: 'critical',
    riskScore: 94,
    assignedOfficer: 'Ananya Roy',
    assignedRole: 'compliance_manager',
    fileType: 'image',
    fileSize: '820 KB',
    extractedFields: {
      employeeId: { label: 'Employee ID', value: 'EMP-9921', confidence: 0.99, isVerified: true },
      flightTicketNo: { label: 'Air Ticket PNR', value: '6E-4812-B', confidence: 0.97, isVerified: true },
      hotelBillNo: { label: 'Hotel Folio No', value: 'HTL-DEL-8819', confidence: 0.95, isVerified: true },
      totalExpense: { label: 'Total Reimbursement', value: '₹48,500.00', confidence: 0.98, isVerified: true },
      travelDates: { label: 'Travel Dates', value: '12/07/2026 - 15/07/2026', confidence: 0.96, isVerified: true }
    },
    executiveSummary: 'CRITICAL ALERT: Duplicate expense submission detected! This exact hotel bill folio (HTL-DEL-8819) and flight ticket PNR (6E-4812-B) was already processed and paid under claim DOC-2026-8104 on 16/07/2026.',
    complianceChecks: [
      {
        ruleId: 'dup_hash_engine',
        ruleTitle: 'Exact Duplicate Hash Matching Engine',
        policySource: 'RBI Anti-Fraud Audit Circular',
        status: 'failed',
        explanation: 'Matched identical receipt image perceptual hash & hotel invoice folio with DOC-2026-8104.'
      },
      {
        ruleId: 'pol_bank_exp_02',
        ruleTitle: 'Corporate Travel Limit Check',
        policySource: 'ICICI/HDFC Travel Policy',
        status: 'warning',
        explanation: 'Hotel nightly rate ₹12,000 exceeds ₹7,500 metro per-diem cap.'
      }
    ],
    duplicateDetected: true,
    duplicateOfId: 'DOC-2026-8104',
    recommendation: 'reject',
    recommendationReason: '100% Duplicate claim detection match with previously paid invoice DOC-2026-8104. Flagged for internal HR disciplinary inquiry.',
    timeline: [
      {
        id: 'tl_201',
        timestamp: '2026-07-20T09:12:00Z',
        title: 'Document Uploaded',
        description: 'Submitted via Employee Expense App',
        performedBy: 'Rahul Sharma',
        role: 'customer',
        type: 'human'
      },
      {
        id: 'tl_202',
        timestamp: '2026-07-20T09:12:05Z',
        title: 'CRITICAL: Duplicate Hash Intercepted',
        description: 'Matched previous claim DOC-2026-8104 paid ₹48,500 on 16/07/2026. Risk score 94.',
        performedBy: 'InvoAI AI Engine',
        role: 'admin',
        type: 'ai'
      }
    ],
    comments: [
      {
        id: 'c201',
        author: 'Ananya Roy',
        role: 'compliance_manager',
        text: 'Rejected immediately. Escalating to HR compliance for potential double-dipping fraud investigation.',
        timestamp: '2026-07-20T10:00:00Z'
      }
    ]
  },
  {
    id: 'DOC-2026-8804',
    title: 'HDFC Ergo Vehicle Accident Repair Claim',
    category: 'insurance_claim',
    subCategory: 'vehicle_damage',
    uploadDate: '2026-07-19T16:40:00Z',
    amount: 135000,
    currency: 'INR',
    vendorOrApplicant: 'Karan Malhotra (Honda City MH-02-CD-9912)',
    policyNumber: 'MOTOR-2025-77123',
    status: 'approved',
    riskLevel: 'low',
    riskScore: 18,
    assignedOfficer: 'Vikram Mehta',
    assignedRole: 'insurance_officer',
    fileType: 'pdf',
    fileSize: '3.1 MB',
    extractedFields: {
      vehicleNumber: { label: 'Vehicle Reg Number', value: 'MH-02-CD-9912', confidence: 0.99, isVerified: true },
      chassisNumber: { label: 'Chassis Number', value: 'MA3EYD21000881921', confidence: 0.97, isVerified: true },
      garageName: { label: 'Authorized Garage', value: 'Apex Honda Authorized Works, Thane', confidence: 0.98, isVerified: true },
      surveyorLicense: { label: 'IRDAI Surveyor ID', value: 'SLA-IRDAI-90182', confidence: 0.96, isVerified: true },
      repairEstimate: { label: 'Final Approved Estimate', value: '₹1,35,000.00', confidence: 0.98, isVerified: true }
    },
    executiveSummary: 'Front bumper, bonnet and radiator replacement claim for Honda City following collision. IRDAI Surveyor SLA-IRDAI-90182 submitted approved estimate. All photo geotags match repair facility location.',
    complianceChecks: [
      {
        ruleId: 'pol_auto_04',
        ruleTitle: 'IRDAI Motor Surveyor Report Verification',
        policySource: 'IRDAI Motor Standard Sec 3.1',
        status: 'passed',
        explanation: 'Surveyor SLA-IRDAI-90182 license active. Estimate matches Honda OEM parts catalog.'
      },
      {
        ruleId: 'photo_geotag',
        ruleTitle: 'Damage Photo EXIF & Geotag Verification',
        policySource: 'InvoAI Vision Intelligence',
        status: 'passed',
        explanation: 'Photos verified. GPS coordinates match Apex Honda Thane workshop.'
      }
    ],
    duplicateDetected: false,
    recommendation: 'approve',
    recommendationReason: 'Surveyor estimate verified, OEM pricing matched, policy active with zero NCB impact.',
    timeline: [
      {
        id: 'tl_301',
        timestamp: '2026-07-19T16:40:00Z',
        title: 'Claim Uploaded',
        description: 'Uploaded with garage repair invoice and surveyor PDF',
        performedBy: 'Rahul Sharma',
        role: 'customer',
        type: 'human'
      },
      {
        id: 'tl_302',
        timestamp: '2026-07-19T16:40:15Z',
        title: 'AI Vision & Geotag Verification Complete',
        description: 'OEM pricing matched. Risk Score 18 (Low).',
        performedBy: 'InvoAI AI Engine',
        role: 'admin',
        type: 'ai'
      },
      {
        id: 'tl_303',
        timestamp: '2026-07-19T17:20:00Z',
        title: 'Approved for Disbursement',
        description: 'Approved by Vikram Mehta (Insurance Officer)',
        performedBy: 'Vikram Mehta',
        role: 'insurance_officer',
        type: 'human'
      }
    ],
    comments: [
      {
        id: 'c301',
        author: 'Vikram Mehta',
        role: 'insurance_officer',
        text: 'Direct payout routed to Apex Honda Authorized Works account. Cashless claim settled.',
        timestamp: '2026-07-19T17:21:00Z'
      }
    ]
  },
  {
    id: 'DOC-2026-8805',
    title: 'Dell India IT Hardware Procurement Branch Invoice',
    category: 'invoice',
    subCategory: 'vendor_invoice',
    uploadDate: '2026-07-23T08:15:00Z',
    amount: 875000,
    currency: 'INR',
    vendorOrApplicant: 'Dell India Pvt Ltd',
    gstNumber: '29AABCD1234E1Z3',
    status: 'submitted',
    riskLevel: 'medium',
    riskScore: 38,
    assignedOfficer: 'Priya Nair',
    assignedRole: 'finance_officer',
    fileType: 'pdf',
    fileSize: '2.4 MB',
    extractedFields: {
      invoiceNumber: { label: 'Invoice Number', value: 'DELL-IN-2026-99120', confidence: 0.99, isVerified: true },
      poNumber: { label: 'PO Reference', value: 'PO-HQ-2026-0811', confidence: 0.98, isVerified: true },
      vendorGst: { label: 'Vendor GSTIN', value: '29AABCD1234E1Z3', confidence: 0.99, isVerified: true },
      grandTotal: { label: 'Grand Total', value: '₹8,75,000.00', confidence: 0.99, isVerified: true },
      itemsCount: { label: 'Items Supplied', value: '10x Dell Latitude Laptops', confidence: 0.95, isVerified: true }
    },
    executiveSummary: 'Procurement invoice for 10 Dell Latitude laptops for new Bengaluru Regional Hub expansion. PO reference PO-HQ-2026-0811 confirmed. High amount (>₹5L) triggers mandatory secondary sign-off.',
    complianceChecks: [
      {
        ruleId: 'pol_rbi_01',
        ruleTitle: 'GSTIN & e-Invoice Verification',
        policySource: 'RBI Master Direction Sec 4.2',
        status: 'passed',
        explanation: 'Valid Dell India GSTIN & e-invoice QR code verified.'
      },
      {
        ruleId: 'high_value_gate',
        ruleTitle: 'High-Value Invoice (>₹5 Lakh) Gateway',
        policySource: 'Central Financial Authority Matrix',
        status: 'warning',
        explanation: 'Invoice amount ₹8,75,000 requires dual approval (Finance Officer + Compliance Officer).'
      }
    ],
    duplicateDetected: false,
    recommendation: 'approve',
    recommendationReason: 'Valid vendor PO and GST verification. Pending secondary compliance authorization.',
    timeline: [
      {
        id: 'tl_401',
        timestamp: '2026-07-23T08:15:00Z',
        title: 'Invoice Ingested via Enterprise API',
        description: 'Uploaded by Dell India Corporate Billing Desk',
        performedBy: 'Rahul Sharma',
        role: 'customer',
        type: 'human'
      },
      {
        id: 'tl_402',
        timestamp: '2026-07-23T08:15:08Z',
        title: 'AI OCR & High-Value Flag Applied',
        description: 'Extraction confidence 98%. Flagged for dual sign-off (>₹5L).',
        performedBy: 'InvoAI AI Engine',
        role: 'admin',
        type: 'ai'
      }
    ],
    comments: []
  }
];

export const INITIAL_AUDIT_LOGS: AuditLogEntry[] = [
  {
    id: 'log_1001',
    timestamp: '2026-07-23T08:15:08Z',
    documentId: 'DOC-2026-8805',
    documentTitle: 'Dell India IT Hardware Procurement Branch Invoice',
    user: 'InvoAI AI Engine',
    userRole: 'admin',
    action: 'DOCUMENT_ANALYSIS',
    details: 'Completed OCR extraction, GSTN validation, and dual-authorization tagging.',
    riskScore: 38,
    ipAddress: '10.240.0.12 (Internal Cloud Run)'
  },
  {
    id: 'log_1000',
    timestamp: '2026-07-22T11:05:00Z',
    documentId: 'DOC-2026-8801',
    documentTitle: 'Diebold Nixdorf ATM Maintenance Invoice Q2',
    user: 'Priya Nair',
    userRole: 'finance_officer',
    action: 'APPROVAL_NOTE_ADDED',
    details: 'Added officer verification comment confirming SLA uptime sheets for 45 ATMs.',
    riskScore: 12,
    ipAddress: '172.16.42.101 (BKC Hub)'
  },
  {
    id: 'log_0999',
    timestamp: '2026-07-21T15:30:00Z',
    documentId: 'DOC-2026-8802',
    documentTitle: 'Apollo Hospitals Emergency Cardiac Procedure Claim',
    user: 'InvoAI AI Engine',
    userRole: 'admin',
    action: 'AUTOMATED_ESCALATION',
    details: 'Escalated claim DOC-2026-8802 to Compliance Manager due to Sum Insured breach (Risk 78).',
    riskScore: 78,
    ipAddress: '10.240.0.12 (Internal Cloud Run)'
  },
  {
    id: 'log_0998',
    timestamp: '2026-07-20T09:12:05Z',
    documentId: 'DOC-2026-8803',
    documentTitle: 'Duplicate Travel Reimbursement Expense Claim',
    user: 'InvoAI AI Engine',
    userRole: 'admin',
    action: 'DUPLICATE_FLAGGED',
    details: 'Perceptual hash collision & Folio match against paid claim DOC-2026-8104. Intercepted.',
    riskScore: 94,
    ipAddress: '10.240.0.12 (Internal Cloud Run)'
  }
];

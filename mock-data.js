// ===================================
// JCDWS - Mock Data for Prototype
// ===================================

// Mock Users
const mockUsers = {
  lawyer1: {
    id: 'L001',
    name: 'Adv. Rajesh Kumar',
    email: 'rajesh.kumar@lawfirm.com',
    role: 'LAWYER',
    phone: '+91 98765 43210',
    barId: 'BAR/2015/12345',
    specialization: 'Criminal Law',
    avatar: 'https://i.pravatar.cc/150?img=12'
  },
  lawyer2: {
    id: 'L002',
    name: 'Adv. Priya Sharma',
    email: 'priya.sharma@lawfirm.com',
    role: 'LAWYER',
    phone: '+91 98765 43211',
    barId: 'BAR/2018/67890',
    specialization: 'Civil Law',
    avatar: 'https://i.pravatar.cc/150?img=47'
  },
  client1: {
    id: 'C001',
    name: 'Amit Patel',
    email: 'amit.patel@email.com',
    role: 'CLIENT',
    phone: '+91 98765 43212',
    address: '123 MG Road, Mumbai, Maharashtra',
    avatar: 'https://i.pravatar.cc/150?img=33'
  },
  client2: {
    id: 'C002',
    name: 'Sneha Reddy',
    email: 'sneha.reddy@email.com',
    role: 'CLIENT',
    phone: '+91 98765 43213',
    address: '456 Park Street, Bangalore, Karnataka',
    avatar: 'https://i.pravatar.cc/150?img=45'
  },
  staff1: {
    id: 'S001',
    name: 'Ramesh Verma',
    email: 'ramesh.verma@court.gov.in',
    role: 'COURT_STAFF',
    phone: '+91 98765 43214',
    designation: 'Court Clerk',
    courtName: 'District Court, Mumbai',
    avatar: 'https://i.pravatar.cc/150?img=68'
  },
  admin1: {
    id: 'A001',
    name: 'System Administrator',
    email: 'admin@jcdws.gov.in',
    role: 'ADMIN',
    phone: '+91 98765 43215',
    avatar: 'https://i.pravatar.cc/150?img=70'
  }
};

// Mock Cases
const mockCases = [
  {
    id: 'CASE001',
    caseNumber: 'CR/2024/001234',
    title: 'State vs. Accused Name',
    type: 'Criminal',
    status: 'ACTIVE',
    filingDate: '2024-01-15',
    nextHearing: '2026-02-20',
    lawyer: mockUsers.lawyer1,
    client: mockUsers.client1,
    court: 'District Court, Mumbai',
    judge: 'Hon. Justice M.K. Sharma',
    description: 'Criminal case regarding alleged fraud and misrepresentation in business transactions.',
    priority: 'HIGH'
  },
  {
    id: 'CASE002',
    caseNumber: 'CIV/2024/005678',
    title: 'Property Dispute - Patel vs. Shah',
    type: 'Civil',
    status: 'PENDING',
    filingDate: '2024-02-10',
    nextHearing: '2026-03-05',
    lawyer: mockUsers.lawyer2,
    client: mockUsers.client2,
    court: 'Civil Court, Bangalore',
    judge: 'Hon. Justice R.S. Reddy',
    description: 'Civil dispute over property ownership and boundary demarcation.',
    priority: 'MEDIUM'
  },
  {
    id: 'CASE003',
    caseNumber: 'FAM/2024/009876',
    title: 'Divorce Petition - Kumar vs. Kumar',
    type: 'Family',
    status: 'HEARING_SCHEDULED',
    filingDate: '2023-11-20',
    nextHearing: '2026-02-15',
    lawyer: mockUsers.lawyer1,
    client: mockUsers.client1,
    court: 'Family Court, Mumbai',
    judge: 'Hon. Justice P.K. Desai',
    description: 'Divorce petition with child custody and alimony matters.',
    priority: 'HIGH'
  },
  {
    id: 'CASE004',
    caseNumber: 'CR/2024/002345',
    title: 'Cyber Crime Investigation',
    type: 'Criminal',
    status: 'CLOSED',
    filingDate: '2023-08-05',
    nextHearing: null,
    closedDate: '2024-12-10',
    lawyer: mockUsers.lawyer2,
    client: mockUsers.client2,
    court: 'Cyber Crime Court, Bangalore',
    judge: 'Hon. Justice A.K. Singh',
    description: 'Case involving online fraud and identity theft.',
    priority: 'LOW'
  },
  {
    id: 'CASE005',
    caseNumber: 'CIV/2024/003456',
    title: 'Contract Breach - ABC Corp vs. XYZ Ltd',
    type: 'Civil',
    status: 'DOCUMENT_PENDING',
    filingDate: '2024-01-25',
    nextHearing: '2026-02-28',
    lawyer: mockUsers.lawyer1,
    client: mockUsers.client1,
    court: 'Commercial Court, Mumbai',
    judge: 'Hon. Justice N.R. Kulkarni',
    description: 'Breach of contract case involving business agreement violations.',
    priority: 'MEDIUM'
  },
  {
    id: 'CASE006',
    caseNumber: 'CR/2024/004567',
    title: 'Theft Case - State vs. Accused',
    type: 'Criminal',
    status: 'ACTIVE',
    filingDate: '2024-02-01',
    nextHearing: '2026-02-25',
    lawyer: mockUsers.lawyer1,
    client: mockUsers.client1,
    court: 'Sessions Court, Delhi',
    judge: 'Hon. Justice S.K. Verma',
    description: 'Criminal case involving theft of valuable property.',
    priority: 'HIGH'
  },
  {
    id: 'CASE007',
    caseNumber: 'CIV/2024/006789',
    title: 'Landlord-Tenant Dispute',
    type: 'Civil',
    status: 'PENDING',
    filingDate: '2024-01-10',
    nextHearing: '2026-03-10',
    lawyer: mockUsers.lawyer2,
    client: mockUsers.client2,
    court: 'Civil Court, Chennai',
    judge: 'Hon. Justice T.R. Krishnan',
    description: 'Dispute over rent arrears and property maintenance.',
    priority: 'LOW'
  },
  {
    id: 'CASE008',
    caseNumber: 'FAM/2024/007890',
    title: 'Child Custody Case',
    type: 'Family',
    status: 'HEARING_SCHEDULED',
    filingDate: '2023-12-15',
    nextHearing: '2026-02-18',
    lawyer: mockUsers.lawyer1,
    client: mockUsers.client1,
    court: 'Family Court, Pune',
    judge: 'Hon. Justice M.S. Patil',
    description: 'Child custody dispute following divorce proceedings.',
    priority: 'HIGH'
  },
  {
    id: 'CASE009',
    caseNumber: 'CIV/2024/008901',
    title: 'Insurance Claim Dispute',
    type: 'Civil',
    status: 'ACTIVE',
    filingDate: '2024-01-20',
    nextHearing: '2026-03-01',
    lawyer: mockUsers.lawyer2,
    client: mockUsers.client2,
    court: 'Commercial Court, Hyderabad',
    judge: 'Hon. Justice K.V. Rao',
    description: 'Dispute over insurance claim rejection.',
    priority: 'MEDIUM'
  },
  {
    id: 'CASE010',
    caseNumber: 'CR/2024/009012',
    title: 'Assault Case',
    type: 'Criminal',
    status: 'CLOSED',
    filingDate: '2023-09-10',
    nextHearing: null,
    closedDate: '2024-11-20',
    lawyer: mockUsers.lawyer1,
    client: mockUsers.client1,
    court: 'Magistrate Court, Kolkata',
    judge: 'Hon. Justice B.K. Sen',
    description: 'Criminal assault case resolved through settlement.',
    priority: 'LOW'
  },
  {
    id: 'CASE011',
    caseNumber: 'CIV/2024/010123',
    title: 'Employment Dispute',
    type: 'Civil',
    status: 'DOCUMENT_PENDING',
    filingDate: '2024-02-05',
    nextHearing: '2026-03-15',
    lawyer: mockUsers.lawyer2,
    client: mockUsers.client2,
    court: 'Labour Court, Ahmedabad',
    judge: 'Hon. Justice R.P. Shah',
    description: 'Wrongful termination and compensation claim.',
    priority: 'MEDIUM'
  },
  {
    id: 'CASE012',
    caseNumber: 'CR/2024/011234',
    title: 'Fraud Investigation',
    type: 'Criminal',
    status: 'ACTIVE',
    filingDate: '2024-01-05',
    nextHearing: '2026-02-22',
    lawyer: mockUsers.lawyer1,
    client: mockUsers.client1,
    court: 'Economic Offences Court, Mumbai',
    judge: 'Hon. Justice V.K. Mehta',
    description: 'Investigation into financial fraud and embezzlement.',
    priority: 'HIGH'
  },
  {
    id: 'CASE013',
    caseNumber: 'FAM/2024/012345',
    title: 'Adoption Petition',
    type: 'Family',
    status: 'PENDING',
    filingDate: '2024-01-12',
    nextHearing: '2026-03-20',
    lawyer: mockUsers.lawyer2,
    client: mockUsers.client2,
    court: 'Family Court, Bangalore',
    judge: 'Hon. Justice L.M. Nair',
    description: 'Petition for legal adoption of minor child.',
    priority: 'MEDIUM'
  },
  {
    id: 'CASE014',
    caseNumber: 'CIV/2024/013456',
    title: 'Intellectual Property Dispute',
    type: 'Civil',
    status: 'HEARING_SCHEDULED',
    filingDate: '2024-01-18',
    nextHearing: '2026-02-27',
    lawyer: mockUsers.lawyer1,
    client: mockUsers.client1,
    court: 'IP Tribunal, Delhi',
    judge: 'Hon. Justice A.K. Jain',
    description: 'Patent infringement and trademark violation case.',
    priority: 'HIGH'
  },
  {
    id: 'CASE015',
    caseNumber: 'CR/2024/014567',
    title: 'Drug Possession Case',
    type: 'Criminal',
    status: 'ACTIVE',
    filingDate: '2024-02-08',
    nextHearing: '2026-03-05',
    lawyer: mockUsers.lawyer2,
    client: mockUsers.client2,
    court: 'NDPS Court, Goa',
    judge: 'Hon. Justice P.D. Fernandes',
    description: 'Case involving possession of prohibited substances.',
    priority: 'HIGH'
  }
];

// Mock Documents
const mockDocuments = [
  {
    id: 'DOC001',
    caseId: 'CASE001',
    fileName: 'Petition_Criminal_Case.pdf',
    fileType: 'application/pdf',
    fileSize: '2.4 MB',
    uploadedBy: mockUsers.lawyer1,
    uploadDate: '2024-01-15T10:30:00',
    status: 'VERIFIED',
    verifiedBy: mockUsers.staff1,
    verificationDate: '2024-01-16T14:20:00',
    category: 'Petition',
    description: 'Initial criminal petition with supporting evidence'
  },
  {
    id: 'DOC002',
    caseId: 'CASE001',
    fileName: 'Evidence_Document_1.pdf',
    fileType: 'application/pdf',
    fileSize: '1.8 MB',
    uploadedBy: mockUsers.lawyer1,
    uploadDate: '2024-01-20T11:45:00',
    status: 'VERIFIED',
    verifiedBy: mockUsers.staff1,
    verificationDate: '2024-01-21T09:15:00',
    category: 'Evidence',
    description: 'Supporting evidence documents and witness statements'
  },
  {
    id: 'DOC003',
    caseId: 'CASE002',
    fileName: 'Property_Documents.pdf',
    fileType: 'application/pdf',
    fileSize: '3.2 MB',
    uploadedBy: mockUsers.lawyer2,
    uploadDate: '2024-02-10T09:00:00',
    status: 'PENDING',
    category: 'Property Papers',
    description: 'Original property ownership documents and survey reports'
  },
  {
    id: 'DOC004',
    caseId: 'CASE003',
    fileName: 'Marriage_Certificate.pdf',
    fileType: 'application/pdf',
    fileSize: '0.5 MB',
    uploadedBy: mockUsers.lawyer1,
    uploadDate: '2023-11-20T15:30:00',
    status: 'VERIFIED',
    verifiedBy: mockUsers.staff1,
    verificationDate: '2023-11-21T10:00:00',
    category: 'Certificate',
    description: 'Marriage certificate and related documents'
  },
  {
    id: 'DOC005',
    caseId: 'CASE005',
    fileName: 'Contract_Agreement.pdf',
    fileType: 'application/pdf',
    fileSize: '1.2 MB',
    uploadedBy: mockUsers.lawyer1,
    uploadDate: '2024-01-25T14:00:00',
    status: 'REJECTED',
    verifiedBy: mockUsers.staff1,
    verificationDate: '2024-01-26T11:30:00',
    rejectionReason: 'Missing signatures on page 3',
    category: 'Contract',
    description: 'Original business contract agreement'
  }
];

// Mock Hearings
const mockHearings = [
  {
    id: 'HEAR001',
    caseId: 'CASE001',
    date: '2026-02-20',
    time: '10:30 AM',
    courtRoom: 'Court Room 3',
    judge: 'Hon. Justice M.K. Sharma',
    type: 'Arguments',
    status: 'SCHEDULED',
    attendees: [mockUsers.lawyer1, mockUsers.client1],
    notes: 'Prosecution arguments on evidence presented'
  },
  {
    id: 'HEAR002',
    caseId: 'CASE003',
    date: '2026-02-15',
    time: '11:00 AM',
    courtRoom: 'Court Room 1',
    judge: 'Hon. Justice P.K. Desai',
    type: 'Mediation',
    status: 'SCHEDULED',
    attendees: [mockUsers.lawyer1, mockUsers.client1],
    notes: 'Mediation session for settlement discussion'
  },
  {
    id: 'HEAR003',
    caseId: 'CASE002',
    date: '2026-03-05',
    time: '02:00 PM',
    courtRoom: 'Court Room 5',
    judge: 'Hon. Justice R.S. Reddy',
    type: 'Evidence Submission',
    status: 'SCHEDULED',
    attendees: [mockUsers.lawyer2, mockUsers.client2],
    notes: 'Submission of property survey reports'
  },
  {
    id: 'HEAR004',
    caseId: 'CASE001',
    date: '2024-12-10',
    time: '10:00 AM',
    courtRoom: 'Court Room 3',
    judge: 'Hon. Justice M.K. Sharma',
    type: 'Initial Hearing',
    status: 'COMPLETED',
    attendees: [mockUsers.lawyer1, mockUsers.client1],
    notes: 'Case admitted and initial arguments heard',
    outcome: 'Case admitted for trial'
  },
  {
    id: 'HEAR005',
    caseId: 'CASE005',
    date: '2026-02-28',
    time: '03:30 PM',
    courtRoom: 'Court Room 7',
    judge: 'Hon. Justice N.R. Kulkarni',
    type: 'Pre-trial Conference',
    status: 'SCHEDULED',
    attendees: [mockUsers.lawyer1, mockUsers.client1],
    notes: 'Pre-trial conference to discuss case management'
  }
];

// Mock Messages
const mockMessages = [
  {
    id: 'MSG001',
    threadId: 'THREAD001',
    caseId: 'CASE001',
    from: mockUsers.lawyer1,
    to: mockUsers.client1,
    subject: 'Upcoming Hearing Preparation',
    message: 'Dear Mr. Patel, we need to meet before the hearing on Feb 20th to prepare your testimony. Please confirm your availability.',
    timestamp: '2026-02-05T10:30:00',
    read: true,
    attachments: []
  },
  {
    id: 'MSG002',
    threadId: 'THREAD001',
    caseId: 'CASE001',
    from: mockUsers.client1,
    to: mockUsers.lawyer1,
    subject: 'Re: Upcoming Hearing Preparation',
    message: 'Thank you for the update. I am available on Feb 18th afternoon. Please let me know the time and location.',
    timestamp: '2026-02-05T14:20:00',
    read: true,
    attachments: []
  },
  {
    id: 'MSG003',
    threadId: 'THREAD002',
    caseId: 'CASE002',
    from: mockUsers.lawyer2,
    to: mockUsers.client2,
    subject: 'Property Survey Report',
    message: 'Ms. Reddy, I have received the property survey report. Please review the attached document and let me know if you have any questions.',
    timestamp: '2026-02-06T09:15:00',
    read: false,
    attachments: ['Survey_Report_Final.pdf']
  },
  {
    id: 'MSG004',
    threadId: 'THREAD003',
    caseId: 'CASE003',
    from: mockUsers.lawyer1,
    to: mockUsers.client1,
    subject: 'Mediation Session Details',
    message: 'The mediation session is scheduled for Feb 15th at 11 AM. Please arrive 30 minutes early. Bring all requested documents.',
    timestamp: '2026-02-04T16:45:00',
    read: true,
    attachments: ['Mediation_Guidelines.pdf']
  }
];

// Mock Notifications
const mockNotifications = [
  {
    id: 'NOTIF001',
    userId: mockUsers.lawyer1.id,
    type: 'HEARING_REMINDER',
    title: 'Hearing Tomorrow',
    message: 'Reminder: Hearing for Case CR/2024/001234 is scheduled tomorrow at 10:30 AM',
    timestamp: '2026-02-19T09:00:00',
    read: false,
    priority: 'HIGH',
    actionUrl: '/hearings/HEAR001'
  },
  {
    id: 'NOTIF002',
    userId: mockUsers.lawyer1.id,
    type: 'DOCUMENT_VERIFIED',
    title: 'Document Verified',
    message: 'Your document "Petition_Criminal_Case.pdf" has been verified by court staff',
    timestamp: '2024-01-16T14:20:00',
    read: true,
    priority: 'MEDIUM',
    actionUrl: '/documents/DOC001'
  },
  {
    id: 'NOTIF003',
    userId: mockUsers.client1.id,
    type: 'NEW_MESSAGE',
    title: 'New Message from Lawyer',
    message: 'You have a new message from Adv. Rajesh Kumar regarding Case CR/2024/001234',
    timestamp: '2026-02-05T10:30:00',
    read: false,
    priority: 'MEDIUM',
    actionUrl: '/messages/THREAD001'
  },
  {
    id: 'NOTIF004',
    userId: mockUsers.staff1.id,
    type: 'DOCUMENT_PENDING',
    title: 'Document Pending Verification',
    message: 'New document uploaded for Case CIV/2024/005678 requires verification',
    timestamp: '2024-02-10T09:00:00',
    read: false,
    priority: 'HIGH',
    actionUrl: '/documents/DOC003'
  },
  {
    id: 'NOTIF005',
    userId: mockUsers.lawyer2.id,
    type: 'CASE_UPDATE',
    title: 'Case Status Updated',
    message: 'Case CIV/2024/005678 status changed to PENDING',
    timestamp: '2024-02-10T15:30:00',
    read: true,
    priority: 'LOW',
    actionUrl: '/cases/CASE002'
  }
];

// Mock Statistics (for dashboards)
const mockStats = {
  lawyer: {
    totalCases: 15,
    activeCases: 8,
    upcomingHearings: 3,
    pendingDocuments: 2,
    unreadMessages: 5
  },
  client: {
    myCases: 2,
    upcomingHearings: 1,
    newDocuments: 3,
    unreadMessages: 1
  },
  staff: {
    pendingVerifications: 12,
    todayHearings: 8,
    totalCases: 156,
    verifiedToday: 5
  },
  admin: {
    totalUsers: 1247,
    totalCases: 856,
    activeLawyers: 234,
    activeClients: 512,
    systemUptime: '99.8%'
  }
};

// Export all mock data
const MockData = {
  users: mockUsers,
  cases: mockCases,
  documents: mockDocuments,
  hearings: mockHearings,
  messages: mockMessages,
  notifications: mockNotifications,
  stats: mockStats
};

// Helper functions for mock data
const MockDataHelpers = {
  // Get user by ID
  getUserById: (id) => {
    return Object.values(mockUsers).find(user => user.id === id);
  },

  // Get cases by user role
  getCasesByUser: (userId, role) => {
    if (role === 'LAWYER') {
      return mockCases.filter(c => c.lawyer.id === userId);
    } else if (role === 'CLIENT') {
      return mockCases.filter(c => c.client.id === userId);
    } else if (role === 'COURT_STAFF' || role === 'ADMIN') {
      return mockCases;
    }
    return [];
  },

  // Get documents by case
  getDocumentsByCase: (caseId) => {
    return mockDocuments.filter(doc => doc.caseId === caseId);
  },

  // Get hearings by case
  getHearingsByCase: (caseId) => {
    return mockHearings.filter(hearing => hearing.caseId === caseId);
  },

  // Get messages by user
  getMessagesByUser: (userId) => {
    return mockMessages.filter(msg =>
      msg.from.id === userId || msg.to.id === userId
    );
  },

  // Get notifications by user
  getNotificationsByUser: (userId) => {
    return mockNotifications.filter(notif => notif.userId === userId);
  },

  // Get unread notification count
  getUnreadNotificationCount: (userId) => {
    return mockNotifications.filter(notif =>
      notif.userId === userId && !notif.read
    ).length;
  }
};

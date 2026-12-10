import type {
  ContactMessage,
  Contract,
  Customer,
  Enquiry,
  Machine,
  PmsVisit,
  ServiceRequest,
} from '../../types';

/**
 * SAMPLE / DEMO DATA — for frontend preview only.
 * All records below are fictional placeholders used to demonstrate
 * dashboard layouts, tables, and CRUD interactions. They will be
 * replaced by a real backend API in a later phase.
 */

export const DEMO_CUSTOMERS: Customer[] = [
  {
    id: 'CUST-001',
    name: 'Rajesh Sharma',
    email: 'rajesh.sharma@sample-hospital.example',
    phone: '+91 [00000 00001]',
    hospital: 'Sunrise Multi-Speciality Hospital',
    city: 'Ahmedabad',
    registeredAt: '2026-09-14',
    status: 'Active',
  },
  {
    id: 'CUST-002',
    name: 'Priya Nair',
    email: 'priya.nair@sample-diagnostics.example',
    phone: '+91 [00000 00002]',
    hospital: 'CareFirst Diagnostic Centre',
    city: 'Surat',
    registeredAt: '2026-10-02',
    status: 'Active',
  },
  {
    id: 'CUST-003',
    name: 'Amit Deshmukh',
    email: 'amit.deshmukh@sample-clinic.example',
    phone: '+91 [00000 00003]',
    hospital: 'Metro Imaging Clinic',
    city: 'Vadodara',
    registeredAt: '2026-10-21',
    status: 'Pending',
  },
  {
    id: 'CUST-004',
    name: 'Sneha Kulkarni',
    email: 'sneha.kulkarni@sample-radiology.example',
    phone: '+91 [00000 00004]',
    hospital: 'GreenLeaf Radiology',
    city: 'Rajkot',
    registeredAt: '2026-11-08',
    status: 'Active',
  },
  {
    id: 'CUST-005',
    name: 'Vikram Iyer',
    email: 'vikram.iyer@sample-health.example',
    phone: '+91 [00000 00005]',
    hospital: 'Nova Health Park',
    city: 'Nashik',
    registeredAt: '2026-11-27',
    status: 'Inactive',
  },
];

export const DEMO_MACHINES: Machine[] = [
  {
    id: 'MCH-001',
    name: 'CR Reader – Radiology Room 1',
    model: 'Fujifilm Prima T',
    serialNumber: 'DEMO-PRIMA-T-0001',
    installationDate: '2025-03-18',
    serviceStatus: 'Operational',
    category: 'cr-systems',
  },
  {
    id: 'MCH-002',
    name: 'CR Reader – Emergency Wing',
    model: 'Fujifilm Prima T2',
    serialNumber: 'DEMO-PRIMA-T2-0002',
    installationDate: '2025-07-02',
    serviceStatus: 'Maintenance Due',
    category: 'cr-systems',
  },
  {
    id: 'MCH-003',
    name: 'Dry Laser Imager – Film Room',
    model: 'Fujifilm Drypix Edge',
    serialNumber: 'DEMO-EDGE-0003',
    installationDate: '2024-11-25',
    serviceStatus: 'Operational',
    category: 'dry-laser-imagers',
  },
  {
    id: 'MCH-004',
    name: 'Dry Laser Imager – OPD Block',
    model: 'Fujifilm Drypix Smart',
    serialNumber: 'DEMO-SMART-0004',
    installationDate: '2025-09-09',
    serviceStatus: 'Under Service',
    category: 'dry-laser-imagers',
  },
  {
    id: 'MCH-005',
    name: 'CR Reader – Mobile Van',
    model: 'Fujifilm Prima TM',
    serialNumber: 'DEMO-PRIMA-TM-0005',
    installationDate: '2026-01-30',
    serviceStatus: 'Operational',
    category: 'cr-systems',
  },
  {
    id: 'MCH-006',
    name: 'Dry Laser Imager – Tertiary Care',
    model: 'Fujifilm Drypix Lite',
    serialNumber: 'DEMO-LITE-0006',
    installationDate: '2026-04-12',
    serviceStatus: 'Operational',
    category: 'dry-laser-imagers',
  },
];

export const DEMO_CONTRACTS: Contract[] = [
  {
    id: 'CON-001',
    contractType: 'AMC',
    machineModel: 'Fujifilm Prima T',
    machineSerial: 'DEMO-PRIMA-T-0001',
    startDate: '2026-01-01',
    endDate: '2026-12-31',
    status: 'Active',
    customerName: 'Sunrise Multi-Speciality Hospital',
  },
  {
    id: 'CON-002',
    contractType: 'CMC',
    machineModel: 'Fujifilm Drypix Edge',
    machineSerial: 'DEMO-EDGE-0003',
    startDate: '2025-06-15',
    endDate: '2026-06-14',
    status: 'Expired',
    customerName: 'CareFirst Diagnostic Centre',
  },
  {
    id: 'CON-003',
    contractType: 'AMC',
    machineModel: 'Fujifilm Prima T2',
    machineSerial: 'DEMO-PRIMA-T2-0002',
    startDate: '2025-12-20',
    endDate: '2026-12-19',
    status: 'Expiring Soon',
    customerName: 'Metro Imaging Clinic',
  },
  {
    id: 'CON-004',
    contractType: 'CMC',
    machineModel: 'Fujifilm Drypix Smart',
    machineSerial: 'DEMO-SMART-0004',
    startDate: '2026-03-01',
    endDate: '2027-02-28',
    status: 'Active',
    customerName: 'GreenLeaf Radiology',
  },
  {
    id: 'CON-005',
    contractType: 'AMC',
    machineModel: 'Fujifilm Prima TM',
    machineSerial: 'DEMO-PRIMA-TM-0005',
    startDate: '2026-09-01',
    endDate: '2027-08-31',
    status: 'Draft',
    customerName: 'Nova Health Park',
  },
];

export const DEMO_PMS_HISTORY: PmsVisit[] = [
  {
    id: 'PMS-001',
    serviceDate: '2026-11-28',
    machine: 'Fujifilm Prima T – DEMO-PRIMA-T-0001',
    serviceType: 'Preventive Maintenance',
    technician: '[Editable Placeholder: Technician Name]',
    status: 'Completed',
    customerName: 'Sunrise Multi-Speciality Hospital',
  },
  {
    id: 'PMS-002',
    serviceDate: '2026-12-18',
    machine: 'Fujifilm Drypix Edge – DEMO-EDGE-0003',
    serviceType: 'Preventive Maintenance',
    technician: '[Editable Placeholder: Technician Name]',
    status: 'Scheduled',
    customerName: 'CareFirst Diagnostic Centre',
  },
  {
    id: 'PMS-003',
    serviceDate: '2026-11-12',
    machine: 'Fujifilm Prima T2 – DEMO-PRIMA-T2-0002',
    serviceType: 'Corrective Maintenance',
    technician: '[Editable Placeholder: Technician Name]',
    status: 'Completed',
    customerName: 'Metro Imaging Clinic',
  },
  {
    id: 'PMS-004',
    serviceDate: '2026-12-05',
    machine: 'Fujifilm Drypix Smart – DEMO-SMART-0004',
    serviceType: 'Preventive Maintenance',
    technician: '[Editable Placeholder: Technician Name]',
    status: 'In Progress',
    customerName: 'GreenLeaf Radiology',
  },
  {
    id: 'PMS-005',
    serviceDate: '2026-10-22',
    machine: 'Fujifilm Prima TM – DEMO-PRIMA-TM-0005',
    serviceType: 'Installation Support',
    technician: '[Editable Placeholder: Technician Name]',
    status: 'Completed',
    customerName: 'Nova Health Park',
  },
];

export const DEMO_SERVICE_REQUESTS: ServiceRequest[] = [
  {
    id: 'SR-1001',
    customerName: 'Rajesh Sharma',
    hospitalName: 'Sunrise Multi-Speciality Hospital',
    machineModel: 'Fujifilm Prima T2',
    machineSerial: 'DEMO-PRIMA-T2-0002',
    requestType: 'Breakdown',
    priority: 'High',
    description:
      'Sample request: CR reader intermittently fails to complete the scan cycle during peak hours.',
    status: 'Scheduled',
    submittedAt: '2026-12-02',
  },
  {
    id: 'SR-1002',
    customerName: 'Priya Nair',
    hospitalName: 'CareFirst Diagnostic Centre',
    machineModel: 'Fujifilm Drypix Edge',
    machineSerial: 'DEMO-EDGE-0003',
    requestType: 'AMC Support',
    priority: 'Medium',
    description:
      'Sample request: scheduled AMC visit confirmation for the film room dry laser imager.',
    status: 'Under Review',
    submittedAt: '2026-12-06',
  },
  {
    id: 'SR-1003',
    customerName: 'Sneha Kulkarni',
    hospitalName: 'GreenLeaf Radiology',
    machineModel: 'Fujifilm Drypix Smart',
    machineSerial: 'DEMO-SMART-0004',
    requestType: 'PMS Visit',
    priority: 'Low',
    description:
      'Sample request: quarterly preventive maintenance visit preferred in the last week of December.',
    status: 'Submitted',
    submittedAt: '2026-12-09',
  },
  {
    id: 'SR-1004',
    customerName: 'Amit Deshmukh',
    hospitalName: 'Metro Imaging Clinic',
    machineModel: 'Fujifilm Prima T',
    machineSerial: 'DEMO-PRIMA-T-0001',
    requestType: 'Other',
    priority: 'Critical',
    description:
      'Sample request: operator training refresher needed after staff rotation in the radiology department.',
    status: 'Resolved',
    submittedAt: '2026-11-24',
  },
];

export const DEMO_ENQUIRIES: Enquiry[] = [
  {
    id: 'ENQ-201',
    name: 'Dr. Meera Joshi',
    email: 'meera.joshi@sample-clinic.example',
    phone: '+91 [00000 00101]',
    enquiryType: 'Product Sales',
    message:
      'Sample enquiry: looking for a CR system for a new radiology wing with 2 X-ray rooms.',
    submittedAt: '2026-12-08',
    status: 'New',
  },
  {
    id: 'ENQ-202',
    name: 'Karan Patel',
    email: 'karan.patel@sample-diagnostics.example',
    enquiryType: 'AMC',
    message:
      'Sample enquiry: requesting AMC quotation for two installed dry laser imagers.',
    submittedAt: '2026-12-05',
    status: 'Contacted',
  },
  {
    id: 'ENQ-203',
    name: 'Ananya Rao',
    email: 'ananya.rao@sample-hospital.example',
    enquiryType: 'PMS',
    message:
      'Sample enquiry: interested in a preventive maintenance plan before year-end audit.',
    submittedAt: '2026-11-30',
    status: 'Converted',
  },
  {
    id: 'ENQ-204',
    name: 'Farhan Qureshi',
    email: 'farhan.qureshi@sample-health.example',
    enquiryType: 'General Enquiry',
    message: 'Sample enquiry: asking about service coverage in tier-2 cities.',
    submittedAt: '2026-11-21',
    status: 'Closed',
  },
];

export const DEMO_CONTACT_MESSAGES: ContactMessage[] = [
  {
    id: 'MSG-301',
    name: 'Dr. Sanjay Verma',
    email: 'sanjay.verma@sample-hospital.example',
    subject: 'Service coverage enquiry',
    message:
      'Sample message: do you provide AMC coverage for CR systems outside major cities?',
    submittedAt: '2026-12-07',
    status: 'Unread',
  },
  {
    id: 'MSG-302',
    name: 'Nisha Gupta',
    email: 'nisha.gupta@sample-diagnostics.example',
    subject: 'Spare parts availability',
    message:
      'Sample message: requesting expected lead time for dry laser imager spare parts.',
    submittedAt: '2026-12-03',
    status: 'Read',
  },
  {
    id: 'MSG-303',
    name: 'Arjun Menon',
    email: 'arjun.menon@sample-radiology.example',
    subject: 'Demo visit request',
    message:
      'Sample message: would like to schedule an equipment demonstration for our team.',
    submittedAt: '2026-11-26',
    status: 'Replied',
  },
];

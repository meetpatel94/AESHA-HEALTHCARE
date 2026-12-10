/** Shared domain types for dashboards, mock data, and future backend integration. */

export type UserRole = 'customer' | 'admin';

export interface DemoUser {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  /** Demo-only hospital / organisation label. */
  organisation?: string;
}

/* ------------------------------------------------------------------ */
/* Customer portal data                                                */
/* ------------------------------------------------------------------ */

export type MachineServiceStatus =
  'Operational'
  | 'Under Service'
  | 'Maintenance Due'
  | 'Decommissioned';

export interface Machine {
  id: string;
  name: string;
  model: string;
  serialNumber: string;
  installationDate: string;
  serviceStatus: MachineServiceStatus;
  category: 'cr-systems' | 'dry-laser-imagers';
}

export type ContractType = 'AMC' | 'CMC';
export type ContractStatus = 'Active' | 'Expiring Soon' | 'Expired' | 'Draft';

export interface Contract {
  id: string;
  contractType: ContractType;
  machineModel: string;
  machineSerial: string;
  startDate: string;
  endDate: string;
  status: ContractStatus;
  customerName: string;
}

export type PmsStatus = 'Completed' | 'Scheduled' | 'In Progress' | 'Cancelled';

export interface PmsVisit {
  id: string;
  serviceDate: string;
  machine: string;
  serviceType: 'Preventive Maintenance' | 'Corrective Maintenance' | 'Installation Support';
  technician: string;
  status: PmsStatus;
  customerName: string;
}

export type ServiceRequestPriority = 'Low' | 'Medium' | 'High' | 'Critical';
export type ServiceRequestStatus =
  | 'Submitted'
  | 'Under Review'
  | 'Scheduled'
  | 'Resolved'
  | 'Closed';

export interface ServiceRequest {
  id: string;
  customerName: string;
  hospitalName: string;
  machineModel: string;
  machineSerial: string;
  requestType: 'Breakdown' | 'AMC Support' | 'CMC Support' | 'PMS Visit' | 'Installation' | 'Other';
  priority: ServiceRequestPriority;
  description: string;
  status: ServiceRequestStatus;
  submittedAt: string;
}

export interface Customer {
  id: string;
  name: string;
  email: string;
  phone: string;
  hospital: string;
  city: string;
  registeredAt: string;
  status: 'Active' | 'Inactive' | 'Pending';
}

export interface Enquiry {
  id: string;
  name: string;
  email: string;
  phone?: string;
  enquiryType: string;
  message: string;
  submittedAt: string;
  status: 'New' | 'Contacted' | 'Converted' | 'Closed';
}

export interface ContactMessage {
  id: string;
  name: string;
  email: string;
  subject: string;
  message: string;
  submittedAt: string;
  status: 'Unread' | 'Read' | 'Replied';
}

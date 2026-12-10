import React from 'react';
import {
  LayoutDashboard,
  User,
  MonitorSmartphone,
  FileSignature,
  CalendarCheck,
  Wrench,
  MailQuestion,
  LifeBuoy,
} from 'lucide-react';
import { DashboardShell, type DashboardNavItem } from '../components/dashboard/DashboardShell';

const USER_NAV: DashboardNavItem[] = [
  { label: 'Overview', to: '/user/dashboard', icon: <LayoutDashboard className="w-4.5 h-4.5" /> },
  { label: 'My Profile', to: '/user/profile', icon: <User className="w-4.5 h-4.5" /> },
  { label: 'My Machines', to: '/user/machines', icon: <MonitorSmartphone className="w-4.5 h-4.5" /> },
  { label: 'AMC / CMC Contracts', to: '/user/contracts', icon: <FileSignature className="w-4.5 h-4.5" /> },
  { label: 'PMS History', to: '/user/services', icon: <CalendarCheck className="w-4.5 h-4.5" /> },
  { label: 'Raise Service Request', to: '/user/service-request', icon: <Wrench className="w-4.5 h-4.5" /> },
  { label: 'My Enquiries', to: '/user/enquiries', icon: <MailQuestion className="w-4.5 h-4.5" /> },
  { label: 'Support', to: '/user/support', icon: <LifeBuoy className="w-4.5 h-4.5" /> },
];

export const UserDashboardLayout: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => (
  <DashboardShell
    role="customer"
    items={USER_NAV}
    contextLabel="Manage your machines, contracts, and service requests"
  >
    {children}
  </DashboardShell>
);

export default UserDashboardLayout;

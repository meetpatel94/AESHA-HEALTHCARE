import React from 'react';
import {
  LayoutDashboard,
  Users,
  Package,
  MonitorSmartphone,
  FileSignature,
  CalendarClock,
  MailQuestion,
  Inbox,
  IdCard,
  Globe,
  Settings,
} from 'lucide-react';
import { DashboardShell, type DashboardNavItem } from '../components/dashboard/DashboardShell';

const ADMIN_NAV: DashboardNavItem[] = [
  { label: 'Overview', to: '/admin/dashboard', icon: <LayoutDashboard className="w-4.5 h-4.5" /> },
  { label: 'Manage Customers', to: '/admin/customers', icon: <Users className="w-4.5 h-4.5" /> },
  { label: 'Manage Products', to: '/admin/products', icon: <Package className="w-4.5 h-4.5" /> },
  { label: 'Manage Machines', to: '/admin/machines', icon: <MonitorSmartphone className="w-4.5 h-4.5" /> },
  { label: 'AMC / CMC Contracts', to: '/admin/contracts', icon: <FileSignature className="w-4.5 h-4.5" /> },
  { label: 'PMS Requests', to: '/admin/service-requests', icon: <CalendarClock className="w-4.5 h-4.5" /> },
  { label: 'Service Enquiries', to: '/admin/enquiries', icon: <MailQuestion className="w-4.5 h-4.5" /> },
  { label: 'Contact Messages', to: '/admin/contact-messages', icon: <Inbox className="w-4.5 h-4.5" /> },
  { label: 'Director Profile', to: '/admin/director-profile', icon: <IdCard className="w-4.5 h-4.5" /> },
  { label: 'Website Content', to: '/admin/website-content', icon: <Globe className="w-4.5 h-4.5" /> },
  { label: 'Settings', to: '/admin/settings', icon: <Settings className="w-4.5 h-4.5" /> },
];

export const AdminDashboardLayout: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => (
  <DashboardShell
    role="admin"
    items={ADMIN_NAV}
    contextLabel="Enterprise operations console"
  >
    {children}
  </DashboardShell>
);

export default AdminDashboardLayout;

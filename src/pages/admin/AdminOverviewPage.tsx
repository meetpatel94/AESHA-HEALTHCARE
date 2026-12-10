import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, useReducedMotion } from 'framer-motion';
import {
  Users,
  MonitorSmartphone,
  FileSignature,
  CalendarClock,
  CheckCircle2,
  MailQuestion,
  ArrowUpRight,
} from 'lucide-react';
import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Legend,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import AdminDashboardLayout from '../../layouts/AdminDashboardLayout';
import { DashboardCard, StatCard } from '../../components/dashboard/DashboardCard';
import { PageHeader } from '../../components/dashboard/PageHeader';
import { DataTable, type DataTableColumn } from '../../components/dashboard/DataTable';
import { ContractStatusBadge } from '../../components/ContractStatusBadge';
import {
  DEMO_CUSTOMERS,
  DEMO_ENQUIRIES,
  DEMO_SERVICE_REQUESTS,
} from '../../data/mock/dashboardData';
import {
  CONTRACTS_BY_TYPE,
  ENQUIRY_SOURCES,
  SERVICE_REQUEST_TREND,
} from '../../data/mock/chartData';
import type { Customer, Enquiry, ServiceRequest } from '../../types';
import { usePageMeta } from '../../hooks/usePageMeta';
import { EASE_PREMIUM } from '../../components/MotionPrimitives';

const PIE_COLORS = ['#087FC4', '#0B2345', '#69C4F8', '#94A3B8'];

const tooltipStyle = {
  contentStyle: {
    borderRadius: 10,
    border: '1px solid #E2E8F0',
    boxShadow: '0 10px 30px rgba(11,35,69,0.12)',
    fontSize: 13,
    color: '#172B4D',
  },
  labelStyle: { color: '#0B2345', fontWeight: 700 },
};

const ChartCard: React.FC<{
  title: string;
  subtitle?: string;
  delay?: number;
  children: React.ReactNode;
  height?: number;
}> = ({ title, subtitle, delay = 0, children, height = 260 }) => (
  <DashboardCard className="p-5 sm:p-6" delay={delay}>
    <div className="mb-4">
      <h2 className="text-[16.5px] font-extrabold text-[#0B2345]">{title}</h2>
      {subtitle && <p className="text-[12.5px] text-[#64748B] mt-0.5">{subtitle}</p>}
    </div>
    <motion.div
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.55, delay: delay + 0.1, ease: EASE_PREMIUM }}
      style={{ height }}
      className="w-full"
    >
      {children}
    </motion.div>
  </DashboardCard>
);

export const AdminOverviewPage: React.FC = () => {
  usePageMeta({ title: 'Admin Dashboard', description: 'Aesha Health Care admin console overview.' });
  const [range, setRange] = useState('7m');
  const prefersReducedMotion = useReducedMotion();
  const chartAnim = !prefersReducedMotion;

  const customerColumns: DataTableColumn<Customer>[] = [
    {
      key: 'name',
      header: 'Customer',
      render: (c) => (
        <div>
          <p className="font-bold text-[#0B2345]">{c.name}</p>
          <p className="text-[12.5px] text-[#64748B]">{c.hospital}</p>
        </div>
      ),
    },
    { key: 'city', header: 'City', render: (c) => c.city },
    { key: 'date', header: 'Registered', render: (c) => c.registeredAt },
    { key: 'status', header: 'Status', render: (c) => <ContractStatusBadge status={c.status} /> },
  ];

  const requestColumns: DataTableColumn<ServiceRequest>[] = [
    {
      key: 'id',
      header: 'Request',
      render: (r) => (
        <div>
          <p className="font-bold text-[#0B2345] font-mono">{r.id}</p>
          <p className="text-[12.5px] text-[#64748B]">{r.hospitalName}</p>
        </div>
      ),
    },
    { key: 'type', header: 'Type', render: (r) => r.requestType },
    { key: 'priority', header: 'Priority', render: (r) => <ContractStatusBadge status={r.priority} /> },
    { key: 'status', header: 'Status', render: (r) => <ContractStatusBadge status={r.status} /> },
  ];

  const enquiryColumns: DataTableColumn<Enquiry>[] = [
    {
      key: 'name',
      header: 'Enquirer',
      render: (e) => (
        <div>
          <p className="font-bold text-[#0B2345]">{e.name}</p>
          <p className="text-[12.5px] text-[#64748B]">{e.email}</p>
        </div>
      ),
    },
    { key: 'type', header: 'Type', render: (e) => e.enquiryType },
    { key: 'date', header: 'Date', render: (e) => e.submittedAt },
    { key: 'status', header: 'Status', render: (e) => <ContractStatusBadge status={e.status} /> },
  ];

  return (
    <AdminDashboardLayout>
      <PageHeader
        title="Operations Overview"
        subtitle="Customers, machines, contracts, and service activity across Aesha Health Care."
        actions={
          <div className="flex items-center gap-2">
            {[
              { id: '30d', label: '30d' },
              { id: '3m', label: '3m' },
              { id: '7m', label: '7m' },
            ].map((r) => (
              <button
                key={r.id}
                type="button"
                onClick={() => setRange(r.id)}
                className={`px-3.5 py-2 rounded-lg text-[13px] font-bold transition-all cursor-pointer ${
                  range === r.id
                    ? 'bg-[#0B2345] text-white'
                    : 'bg-white border border-slate-200 text-[#64748B] hover:border-[#087FC4] hover:text-[#087FC4]'
                }`}
              >
                {r.label}
              </button>
            ))}
          </div>
        }
      />

      {/* KPI grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4 mb-6">
        <StatCard label="Total Customers" value={248} hint="+6 this month" icon={<Users className="w-5 h-5" />} accent="blue" delay={0.02} />
        <StatCard label="Registered Machines" value={412} hint="CR & dry laser fleet" icon={<MonitorSmartphone className="w-5 h-5" />} accent="navy" delay={0.06} />
        <StatCard label="Active AMC / CMC" value={87} hint="Contracts in force" icon={<FileSignature className="w-5 h-5" />} accent="emerald" delay={0.1} />
        <StatCard label="Pending PMS Requests" value={14} hint="Awaiting scheduling" icon={<CalendarClock className="w-5 h-5" />} accent="amber" delay={0.14} />
        <StatCard label="Completed Services" value={306} hint="Requests resolved" icon={<CheckCircle2 className="w-5 h-5" />} accent="emerald" delay={0.18} />
        <StatCard label="New Enquiries" value={32} hint="Last 30 days" icon={<MailQuestion className="w-5 h-5" />} accent="violet" delay={0.22} />
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6 mb-6">
        <div className="xl:col-span-2">
          <ChartCard
            title="Service Requests — Submitted vs Resolved"
            subtitle="Monthly trend across the support desk"
            delay={0.06}
            height={280}
          >
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={SERVICE_REQUEST_TREND} margin={{ top: 6, right: 8, left: -18, bottom: 0 }}>
                <defs>
                  <linearGradient id="gradRequests" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#087FC4" stopOpacity={0.35} />
                    <stop offset="95%" stopColor="#087FC4" stopOpacity={0.02} />
                  </linearGradient>
                  <linearGradient id="gradResolved" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#0B2345" stopOpacity={0.25} />
                    <stop offset="95%" stopColor="#0B2345" stopOpacity={0.02} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" vertical={false} />
                <XAxis dataKey="month" tick={{ fontSize: 12, fill: '#64748B' }} tickLine={false} axisLine={false} />
                <YAxis tick={{ fontSize: 12, fill: '#64748B' }} tickLine={false} axisLine={false} />
                <Tooltip {...tooltipStyle} />
                <Legend wrapperStyle={{ fontSize: 12.5 }} />
                <Area
                  type="monotone"
                  dataKey="requests"
                  name="Submitted"
                  stroke="#087FC4"
                  strokeWidth={2.5}
                  fill="url(#gradRequests)"
                  animationDuration={900}
                  isAnimationActive={chartAnim}
                />
                <Area
                  type="monotone"
                  dataKey="resolved"
                  name="Resolved"
                  stroke="#0B2345"
                  strokeWidth={2.5}
                  fill="url(#gradResolved)"
                  animationDuration={900}
                  animationBegin={150}
                  isAnimationActive={chartAnim}
                />
              </AreaChart>
            </ResponsiveContainer>
          </ChartCard>
        </div>

        <ChartCard title="Contracts by Type" subtitle="Active service agreements" delay={0.12} height={280}>
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={CONTRACTS_BY_TYPE} margin={{ top: 6, right: 8, left: -22, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" vertical={false} />
              <XAxis dataKey="type" tick={{ fontSize: 12, fill: '#64748B' }} tickLine={false} axisLine={false} />
              <YAxis tick={{ fontSize: 12, fill: '#64748B' }} tickLine={false} axisLine={false} />
              <Tooltip {...tooltipStyle} cursor={{ fill: 'rgba(8,127,196,0.06)' }} />
              <Bar dataKey="count" name="Contracts" radius={[6, 6, 0, 0]} animationDuration={850}
                isAnimationActive={chartAnim}>
                {CONTRACTS_BY_TYPE.map((entry, index) => (
                  <Cell key={entry.type} fill={PIE_COLORS[index % PIE_COLORS.length]} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </ChartCard>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6 mb-6">
        <ChartCard title="Enquiry Channels" subtitle="Where new enquiries originate" delay={0.08} height={250}>
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={ENQUIRY_SOURCES}
                dataKey="value"
                nameKey="name"
                innerRadius={52}
                outerRadius={82}
                paddingAngle={3}
                animationDuration={900}
                isAnimationActive={chartAnim}
              >
                {ENQUIRY_SOURCES.map((entry, index) => (
                  <Cell key={entry.name} fill={PIE_COLORS[index % PIE_COLORS.length]} />
                ))}
              </Pie>
              <Tooltip {...tooltipStyle} />
              <Legend wrapperStyle={{ fontSize: 12 }} />
            </PieChart>
          </ResponsiveContainer>
        </ChartCard>

        <div className="xl:col-span-2">
          <DashboardCard className="p-5 sm:p-6 h-full" delay={0.14}>
            <div className="flex items-center justify-between gap-3 mb-4">
              <div>
                <h2 className="text-[16.5px] font-extrabold text-[#0B2345]">
                  Recent Customer Registrations
                </h2>
                <p className="text-[12.5px] text-[#64748B] mt-0.5">
                  Latest accounts added to the portal
                </p>
              </div>
              <Link
                to="/admin/customers"
                className="inline-flex items-center gap-1 text-[13px] font-bold text-[#087FC4] hover:text-[#0B2345] transition-colors"
              >
                Manage
                <ArrowUpRight className="w-3.5 h-3.5" />
              </Link>
            </div>
            <DataTable
              columns={customerColumns}
              rows={[...DEMO_CUSTOMERS].sort((a, b) => b.registeredAt.localeCompare(a.registeredAt)).slice(0, 4)}
              rowKey={(c) => c.id}
              caption="Recent customer registrations"
              rowDelayStep={0.05}
            />
          </DashboardCard>
        </div>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
        <DashboardCard className="p-5 sm:p-6" delay={0.1}>
          <div className="flex items-center justify-between gap-3 mb-4">
            <div>
              <h2 className="text-[16.5px] font-extrabold text-[#0B2345]">
                Recent Service Requests
              </h2>
              <p className="text-[12.5px] text-[#64748B] mt-0.5">
                PMS & breakdown queue
              </p>
            </div>
            <Link
              to="/admin/service-requests"
              className="inline-flex items-center gap-1 text-[13px] font-bold text-[#087FC4] hover:text-[#0B2345] transition-colors"
            >
              View all
              <ArrowUpRight className="w-3.5 h-3.5" />
            </Link>
          </div>
          <DataTable
            columns={requestColumns}
            rows={DEMO_SERVICE_REQUESTS.slice(0, 4)}
            rowKey={(r) => r.id}
            caption="Recent service requests"
            rowDelayStep={0.05}
          />
        </DashboardCard>

        <DashboardCard className="p-5 sm:p-6" delay={0.16}>
          <div className="flex items-center justify-between gap-3 mb-4">
            <div>
              <h2 className="text-[16.5px] font-extrabold text-[#0B2345]">
                Recent Enquiries
              </h2>
              <p className="text-[12.5px] text-[#64748B] mt-0.5">
                Website form submissions
              </p>
            </div>
            <Link
              to="/admin/enquiries"
              className="inline-flex items-center gap-1 text-[13px] font-bold text-[#087FC4] hover:text-[#0B2345] transition-colors"
            >
              View all
              <ArrowUpRight className="w-3.5 h-3.5" />
            </Link>
          </div>
          <DataTable
            columns={enquiryColumns}
            rows={DEMO_ENQUIRIES.slice(0, 4)}
            rowKey={(e) => e.id}
            caption="Recent enquiries"
            rowDelayStep={0.05}
          />
        </DashboardCard>
      </div>
    </AdminDashboardLayout>
  );
};

export default AdminOverviewPage;

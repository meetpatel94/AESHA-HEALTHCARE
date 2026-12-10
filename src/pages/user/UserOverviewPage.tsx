import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  MonitorSmartphone,
  FileSignature,
  Wrench,
  CalendarCheck,
  ArrowRight,
  Sparkles,
} from 'lucide-react';
import UserDashboardLayout from '../../layouts/UserDashboardLayout';
import { DashboardCard, StatCard } from '../../components/dashboard/DashboardCard';
import { PageHeader } from '../../components/dashboard/PageHeader';
import { ContractStatusBadge } from '../../components/ContractStatusBadge';
import { useAuth } from '../../context/AuthContext';
import {
  DEMO_CONTRACTS,
  DEMO_PMS_HISTORY,
  DEMO_SERVICE_REQUESTS,
} from '../../data/mock/dashboardData';
import { usePageMeta } from '../../hooks/usePageMeta';
import { EASE_PREMIUM } from '../../components/MotionPrimitives';

const QUICK_LINKS = [
  {
    to: '/user/machines',
    label: 'My Machines',
    text: 'View installed equipment & service status',
    icon: MonitorSmartphone,
  },
  {
    to: '/user/contracts',
    label: 'AMC / CMC',
    text: 'Track contract validity & renewals',
    icon: FileSignature,
  },
  {
    to: '/user/service-request',
    label: 'Raise Request',
    text: 'Log a breakdown or service visit',
    icon: Wrench,
  },
  {
    to: '/user/services',
    label: 'PMS History',
    text: 'Preventive maintenance records',
    icon: CalendarCheck,
  },
];

export const UserOverviewPage: React.FC = () => {
  const { user } = useAuth();
  usePageMeta({ title: 'Customer Dashboard', description: 'Aesha Health Care customer portal overview.' });

  const pendingRequests = DEMO_SERVICE_REQUESTS.filter(
    (r) => r.status !== 'Resolved' && r.status !== 'Closed'
  ).length;
  const activeContracts = DEMO_CONTRACTS.filter((c) => c.status === 'Active').length;
  const completedPms = DEMO_PMS_HISTORY.filter((p) => p.status === 'Completed').length;

  return (
    <UserDashboardLayout>
      <PageHeader
        title={`Welcome back, ${user?.name ?? 'there'} 👋`}
        subtitle="Here is a snapshot of your registered machines, contracts, and service activity."
        actions={
          <Link
            to="/user/service-request"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#0B2345] hover:bg-[#087FC4] text-white text-[14px] font-bold transition-colors"
          >
            <Wrench className="w-4 h-4" />
            Raise Service Request
          </Link>
        }
      />

      {/* KPI grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4 mb-6">
        <StatCard
          label="Registered Machines"
          value={6}
          hint="Across CR & dry laser systems"
          icon={<MonitorSmartphone className="w-5 h-5" />}
          accent="blue"
          delay={0.02}
        />
        <StatCard
          label="Active Contracts"
          value={activeContracts}
          hint="AMC & CMC policies running"
          icon={<FileSignature className="w-5 h-5" />}
          accent="navy"
          delay={0.08}
        />
        <StatCard
          label="Pending Requests"
          value={pendingRequests}
          hint="Awaiting scheduling / review"
          icon={<Wrench className="w-5 h-5" />}
          accent="amber"
          delay={0.14}
        />
        <StatCard
          label="Completed PMS Visits"
          value={completedPms}
          hint="Preventive maintenance done"
          icon={<CalendarCheck className="w-5 h-5" />}
          accent="emerald"
          delay={0.2}
        />
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
        {/* Quick actions */}
        <div className="xl:col-span-2">
          <DashboardCard className="p-5 sm:p-6" delay={0.1}>
            <div className="flex items-center justify-between gap-3 mb-5">
              <h2 className="text-lg font-extrabold text-[#0B2345]">
                Quick Access
              </h2>
              <span className="text-[11.5px] font-bold uppercase tracking-wider text-[#64748B]">
                Customer Portal
              </span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {QUICK_LINKS.map((link, i) => {
                const Icon = link.icon;
                return (
                  <motion.div
                    key={link.to}
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.4, delay: 0.15 + i * 0.06, ease: EASE_PREMIUM }}
                  >
                    <Link
                      to={link.to}
                      className="group flex items-start gap-3.5 p-4 rounded-lg border border-slate-200 hover:border-[#087FC4]/50 hover:bg-[#F8FBFE] transition-all h-full"
                    >
                      <div className="shrink-0 w-10 h-10 rounded-lg bg-[#EAF5FC] text-[#087FC4] flex items-center justify-center group-hover:bg-[#087FC4] group-hover:text-white transition-colors">
                        <Icon className="w-5 h-5" />
                      </div>
                      <div className="min-w-0 flex-1">
                        <p className="text-[14.5px] font-bold text-[#0B2345] flex items-center gap-1.5">
                          {link.label}
                          <ArrowRight className="w-3.5 h-3.5 opacity-0 -translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 transition-all text-[#087FC4]" />
                        </p>
                        <p className="mt-0.5 text-[13px] text-[#64748B]">
                          {link.text}
                        </p>
                      </div>
                    </Link>
                  </motion.div>
                );
              })}
            </div>
          </DashboardCard>

          {/* Recent service requests */}
          <DashboardCard className="p-5 sm:p-6 mt-6" delay={0.2}>
            <div className="flex items-center justify-between gap-3 mb-4">
              <h2 className="text-lg font-extrabold text-[#0B2345]">
                Recent Service Requests
              </h2>
              <Link
                to="/user/service-request"
                className="text-[13px] font-bold text-[#087FC4] hover:text-[#0B2345] transition-colors"
              >
                View all
              </Link>
            </div>
            <ul className="space-y-3">
              {DEMO_SERVICE_REQUESTS.slice(0, 3).map((req, i) => (
                <motion.li
                  key={req.id}
                  initial={{ opacity: 0, x: -8 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.38, delay: 0.25 + i * 0.07, ease: EASE_PREMIUM }}
                  className="flex items-center justify-between gap-3 px-4 py-3 rounded-lg bg-[#F8FBFE] border border-slate-200/80"
                >
                  <div className="min-w-0">
                    <p className="text-[13.5px] font-bold text-[#0B2345] truncate">
                      {req.id} — {req.requestType}
                    </p>
                    <p className="text-[12.5px] text-[#64748B] truncate mt-0.5">
                      {req.machineModel} · {req.submittedAt}
                    </p>
                  </div>
                  <ContractStatusBadge status={req.status} />
                </motion.li>
              ))}
            </ul>
          </DashboardCard>
        </div>

        {/* Profile completeness / tips */}
        <div className="space-y-6">
          <DashboardCard className="p-5 sm:p-6" delay={0.24}>
            <div className="flex items-center gap-2.5 mb-4">
              <div className="w-9 h-9 rounded-lg bg-[#0B2345] text-[#69C4F8] flex items-center justify-center">
                <Sparkles className="w-4.5 h-4.5" />
              </div>
              <h2 className="text-[16.5px] font-extrabold text-[#0B2345]">
                Portal Tips
              </h2>
            </div>
            <ul className="space-y-3.5 text-[13.5px] text-[#64748B] leading-relaxed">
              <li className="flex gap-2.5">
                <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-[#087FC4] shrink-0" />
                Keep machine serial numbers handy when raising a service request
                for faster scheduling.
              </li>
              <li className="flex gap-2.5">
                <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-[#087FC4] shrink-0" />
                Check AMC / CMC expiry dates under Contracts to plan renewals
                ahead of time.
              </li>
              <li className="flex gap-2.5">
                <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-[#087FC4] shrink-0" />
                PMS history documents every completed preventive visit for your
                clinical records.
              </li>
            </ul>
            <div className="mt-5 pt-4 border-t border-slate-100">
              <p className="text-[12px] text-slate-400">
                Sample demo data — replaced by live records once the backend is
                connected.
              </p>
            </div>
          </DashboardCard>

          <DashboardCard className="p-5 sm:p-6 bg-[#0B2345] border-[#0B2345]" delay={0.3}>
            <h2 className="text-[16.5px] font-extrabold text-white">
              Need urgent assistance?
            </h2>
            <p className="mt-2 text-[13.5px] text-slate-300 leading-relaxed">
              For critical breakdowns, reach the service desk directly and then
              log a request here for tracking.
            </p>
            <Link
              to="/user/support"
              className="mt-4 inline-flex items-center justify-center gap-2 w-full px-4 py-2.5 rounded-lg bg-[#087FC4] hover:bg-[#06659D] text-white text-[14px] font-bold transition-colors"
            >
              Open Support Centre
              <ArrowRight className="w-4 h-4" />
            </Link>
          </DashboardCard>
        </div>
      </div>
    </UserDashboardLayout>
  );
};

export default UserOverviewPage;

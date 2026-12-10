import React, { useMemo, useState } from 'react';
import { CalendarCheck, Search } from 'lucide-react';
import UserDashboardLayout from '../../layouts/UserDashboardLayout';
import { DashboardCard } from '../../components/dashboard/DashboardCard';
import { PageHeader } from '../../components/dashboard/PageHeader';
import { DataTable, type DataTableColumn } from '../../components/dashboard/DataTable';
import { EmptyState } from '../../components/dashboard/EmptyState';
import { ContractStatusBadge } from '../../components/ContractStatusBadge';
import { DEMO_PMS_HISTORY } from '../../data/mock/dashboardData';
import type { PmsVisit } from '../../types';
import { usePageMeta } from '../../hooks/usePageMeta';

export const UserPmsHistoryPage: React.FC = () => {
  usePageMeta({ title: 'PMS History', description: 'Preventive maintenance visits — Aesha Health Care portal.' });
  const [query, setQuery] = useState('');

  const rows = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return DEMO_PMS_HISTORY;
    return DEMO_PMS_HISTORY.filter(
      (v) =>
        v.machine.toLowerCase().includes(q) ||
        v.serviceType.toLowerCase().includes(q) ||
        v.status.toLowerCase().includes(q)
    );
  }, [query]);

  const columns: DataTableColumn<PmsVisit>[] = [
    {
      key: 'date',
      header: 'Service Date',
      render: (v) => <span className="font-semibold text-[#0B2345]">{v.serviceDate}</span>,
    },
    {
      key: 'machine',
      header: 'Machine',
      render: (v) => <span className="text-[13.5px]">{v.machine}</span>,
    },
    { key: 'type', header: 'Service Type', render: (v) => v.serviceType },
    { key: 'technician', header: 'Technician', render: (v) => <span className="text-[#64748B]">{v.technician}</span> },
    { key: 'status', header: 'Status', render: (v) => <ContractStatusBadge status={v.status} /> },
  ];

  return (
    <UserDashboardLayout>
      <PageHeader
        title="PMS History"
        subtitle="Complete record of preventive maintenance visits for your equipment."
        actions={
          <div className="relative">
            <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-[#64748B]" />
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search visits…"
              aria-label="Search PMS visits"
              className="pl-9 pr-4 py-2.5 w-full sm:w-64 rounded-lg border border-slate-300 bg-white text-[14px] focus:border-[#087FC4] focus:ring-2 focus:ring-[#087FC4]/20 outline-none transition-all"
            />
          </div>
        }
      />

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6">
        {[
          { label: 'Total Visits', value: DEMO_PMS_HISTORY.length },
          {
            label: 'Completed',
            value: DEMO_PMS_HISTORY.filter((v) => v.status === 'Completed').length,
          },
          {
            label: 'Upcoming',
            value: DEMO_PMS_HISTORY.filter(
              (v) => v.status === 'Scheduled' || v.status === 'In Progress'
            ).length,
          },
        ].map((s, i) => (
          <DashboardCard key={s.label} className="p-4.5 px-5" delay={0.04 * i}>
            <p className="text-[11.5px] font-bold uppercase tracking-wider text-[#64748B]">
              {s.label}
            </p>
            <p className="mt-1 text-2xl font-extrabold text-[#0B2345]">{s.value}</p>
          </DashboardCard>
        ))}
      </div>

      <DashboardCard className="p-5 sm:p-6" delay={0.16}>
        <DataTable
          columns={columns}
          rows={rows}
          rowKey={(v) => v.id}
          caption="PMS visit history"
          emptyState={
            <EmptyState
              icon={<CalendarCheck className="w-6 h-6" />}
              title="No visits found"
              message="No preventive maintenance visits match your search."
            />
          }
        />
      </DashboardCard>
    </UserDashboardLayout>
  );
};

export default UserPmsHistoryPage;

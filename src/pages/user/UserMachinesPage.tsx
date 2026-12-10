import React, { useMemo, useState } from 'react';
import { MonitorSmartphone, Search } from 'lucide-react';
import UserDashboardLayout from '../../layouts/UserDashboardLayout';
import { DashboardCard } from '../../components/dashboard/DashboardCard';
import { PageHeader } from '../../components/dashboard/PageHeader';
import { DataTable, type DataTableColumn } from '../../components/dashboard/DataTable';
import { EmptyState } from '../../components/dashboard/EmptyState';
import { ContractStatusBadge } from '../../components/ContractStatusBadge';
import { DEMO_MACHINES } from '../../data/mock/dashboardData';
import type { Machine } from '../../types';
import { usePageMeta } from '../../hooks/usePageMeta';

export const UserMachinesPage: React.FC = () => {
  usePageMeta({ title: 'My Machines', description: 'Registered machines — Aesha Health Care portal.' });
  const [query, setQuery] = useState('');

  const rows = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return DEMO_MACHINES;
    return DEMO_MACHINES.filter(
      (m) =>
        m.name.toLowerCase().includes(q) ||
        m.model.toLowerCase().includes(q) ||
        m.serialNumber.toLowerCase().includes(q)
    );
  }, [query]);

  const columns: DataTableColumn<Machine>[] = [
    {
      key: 'name',
      header: 'Machine',
      render: (m) => (
        <div>
          <p className="font-bold text-[#0B2345]">{m.name}</p>
          <p className="text-[12.5px] text-[#64748B] mt-0.5">{m.model}</p>
        </div>
      ),
    },
    { key: 'model', header: 'Model', render: (m) => <span className="font-semibold">{m.model}</span> },
    {
      key: 'serial',
      header: 'Serial Number',
      render: (m) => (
        <span className="font-mono text-[12.5px] bg-slate-100 px-2 py-1 rounded">
          {m.serialNumber}
        </span>
      ),
    },
    { key: 'installed', header: 'Installation Date', render: (m) => m.installationDate },
    {
      key: 'status',
      header: 'Service Status',
      render: (m) => <ContractStatusBadge status={m.serviceStatus} />,
    },
  ];

  return (
    <UserDashboardLayout>
      <PageHeader
        title="My Machines"
        subtitle="All imaging equipment registered under your account."
        actions={
          <div className="relative">
            <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-[#64748B]" />
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search machines…"
              aria-label="Search machines"
              className="pl-9 pr-4 py-2.5 w-full sm:w-64 rounded-lg border border-slate-300 bg-white text-[14px] focus:border-[#087FC4] focus:ring-2 focus:ring-[#087FC4]/20 outline-none transition-all"
            />
          </div>
        }
      />

      <DashboardCard className="p-5 sm:p-6" delay={0.05}>
        <div className="flex items-center justify-between gap-3 mb-4">
          <h2 className="text-lg font-extrabold text-[#0B2345]">
            Registered Equipment{' '}
            <span className="text-[#64748B] font-bold text-sm">({rows.length})</span>
          </h2>
          <span className="text-[11.5px] font-bold uppercase tracking-wider text-[#64748B]">
            Sample data
          </span>
        </div>
        <DataTable
          columns={columns}
          rows={rows}
          rowKey={(m) => m.id}
          caption="Registered machines"
          emptyState={
            <EmptyState
              icon={<MonitorSmartphone className="w-6 h-6" />}
              title="No machines match your search"
              message="Try a different model name or serial number."
            />
          }
        />
      </DashboardCard>
    </UserDashboardLayout>
  );
};

export default UserMachinesPage;

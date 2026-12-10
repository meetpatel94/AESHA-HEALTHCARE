import React, { useMemo, useState } from 'react';
import { FileSignature } from 'lucide-react';
import UserDashboardLayout from '../../layouts/UserDashboardLayout';
import { DashboardCard } from '../../components/dashboard/DashboardCard';
import { PageHeader } from '../../components/dashboard/PageHeader';
import { DataTable, type DataTableColumn } from '../../components/dashboard/DataTable';
import { EmptyState } from '../../components/dashboard/EmptyState';
import {
  ContractStatusBadge,
  ContractTypeBadge,
} from '../../components/ContractStatusBadge';
import { DEMO_CONTRACTS } from '../../data/mock/dashboardData';
import type { Contract, ContractStatus } from '../../types';
import { usePageMeta } from '../../hooks/usePageMeta';

const FILTERS: Array<{ label: string; value: ContractStatus | 'all' }> = [
  { label: 'All', value: 'all' },
  { label: 'Active', value: 'Active' },
  { label: 'Expiring Soon', value: 'Expiring Soon' },
  { label: 'Expired', value: 'Expired' },
  { label: 'Draft', value: 'Draft' },
];

export const UserContractsPage: React.FC = () => {
  usePageMeta({ title: 'AMC / CMC Contracts', description: 'Service contracts — Aesha Health Care portal.' });
  const [filter, setFilter] = useState<ContractStatus | 'all'>('all');

  const rows = useMemo(
    () =>
      filter === 'all'
        ? DEMO_CONTRACTS
        : DEMO_CONTRACTS.filter((c) => c.status === filter),
    [filter]
  );

  const columns: DataTableColumn<Contract>[] = [
    {
      key: 'type',
      header: 'Contract',
      render: (c) => (
        <div className="flex items-center gap-2.5">
          <ContractTypeBadge type={c.contractType} />
          <span className="font-mono text-[12px] text-[#64748B]">{c.id}</span>
        </div>
      ),
    },
    {
      key: 'machine',
      header: 'Machine Model',
      render: (c) => (
        <div>
          <p className="font-semibold text-[#0B2345]">{c.machineModel}</p>
          <p className="text-[12px] text-[#64748B] font-mono mt-0.5">
            {c.machineSerial}
          </p>
        </div>
      ),
    },
    { key: 'start', header: 'Start Date', render: (c) => c.startDate },
    { key: 'end', header: 'End Date', render: (c) => <span className="font-semibold">{c.endDate}</span> },
    { key: 'status', header: 'Status', render: (c) => <ContractStatusBadge status={c.status} /> },
  ];

  return (
    <UserDashboardLayout>
      <PageHeader
        title="AMC / CMC Contracts"
        subtitle="Track validity, renewal windows, and coverage for your equipment."
      />

      {/* Filter chips */}
      <div className="flex flex-wrap gap-2 mb-5">
        {FILTERS.map((f) => (
          <button
            key={f.value}
            type="button"
            onClick={() => setFilter(f.value)}
            className={`px-4 py-2 rounded-full text-[13px] font-bold transition-all cursor-pointer ${
              filter === f.value
                ? 'bg-[#0B2345] text-white shadow-[0_6px_16px_rgba(11,35,69,0.2)]'
                : 'bg-white border border-slate-200 text-[#64748B] hover:border-[#087FC4] hover:text-[#087FC4]'
            }`}
          >
            {f.label}
          </button>
        ))}
      </div>

      <DashboardCard className="p-5 sm:p-6" delay={0.05}>
        <DataTable
          columns={columns}
          rows={rows}
          rowKey={(c) => c.id}
          caption="AMC and CMC contracts"
          emptyState={
            <EmptyState
              icon={<FileSignature className="w-6 h-6" />}
              title="No contracts in this category"
              message="Contracts matching the selected status will appear here."
            />
          }
        />
      </DashboardCard>
    </UserDashboardLayout>
  );
};

export default UserContractsPage;

import React from 'react';
import { Link } from 'react-router-dom';
import { MailQuestion, ArrowRight } from 'lucide-react';
import UserDashboardLayout from '../../layouts/UserDashboardLayout';
import { DashboardCard } from '../../components/dashboard/DashboardCard';
import { PageHeader } from '../../components/dashboard/PageHeader';
import { DataTable, type DataTableColumn } from '../../components/dashboard/DataTable';
import { EmptyState } from '../../components/dashboard/EmptyState';
import { ContractStatusBadge } from '../../components/ContractStatusBadge';
import { DEMO_ENQUIRIES } from '../../data/mock/dashboardData';
import { useAuth } from '../../context/AuthContext';
import type { Enquiry } from '../../types';
import { usePageMeta } from '../../hooks/usePageMeta';

export const UserEnquiriesPage: React.FC = () => {
  const { user } = useAuth();
  usePageMeta({ title: 'My Enquiries', description: 'Your product & service enquiries — Aesha Health Care portal.' });

  // Demo: only enquiries raised with the signed-in account are shown.
  const rows = DEMO_ENQUIRIES.filter(
    (e) => e.email.toLowerCase() === (user?.email ?? '').toLowerCase()
  );

  const columns: DataTableColumn<Enquiry>[] = [
    {
      key: 'type',
      header: 'Enquiry',
      render: (e) => (
        <div>
          <p className="font-bold text-[#0B2345]">{e.enquiryType}</p>
          <p className="text-[12.5px] text-[#64748B] font-mono mt-0.5">{e.id}</p>
        </div>
      ),
    },
    {
      key: 'message',
      header: 'Message',
      render: (e) => <p className="max-w-md text-[13px] text-[#64748B]">{e.message}</p>,
    },
    { key: 'date', header: 'Submitted', render: (e) => e.submittedAt },
    { key: 'status', header: 'Status', render: (e) => <ContractStatusBadge status={e.status} /> },
  ];

  return (
    <UserDashboardLayout>
      <PageHeader
        title="My Enquiries"
        subtitle="Track the product and service enquiries you have raised with us."
        actions={
          <Link
            to="/contact"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#0B2345] hover:bg-[#087FC4] text-white text-[14px] font-bold transition-colors"
          >
            New Enquiry
            <ArrowRight className="w-4 h-4" />
          </Link>
        }
      />

      <DashboardCard className="p-5 sm:p-6" delay={0.05}>
        <DataTable
          columns={columns}
          rows={rows}
          rowKey={(e) => e.id}
          caption="My enquiries"
          emptyState={
            <EmptyState
              icon={<MailQuestion className="w-6 h-6" />}
              title="No enquiries yet"
              message="Enquiries you submit through the website will appear here with their current status."
              action={
                <Link
                  to="/contact"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#087FC4] hover:bg-[#06659D] text-white text-[14px] font-bold transition-colors"
                >
                  Raise an Enquiry
                  <ArrowRight className="w-4 h-4" />
                </Link>
              }
            />
          }
        />
      </DashboardCard>
    </UserDashboardLayout>
  );
};

export default UserEnquiriesPage;

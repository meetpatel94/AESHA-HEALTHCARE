import React, { useState } from 'react';
import { Wrench, Inbox } from 'lucide-react';
import UserDashboardLayout from '../../layouts/UserDashboardLayout';
import { DashboardCard } from '../../components/dashboard/DashboardCard';
import { PageHeader } from '../../components/dashboard/PageHeader';
import { ServiceRequestForm } from '../../components/ServiceRequestForm';
import { EmptyState } from '../../components/dashboard/EmptyState';
import { ContractStatusBadge } from '../../components/ContractStatusBadge';
import { useAuth } from '../../context/AuthContext';
import { DEMO_SERVICE_REQUESTS } from '../../data/mock/dashboardData';
import type { ServiceRequest } from '../../types';
import { usePageMeta } from '../../hooks/usePageMeta';
import { motion } from 'framer-motion';
import { EASE_PREMIUM } from '../../components/MotionPrimitives';

export const UserServiceRequestPage: React.FC = () => {
  const { user } = useAuth();
  usePageMeta({ title: 'Raise Service Request', description: 'Raise a service request — Aesha Health Care portal.' });

  const [myRequests, setMyRequests] = useState<ServiceRequest[]>([]);

  return (
    <UserDashboardLayout>
      <PageHeader
        title="Raise Service Request"
        subtitle="Log a breakdown, AMC/CMC support query, or PMS visit request. Our team reviews each submission."
      />

      <div className="grid grid-cols-1 xl:grid-cols-5 gap-6">
        <div className="xl:col-span-3">
          <ServiceRequestForm
            defaults={{
              customerName: user?.name ?? '',
              hospitalName: user?.organisation ?? '',
            }}
            onSubmit={(req) => setMyRequests((prev) => [req, ...prev])}
          />
        </div>

        <div className="xl:col-span-2 space-y-6">
          <DashboardCard className="p-5 sm:p-6" delay={0.08}>
            <h2 className="text-lg font-extrabold text-[#0B2345] mb-1 flex items-center gap-2">
              <Wrench className="w-4.5 h-4.5 text-[#087FC4]" />
              Requests raised this session
            </h2>
            <p className="text-[12.5px] text-[#64748B] mb-4">
              Demo state — refresh clears this list.
            </p>

            {myRequests.length === 0 ? (
              <EmptyState
                icon={<Inbox className="w-6 h-6" />}
                title="No requests yet"
                message="Submitted requests from this session will be listed here for quick tracking."
              />
            ) : (
              <ul className="space-y-3">
                {myRequests.map((req, i) => (
                  <motion.li
                    key={req.id}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.38, delay: i * 0.06, ease: EASE_PREMIUM }}
                    className="px-4 py-3.5 rounded-lg bg-[#F8FBFE] border border-slate-200/80"
                  >
                    <div className="flex items-center justify-between gap-3">
                      <p className="text-[13.5px] font-bold text-[#0B2345] font-mono">
                        {req.id}
                      </p>
                      <ContractStatusBadge status={req.status} />
                    </div>
                    <p className="mt-1.5 text-[13px] text-[#64748B]">
                      {req.requestType} · {req.priority} priority · {req.machineModel}
                    </p>
                    <p className="mt-1 text-[12.5px] text-slate-500 line-clamp-2">
                      {req.description}
                    </p>
                  </motion.li>
                ))}
              </ul>
            )}
          </DashboardCard>

          <DashboardCard className="p-5 sm:p-6" delay={0.14}>
            <h2 className="text-[15.5px] font-extrabold text-[#0B2345] mb-3">
              Recent portal activity
            </h2>
            <ul className="space-y-3">
              {DEMO_SERVICE_REQUESTS.slice(0, 3).map((req) => (
                <li
                  key={req.id}
                  className="flex items-center justify-between gap-3 text-[13px]"
                >
                  <span className="truncate text-[#172B4D]">
                    {req.id} — {req.hospitalName}
                  </span>
                  <ContractStatusBadge status={req.status} />
                </li>
              ))}
            </ul>
          </DashboardCard>
        </div>
      </div>
    </UserDashboardLayout>
  );
};

export default UserServiceRequestPage;

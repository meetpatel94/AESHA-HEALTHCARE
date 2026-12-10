import React, { useState } from 'react';
import { CalendarClock } from 'lucide-react';
import AdminDashboardLayout from '../../layouts/AdminDashboardLayout';
import { PageHeader } from '../../components/dashboard/PageHeader';
import { CrudTable } from '../../components/dashboard/CrudTable';
import { Modal } from '../../components/dashboard/Modal';
import { FormField, inputClass } from '../../components/dashboard/FormField';
import { ContractStatusBadge } from '../../components/ContractStatusBadge';
import { useToast } from '../../components/NotificationToast';
import { DEMO_SERVICE_REQUESTS } from '../../data/mock/dashboardData';
import type { ServiceRequest, ServiceRequestStatus } from '../../types';
import type { DataTableColumn } from '../../components/dashboard/DataTable';
import { usePageMeta } from '../../hooks/usePageMeta';

const STATUS_FLOW: ServiceRequestStatus[] = [
  'Submitted',
  'Under Review',
  'Scheduled',
  'Resolved',
  'Closed',
];

export const AdminServiceRequestsPage: React.FC = () => {
  usePageMeta({ title: 'PMS Requests', description: 'Service request queue — admin console.' });
  const { showToast } = useToast();
  const [requests, setRequests] = useState<ServiceRequest[]>(DEMO_SERVICE_REQUESTS);
  const [editing, setEditing] = useState<ServiceRequest | null>(null);
  const [modalOpen, setModalOpen] = useState(false);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editing) return;
    setRequests((prev) => prev.map((r) => (r.id === editing.id ? editing : r)));
    setModalOpen(false);
    showToast({
      type: 'success',
      title: 'Request updated',
      message: `${editing.id} → ${editing.status}`,
    });
  };

  const columns: DataTableColumn<ServiceRequest>[] = [
    {
      key: 'id',
      header: 'Request',
      render: (r) => (
        <div>
          <p className="font-bold text-[#0B2345] font-mono">{r.id}</p>
          <p className="text-[12.5px] text-[#64748B]">{r.submittedAt}</p>
        </div>
      ),
    },
    {
      key: 'customer',
      header: 'Customer',
      render: (r) => (
        <div>
          <p className="font-semibold text-[#0B2345]">{r.hospitalName}</p>
          <p className="text-[12.5px] text-[#64748B]">{r.customerName}</p>
        </div>
      ),
    },
    {
      key: 'machine',
      header: 'Machine',
      render: (r) => (
        <div>
          <p className="text-[13.5px]">{r.machineModel}</p>
          <p className="text-[12px] text-[#64748B] font-mono">{r.machineSerial}</p>
        </div>
      ),
    },
    { key: 'type', header: 'Type', render: (r) => r.requestType },
    { key: 'priority', header: 'Priority', render: (r) => <ContractStatusBadge status={r.priority} /> },
    { key: 'status', header: 'Status', render: (r) => <ContractStatusBadge status={r.status} /> },
  ];

  return (
    <AdminDashboardLayout>
      <PageHeader
        title="PMS / Service Requests"
        subtitle="Triage, schedule, and resolve incoming service requests."
      />

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-6">
        {STATUS_FLOW.slice(0, 4).map((status, i) => {
          const count = requests.filter((r) => r.status === status).length;
          return (
            <div
              key={status}
              className="bg-white rounded-xl border border-slate-200 p-4 shadow-[0_2px_12px_rgba(11,35,69,0.04)]"
            >
              <p className="text-[11.5px] font-bold uppercase tracking-wider text-[#64748B]">
                {status}
              </p>
              <p className="mt-1.5 text-2xl font-extrabold text-[#0B2345]">{count}</p>
              <div className="mt-2 h-1 rounded-full bg-slate-100 overflow-hidden">
                <div
                  className="h-full bg-[#087FC4] rounded-full transition-all duration-500"
                  style={{
                    width: `${requests.length ? (count / requests.length) * 100 : 0}%`,
                    transitionDelay: `${i * 80}ms`,
                  }}
                />
              </div>
            </div>
          );
        })}
      </div>

      <CrudTable
        title="Request Queue"
        subtitle="All PMS & breakdown requests"
        rows={requests}
        columns={columns}
        rowKey={(r) => r.id}
        filter={(r, q) =>
          [r.id, r.customerName, r.hospitalName, r.machineModel, r.requestType, r.status, r.priority]
            .join(' ')
            .toLowerCase()
            .includes(q)
        }
        searchPlaceholder="Search requests…"
        onEdit={(r) => {
          setEditing(r);
          setModalOpen(true);
        }}
        deleteConfirm={(r) => `Delete request ${r.id}? (demo)`}
        onDelete={(r) => {
          setRequests((prev) => prev.filter((x) => x.id !== r.id));
          showToast({ type: 'warning', title: 'Request deleted', message: r.id });
        }}
        emptyTitle="Queue is empty"
        emptyMessage="No requests match the current search."
        emptyIcon={<CalendarClock className="w-6 h-6" />}
      />

      <Modal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        title="Update Service Request"
        subtitle={editing ? `${editing.id} — ${editing.hospitalName}` : undefined}
        footer={
          <>
            <button
              type="button"
              onClick={() => setModalOpen(false)}
              className="px-5 py-2.5 rounded-lg border border-slate-300 text-[14px] font-bold text-[#0B2345] hover:bg-slate-50 transition-colors cursor-pointer"
            >
              Cancel
            </button>
            <button
              type="submit"
              form="sr-admin-form"
              className="px-5 py-2.5 rounded-lg bg-[#0B2345] hover:bg-[#087FC4] text-white text-[14px] font-bold transition-colors cursor-pointer"
            >
              Save Changes
            </button>
          </>
        }
      >
        {editing && (
          <form id="sr-admin-form" onSubmit={handleSave} className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <FormField id="sr-status" label="Status">
                <select
                  id="sr-status"
                  value={editing.status}
                  onChange={(e) =>
                    setEditing({ ...editing, status: e.target.value as ServiceRequestStatus })
                  }
                  className={inputClass}
                >
                  {STATUS_FLOW.map((s) => (
                    <option key={s} value={s}>
                      {s}
                    </option>
                  ))}
                </select>
              </FormField>
              <FormField id="sr-priority" label="Priority">
                <select
                  id="sr-priority"
                  value={editing.priority}
                  onChange={(e) =>
                    setEditing({
                      ...editing,
                      priority: e.target.value as ServiceRequest['priority'],
                    })
                  }
                  className={inputClass}
                >
                  <option value="Low">Low</option>
                  <option value="Medium">Medium</option>
                  <option value="High">High</option>
                  <option value="Critical">Critical</option>
                </select>
              </FormField>
            </div>
            <FormField id="sr-desc" label="Description">
              <textarea
                id="sr-desc"
                rows={4}
                value={editing.description}
                onChange={(e) => setEditing({ ...editing, description: e.target.value })}
                className={`${inputClass} resize-y`}
              />
            </FormField>
          </form>
        )}
      </Modal>
    </AdminDashboardLayout>
  );
};

export default AdminServiceRequestsPage;

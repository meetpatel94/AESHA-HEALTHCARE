import React, { useState } from 'react';
import { MailQuestion } from 'lucide-react';
import AdminDashboardLayout from '../../layouts/AdminDashboardLayout';
import { PageHeader } from '../../components/dashboard/PageHeader';
import { CrudTable } from '../../components/dashboard/CrudTable';
import { Modal } from '../../components/dashboard/Modal';
import { FormField, inputClass } from '../../components/dashboard/FormField';
import { ContractStatusBadge } from '../../components/ContractStatusBadge';
import { useToast } from '../../components/NotificationToast';
import { DEMO_ENQUIRIES } from '../../data/mock/dashboardData';
import type { Enquiry } from '../../types';
import type { DataTableColumn } from '../../components/dashboard/DataTable';
import { usePageMeta } from '../../hooks/usePageMeta';

export const AdminEnquiriesPage: React.FC = () => {
  usePageMeta({ title: 'Service Enquiries', description: 'Enquiry pipeline — admin console.' });
  const { showToast } = useToast();
  const [enquiries, setEnquiries] = useState<Enquiry[]>(DEMO_ENQUIRIES);
  const [editing, setEditing] = useState<Enquiry | null>(null);
  const [modalOpen, setModalOpen] = useState(false);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editing) return;
    setEnquiries((prev) => prev.map((x) => (x.id === editing.id ? editing : x)));
    setModalOpen(false);
    showToast({
      type: 'success',
      title: 'Enquiry updated',
      message: `${editing.id} → ${editing.status}`,
    });
  };

  const columns: DataTableColumn<Enquiry>[] = [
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
    {
      key: 'message',
      header: 'Message',
      render: (e) => <p className="max-w-md text-[13px] text-[#64748B]">{e.message}</p>,
    },
    { key: 'date', header: 'Date', render: (e) => e.submittedAt },
    { key: 'status', header: 'Status', render: (e) => <ContractStatusBadge status={e.status} /> },
  ];

  return (
    <AdminDashboardLayout>
      <PageHeader
        title="Service Enquiries"
        subtitle="Track product, AMC, CMC, and PMS enquiries through the pipeline."
      />

      <CrudTable
        title="Enquiry Pipeline"
        subtitle="Website form submissions"
        rows={enquiries}
        columns={columns}
        rowKey={(e) => e.id}
        filter={(e, q) =>
          [e.id, e.name, e.email, e.enquiryType, e.status, e.message]
            .join(' ')
            .toLowerCase()
            .includes(q)
        }
        searchPlaceholder="Search enquiries…"
        onEdit={(e) => {
          setEditing(e);
          setModalOpen(true);
        }}
        emptyTitle="No enquiries"
        emptyMessage="New website enquiries will land here."
        emptyIcon={<MailQuestion className="w-6 h-6" />}
      />

      <Modal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        title="Update Enquiry"
        subtitle={editing ? `${editing.id} — ${editing.enquiryType}` : undefined}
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
              form="enq-form"
              className="px-5 py-2.5 rounded-lg bg-[#0B2345] hover:bg-[#087FC4] text-white text-[14px] font-bold transition-colors cursor-pointer"
            >
              Save Changes
            </button>
          </>
        }
      >
        {editing && (
          <form id="enq-form" onSubmit={handleSave} className="space-y-4">
            <FormField id="enq-status" label="Status">
              <select
                id="enq-status"
                value={editing.status}
                onChange={(e) =>
                  setEditing({ ...editing, status: e.target.value as Enquiry['status'] })
                }
                className={inputClass}
              >
                <option value="New">New</option>
                <option value="Contacted">Contacted</option>
                <option value="Converted">Converted</option>
                <option value="Closed">Closed</option>
              </select>
            </FormField>
            <FormField id="enq-message" label="Message">
              <textarea
                id="enq-message"
                rows={4}
                readOnly
                value={editing.message}
                className={`${inputClass} bg-slate-50 text-[#64748B]`}
              />
            </FormField>
          </form>
        )}
      </Modal>
    </AdminDashboardLayout>
  );
};

export default AdminEnquiriesPage;

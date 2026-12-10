import React, { useState } from 'react';
import { Inbox, MailOpen, Reply } from 'lucide-react';
import AdminDashboardLayout from '../../layouts/AdminDashboardLayout';
import { PageHeader } from '../../components/dashboard/PageHeader';
import { CrudTable } from '../../components/dashboard/CrudTable';
import { Modal } from '../../components/dashboard/Modal';
import { ContractStatusBadge } from '../../components/ContractStatusBadge';
import { useToast } from '../../components/NotificationToast';
import { DEMO_CONTACT_MESSAGES } from '../../data/mock/dashboardData';
import type { ContactMessage } from '../../types';
import type { DataTableColumn } from '../../components/dashboard/DataTable';
import { usePageMeta } from '../../hooks/usePageMeta';

export const AdminContactMessagesPage: React.FC = () => {
  usePageMeta({ title: 'Contact Messages', description: 'Contact form inbox — admin console.' });
  const { showToast } = useToast();
  const [messages, setMessages] = useState<ContactMessage[]>(DEMO_CONTACT_MESSAGES);
  const [reading, setReading] = useState<ContactMessage | null>(null);

  const markRead = (m: ContactMessage) => {
    setMessages((prev) =>
      prev.map((x) => (x.id === m.id ? { ...x, status: 'Read' as const } : x))
    );
    setReading({ ...m, status: 'Read' });
  };

  const columns: DataTableColumn<ContactMessage>[] = [
    {
      key: 'name',
      header: 'Sender',
      render: (m) => (
        <div>
          <p className="font-bold text-[#0B2345]">{m.name}</p>
          <p className="text-[12.5px] text-[#64748B]">{m.email}</p>
        </div>
      ),
    },
    { key: 'subject', header: 'Subject', render: (m) => <span className="font-semibold text-[#0B2345]">{m.subject}</span> },
    { key: 'date', header: 'Date', render: (m) => m.submittedAt },
    { key: 'status', header: 'Status', render: (m) => <ContractStatusBadge status={m.status} /> },
  ];

  return (
    <AdminDashboardLayout>
      <PageHeader
        title="Contact Messages"
        subtitle="Inbox for messages submitted through the public contact page."
      />

      <CrudTable
        title="Message Inbox"
        subtitle={`${messages.filter((m) => m.status === 'Unread').length} unread message(s)`}
        rows={messages}
        columns={columns}
        rowKey={(m) => m.id}
        filter={(m, q) =>
          [m.id, m.name, m.email, m.subject, m.message, m.status]
            .join(' ')
            .toLowerCase()
            .includes(q)
        }
        searchPlaceholder="Search messages…"
        onEdit={markRead}
        onDelete={(m) => {
          setMessages((prev) => prev.filter((x) => x.id !== m.id));
          showToast({ type: 'warning', title: 'Message deleted', message: m.subject });
        }}
        deleteConfirm={(m) => `Delete message "${m.subject}"? (demo)`}
        emptyTitle="Inbox is empty"
        emptyMessage="New contact form submissions will appear here."
        emptyIcon={<Inbox className="w-6 h-6" />}
        badge={
          messages.some((m) => m.status === 'Unread') ? (
            <span className="px-2 py-0.5 rounded-full text-[11px] font-extrabold bg-amber-50 text-amber-700 border border-amber-200">
              New
            </span>
          ) : undefined
        }
      />

      <Modal
        open={reading !== null}
        onClose={() => setReading(null)}
        title={reading?.subject ?? ''}
        subtitle={reading ? `${reading.name} · ${reading.email} · ${reading.submittedAt}` : undefined}
        footer={
          <>
            <button
              type="button"
              onClick={() => setReading(null)}
              className="px-5 py-2.5 rounded-lg border border-slate-300 text-[14px] font-bold text-[#0B2345] hover:bg-slate-50 transition-colors cursor-pointer"
            >
              Close
            </button>
            <a
              href={reading ? `mailto:${reading.email}?subject=Re: ${encodeURIComponent(reading.subject)}` : '#'}
              onClick={() => {
                if (reading) {
                  setMessages((prev) =>
                    prev.map((x) =>
                      x.id === reading.id ? { ...x, status: 'Replied' as const } : x
                    )
                  );
                  showToast({
                    type: 'success',
                    title: 'Opening mail client',
                    message: 'Reply flow demo — status marked as Replied.',
                  });
                  setReading(null);
                }
              }}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#0B2345] hover:bg-[#087FC4] text-white text-[14px] font-bold transition-colors"
            >
              <Reply className="w-4 h-4" />
              Reply by Email
            </a>
          </>
        }
      >
        {reading && (
          <div className="space-y-4">
            <div className="flex items-center gap-2.5">
              <ContractStatusBadge status={reading.status} />
              <span className="text-[12.5px] text-[#64748B] font-mono">{reading.id}</span>
              {reading.status === 'Unread' && (
                <span className="inline-flex items-center gap-1.5 text-[12.5px] font-bold text-[#087FC4]">
                  <MailOpen className="w-4 h-4" />
                  Marked as read
                </span>
              )}
            </div>
            <p className="text-[14.5px] leading-relaxed text-[#172B4D] whitespace-pre-wrap">
              {reading.message}
            </p>
          </div>
        )}
      </Modal>
    </AdminDashboardLayout>
  );
};

export default AdminContactMessagesPage;

import React, { useState } from 'react';
import { Users } from 'lucide-react';
import AdminDashboardLayout from '../../layouts/AdminDashboardLayout';
import { PageHeader } from '../../components/dashboard/PageHeader';
import { CrudTable } from '../../components/dashboard/CrudTable';
import { Modal } from '../../components/dashboard/Modal';
import { FormField, inputClass } from '../../components/dashboard/FormField';
import { ContractStatusBadge } from '../../components/ContractStatusBadge';
import { useToast } from '../../components/NotificationToast';
import { DEMO_CUSTOMERS } from '../../data/mock/dashboardData';
import type { Customer } from '../../types';
import type { DataTableColumn } from '../../components/dashboard/DataTable';
import { usePageMeta } from '../../hooks/usePageMeta';

const emptyCustomer = (): Customer => ({
  id: `CUST-${Math.floor(100 + Math.random() * 900)}`,
  name: '',
  email: '',
  phone: '+91 ',
  hospital: '',
  city: '',
  registeredAt: new Date().toISOString().slice(0, 10),
  status: 'Pending',
});

export const AdminCustomersPage: React.FC = () => {
  usePageMeta({ title: 'Manage Customers', description: 'Customer management — Aesha Health Care admin.' });
  const { showToast } = useToast();
  const [customers, setCustomers] = useState<Customer[]>(DEMO_CUSTOMERS);
  const [editing, setEditing] = useState<Customer | null>(null);
  const [modalOpen, setModalOpen] = useState(false);

  const openAdd = () => {
    setEditing(emptyCustomer());
    setModalOpen(true);
  };

  const openEdit = (c: Customer) => {
    setEditing(c);
    setModalOpen(true);
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editing) return;
    const exists = customers.some((c) => c.id === editing.id);
    setCustomers((prev) =>
      exists ? prev.map((c) => (c.id === editing.id ? editing : c)) : [editing, ...prev]
    );
    setModalOpen(false);
    showToast({
      type: 'success',
      title: exists ? 'Customer updated' : 'Customer created',
      message: `${editing.name} — demo record saved to local state.`,
    });
  };

  const handleDelete = (c: Customer) => {
    setCustomers((prev) => prev.filter((x) => x.id !== c.id));
    showToast({ type: 'warning', title: 'Customer removed', message: c.name });
  };

  const columns: DataTableColumn<Customer>[] = [
    {
      key: 'name',
      header: 'Customer',
      render: (c) => (
        <div>
          <p className="font-bold text-[#0B2345]">{c.name}</p>
          <p className="text-[12.5px] text-[#64748B]">{c.email}</p>
        </div>
      ),
    },
    { key: 'hospital', header: 'Hospital / Centre', render: (c) => c.hospital },
    { key: 'city', header: 'City', render: (c) => c.city },
    { key: 'phone', header: 'Phone', render: (c) => <span className="text-[#64748B]">{c.phone}</span> },
    { key: 'date', header: 'Registered', render: (c) => c.registeredAt },
    { key: 'status', header: 'Status', render: (c) => <ContractStatusBadge status={c.status} /> },
  ];

  return (
    <AdminDashboardLayout>
      <PageHeader
        title="Manage Customers"
        subtitle="Create, edit, and remove customer accounts (frontend demo CRUD)."
      />

      <CrudTable
        title="Customer Directory"
        subtitle="All registered portal customers"
        rows={customers}
        columns={columns}
        rowKey={(c) => c.id}
        filter={(c, q) =>
          [c.name, c.email, c.hospital, c.city, c.id]
            .join(' ')
            .toLowerCase()
            .includes(q)
        }
        searchPlaceholder="Search customers…"
        onAdd={openAdd}
        addLabel="Add Customer"
        onEdit={openEdit}
        onDelete={handleDelete}
        deleteConfirm={(c) => `Remove "${c.name}" from the directory? (demo)`}
        emptyTitle="No customers yet"
        emptyMessage="New customer registrations will appear here."
        emptyIcon={<Users className="w-6 h-6" />}
        badge={
          <span className="px-2 py-0.5 rounded-full text-[11px] font-extrabold bg-[#EAF5FC] text-[#087FC4] border border-[#087FC4]/20">
            {customers.length} total
          </span>
        }
      />

      <Modal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        title={editing && customers.some((c) => c.id === editing.id) ? 'Edit Customer' : 'New Customer'}
        subtitle="Demo form — data stays in local frontend state."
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
              form="customer-form"
              className="px-5 py-2.5 rounded-lg bg-[#0B2345] hover:bg-[#087FC4] text-white text-[14px] font-bold transition-colors cursor-pointer"
            >
              Save Customer
            </button>
          </>
        }
      >
        {editing && (
          <form id="customer-form" onSubmit={handleSave} className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <FormField id="c-name" label="Full Name *">
                <input
                  id="c-name"
                  required
                  value={editing.name}
                  onChange={(e) => setEditing({ ...editing, name: e.target.value })}
                  className={inputClass}
                  placeholder="Customer name"
                />
              </FormField>
              <FormField id="c-email" label="Email *">
                <input
                  id="c-email"
                  type="email"
                  required
                  value={editing.email}
                  onChange={(e) => setEditing({ ...editing, email: e.target.value })}
                  className={inputClass}
                  placeholder="name@example.com"
                />
              </FormField>
              <FormField id="c-hospital" label="Hospital / Centre *">
                <input
                  id="c-hospital"
                  required
                  value={editing.hospital}
                  onChange={(e) => setEditing({ ...editing, hospital: e.target.value })}
                  className={inputClass}
                />
              </FormField>
              <FormField id="c-city" label="City">
                <input
                  id="c-city"
                  value={editing.city}
                  onChange={(e) => setEditing({ ...editing, city: e.target.value })}
                  className={inputClass}
                />
              </FormField>
              <FormField id="c-phone" label="Phone">
                <input
                  id="c-phone"
                  value={editing.phone}
                  onChange={(e) => setEditing({ ...editing, phone: e.target.value })}
                  className={inputClass}
                />
              </FormField>
              <FormField id="c-status" label="Status">
                <select
                  id="c-status"
                  value={editing.status}
                  onChange={(e) =>
                    setEditing({ ...editing, status: e.target.value as Customer['status'] })
                  }
                  className={inputClass}
                >
                  <option value="Active">Active</option>
                  <option value="Pending">Pending</option>
                  <option value="Inactive">Inactive</option>
                </select>
              </FormField>
            </div>
          </form>
        )}
      </Modal>
    </AdminDashboardLayout>
  );
};

export default AdminCustomersPage;

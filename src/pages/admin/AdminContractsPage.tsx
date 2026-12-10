import React, { useState } from 'react';
import { FileSignature } from 'lucide-react';
import AdminDashboardLayout from '../../layouts/AdminDashboardLayout';
import { PageHeader } from '../../components/dashboard/PageHeader';
import { CrudTable } from '../../components/dashboard/CrudTable';
import { Modal } from '../../components/dashboard/Modal';
import { FormField, inputClass } from '../../components/dashboard/FormField';
import {
  ContractStatusBadge,
  ContractTypeBadge,
} from '../../components/ContractStatusBadge';
import { useToast } from '../../components/NotificationToast';
import { DEMO_CONTRACTS } from '../../data/mock/dashboardData';
import type { Contract, ContractStatus, ContractType } from '../../types';
import type { DataTableColumn } from '../../components/dashboard/DataTable';
import { usePageMeta } from '../../hooks/usePageMeta';

const emptyContract = (): Contract => ({
  id: `CON-${Math.floor(100 + Math.random() * 900)}`,
  contractType: 'AMC',
  machineModel: '',
  machineSerial: '',
  startDate: new Date().toISOString().slice(0, 10),
  endDate: '',
  status: 'Draft',
  customerName: '',
});

export const AdminContractsPage: React.FC = () => {
  usePageMeta({ title: 'AMC / CMC Contracts', description: 'Contract management — admin console.' });
  const { showToast } = useToast();
  const [contracts, setContracts] = useState<Contract[]>(DEMO_CONTRACTS);
  const [editing, setEditing] = useState<Contract | null>(null);
  const [modalOpen, setModalOpen] = useState(false);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editing) return;
    const exists = contracts.some((c) => c.id === editing.id);
    setContracts((prev) =>
      exists ? prev.map((c) => (c.id === editing.id ? editing : c)) : [editing, ...prev]
    );
    setModalOpen(false);
    showToast({
      type: 'success',
      title: exists ? 'Contract updated' : 'Contract created',
      message: `${editing.contractType} · ${editing.machineModel} (demo)`,
    });
  };

  const handleDelete = (c: Contract) => {
    setContracts((prev) => prev.filter((x) => x.id !== c.id));
    showToast({ type: 'warning', title: 'Contract deleted', message: c.id });
  };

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
    { key: 'customer', header: 'Customer', render: (c) => <span className="font-semibold text-[#0B2345]">{c.customerName}</span> },
    {
      key: 'machine',
      header: 'Machine',
      render: (c) => (
        <div>
          <p className="text-[13.5px]">{c.machineModel}</p>
          <p className="text-[12px] text-[#64748B] font-mono">{c.machineSerial}</p>
        </div>
      ),
    },
    { key: 'dates', header: 'Term', render: (c) => <span className="text-[13px]">{c.startDate} → {c.endDate}</span> },
    { key: 'status', header: 'Status', render: (c) => <ContractStatusBadge status={c.status} /> },
  ];

  return (
    <AdminDashboardLayout>
      <PageHeader
        title="AMC / CMC Contracts"
        subtitle="Create and maintain service agreements across the fleet."
      />

      <CrudTable
        title="Contract Register"
        subtitle="All service agreements"
        rows={contracts}
        columns={columns}
        rowKey={(c) => c.id}
        filter={(c, q) =>
          [c.id, c.customerName, c.machineModel, c.machineSerial, c.contractType, c.status]
            .join(' ')
            .toLowerCase()
            .includes(q)
        }
        searchPlaceholder="Search contracts…"
        onAdd={() => {
          setEditing(emptyContract());
          setModalOpen(true);
        }}
        addLabel="New Contract"
        onEdit={(c) => {
          setEditing(c);
          setModalOpen(true);
        }}
        onDelete={handleDelete}
        deleteConfirm={(c) => `Delete contract ${c.id}? (demo)`}
        emptyTitle="No contracts found"
        emptyMessage="Contracts matching your search will appear here."
        emptyIcon={<FileSignature className="w-6 h-6" />}
      />

      <Modal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        title={editing && contracts.some((c) => c.id === editing.id) ? 'Edit Contract' : 'New Contract'}
        subtitle="Demo form — saved to local frontend state."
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
              form="contract-form"
              className="px-5 py-2.5 rounded-lg bg-[#0B2345] hover:bg-[#087FC4] text-white text-[14px] font-bold transition-colors cursor-pointer"
            >
              Save Contract
            </button>
          </>
        }
      >
        {editing && (
          <form id="contract-form" onSubmit={handleSave} className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <FormField id="k-type" label="Contract Type">
                <select
                  id="k-type"
                  value={editing.contractType}
                  onChange={(e) =>
                    setEditing({ ...editing, contractType: e.target.value as ContractType })
                  }
                  className={inputClass}
                >
                  <option value="AMC">AMC</option>
                  <option value="CMC">CMC</option>
                </select>
              </FormField>
              <FormField id="k-status" label="Status">
                <select
                  id="k-status"
                  value={editing.status}
                  onChange={(e) =>
                    setEditing({ ...editing, status: e.target.value as ContractStatus })
                  }
                  className={inputClass}
                >
                  <option value="Draft">Draft</option>
                  <option value="Active">Active</option>
                  <option value="Expiring Soon">Expiring Soon</option>
                  <option value="Expired">Expired</option>
                </select>
              </FormField>
              <FormField id="k-customer" label="Customer *" className="sm:col-span-2">
                <input
                  id="k-customer"
                  required
                  value={editing.customerName}
                  onChange={(e) => setEditing({ ...editing, customerName: e.target.value })}
                  className={inputClass}
                  placeholder="Hospital / centre name"
                />
              </FormField>
              <FormField id="k-model" label="Machine Model *">
                <input
                  id="k-model"
                  required
                  value={editing.machineModel}
                  onChange={(e) => setEditing({ ...editing, machineModel: e.target.value })}
                  className={inputClass}
                  placeholder="Fujifilm Drypix Edge"
                />
              </FormField>
              <FormField id="k-serial" label="Serial Number">
                <input
                  id="k-serial"
                  value={editing.machineSerial}
                  onChange={(e) => setEditing({ ...editing, machineSerial: e.target.value })}
                  className={inputClass}
                />
              </FormField>
              <FormField id="k-start" label="Start Date *">
                <input
                  id="k-start"
                  type="date"
                  required
                  value={editing.startDate}
                  onChange={(e) => setEditing({ ...editing, startDate: e.target.value })}
                  className={inputClass}
                />
              </FormField>
              <FormField id="k-end" label="End Date *">
                <input
                  id="k-end"
                  type="date"
                  required
                  value={editing.endDate}
                  onChange={(e) => setEditing({ ...editing, endDate: e.target.value })}
                  className={inputClass}
                />
              </FormField>
            </div>
          </form>
        )}
      </Modal>
    </AdminDashboardLayout>
  );
};

export default AdminContractsPage;

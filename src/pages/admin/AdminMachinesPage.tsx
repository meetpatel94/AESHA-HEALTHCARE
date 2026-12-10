import React, { useState } from 'react';
import { MonitorSmartphone } from 'lucide-react';
import AdminDashboardLayout from '../../layouts/AdminDashboardLayout';
import { PageHeader } from '../../components/dashboard/PageHeader';
import { CrudTable } from '../../components/dashboard/CrudTable';
import { Modal } from '../../components/dashboard/Modal';
import { FormField, inputClass } from '../../components/dashboard/FormField';
import { ContractStatusBadge } from '../../components/ContractStatusBadge';
import { useToast } from '../../components/NotificationToast';
import { DEMO_MACHINES } from '../../data/mock/dashboardData';
import type { Machine, MachineServiceStatus } from '../../types';
import type { DataTableColumn } from '../../components/dashboard/DataTable';
import { usePageMeta } from '../../hooks/usePageMeta';

const emptyMachine = (): Machine => ({
  id: `MCH-${Math.floor(100 + Math.random() * 900)}`,
  name: '',
  model: '',
  serialNumber: '',
  installationDate: new Date().toISOString().slice(0, 10),
  serviceStatus: 'Operational',
  category: 'cr-systems',
});

export const AdminMachinesPage: React.FC = () => {
  usePageMeta({ title: 'Manage Machines', description: 'Fleet management — admin console.' });
  const { showToast } = useToast();
  const [machines, setMachines] = useState<Machine[]>(DEMO_MACHINES);
  const [editing, setEditing] = useState<Machine | null>(null);
  const [modalOpen, setModalOpen] = useState(false);

  const openAdd = () => {
    setEditing(emptyMachine());
    setModalOpen(true);
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editing) return;
    const exists = machines.some((m) => m.id === editing.id);
    setMachines((prev) =>
      exists ? prev.map((m) => (m.id === editing.id ? editing : m)) : [editing, ...prev]
    );
    setModalOpen(false);
    showToast({
      type: 'success',
      title: exists ? 'Machine updated' : 'Machine registered',
      message: `${editing.model} · ${editing.serialNumber} (demo)`,
    });
  };

  const handleDelete = (m: Machine) => {
    setMachines((prev) => prev.filter((x) => x.id !== m.id));
    showToast({ type: 'warning', title: 'Machine removed', message: m.serialNumber });
  };

  const columns: DataTableColumn<Machine>[] = [
    {
      key: 'name',
      header: 'Machine',
      render: (m) => (
        <div>
          <p className="font-bold text-[#0B2345]">{m.name}</p>
          <p className="text-[12.5px] text-[#64748B]">{m.model}</p>
        </div>
      ),
    },
    {
      key: 'serial',
      header: 'Serial',
      render: (m) => (
        <span className="font-mono text-[12.5px] bg-slate-100 px-2 py-1 rounded">
          {m.serialNumber}
        </span>
      ),
    },
    { key: 'installed', header: 'Installed', render: (m) => m.installationDate },
    {
      key: 'status',
      header: 'Service Status',
      render: (m) => <ContractStatusBadge status={m.serviceStatus} />,
    },
  ];

  return (
    <AdminDashboardLayout>
      <PageHeader
        title="Manage Machines"
        subtitle="Register equipment against customers and track service status."
      />

      <CrudTable
        title="Installed Fleet"
        subtitle="All registered imaging systems"
        rows={machines}
        columns={columns}
        rowKey={(m) => m.id}
        filter={(m, q) =>
          [m.name, m.model, m.serialNumber, m.serviceStatus]
            .join(' ')
            .toLowerCase()
            .includes(q)
        }
        searchPlaceholder="Search machines…"
        onAdd={openAdd}
        addLabel="Register Machine"
        onEdit={(m) => {
          setEditing(m);
          setModalOpen(true);
        }}
        onDelete={handleDelete}
        deleteConfirm={(m) => `Unregister "${m.name || m.serialNumber}"? (demo)`}
        emptyTitle="No machines registered"
        emptyMessage="Registered equipment will appear here."
        emptyIcon={<MonitorSmartphone className="w-6 h-6" />}
      />

      <Modal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        title={editing && machines.some((m) => m.id === editing.id) ? 'Edit Machine' : 'Register Machine'}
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
              form="machine-form"
              className="px-5 py-2.5 rounded-lg bg-[#0B2345] hover:bg-[#087FC4] text-white text-[14px] font-bold transition-colors cursor-pointer"
            >
              Save Machine
            </button>
          </>
        }
      >
        {editing && (
          <form id="machine-form" onSubmit={handleSave} className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <FormField id="m-name" label="Machine Name *" className="sm:col-span-2">
                <input
                  id="m-name"
                  required
                  value={editing.name}
                  onChange={(e) => setEditing({ ...editing, name: e.target.value })}
                  className={inputClass}
                  placeholder="e.g. CR Reader – Radiology Room 2"
                />
              </FormField>
              <FormField id="m-model" label="Model *">
                <input
                  id="m-model"
                  required
                  value={editing.model}
                  onChange={(e) => setEditing({ ...editing, model: e.target.value })}
                  className={inputClass}
                  placeholder="Fujifilm Prima T"
                />
              </FormField>
              <FormField id="m-serial" label="Serial Number *">
                <input
                  id="m-serial"
                  required
                  value={editing.serialNumber}
                  onChange={(e) => setEditing({ ...editing, serialNumber: e.target.value })}
                  className={inputClass}
                />
              </FormField>
              <FormField id="m-date" label="Installation Date">
                <input
                  id="m-date"
                  type="date"
                  value={editing.installationDate}
                  onChange={(e) => setEditing({ ...editing, installationDate: e.target.value })}
                  className={inputClass}
                />
              </FormField>
              <FormField id="m-status" label="Service Status">
                <select
                  id="m-status"
                  value={editing.serviceStatus}
                  onChange={(e) =>
                    setEditing({
                      ...editing,
                      serviceStatus: e.target.value as MachineServiceStatus,
                    })
                  }
                  className={inputClass}
                >
                  <option value="Operational">Operational</option>
                  <option value="Maintenance Due">Maintenance Due</option>
                  <option value="Under Service">Under Service</option>
                  <option value="Decommissioned">Decommissioned</option>
                </select>
              </FormField>
              <FormField id="m-category" label="Category" className="sm:col-span-2">
                <select
                  id="m-category"
                  value={editing.category}
                  onChange={(e) =>
                    setEditing({
                      ...editing,
                      category: e.target.value as Machine['category'],
                    })
                  }
                  className={inputClass}
                >
                  <option value="cr-systems">CR System</option>
                  <option value="dry-laser-imagers">Dry Laser Imager</option>
                </select>
              </FormField>
            </div>
          </form>
        )}
      </Modal>
    </AdminDashboardLayout>
  );
};

export default AdminMachinesPage;

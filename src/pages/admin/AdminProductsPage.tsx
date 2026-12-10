import React, { useState } from 'react';
import { Package } from 'lucide-react';
import AdminDashboardLayout from '../../layouts/AdminDashboardLayout';
import { PageHeader } from '../../components/dashboard/PageHeader';
import { CrudTable } from '../../components/dashboard/CrudTable';
import { Modal } from '../../components/dashboard/Modal';
import { FormField, inputClass } from '../../components/dashboard/FormField';
import { ContractStatusBadge } from '../../components/ContractStatusBadge';
import { useToast } from '../../components/NotificationToast';
import { PRODUCTS } from '../../data/products';
import type { Product } from '../../data/products';
import type { DataTableColumn } from '../../components/dashboard/DataTable';
import { usePageMeta } from '../../hooks/usePageMeta';

/** Admin-side product record = catalogue product + demo visibility flags. */
interface ProductAdminRow {
  id: string;
  name: string;
  categoryLabel: string;
  slug: string;
  published: boolean;
  featured: boolean;
}

const initialRows: ProductAdminRow[] = PRODUCTS.map((p: Product) => ({
  id: p.id,
  name: p.name,
  categoryLabel: p.categoryLabel,
  slug: p.slug,
  published: true,
  featured: false,
}));

export const AdminProductsPage: React.FC = () => {
  usePageMeta({ title: 'Manage Products', description: 'Product catalogue management — admin.' });
  const { showToast } = useToast();
  const [rows, setRows] = useState<ProductAdminRow[]>(initialRows);
  const [editing, setEditing] = useState<ProductAdminRow | null>(null);
  const [modalOpen, setModalOpen] = useState(false);

  const openEdit = (row: ProductAdminRow) => {
    setEditing(row);
    setModalOpen(true);
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editing) return;
    setRows((prev) => prev.map((r) => (r.id === editing.id ? editing : r)));
    setModalOpen(false);
    showToast({
      type: 'success',
      title: 'Product updated',
      message: `${editing.name} saved (demo).`,
    });
  };

  const handleDelete = (row: ProductAdminRow) => {
    setRows((prev) => prev.filter((r) => r.id !== row.id));
    showToast({ type: 'warning', title: 'Product removed', message: row.name });
  };

  const handleRestore = () => {
    setRows(initialRows);
    showToast({
      type: 'info',
      title: 'Catalogue restored',
      message: 'Original product list reloaded from local data.',
    });
  };

  const columns: DataTableColumn<ProductAdminRow>[] = [
    {
      key: 'name',
      header: 'Product',
      render: (r) => (
        <div>
          <p className="font-bold text-[#0B2345]">{r.name}</p>
          <p className="text-[12.5px] text-[#64748B] font-mono">/products/{r.slug}</p>
        </div>
      ),
    },
    { key: 'category', header: 'Category', render: (r) => r.categoryLabel },
    {
      key: 'published',
      header: 'Visibility',
      render: (r) => (
        <ContractStatusBadge
          status={r.published ? 'Active' : 'Draft'}
          label={r.published ? 'Published' : 'Draft'}
        />
      ),
    },
    {
      key: 'featured',
      header: 'Featured',
      render: (r) => (
        <ContractStatusBadge
          status={r.featured ? 'Active' : 'Draft'}
          tone={r.featured ? 'amber' : 'slate'}
          label={r.featured ? 'Featured' : 'Standard'}
        />
      ),
    },
  ];

  return (
    <AdminDashboardLayout>
      <PageHeader
        title="Manage Products"
        subtitle="Fujifilm CR systems and dry laser imagers in the public catalogue."
        actions={
          <button
            type="button"
            onClick={handleRestore}
            className="px-4 py-2.5 rounded-lg border border-slate-300 bg-white text-[13.5px] font-bold text-[#0B2345] hover:border-[#087FC4] hover:text-[#087FC4] transition-colors cursor-pointer"
          >
            Restore Original List
          </button>
        }
      />

      <CrudTable
        title="Product Catalogue"
        subtitle="Visibility and merchandising flags (demo)"
        rows={rows}
        columns={columns}
        rowKey={(r) => r.id}
        filter={(r, q) =>
          [r.name, r.categoryLabel, r.slug].join(' ').toLowerCase().includes(q)
        }
        searchPlaceholder="Search products…"
        onEdit={openEdit}
        onDelete={handleDelete}
        deleteConfirm={(r) => `Remove "${r.name}" from the catalogue? (demo)`}
        emptyTitle="Catalogue is empty"
        emptyMessage="All products were removed — use Restore Original List to reload them."
        emptyIcon={<Package className="w-6 h-6" />}
      />

      <Modal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        title="Edit Product"
        subtitle="Catalogue copy is managed in src/data/products.ts"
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
              form="product-form"
              className="px-5 py-2.5 rounded-lg bg-[#0B2345] hover:bg-[#087FC4] text-white text-[14px] font-bold transition-colors cursor-pointer"
            >
              Save Changes
            </button>
          </>
        }
      >
        {editing && (
          <form id="product-form" onSubmit={handleSave} className="space-y-4">
            <FormField id="p-name" label="Product Name">
              <input
                id="p-name"
                value={editing.name}
                onChange={(e) => setEditing({ ...editing, name: e.target.value })}
                className={inputClass}
              />
            </FormField>
            <FormField id="p-category" label="Category">
              <input
                id="p-category"
                value={editing.categoryLabel}
                readOnly
                className={`${inputClass} bg-slate-50 text-[#64748B]`}
              />
            </FormField>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <FormField id="p-published" label="Visibility">
                <select
                  id="p-published"
                  value={editing.published ? 'published' : 'draft'}
                  onChange={(e) =>
                    setEditing({ ...editing, published: e.target.value === 'published' })
                  }
                  className={inputClass}
                >
                  <option value="published">Published</option>
                  <option value="draft">Draft</option>
                </select>
              </FormField>
              <FormField id="p-featured" label="Featured">
                <select
                  id="p-featured"
                  value={editing.featured ? 'featured' : 'standard'}
                  onChange={(e) =>
                    setEditing({ ...editing, featured: e.target.value === 'featured' })
                  }
                  className={inputClass}
                >
                  <option value="standard">Standard</option>
                  <option value="featured">Featured</option>
                </select>
              </FormField>
            </div>
          </form>
        )}
      </Modal>
    </AdminDashboardLayout>
  );
};

export default AdminProductsPage;

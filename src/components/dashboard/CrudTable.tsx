import React, { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { Plus, Search, Pencil, Trash2 } from 'lucide-react';
import { DashboardCard } from './DashboardCard';
import { DataTable, type DataTableColumn } from './DataTable';
import { EmptyState } from './EmptyState';

interface CrudTableProps<T> {
  title: string;
  subtitle?: string;
  rows: T[];
  columns: DataTableColumn<T>[];
  rowKey: (row: T) => string;
  filter: (row: T, query: string) => boolean;
  searchPlaceholder?: string;
  onAdd?: () => void;
  addLabel?: string;
  onEdit?: (row: T) => void;
  onDelete?: (row: T) => void;
  deleteConfirm?: (row: T) => string;
  emptyTitle?: string;
  emptyMessage?: string;
  emptyIcon?: React.ReactNode;
  badge?: React.ReactNode;
  delay?: number;
}

/**
 * Reusable admin CRUD surface: search + optional add/edit/delete actions
 * wrapped around the animated DataTable. All mutations stay in local
 * mock state (frontend demo) until a backend is connected.
 */
export function CrudTable<T>({
  title,
  subtitle,
  rows,
  columns,
  rowKey,
  filter,
  searchPlaceholder = 'Search…',
  onAdd,
  addLabel = 'Add New',
  onEdit,
  onDelete,
  deleteConfirm,
  emptyTitle = 'No records found',
  emptyMessage = 'Records matching your search will appear here.',
  emptyIcon,
  badge,
  delay = 0.05,
}: CrudTableProps<T>) {
  const [query, setQuery] = useState('');

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return rows;
    return rows.filter((r) => filter(r, q));
  }, [rows, query, filter]);

  const actionColumns: DataTableColumn<T>[] = onEdit || onDelete
    ? [
        {
          key: '__actions',
          header: '',
          className: 'text-right whitespace-nowrap',
          render: (row) => (
            <div className="flex items-center justify-end gap-1.5">
              {onEdit && (
                <button
                  type="button"
                  onClick={() => onEdit(row)}
                  aria-label="Edit record"
                  className="w-8 h-8 rounded-md flex items-center justify-center text-[#64748B] hover:text-[#087FC4] hover:bg-[#EAF5FC] transition-colors cursor-pointer"
                >
                  <Pencil className="w-4 h-4" />
                </button>
              )}
              {onDelete && (
                <button
                  type="button"
                  onClick={() => {
                    const message = deleteConfirm?.(row);
                    if (
                      !message ||
                      window.confirm(message)
                    ) {
                      onDelete(row);
                    }
                  }}
                  aria-label="Delete record"
                  className="w-8 h-8 rounded-md flex items-center justify-center text-[#64748B] hover:text-rose-600 hover:bg-rose-50 transition-colors cursor-pointer"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              )}
            </div>
          ),
        },
      ]
    : [];

  return (
    <DashboardCard className="p-5 sm:p-6" delay={delay}>
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-3.5 mb-4">
        <div className="min-w-0">
          <div className="flex items-center gap-2.5 flex-wrap">
            <h2 className="text-lg font-extrabold text-[#0B2345]">{title}</h2>
            {badge}
          </div>
          {subtitle && (
            <p className="text-[13px] text-[#64748B] mt-0.5">{subtitle}</p>
          )}
        </div>

        <div className="flex items-center gap-2.5 w-full md:w-auto">
          <div className="relative flex-1 md:flex-none">
            <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-[#64748B]" />
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={searchPlaceholder}
              aria-label={searchPlaceholder}
              className="pl-9 pr-4 py-2.5 w-full md:w-56 rounded-lg border border-slate-300 bg-white text-[14px] focus:border-[#087FC4] focus:ring-2 focus:ring-[#087FC4]/20 outline-none transition-all"
            />
          </div>
          {onAdd && (
            <motion.button
              type="button"
              onClick={onAdd}
              whileHover={{ y: -1 }}
              whileTap={{ scale: 0.97 }}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-[#0B2345] hover:bg-[#087FC4] text-white text-[13.5px] font-bold transition-colors shrink-0 cursor-pointer"
            >
              <Plus className="w-4 h-4" />
              <span className="hidden sm:inline">{addLabel}</span>
              <span className="sm:hidden">Add</span>
            </motion.button>
          )}
        </div>
      </div>

      <DataTable
        columns={[...columns, ...actionColumns]}
        rows={filtered}
        rowKey={rowKey}
        caption={title}
        emptyState={
          <EmptyState
            icon={emptyIcon}
            title={query ? 'No matches' : emptyTitle}
            message={query ? 'Try adjusting your search terms.' : emptyMessage}
            action={
              query ? (
                <button
                  type="button"
                  onClick={() => setQuery('')}
                  className="px-4 py-2 rounded-lg border border-slate-300 text-[13.5px] font-bold text-[#0B2345] hover:border-[#087FC4] hover:text-[#087FC4] transition-colors cursor-pointer"
                >
                  Clear search
                </button>
              ) : undefined
            }
          />
        }
      />

      <div className="mt-4 pt-3.5 border-t border-slate-100 flex items-center justify-between gap-3">
        <p className="text-[12.5px] text-[#64748B]">
          Showing <span className="font-bold text-[#0B2345]">{filtered.length}</span>{' '}
          of {rows.length} records
        </p>
        <p className="text-[11.5px] text-slate-400 hidden sm:block">
          Demo CRUD — local state only
        </p>
      </div>
    </DashboardCard>
  );
}

export default CrudTable;

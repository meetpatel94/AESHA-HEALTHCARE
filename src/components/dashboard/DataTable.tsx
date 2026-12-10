import React from 'react';
import { motion } from 'framer-motion';
import { EASE_PREMIUM } from '../MotionPrimitives';
import { EmptyState } from './EmptyState';

export interface DataTableColumn<T> {
  key: string;
  header: string;
  render: (row: T) => React.ReactNode;
  /** Hide header text on small screens (keeps cell). */
  hideOnMobile?: boolean;
  className?: string;
}

interface DataTableProps<T> {
  columns: DataTableColumn<T>[];
  rows: T[];
  rowKey: (row: T) => string;
  emptyState?: React.ReactNode;
  /** Stagger delay between row entrances (seconds). */
  rowDelayStep?: number;
  caption?: string;
}

/**
 * Responsive data table:
 * - horizontally scrollable on narrow screens
 * - animated row entrances (staggered, subtle)
 * - friendly empty state when there is no data
 */
export function DataTable<T>({
  columns,
  rows,
  rowKey,
  emptyState,
  rowDelayStep = 0.04,
  caption,
}: DataTableProps<T>) {
  if (rows.length === 0) {
    return <>{emptyState ?? <EmptyState />}</>;
  }

  return (
    <div className="overflow-x-auto -mx-1 px-1">
      <table className="w-full min-w-[640px] border-collapse text-left">
        {caption && <caption className="sr-only">{caption}</caption>}
        <thead>
          <tr className="border-b border-slate-200">
            {columns.map((col) => (
              <th
                key={col.key}
                scope="col"
                className={`py-3 pr-4 text-[11.5px] font-extrabold uppercase tracking-[0.1em] text-[#64748B] whitespace-nowrap ${col.className ?? ''}`}
              >
                {col.header}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row, index) => (
            <motion.tr
              key={rowKey(row)}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.35,
                delay: Math.min(index * rowDelayStep, 0.4),
                ease: EASE_PREMIUM,
              }}
              className="border-b border-slate-100 last:border-0 hover:bg-[#F8FBFE]/70 transition-colors"
            >
              {columns.map((col) => (
                <td
                  key={col.key}
                  className={`py-3.5 pr-4 text-[13.5px] text-[#172B4D] align-middle ${col.className ?? ''}`}
                >
                  {col.render(row)}
                </td>
              ))}
            </motion.tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default DataTable;

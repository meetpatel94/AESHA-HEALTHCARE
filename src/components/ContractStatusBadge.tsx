import React from 'react';
import { motion } from 'framer-motion';
import type { ContractStatus, ContractType, PmsStatus, ServiceRequestPriority, ServiceRequestStatus, MachineServiceStatus } from '../types';

type BadgeTone = 'emerald' | 'sky' | 'amber' | 'rose' | 'slate' | 'violet';

const TONES: Record<BadgeTone, string> = {
  emerald: 'bg-emerald-50 text-emerald-700 border-emerald-200',
  sky: 'bg-sky-50 text-sky-700 border-sky-200',
  amber: 'bg-amber-50 text-amber-700 border-amber-200',
  rose: 'bg-rose-50 text-rose-700 border-rose-200',
  slate: 'bg-slate-100 text-slate-600 border-slate-200',
  violet: 'bg-violet-50 text-violet-700 border-violet-200',
};

const STATUS_TONES: Record<string, BadgeTone> = {
  // Contracts
  Active: 'emerald',
  'Expiring Soon': 'amber',
  Expired: 'rose',
  Draft: 'slate',
  // PMS
  Completed: 'emerald',
  Scheduled: 'sky',
  'In Progress': 'violet',
  Cancelled: 'slate',
  // Service requests
  Submitted: 'sky',
  'Under Review': 'amber',
  Resolved: 'emerald',
  Closed: 'slate',
  // Machines
  Operational: 'emerald',
  'Under Service': 'violet',
  'Maintenance Due': 'amber',
  Decommissioned: 'slate',
  // Customers / enquiries / messages
  New: 'sky',
  Contacted: 'violet',
  Converted: 'emerald',
  Inactive: 'slate',
  Pending: 'amber',
  Unread: 'amber',
  Read: 'sky',
  Replied: 'emerald',
  // Priority
  Low: 'slate',
  Medium: 'sky',
  High: 'amber',
  Critical: 'rose',
};

interface ContractStatusBadgeProps {
  status: ContractStatus | PmsStatus | ServiceRequestStatus | MachineServiceStatus | ServiceRequestPriority | string;
  /** Optional override, e.g. to colour the contract type chip differently. */
  tone?: BadgeTone;
  label?: string;
  className?: string;
}

/**
 * Animated status pill shared across dashboards and tables.
 */
export const ContractStatusBadge: React.FC<ContractStatusBadgeProps> = ({
  status,
  tone,
  label,
  className = '',
}) => {
  const resolvedTone = tone ?? STATUS_TONES[status] ?? 'slate';
  return (
    <motion.span
      initial={{ opacity: 0, scale: 0.92 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
      className={`inline-flex items-center gap-1.5 px-2.5 py-1 text-[11.5px] font-bold rounded-full border ${TONES[resolvedTone]} ${className}`}
    >
      <span className="w-1.5 h-1.5 rounded-full bg-current opacity-70" />
      {label ?? status}
    </motion.span>
  );
};

export const ContractTypeBadge: React.FC<{ type: ContractType | 'PMS' }> = ({
  type,
}) => (
  <span className="inline-flex items-center px-2 py-0.5 text-[11px] font-extrabold tracking-[0.08em] rounded-sm bg-[#0B2345] text-white">
    {type}
  </span>
);

export default ContractStatusBadge;

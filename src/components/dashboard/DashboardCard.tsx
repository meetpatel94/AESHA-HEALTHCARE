import React from 'react';
import { motion } from 'framer-motion';
import { EASE_PREMIUM } from '../MotionPrimitives';

interface DashboardCardProps {
  children: React.ReactNode;
  className?: string;
  /** Entrance animation delay in seconds. */
  delay?: number;
  hover?: boolean;
}

/** Standard animated surface used across both dashboards. */
export const DashboardCard: React.FC<DashboardCardProps> = ({
  children,
  className = '',
  delay = 0,
  hover = false,
}) => (
  <motion.div
    initial={{ opacity: 0, y: 16 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.45, delay, ease: EASE_PREMIUM }}
    whileHover={hover ? { y: -3, boxShadow: '0 18px 40px rgba(11,35,69,0.10)' } : undefined}
    className={`bg-white rounded-xl border border-slate-200 shadow-[0_2px_12px_rgba(11,35,69,0.04)] ${className}`}
  >
    {children}
  </motion.div>
);

interface StatCardProps {
  label: string;
  value: string | number;
  hint?: string;
  icon: React.ReactNode;
  accent?: 'navy' | 'blue' | 'emerald' | 'amber' | 'violet';
  delay?: number;
}

const ACCENTS: Record<string, { bg: string; fg: string }> = {
  navy: { bg: 'bg-[#0B2345]', fg: 'text-white' },
  blue: { bg: 'bg-[#EAF5FC]', fg: 'text-[#087FC4]' },
  emerald: { bg: 'bg-emerald-50', fg: 'text-emerald-600' },
  amber: { bg: 'bg-amber-50', fg: 'text-amber-600' },
  violet: { bg: 'bg-violet-50', fg: 'text-violet-600' },
};

/** KPI tile with count-up-free, subtle entrance motion. */
export const StatCard: React.FC<StatCardProps> = ({
  label,
  value,
  hint,
  icon,
  accent = 'blue',
  delay = 0,
}) => {
  const a = ACCENTS[accent];
  return (
    <DashboardCard className="p-5 flex items-start gap-4" delay={delay} hover>
      <div className={`shrink-0 w-11 h-11 rounded-lg ${a.bg} ${a.fg} flex items-center justify-center`}>
        {icon}
      </div>
      <div className="min-w-0">
        <p className="text-[12px] font-bold uppercase tracking-[0.1em] text-[#64748B] truncate">
          {label}
        </p>
        <p className="mt-1 text-[28px] font-extrabold text-[#0B2345] leading-none font-display">
          {value}
        </p>
        {hint && <p className="mt-1.5 text-[12.5px] text-[#64748B]">{hint}</p>}
      </div>
    </DashboardCard>
  );
};

export default DashboardCard;

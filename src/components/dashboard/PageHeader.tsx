import React from 'react';
import { motion } from 'framer-motion';
import { EASE_PREMIUM } from '../MotionPrimitives';

interface PageHeaderProps {
  title: string;
  subtitle?: string;
  actions?: React.ReactNode;
}

/** Animated page title row shared across dashboard pages. */
export const PageHeader: React.FC<PageHeaderProps> = ({
  title,
  subtitle,
  actions,
}) => (
  <motion.div
    initial={{ opacity: 0, y: 14 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.42, ease: EASE_PREMIUM }}
    className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-6"
  >
    <div className="min-w-0">
      <h1 className="text-[26px] sm:text-[30px] font-extrabold text-[#0B2345] leading-tight">
        {title}
      </h1>
      {subtitle && (
        <p className="mt-1.5 text-[14.5px] text-[#64748B] max-w-2xl">{subtitle}</p>
      )}
    </div>
    {actions && <div className="shrink-0 flex flex-wrap items-center gap-2.5">{actions}</div>}
  </motion.div>
);

export default PageHeader;

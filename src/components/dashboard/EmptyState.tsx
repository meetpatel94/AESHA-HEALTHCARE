import React from 'react';
import { motion } from 'framer-motion';
import { Inbox } from 'lucide-react';
import { EASE_PREMIUM } from '../MotionPrimitives';

interface EmptyStateProps {
  title?: string;
  message?: string;
  icon?: React.ReactNode;
  action?: React.ReactNode;
}

/** Friendly animated empty state for tables and lists. */
export const EmptyState: React.FC<EmptyStateProps> = ({
  title = 'Nothing here yet',
  message = 'When data is available, it will appear here.',
  icon,
  action,
}) => (
  <motion.div
    initial={{ opacity: 0, y: 10 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.4, ease: EASE_PREMIUM }}
    className="flex flex-col items-center justify-center text-center px-6 py-14"
  >
    <div className="w-14 h-14 rounded-full bg-[#EAF5FC] border border-[#087FC4]/15 flex items-center justify-center text-[#087FC4] mb-4">
      {icon ?? <Inbox className="w-6 h-6" />}
    </div>
    <p className="text-[15px] font-bold text-[#0B2345]">{title}</p>
    <p className="mt-1.5 text-[13.5px] text-[#64748B] max-w-sm">{message}</p>
    {action && <div className="mt-5">{action}</div>}
  </motion.div>
);

export default EmptyState;

import React from 'react';
import { Navigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import type { UserRole } from '../types';
import { motion } from 'framer-motion';

interface ProtectedRouteProps {
  /** Roles allowed to view this route. */
  allow: UserRole[];
  children: React.ReactNode;
}

/** Branded full-screen loader used while the demo session hydrates. */
const AuthLoadingScreen: React.FC = () => (
  <div className="min-h-screen bg-[#0B2345] flex items-center justify-center">
    <motion.div
      initial={{ opacity: 0, scale: 0.96 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.3 }}
      className="flex flex-col items-center gap-4"
    >
      <motion.div
        animate={{ rotate: 360 }}
        transition={{ duration: 1.1, repeat: Infinity, ease: 'linear' }}
        className="w-10 h-10 rounded-full border-2 border-white/20 border-t-[#69C4F8]"
      />
      <p className="text-sm text-slate-300">Verifying session…</p>
    </motion.div>
  </div>
);

/**
 * Guards dashboard routes:
 * - unauthenticated visitors  → /login
 * - authenticated but wrong role → their own dashboard home
 */
export const ProtectedRoute: React.FC<ProtectedRouteProps> = ({
  allow,
  children,
}) => {
  const { user, isLoading } = useAuth();
  const location = useLocation();

  if (isLoading) return <AuthLoadingScreen />;

  if (!user) {
    return <Navigate to="/login" replace state={{ from: location.pathname }} />;
  }

  if (!allow.includes(user.role)) {
    const home = user.role === 'admin' ? '/admin/dashboard' : '/user/dashboard';
    return <Navigate to={home} replace />;
  }

  return <>{children}</>;
};

export default ProtectedRoute;

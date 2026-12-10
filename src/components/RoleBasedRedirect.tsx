import React from 'react';
import { Navigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

/**
 * Sends visitors to the dashboard matching their role:
 * - admin    → /admin/dashboard
 * - customer → /user/dashboard
 * - guest    → the fallback passed as `fallback` (default: /login)
 *
 * Used on `/`-adjacent entry points like /login and /dashboard so an
 * already-authenticated user never sees a page meant for another role.
 */
export const RoleBasedRedirect: React.FC<{ fallback?: string }> = ({
  fallback = '/login',
}) => {
  const { user, isLoading } = useAuth();

  if (isLoading) return null;

  if (!user) return <Navigate to={fallback} replace />;

  const home = user.role === 'admin' ? '/admin/dashboard' : '/user/dashboard';
  return <Navigate to={home} replace />;
};

export default RoleBasedRedirect;

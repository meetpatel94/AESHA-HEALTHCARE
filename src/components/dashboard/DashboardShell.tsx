import React, { useEffect, useState } from 'react';
import { Link, NavLink, useLocation, useNavigate } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { LayoutDashboard, LogOut, Menu, X, ChevronRight, Bell } from 'lucide-react';
import { BrandLogo } from '../BrandLogo';
import { EASE_PREMIUM } from '../MotionPrimitives';
import { useAuth } from '../../context/AuthContext';
import { useToast } from '../NotificationToast';

export interface DashboardNavItem {
  label: string;
  to: string;
  icon: React.ReactNode;
}

interface DashboardShellProps {
  role: 'customer' | 'admin';
  items: DashboardNavItem[];
  children: React.ReactNode;
  /** Breadcrumb / page context shown in the topbar. */
  contextLabel: string;
}

/**
 * Shared responsive shell for both dashboards:
 * - fixed sidebar on desktop (animated width/entrance)
 * - slide-in drawer on mobile with backdrop
 * - topbar with breadcrumbs, demo badge, notifications, logout
 */
export const DashboardShell: React.FC<DashboardShellProps> = ({
  role,
  items,
  children,
  contextLabel,
}) => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();
  const { user, logout } = useAuth();
  const { showToast } = useToast();

  const isAdmin = role === 'admin';
  const accent = isAdmin ? 'navy' : 'blue';

  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  const handleLogout = async () => {
    await logout();
    showToast({
      type: 'info',
      title: 'Signed out',
      message: 'Your demo session has ended.',
    });
    navigate('/login');
  };

  const activeItem =
    items.find((item) => location.pathname === item.to) ?? items[0];

  // Rendered twice (desktop rail + mobile drawer) — scope keeps layoutIds unique.
  const renderSidebar = (scope: 'desktop' | 'mobile') => (
    <div className="flex flex-col h-full">
      <div className="px-5 pt-6 pb-5 border-b border-white/10">
        <Link to="/" aria-label="Aesha Health Care Home" className="inline-block">
          <BrandLogo variant="light" />
        </Link>
        <p className="mt-3 text-[11px] font-bold uppercase tracking-[0.14em] text-[#7CC7F5]">
          {isAdmin ? 'Admin Console' : 'Customer Portal'}
        </p>
      </div>

      <nav
        aria-label={isAdmin ? 'Admin navigation' : 'Portal navigation'}
        className="flex-1 overflow-y-auto px-3 py-4 space-y-1"
      >
        {items.map((item) => (
          <NavLink
            key={item.to}
            to={item.to}
            end={item.to === `/${role === 'admin' ? 'admin' : 'user'}/dashboard`}
            className={({ isActive }) =>
              `group relative flex items-center gap-3 px-3.5 py-2.5 rounded-lg text-[13.5px] font-semibold transition-colors ${
                isActive
                  ? 'bg-white/[0.12] text-white'
                  : 'text-slate-300 hover:text-white hover:bg-white/[0.06]'
              }`
            }
          >
            {({ isActive }) => (
              <>
                {isActive && (
                  <motion.span
                    layoutId={`sidebar-active-${role}-${scope}`}
                    transition={{ duration: 0.28, ease: EASE_PREMIUM }}
                    className="absolute left-0 top-1.5 bottom-1.5 w-[3px] rounded-full bg-[#69C4F8]"
                  />
                )}
                <span
                  className={`shrink-0 ${isActive ? 'text-[#69C4F8]' : 'text-slate-400 group-hover:text-[#7CC7F5]'}`}
                >
                  {item.icon}
                </span>
                <span className="truncate">{item.label}</span>
              </>
            )}
          </NavLink>
        ))}
      </nav>

      <div className="px-3 py-4 border-t border-white/10 space-y-3">
        <div className="px-3.5 py-3 rounded-lg bg-white/[0.06] border border-white/10">
          <p className="text-[12.5px] font-bold text-white truncate">
            {user?.name ?? 'Guest'}
          </p>
          <p className="text-[11.5px] text-slate-400 truncate mt-0.5">
            {user?.email}
          </p>
        </div>
        <button
          type="button"
          onClick={handleLogout}
          className="w-full flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg bg-[#087FC4] hover:bg-[#06659D] text-white text-[13.5px] font-bold transition-colors cursor-pointer"
        >
          <LogOut className="w-4 h-4" />
          Logout
        </button>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-[#F4F9FD] flex">
      {/* Desktop sidebar */}
      <aside className="hidden lg:flex flex-col w-[270px] shrink-0 bg-[#0B2345] min-h-screen sticky top-0 h-screen">
        <motion.div
          initial={{ opacity: 0, x: -18 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.4, ease: EASE_PREMIUM }}
          className="h-full"
        >
          {renderSidebar('desktop')}
        </motion.div>
      </aside>

      {/* Mobile drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.22 }}
              onClick={() => setMobileOpen(false)}
              className="fixed inset-0 bg-[#071832]/60 z-[90] lg:hidden"
            />
            <motion.aside
              initial={{ x: '-100%' }}
              animate={{ x: 0 }}
              exit={{ x: '-100%' }}
              transition={{ duration: 0.32, ease: EASE_PREMIUM }}
              className="fixed inset-y-0 left-0 w-[285px] max-w-[85vw] bg-[#0B2345] z-[95] lg:hidden flex flex-col"
            >
              <button
                type="button"
                onClick={() => setMobileOpen(false)}
                aria-label="Close navigation"
                className="absolute top-4 right-4 w-9 h-9 rounded-md flex items-center justify-center text-slate-300 hover:bg-white/10 transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
              <div className="h-full overflow-hidden">{renderSidebar('mobile')}</div>
            </motion.aside>
          </>
        )}
      </AnimatePresence>

      {/* Main column */}
      <div className="flex-1 min-w-0 flex flex-col">
        {/* Topbar */}
        <motion.header
          initial={{ opacity: 0, y: -12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, ease: EASE_PREMIUM }}
          className="sticky top-0 z-40 bg-white/95 backdrop-blur border-b border-slate-200"
        >
          <div className="px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-3">
            <div className="flex items-center gap-3 min-w-0">
              <button
                type="button"
                onClick={() => setMobileOpen(true)}
                aria-label="Open navigation"
                className="lg:hidden w-10 h-10 rounded-md border border-slate-200 flex items-center justify-center text-[#0B2345] hover:bg-slate-50 transition-colors cursor-pointer"
              >
                <Menu className="w-5 h-5" />
              </button>
              <div className="min-w-0">
                <div className="flex items-center gap-1.5 text-[12px] text-[#64748B] font-medium">
                  <span className="hidden sm:inline">
                    {isAdmin ? 'Admin' : 'Portal'}
                  </span>
                  <ChevronRight className="hidden sm:block w-3 h-3 text-slate-300" />
                  <span className="truncate text-[#0B2345] font-bold">
                    {activeItem?.label ?? contextLabel}
                  </span>
                </div>
                <p className="hidden sm:block text-[11.5px] text-[#64748B] truncate">
                  {contextLabel}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2.5 shrink-0">
              <span
                className={`hidden sm:inline-flex items-center px-2.5 py-1 rounded-full text-[10.5px] font-extrabold uppercase tracking-wider border ${
                  accent === 'navy'
                    ? 'bg-[#EAF5FC] border-[#087FC4]/25 text-[#087FC4]'
                    : 'bg-[#EAF5FC] border-[#087FC4]/25 text-[#087FC4]'
                }`}
              >
                Demo Data
              </span>
              <button
                type="button"
                onClick={() =>
                  showToast({
                    type: 'info',
                    title: 'Demo notifications',
                    message: 'Real-time alerts will arrive once the backend is connected.',
                  })
                }
                aria-label="Notifications"
                className="relative w-10 h-10 rounded-md border border-slate-200 bg-white flex items-center justify-center text-[#64748B] hover:text-[#087FC4] hover:border-[#087FC4]/40 transition-colors cursor-pointer"
              >
                <Bell className="w-4.5 h-4.5" />
                <span className="absolute top-2 right-2 w-1.5 h-1.5 rounded-full bg-[#087FC4]" />
              </button>
              <div
                className={`hidden sm:flex w-9 h-9 rounded-full items-center justify-center text-white text-[12px] font-extrabold ${
                  isAdmin ? 'bg-[#0B2345]' : 'bg-[#087FC4]'
                }`}
                title={user?.name}
              >
                {(user?.name ?? 'G').charAt(0).toUpperCase()}
              </div>
            </div>
          </div>
        </motion.header>

        {/* Page content */}
        <motion.main
          key={location.pathname}
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.38, ease: EASE_PREMIUM }}
          className="flex-1 px-4 sm:px-6 lg:px-8 py-6 lg:py-8"
        >
          {children}
        </motion.main>

        <footer className="px-4 sm:px-6 lg:px-8 py-5 text-center text-[12px] text-[#64748B]">
          <LayoutDashboard className="w-3.5 h-3.5 inline-block mr-1.5 -mt-0.5 text-[#087FC4]" />
          Aesha Health Care — Phase 1 frontend preview. Dashboard records are sample
          demo data.
        </footer>
      </div>
    </div>
  );
};

export default DashboardShell;

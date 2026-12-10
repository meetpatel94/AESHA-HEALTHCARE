import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { User, Building2, Mail, Save, ShieldCheck } from 'lucide-react';
import UserDashboardLayout from '../../layouts/UserDashboardLayout';
import { DashboardCard } from '../../components/dashboard/DashboardCard';
import { PageHeader } from '../../components/dashboard/PageHeader';
import { useAuth } from '../../context/AuthContext';
import { useToast } from '../../components/NotificationToast';
import { usePageMeta } from '../../hooks/usePageMeta';
import { EASE_PREMIUM } from '../../components/MotionPrimitives';

const fieldClass =
  'w-full px-3.5 py-2.5 rounded-lg border border-slate-300 bg-white text-[14.5px] text-[#172B4D] placeholder:text-slate-400 focus:border-[#087FC4] focus:ring-2 focus:ring-[#087FC4]/20 outline-none transition-all';

export const UserProfilePage: React.FC = () => {
  const { user } = useAuth();
  const { showToast } = useToast();
  usePageMeta({ title: 'My Profile', description: 'Customer profile — Aesha Health Care portal.' });

  const [profile, setProfile] = useState({
    name: user?.name ?? '',
    email: user?.email ?? '',
    hospital: user?.organisation ?? '[Editable Placeholder: Hospital / Diagnostic Centre]',
    phone: '+91 [00000 00000]',
    city: '[Editable Placeholder: City]',
    address: '[Editable Placeholder: Billing / Site Address]',
  });

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    showToast({
      type: 'success',
      title: 'Profile saved',
      message: 'Demo only — changes persist for this browser session.',
    });
  };

  return (
    <UserDashboardLayout>
      <PageHeader
        title="My Profile"
        subtitle="Manage your contact details and hospital information."
      />

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: EASE_PREMIUM }}
          className="lg:col-span-2"
        >
          <DashboardCard className="p-5 sm:p-7" delay={0.05}>
            <h2 className="text-lg font-extrabold text-[#0B2345] mb-5">
              Account Details
            </h2>
            <form onSubmit={handleSave} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="pf-name" className="block text-[13px] font-bold text-[#0B2345] mb-1.5">
                    Full Name
                  </label>
                  <input
                    id="pf-name"
                    value={profile.name}
                    onChange={(e) => setProfile({ ...profile, name: e.target.value })}
                    className={fieldClass}
                  />
                </div>
                <div>
                  <label htmlFor="pf-email" className="block text-[13px] font-bold text-[#0B2345] mb-1.5">
                    Email
                  </label>
                  <input
                    id="pf-email"
                    type="email"
                    value={profile.email}
                    onChange={(e) => setProfile({ ...profile, email: e.target.value })}
                    className={fieldClass}
                  />
                </div>
                <div>
                  <label htmlFor="pf-hospital" className="block text-[13px] font-bold text-[#0B2345] mb-1.5">
                    Hospital / Centre
                  </label>
                  <input
                    id="pf-hospital"
                    value={profile.hospital}
                    onChange={(e) => setProfile({ ...profile, hospital: e.target.value })}
                    className={fieldClass}
                  />
                </div>
                <div>
                  <label htmlFor="pf-phone" className="block text-[13px] font-bold text-[#0B2345] mb-1.5">
                    Phone
                  </label>
                  <input
                    id="pf-phone"
                    value={profile.phone}
                    onChange={(e) => setProfile({ ...profile, phone: e.target.value })}
                    className={fieldClass}
                  />
                </div>
                <div>
                  <label htmlFor="pf-city" className="block text-[13px] font-bold text-[#0B2345] mb-1.5">
                    City
                  </label>
                  <input
                    id="pf-city"
                    value={profile.city}
                    onChange={(e) => setProfile({ ...profile, city: e.target.value })}
                    className={fieldClass}
                  />
                </div>
                <div className="sm:col-span-2">
                  <label htmlFor="pf-address" className="block text-[13px] font-bold text-[#0B2345] mb-1.5">
                    Address
                  </label>
                  <textarea
                    id="pf-address"
                    rows={3}
                    value={profile.address}
                    onChange={(e) => setProfile({ ...profile, address: e.target.value })}
                    className={`${fieldClass} resize-y`}
                  />
                </div>
              </div>
              <div className="flex items-center gap-3 pt-1">
                <motion.button
                  type="submit"
                  whileHover={{ y: -1 }}
                  whileTap={{ scale: 0.985 }}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#0B2345] hover:bg-[#087FC4] text-white text-[14px] font-bold transition-colors cursor-pointer"
                >
                  <Save className="w-4 h-4" />
                  Save Changes
                </motion.button>
                <span className="text-[12.5px] text-[#64748B]">
                  Stored in local demo state only.
                </span>
              </div>
            </form>
          </DashboardCard>
        </motion.div>

        {/* Side card */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, delay: 0.12, ease: EASE_PREMIUM }}
          className="space-y-6"
        >
          <DashboardCard className="p-5 sm:p-6" delay={0.1}>
            <div className="flex items-center gap-4">
              <div className="w-14 h-14 rounded-full bg-[#087FC4] text-white flex items-center justify-center text-xl font-extrabold">
                {(user?.name ?? 'G').charAt(0).toUpperCase()}
              </div>
              <div className="min-w-0">
                <p className="text-[15.5px] font-extrabold text-[#0B2345] truncate">
                  {user?.name}
                </p>
                <p className="text-[13px] text-[#64748B] truncate">{user?.email}</p>
              </div>
            </div>
            <div className="mt-4 pt-4 border-t border-slate-100 space-y-2.5 text-[13.5px] text-[#64748B]">
              <p className="flex items-center gap-2.5">
                <User className="w-4 h-4 text-[#087FC4]" />
                Role: <span className="font-bold text-[#0B2345] capitalize">{user?.role}</span>
              </p>
              <p className="flex items-center gap-2.5">
                <Building2 className="w-4 h-4 text-[#087FC4]" />
                <span className="truncate">{user?.organisation}</span>
              </p>
              <p className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-[#087FC4]" />
                <span className="truncate">{user?.email}</span>
              </p>
            </div>
          </DashboardCard>

          <DashboardCard className="p-5 sm:p-6" delay={0.16}>
            <div className="flex items-start gap-3">
              <div className="shrink-0 w-10 h-10 rounded-lg bg-emerald-50 text-emerald-600 flex items-center justify-center">
                <ShieldCheck className="w-5 h-5" />
              </div>
              <div>
                <p className="text-[14.5px] font-bold text-[#0B2345]">
                  Demo session
                </p>
                <p className="mt-1 text-[13px] leading-relaxed text-[#64748B]">
                  This portal runs on frontend demo authentication. A secure
                  backend will replace it before production.
                </p>
              </div>
            </div>
          </DashboardCard>
        </motion.div>
      </div>
    </UserDashboardLayout>
  );
};

export default UserProfilePage;

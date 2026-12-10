import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Settings, Save, ShieldCheck, Bell, Palette, Database } from 'lucide-react';
import AdminDashboardLayout from '../../layouts/AdminDashboardLayout';
import { DashboardCard } from '../../components/dashboard/DashboardCard';
import { PageHeader } from '../../components/dashboard/PageHeader';
import { FormField, inputClass } from '../../components/dashboard/FormField';
import { useToast } from '../../components/NotificationToast';
import { EASE_PREMIUM } from '../../components/MotionPrimitives';
import { usePageMeta } from '../../hooks/usePageMeta';

interface ToggleRowProps {
  icon: React.ReactNode;
  title: string;
  description: string;
  checked: boolean;
  onChange: (v: boolean) => void;
}

const ToggleRow: React.FC<ToggleRowProps> = ({
  icon,
  title,
  description,
  checked,
  onChange,
}) => (
  <div className="flex items-start justify-between gap-4 py-4 border-b border-slate-100 last:border-0">
    <div className="flex items-start gap-3.5 min-w-0">
      <div className="shrink-0 w-10 h-10 rounded-lg bg-[#EAF5FC] text-[#087FC4] flex items-center justify-center">
        {icon}
      </div>
      <div className="min-w-0">
        <p className="text-[14.5px] font-bold text-[#0B2345]">{title}</p>
        <p className="text-[13px] text-[#64748B] mt-0.5">{description}</p>
      </div>
    </div>
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      aria-label={title}
      onClick={() => onChange(!checked)}
      className={`shrink-0 w-12 h-7 rounded-full p-0.5 transition-colors cursor-pointer ${
        checked ? 'bg-[#087FC4]' : 'bg-slate-300'
      }`}
    >
      <motion.span
        layout
        transition={{ type: 'spring', stiffness: 500, damping: 34 }}
        className={`block w-6 h-6 rounded-full bg-white shadow ${checked ? 'ml-auto' : ''}`}
      />
    </button>
  </div>
);

export const AdminSettingsPage: React.FC = () => {
  usePageMeta({ title: 'Settings', description: 'Admin console settings.' });
  const { showToast } = useToast();

  const [settings, setSettings] = useState({
    emailNotifications: true,
    smsAlerts: false,
    enquiryAutoAssign: true,
    maintenanceReminders: true,
    compactTables: false,
    timezone: 'Asia/Kolkata',
    dateFormat: 'YYYY-MM-DD',
    sessionTimeout: '30',
  });

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    showToast({
      type: 'success',
      title: 'Settings saved',
      message: 'Preferences stored in local demo state.',
    });
  };

  return (
    <AdminDashboardLayout>
      <PageHeader
        title="Settings"
        subtitle="Console preferences and integration readiness."
      />

      <form onSubmit={handleSave} className="space-y-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: EASE_PREMIUM }}
          >
            <DashboardCard className="p-5 sm:p-6 h-full" delay={0.04}>
              <h2 className="text-lg font-extrabold text-[#0B2345] mb-1 flex items-center gap-2">
                <Bell className="w-5 h-5 text-[#087FC4]" />
                Notifications
              </h2>
              <p className="text-[13px] text-[#64748B] mb-2">
                Choose how the team is alerted about activity.
              </p>
              <ToggleRow
                icon={<Bell className="w-4.5 h-4.5" />}
                title="Email notifications"
                description="New enquiries and service requests by email."
                checked={settings.emailNotifications}
                onChange={(v) => setSettings({ ...settings, emailNotifications: v })}
              />
              <ToggleRow
                icon={<ShieldCheck className="w-4.5 h-4.5" />}
                title="SMS alerts for critical requests"
                description="Immediate SMS when a Critical priority request arrives."
                checked={settings.smsAlerts}
                onChange={(v) => setSettings({ ...settings, smsAlerts: v })}
              />
              <ToggleRow
                icon={<Database className="w-4.5 h-4.5" />}
                title="Auto-assign new enquiries"
                description="Round-robin assignment to available sales reps."
                checked={settings.enquiryAutoAssign}
                onChange={(v) => setSettings({ ...settings, enquiryAutoAssign: v })}
              />
              <ToggleRow
                icon={<Palette className="w-4.5 h-4.5" />}
                title="Compact table density"
                description="Tighter rows for high-volume queue screens."
                checked={settings.compactTables}
                onChange={(v) => setSettings({ ...settings, compactTables: v })}
              />
            </DashboardCard>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.08, ease: EASE_PREMIUM }}
            className="space-y-6"
          >
            <DashboardCard className="p-5 sm:p-6" delay={0.08}>
              <h2 className="text-lg font-extrabold text-[#0B2345] mb-4 flex items-center gap-2">
                <Settings className="w-5 h-5 text-[#087FC4]" />
                Regional & Session
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <FormField id="set-tz" label="Timezone">
                  <select
                    id="set-tz"
                    value={settings.timezone}
                    onChange={(e) => setSettings({ ...settings, timezone: e.target.value })}
                    className={inputClass}
                  >
                    <option value="Asia/Kolkata">Asia/Kolkata (IST)</option>
                    <option value="UTC">UTC</option>
                    <option value="Asia/Dubai">Asia/Dubai (GST)</option>
                  </select>
                </FormField>
                <FormField id="set-date" label="Date Format">
                  <select
                    id="set-date"
                    value={settings.dateFormat}
                    onChange={(e) => setSettings({ ...settings, dateFormat: e.target.value })}
                    className={inputClass}
                  >
                    <option value="YYYY-MM-DD">YYYY-MM-DD</option>
                    <option value="DD/MM/YYYY">DD/MM/YYYY</option>
                    <option value="MM/DD/YYYY">MM/DD/YYYY</option>
                  </select>
                </FormField>
                <FormField id="set-timeout" label="Session Timeout (minutes)">
                  <input
                    id="set-timeout"
                    type="number"
                    min={5}
                    max={480}
                    value={settings.sessionTimeout}
                    onChange={(e) => setSettings({ ...settings, sessionTimeout: e.target.value })}
                    className={inputClass}
                  />
                </FormField>
                <FormField id="set-reminders" label="PMS Reminders">
                  <select
                    id="set-reminders"
                    value={settings.maintenanceReminders ? 'on' : 'off'}
                    onChange={(e) =>
                      setSettings({ ...settings, maintenanceReminders: e.target.value === 'on' })
                    }
                    className={inputClass}
                  >
                    <option value="on">Enabled</option>
                    <option value="off">Disabled</option>
                  </select>
                </FormField>
              </div>
            </DashboardCard>

            <DashboardCard className="p-5 sm:p-6 bg-[#0B2345] border-[#0B2345]" delay={0.14}>
              <h2 className="text-[16.5px] font-extrabold text-white flex items-center gap-2">
                <ShieldCheck className="w-5 h-5 text-[#69C4F8]" />
                Integration Status
              </h2>
              <ul className="mt-3.5 space-y-2.5 text-[13.5px] text-slate-300">
                <li className="flex items-center justify-between gap-3 px-3.5 py-2.5 rounded-lg bg-white/[0.06] border border-white/10">
                  <span>Authentication</span>
                  <span className="font-bold text-amber-400">Demo (frontend)</span>
                </li>
                <li className="flex items-center justify-between gap-3 px-3.5 py-2.5 rounded-lg bg-white/[0.06] border border-white/10">
                  <span>Data layer</span>
                  <span className="font-bold text-amber-400">Mock local state</span>
                </li>
                <li className="flex items-center justify-between gap-3 px-3.5 py-2.5 rounded-lg bg-white/[0.06] border border-white/10">
                  <span>Email / SMS providers</span>
                  <span className="font-bold text-slate-400">Not connected</span>
                </li>
              </ul>
            </DashboardCard>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.18, ease: EASE_PREMIUM }}
        >
          <div className="flex items-center gap-3">
            <motion.button
              type="submit"
              whileHover={{ y: -1 }}
              whileTap={{ scale: 0.985 }}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-[#0B2345] hover:bg-[#087FC4] text-white text-[14.5px] font-bold transition-colors cursor-pointer"
            >
              <Save className="w-4 h-4" />
              Save Settings
            </motion.button>
            <span className="text-[12.5px] text-[#64748B]">
              Demo preferences — not persisted to a server.
            </span>
          </div>
        </motion.div>
      </form>
    </AdminDashboardLayout>
  );
};

export default AdminSettingsPage;

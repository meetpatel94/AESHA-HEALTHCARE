import React, { useState } from 'react';
import { Globe, Save, Eye } from 'lucide-react';
import AdminDashboardLayout from '../../layouts/AdminDashboardLayout';
import { DashboardCard } from '../../components/dashboard/DashboardCard';
import { PageHeader } from '../../components/dashboard/PageHeader';
import { FormField, inputClass } from '../../components/dashboard/FormField';
import { ContractStatusBadge } from '../../components/ContractStatusBadge';
import { useToast } from '../../components/NotificationToast';
import { SITE_CONFIG } from '../../config/siteConfig';
import { usePageMeta } from '../../hooks/usePageMeta';
import { motion } from 'framer-motion';
import { EASE_PREMIUM } from '../../components/MotionPrimitives';

interface ContentDraft {
  companyName: string;
  tagline: string;
  phoneDisplay: string;
  email: string;
  addressLine1: string;
  addressLine2: string;
  heroHeadline: string;
  heroSub: string;
  demoNotice: string;
}

const CONTENT_SECTIONS = [
  { id: 'branding', label: 'Branding' },
  { id: 'contact', label: 'Contact Details' },
  { id: 'homepage', label: 'Homepage Copy' },
  { id: 'system', label: 'System Notices' },
];

export const AdminWebsiteContentPage: React.FC = () => {
  usePageMeta({ title: 'Website Content', description: 'Content management — admin console.' });
  const { showToast } = useToast();

  const [draft, setDraft] = useState<ContentDraft>({
    companyName: SITE_CONFIG.companyName,
    tagline: SITE_CONFIG.tagline,
    phoneDisplay: SITE_CONFIG.contact.phoneDisplay,
    email: SITE_CONFIG.contact.email,
    addressLine1: SITE_CONFIG.contact.addressLine1,
    addressLine2: SITE_CONFIG.contact.addressLine2,
    heroHeadline: 'Advanced Medical Imaging Solutions. Reliable Healthcare Support.',
    heroSub:
      'Empowering hospitals and diagnostic centres with Fujifilm medical imaging equipment, professional maintenance, and dependable technical support.',
    demoNotice: SITE_CONFIG.demoNotice.message,
  });

  const [active, setActive] = useState('branding');

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    showToast({
      type: 'success',
      title: 'Content saved',
      message: 'Demo only — publish hooks will connect to the CMS in a later phase.',
    });
  };

  return (
    <AdminDashboardLayout>
      <PageHeader
        title="Website Content"
        subtitle="Central editing surface for public site copy and contact details."
        actions={
          <span className="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg bg-amber-50 border border-amber-200 text-[12.5px] font-bold text-amber-700">
            <Eye className="w-4 h-4" />
            Preview build
          </span>
        }
      />

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        {/* Section nav */}
        <motion.div
          initial={{ opacity: 0, x: -12 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.4, ease: EASE_PREMIUM }}
          className="lg:col-span-1"
        >
          <DashboardCard className="p-2.5" delay={0.04}>
            <nav aria-label="Content sections" className="space-y-1">
              {CONTENT_SECTIONS.map((s) => (
                <button
                  key={s.id}
                  type="button"
                  onClick={() => setActive(s.id)}
                  className={`w-full text-left px-3.5 py-2.5 rounded-lg text-[13.5px] font-bold transition-colors cursor-pointer ${
                    active === s.id
                      ? 'bg-[#0B2345] text-white'
                      : 'text-[#64748B] hover:bg-[#EAF5FC] hover:text-[#087FC4]'
                  }`}
                >
                  {s.label}
                </button>
              ))}
            </nav>
          </DashboardCard>

          <DashboardCard className="p-5 mt-5" delay={0.1}>
            <div className="flex items-start gap-3">
              <Globe className="w-5 h-5 text-[#087FC4] shrink-0 mt-0.5" />
              <p className="text-[13px] leading-relaxed text-[#64748B]">
                Content edits in Phase 1 update local state for demonstration.
                A headless CMS or admin API will replace this module later.
              </p>
            </div>
          </DashboardCard>
        </motion.div>

        {/* Editor */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, delay: 0.08, ease: EASE_PREMIUM }}
          className="lg:col-span-3"
        >
          <DashboardCard className="p-5 sm:p-7" delay={0.08}>
            <form onSubmit={handleSave} className="space-y-5">
              {active === 'branding' && (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <FormField id="wc-company" label="Company Name">
                    <input
                      id="wc-company"
                      value={draft.companyName}
                      onChange={(e) => setDraft({ ...draft, companyName: e.target.value })}
                      className={inputClass}
                    />
                  </FormField>
                  <FormField id="wc-tagline" label="Tagline">
                    <input
                      id="wc-tagline"
                      value={draft.tagline}
                      onChange={(e) => setDraft({ ...draft, tagline: e.target.value })}
                      className={inputClass}
                    />
                  </FormField>
                </div>
              )}

              {active === 'contact' && (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <FormField id="wc-phone" label="Display Phone">
                    <input
                      id="wc-phone"
                      value={draft.phoneDisplay}
                      onChange={(e) => setDraft({ ...draft, phoneDisplay: e.target.value })}
                      className={inputClass}
                    />
                  </FormField>
                  <FormField id="wc-email" label="Public Email">
                    <input
                      id="wc-email"
                      type="email"
                      value={draft.email}
                      onChange={(e) => setDraft({ ...draft, email: e.target.value })}
                      className={inputClass}
                    />
                  </FormField>
                  <FormField id="wc-addr1" label="Address Line 1" className="sm:col-span-2">
                    <input
                      id="wc-addr1"
                      value={draft.addressLine1}
                      onChange={(e) => setDraft({ ...draft, addressLine1: e.target.value })}
                      className={inputClass}
                    />
                  </FormField>
                  <FormField id="wc-addr2" label="Address Line 2" className="sm:col-span-2">
                    <input
                      id="wc-addr2"
                      value={draft.addressLine2}
                      onChange={(e) => setDraft({ ...draft, addressLine2: e.target.value })}
                      className={inputClass}
                    />
                  </FormField>
                </div>
              )}

              {active === 'homepage' && (
                <div className="space-y-4">
                  <FormField id="wc-hero" label="Hero Headline">
                    <input
                      id="wc-hero"
                      value={draft.heroHeadline}
                      onChange={(e) => setDraft({ ...draft, heroHeadline: e.target.value })}
                      className={inputClass}
                    />
                  </FormField>
                  <FormField id="wc-herosub" label="Hero Subtext">
                    <textarea
                      id="wc-herosub"
                      rows={3}
                      value={draft.heroSub}
                      onChange={(e) => setDraft({ ...draft, heroSub: e.target.value })}
                      className={`${inputClass} resize-y`}
                    />
                  </FormField>
                </div>
              )}

              {active === 'system' && (
                <div className="space-y-4">
                  <FormField
                    id="wc-demo"
                    label="Demo Notice Message"
                    hint="Shown on public forms until a live backend is connected"
                  >
                    <textarea
                      id="wc-demo"
                      rows={4}
                      value={draft.demoNotice}
                      onChange={(e) => setDraft({ ...draft, demoNotice: e.target.value })}
                      className={`${inputClass} resize-y`}
                    />
                  </FormField>
                  <div className="flex items-center gap-2.5">
                    <ContractStatusBadge status="Pending" label="Backend not connected" />
                    <ContractStatusBadge status="Active" label="Frontend preview live" />
                  </div>
                </div>
              )}

              <div className="pt-2 border-t border-slate-100 flex items-center gap-3">
                <motion.button
                  type="submit"
                  whileHover={{ y: -1 }}
                  whileTap={{ scale: 0.985 }}
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-[#0B2345] hover:bg-[#087FC4] text-white text-[14.5px] font-bold transition-colors cursor-pointer"
                >
                  <Save className="w-4 h-4" />
                  Save Section
                </motion.button>
                <span className="text-[12.5px] text-[#64748B]">
                  Section: {CONTENT_SECTIONS.find((s) => s.id === active)?.label}
                </span>
              </div>
            </form>
          </DashboardCard>
        </motion.div>
      </div>
    </AdminDashboardLayout>
  );
};

export default AdminWebsiteContentPage;

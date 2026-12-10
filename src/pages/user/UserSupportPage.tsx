import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Phone,
  Mail,
  MessageCircle,
  ChevronDown,
  LifeBuoy,
  Clock,
  ArrowRight,
} from 'lucide-react';
import UserDashboardLayout from '../../layouts/UserDashboardLayout';
import { DashboardCard } from '../../components/dashboard/DashboardCard';
import { PageHeader } from '../../components/dashboard/PageHeader';
import { SITE_CONFIG, getWhatsAppUrl } from '../../config/siteConfig';
import { EASE_PREMIUM } from '../../components/MotionPrimitives';
import { usePageMeta } from '../../hooks/usePageMeta';

const FAQS = [
  {
    q: 'How do I raise an urgent breakdown request?',
    a: 'Use the "Raise Service Request" page in the sidebar, select Critical priority, and add the machine serial number. For immediate assistance you can also call the service desk directly.',
  },
  {
    q: 'Where can I see my AMC / CMC expiry dates?',
    a: 'Open AMC / CMC Contracts from the sidebar. Each contract shows its start date, end date, and current status, with filters for expiring policies.',
  },
  {
    q: 'How often is preventive maintenance (PMS) performed?',
    a: 'PMS schedules are defined in your service agreement. Completed and upcoming visits are logged under PMS History for your records.',
  },
  {
    q: 'Is this portal connected to a live system?',
    a: 'No — this is a Phase 1 frontend demo. Records, requests, and login are simulated locally until the secure backend is integrated.',
  },
];

export const UserSupportPage: React.FC = () => {
  usePageMeta({ title: 'Support', description: 'Customer support centre — Aesha Health Care portal.' });
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <UserDashboardLayout>
      <PageHeader
        title="Support Centre"
        subtitle="Answers to common questions and direct channels to reach our team."
      />

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">
        {[
          {
            icon: Phone,
            title: 'Call Us',
            value: SITE_CONFIG.contact.phoneDisplay,
            href: SITE_CONFIG.contact.phoneHref,
            external: false,
          },
          {
            icon: Mail,
            title: 'Email',
            value: SITE_CONFIG.contact.email,
            href: SITE_CONFIG.contact.emailHref,
            external: false,
          },
          {
            icon: MessageCircle,
            title: 'WhatsApp',
            value: SITE_CONFIG.contact.whatsappDisplay,
            href: getWhatsAppUrl(),
            external: true,
          },
        ].map((c, i) => {
          const Icon = c.icon;
          return (
            <DashboardCard key={c.title} className="p-5" delay={0.04 * i} hover>
              <div className="flex items-start gap-4">
                <div className="shrink-0 w-11 h-11 rounded-lg bg-[#EAF5FC] text-[#087FC4] flex items-center justify-center">
                  <Icon className="w-5 h-5" />
                </div>
                <div className="min-w-0">
                  <p className="text-[12px] font-bold uppercase tracking-wider text-[#64748B]">
                    {c.title}
                  </p>
                  <a
                    href={c.href}
                    target={c.external ? '_blank' : undefined}
                    rel={c.external ? 'noopener noreferrer' : undefined}
                    className="mt-1 block text-[14.5px] font-bold text-[#0B2345] hover:text-[#087FC4] transition-colors break-words"
                  >
                    {c.value}
                  </a>
                </div>
              </div>
            </DashboardCard>
          );
        })}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <DashboardCard className="p-5 sm:p-6" delay={0.14}>
            <h2 className="text-lg font-extrabold text-[#0B2345] mb-1 flex items-center gap-2">
              <LifeBuoy className="w-5 h-5 text-[#087FC4]" />
              Frequently Asked Questions
            </h2>
            <p className="text-[13px] text-[#64748B] mb-4">
              Quick guidance for using the customer portal.
            </p>

            <div className="divide-y divide-slate-100">
              {FAQS.map((faq, i) => (
                <div key={faq.q}>
                  <button
                    type="button"
                    onClick={() => setOpenIndex(openIndex === i ? null : i)}
                    aria-expanded={openIndex === i}
                    className="w-full flex items-center justify-between gap-4 py-4 text-left cursor-pointer"
                  >
                    <span className="text-[14.5px] font-bold text-[#0B2345]">
                      {faq.q}
                    </span>
                    <motion.span
                      animate={{ rotate: openIndex === i ? 180 : 0 }}
                      transition={{ duration: 0.28, ease: EASE_PREMIUM }}
                      className="shrink-0 text-[#087FC4]"
                    >
                      <ChevronDown className="w-5 h-5" />
                    </motion.span>
                  </button>
                  <AnimatePresence initial={false}>
                    {openIndex === i && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.28, ease: EASE_PREMIUM }}
                        className="overflow-hidden"
                      >
                        <p className="pb-4 text-[14px] leading-relaxed text-[#64748B]">
                          {faq.a}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              ))}
            </div>
          </DashboardCard>
        </div>

        <div className="space-y-6">
          <DashboardCard className="p-5 sm:p-6" delay={0.2}>
            <div className="flex items-center gap-2.5 mb-4">
              <Clock className="w-5 h-5 text-[#087FC4]" />
              <h2 className="text-[16.5px] font-extrabold text-[#0B2345]">
                Business Hours
              </h2>
            </div>
            <ul className="space-y-3">
              {SITE_CONFIG.contact.businessHours.map((h) => (
                <li
                  key={h.label}
                  className="flex items-start justify-between gap-3 text-[13.5px] px-3.5 py-3 rounded-lg bg-[#F8FBFE] border border-slate-200/80"
                >
                  <span className="font-bold text-[#0B2345]">{h.label}</span>
                  <span className="text-[#64748B] text-right">{h.value}</span>
                </li>
              ))}
            </ul>
          </DashboardCard>

          <DashboardCard className="p-5 sm:p-6" delay={0.26}>
            <h2 className="text-[16.5px] font-extrabold text-[#0B2345] mb-2">
              Still stuck?
            </h2>
            <p className="text-[13.5px] text-[#64748B] leading-relaxed">
              Raise a service request with machine details and our coordination
              team will follow up.
            </p>
            <Link
              to="/user/service-request"
              className="mt-4 w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg bg-[#0B2345] hover:bg-[#087FC4] text-white text-[14px] font-bold transition-colors"
            >
              Raise a Service Request
              <ArrowRight className="w-4 h-4" />
            </Link>
          </DashboardCard>
        </div>
      </div>
    </UserDashboardLayout>
  );
};

export default UserSupportPage;

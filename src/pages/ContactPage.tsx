import React, { useState } from 'react';
import {
  Phone,
  Mail,
  MapPin,
  Clock,
  MessageCircle,
  Send,
  CheckCircle2,
  Info,
  ArrowUpRight,
  RotateCcw,
} from 'lucide-react';
import { SITE_CONFIG, getWhatsAppUrl } from '../config/siteConfig';
import { EnquiryPresetType } from '../context/EnquiryModalContext';
import { PageTransition, Reveal } from '../components/MotionPrimitives';
import { usePageMeta } from '../hooks/usePageMeta';

interface ContactFormState {
  fullName: string;
  organization: string;
  phone: string;
  email: string;
  enquiryType: EnquiryPresetType;
  message: string;
}

const INITIAL_CONTACT: ContactFormState = {
  fullName: '',
  organization: '',
  phone: '',
  email: '',
  enquiryType: 'Product Sales',
  message: '',
};

const ENQUIRY_TYPES: EnquiryPresetType[] = [
  'Product Sales',
  'AMC',
  'CMC',
  'PMS',
  'General Enquiry',
];

export const ContactPage: React.FC = () => {
  const [form, setForm] = useState<ContactFormState>(INITIAL_CONTACT);
  const [errors, setErrors] = useState<
    Partial<Record<keyof ContactFormState, string>>
  >({});
  const [submitted, setSubmitted] = useState<ContactFormState | null>(null);

  usePageMeta({
    title: 'Contact Aesha Health Care',
    description:
      'Contact Aesha Health Care for Fujifilm medical imaging equipment sales, AMC, CMC, Preventive Maintenance Services, and technical support.',
  });

  const validate = (): boolean => {
    const next: Partial<Record<keyof ContactFormState, string>> = {};
    if (!form.fullName.trim()) next.fullName = 'Please enter your full name.';
    if (!form.organization.trim())
      next.organization = 'Please enter your hospital or organization name.';
    if (!form.phone.trim() || form.phone.replace(/\D/g, '').length < 10)
      next.phone = 'Please enter a valid 10-digit phone number.';
    if (
      !form.email.trim() ||
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())
    )
      next.email = 'Please enter a valid email address.';
    if (!form.message.trim() || form.message.trim().length < 10)
      next.message = 'Please enter your message (at least 10 characters).';
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    // Phase 1 Frontend Demo Submission
    setSubmitted({ ...form });
  };

  return (
    <PageTransition>
      {/* Hero Banner */}
      <section className="relative bg-[#0B2345] text-white pt-32 pb-16 lg:pt-36 lg:pb-20 overflow-hidden">
        <div className="absolute inset-0 bg-medical-grid pointer-events-none" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#7CC7F5] mb-3">
              Get in Touch
            </p>
            <h1 className="text-3xl sm:text-4xl lg:text-[44px] font-extrabold leading-[1.12] text-white">
              Contact Aesha Health Care
            </h1>
            <p className="mt-4 text-[16px] leading-relaxed text-slate-300">
              Speak with our team regarding Fujifilm CR systems, Dry Laser
              Imagers, Annual Maintenance Contracts (AMC), Comprehensive
              Maintenance Contracts (CMC), or Preventive Maintenance Services
              (PMS).
            </p>
          </div>
        </div>
      </section>

      {/* Main Contact Grid */}
      <section className="py-16 lg:py-20 bg-[#F8FBFE]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
            {/* Left Column: Direct Contact Cards (Editable Placeholders) */}
            <Reveal className="lg:col-span-5 space-y-5">
              <div className="bg-white border border-slate-200 rounded-lg p-6 sm:p-7 space-y-6">
                <div>
                  <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#087FC4]">
                    Direct Contact Details
                  </p>
                  <h2 className="text-xl font-extrabold text-[#0B2345] mt-1">
                    Reach Our Team
                  </h2>
                  <p className="mt-1.5 text-[13px] text-[#64748B]">
                    All contact details below are centralized in{' '}
                    <code className="text-xs bg-slate-100 px-1.5 py-0.5 rounded-sm text-[#0B2345]">
                      src/config/siteConfig.ts
                    </code>{' '}
                    for easy updates.
                  </p>
                </div>

                <div className="space-y-4">
                  {/* Click-to-call Phone */}
                  <a
                    href={SITE_CONFIG.contact.phoneHref}
                    className="group flex items-start gap-3.5 p-4 rounded-md bg-[#F8FBFE] border border-slate-200 hover:border-[#087FC4] transition-colors"
                  >
                    <div className="w-10 h-10 rounded-md bg-[#0B2345] text-white flex items-center justify-center shrink-0">
                      <Phone className="w-4 h-4 text-[#69C4F8]" />
                    </div>
                    <div>
                      <p className="text-xs font-bold uppercase tracking-wider text-[#64748B]">
                        Phone (Click to Call)
                      </p>
                      <p className="text-[15px] font-bold text-[#0B2345] group-hover:text-[#087FC4] mt-0.5">
                        {SITE_CONFIG.contact.phoneDisplay}
                      </p>
                    </div>
                  </a>

                  {/* WhatsApp Enquiry */}
                  <a
                    href={getWhatsAppUrl()}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex items-start gap-3.5 p-4 rounded-md bg-[#F8FBFE] border border-slate-200 hover:border-[#1F9D55] transition-colors"
                  >
                    <div className="w-10 h-10 rounded-md bg-[#1F9D55] text-white flex items-center justify-center shrink-0">
                      <MessageCircle className="w-5 h-5" />
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center justify-between">
                        <p className="text-xs font-bold uppercase tracking-wider text-[#64748B]">
                          WhatsApp Enquiry
                        </p>
                        <ArrowUpRight className="w-4 h-4 text-[#1F9D55]" />
                      </div>
                      <p className="text-[15px] font-bold text-[#0B2345] group-hover:text-[#1F9D55] mt-0.5">
                        {SITE_CONFIG.contact.whatsappDisplay}
                      </p>
                    </div>
                  </a>

                  {/* Email */}
                  <a
                    href={SITE_CONFIG.contact.emailHref}
                    className="group flex items-start gap-3.5 p-4 rounded-md bg-[#F8FBFE] border border-slate-200 hover:border-[#087FC4] transition-colors"
                  >
                    <div className="w-10 h-10 rounded-md bg-[#EAF5FC] text-[#087FC4] flex items-center justify-center shrink-0">
                      <Mail className="w-4 h-4" />
                    </div>
                    <div className="min-w-0">
                      <p className="text-xs font-bold uppercase tracking-wider text-[#64748B]">
                        Email Address
                      </p>
                      <p className="text-[14.5px] font-bold text-[#0B2345] group-hover:text-[#087FC4] mt-0.5 break-all">
                        {SITE_CONFIG.contact.email}
                      </p>
                    </div>
                  </a>

                  {/* Address */}
                  <div className="flex items-start gap-3.5 p-4 rounded-md bg-[#F8FBFE] border border-slate-200">
                    <div className="w-10 h-10 rounded-md bg-[#EAF5FC] text-[#087FC4] flex items-center justify-center shrink-0">
                      <MapPin className="w-4 h-4" />
                    </div>
                    <div>
                      <p className="text-xs font-bold uppercase tracking-wider text-[#64748B]">
                        Business Address
                      </p>
                      <p className="text-[14px] text-[#172B4D] mt-0.5 leading-relaxed">
                        {SITE_CONFIG.contact.addressLine1}
                        <br />
                        {SITE_CONFIG.contact.addressLine2}
                      </p>
                    </div>
                  </div>

                  {/* Business Hours */}
                  <div className="flex items-start gap-3.5 p-4 rounded-md bg-[#F8FBFE] border border-slate-200">
                    <div className="w-10 h-10 rounded-md bg-[#EAF5FC] text-[#087FC4] flex items-center justify-center shrink-0">
                      <Clock className="w-4 h-4" />
                    </div>
                    <div className="w-full">
                      <p className="text-xs font-bold uppercase tracking-wider text-[#64748B]">
                        Business Hours
                      </p>
                      <ul className="mt-1 space-y-1 text-[13.5px] text-[#172B4D]">
                        {SITE_CONFIG.contact.businessHours.map((row) => (
                          <li key={row.label}>
                            <strong className="text-[#0B2345]">
                              {row.label}:
                            </strong>{' '}
                            {row.value}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              </div>
            </Reveal>

            {/* Right Column: Contact Enquiry Form */}
            <Reveal delay={0.08} className="lg:col-span-7">
              <div className="bg-white border border-slate-200 rounded-lg shadow-[0_10px_32px_rgba(11,35,69,0.05)] overflow-hidden">
                <div className="bg-[#EAF5FC] border-b border-[#087FC4]/20 px-6 py-3.5 flex items-start gap-2.5">
                  <Info className="w-4 h-4 text-[#087FC4] shrink-0 mt-0.5" />
                  <p className="text-[12.5px] text-[#172B4D]">
                    <strong className="text-[#0B2345]">
                      {SITE_CONFIG.demoNotice.badge}:
                    </strong>{' '}
                    {SITE_CONFIG.demoNotice.message}
                  </p>
                </div>

                <div className="p-6 sm:p-8">
                  <div className="mb-6">
                    <h2 className="text-2xl font-extrabold text-[#0B2345]">
                      Send Us an Enquiry
                    </h2>
                    <p className="mt-1.5 text-[14.5px] text-[#64748B]">
                      Complete the form below for equipment enquiries, service
                      contracts, or technical support discussions.
                    </p>
                  </div>

                  {submitted ? (
                    <div className="py-8 text-center space-y-5">
                      <div className="w-16 h-16 mx-auto rounded-full bg-[#EAF5FC] flex items-center justify-center">
                        <CheckCircle2 className="w-9 h-9 text-[#087FC4]" />
                      </div>
                      <span className="inline-block px-3 py-1 text-[11px] font-bold uppercase tracking-[0.14em] bg-[#0B2345] text-white rounded-sm">
                        Demo Submission Confirmed (Frontend Preview)
                      </span>
                      <h3 className="text-2xl font-extrabold text-[#0B2345]">
                        Thank You, {submitted.fullName}
                      </h3>
                      <p className="text-[14.5px] text-[#64748B] max-w-md mx-auto">
                        Your{' '}
                        <strong className="text-[#172B4D]">
                          {submitted.enquiryType}
                        </strong>{' '}
                        message for{' '}
                        <strong className="text-[#172B4D]">
                          {submitted.organization}
                        </strong>{' '}
                        passed validation in Phase 1 demo mode. Once connected
                        to a backend, this form will deliver enquiries directly
                        to the Aesha Health Care team.
                      </p>
                      <button
                        type="button"
                        onClick={() => {
                          setSubmitted(null);
                          setForm(INITIAL_CONTACT);
                        }}
                        className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#0B2345] hover:bg-[#087FC4] text-white text-sm font-semibold rounded-md transition-colors cursor-pointer"
                      >
                        <RotateCcw className="w-4 h-4" />
                        <span>Send Another Message</span>
                      </button>
                    </div>
                  ) : (
                    <form
                      onSubmit={handleSubmit}
                      noValidate
                      className="space-y-5"
                    >
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                        <div>
                          <label
                            htmlFor="contact-name"
                            className="block text-xs font-semibold uppercase tracking-wide text-[#172B4D] mb-1.5"
                          >
                            Full Name *
                          </label>
                          <input
                            id="contact-name"
                            type="text"
                            value={form.fullName}
                            onChange={(e) =>
                              setForm({ ...form, fullName: e.target.value })
                            }
                            placeholder="Your full name"
                            className="w-full px-3.5 py-2.5 text-sm border border-slate-300 rounded-md focus:border-[#087FC4] focus:outline-none"
                          />
                          {errors.fullName && (
                            <p className="mt-1 text-xs text-red-600">
                              {errors.fullName}
                            </p>
                          )}
                        </div>

                        <div>
                          <label
                            htmlFor="contact-org"
                            className="block text-xs font-semibold uppercase tracking-wide text-[#172B4D] mb-1.5"
                          >
                            Organization *
                          </label>
                          <input
                            id="contact-org"
                            type="text"
                            value={form.organization}
                            onChange={(e) =>
                              setForm({ ...form, organization: e.target.value })
                            }
                            placeholder="Hospital / Diagnostic Centre / Clinic"
                            className="w-full px-3.5 py-2.5 text-sm border border-slate-300 rounded-md focus:border-[#087FC4] focus:outline-none"
                          />
                          {errors.organization && (
                            <p className="mt-1 text-xs text-red-600">
                              {errors.organization}
                            </p>
                          )}
                        </div>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                        <div>
                          <label
                            htmlFor="contact-phone"
                            className="block text-xs font-semibold uppercase tracking-wide text-[#172B4D] mb-1.5"
                          >
                            Phone Number *
                          </label>
                          <input
                            id="contact-phone"
                            type="tel"
                            value={form.phone}
                            onChange={(e) =>
                              setForm({ ...form, phone: e.target.value })
                            }
                            placeholder="+91 98XXX XXXXX"
                            className="w-full px-3.5 py-2.5 text-sm border border-slate-300 rounded-md focus:border-[#087FC4] focus:outline-none"
                          />
                          {errors.phone && (
                            <p className="mt-1 text-xs text-red-600">
                              {errors.phone}
                            </p>
                          )}
                        </div>

                        <div>
                          <label
                            htmlFor="contact-email"
                            className="block text-xs font-semibold uppercase tracking-wide text-[#172B4D] mb-1.5"
                          >
                            Email *
                          </label>
                          <input
                            id="contact-email"
                            type="email"
                            value={form.email}
                            onChange={(e) =>
                              setForm({ ...form, email: e.target.value })
                            }
                            placeholder="name@hospital.com"
                            className="w-full px-3.5 py-2.5 text-sm border border-slate-300 rounded-md focus:border-[#087FC4] focus:outline-none"
                          />
                          {errors.email && (
                            <p className="mt-1 text-xs text-red-600">
                              {errors.email}
                            </p>
                          )}
                        </div>
                      </div>

                      <div>
                        <label
                          htmlFor="contact-type"
                          className="block text-xs font-semibold uppercase tracking-wide text-[#172B4D] mb-1.5"
                        >
                          Enquiry Type *
                        </label>
                        <select
                          id="contact-type"
                          value={form.enquiryType}
                          onChange={(e) =>
                            setForm({
                              ...form,
                              enquiryType: e.target.value as EnquiryPresetType,
                            })
                          }
                          className="w-full px-3.5 py-2.5 text-sm border border-slate-300 rounded-md bg-white focus:border-[#087FC4] focus:outline-none"
                        >
                          {ENQUIRY_TYPES.map((type) => (
                            <option key={type} value={type}>
                              {type}
                            </option>
                          ))}
                        </select>
                      </div>

                      <div>
                        <label
                          htmlFor="contact-message"
                          className="block text-xs font-semibold uppercase tracking-wide text-[#172B4D] mb-1.5"
                        >
                          Message *
                        </label>
                        <textarea
                          id="contact-message"
                          rows={4}
                          value={form.message}
                          onChange={(e) =>
                            setForm({ ...form, message: e.target.value })
                          }
                          placeholder="Tell us how Aesha Health Care can support your medical imaging requirements..."
                          className="w-full px-3.5 py-2.5 text-sm border border-slate-300 rounded-md focus:border-[#087FC4] focus:outline-none resize-none"
                        />
                        {errors.message && (
                          <p className="mt-1 text-xs text-red-600">
                            {errors.message}
                          </p>
                        )}
                      </div>

                      <div className="pt-1 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                        <button
                          type="submit"
                          className="inline-flex items-center justify-center gap-2 px-7 py-3.5 bg-[#087FC4] hover:bg-[#06659D] text-white text-[15px] font-semibold rounded-md transition-colors cursor-pointer"
                        >
                          <Send className="w-4 h-4" />
                          <span>Send Enquiry</span>
                        </button>
                        <a
                          href={SITE_CONFIG.contact.phoneHref}
                          className="text-sm font-semibold text-[#0B2345] hover:text-[#087FC4] inline-flex items-center gap-1.5"
                        >
                          <Phone className="w-4 h-4 text-[#087FC4]" />
                          <span>Prefer calling? {SITE_CONFIG.contact.phoneDisplay}</span>
                        </a>
                      </div>
                    </form>
                  )}
                </div>
              </div>
            </Reveal>
          </div>

          {/* Google Maps Editable Placeholder */}
          <Reveal className="mt-12">
            <div className="rounded-lg border border-slate-200 bg-white overflow-hidden">
              <div className="px-6 py-4 border-b border-slate-200 flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-2.5">
                  <MapPin className="w-5 h-5 text-[#087FC4]" />
                  <h2 className="text-base font-bold text-[#0B2345]">
                    Office Location Map (Editable Google Maps Placeholder)
                  </h2>
                </div>
                <span className="text-xs font-medium text-[#64748B]">
                  Ready for verified Google Maps Embed
                </span>
              </div>

              <div className="relative h-[280px] sm:h-[320px] bg-[#EAF5FC] bg-medical-grid-light flex items-center justify-center p-6 text-center">
                <div className="max-w-lg bg-white/95 backdrop-blur-xs border border-slate-200 rounded-lg p-6 shadow-sm">
                  <div className="w-12 h-12 mx-auto rounded-full bg-[#0B2345] text-white flex items-center justify-center mb-3">
                    <MapPin className="w-6 h-6 text-[#69C4F8]" />
                  </div>
                  <p className="text-base font-bold text-[#0B2345]">
                    {SITE_CONFIG.companyName}
                  </p>
                  <p className="mt-1 text-sm text-[#172B4D]">
                    {SITE_CONFIG.contact.addressLine1}
                    <br />
                    {SITE_CONFIG.contact.addressLine2}
                  </p>
                  <p className="mt-3 text-xs text-[#64748B]">
                    {SITE_CONFIG.contact.mapPlaceholderNote}
                  </p>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </PageTransition>
  );
};

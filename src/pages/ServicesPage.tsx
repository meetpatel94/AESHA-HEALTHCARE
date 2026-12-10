import React, { useState } from 'react';
import {
  ClipboardCheck,
  ShieldCheck,
  CalendarClock,
  CheckCircle2,
  ArrowRight,
  Wrench,
  Send,
  Info,
  RotateCcw,
} from 'lucide-react';
import {
  SERVICES,
  MACHINE_MODEL_OPTIONS,
  ServiceCode,
} from '../data/services';
import { SITE_CONFIG } from '../config/siteConfig';
import { PageTransition, Reveal } from '../components/MotionPrimitives';
import { usePageMeta } from '../hooks/usePageMeta';

interface ServiceFormState {
  fullName: string;
  facilityName: string;
  mobile: string;
  email: string;
  city: string;
  machineModel: string;
  serviceType: ServiceCode;
  message: string;
}

const INITIAL_FORM: ServiceFormState = {
  fullName: '',
  facilityName: '',
  mobile: '',
  email: '',
  city: '',
  machineModel: '',
  serviceType: 'AMC',
  message: '',
};

const SERVICE_ICONS = {
  AMC: ClipboardCheck,
  CMC: ShieldCheck,
  PMS: CalendarClock,
};

export const ServicesPage: React.FC = () => {
  const [form, setForm] = useState<ServiceFormState>(INITIAL_FORM);
  const [errors, setErrors] = useState<
    Partial<Record<keyof ServiceFormState, string>>
  >({});
  const [submittedRecord, setSubmittedRecord] =
    useState<ServiceFormState | null>(null);

  usePageMeta({
    title: 'AMC, CMC & Preventive Maintenance Services (PMS)',
    description:
      'Annual Maintenance Contracts (AMC), Comprehensive Maintenance Contracts (CMC), and Preventive Maintenance Services (PMS) for Fujifilm medical imaging equipment by Aesha Health Care.',
  });

  const jumpToFormWithService = (code: ServiceCode) => {
    setForm((prev) => ({ ...prev, serviceType: code }));
    setSubmittedRecord(null);
    const el = document.getElementById('service-form');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const validate = (): boolean => {
    const next: Partial<Record<keyof ServiceFormState, string>> = {};
    if (!form.fullName.trim()) next.fullName = 'Full name is required.';
    if (!form.facilityName.trim())
      next.facilityName = 'Hospital or diagnostic centre name is required.';
    if (!form.mobile.trim() || form.mobile.replace(/\D/g, '').length < 10)
      next.mobile = 'Please enter a valid 10-digit mobile number.';
    if (
      !form.email.trim() ||
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())
    )
      next.email = 'Please enter a valid email address.';
    if (!form.city.trim()) next.city = 'City is required.';
    if (!form.machineModel)
      next.machineModel = 'Please select your machine model.';
    if (!form.message.trim() || form.message.trim().length < 10)
      next.message = 'Please describe your service requirement (min. 10 characters).';
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    // Phase 1 Frontend Demo Submission (cleanly separated from future backend API)
    setSubmittedRecord({ ...form });
  };

  return (
    <PageTransition>
      {/* Hero Banner */}
      <section className="relative bg-[#0B2345] text-white pt-32 pb-16 lg:pt-36 lg:pb-20 overflow-hidden">
        <div className="absolute inset-0 bg-medical-grid pointer-events-none" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-7">
              <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#7CC7F5] mb-3">
                Technical Support & Maintenance
              </p>
              <h1 className="text-3xl sm:text-4xl lg:text-[44px] font-extrabold leading-[1.12] text-white">
                Maintenance & Preventive Care for Medical Imaging Systems
              </h1>
              <p className="mt-4 text-[16px] leading-relaxed text-slate-300 max-w-2xl">
                Aesha Health Care provides structured Annual Maintenance
                Contracts (AMC), Comprehensive Maintenance Contracts (CMC), and
                Preventive Maintenance Services (PMS) to help hospitals and
                diagnostic centres protect equipment reliability.
              </p>

              {/* Quick Anchor Pills */}
              <div className="mt-7 flex flex-wrap gap-2.5">
                {SERVICES.map((s) => (
                  <a
                    key={s.code}
                    href={`#${s.code.toLowerCase()}`}
                    className="inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold uppercase tracking-wider bg-white/[0.08] hover:bg-[#087FC4] border border-white/15 rounded-md transition-colors"
                  >
                    <span>{s.code}</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </a>
                ))}
                <a
                  href="#service-form"
                  className="inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold uppercase tracking-wider bg-[#087FC4] hover:bg-[#06659D] text-white rounded-md transition-colors"
                >
                  <Wrench className="w-3.5 h-3.5" />
                  <span>Submit Service Request</span>
                </a>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="rounded-lg overflow-hidden border border-white/15 shadow-[0_20px_50px_rgba(3,12,28,0.45)]">
                <img
                  src="/images/service-engineer.jpg"
                  alt="Field technical specialist conducting preventive maintenance diagnostics on medical imaging hardware"
                  className="w-full h-[250px] sm:h-[300px] object-cover object-center"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Detailed Sections for AMC, CMC, PMS */}
      <section className="py-16 lg:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          {SERVICES.map((service, index) => {
            const Icon = SERVICE_ICONS[service.code];
            const isEven = index % 2 === 1;
            return (
              <Reveal
                key={service.code}
                className="scroll-mt-28"
              >
                <div
                  id={service.code.toLowerCase()}
                  className={`rounded-lg border border-slate-200 overflow-hidden ${
                    isEven ? 'bg-[#F8FBFE]' : 'bg-white'
                  }`}
                >
                  <div className="grid grid-cols-1 lg:grid-cols-12">
                    {/* Left Primary Info */}
                    <div className="lg:col-span-7 p-6 sm:p-8 lg:p-10">
                      <div className="flex items-center gap-3.5 mb-5">
                        <div className="w-12 h-12 rounded-md bg-[#0B2345] text-white flex items-center justify-center shrink-0">
                          <Icon className="w-6 h-6 text-[#69C4F8]" />
                        </div>
                        <div>
                          <span className="text-xs font-bold uppercase tracking-[0.14em] text-[#087FC4]">
                            Service Plan {service.code}
                          </span>
                          <h2 className="text-2xl sm:text-[28px] font-extrabold text-[#0B2345] leading-tight">
                            {service.title}
                          </h2>
                        </div>
                      </div>

                      <p className="text-[15.5px] leading-relaxed text-[#64748B]">
                        {service.detailedSummary}
                      </p>

                      <div className="mt-6">
                        <h3 className="text-xs font-bold uppercase tracking-[0.14em] text-[#0B2345] mb-3.5">
                          Key Service Focus
                        </h3>
                        <ul className="space-y-2.5">
                          {service.focusAreas.map((point) => (
                            <li
                              key={point}
                              className="flex items-start gap-2.5 text-[14.5px] text-[#172B4D]"
                            >
                              <CheckCircle2 className="w-4 h-4 text-[#087FC4] shrink-0 mt-1" />
                              <span>{point}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div className="mt-7 pt-6 border-t border-slate-200/80 flex flex-wrap items-center justify-between gap-4">
                        <div className="text-[13px] text-[#64748B]">
                          <strong className="text-[#0B2345]">Supported Systems:</strong>{' '}
                          {service.supportedEquipment}
                        </div>
                        <button
                          type="button"
                          onClick={() => jumpToFormWithService(service.code)}
                          className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#087FC4] hover:bg-[#06659D] text-white text-sm font-semibold rounded-md transition-colors cursor-pointer"
                        >
                          <span>Request {service.code} Support</span>
                          <ArrowRight className="w-4 h-4" />
                        </button>
                      </div>
                    </div>

                    {/* Right Editable Contract Terms Panel */}
                    <div className="lg:col-span-5 bg-[#0B2345] text-white p-6 sm:p-8 lg:p-10 flex flex-col justify-between">
                      <div>
                        <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#7CC7F5]">
                          Contract Structure (Editable Placeholders)
                        </p>
                        <h3 className="text-lg font-bold text-white mt-1.5 mb-5">
                          {service.fullName} Terms Overview
                        </h3>

                        <div className="space-y-4">
                          {service.editableScopePlaceholders.map((item) => (
                            <div
                              key={item.term}
                              className="p-4 rounded-md bg-white/[0.05] border border-white/10"
                            >
                              <p className="text-xs font-bold uppercase tracking-wider text-[#9ED3F5]">
                                {item.term}
                              </p>
                              <p className="mt-1.5 text-[13.5px] text-slate-300 leading-relaxed">
                                {item.detail}
                              </p>
                            </div>
                          ))}
                        </div>
                      </div>

                      <p className="mt-6 text-[12px] text-slate-400">
                        Final contract scope, pricing, and servicing schedules
                        are confirmed in writing after discussing your installed
                        equipment requirements.
                      </p>
                    </div>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </section>

      {/* Service Enquiry Form Section */}
      <section
        id="service-form"
        className="scroll-mt-24 py-16 lg:py-24 bg-[#F4F9FD] border-t border-slate-200"
      >
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal className="text-center max-w-2xl mx-auto mb-10">
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#087FC4] mb-2">
              Schedule Maintenance Support
            </p>
            <h2 className="text-3xl sm:text-[36px] font-extrabold text-[#0B2345]">
              Service Enquiry Form
            </h2>
            <p className="mt-3 text-[15px] text-[#64748B]">
              Provide your facility and machine model details to request AMC,
              CMC, or Preventive Maintenance Service coordination from Aesha
              Health Care.
            </p>
          </Reveal>

          <Reveal className="bg-white border border-slate-200 rounded-lg shadow-[0_12px_36px_rgba(11,35,69,0.06)] overflow-hidden">
            {/* Phase 1 Frontend Banner */}
            <div className="bg-[#EAF5FC] border-b border-[#087FC4]/20 px-6 py-3.5 flex items-start gap-2.5">
              <Info className="w-4 h-4 text-[#087FC4] shrink-0 mt-0.5" />
              <p className="text-[12.5px] text-[#172B4D]">
                <strong className="text-[#0B2345]">
                  {SITE_CONFIG.demoNotice.badge}:
                </strong>{' '}
                {SITE_CONFIG.demoNotice.message}
              </p>
            </div>

            <div className="p-6 sm:p-8 lg:p-10">
              {submittedRecord ? (
                <div className="py-6 space-y-6">
                  <div className="flex flex-col items-center text-center">
                    <div className="w-16 h-16 rounded-full bg-[#EAF5FC] flex items-center justify-center mb-4">
                      <CheckCircle2 className="w-9 h-9 text-[#087FC4]" />
                    </div>
                    <span className="px-3 py-1 text-[11px] font-bold uppercase tracking-[0.14em] bg-[#0B2345] text-white rounded-sm">
                      Demo Submission Confirmed (Frontend Preview)
                    </span>
                    <h3 className="mt-3 text-2xl font-extrabold text-[#0B2345]">
                      Service Request Validated
                    </h3>
                    <p className="mt-2 text-[14.5px] text-[#64748B] max-w-lg">
                      Thank you,{' '}
                      <strong className="text-[#172B4D]">
                        {submittedRecord.fullName}
                      </strong>
                      . Below is a summary of your validated{' '}
                      <strong className="text-[#172B4D]">
                        {submittedRecord.serviceType}
                      </strong>{' '}
                      request. No data was transmitted to an external server in
                      Phase 1 demo mode.
                    </p>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 p-5 rounded-md bg-[#F8FBFE] border border-slate-200 text-[13.5px]">
                    <div>
                      <span className="text-[#64748B]">Facility:</span>{' '}
                      <strong className="text-[#0B2345]">
                        {submittedRecord.facilityName}
                      </strong>
                    </div>
                    <div>
                      <span className="text-[#64748B]">City:</span>{' '}
                      <strong className="text-[#0B2345]">
                        {submittedRecord.city}
                      </strong>
                    </div>
                    <div>
                      <span className="text-[#64748B]">Machine Model:</span>{' '}
                      <strong className="text-[#0B2345]">
                        {submittedRecord.machineModel}
                      </strong>
                    </div>
                    <div>
                      <span className="text-[#64748B]">Service Type:</span>{' '}
                      <strong className="text-[#087FC4]">
                        {submittedRecord.serviceType}
                      </strong>
                    </div>
                    <div>
                      <span className="text-[#64748B]">Mobile:</span>{' '}
                      <strong className="text-[#0B2345]">
                        {submittedRecord.mobile}
                      </strong>
                    </div>
                    <div>
                      <span className="text-[#64748B]">Email:</span>{' '}
                      <strong className="text-[#0B2345]">
                        {submittedRecord.email}
                      </strong>
                    </div>
                  </div>

                  <div className="text-center">
                    <button
                      type="button"
                      onClick={() => {
                        setSubmittedRecord(null);
                        setForm(INITIAL_FORM);
                      }}
                      className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#0B2345] hover:bg-[#087FC4] text-white text-sm font-semibold rounded-md transition-colors cursor-pointer"
                    >
                      <RotateCcw className="w-4 h-4" />
                      <span>Submit Another Service Request</span>
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-5">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    {/* Full Name */}
                    <div>
                      <label
                        htmlFor="srv-fullname"
                        className="block text-xs font-semibold uppercase tracking-wide text-[#172B4D] mb-1.5"
                      >
                        Full Name *
                      </label>
                      <input
                        id="srv-fullname"
                        type="text"
                        value={form.fullName}
                        onChange={(e) =>
                          setForm({ ...form, fullName: e.target.value })
                        }
                        placeholder="Enter your full name"
                        className="w-full px-3.5 py-2.5 text-sm border border-slate-300 rounded-md focus:border-[#087FC4] focus:outline-none"
                      />
                      {errors.fullName && (
                        <p className="mt-1 text-xs text-red-600">
                          {errors.fullName}
                        </p>
                      )}
                    </div>

                    {/* Hospital / Diagnostic Centre Name */}
                    <div>
                      <label
                        htmlFor="srv-facility"
                        className="block text-xs font-semibold uppercase tracking-wide text-[#172B4D] mb-1.5"
                      >
                        Hospital / Diagnostic Centre Name *
                      </label>
                      <input
                        id="srv-facility"
                        type="text"
                        value={form.facilityName}
                        onChange={(e) =>
                          setForm({ ...form, facilityName: e.target.value })
                        }
                        placeholder="Hospital or diagnostic centre"
                        className="w-full px-3.5 py-2.5 text-sm border border-slate-300 rounded-md focus:border-[#087FC4] focus:outline-none"
                      />
                      {errors.facilityName && (
                        <p className="mt-1 text-xs text-red-600">
                          {errors.facilityName}
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
                    {/* Mobile Number */}
                    <div>
                      <label
                        htmlFor="srv-mobile"
                        className="block text-xs font-semibold uppercase tracking-wide text-[#172B4D] mb-1.5"
                      >
                        Mobile Number *
                      </label>
                      <input
                        id="srv-mobile"
                        type="tel"
                        value={form.mobile}
                        onChange={(e) =>
                          setForm({ ...form, mobile: e.target.value })
                        }
                        placeholder="+91 98XXX XXXXX"
                        className="w-full px-3.5 py-2.5 text-sm border border-slate-300 rounded-md focus:border-[#087FC4] focus:outline-none"
                      />
                      {errors.mobile && (
                        <p className="mt-1 text-xs text-red-600">
                          {errors.mobile}
                        </p>
                      )}
                    </div>

                    {/* Email Address */}
                    <div>
                      <label
                        htmlFor="srv-email"
                        className="block text-xs font-semibold uppercase tracking-wide text-[#172B4D] mb-1.5"
                      >
                        Email Address *
                      </label>
                      <input
                        id="srv-email"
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

                    {/* City */}
                    <div>
                      <label
                        htmlFor="srv-city"
                        className="block text-xs font-semibold uppercase tracking-wide text-[#172B4D] mb-1.5"
                      >
                        City *
                      </label>
                      <input
                        id="srv-city"
                        type="text"
                        value={form.city}
                        onChange={(e) =>
                          setForm({ ...form, city: e.target.value })
                        }
                        placeholder="Enter city"
                        className="w-full px-3.5 py-2.5 text-sm border border-slate-300 rounded-md focus:border-[#087FC4] focus:outline-none"
                      />
                      {errors.city && (
                        <p className="mt-1 text-xs text-red-600">
                          {errors.city}
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    {/* Machine Model */}
                    <div>
                      <label
                        htmlFor="srv-model"
                        className="block text-xs font-semibold uppercase tracking-wide text-[#172B4D] mb-1.5"
                      >
                        Machine Model *
                      </label>
                      <select
                        id="srv-model"
                        value={form.machineModel}
                        onChange={(e) =>
                          setForm({ ...form, machineModel: e.target.value })
                        }
                        className="w-full px-3.5 py-2.5 text-sm border border-slate-300 rounded-md bg-white focus:border-[#087FC4] focus:outline-none"
                      >
                        <option value="">Select Fujifilm Machine Model</option>
                        {MACHINE_MODEL_OPTIONS.map((model) => (
                          <option key={model} value={model}>
                            {model}
                          </option>
                        ))}
                      </select>
                      {errors.machineModel && (
                        <p className="mt-1 text-xs text-red-600">
                          {errors.machineModel}
                        </p>
                      )}
                    </div>

                    {/* Service Type (AMC / CMC / PMS) */}
                    <div>
                      <span className="block text-xs font-semibold uppercase tracking-wide text-[#172B4D] mb-1.5">
                        Service Type *
                      </span>
                      <div className="grid grid-cols-3 gap-2">
                        {(['AMC', 'CMC', 'PMS'] as ServiceCode[]).map(
                          (code) => (
                            <button
                              key={code}
                              type="button"
                              onClick={() =>
                                setForm({ ...form, serviceType: code })
                              }
                              className={`py-2.5 text-sm font-bold rounded-md border transition-colors cursor-pointer ${
                                form.serviceType === code
                                  ? 'bg-[#0B2345] text-white border-[#0B2345]'
                                  : 'bg-white text-[#172B4D] border-slate-300 hover:border-[#087FC4]'
                              }`}
                            >
                              {code}
                            </button>
                          )
                        )}
                      </div>
                    </div>
                  </div>

                  {/* Message */}
                  <div>
                    <label
                      htmlFor="srv-message"
                      className="block text-xs font-semibold uppercase tracking-wide text-[#172B4D] mb-1.5"
                    >
                      Message / Service Details *
                    </label>
                    <textarea
                      id="srv-message"
                      rows={4}
                      value={form.message}
                      onChange={(e) =>
                        setForm({ ...form, message: e.target.value })
                      }
                      placeholder="Share details about your installed machine status, desired maintenance contract, or preventive servicing schedule..."
                      className="w-full px-3.5 py-2.5 text-sm border border-slate-300 rounded-md focus:border-[#087FC4] focus:outline-none resize-none"
                    />
                    {errors.message && (
                      <p className="mt-1 text-xs text-red-600">
                        {errors.message}
                      </p>
                    )}
                  </div>

                  <div className="pt-2">
                    <button
                      type="submit"
                      className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-3.5 bg-[#087FC4] hover:bg-[#06659D] text-white text-[15px] font-semibold rounded-md shadow-[0_8px_24px_rgba(8,127,196,0.28)] transition-colors cursor-pointer"
                    >
                      <Send className="w-4 h-4" />
                      <span>Submit Service Request</span>
                    </button>
                  </div>
                </form>
              )}
            </div>
          </Reveal>
        </div>
      </section>
    </PageTransition>
  );
};

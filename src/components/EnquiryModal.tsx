import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, CheckCircle2, Info, Send } from 'lucide-react';
import {
  useEnquiryModal,
  EnquiryPresetType,
} from '../context/EnquiryModalContext';
import { MACHINE_MODEL_OPTIONS } from '../data/services';
import { SITE_CONFIG } from '../config/siteConfig';
import { EASE_PREMIUM } from './MotionPrimitives';

interface ModalFormState {
  fullName: string;
  organization: string;
  phone: string;
  email: string;
  enquiryType: EnquiryPresetType;
  model: string;
  message: string;
}

const ENQUIRY_TYPES: EnquiryPresetType[] = [
  'Product Sales',
  'AMC',
  'CMC',
  'PMS',
  'General Enquiry',
];

export const EnquiryModal: React.FC = () => {
  const { isOpen, options, closeEnquiryModal } = useEnquiryModal();
  const [form, setForm] = useState<ModalFormState>({
    fullName: '',
    organization: '',
    phone: '',
    email: '',
    enquiryType: 'Product Sales',
    model: '',
    message: '',
  });
  const [errors, setErrors] = useState<Partial<Record<keyof ModalFormState, string>>>({});
  const [submitted, setSubmitted] = useState(false);

  // Sync preset options whenever modal opens
  useEffect(() => {
    if (isOpen) {
      setSubmitted(false);
      setErrors({});
      setForm({
        fullName: '',
        organization: '',
        phone: '',
        email: '',
        enquiryType: options.enquiryType ?? 'Product Sales',
        model: options.productOrModel ?? '',
        message: '',
      });
    }
  }, [isOpen, options]);

  // Escape key + body scroll lock
  useEffect(() => {
    if (!isOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeEnquiryModal();
    };
    window.addEventListener('keydown', handleKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKey);
    };
  }, [isOpen, closeEnquiryModal]);

  const validate = (): boolean => {
    const next: Partial<Record<keyof ModalFormState, string>> = {};
    if (!form.fullName.trim()) next.fullName = 'Please enter your full name.';
    if (!form.organization.trim())
      next.organization = 'Please enter your hospital or diagnostic centre name.';
    if (!form.phone.trim() || form.phone.replace(/\D/g, '').length < 10)
      next.phone = 'Please enter a valid 10-digit phone number.';
    if (
      !form.email.trim() ||
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())
    )
      next.email = 'Please enter a valid email address.';
    if (!form.message.trim() || form.message.trim().length < 10)
      next.message = 'Please provide brief details about your requirement.';
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    // Phase 1 Demo Submission (frontend-only, separated from future backend API)
    setSubmitted(true);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-labelledby="enquiry-modal-title"
        >
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeEnquiryModal}
            className="fixed inset-0 bg-[#0B2345]/70 backdrop-blur-xs"
          />

          {/* Modal Panel */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 12 }}
            transition={{ duration: 0.25, ease: EASE_PREMIUM }}
            className="relative z-10 w-full max-w-xl max-h-[92vh] overflow-y-auto bg-white rounded-lg shadow-[0_24px_70px_rgba(11,35,69,0.28)] border border-slate-200"
          >
            {/* Header */}
            <div className="sticky top-0 z-10 bg-[#0B2345] text-white px-6 py-5 flex items-start justify-between gap-4">
              <div>
                <p className="text-[11px] font-bold uppercase tracking-[0.15em] text-[#7CC7F5]">
                  Aesha Health Care Enquiry
                </p>
                <h2
                  id="enquiry-modal-title"
                  className="text-xl font-bold mt-1 text-white"
                >
                  {options.title ?? 'Request a Quote or Consultation'}
                </h2>
                {options.subtitle && (
                  <p className="text-[13px] text-slate-300 mt-1">
                    {options.subtitle}
                  </p>
                )}
              </div>
              <button
                type="button"
                onClick={closeEnquiryModal}
                aria-label="Close modal"
                className="p-2 rounded-md text-slate-300 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-6">
              {submitted ? (
                <div className="py-6 text-center space-y-5">
                  <div className="w-14 h-14 mx-auto rounded-full bg-[#EAF5FC] flex items-center justify-center">
                    <CheckCircle2 className="w-8 h-8 text-[#087FC4]" />
                  </div>
                  <div className="space-y-2">
                    <h3 className="text-xl font-bold text-[#0B2345]">
                      Demo Enquiry Recorded
                    </h3>
                    <p className="text-[14px] text-[#64748B] max-w-md mx-auto">
                      Thank you, <strong className="text-[#172B4D]">{form.fullName}</strong>.
                      Your <strong className="text-[#172B4D]">{form.enquiryType}</strong>{' '}
                      request for{' '}
                      <strong className="text-[#172B4D]">{form.organization}</strong>{' '}
                      passed frontend validation.
                    </p>
                  </div>

                  {/* Clear separation of demo behavior vs live backend */}
                  <div className="text-left p-4 rounded-md bg-[#F4F9FD] border border-[#087FC4]/25 flex items-start gap-3">
                    <Info className="w-5 h-5 text-[#087FC4] shrink-0 mt-0.5" />
                    <div className="text-[13px] text-[#172B4D] space-y-1">
                      <p className="font-semibold text-[#0B2345]">
                        {SITE_CONFIG.demoNotice.badge}
                      </p>
                      <p className="text-[#64748B]">
                        {SITE_CONFIG.demoNotice.message}
                      </p>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={closeEnquiryModal}
                    className="inline-flex items-center justify-center px-6 py-2.5 bg-[#0B2345] text-white text-sm font-semibold rounded-md hover:bg-[#087FC4] transition-colors cursor-pointer"
                  >
                    Close Window
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label
                        htmlFor="modal-name"
                        className="block text-xs font-semibold uppercase tracking-wide text-[#172B4D] mb-1.5"
                      >
                        Full Name *
                      </label>
                      <input
                        id="modal-name"
                        type="text"
                        value={form.fullName}
                        onChange={(e) =>
                          setForm({ ...form, fullName: e.target.value })
                        }
                        placeholder="Dr. / Mr. / Ms. Full Name"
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
                        htmlFor="modal-org"
                        className="block text-xs font-semibold uppercase tracking-wide text-[#172B4D] mb-1.5"
                      >
                        Hospital / Diagnostic Centre *
                      </label>
                      <input
                        id="modal-org"
                        type="text"
                        value={form.organization}
                        onChange={(e) =>
                          setForm({ ...form, organization: e.target.value })
                        }
                        placeholder="Facility Name"
                        className="w-full px-3.5 py-2.5 text-sm border border-slate-300 rounded-md focus:border-[#087FC4] focus:outline-none"
                      />
                      {errors.organization && (
                        <p className="mt-1 text-xs text-red-600">
                          {errors.organization}
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label
                        htmlFor="modal-phone"
                        className="block text-xs font-semibold uppercase tracking-wide text-[#172B4D] mb-1.5"
                      >
                        Phone Number *
                      </label>
                      <input
                        id="modal-phone"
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
                        htmlFor="modal-email"
                        className="block text-xs font-semibold uppercase tracking-wide text-[#172B4D] mb-1.5"
                      >
                        Email Address *
                      </label>
                      <input
                        id="modal-email"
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

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label
                        htmlFor="modal-type"
                        className="block text-xs font-semibold uppercase tracking-wide text-[#172B4D] mb-1.5"
                      >
                        Enquiry Type *
                      </label>
                      <select
                        id="modal-type"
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
                        htmlFor="modal-model"
                        className="block text-xs font-semibold uppercase tracking-wide text-[#172B4D] mb-1.5"
                      >
                        Equipment Model (Optional)
                      </label>
                      <select
                        id="modal-model"
                        value={form.model}
                        onChange={(e) =>
                          setForm({ ...form, model: e.target.value })
                        }
                        className="w-full px-3.5 py-2.5 text-sm border border-slate-300 rounded-md bg-white focus:border-[#087FC4] focus:outline-none"
                      >
                        <option value="">Select Equipment Model</option>
                        {MACHINE_MODEL_OPTIONS.map((m) => (
                          <option key={m} value={m}>
                            {m}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="modal-message"
                      className="block text-xs font-semibold uppercase tracking-wide text-[#172B4D] mb-1.5"
                    >
                      Requirement Details *
                    </label>
                    <textarea
                      id="modal-message"
                      rows={3}
                      value={form.message}
                      onChange={(e) =>
                        setForm({ ...form, message: e.target.value })
                      }
                      placeholder="Tell us about your imaging equipment or maintenance support requirements..."
                      className="w-full px-3.5 py-2.5 text-sm border border-slate-300 rounded-md focus:border-[#087FC4] focus:outline-none resize-none"
                    />
                    {errors.message && (
                      <p className="mt-1 text-xs text-red-600">
                        {errors.message}
                      </p>
                    )}
                  </div>

                  <p className="text-[12px] text-[#64748B] bg-slate-50 border border-slate-200 rounded-md px-3 py-2">
                    Phase 1 Demo Mode: Form validation runs locally in your browser without sending data to a backend server.
                  </p>

                  <div className="flex items-center justify-end gap-3 pt-2">
                    <button
                      type="button"
                      onClick={closeEnquiryModal}
                      className="px-4 py-2.5 text-sm font-medium text-[#64748B] hover:text-[#0B2345] transition-colors cursor-pointer"
                    >
                      Cancel
                    </button>
                    <button
                      type="submit"
                      className="inline-flex items-center gap-2 px-6 py-2.5 bg-[#087FC4] hover:bg-[#06659D] text-white text-sm font-semibold rounded-md transition-colors cursor-pointer"
                    >
                      <Send className="w-4 h-4" />
                      Submit Enquiry
                    </button>
                  </div>
                </form>
              )}
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Send, Loader2, CheckCircle2 } from 'lucide-react';
import { EASE_PREMIUM } from './MotionPrimitives';
import { useToast } from './NotificationToast';
import type { ServiceRequest, ServiceRequestPriority } from '../types';

interface ServiceRequestFormProps {
  /** Prefilled values (e.g. logged-in customer details). */
  defaults?: Partial<Pick<ServiceRequest, 'customerName' | 'hospitalName' | 'machineModel' | 'machineSerial'>>;
  onSubmit?: (request: ServiceRequest) => void;
}

const REQUEST_TYPES: ServiceRequest['requestType'][] = [
  'Breakdown',
  'AMC Support',
  'CMC Support',
  'PMS Visit',
  'Installation',
  'Other',
];

const PRIORITIES: ServiceRequestPriority[] = ['Low', 'Medium', 'High', 'Critical'];

const fieldClass =
  'w-full px-3.5 py-2.5 rounded-lg border border-slate-300 bg-white text-[14.5px] text-[#172B4D] placeholder:text-slate-400 focus:border-[#087FC4] focus:ring-2 focus:ring-[#087FC4]/20 outline-none transition-all';

/**
 * Reusable "Raise Service Request" form.
 * Submissions are kept in local demo state — swap `onSubmit`
 * for an API call when the backend is available.
 */
export const ServiceRequestForm: React.FC<ServiceRequestFormProps> = ({
  defaults,
  onSubmit,
}) => {
  const { showToast } = useToast();
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const [form, setForm] = useState({
    customerName: defaults?.customerName ?? '',
    hospitalName: defaults?.hospitalName ?? '',
    machineModel: defaults?.machineModel ?? '',
    machineSerial: defaults?.machineSerial ?? '',
    requestType: 'Breakdown' as ServiceRequest['requestType'],
    priority: 'Medium' as ServiceRequestPriority,
    description: '',
  });

  const set = <K extends keyof typeof form>(key: K, value: (typeof form)[K]) =>
    setForm((prev) => ({ ...prev, [key]: value }));

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (submitting) return;
    setSubmitting(true);

    const request: ServiceRequest = {
      id: `SR-${Date.now().toString().slice(-5)}`,
      ...form,
      status: 'Submitted',
      submittedAt: new Date().toISOString().slice(0, 10),
    };

    // Simulated submit latency (demo).
    window.setTimeout(() => {
      setSubmitting(false);
      setSubmitted(true);
      onSubmit?.(request);
      showToast({
        type: 'success',
        title: 'Service request submitted',
        message: `Reference ${request.id} — our team will review it shortly (demo).`,
      });
    }, 700);
  };

  if (submitted) {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.97 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.4, ease: EASE_PREMIUM }}
        className="flex flex-col items-center text-center px-6 py-14 rounded-xl bg-white border border-slate-200"
      >
        <div className="w-14 h-14 rounded-full bg-emerald-50 border border-emerald-200 flex items-center justify-center text-emerald-600 mb-4">
          <CheckCircle2 className="w-7 h-7" />
        </div>
        <h3 className="text-lg font-extrabold text-[#0B2345]">
          Request received
        </h3>
        <p className="mt-2 text-[14px] text-[#64748B] max-w-sm">
          Your demo service request has been logged. A service coordinator would
          normally contact you to confirm scheduling.
        </p>
        <button
          type="button"
          onClick={() => setSubmitted(false)}
          className="mt-6 px-5 py-2.5 rounded-lg border border-slate-300 text-[14px] font-bold text-[#0B2345] hover:border-[#087FC4] hover:text-[#087FC4] transition-colors cursor-pointer"
        >
          Raise another request
        </button>
      </motion.div>
    );
  }

  return (
    <motion.form
      onSubmit={handleSubmit}
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45, ease: EASE_PREMIUM }}
      className="bg-white rounded-xl border border-slate-200 shadow-[0_2px_12px_rgba(11,35,69,0.04)] p-5 sm:p-7"
    >
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label htmlFor="sr-customer" className="block text-[13px] font-bold text-[#0B2345] mb-1.5">
            Customer Name *
          </label>
          <input
            id="sr-customer"
            required
            value={form.customerName}
            onChange={(e) => set('customerName', e.target.value)}
            placeholder="Your full name"
            className={fieldClass}
          />
        </div>
        <div>
          <label htmlFor="sr-hospital" className="block text-[13px] font-bold text-[#0B2345] mb-1.5">
            Hospital / Centre Name *
          </label>
          <input
            id="sr-hospital"
            required
            value={form.hospitalName}
            onChange={(e) => set('hospitalName', e.target.value)}
            placeholder="Hospital or diagnostic centre"
            className={fieldClass}
          />
        </div>
        <div>
          <label htmlFor="sr-model" className="block text-[13px] font-bold text-[#0B2345] mb-1.5">
            Machine Model *
          </label>
          <input
            id="sr-model"
            required
            value={form.machineModel}
            onChange={(e) => set('machineModel', e.target.value)}
            placeholder="e.g. Fujifilm Prima T"
            className={fieldClass}
          />
        </div>
        <div>
          <label htmlFor="sr-serial" className="block text-[13px] font-bold text-[#0B2345] mb-1.5">
            Machine Serial Number *
          </label>
          <input
            id="sr-serial"
            required
            value={form.machineSerial}
            onChange={(e) => set('machineSerial', e.target.value)}
            placeholder="Equipment serial number"
            className={fieldClass}
          />
        </div>
        <div>
          <label htmlFor="sr-type" className="block text-[13px] font-bold text-[#0B2345] mb-1.5">
            Request Type *
          </label>
          <select
            id="sr-type"
            value={form.requestType}
            onChange={(e) => set('requestType', e.target.value as ServiceRequest['requestType'])}
            className={fieldClass}
          >
            {REQUEST_TYPES.map((t) => (
              <option key={t} value={t}>
                {t}
              </option>
            ))}
          </select>
        </div>
        <div>
          <label htmlFor="sr-priority" className="block text-[13px] font-bold text-[#0B2345] mb-1.5">
            Priority *
          </label>
          <select
            id="sr-priority"
            value={form.priority}
            onChange={(e) => set('priority', e.target.value as ServiceRequestPriority)}
            className={fieldClass}
          >
            {PRIORITIES.map((p) => (
              <option key={p} value={p}>
                {p}
              </option>
            ))}
          </select>
        </div>
        <div className="sm:col-span-2">
          <label htmlFor="sr-description" className="block text-[13px] font-bold text-[#0B2345] mb-1.5">
            Description *
          </label>
          <textarea
            id="sr-description"
            required
            rows={4}
            value={form.description}
            onChange={(e) => set('description', e.target.value)}
            placeholder="Describe the issue or requirement…"
            className={`${fieldClass} resize-y`}
          />
        </div>
      </div>

      <div className="mt-6 flex flex-col sm:flex-row sm:items-center gap-3">
        <motion.button
          type="submit"
          disabled={submitting}
          whileHover={submitting ? undefined : { y: -1 }}
          whileTap={submitting ? undefined : { scale: 0.985 }}
          className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-[#0B2345] hover:bg-[#087FC4] text-white text-[14.5px] font-bold rounded-lg transition-colors disabled:opacity-70 cursor-pointer"
        >
          {submitting ? (
            <>
              <Loader2 className="w-4.5 h-4.5 animate-spin" />
              Submitting…
            </>
          ) : (
            <>
              <Send className="w-4 h-4" />
              Submit Service Request
            </>
          )}
        </motion.button>
        <p className="text-[12.5px] text-[#64748B]">
          Demo submission — validated on the frontend only.
        </p>
      </div>
    </motion.form>
  );
};

export default ServiceRequestForm;

import React from 'react';

export const inputClass =
  'w-full px-3.5 py-2.5 rounded-lg border border-slate-300 bg-white text-[14.5px] text-[#172B4D] placeholder:text-slate-400 focus:border-[#087FC4] focus:ring-2 focus:ring-[#087FC4]/20 outline-none transition-all';

interface FormFieldProps {
  id: string;
  label: string;
  children: React.ReactNode;
  className?: string;
  hint?: string;
}

/** Labelled form field wrapper used across admin forms. */
export const FormField: React.FC<FormFieldProps> = ({
  id,
  label,
  children,
  className = '',
  hint,
}) => (
  <div className={className}>
    <label
      htmlFor={id}
      className="block text-[13px] font-bold text-[#0B2345] mb-1.5"
    >
      {label}
    </label>
    {children}
    {hint && <p className="mt-1 text-[12px] text-[#64748B]">{hint}</p>}
  </div>
);

export default FormField;

import React, { createContext, useContext, useState, useCallback } from 'react';

export type EnquiryPresetType =
  | 'Product Sales'
  | 'AMC'
  | 'CMC'
  | 'PMS'
  | 'General Enquiry';

export interface EnquiryModalOptions {
  title?: string;
  subtitle?: string;
  enquiryType?: EnquiryPresetType;
  productOrModel?: string;
}

interface EnquiryModalContextValue {
  isOpen: boolean;
  options: EnquiryModalOptions;
  openEnquiryModal: (opts?: EnquiryModalOptions) => void;
  closeEnquiryModal: () => void;
}

const EnquiryModalContext = createContext<EnquiryModalContextValue | null>(null);

export const EnquiryModalProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const [options, setOptions] = useState<EnquiryModalOptions>({});

  const openEnquiryModal = useCallback((opts?: EnquiryModalOptions) => {
    setOptions(opts ?? {});
    setIsOpen(true);
  }, []);

  const closeEnquiryModal = useCallback(() => {
    setIsOpen(false);
  }, []);

  return (
    <EnquiryModalContext.Provider
      value={{ isOpen, options, openEnquiryModal, closeEnquiryModal }}
    >
      {children}
    </EnquiryModalContext.Provider>
  );
};

export function useEnquiryModal(): EnquiryModalContextValue {
  const ctx = useContext(EnquiryModalContext);
  if (!ctx) {
    throw new Error('useEnquiryModal must be used within EnquiryModalProvider');
  }
  return ctx;
}

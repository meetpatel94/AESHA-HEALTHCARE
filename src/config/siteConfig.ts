/**
 * Centralized editable business configuration for Aesha Health Care.
 * Update all placeholder values below before deploying to production.
 */

export const SITE_CONFIG = {
  companyName: 'Aesha Health Care',
  tagline: 'Medical Imaging Equipment & Maintenance Support',
  partnerDisclosure:
    'Aesha Health Care is an independent healthcare technology company offering Fujifilm medical imaging equipment sales and related technical maintenance services. Aesha Health Care is not Fujifilm Corporation or an official subsidiary. All product names and trademarks belong to their respective owners.',
  shortDisclosure:
    'Equipment sales & maintenance services for Fujifilm medical imaging systems. Independent healthcare technology partner.',

  contact: {
    // Editable placeholders — replace with verified company details
    phoneDisplay: '+91 [00000 00000]',
    phoneHref: 'tel:+910000000000',
    email: 'info@aeshahealthcare-placeholder.com',
    emailHref: 'mailto:info@aeshahealthcare-placeholder.com',
    whatsappDisplay: '+91 [00000 00000]',
    whatsappNumber: '910000000000', // Country code + 10-digit number (digits only)
    whatsappDefaultMessage:
      'Hello Aesha Health Care, I would like to enquire about Fujifilm medical imaging equipment / maintenance services.',
    addressLine1: '[Editable Placeholder: Office / Building Name, Street Address]',
    addressLine2: '[City, State – PIN Code, India]',
    businessHours: [
      { label: 'Monday – Saturday', value: '[Editable Placeholder: e.g., 9:30 AM – 6:30 PM]' },
      { label: 'Sunday', value: '[Editable Placeholder: Closed / By Appointment]' },
    ],
    mapPlaceholderNote:
      'Replace this placeholder with your verified Google Maps Embed iframe URL or clinic/office coordinates once finalized.',
  },

  demoNotice: {
    badge: 'Phase 1 Frontend Preview',
    message:
      'Demo submission only: This enquiry is validated on the frontend for preview purposes and is not connected to a live backend or email server yet.',
  },
} as const;

export function getWhatsAppUrl(customMessage?: string): string {
  const message = encodeURIComponent(
    customMessage ?? SITE_CONFIG.contact.whatsappDefaultMessage
  );
  return `https://wa.me/${SITE_CONFIG.contact.whatsappNumber}?text=${message}`;
}

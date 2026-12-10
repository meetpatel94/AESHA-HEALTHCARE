/**
 * Director / leadership content.
 *
 * All values are EDITABLE PLACEHOLDERS — no real name, credentials,
 * experience figures, or biography have been invented. Replace these
 * with verified information (or manage them via Admin → Director Profile,
 * which writes to local frontend state for demonstration purposes)
 * before going live.
 */

export interface DirectorContent {
  fullName: string;
  designation: string;
  biography: string;
  yearsOfExperience: string;
  expertise: string[];
  message: string;
  /** Relative path or external URL. Empty string renders the placeholder portrait. */
  imageUrl: string;
  linkedinUrl: string;
  email: string;
}

export const DEFAULT_DIRECTOR: DirectorContent = {
  fullName: '[Editable Placeholder: Full Name]',
  designation: 'Director / Founder',
  biography:
    '[Editable Placeholder: Professional biography — add a concise, verified summary of the director’s background in healthcare technology, medical imaging equipment, and service operations. This text is intentionally left as a placeholder so no unverified claims are published.]',
  yearsOfExperience: '[Editable: Years of Experience]',
  expertise: [
    'Medical Imaging Equipment',
    'Healthcare Service Operations',
    'Customer Partnerships',
  ],
  message:
    '[Editable Placeholder: A Message from Our Director — a short personal note to hospitals, diagnostic centres, and partners about Aesha Health Care’s commitment to dependable imaging equipment and long-term service support.]',
  imageUrl: '',
  linkedinUrl: '',
  email: '',
};

export const DIRECTOR_EXPERTISE_OPTIONS: string[] = [
  'Medical Imaging Equipment',
  'Healthcare Service Operations',
  'Customer Partnerships',
  'Technical Team Leadership',
  'AMC / CMC Strategy',
  'Preventive Maintenance Programs',
];

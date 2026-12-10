export type ServiceCode = 'AMC' | 'CMC' | 'PMS';

export interface ServiceItem {
  code: ServiceCode;
  title: string;
  fullName: string;
  shortDescription: string;
  detailedSummary: string;
  focusAreas: string[];
  editableScopePlaceholders: {
    term: string;
    detail: string;
  }[];
  supportedEquipment: string;
}

export const SERVICES: ServiceItem[] = [
  {
    code: 'AMC',
    title: 'AMC – Annual Maintenance Contract',
    fullName: 'Annual Maintenance Contract',
    shortDescription:
      'Maintenance contract solutions designed to support equipment reliability and routine servicing.',
    detailedSummary:
      'Our Annual Maintenance Contract (AMC) is structured for hospitals, diagnostic centres, and radiology facilities that want scheduled technical oversight and dependable routine servicing for their installed Fujifilm medical imaging equipment. Contract scope, visit schedules, and commercial terms are tailored to each institution’s equipment profile.',
    focusAreas: [
      'Structured routine technical inspection and operational checks',
      'Support for installed Fujifilm CR systems and dry laser imagers',
      'Clear service coordination aligned with your facility workflow',
      'Documentation of completed maintenance visits for clinical records',
    ],
    editableScopePlaceholders: [
      {
        term: 'Contract Duration & Visits',
        detail: '[Editable Placeholder – Specify standard annual visit frequency and renewal terms]',
      },
      {
        term: 'Spare Parts Policy',
        detail: '[Editable Placeholder – Specify spare parts billing terms under AMC agreement]',
      },
      {
        term: 'Support Coordination',
        detail: '[Editable Placeholder – Specify support desk hours and service scheduling procedure]',
      },
    ],
    supportedEquipment: 'Fujifilm Prima CR Series & Fujifilm Drypix Imager Series',
  },
  {
    code: 'CMC',
    title: 'CMC – Comprehensive Maintenance Contract',
    fullName: 'Comprehensive Maintenance Contract',
    shortDescription:
      'Comprehensive maintenance support based on agreed contract terms and coverage.',
    detailedSummary:
      'Our Comprehensive Maintenance Contract (CMC) offers broader maintenance support structured around mutually agreed contract terms and coverage inclusions. Designed for busy diagnostic centres and hospital departments prioritizing predictable equipment care, CMC agreements are customized following a technical evaluation of your installed systems.',
    focusAreas: [
      'Comprehensive maintenance coverage defined per agreed contract terms',
      'Planned preventive servicing alongside technical breakdown assistance',
      'Single-point service coordination through Aesha Health Care',
      'Tailored agreements based on machine model and facility requirements',
    ],
    editableScopePlaceholders: [
      {
        term: 'Coverage & Inclusions',
        detail: '[Editable Placeholder – Define included components and exclusions per signed CMC]',
      },
      {
        term: 'Eligibility & Inspection',
        detail: '[Editable Placeholder – Specify pre-contract equipment inspection requirements]',
      },
      {
        term: 'Service Escalation Process',
        detail: '[Editable Placeholder – Specify service call logging and escalation workflow]',
      },
    ],
    supportedEquipment: 'Fujifilm Prima CR Series & Fujifilm Drypix Imager Series (subject to inspection & contract terms)',
  },
  {
    code: 'PMS',
    title: 'PMS – Preventive Maintenance Service',
    fullName: 'Preventive Maintenance Service',
    shortDescription:
      'Scheduled preventive maintenance to help maintain equipment performance and identify potential issues.',
    detailedSummary:
      'Preventive Maintenance Service (PMS) focuses on proactive care for medical imaging hardware. Regular inspection, cleaning, and diagnostic verification help maintain consistent imaging output and identify wear or operational anomalies early—reducing unexpected disruptions in clinical workflows.',
    focusAreas: [
      'Scheduled inspection of mechanical, optical, and film/cassette transport assemblies',
      'Early identification of wear and operational issues before downtime occurs',
      'System health verification to support consistent imaging performance',
      'Available as standalone scheduled servicing or integrated within maintenance contracts',
    ],
    editableScopePlaceholders: [
      {
        term: 'Recommended Servicing Interval',
        detail: '[Editable Placeholder – Define recommended inspection intervals by equipment usage]',
      },
      {
        term: 'Checklist & Reporting',
        detail: '[Editable Placeholder – Specify preventive maintenance checklist and report format]',
      },
      {
        term: 'Booking & Scheduling',
        detail: '[Editable Placeholder – Specify advance booking window to minimize clinical disruption]',
      },
    ],
    supportedEquipment: 'Installed CR Systems & Medical Dry Laser Imagers',
  },
];

export const MACHINE_MODEL_OPTIONS = [
  'Fujifilm Prima T (CR System)',
  'Fujifilm Prima T2 (CR System)',
  'Fujifilm Prima TM (CR System)',
  'Fujifilm Drypix Edge (Dry Laser Imager)',
  'Fujifilm Drypix Smart (Dry Laser Imager)',
  'Fujifilm Drypix Lite (Dry Laser Imager)',
  'Other Fujifilm Imaging Equipment',
] as const;

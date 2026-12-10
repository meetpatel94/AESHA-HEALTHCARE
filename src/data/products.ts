export type ProductCategory = 'cr-systems' | 'dry-laser-imagers';

export interface ProductSpecRow {
  label: string;
  value: string;
  isPlaceholder?: boolean;
}

export interface Product {
  id: string;
  slug: string;
  name: string;
  shortName: string;
  brand: 'Fujifilm';
  category: ProductCategory;
  categoryLabel: string;
  image: string;
  imageAlt: string;
  shortDescription: string;
  overview: string;
  idealFor: string[];
  keyFeatures: string[];
  specifications: ProductSpecRow[];
}

export const PRODUCT_CATEGORIES: {
  id: 'all' | ProductCategory;
  label: string;
  description: string;
}[] = [
  {
    id: 'all',
    label: 'All Products',
    description: 'Complete portfolio of Fujifilm medical imaging systems supported by Aesha Health Care.',
  },
  {
    id: 'cr-systems',
    label: 'CR Systems',
    description: 'Computed Radiography reader systems for hospitals, clinics, and diagnostic imaging centres.',
  },
  {
    id: 'dry-laser-imagers',
    label: 'Dry Laser Imagers',
    description: 'Medical dry laser film imagers and printers for clinical radiographic film output.',
  },
];

export const PRODUCTS: Product[] = [
  {
    id: 'prima-t',
    slug: 'fujifilm-prima-t',
    name: 'Fujifilm Prima T',
    shortName: 'Prima T',
    brand: 'Fujifilm',
    category: 'cr-systems',
    categoryLabel: 'CR Systems',
    image: '/images/products/prima-t.jpg',
    imageAlt: 'Fujifilm Prima T tabletop Computed Radiography (CR) medical imaging reader',
    shortDescription:
      'Tabletop Computed Radiography (CR) system offered by Aesha Health Care with professional installation coordination and ongoing maintenance support.',
    overview:
      'The Fujifilm Prima T is part of the Computed Radiography (CR) system portfolio available through Aesha Health Care. Designed for healthcare institutions seeking dependable digital X-ray workflow transition, it is supported by our AMC, CMC, and Preventive Maintenance Service options. Contact our team to review verified manufacturer brochures and clinical configuration options for your facility.',
    idealFor: [
      'Diagnostic Imaging Centres',
      'Community & Multi-Specialty Hospitals',
      'Radiology Clinics & Nursing Homes',
    ],
    keyFeatures: [
      '[Editable Placeholder] Add verified manufacturer feature highlight for Fujifilm Prima T workflow design.',
      '[Editable Placeholder] Add verified image processing and diagnostic console integration details.',
      '[Editable Placeholder] Add verified tabletop footprint and installation flexibility notes.',
      '[Editable Placeholder] Add verified maintenance accessibility and routine servicing highlights.',
    ],
    specifications: [
      { label: 'Equipment Category', value: 'Computed Radiography (CR) System' },
      { label: 'Model Series', value: 'Fujifilm Prima T' },
      { label: 'Processing Throughput', value: '[Editable Placeholder – Insert verified manufacturer specification]', isPlaceholder: true },
      { label: 'Supported IP / Cassette Sizes', value: '[Editable Placeholder – Insert verified manufacturer specification]', isPlaceholder: true },
      { label: 'Reading Pixel Pitch / Resolution', value: '[Editable Placeholder – Insert verified manufacturer specification]', isPlaceholder: true },
      { label: 'Physical Dimensions & Weight', value: '[Editable Placeholder – Insert verified manufacturer specification]', isPlaceholder: true },
      { label: 'Power & Electrical Requirements', value: '[Editable Placeholder – Insert verified manufacturer specification]', isPlaceholder: true },
      { label: 'Maintenance Options via Aesha Health Care', value: 'AMC, CMC & Preventive Maintenance Service (PMS)' },
    ],
  },
  {
    id: 'prima-t2',
    slug: 'fujifilm-prima-t2',
    name: 'Fujifilm Prima T2',
    shortName: 'Prima T2',
    brand: 'Fujifilm',
    category: 'cr-systems',
    categoryLabel: 'CR Systems',
    image: '/images/products/prima-t2.jpg',
    imageAlt: 'Fujifilm Prima T2 compact desktop Computed Radiography (CR) imaging system',
    shortDescription:
      'Computed Radiography (CR) reader system supplied with dedicated technical consultation and structured maintenance support from Aesha Health Care.',
    overview:
      'Available through Aesha Health Care, the Fujifilm Prima T2 Computed Radiography system supports digital radiography workflows across diagnostic and hospital environments. Our team assists healthcare facilities from initial requirement discussion through long-term equipment care, routine calibration checks, and contract maintenance support.',
    idealFor: [
      'Diagnostic & Radiology Centres',
      'Hospital Radiology Departments',
      'Orthopedic & General Medical Clinics',
    ],
    keyFeatures: [
      '[Editable Placeholder] Add verified Fujifilm Prima T2 throughput and reading performance points.',
      '[Editable Placeholder] Add verified cassette handling and operator usability highlights.',
      '[Editable Placeholder] Add verified console software and DICOM workflow compatibility details.',
      '[Editable Placeholder] Add verified space-saving clinical installation details.',
    ],
    specifications: [
      { label: 'Equipment Category', value: 'Computed Radiography (CR) System' },
      { label: 'Model Series', value: 'Fujifilm Prima T2' },
      { label: 'Processing Throughput', value: '[Editable Placeholder – Insert verified manufacturer specification]', isPlaceholder: true },
      { label: 'Supported IP / Cassette Sizes', value: '[Editable Placeholder – Insert verified manufacturer specification]', isPlaceholder: true },
      { label: 'Reading Pixel Pitch / Resolution', value: '[Editable Placeholder – Insert verified manufacturer specification]', isPlaceholder: true },
      { label: 'Physical Dimensions & Weight', value: '[Editable Placeholder – Insert verified manufacturer specification]', isPlaceholder: true },
      { label: 'Power & Electrical Requirements', value: '[Editable Placeholder – Insert verified manufacturer specification]', isPlaceholder: true },
      { label: 'Maintenance Options via Aesha Health Care', value: 'AMC, CMC & Preventive Maintenance Service (PMS)' },
    ],
  },
  {
    id: 'prima-tm',
    slug: 'fujifilm-prima-tm',
    name: 'Fujifilm Prima TM',
    shortName: 'Prima TM',
    brand: 'Fujifilm',
    category: 'cr-systems',
    categoryLabel: 'CR Systems',
    image: '/images/products/prima-tm.jpg',
    imageAlt: 'Fujifilm Prima TM tabletop Computed Radiography (CR) medical scanner unit',
    shortDescription:
      'Computed Radiography (CR) solution available through Aesha Health Care for healthcare institutions seeking reliable equipment supply and technical support.',
    overview:
      'The Fujifilm Prima TM is part of the CR Systems lineup supported by Aesha Health Care. We work closely with hospital administrators and radiologists to align equipment selection with clinical requirements and provide structured AMC, CMC, and Preventive Maintenance Services after installation. Request official product documentation from our team for verified specifications.',
    idealFor: [
      'Specialized Diagnostic Facilities',
      'Hospital Imaging Suites',
      'Multi-Modality Radiology Centres',
    ],
    keyFeatures: [
      '[Editable Placeholder] Add verified Fujifilm Prima TM clinical application highlights.',
      '[Editable Placeholder] Add verified imaging plate reading and image quality details.',
      '[Editable Placeholder] Add verified workstation and PACS/DICOM integration details.',
      '[Editable Placeholder] Add verified reliability and clinical ergonomics points.',
    ],
    specifications: [
      { label: 'Equipment Category', value: 'Computed Radiography (CR) System' },
      { label: 'Model Series', value: 'Fujifilm Prima TM' },
      { label: 'Processing Throughput', value: '[Editable Placeholder – Insert verified manufacturer specification]', isPlaceholder: true },
      { label: 'Supported IP / Cassette Sizes', value: '[Editable Placeholder – Insert verified manufacturer specification]', isPlaceholder: true },
      { label: 'Reading Pixel Pitch / Resolution', value: '[Editable Placeholder – Insert verified manufacturer specification]', isPlaceholder: true },
      { label: 'Physical Dimensions & Weight', value: '[Editable Placeholder – Insert verified manufacturer specification]', isPlaceholder: true },
      { label: 'Power & Electrical Requirements', value: '[Editable Placeholder – Insert verified manufacturer specification]', isPlaceholder: true },
      { label: 'Maintenance Options via Aesha Health Care', value: 'AMC, CMC & Preventive Maintenance Service (PMS)' },
    ],
  },
  {
    id: 'drypix-edge',
    slug: 'fujifilm-drypix-edge',
    name: 'Fujifilm Drypix Edge',
    shortName: 'Drypix Edge',
    brand: 'Fujifilm',
    category: 'dry-laser-imagers',
    categoryLabel: 'Dry Laser Imagers',
    image: '/images/products/drypix-edge.jpg',
    imageAlt: 'Fujifilm Drypix Edge floor-standing medical dry laser film imager',
    shortDescription:
      'Medical Dry Laser Imager offered by Aesha Health Care for diagnostic film printing workflows, backed by dedicated maintenance and preventive servicing.',
    overview:
      'The Fujifilm Drypix Edge is a medical dry laser film imager in the Drypix portfolio provided and serviced by Aesha Health Care. Ideal for radiology environments requiring reliable diagnostic film printing, the system can be paired with our Annual Maintenance Contract (AMC), Comprehensive Maintenance Contract (CMC), or Preventive Maintenance Service (PMS) plans.',
    idealFor: [
      'Multi-Department Hospitals',
      'High-Volume Radiology Centres',
      'Diagnostic Imaging Facilities',
    ],
    keyFeatures: [
      '[Editable Placeholder] Add verified Fujifilm Drypix Edge film tray and capacity details.',
      '[Editable Placeholder] Add verified dry laser printing precision and image clarity notes.',
      '[Editable Placeholder] Add verified print throughput and multi-modality DICOM connectivity details.',
      '[Editable Placeholder] Add verified operator interface and film loading convenience highlights.',
    ],
    specifications: [
      { label: 'Equipment Category', value: 'Medical Dry Laser Imager / Printer' },
      { label: 'Model Series', value: 'Fujifilm Drypix Edge' },
      { label: 'Printing Technology', value: '[Editable Placeholder – Insert verified manufacturer specification]', isPlaceholder: true },
      { label: 'Supported Film Sizes & Trays', value: '[Editable Placeholder – Insert verified manufacturer specification]', isPlaceholder: true },
      { label: 'Print Speed / Capacity', value: '[Editable Placeholder – Insert verified manufacturer specification]', isPlaceholder: true },
      { label: 'Physical Dimensions & Weight', value: '[Editable Placeholder – Insert verified manufacturer specification]', isPlaceholder: true },
      { label: 'Network & DICOM Connectivity', value: '[Editable Placeholder – Insert verified manufacturer specification]', isPlaceholder: true },
      { label: 'Maintenance Options via Aesha Health Care', value: 'AMC, CMC & Preventive Maintenance Service (PMS)' },
    ],
  },
  {
    id: 'drypix-smart',
    slug: 'fujifilm-drypix-smart',
    name: 'Fujifilm Drypix Smart',
    shortName: 'Drypix Smart',
    brand: 'Fujifilm',
    category: 'dry-laser-imagers',
    categoryLabel: 'Dry Laser Imagers',
    image: '/images/products/drypix-smart.jpg',
    imageAlt: 'Fujifilm Drypix Smart tabletop medical dry laser film printer',
    shortDescription:
      'Medical Dry Laser Imager supplied with technical consultation and ongoing maintenance contract support through Aesha Health Care.',
    overview:
      'Aesha Health Care supplies and supports the Fujifilm Drypix Smart medical dry laser imager for hospitals and diagnostic centres. Our team helps evaluate print workflow needs, coordinates deployment, and ensures dependable post-installation care through scheduled preventive maintenance and service contracts.',
    idealFor: [
      'Diagnostic & Imaging Centres',
      'Mid-Size Hospital Radiology Suites',
      'Specialty Medical Practices',
    ],
    keyFeatures: [
      '[Editable Placeholder] Add verified Fujifilm Drypix Smart tray configuration and film handling highlights.',
      '[Editable Placeholder] Add verified print quality and diagnostic density consistency details.',
      '[Editable Placeholder] Add verified compact installation footprint notes.',
      '[Editable Placeholder] Add verified workflow integration and network printing details.',
    ],
    specifications: [
      { label: 'Equipment Category', value: 'Medical Dry Laser Imager / Printer' },
      { label: 'Model Series', value: 'Fujifilm Drypix Smart' },
      { label: 'Printing Technology', value: '[Editable Placeholder – Insert verified manufacturer specification]', isPlaceholder: true },
      { label: 'Supported Film Sizes & Trays', value: '[Editable Placeholder – Insert verified manufacturer specification]', isPlaceholder: true },
      { label: 'Print Speed / Capacity', value: '[Editable Placeholder – Insert verified manufacturer specification]', isPlaceholder: true },
      { label: 'Physical Dimensions & Weight', value: '[Editable Placeholder – Insert verified manufacturer specification]', isPlaceholder: true },
      { label: 'Network & DICOM Connectivity', value: '[Editable Placeholder – Insert verified manufacturer specification]', isPlaceholder: true },
      { label: 'Maintenance Options via Aesha Health Care', value: 'AMC, CMC & Preventive Maintenance Service (PMS)' },
    ],
  },
  {
    id: 'drypix-lite',
    slug: 'fujifilm-drypix-lite',
    name: 'Fujifilm Drypix Lite',
    shortName: 'Drypix Lite',
    brand: 'Fujifilm',
    category: 'dry-laser-imagers',
    categoryLabel: 'Dry Laser Imagers',
    image: '/images/products/drypix-lite.jpg',
    imageAlt: 'Fujifilm Drypix Lite compact desktop medical dry laser film imager',
    shortDescription:
      'Compact Medical Dry Laser Imager available through Aesha Health Care for streamlined clinical film output and reliable technical servicing.',
    overview:
      'The Fujifilm Drypix Lite is a compact medical dry laser imager offered by Aesha Health Care for diagnostic facilities and clinics requiring dependable radiographic film output. Paired with our maintenance services (AMC, CMC, and PMS), it helps healthcare teams maintain smooth day-to-day imaging operations.',
    idealFor: [
      'Outpatient Diagnostic Clinics',
      'Compact X-Ray & Radiology Rooms',
      'Nursing Homes & Specialty Centres',
    ],
    keyFeatures: [
      '[Editable Placeholder] Add verified Fujifilm Drypix Lite tabletop footprint and ease-of-placement highlights.',
      '[Editable Placeholder] Add verified film loading and day-to-day operational simplicity notes.',
      '[Editable Placeholder] Add verified diagnostic film output quality points.',
      '[Editable Placeholder] Add verified connectivity and compatible imaging modalities.',
    ],
    specifications: [
      { label: 'Equipment Category', value: 'Medical Dry Laser Imager / Printer' },
      { label: 'Model Series', value: 'Fujifilm Drypix Lite' },
      { label: 'Printing Technology', value: '[Editable Placeholder – Insert verified manufacturer specification]', isPlaceholder: true },
      { label: 'Supported Film Sizes & Trays', value: '[Editable Placeholder – Insert verified manufacturer specification]', isPlaceholder: true },
      { label: 'Print Speed / Capacity', value: '[Editable Placeholder – Insert verified manufacturer specification]', isPlaceholder: true },
      { label: 'Physical Dimensions & Weight', value: '[Editable Placeholder – Insert verified manufacturer specification]', isPlaceholder: true },
      { label: 'Network & DICOM Connectivity', value: '[Editable Placeholder – Insert verified manufacturer specification]', isPlaceholder: true },
      { label: 'Maintenance Options via Aesha Health Care', value: 'AMC, CMC & Preventive Maintenance Service (PMS)' },
    ],
  },
];

export function getProductBySlug(slug: string): Product | undefined {
  return PRODUCTS.find((p) => p.slug === slug);
}

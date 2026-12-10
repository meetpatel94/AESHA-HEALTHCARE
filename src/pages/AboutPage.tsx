import React from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  ShieldCheck,
  Wrench,
  Activity,
  HeartHandshake,
  Layers,
  Printer,
  CheckCircle2,
  Building2,
} from 'lucide-react';
import { SITE_CONFIG } from '../config/siteConfig';
import {
  PageTransition,
  Reveal,
  StaggerContainer,
  StaggerItem,
} from '../components/MotionPrimitives';
import { useEnquiryModal } from '../context/EnquiryModalContext';
import { usePageMeta } from '../hooks/usePageMeta';

const BUSINESS_PILLARS = [
  {
    icon: Building2,
    title: 'Medical Imaging Equipment Sales',
    description:
      'Guiding hospitals, diagnostic centres, and radiology practices in selecting suitable Fujifilm CR systems and medical dry laser imagers.',
  },
  {
    icon: ShieldCheck,
    title: 'AMC & CMC Service Contracts',
    description:
      'Providing Annual Maintenance Contracts and Comprehensive Maintenance Contracts structured around agreed terms and clinical operational needs.',
  },
  {
    icon: Wrench,
    title: 'Preventive Maintenance Services',
    description:
      'Performing scheduled preventive servicing aimed at maintaining consistent equipment performance and identifying potential wear early.',
  },
  {
    icon: HeartHandshake,
    title: 'Ongoing Customer Support',
    description:
      'Offering accessible technical support and long-term care for installed imaging systems so clinical teams stay focused on patient diagnostics.',
  },
];

const SUPPORT_COMMITMENTS = [
  'Clear, transparent communication regarding equipment scope and maintenance terms',
  'Focused technical attention on Fujifilm Prima CR systems and Drypix dry laser imagers',
  'Preventive servicing mindset to help reduce unexpected radiology workflow interruptions',
  'Dedicated responsiveness for hospitals, diagnostic centres, and healthcare professionals',
];

export const AboutPage: React.FC = () => {
  const { openEnquiryModal } = useEnquiryModal();

  usePageMeta({
    title: 'About Aesha Health Care',
    description:
      'Learn how Aesha Health Care supports hospitals and diagnostic centres through Fujifilm medical imaging equipment sales, AMC, CMC, and Preventive Maintenance Services.',
  });

  return (
    <PageTransition>
      {/* Top Hero */}
      <section className="relative bg-[#0B2345] text-white pt-32 pb-16 lg:pt-36 lg:pb-20 overflow-hidden">
        <div className="absolute inset-0 bg-medical-grid pointer-events-none" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#7CC7F5] mb-3">
              About Aesha Health Care
            </p>
            <h1 className="text-3xl sm:text-4xl lg:text-[44px] font-extrabold leading-[1.12] text-white">
              Supporting Healthcare Through Reliable Medical Imaging Technology
            </h1>
            <p className="mt-4 text-[16px] leading-relaxed text-slate-300">
              Aesha Health Care is a healthcare technology company focused on
              medical imaging equipment sales, preventive servicing, and
              dependable technical maintenance for healthcare institutions.
            </p>
          </div>
        </div>
      </section>

      {/* Company Introduction */}
      <section className="py-16 lg:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <Reveal className="lg:col-span-6 space-y-5">
              <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#087FC4]">
                Who We Are
              </p>
              <h2 className="text-2xl sm:text-3xl lg:text-[34px] font-extrabold text-[#0B2345] leading-tight">
                Focused Expertise in Diagnostic Imaging Equipment & Lifecycle Care
              </h2>
              <p className="text-[15.5px] leading-relaxed text-[#64748B]">
                Reliable diagnostic imaging plays an essential role in modern
                clinical decision-making. Aesha Health Care works closely with
                hospitals, diagnostic centres, radiology clinics, and healthcare
                professionals to supply Fujifilm medical imaging equipment and
                deliver structured post-installation maintenance support.
              </p>
              <p className="text-[15.5px] leading-relaxed text-[#64748B]">
                Through our business tie-up for Fujifilm imaging equipment, we
                combine product supply with ongoing technical stewardship—helping
                healthcare facilities plan equipment deployment, routine
                servicing, and preventive care under one dependable point of
                contact.
              </p>

              {/* Clear Independence Disclosure */}
              <div className="p-4 rounded-md bg-[#F4F9FD] border-l-4 border-[#087FC4]">
                <p className="text-[13.5px] leading-relaxed text-[#172B4D]">
                  {SITE_CONFIG.partnerDisclosure}
                </p>
              </div>
            </Reveal>

            <Reveal delay={0.1} className="lg:col-span-6">
              <div className="rounded-lg overflow-hidden border border-slate-200 shadow-[0_18px_45px_rgba(11,35,69,0.1)]">
                <img
                  src="/images/about-radiology.jpg"
                  alt="Healthcare clinicians reviewing high-resolution digital radiographs inside a modern diagnostic reporting suite"
                  className="w-full h-[300px] sm:h-[380px] object-cover object-center"
                />
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Business Focus */}
      <section className="py-16 lg:py-20 bg-[#F8FBFE] border-y border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal className="max-w-2xl mb-12">
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#087FC4] mb-2">
              Our Core Focus
            </p>
            <h2 className="text-2xl sm:text-3xl lg:text-[36px] font-extrabold text-[#0B2345]">
              What Aesha Health Care Delivers
            </h2>
          </Reveal>

          <StaggerContainer className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {BUSINESS_PILLARS.map((item) => {
              const Icon = item.icon;
              return (
                <StaggerItem key={item.title}>
                  <div className="h-full p-7 bg-white border border-slate-200 rounded-lg">
                    <div className="w-11 h-11 rounded-md bg-[#EAF5FC] text-[#087FC4] flex items-center justify-center mb-4">
                      <Icon className="w-5 h-5" />
                    </div>
                    <h3 className="text-lg font-bold text-[#0B2345]">
                      {item.title}
                    </h3>
                    <p className="mt-2.5 text-[14.5px] leading-relaxed text-[#64748B]">
                      {item.description}
                    </p>
                  </div>
                </StaggerItem>
              );
            })}
          </StaggerContainer>
        </div>
      </section>

      {/* Fujifilm Product Portfolio Summary */}
      <section className="py-16 lg:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal className="max-w-2xl mb-10">
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#087FC4] mb-2">
              Current Equipment Focus
            </p>
            <h2 className="text-2xl sm:text-3xl lg:text-[36px] font-extrabold text-[#0B2345]">
              Fujifilm Product Portfolio We Supply & Support
            </h2>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Reveal className="p-7 rounded-lg bg-[#0B2345] text-white">
              <div className="w-10 h-10 rounded-md bg-[#087FC4]/25 flex items-center justify-center text-[#7CC7F5] mb-4">
                <Layers className="w-5 h-5" />
              </div>
              <h3 className="text-xl font-bold text-white">CR Systems</h3>
              <p className="mt-2 text-[14px] text-slate-300">
                Computed Radiography reader solutions for digital X-ray imaging
                workflows:
              </p>
              <ul className="mt-4 space-y-2 text-[14.5px]">
                {[
                  { name: 'Fujifilm Prima T', slug: 'fujifilm-prima-t' },
                  { name: 'Fujifilm Prima T2', slug: 'fujifilm-prima-t2' },
                  { name: 'Fujifilm Prima TM', slug: 'fujifilm-prima-tm' },
                ].map((item) => (
                  <li key={item.slug}>
                    <Link
                      to={`/products/${item.slug}`}
                      className="inline-flex items-center gap-2 text-[#9ED3F5] hover:text-white transition-colors"
                    >
                      <ArrowRight className="w-4 h-4" />
                      <span>{item.name}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </Reveal>

            <Reveal delay={0.08} className="p-7 rounded-lg bg-[#0B2345] text-white">
              <div className="w-10 h-10 rounded-md bg-[#087FC4]/25 flex items-center justify-center text-[#7CC7F5] mb-4">
                <Printer className="w-5 h-5" />
              </div>
              <h3 className="text-xl font-bold text-white">
                Medical Dry Laser Imagers
              </h3>
              <p className="mt-2 text-[14px] text-slate-300">
                Medical dry laser film printers designed for reliable diagnostic
                film output:
              </p>
              <ul className="mt-4 space-y-2 text-[14.5px]">
                {[
                  { name: 'Fujifilm Drypix Edge', slug: 'fujifilm-drypix-edge' },
                  {
                    name: 'Fujifilm Drypix Smart',
                    slug: 'fujifilm-drypix-smart',
                  },
                  { name: 'Fujifilm Drypix Lite', slug: 'fujifilm-drypix-lite' },
                ].map((item) => (
                  <li key={item.slug}>
                    <Link
                      to={`/products/${item.slug}`}
                      className="inline-flex items-center gap-2 text-[#9ED3F5] hover:text-white transition-colors"
                    >
                      <ArrowRight className="w-4 h-4" />
                      <span>{item.name}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Commitment to Customer Support */}
      <section className="py-16 lg:py-20 bg-[#F4F9FD] border-t border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <Reveal className="lg:col-span-5">
              <div className="rounded-lg overflow-hidden border border-slate-200 shadow-md">
                <img
                  src="/images/service-engineer.jpg"
                  alt="Technical support specialist inspecting medical imaging hardware"
                  loading="lazy"
                  className="w-full h-[280px] sm:h-[340px] object-cover object-center"
                />
              </div>
            </Reveal>

            <Reveal delay={0.08} className="lg:col-span-7 space-y-5">
              <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.16em] text-[#087FC4]">
                <Activity className="w-4 h-4" />
                <span>Commitment to Customer Support</span>
              </div>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0B2345]">
                Long-Term Support Beyond Equipment Delivery
              </h2>
              <p className="text-[15px] leading-relaxed text-[#64748B]">
                We understand that purchasing medical imaging equipment is only
                the first step. Consistent clinical performance depends on
                scheduled preventive maintenance and dependable technical
                support whenever your radiology team needs assistance.
              </p>

              <ul className="space-y-3 pt-1">
                {SUPPORT_COMMITMENTS.map((point) => (
                  <li
                    key={point}
                    className="flex items-start gap-2.5 text-[14.5px] text-[#172B4D]"
                  >
                    <CheckCircle2 className="w-4 h-4 text-[#087FC4] shrink-0 mt-1" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>

              <div className="pt-4 flex flex-wrap gap-3">
                <Link
                  to="/contact"
                  className="inline-flex items-center gap-2 px-6 py-3 bg-[#0B2345] hover:bg-[#087FC4] text-white text-sm font-semibold rounded-md transition-colors"
                >
                  <span>Connect With Our Team</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <button
                  type="button"
                  onClick={() =>
                    openEnquiryModal({
                      title: 'Request a Consultation',
                      enquiryType: 'General Enquiry',
                    })
                  }
                  className="inline-flex items-center gap-2 px-6 py-3 bg-white border border-slate-300 hover:border-[#087FC4] text-[#0B2345] text-sm font-semibold rounded-md transition-colors cursor-pointer"
                >
                  <span>Request a Quote</span>
                </button>
              </div>
            </Reveal>
          </div>
        </div>
      </section>
    </PageTransition>
  );
};

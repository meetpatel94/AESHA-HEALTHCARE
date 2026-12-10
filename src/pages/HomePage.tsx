import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  ShieldCheck,
  Wrench,
  Activity,
  CheckCircle2,
  ClipboardCheck,
  CalendarClock,
  Cpu,
  Headphones,
  HeartHandshake,
  Award,
  Layers,
  Printer,
  ChevronDown,
  PhoneCall,
} from 'lucide-react';
import { PRODUCTS } from '../data/products';
import { SERVICES } from '../data/services';
import { ProductCard } from '../components/ProductCard';
import { DirectorProfile } from '../components/DirectorProfile';
import {
  PageTransition,
  Reveal,
  StaggerContainer,
  StaggerItem,
  EASE_PREMIUM,
} from '../components/MotionPrimitives';
import { useEnquiryModal } from '../context/EnquiryModalContext';
import { usePageMeta } from '../hooks/usePageMeta';

const TRUST_HIGHLIGHTS = [
  {
    icon: ShieldCheck,
    title: 'Fujifilm Imaging Solutions',
    description:
      'Focused portfolio of Fujifilm CR systems and dry laser imagers tailored for hospital and diagnostic radiology departments.',
  },
  {
    icon: Wrench,
    title: 'Professional Maintenance Support',
    description:
      'Structured AMC, CMC, and Preventive Maintenance Services delivered to support dependable day-to-day clinical operations.',
  },
  {
    icon: Activity,
    title: 'Long-Term Equipment Care',
    description:
      'Consistent lifecycle attention from equipment consultation through scheduled servicing and technical assistance.',
  },
];

const WHY_CHOOSE_ITEMS = [
  {
    icon: Cpu,
    title: 'Fujifilm Equipment Solutions',
    description:
      'Dedicated focus on Fujifilm Prima CR systems and Drypix medical dry laser imagers for diagnostic imaging workflows.',
  },
  {
    icon: Headphones,
    title: 'Dedicated Technical Assistance',
    description:
      'Accessible technical coordination to help radiology teams troubleshoot operational needs and plan timely servicing.',
  },
  {
    icon: CalendarClock,
    title: 'Preventive Maintenance Focus',
    description:
      'Proactive inspection and scheduled servicing aimed at preserving image consistency and catching issues early.',
  },
  {
    icon: HeartHandshake,
    title: 'Customer-Centric Support',
    description:
      'Responsive communication and transparent service terms tailored around hospital and diagnostic centre priorities.',
  },
  {
    icon: Award,
    title: 'Healthcare Equipment Expertise',
    description:
      'Specialized understanding of clinical imaging equipment requirements across radiology clinics and multi-specialty facilities.',
  },
];

const PROCESS_STEPS = [
  {
    step: '01',
    title: 'Submit Your Enquiry',
    description:
      'Share your equipment interest, machine model, or maintenance requirement through our website form, phone, or WhatsApp.',
  },
  {
    step: '02',
    title: 'Discuss Your Requirements',
    description:
      'Connect with our team to review your clinical workflow, imaging room needs, or existing equipment service status.',
  },
  {
    step: '03',
    title: 'Get the Right Solution',
    description:
      'Receive tailored recommendations on suitable Fujifilm imaging equipment or an AMC, CMC, or PMS service structure.',
  },
  {
    step: '04',
    title: 'Receive Ongoing Support',
    description:
      'Depend on scheduled preventive maintenance and continued technical support to keep your imaging operations running reliably.',
  },
];

const SERVICE_ICONS = {
  AMC: ClipboardCheck,
  CMC: ShieldCheck,
  PMS: CalendarClock,
};

export const HomePage: React.FC = () => {
  const { openEnquiryModal } = useEnquiryModal();

  usePageMeta({
    title: 'Advanced Medical Imaging Solutions & Maintenance Support',
    description:
      'Aesha Health Care provides Fujifilm CR systems, Dry Laser Imagers, AMC, CMC, and Preventive Maintenance Services for hospitals and diagnostic centres.',
  });

  const crProducts = PRODUCTS.filter((p) => p.category === 'cr-systems');
  const drypixProducts = PRODUCTS.filter(
    (p) => p.category === 'dry-laser-imagers'
  );

  return (
    <PageTransition>
      {/* =================================================================
          1. HERO SECTION
      ================================================================== */}
      <section className="relative bg-[#0B2345] text-white overflow-hidden pt-28 pb-20 lg:pt-36 lg:pb-24">
        {/* Precision architectural grid + subtle ambient glow */}
        <div className="absolute inset-0 bg-medical-grid pointer-events-none" />
        <div
          aria-hidden="true"
          className="absolute -top-32 right-0 w-[600px] h-[600px] rounded-full bg-[#087FC4]/15 blur-3xl pointer-events-none"
        />
        <div
          aria-hidden="true"
          className="absolute bottom-0 left-0 w-[420px] h-[420px] rounded-full bg-[#087FC4]/10 blur-3xl pointer-events-none"
        />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
            {/* Left Copy Column */}
            <div className="lg:col-span-6 space-y-7">
              <motion.div
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, ease: EASE_PREMIUM }}
                className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-sm bg-white/[0.07] border border-white/15 text-[12px] font-medium text-[#A7DAF9]"
              >
                <span className="w-2 h-2 rounded-full bg-[#087FC4]" />
                <span>Fujifilm Equipment Sales & Technical Maintenance</span>
              </motion.div>

              <motion.h1
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.08, ease: EASE_PREMIUM }}
                className="text-[34px] sm:text-[44px] lg:text-[50px] font-extrabold leading-[1.1] tracking-[-0.025em] text-white"
              >
                Advanced Medical Imaging Solutions.{' '}
                <span className="text-[#69C4F8]">
                  Reliable Healthcare Support.
                </span>
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.16, ease: EASE_PREMIUM }}
                className="text-[16px] sm:text-[17px] leading-relaxed text-slate-300 max-w-xl"
              >
                Empowering hospitals and diagnostic centres with Fujifilm
                medical imaging equipment, professional maintenance, and
                dependable technical support.
              </motion.p>

              {/* CTA Buttons */}
              <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.24, ease: EASE_PREMIUM }}
                className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5 pt-1"
              >
                <Link
                  to="/products"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3.5 bg-[#087FC4] hover:bg-[#06659D] text-white text-[15px] font-semibold rounded-md shadow-[0_10px_28px_rgba(8,127,196,0.35)] transition-all duration-200 hover:-translate-y-0.5"
                >
                  <span>Explore Our Products</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <Link
                  to="/services#service-form"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3.5 bg-white/[0.06] hover:bg-white/[0.13] text-white border border-white/20 text-[15px] font-semibold rounded-md transition-all duration-200 hover:-translate-y-0.5"
                >
                  <Wrench className="w-4 h-4 text-[#7CC7F5]" />
                  <span>Request a Service</span>
                </Link>
              </motion.div>

              {/* Quick scope strip (strictly factual, no invented stats) */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.7, delay: 0.34 }}
                className="pt-4 border-t border-white/10 grid grid-cols-2 sm:grid-cols-3 gap-4"
              >
                <div>
                  <p className="text-xs font-bold uppercase tracking-[0.12em] text-[#7CC7F5]">
                    CR Systems
                  </p>
                  <p className="text-[13px] text-slate-300 mt-1">
                    Prima T • T2 • TM
                  </p>
                </div>
                <div>
                  <p className="text-xs font-bold uppercase tracking-[0.12em] text-[#7CC7F5]">
                    Dry Laser Imagers
                  </p>
                  <p className="text-[13px] text-slate-300 mt-1">
                    Drypix Edge • Smart • Lite
                  </p>
                </div>
                <div className="col-span-2 sm:col-span-1">
                  <p className="text-xs font-bold uppercase tracking-[0.12em] text-[#7CC7F5]">
                    Service Contracts
                  </p>
                  <p className="text-[13px] text-slate-300 mt-1">
                    AMC • CMC • PMS
                  </p>
                </div>
              </motion.div>
            </div>

            {/* Right Visual Column */}
            <motion.div
              initial={{ opacity: 0, x: 24 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.75, delay: 0.15, ease: EASE_PREMIUM }}
              className="lg:col-span-6 relative"
            >
              <div className="relative rounded-lg overflow-hidden border border-white/15 shadow-[0_28px_70px_rgba(3,12,28,0.55)] bg-[#071832]">
                <img
                  src="/images/hero-imaging-suite.jpg"
                  alt="Modern radiology diagnostic workstation with Computed Radiography (CR) medical imaging system"
                  className="w-full h-[300px] sm:h-[380px] lg:h-[440px] object-cover object-center"
                />
                {/* Refined architectural dark bottom scrim */}
                <div className="absolute inset-0 bg-gradient-to-t from-[#0B2345]/80 via-[#0B2345]/10 to-transparent pointer-events-none" />

                {/* Bottom Overlay Info Bar */}
                <div className="absolute bottom-0 inset-x-0 p-4 sm:p-5 flex items-center justify-between gap-4">
                  <div>
                    <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#7CC7F5]">
                      Clinical Radiology Focus
                    </p>
                    <p className="text-[13.5px] sm:text-sm font-medium text-white mt-0.5">
                      Fujifilm CR Systems & Dry Laser Imagers
                    </p>
                  </div>
                </div>
              </div>

              {/* Subtle Floating Medical Tech Element — Top Right */}
              <motion.div
                animate={{ y: [0, -6, 0] }}
                transition={{
                  duration: 5.5,
                  repeat: Infinity,
                  ease: 'easeInOut',
                }}
                className="hidden sm:flex items-center gap-3 absolute -top-4 -right-3 bg-white text-[#0B2345] px-4 py-3 rounded-md shadow-[0_14px_34px_rgba(7,24,50,0.3)] border border-slate-200"
              >
                <div className="w-9 h-9 rounded-md bg-[#EAF5FC] flex items-center justify-center text-[#087FC4]">
                  <ShieldCheck className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-[12px] font-bold text-[#0B2345] leading-tight">
                    AMC • CMC • PMS
                  </p>
                  <p className="text-[11px] text-[#64748B] mt-0.5">
                    Structured Equipment Care
                  </p>
                </div>
              </motion.div>

              {/* Subtle Floating Medical Tech Element — Bottom Right */}
              <motion.div
                animate={{ y: [0, 5, 0] }}
                transition={{
                  duration: 6.2,
                  repeat: Infinity,
                  ease: 'easeInOut',
                  delay: 0.6,
                }}
                className="hidden xl:flex items-center gap-3 absolute -bottom-6 right-5 bg-[#0E2D59] text-white px-4 py-3 rounded-md border border-white/15 shadow-[0_14px_34px_rgba(7,24,50,0.35)]"
              >
                <div className="w-8 h-8 rounded-md bg-[#087FC4]/25 flex items-center justify-center text-[#69C4F8]">
                  <Activity className="w-4 h-4" />
                </div>
                <div>
                  <p className="text-[12px] font-semibold leading-tight">
                    Preventive Focus
                  </p>
                  <p className="text-[11px] text-slate-300 mt-0.5">
                    Diagnostic Uptime Care
                  </p>
                </div>
              </motion.div>
            </motion.div>
          </div>

          {/* Animated Scroll Indicator */}
          <div className="mt-14 lg:mt-16 flex justify-center">
            <a
              href="#introduction"
              aria-label="Scroll to company introduction"
              className="inline-flex flex-col items-center gap-1.5 text-slate-400 hover:text-white transition-colors"
            >
              <span className="text-[11px] font-semibold uppercase tracking-[0.18em]">
                Scroll
              </span>
              <motion.span
                animate={{ y: [0, 5, 0] }}
                transition={{
                  duration: 1.8,
                  repeat: Infinity,
                  ease: 'easeInOut',
                }}
              >
                <ChevronDown className="w-4 h-4 text-[#7CC7F5]" />
              </motion.span>
            </a>
          </div>
        </div>
      </section>

      {/* =================================================================
          2. TRUST / BUSINESS INTRODUCTION SECTION
      ================================================================== */}
      <section id="introduction" className="py-20 lg:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-end mb-14">
            <Reveal className="lg:col-span-7">
              <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#087FC4] mb-3">
                About Aesha Health Care
              </p>
              <h2 className="text-3xl sm:text-[36px] lg:text-[40px] font-extrabold text-[#0B2345] leading-[1.15]">
                Your Trusted Partner in Medical Imaging Technology
              </h2>
            </Reveal>
            <Reveal delay={0.08} className="lg:col-span-5">
              <p className="text-[15.5px] leading-relaxed text-[#64748B]">
                Aesha Health Care works alongside hospitals, diagnostic centres,
                radiology departments, and healthcare professionals to deliver
                Fujifilm medical imaging equipment sales and ongoing maintenance
                support. As an independent healthcare technology partner, our
                focus is helping institutions maintain dependable diagnostic
                workflows.
              </p>
            </Reveal>
          </div>

          <StaggerContainer className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {TRUST_HIGHLIGHTS.map((item) => {
              const Icon = item.icon;
              return (
                <StaggerItem key={item.title}>
                  <div className="h-full p-7 rounded-lg bg-[#F8FBFE] border border-slate-200/90 hover:border-[#087FC4]/40 transition-colors">
                    <div className="w-11 h-11 rounded-md bg-[#0B2345] text-white flex items-center justify-center mb-5">
                      <Icon className="w-5 h-5 text-[#69C4F8]" />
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

      {/* =================================================================
          2B. MEET OUR LEADERSHIP — DIRECTOR PROFILE
      ================================================================== */}
      <DirectorProfile />

      {/* =================================================================
          3. PRODUCT SHOWCASE (ALL 6 PRODUCTS IN 2 CATEGORIES)
      ================================================================== */}
      <section className="py-20 lg:py-24 bg-[#F4F9FD] border-y border-slate-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
            <Reveal className="max-w-2xl">
              <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#087FC4] mb-3">
                Fujifilm Product Portfolio
              </p>
              <h2 className="text-3xl sm:text-[36px] lg:text-[40px] font-extrabold text-[#0B2345] leading-[1.15]">
                Explore Our Medical Imaging Solutions
              </h2>
              <p className="mt-3 text-[15.5px] text-[#64748B]">
                Equipment sales and technical maintenance services across
                Fujifilm Computed Radiography systems and Medical Dry Laser
                Imagers.
              </p>
            </Reveal>

            <Reveal delay={0.1}>
              <Link
                to="/products"
                className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-[#0B2345] bg-white border border-slate-300 hover:border-[#087FC4] hover:text-[#087FC4] rounded-md transition-colors"
              >
                <span>Open Full Catalogue</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </Reveal>
          </div>

          {/* Category 1: CR Systems */}
          <div className="mb-14">
            <Reveal className="flex items-center justify-between gap-4 pb-4 mb-6 border-b border-slate-200">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-md bg-[#EAF5FC] border border-[#087FC4]/20 flex items-center justify-center text-[#087FC4]">
                  <Layers className="w-4 h-4" />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-[#0B2345]">
                    CR Systems
                  </h3>
                  <p className="text-xs sm:text-[13px] text-[#64748B]">
                    Computed Radiography readers for digital X-ray workflows
                  </p>
                </div>
              </div>
              <Link
                to="/products?category=cr-systems"
                className="hidden sm:inline-flex items-center gap-1 text-xs font-semibold uppercase tracking-wider text-[#087FC4] hover:text-[#0B2345]"
              >
                Filter Category
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </Reveal>

            <StaggerContainer className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {crProducts.map((product) => (
                <StaggerItem key={product.id}>
                  <ProductCard product={product} />
                </StaggerItem>
              ))}
            </StaggerContainer>
          </div>

          {/* Category 2: Dry Laser Imagers */}
          <div>
            <Reveal className="flex items-center justify-between gap-4 pb-4 mb-6 border-b border-slate-200">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-md bg-[#EAF5FC] border border-[#087FC4]/20 flex items-center justify-center text-[#087FC4]">
                  <Printer className="w-4 h-4" />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-[#0B2345]">
                    Dry Laser Imagers
                  </h3>
                  <p className="text-xs sm:text-[13px] text-[#64748B]">
                    Medical dry laser printers for diagnostic film output
                  </p>
                </div>
              </div>
              <Link
                to="/products?category=dry-laser-imagers"
                className="hidden sm:inline-flex items-center gap-1 text-xs font-semibold uppercase tracking-wider text-[#087FC4] hover:text-[#0B2345]"
              >
                Filter Category
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </Reveal>

            <StaggerContainer className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {drypixProducts.map((product) => (
                <StaggerItem key={product.id}>
                  <ProductCard product={product} />
                </StaggerItem>
              ))}
            </StaggerContainer>
          </div>
        </div>
      </section>

      {/* =================================================================
          4. SERVICES SECTION (AMC / CMC / PMS)
      ================================================================== */}
      <section className="py-20 lg:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal className="max-w-2xl mb-14">
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#087FC4] mb-3">
              Equipment Lifecycle Support
            </p>
            <h2 className="text-3xl sm:text-[36px] lg:text-[40px] font-extrabold text-[#0B2345] leading-[1.15]">
              Comprehensive Maintenance & Support Services
            </h2>
            <p className="mt-3 text-[15.5px] text-[#64748B]">
              Dependable service contracts and scheduled preventive care for
              installed Fujifilm medical imaging systems.
            </p>
          </Reveal>

          <StaggerContainer className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {SERVICES.map((service) => {
              const Icon = SERVICE_ICONS[service.code];
              return (
                <StaggerItem key={service.code}>
                  <div className="h-full flex flex-col p-7 rounded-lg bg-white border border-slate-200 hover:border-[#087FC4]/50 hover:shadow-[0_16px_40px_rgba(11,35,69,0.07)] transition-all duration-300">
                    <div className="flex items-center justify-between gap-4 mb-6">
                      <div className="w-12 h-12 rounded-md bg-[#EAF5FC] text-[#087FC4] flex items-center justify-center">
                        <Icon className="w-6 h-6" />
                      </div>
                      <span className="px-2.5 py-1 text-xs font-bold tracking-[0.12em] uppercase bg-[#0B2345] text-white rounded-sm">
                        {service.code}
                      </span>
                    </div>

                    <h3 className="text-xl font-bold text-[#0B2345]">
                      {service.title}
                    </h3>
                    <p className="mt-3 text-[14.5px] leading-relaxed text-[#64748B] flex-1">
                      {service.shortDescription}
                    </p>

                    <ul className="mt-5 pt-5 border-t border-slate-100 space-y-2.5">
                      {service.focusAreas.slice(0, 3).map((point) => (
                        <li
                          key={point}
                          className="flex items-start gap-2.5 text-[13.5px] text-[#172B4D]"
                        >
                          <CheckCircle2 className="w-4 h-4 text-[#087FC4] shrink-0 mt-0.5" />
                          <span>{point}</span>
                        </li>
                      ))}
                    </ul>

                    <div className="mt-7 pt-5 border-t border-slate-100 flex items-center justify-between gap-3">
                      <button
                        type="button"
                        onClick={() =>
                          openEnquiryModal({
                            title: `Request ${service.code} Service`,
                            subtitle: `${service.fullName} enquiry for your installed medical imaging equipment.`,
                            enquiryType: service.code,
                          })
                        }
                        className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-2.5 bg-[#0B2345] hover:bg-[#087FC4] text-white text-[13.5px] font-semibold rounded-md transition-colors cursor-pointer"
                      >
                        <span>Request Service</span>
                        <ArrowRight className="w-4 h-4" />
                      </button>
                      <Link
                        to={`/services#${service.code.toLowerCase()}`}
                        className="px-3.5 py-2.5 text-[13px] font-semibold text-[#087FC4] hover:text-[#0B2345] transition-colors"
                      >
                        Details
                      </Link>
                    </div>
                  </div>
                </StaggerItem>
              );
            })}
          </StaggerContainer>
        </div>
      </section>

      {/* =================================================================
          5. WHY CHOOSE AESHA HEALTH CARE?
      ================================================================== */}
      <section className="py-20 lg:py-24 bg-[#0B2345] text-white relative overflow-hidden">
        <div className="absolute inset-0 bg-medical-grid pointer-events-none opacity-80" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            {/* Left Image & Intro */}
            <Reveal className="lg:col-span-5 space-y-6">
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#7CC7F5] mb-3">
                  Why Partner With Us
                </p>
                <h2 className="text-3xl sm:text-[36px] font-extrabold text-white leading-[1.15]">
                  Why Choose Aesha Health Care?
                </h2>
                <p className="mt-4 text-[15px] leading-relaxed text-slate-300">
                  Medical imaging systems are vital to accurate clinical care.
                  We combine focused Fujifilm product knowledge with disciplined
                  preventive servicing so diagnostic teams can focus on patient
                  outcomes.
                </p>
              </div>

              <div className="rounded-lg overflow-hidden border border-white/15 shadow-[0_20px_50px_rgba(3,12,28,0.45)]">
                <img
                  src="/images/service-engineer.jpg"
                  alt="Biomedical technical specialist performing preventive calibration on a medical imaging reader"
                  loading="lazy"
                  className="w-full h-[260px] sm:h-[300px] object-cover object-center"
                />
              </div>
            </Reveal>

            {/* Right 5 Feature Pillars */}
            <StaggerContainer className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
              {WHY_CHOOSE_ITEMS.map((item, idx) => {
                const Icon = item.icon;
                const isLastOdd = idx === WHY_CHOOSE_ITEMS.length - 1;
                return (
                  <StaggerItem
                    key={item.title}
                    className={isLastOdd ? 'sm:col-span-2' : ''}
                  >
                    <div className="h-full p-6 rounded-lg bg-white/[0.05] border border-white/10 hover:border-[#087FC4]/70 hover:bg-white/[0.08] transition-all">
                      <div className="w-10 h-10 rounded-md bg-[#087FC4]/20 border border-[#087FC4]/40 flex items-center justify-center text-[#7CC7F5] mb-4">
                        <Icon className="w-5 h-5" />
                      </div>
                      <h3 className="text-[17px] font-bold text-white">
                        {item.title}
                      </h3>
                      <p className="mt-2 text-[14px] leading-relaxed text-slate-300">
                        {item.description}
                      </p>
                    </div>
                  </StaggerItem>
                );
              })}
            </StaggerContainer>
          </div>
        </div>
      </section>

      {/* =================================================================
          6. PROCESS SECTION (4-STEP WORKFLOW)
      ================================================================== */}
      <section className="py-20 lg:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal className="text-center max-w-2xl mx-auto mb-16">
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#087FC4] mb-3">
              How We Work
            </p>
            <h2 className="text-3xl sm:text-[36px] lg:text-[40px] font-extrabold text-[#0B2345] leading-[1.15]">
              A Clear, Dependable 4-Step Process
            </h2>
            <p className="mt-3 text-[15.5px] text-[#64748B]">
              From initial equipment or maintenance enquiry through long-term
              clinical support.
            </p>
          </Reveal>

          <StaggerContainer className="relative grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {/* Subtle horizontal connector line on large screens */}
            <div
              aria-hidden="true"
              className="hidden lg:block absolute top-9 left-[12%] right-[12%] h-px bg-slate-200"
            />
            {PROCESS_STEPS.map((item) => (
              <StaggerItem key={item.step}>
                <div className="relative h-full p-6 rounded-lg bg-[#F8FBFE] border border-slate-200/90">
                  <div className="relative z-10 w-12 h-12 rounded-md bg-[#0B2345] text-white font-display font-extrabold text-base flex items-center justify-center mb-5 shadow-xs">
                    {item.step}
                  </div>
                  <h3 className="text-[18px] font-bold text-[#0B2345]">
                    {item.title}
                  </h3>
                  <p className="mt-2.5 text-[14px] leading-relaxed text-[#64748B]">
                    {item.description}
                  </p>
                </div>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </section>

      {/* =================================================================
          7. FINAL CTA SECTION
      ================================================================== */}
      <section className="py-16 lg:py-20 bg-[#EAF5FC] border-t border-[#087FC4]/15">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal className="bg-[#0B2345] rounded-lg px-6 py-12 sm:px-12 lg:px-16 lg:py-14 relative overflow-hidden">
            <div className="absolute inset-0 bg-medical-grid opacity-70 pointer-events-none" />
            <div className="relative flex flex-col lg:flex-row lg:items-center justify-between gap-8">
              <div className="max-w-2xl">
                <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#7CC7F5] mb-3">
                  Connect With Aesha Health Care
                </p>
                <h2 className="text-2xl sm:text-3xl lg:text-[34px] font-extrabold text-white leading-tight">
                  Looking for Medical Imaging Solutions or Maintenance Support?
                </h2>
                <p className="mt-3 text-[15.5px] text-slate-300">
                  Connect with Aesha Health Care to discuss your equipment and
                  service requirements.
                </p>
              </div>

              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5 shrink-0">
                <Link
                  to="/contact"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3.5 bg-white hover:bg-[#EAF5FC] text-[#0B2345] text-[14.5px] font-bold rounded-md transition-colors"
                >
                  <PhoneCall className="w-4 h-4 text-[#087FC4]" />
                  <span>Contact Our Team</span>
                </Link>
                <button
                  type="button"
                  onClick={() =>
                    openEnquiryModal({
                      title: 'Request a Quote',
                      subtitle:
                        'Tell us about your Fujifilm equipment or maintenance contract requirements.',
                      enquiryType: 'Product Sales',
                    })
                  }
                  className="inline-flex items-center justify-center gap-2 px-6 py-3.5 bg-[#087FC4] hover:bg-[#06659D] text-white text-[14.5px] font-semibold rounded-md transition-colors cursor-pointer"
                >
                  <span>Request a Quote</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </PageTransition>
  );
};

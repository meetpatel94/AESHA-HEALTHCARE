import React from 'react';
import { Link, useParams } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  MessageCircle,
  MessageSquare,
  ShieldCheck,
  Info,
  Wrench,
} from 'lucide-react';
import { getProductBySlug, PRODUCTS } from '../data/products';
import { getWhatsAppUrl, SITE_CONFIG } from '../config/siteConfig';
import { ProductCard } from '../components/ProductCard';
import { PageTransition, Reveal } from '../components/MotionPrimitives';
import { useEnquiryModal } from '../context/EnquiryModalContext';
import { usePageMeta } from '../hooks/usePageMeta';
import { NotFoundPage } from './NotFoundPage';

export const ProductDetailPage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const product = slug ? getProductBySlug(slug) : undefined;
  const { openEnquiryModal } = useEnquiryModal();

  usePageMeta({
    title: product ? product.name : 'Product Not Found',
    description: product
      ? `${product.name} (${product.categoryLabel}) available through Aesha Health Care with AMC, CMC, and Preventive Maintenance support.`
      : 'Requested medical imaging product could not be found.',
  });

  if (!product) {
    return <NotFoundPage />;
  }

  const relatedProducts = PRODUCTS.filter(
    (p) => p.category === product.category && p.id !== product.id
  );

  const modelLabel = `${product.name} (${
    product.category === 'cr-systems' ? 'CR System' : 'Dry Laser Imager'
  })`;

  return (
    <PageTransition>
      <div className="pt-[82px] bg-white">
        {/* Breadcrumb Strip */}
        <div className="bg-[#F4F9FD] border-b border-slate-200">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex flex-wrap items-center justify-between gap-3">
            <nav aria-label="Breadcrumb" className="text-[13px] text-[#64748B]">
              <ol className="flex flex-wrap items-center gap-2">
                <li>
                  <Link to="/" className="hover:text-[#087FC4]">
                    Home
                  </Link>
                </li>
                <li>/</li>
                <li>
                  <Link to="/products" className="hover:text-[#087FC4]">
                    Products
                  </Link>
                </li>
                <li>/</li>
                <li>
                  <Link
                    to={`/products?category=${product.category}`}
                    className="hover:text-[#087FC4]"
                  >
                    {product.categoryLabel}
                  </Link>
                </li>
                <li>/</li>
                <li className="font-semibold text-[#0B2345]">{product.name}</li>
              </ol>
            </nav>

            <Link
              to="/products"
              className="inline-flex items-center gap-1.5 text-[13px] font-semibold text-[#087FC4] hover:text-[#0B2345]"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Back to Catalogue</span>
            </Link>
          </div>
        </div>

        {/* Main Product Overview */}
        <section className="py-12 lg:py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
              {/* Product Image Showcase */}
              <Reveal className="lg:col-span-6">
                <div className="rounded-lg overflow-hidden border border-slate-200 bg-[#F4F7FA] shadow-[0_10px_30px_rgba(11,35,69,0.06)]">
                  <img
                    src={product.image}
                    alt={product.imageAlt}
                    className="w-full h-[280px] sm:h-[380px] lg:h-[420px] object-cover object-center"
                  />
                </div>
                <p className="mt-3 text-xs text-[#64748B]">
                  Representative product category imagery. Request verified
                  Fujifilm brochures from Aesha Health Care for final equipment
                  visuals and exact configurations.
                </p>
              </Reveal>

              {/* Product Details & CTAs */}
              <Reveal delay={0.08} className="lg:col-span-6 space-y-6">
                <div>
                  <span className="inline-flex items-center px-3 py-1 text-xs font-bold uppercase tracking-[0.12em] bg-[#EAF5FC] text-[#087FC4] rounded-sm">
                    {product.categoryLabel}
                  </span>
                  <h1 className="mt-3 text-3xl sm:text-4xl font-extrabold text-[#0B2345] leading-tight">
                    {product.name}
                  </h1>
                  <p className="mt-4 text-[15.5px] leading-relaxed text-[#64748B]">
                    {product.overview}
                  </p>
                </div>

                {/* Ideal Healthcare Environments */}
                <div className="p-5 rounded-lg bg-[#F8FBFE] border border-slate-200">
                  <h2 className="text-xs font-bold uppercase tracking-[0.14em] text-[#0B2345] mb-3">
                    Suitable Healthcare Settings
                  </h2>
                  <div className="flex flex-wrap gap-2">
                    {product.idealFor.map((setting) => (
                      <span
                        key={setting}
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 text-[13px] font-medium bg-white border border-slate-200 text-[#172B4D] rounded-sm"
                      >
                        <CheckCircle2 className="w-3.5 h-3.5 text-[#087FC4]" />
                        {setting}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Primary CTAs */}
                <div className="flex flex-col sm:flex-row gap-3">
                  <button
                    type="button"
                    onClick={() =>
                      openEnquiryModal({
                        title: `Request a Quote — ${product.name}`,
                        subtitle:
                          'Share your facility details to receive a quote and consultation from Aesha Health Care.',
                        enquiryType: 'Product Sales',
                        productOrModel: modelLabel,
                      })
                    }
                    className="flex-1 inline-flex items-center justify-center gap-2 px-6 py-3.5 bg-[#087FC4] hover:bg-[#06659D] text-white text-[14.5px] font-semibold rounded-md transition-colors cursor-pointer"
                  >
                    <span>Request a Quote</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>

                  <button
                    type="button"
                    onClick={() =>
                      openEnquiryModal({
                        title: `Ask About ${product.name}`,
                        subtitle:
                          'Have questions regarding compatibility, brochures, or service plans? Send us a message.',
                        enquiryType: 'General Enquiry',
                        productOrModel: modelLabel,
                      })
                    }
                    className="flex-1 inline-flex items-center justify-center gap-2 px-6 py-3.5 bg-[#0B2345] hover:bg-[#133463] text-white text-[14.5px] font-semibold rounded-md transition-colors cursor-pointer"
                  >
                    <MessageSquare className="w-4 h-4" />
                    <span>Ask About This Product</span>
                  </button>
                </div>

                <div className="flex flex-wrap items-center gap-4 pt-2 text-[13.5px]">
                  <a
                    href={getWhatsAppUrl(
                      `Hello Aesha Health Care, I would like to enquire about ${product.name}.`
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 font-semibold text-[#1F9D55] hover:underline"
                  >
                    <MessageCircle className="w-4 h-4" />
                    <span>Enquire on WhatsApp</span>
                  </a>
                  <span className="text-slate-300">|</span>
                  <Link
                    to="/services#service-form"
                    className="inline-flex items-center gap-1.5 font-semibold text-[#087FC4] hover:text-[#0B2345]"
                  >
                    <Wrench className="w-4 h-4" />
                    <span>Need AMC / CMC / PMS for an existing unit?</span>
                  </Link>
                </div>
              </Reveal>
            </div>
          </div>
        </section>

        {/* Key Features & Technical Specifications (Editable Placeholders) */}
        <section className="py-14 lg:py-16 bg-[#F8FBFE] border-y border-slate-200">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
            {/* Key Features */}
            <Reveal>
              <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-6">
                <div>
                  <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#087FC4]">
                    Product Highlights
                  </p>
                  <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0B2345] mt-1">
                    Key Features
                  </h2>
                </div>
                <span className="inline-flex items-center gap-1.5 px-3 py-1 text-xs font-medium bg-[#EAF5FC] text-[#0B2345] rounded-sm border border-[#087FC4]/20">
                  <Info className="w-3.5 h-3.5 text-[#087FC4]" />
                  Editable placeholders — insert verified brochure details
                </span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {product.keyFeatures.map((feature, index) => (
                  <div
                    key={feature}
                    className="p-5 bg-white border border-slate-200 rounded-lg flex items-start gap-3.5"
                  >
                    <span className="w-7 h-7 rounded-sm bg-[#EAF5FC] text-[#087FC4] text-xs font-bold flex items-center justify-center shrink-0 mt-0.5">
                      0{index + 1}
                    </span>
                    <p className="text-[14.5px] leading-relaxed text-[#172B4D]">
                      {feature}
                    </p>
                  </div>
                ))}
              </div>
            </Reveal>

            {/* Technical Specifications Table */}
            <Reveal>
              <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-6">
                <div>
                  <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#087FC4]">
                    Datasheet Structure
                  </p>
                  <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0B2345] mt-1">
                    Technical Specifications
                  </h2>
                </div>
                <span className="text-xs text-[#64748B]">
                  Unverified specifications are intentionally left as editable placeholders.
                </span>
              </div>

              <div className="bg-white border border-slate-200 rounded-lg overflow-hidden">
                <div className="overflow-x-auto">
                  <table className="w-full text-left border-collapse">
                    <thead>
                      <tr className="bg-[#0B2345] text-white text-xs uppercase tracking-[0.12em]">
                        <th className="py-3.5 px-5 font-semibold w-1/3">
                          Parameter
                        </th>
                        <th className="py-3.5 px-5 font-semibold">
                          Specification Details
                        </th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-200 text-[14px]">
                      {product.specifications.map((row) => (
                        <tr
                          key={row.label}
                          className="hover:bg-[#F8FBFE] transition-colors"
                        >
                          <td className="py-4 px-5 font-semibold text-[#0B2345] align-top">
                            {row.label}
                          </td>
                          <td
                            className={`py-4 px-5 align-top ${
                              row.isPlaceholder
                                ? 'text-[#64748B] italic'
                                : 'text-[#172B4D] font-medium'
                            }`}
                          >
                            {row.value}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </Reveal>

            {/* Maintenance Support Callout */}
            <Reveal className="p-6 sm:p-8 rounded-lg bg-[#0B2345] text-white flex flex-col lg:flex-row lg:items-center justify-between gap-6">
              <div className="flex items-start gap-4 max-w-2xl">
                <div className="w-11 h-11 rounded-md bg-[#087FC4]/25 border border-[#087FC4]/40 flex items-center justify-center shrink-0">
                  <ShieldCheck className="w-6 h-6 text-[#7CC7F5]" />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-white">
                    Maintenance & Preventive Servicing for {product.name}
                  </h3>
                  <p className="mt-1.5 text-[14px] text-slate-300 leading-relaxed">
                    Aesha Health Care provides AMC, CMC, and Preventive
                    Maintenance Services (PMS) to help hospitals and diagnostic
                    centres care for their installed Fujifilm medical imaging
                    systems.
                  </p>
                </div>
              </div>
              <Link
                to="/services#service-form"
                className="inline-flex items-center justify-center gap-2 px-5 py-3 bg-[#087FC4] hover:bg-[#06659D] text-white text-sm font-semibold rounded-md transition-colors shrink-0"
              >
                <span>Explore Service Contracts</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </Reveal>

            <p className="text-[12.5px] text-[#64748B]">
              {SITE_CONFIG.partnerDisclosure}
            </p>
          </div>
        </section>

        {/* Related Products */}
        {relatedProducts.length > 0 && (
          <section className="py-16 bg-white">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="flex items-center justify-between gap-4 mb-8">
                <div>
                  <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#087FC4]">
                    Same Category
                  </p>
                  <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0B2345] mt-1">
                    More {product.categoryLabel}
                  </h2>
                </div>
                <Link
                  to={`/products?category=${product.category}`}
                  className="text-sm font-semibold text-[#087FC4] hover:text-[#0B2345]"
                >
                  View All
                </Link>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {relatedProducts.map((rel) => (
                  <ProductCard key={rel.id} product={rel} />
                ))}
              </div>
            </div>
          </section>
        )}
      </div>
    </PageTransition>
  );
};

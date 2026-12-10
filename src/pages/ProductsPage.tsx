import React, { useMemo } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ArrowRight,
  Layers,
  Printer,
  LayoutGrid,
  CheckCircle2,
  MessageSquare,
  FileText,
  Info,
} from 'lucide-react';
import {
  PRODUCTS,
  PRODUCT_CATEGORIES,
  ProductCategory,
} from '../data/products';
import { SITE_CONFIG } from '../config/siteConfig';
import {
  PageTransition,
  Reveal,
  EASE_PREMIUM,
} from '../components/MotionPrimitives';
import { useEnquiryModal } from '../context/EnquiryModalContext';
import { usePageMeta } from '../hooks/usePageMeta';

export const ProductsPage: React.FC = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const { openEnquiryModal } = useEnquiryModal();

  usePageMeta({
    title: 'Fujifilm Medical Imaging Products Catalogue',
    description:
      'Explore Fujifilm CR Systems (Prima T, Prima T2, Prima TM) and Dry Laser Imagers (Drypix Edge, Drypix Smart, Drypix Lite) offered by Aesha Health Care.',
  });

  const rawCategory = searchParams.get('category');
  const activeCategory: 'all' | ProductCategory =
    rawCategory === 'cr-systems' || rawCategory === 'dry-laser-imagers'
      ? rawCategory
      : 'all';

  const setCategory = (cat: 'all' | ProductCategory) => {
    if (cat === 'all') {
      setSearchParams({});
    } else {
      setSearchParams({ category: cat });
    }
  };

  const filteredProducts = useMemo(() => {
    if (activeCategory === 'all') return PRODUCTS;
    return PRODUCTS.filter((p) => p.category === activeCategory);
  }, [activeCategory]);

  const activeCategoryMeta = PRODUCT_CATEGORIES.find(
    (c) => c.id === activeCategory
  );

  const categoryIcons = {
    all: LayoutGrid,
    'cr-systems': Layers,
    'dry-laser-imagers': Printer,
  };

  return (
    <PageTransition>
      {/* Top Banner */}
      <section className="relative bg-[#0B2345] text-white pt-32 pb-16 lg:pt-36 lg:pb-20 overflow-hidden">
        <div className="absolute inset-0 bg-medical-grid pointer-events-none" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#7CC7F5] mb-3">
              Equipment Catalogue
            </p>
            <h1 className="text-3xl sm:text-4xl lg:text-[44px] font-extrabold leading-[1.12] text-white">
              Fujifilm Medical Imaging Solutions
            </h1>
            <p className="mt-4 text-[16px] leading-relaxed text-slate-300">
              Aesha Health Care supplies Fujifilm Computed Radiography (CR)
              systems and Medical Dry Laser Imagers alongside dedicated AMC,
              CMC, and Preventive Maintenance Services for hospitals and
              diagnostic centres.
            </p>
          </div>
        </div>
      </section>

      {/* Filter Bar & Catalogue */}
      <section className="py-12 lg:py-16 bg-[#F8FBFE] min-h-[60vh]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Category Filter Tabs */}
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-8 mb-10 border-b border-slate-200">
            <div
              role="tablist"
              aria-label="Product category filter"
              className="flex flex-wrap items-center gap-2.5"
            >
              {PRODUCT_CATEGORIES.map((cat) => {
                const Icon = categoryIcons[cat.id];
                const isActive = activeCategory === cat.id;
                const count =
                  cat.id === 'all'
                    ? PRODUCTS.length
                    : PRODUCTS.filter((p) => p.category === cat.id).length;
                return (
                  <button
                    key={cat.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setCategory(cat.id)}
                    className={`inline-flex items-center gap-2 px-4 py-2.5 text-sm font-semibold rounded-md border transition-all duration-200 cursor-pointer ${
                      isActive
                        ? 'bg-[#0B2345] text-white border-[#0B2345] shadow-xs'
                        : 'bg-white text-[#172B4D] border-slate-200 hover:border-[#087FC4] hover:text-[#087FC4]'
                    }`}
                  >
                    <Icon className="w-4 h-4" />
                    <span>{cat.label}</span>
                    <span
                      className={`text-xs px-1.5 py-0.5 rounded-sm ${
                        isActive
                          ? 'bg-white/15 text-white'
                          : 'bg-slate-100 text-[#64748B]'
                      }`}
                    >
                      {count}
                    </span>
                  </button>
                );
              })}
            </div>

            {activeCategoryMeta && (
              <p className="text-[13.5px] text-[#64748B] max-w-md">
                {activeCategoryMeta.description}
              </p>
            )}
          </div>

          {/* Transparent specification notice */}
          <div className="mb-10 p-4 rounded-md bg-white border border-slate-200 flex items-start gap-3">
            <Info className="w-5 h-5 text-[#087FC4] shrink-0 mt-0.5" />
            <p className="text-[13.5px] text-[#64748B]">
              <strong className="text-[#0B2345]">Specification Notice:</strong>{' '}
              Key features and technical specifications on individual product
              pages use structured editable placeholders until verified
              manufacturer datasheets are uploaded. Contact Aesha Health Care
              for official Fujifilm product brochures and configuration advice.
            </p>
          </div>

          {/* Animated Product List */}
          <AnimatePresence mode="wait">
            <motion.div
              key={activeCategory}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.3, ease: EASE_PREMIUM }}
              className="space-y-8"
            >
              {filteredProducts.map((product) => (
                <article
                  key={product.id}
                  className="group bg-white border border-slate-200 rounded-lg overflow-hidden shadow-[0_2px_14px_rgba(11,35,69,0.04)] hover:border-[#087FC4]/45 hover:shadow-[0_14px_38px_rgba(11,35,69,0.08)] transition-all duration-300"
                >
                  <div className="grid grid-cols-1 lg:grid-cols-12">
                    {/* Large Product Image */}
                    <Link
                      to={`/products/${product.slug}`}
                      className="lg:col-span-5 relative bg-[#F4F7FA] overflow-hidden border-b lg:border-b-0 lg:border-r border-slate-100 min-h-[240px] sm:min-h-[300px]"
                    >
                      <img
                        src={product.image}
                        alt={product.imageAlt}
                        loading="lazy"
                        className="w-full h-full object-cover object-center transition-transform duration-500 group-hover:scale-[1.03]"
                      />
                      <span className="absolute top-4 left-4 px-3 py-1 text-[11px] font-bold uppercase tracking-[0.12em] bg-white/95 text-[#0B2345] border border-slate-200 rounded-sm">
                        {product.categoryLabel}
                      </span>
                    </Link>

                    {/* Detailed Card Content */}
                    <div className="lg:col-span-7 p-6 sm:p-8 flex flex-col justify-between">
                      <div>
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <span className="text-xs font-bold uppercase tracking-[0.14em] text-[#087FC4]">
                            Fujifilm {product.categoryLabel}
                          </span>
                          <Link
                            to={`/products/${product.slug}`}
                            className="inline-flex items-center gap-1 text-xs font-semibold text-[#0B2345] hover:text-[#087FC4] transition-colors"
                          >
                            <FileText className="w-3.5 h-3.5" />
                            <span>Full Specification View</span>
                          </Link>
                        </div>

                        <h2 className="mt-2 text-2xl sm:text-[26px] font-extrabold text-[#0B2345]">
                          <Link
                            to={`/products/${product.slug}`}
                            className="hover:text-[#087FC4] transition-colors"
                          >
                            {product.name}
                          </Link>
                        </h2>

                        <p className="mt-3 text-[15px] leading-relaxed text-[#64748B]">
                          {product.overview}
                        </p>

                        {/* Preview of Key Features (Editable Placeholders) */}
                        <div className="mt-5 pt-5 border-t border-slate-100">
                          <h3 className="text-xs font-bold uppercase tracking-[0.12em] text-[#0B2345] mb-3">
                            Key Highlights (Editable Placeholders)
                          </h3>
                          <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                            {product.keyFeatures.slice(0, 2).map((feat) => (
                              <li
                                key={feat}
                                className="flex items-start gap-2 text-[13px] text-[#64748B]"
                              >
                                <CheckCircle2 className="w-4 h-4 text-[#087FC4] shrink-0 mt-0.5" />
                                <span>{feat}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>

                      {/* Action Buttons */}
                      <div className="mt-7 pt-5 border-t border-slate-100 flex flex-wrap items-center gap-3">
                        <Link
                          to={`/products/${product.slug}`}
                          className="inline-flex items-center justify-center gap-2 px-5 py-2.5 bg-[#0B2345] hover:bg-[#133463] text-white text-[13.5px] font-semibold rounded-md transition-colors"
                        >
                          <span>View Product Details</span>
                          <ArrowRight className="w-4 h-4" />
                        </Link>
                        <button
                          type="button"
                          onClick={() =>
                            openEnquiryModal({
                              title: `Request a Quote — ${product.name}`,
                              subtitle:
                                'Receive commercial quote details and clinical deployment consultation from Aesha Health Care.',
                              enquiryType: 'Product Sales',
                              productOrModel: `${product.name} (${
                                product.category === 'cr-systems'
                                  ? 'CR System'
                                  : 'Dry Laser Imager'
                              })`,
                            })
                          }
                          className="inline-flex items-center justify-center gap-2 px-5 py-2.5 bg-[#087FC4] hover:bg-[#06659D] text-white text-[13.5px] font-semibold rounded-md transition-colors cursor-pointer"
                        >
                          <span>Request a Quote</span>
                        </button>
                        <button
                          type="button"
                          onClick={() =>
                            openEnquiryModal({
                              title: `Ask About ${product.name}`,
                              subtitle:
                                'Ask our team for official Fujifilm documentation, compatibility guidance, or AMC/CMC options.',
                              enquiryType: 'General Enquiry',
                              productOrModel: `${product.name} (${
                                product.category === 'cr-systems'
                                  ? 'CR System'
                                  : 'Dry Laser Imager'
                              })`,
                            })
                          }
                          className="inline-flex items-center justify-center gap-2 px-4 py-2.5 bg-[#EAF5FC] hover:bg-[#D9EEFB] text-[#0B2345] text-[13.5px] font-semibold rounded-md transition-colors cursor-pointer"
                        >
                          <MessageSquare className="w-4 h-4 text-[#087FC4]" />
                          <span>Ask About This Product</span>
                        </button>
                      </div>
                    </div>
                  </div>
                </article>
              ))}
            </motion.div>
          </AnimatePresence>

          {/* Partner Disclosure Note */}
          <Reveal className="mt-14 p-5 rounded-lg bg-white border border-slate-200 text-center">
            <p className="text-[13px] text-[#64748B] max-w-3xl mx-auto">
              {SITE_CONFIG.partnerDisclosure}
            </p>
          </Reveal>
        </div>
      </section>
    </PageTransition>
  );
};

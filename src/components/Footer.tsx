import React from 'react';
import { Link } from 'react-router-dom';
import {
  Phone,
  Mail,
  MapPin,
  MessageCircle,
  ArrowUpRight,
  Clock,
} from 'lucide-react';
import { BrandLogo } from './BrandLogo';
import { PRODUCTS } from '../data/products';
import { SITE_CONFIG, getWhatsAppUrl } from '../config/siteConfig';

export const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#0B2345] text-white border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8 pb-12 border-b border-white/10">
          {/* Column 1: Company Intro */}
          <div className="lg:col-span-4 space-y-5">
            <Link to="/" aria-label="Aesha Health Care Home">
              <BrandLogo variant="light" />
            </Link>
            <p className="text-[14px] leading-relaxed text-slate-300 max-w-sm">
              Aesha Health Care supports hospitals, diagnostic centres, and
              radiology facilities with Fujifilm medical imaging equipment sales,
              Annual Maintenance Contracts (AMC), Comprehensive Maintenance
              Contracts (CMC), and Preventive Maintenance Services (PMS).
            </p>
            <div className="p-3.5 rounded-md bg-white/[0.04] border border-white/10">
              <p className="text-[12px] leading-relaxed text-slate-300/90">
                {SITE_CONFIG.partnerDisclosure}
              </p>
            </div>
          </div>

          {/* Column 2: Quick Links */}
          <div className="lg:col-span-2">
            <h3 className="text-xs font-bold uppercase tracking-[0.14em] text-[#7CC7F5] mb-5">
              Quick Links
            </h3>
            <ul className="space-y-3 text-[14px]">
              {[
                { label: 'Home', to: '/' },
                { label: 'Products Catalogue', to: '/products' },
                { label: 'Maintenance Services', to: '/services' },
                { label: 'About Us', to: '/about' },
                { label: 'Contact Us', to: '/contact' },
              ].map((link) => (
                <li key={link.to}>
                  <Link
                    to={link.to}
                    className="text-slate-300 hover:text-white transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Products */}
          <div className="lg:col-span-3">
            <h3 className="text-xs font-bold uppercase tracking-[0.14em] text-[#7CC7F5] mb-5">
              Fujifilm Equipment
            </h3>
            <ul className="space-y-2.5 text-[14px]">
              {PRODUCTS.map((product) => (
                <li key={product.id}>
                  <Link
                    to={`/products/${product.slug}`}
                    className="text-slate-300 hover:text-white transition-colors inline-flex items-center gap-1.5"
                  >
                    <span>{product.name}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Services & Contact Placeholders */}
          <div className="lg:col-span-3 space-y-6">
            <div>
              <h3 className="text-xs font-bold uppercase tracking-[0.14em] text-[#7CC7F5] mb-4">
                Maintenance Services
              </h3>
              <ul className="space-y-2.5 text-[14px]">
                <li>
                  <Link
                    to="/services#amc"
                    className="text-slate-300 hover:text-white transition-colors"
                  >
                    AMC – Annual Maintenance Contract
                  </Link>
                </li>
                <li>
                  <Link
                    to="/services#cmc"
                    className="text-slate-300 hover:text-white transition-colors"
                  >
                    CMC – Comprehensive Maintenance Contract
                  </Link>
                </li>
                <li>
                  <Link
                    to="/services#pms"
                    className="text-slate-300 hover:text-white transition-colors"
                  >
                    PMS – Preventive Maintenance Service
                  </Link>
                </li>
              </ul>
            </div>

            <div className="pt-4 border-t border-white/10 space-y-3 text-[13.5px]">
              <h3 className="text-xs font-bold uppercase tracking-[0.14em] text-[#7CC7F5]">
                Contact Details
              </h3>
              <a
                href={SITE_CONFIG.contact.phoneHref}
                className="flex items-start gap-2.5 text-slate-300 hover:text-white transition-colors"
              >
                <Phone className="w-4 h-4 text-[#087FC4] shrink-0 mt-0.5" />
                <span>{SITE_CONFIG.contact.phoneDisplay}</span>
              </a>
              <a
                href={SITE_CONFIG.contact.emailHref}
                className="flex items-start gap-2.5 text-slate-300 hover:text-white transition-colors break-all"
              >
                <Mail className="w-4 h-4 text-[#087FC4] shrink-0 mt-0.5" />
                <span>{SITE_CONFIG.contact.email}</span>
              </a>
              <div className="flex items-start gap-2.5 text-slate-300">
                <MapPin className="w-4 h-4 text-[#087FC4] shrink-0 mt-0.5" />
                <span>
                  {SITE_CONFIG.contact.addressLine1},{' '}
                  {SITE_CONFIG.contact.addressLine2}
                </span>
              </div>
              <div className="flex items-start gap-2.5 text-slate-300">
                <Clock className="w-4 h-4 text-[#087FC4] shrink-0 mt-0.5" />
                <span>
                  {SITE_CONFIG.contact.businessHours[0].label}:{' '}
                  {SITE_CONFIG.contact.businessHours[0].value}
                </span>
              </div>
              <a
                href={getWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 mt-2 px-3.5 py-2 rounded-md bg-white/[0.08] hover:bg-[#087FC4] text-white text-[13px] font-medium transition-colors"
              >
                <MessageCircle className="w-4 h-4" />
                <span>WhatsApp Enquiry</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Copyright Row */}
        <div className="pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-[13px] text-slate-400">
          <p>
            © {currentYear} {SITE_CONFIG.companyName}. All rights reserved.
          </p>
          <p className="text-[12px] text-slate-400/90">
            Editable business contact & specification placeholders ready for final deployment.
          </p>
        </div>
      </div>
    </footer>
  );
};

import React, { useState, useEffect, useRef } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ChevronDown,
  Menu,
  X,
  ArrowRight,
  Phone,
  Layers,
  Printer,
  LogIn,
  LayoutDashboard,
} from 'lucide-react';
import { BrandLogo } from './BrandLogo';
import { PRODUCTS } from '../data/products';
import { SITE_CONFIG } from '../config/siteConfig';
import { useEnquiryModal } from '../context/EnquiryModalContext';
import { useAuth } from '../context/AuthContext';
import { EASE_PREMIUM } from './MotionPrimitives';

const HERO_DARK_ROUTES = ['/', '/products', '/services', '/about', '/contact'];

export const Navbar: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [productsOpen, setProductsOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [mobileProductsExpanded, setMobileProductsExpanded] = useState(false);

  const dropdownRef = useRef<HTMLDivElement>(null);
  const location = useLocation();
  const { openEnquiryModal } = useEnquiryModal();
  const { isAuthenticated, user } = useAuth();

  const dashboardHref = user?.role === 'admin' ? '/admin/dashboard' : '/user/dashboard';
  const dashboardLabel = user?.role === 'admin' ? 'Admin Dashboard' : 'My Dashboard';

  const hasDarkHero = HERO_DARK_ROUTES.includes(location.pathname);
  const useSolidNavbar = isScrolled || !hasDarkHero || mobileMenuOpen;

  useEffect(() => {
    const onScroll = () => {
      setIsScrolled(window.scrollY > 28);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Close menus on route change
  useEffect(() => {
    setMobileMenuOpen(false);
    setProductsOpen(false);
  }, [location.pathname, location.search]);

  // Close desktop dropdown on outside click or Escape
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(e.target as Node)
      ) {
        setProductsOpen(false);
      }
    };
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setProductsOpen(false);
        setMobileMenuOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('keydown', handleEsc);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleEsc);
    };
  }, []);

  // Prevent body scroll when mobile menu is open
  useEffect(() => {
    if (mobileMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileMenuOpen]);

  const crProducts = PRODUCTS.filter((p) => p.category === 'cr-systems');
  const drypixProducts = PRODUCTS.filter(
    (p) => p.category === 'dry-laser-imagers'
  );

  const linkClass = ({ isActive }: { isActive: boolean }) =>
    `relative py-2 text-[14px] font-medium transition-colors duration-200 ${
      useSolidNavbar
        ? isActive
          ? 'text-[#087FC4]'
          : 'text-[#172B4D] hover:text-[#087FC4]'
        : isActive
          ? 'text-white'
          : 'text-white/85 hover:text-white'
    }`;

  return (
    <motion.header
      initial={{ opacity: 0, y: -18 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, ease: EASE_PREMIUM }}
      className={`fixed top-0 inset-x-0 z-50 transition-[background-color,border-color,box-shadow] duration-300 ${
        useSolidNavbar
          ? 'bg-white/97 backdrop-blur-md border-b border-slate-200/90 shadow-[0_2px_16px_rgba(11,35,69,0.06)]'
          : 'bg-transparent border-b border-white/10'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-[74px] lg:h-[82px]">
          {/* Brand Logo */}
          <Link
            to="/"
            aria-label="Aesha Health Care Home"
            className="focus-visible:outline-[#087FC4] rounded-md"
          >
            <BrandLogo variant={useSolidNavbar ? 'dark' : 'light'} />
          </Link>

          {/* Desktop Navigation */}
          <nav
            aria-label="Main navigation"
            className="hidden lg:flex items-center gap-7"
          >
            <NavLink to="/" end className={linkClass}>
              {({ isActive }) => (
                <>
                  <span>Home</span>
                  {isActive && (
                    <motion.span
                      layoutId="nav-active-bar"
                      className={`absolute left-0 right-0 -bottom-0.5 h-[2px] ${
                        useSolidNavbar ? 'bg-[#087FC4]' : 'bg-[#64C4FA]'
                      }`}
                      transition={{ duration: 0.25, ease: EASE_PREMIUM }}
                    />
                  )}
                </>
              )}
            </NavLink>

            {/* Products Dropdown */}
            <div
              ref={dropdownRef}
              className="relative"
              onMouseEnter={() => setProductsOpen(true)}
              onMouseLeave={() => setProductsOpen(false)}
            >
              <button
                type="button"
                onClick={() => setProductsOpen((prev) => !prev)}
                aria-expanded={productsOpen}
                aria-haspopup="true"
                className={`inline-flex items-center gap-1.5 py-2 text-[14px] font-medium transition-colors duration-200 cursor-pointer ${
                  location.pathname.startsWith('/products')
                    ? useSolidNavbar
                      ? 'text-[#087FC4]'
                      : 'text-white'
                    : useSolidNavbar
                      ? 'text-[#172B4D] hover:text-[#087FC4]'
                      : 'text-white/85 hover:text-white'
                }`}
              >
                <span>Products</span>
                <ChevronDown
                  className={`w-4 h-4 transition-transform duration-200 ${
                    productsOpen ? 'rotate-180' : ''
                  }`}
                />
              </button>

              <AnimatePresence>
                {productsOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 8 }}
                    transition={{ duration: 0.2, ease: EASE_PREMIUM }}
                    className="absolute left-1/2 -translate-x-1/2 top-full pt-3 w-[560px]"
                  >
                    <div className="bg-white border border-slate-200 rounded-lg shadow-[0_20px_50px_rgba(11,35,69,0.14)] overflow-hidden">
                      <div className="grid grid-cols-2 divide-x divide-slate-100 p-5 gap-4">
                        {/* Category 1 */}
                        <div>
                          <Link
                            to="/products?category=cr-systems"
                            className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.12em] text-[#087FC4] mb-3 hover:text-[#0B2345] transition-colors"
                          >
                            <Layers className="w-3.5 h-3.5" />
                            CR Systems
                          </Link>
                          <ul className="space-y-1">
                            {crProducts.map((product) => (
                              <li key={product.id}>
                                <Link
                                  to={`/products/${product.slug}`}
                                  className="group flex items-center justify-between px-3 py-2.5 rounded-md hover:bg-[#EAF5FC]/70 transition-colors"
                                >
                                  <div>
                                    <p className="text-[14px] font-semibold text-[#0B2345] group-hover:text-[#087FC4] transition-colors">
                                      {product.name}
                                    </p>
                                    <p className="text-xs text-[#64748B]">
                                      Computed Radiography
                                    </p>
                                  </div>
                                  <ArrowRight className="w-3.5 h-3.5 text-slate-300 group-hover:text-[#087FC4] group-hover:translate-x-0.5 transition-all" />
                                </Link>
                              </li>
                            ))}
                          </ul>
                        </div>

                        {/* Category 2 */}
                        <div className="pl-4">
                          <Link
                            to="/products?category=dry-laser-imagers"
                            className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.12em] text-[#087FC4] mb-3 hover:text-[#0B2345] transition-colors"
                          >
                            <Printer className="w-3.5 h-3.5" />
                            Dry Laser Imagers
                          </Link>
                          <ul className="space-y-1">
                            {drypixProducts.map((product) => (
                              <li key={product.id}>
                                <Link
                                  to={`/products/${product.slug}`}
                                  className="group flex items-center justify-between px-3 py-2.5 rounded-md hover:bg-[#EAF5FC]/70 transition-colors"
                                >
                                  <div>
                                    <p className="text-[14px] font-semibold text-[#0B2345] group-hover:text-[#087FC4] transition-colors">
                                      {product.name}
                                    </p>
                                    <p className="text-xs text-[#64748B]">
                                      Medical Dry Laser Printer
                                    </p>
                                  </div>
                                  <ArrowRight className="w-3.5 h-3.5 text-slate-300 group-hover:text-[#087FC4] group-hover:translate-x-0.5 transition-all" />
                                </Link>
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>

                      <div className="bg-[#F4F9FD] px-5 py-3 border-t border-slate-100 flex items-center justify-between">
                        <span className="text-xs text-[#64748B]">
                          Fujifilm equipment sales & maintenance support
                        </span>
                        <Link
                          to="/products"
                          className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#087FC4] hover:text-[#0B2345] transition-colors"
                        >
                          View Complete Catalogue
                          <ArrowRight className="w-3.5 h-3.5" />
                        </Link>
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            <NavLink to="/services" className={linkClass}>
              {({ isActive }) => (
                <>
                  <span>Services</span>
                  {isActive && (
                    <motion.span
                      layoutId="nav-active-bar"
                      className={`absolute left-0 right-0 -bottom-0.5 h-[2px] ${
                        useSolidNavbar ? 'bg-[#087FC4]' : 'bg-[#64C4FA]'
                      }`}
                      transition={{ duration: 0.25, ease: EASE_PREMIUM }}
                    />
                  )}
                </>
              )}
            </NavLink>

            <NavLink to="/about" className={linkClass}>
              {({ isActive }) => (
                <>
                  <span>About Us</span>
                  {isActive && (
                    <motion.span
                      layoutId="nav-active-bar"
                      className={`absolute left-0 right-0 -bottom-0.5 h-[2px] ${
                        useSolidNavbar ? 'bg-[#087FC4]' : 'bg-[#64C4FA]'
                      }`}
                      transition={{ duration: 0.25, ease: EASE_PREMIUM }}
                    />
                  )}
                </>
              )}
            </NavLink>

            <NavLink to="/contact" className={linkClass}>
              {({ isActive }) => (
                <>
                  <span>Contact Us</span>
                  {isActive && (
                    <motion.span
                      layoutId="nav-active-bar"
                      className={`absolute left-0 right-0 -bottom-0.5 h-[2px] ${
                        useSolidNavbar ? 'bg-[#087FC4]' : 'bg-[#64C4FA]'
                      }`}
                      transition={{ duration: 0.25, ease: EASE_PREMIUM }}
                    />
                  )}
                </>
              )}
            </NavLink>
          </nav>

          {/* Desktop CTA */}
          <div className="hidden lg:flex items-center gap-3">
            {isAuthenticated ? (
              <motion.div
                whileHover={{ y: -1 }}
                whileTap={{ scale: 0.98 }}
                transition={{ duration: 0.2 }}
              >
                <Link
                  to={dashboardHref}
                  className={`inline-flex items-center gap-2 px-5 py-2.5 text-[14px] font-semibold rounded-md transition-colors duration-200 ${
                    useSolidNavbar
                      ? 'bg-white border border-slate-300 text-[#0B2345] hover:border-[#087FC4] hover:text-[#087FC4]'
                      : 'bg-white/[0.1] border border-white/25 text-white hover:bg-white/[0.18]'
                  }`}
                >
                  <LayoutDashboard className="w-4 h-4" />
                  <span>{dashboardLabel}</span>
                </Link>
              </motion.div>
            ) : (
              <motion.div
                whileHover={{ y: -1 }}
                whileTap={{ scale: 0.98 }}
                transition={{ duration: 0.2 }}
              >
                <Link
                  to="/login"
                  className={`inline-flex items-center gap-2 px-5 py-2.5 text-[14px] font-semibold rounded-md transition-colors duration-200 ${
                    useSolidNavbar
                      ? 'bg-white border border-slate-300 text-[#0B2345] hover:border-[#087FC4] hover:text-[#087FC4]'
                      : 'bg-white/[0.1] border border-white/25 text-white hover:bg-white/[0.18]'
                  }`}
                >
                  <LogIn className="w-4 h-4" />
                  <span>Login</span>
                </Link>
              </motion.div>
            )}
            <motion.button
              type="button"
              whileHover={{ y: -1 }}
              whileTap={{ scale: 0.98 }}
              onClick={() =>
                openEnquiryModal({
                  title: 'Request a Quote',
                  subtitle:
                    'Share your hospital or diagnostic centre requirements for Fujifilm equipment or maintenance contracts.',
                  enquiryType: 'Product Sales',
                })
              }
              className={`inline-flex items-center gap-2 px-5 py-2.5 text-[14px] font-semibold rounded-md transition-colors duration-200 cursor-pointer ${
                useSolidNavbar
                  ? 'bg-[#0B2345] text-white hover:bg-[#087FC4]'
                  : 'bg-[#087FC4] text-white hover:bg-[#06659D] shadow-[0_6px_20px_rgba(8,127,196,0.35)]'
              }`}
            >
              <span>Request a Quote</span>
              <ArrowRight className="w-4 h-4" />
            </motion.button>
          </div>

          {/* Mobile Hamburger Button */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label={mobileMenuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={mobileMenuOpen}
            className={`lg:hidden inline-flex items-center justify-center w-11 h-11 rounded-md transition-colors ${
              useSolidNavbar
                ? 'text-[#0B2345] hover:bg-slate-100'
                : 'text-white hover:bg-white/10'
            }`}
          >
            {mobileMenuOpen ? (
              <X className="w-6 h-6" />
            ) : (
              <Menu className="w-6 h-6" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'calc(100vh - 74px)' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.28, ease: EASE_PREMIUM }}
            className="lg:hidden bg-white border-t border-slate-200 overflow-y-auto"
          >
            <div className="px-4 sm:px-6 py-6 flex flex-col justify-between min-h-full gap-8">
              <nav aria-label="Mobile navigation" className="space-y-1">
                <Link
                  to="/"
                  className={`block px-3 py-3 text-base font-semibold rounded-md ${
                    location.pathname === '/'
                      ? 'bg-[#EAF5FC] text-[#087FC4]'
                      : 'text-[#0B2345] hover:bg-slate-50'
                  }`}
                >
                  Home
                </Link>

                {/* Mobile Products Accordion */}
                <div className="border-y border-slate-100 py-1">
                  <button
                    type="button"
                    onClick={() => setMobileProductsExpanded((prev) => !prev)}
                    aria-expanded={mobileProductsExpanded}
                    className="w-full flex items-center justify-between px-3 py-3 text-base font-semibold text-[#0B2345] rounded-md hover:bg-slate-50"
                  >
                    <span>Products</span>
                    <ChevronDown
                      className={`w-5 h-5 text-[#64748B] transition-transform duration-200 ${
                        mobileProductsExpanded ? 'rotate-180' : ''
                      }`}
                    />
                  </button>

                  <AnimatePresence initial={false}>
                    {mobileProductsExpanded && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.22 }}
                        className="overflow-hidden pl-4 pr-2 pb-3 space-y-4"
                      >
                        <div>
                          <p className="px-2 pt-2 pb-1 text-[11px] font-bold uppercase tracking-[0.12em] text-[#087FC4]">
                            CR Systems
                          </p>
                          {crProducts.map((p) => (
                            <Link
                              key={p.id}
                              to={`/products/${p.slug}`}
                              className="block px-2 py-2 text-[14px] font-medium text-[#172B4D] hover:text-[#087FC4]"
                            >
                              {p.name}
                            </Link>
                          ))}
                        </div>
                        <div>
                          <p className="px-2 pb-1 text-[11px] font-bold uppercase tracking-[0.12em] text-[#087FC4]">
                            Dry Laser Imagers
                          </p>
                          {drypixProducts.map((p) => (
                            <Link
                              key={p.id}
                              to={`/products/${p.slug}`}
                              className="block px-2 py-2 text-[14px] font-medium text-[#172B4D] hover:text-[#087FC4]"
                            >
                              {p.name}
                            </Link>
                          ))}
                        </div>
                        <Link
                          to="/products"
                          className="inline-flex items-center gap-1.5 px-2 pt-1 text-sm font-semibold text-[#087FC4]"
                        >
                          View All Products
                          <ArrowRight className="w-4 h-4" />
                        </Link>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>

                <Link
                  to="/services"
                  className={`block px-3 py-3 text-base font-semibold rounded-md ${
                    location.pathname === '/services'
                      ? 'bg-[#EAF5FC] text-[#087FC4]'
                      : 'text-[#0B2345] hover:bg-slate-50'
                  }`}
                >
                  Services (AMC / CMC / PMS)
                </Link>

                <Link
                  to="/about"
                  className={`block px-3 py-3 text-base font-semibold rounded-md ${
                    location.pathname === '/about'
                      ? 'bg-[#EAF5FC] text-[#087FC4]'
                      : 'text-[#0B2345] hover:bg-slate-50'
                  }`}
                >
                  About Us
                </Link>

                <Link
                  to="/contact"
                  className={`block px-3 py-3 text-base font-semibold rounded-md ${
                    location.pathname === '/contact'
                      ? 'bg-[#EAF5FC] text-[#087FC4]'
                      : 'text-[#0B2345] hover:bg-slate-50'
                  }`}
                >
                  Contact Us
                </Link>
              </nav>

              <div className="space-y-3 pt-4 border-t border-slate-200">
                <Link
                  to={isAuthenticated ? dashboardHref : '/login'}
                  className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 bg-[#EAF5FC] text-[#0B2345] text-[15px] font-semibold rounded-md border border-[#087FC4]/25"
                >
                  {isAuthenticated ? (
                    <LayoutDashboard className="w-4.5 h-4.5 text-[#087FC4]" />
                  ) : (
                    <LogIn className="w-4.5 h-4.5 text-[#087FC4]" />
                  )}
                  <span>{isAuthenticated ? dashboardLabel : 'Login'}</span>
                </Link>
                <button
                  type="button"
                  onClick={() => {
                    setMobileMenuOpen(false);
                    openEnquiryModal({
                      title: 'Request a Quote',
                      enquiryType: 'Product Sales',
                    });
                  }}
                  className="w-full inline-flex items-center justify-center gap-2 px-5 py-3.5 bg-[#0B2345] text-white text-[15px] font-semibold rounded-md hover:bg-[#087FC4] transition-colors"
                >
                  Request a Quote
                  <ArrowRight className="w-4 h-4" />
                </button>
                <a
                  href={SITE_CONFIG.contact.phoneHref}
                  className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 bg-[#EAF5FC] text-[#0B2345] text-[14px] font-semibold rounded-md"
                >
                  <Phone className="w-4 h-4 text-[#087FC4]" />
                  <span>{SITE_CONFIG.contact.phoneDisplay}</span>
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
};

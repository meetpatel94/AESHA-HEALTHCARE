import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUp, Phone, MessageCircle } from 'lucide-react';
import { SITE_CONFIG, getWhatsAppUrl } from '../config/siteConfig';

export const FloatingActions: React.FC = () => {
  const [showBackToTop, setShowBackToTop] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setShowBackToTop(window.scrollY > 420);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div
      className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-40 flex flex-col items-end gap-2.5 pointer-events-none"
      aria-label="Quick contact and navigation actions"
    >
      {/* Back to top */}
      <AnimatePresence>
        {showBackToTop && (
          <motion.button
            type="button"
            onClick={scrollToTop}
            aria-label="Back to top"
            initial={{ opacity: 0, scale: 0.85, y: 8 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.85, y: 8 }}
            transition={{ duration: 0.2 }}
            className="pointer-events-auto w-11 h-11 rounded-full bg-white text-[#0B2345] border border-slate-200 shadow-[0_6px_20px_rgba(11,35,69,0.14)] hover:bg-[#EAF5FC] hover:text-[#087FC4] flex items-center justify-center transition-colors cursor-pointer"
          >
            <ArrowUp className="w-4 h-4" />
          </motion.button>
        )}
      </AnimatePresence>

      {/* Mobile-only Floating Call Button */}
      <a
        href={SITE_CONFIG.contact.phoneHref}
        aria-label="Call Aesha Health Care"
        className="pointer-events-auto md:hidden w-12 h-12 rounded-full bg-[#0B2345] text-white shadow-[0_8px_24px_rgba(11,35,69,0.28)] hover:bg-[#087FC4] flex items-center justify-center transition-colors"
      >
        <Phone className="w-5 h-5" />
      </a>

      {/* Floating WhatsApp Button */}
      <a
        href={getWhatsAppUrl()}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat on WhatsApp with Aesha Health Care"
        className="pointer-events-auto group inline-flex items-center gap-2.5 h-12 px-3.5 sm:px-4 rounded-full bg-[#1F9D55] hover:bg-[#178245] text-white shadow-[0_8px_24px_rgba(31,157,85,0.32)] transition-all duration-200"
      >
        <MessageCircle className="w-5 h-5 shrink-0" />
        <span className="hidden sm:inline text-[13px] font-semibold pr-0.5">
          WhatsApp
        </span>
      </a>
    </div>
  );
};

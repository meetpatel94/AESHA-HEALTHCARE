import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, Home, Layers, Wrench, Phone } from 'lucide-react';
import { PageTransition } from '../components/MotionPrimitives';
import { usePageMeta } from '../hooks/usePageMeta';

export const NotFoundPage: React.FC = () => {
  usePageMeta({
    title: 'Page Not Found (404)',
    description:
      'The requested page on Aesha Health Care could not be found.',
  });

  return (
    <PageTransition>
      <section className="pt-36 pb-24 min-h-[75vh] bg-[#F8FBFE] flex items-center">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#087FC4]">
            Error 404
          </p>
          <h1 className="mt-3 text-4xl sm:text-5xl font-extrabold text-[#0B2345]">
            Page Not Found
          </h1>
          <p className="mt-4 text-[15.5px] text-[#64748B] max-w-lg mx-auto">
            The page you are looking for may have been moved or does not exist.
            Use the links below to explore Aesha Health Care’s Fujifilm medical
            imaging equipment and maintenance services.
          </p>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <Link
              to="/"
              className="inline-flex items-center gap-2 px-6 py-3 bg-[#0B2345] hover:bg-[#087FC4] text-white text-sm font-semibold rounded-md transition-colors"
            >
              <Home className="w-4 h-4" />
              <span>Return to Homepage</span>
            </Link>
            <Link
              to="/products"
              className="inline-flex items-center gap-2 px-5 py-3 bg-white border border-slate-300 hover:border-[#087FC4] text-[#0B2345] text-sm font-semibold rounded-md transition-colors"
            >
              <Layers className="w-4 h-4 text-[#087FC4]" />
              <span>Products</span>
            </Link>
            <Link
              to="/services"
              className="inline-flex items-center gap-2 px-5 py-3 bg-white border border-slate-300 hover:border-[#087FC4] text-[#0B2345] text-sm font-semibold rounded-md transition-colors"
            >
              <Wrench className="w-4 h-4 text-[#087FC4]" />
              <span>Services</span>
            </Link>
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 px-5 py-3 bg-white border border-slate-300 hover:border-[#087FC4] text-[#0B2345] text-sm font-semibold rounded-md transition-colors"
            >
              <Phone className="w-4 h-4 text-[#087FC4]" />
              <span>Contact Us</span>
            </Link>
          </div>

          <button
            type="button"
            onClick={() => window.history.back()}
            className="mt-8 inline-flex items-center gap-1.5 text-sm font-medium text-[#64748B] hover:text-[#0B2345] cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Go back to previous page</span>
          </button>
        </div>
      </section>
    </PageTransition>
  );
};

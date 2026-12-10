import React from 'react';
import { motion } from 'framer-motion';
import { ShieldCheck, FlaskConical, KeyRound } from 'lucide-react';
import { BrandLogo } from '../components/BrandLogo';
import { LoginForm } from '../components/LoginForm';
import { DEMO_CREDENTIALS } from '../auth/authService';
import { EASE_PREMIUM } from '../components/MotionPrimitives';
import { usePageMeta } from '../hooks/usePageMeta';
import { SITE_CONFIG } from '../config/siteConfig';

const FEATURES = [
  {
    icon: ShieldCheck,
    title: 'Role-based demo access',
    text: 'Customer and admin roles route to their own dashboards.',
  },
  {
    icon: FlaskConical,
    title: 'Phase 1 preview only',
    text: 'Frontend demo authentication — not a real security system.',
  },
  {
    icon: KeyRound,
    title: 'Backend-ready',
    text: 'Auth logic is isolated behind a swappable service interface.',
  },
];

export const LoginPage: React.FC = () => {
  usePageMeta({
    title: 'Sign In',
    description:
      'Sign in to the Aesha Health Care customer portal or admin console (demo authentication).',
  });

  return (
    <div className="min-h-screen bg-[#0B2345] relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 bg-medical-grid pointer-events-none" />
      <div
        aria-hidden="true"
        className="absolute -top-40 -right-40 w-[640px] h-[640px] rounded-full bg-[#087FC4]/15 blur-3xl pointer-events-none"
      />
      <div
        aria-hidden="true"
        className="absolute -bottom-48 -left-32 w-[560px] h-[560px] rounded-full bg-[#087FC4]/10 blur-3xl pointer-events-none"
      />

      <div className="relative min-h-screen grid grid-cols-1 lg:grid-cols-2">
        {/* Brand / marketing panel */}
        <div className="hidden lg:flex flex-col justify-between p-12 xl:p-16">
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: EASE_PREMIUM }}
          >
            <BrandLogo variant="light" />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.12, ease: EASE_PREMIUM }}
            className="max-w-lg"
          >
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#7CC7F5] mb-4">
              {SITE_CONFIG.companyName} — Customer & Admin Access
            </p>
            <h2 className="text-[38px] xl:text-[44px] font-extrabold text-white leading-[1.12] tracking-[-0.02em]">
              Your imaging equipment, contracts, and service — in one place.
            </h2>
            <p className="mt-5 text-[15.5px] leading-relaxed text-slate-300">
              Sign in to track registered machines, AMC / CMC contracts, PMS
              history, and raise service requests — or manage the whole
              operation from the admin console.
            </p>

            <ul className="mt-9 space-y-4">
              {FEATURES.map((f) => {
                const Icon = f.icon;
                return (
                  <motion.li
                    key={f.title}
                    initial={{ opacity: 0, x: -14 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{
                      duration: 0.45,
                      delay: 0.28 + FEATURES.indexOf(f) * 0.09,
                      ease: EASE_PREMIUM,
                    }}
                    className="flex items-start gap-3.5"
                  >
                    <div className="shrink-0 w-10 h-10 rounded-lg bg-white/[0.07] border border-white/15 flex items-center justify-center text-[#69C4F8]">
                      <Icon className="w-5 h-5" />
                    </div>
                    <div>
                      <p className="text-[14.5px] font-bold text-white">
                        {f.title}
                      </p>
                      <p className="text-[13.5px] text-slate-400 mt-0.5">
                        {f.text}
                      </p>
                    </div>
                  </motion.li>
                );
              })}
            </ul>
          </motion.div>

          <p className="text-[12.5px] text-slate-500">
            © {new Date().getFullYear()} {SITE_CONFIG.companyName}. All rights
            reserved.
          </p>
        </div>

        {/* Login panel */}
        <div className="flex items-center justify-center px-4 sm:px-8 py-10 lg:py-14">
          <div className="w-full max-w-[440px]">
            {/* Mobile brand */}
            <motion.div
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, ease: EASE_PREMIUM }}
              className="lg:hidden mb-7"
            >
              <BrandLogo variant="light" />
            </motion.div>

            <LoginForm />

            {/* Development-only demo credentials */}
            {import.meta.env.DEV && (
              <motion.div
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.3, ease: EASE_PREMIUM }}
                className="mt-5 rounded-xl border border-dashed border-[#69C4F8]/40 bg-white/[0.06] p-4"
              >
                <p className="text-[11.5px] font-extrabold uppercase tracking-[0.14em] text-[#7CC7F5] mb-3">
                  Demo credentials (development mode only)
                </p>
                <div className="space-y-2.5">
                  {DEMO_CREDENTIALS.map((cred) => (
                    <div
                      key={cred.role}
                      className="flex flex-wrap items-center justify-between gap-x-3 gap-y-1 px-3 py-2.5 rounded-lg bg-white/[0.06] border border-white/10"
                    >
                      <span className="text-[12.5px] font-bold text-white">
                        {cred.label}
                      </span>
                      <span className="text-[12.5px] text-slate-300 font-mono">
                        {cred.identifier} / {cred.password}
                      </span>
                    </div>
                  ))}
                </div>
                <p className="mt-3 text-[11.5px] leading-relaxed text-slate-400">
                  Frontend-only demo authentication for preview. It does not
                  provide real security and must be replaced with a secure
                  backend before production.
                </p>
              </motion.div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;

import React from 'react';
import { motion } from 'framer-motion';
import { Mail, BadgeCheck, Sparkles, Quote } from 'lucide-react';

/** Inline LinkedIn glyph (lucide no longer ships brand icons). */
const LinkedInGlyph: React.FC<{ className?: string }> = ({ className = 'w-4 h-4' }) => (
  <svg
    viewBox="0 0 24 24"
    fill="currentColor"
    aria-hidden="true"
    className={className}
  >
    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
  </svg>
);
import { useDirector } from '../context/DirectorContext';
import { EASE_PREMIUM, Reveal, StaggerContainer, StaggerItem } from './MotionPrimitives';

interface DirectorProfileProps {
  /** Section background variant. */
  tone?: 'light' | 'dark';
}

/**
 * Premium "Meet Our Leadership" section.
 * Reusable anywhere on the public site — content is sourced from
 * DirectorContext (admin-editable, CMS-ready in a later phase).
 */
export const DirectorProfile: React.FC<DirectorProfileProps> = ({
  tone = 'light',
}) => {
  const { director } = useDirector();

  const isDark = tone === 'dark';
  const hasLinkedIn = director.linkedinUrl.trim().length > 0;
  const hasEmail = director.email.trim().length > 0;
  const portraitSrc =
    director.imageUrl.trim().length > 0
      ? director.imageUrl
      : '/images/director-portrait-placeholder.jpg';

  return (
    <section
      id="leadership"
      className={`relative overflow-hidden py-20 lg:py-24 ${
        isDark
          ? 'bg-[#0B2345] text-white'
          : 'bg-gradient-to-b from-[#F4F9FD] to-white'
      }`}
    >
      {!isDark && (
        <div className="absolute inset-0 bg-medical-grid-light pointer-events-none" aria-hidden="true" />
      )}
      {isDark && (
        <div className="absolute inset-0 bg-medical-grid pointer-events-none opacity-70" aria-hidden="true" />
      )}
      <div
        aria-hidden="true"
        className={`absolute -top-24 -left-24 w-[420px] h-[420px] rounded-full blur-3xl pointer-events-none ${
          isDark ? 'bg-[#087FC4]/12' : 'bg-[#087FC4]/8'
        }`}
      />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section heading */}
        <Reveal className="text-center max-w-2xl mx-auto mb-12 lg:mb-16">
          <p
            className={`text-xs font-bold uppercase tracking-[0.16em] mb-3 ${
              isDark ? 'text-[#7CC7F5]' : 'text-[#087FC4]'
            }`}
          >
            Meet Our Leadership
          </p>
          <h2
            className={`text-3xl sm:text-[36px] lg:text-[40px] font-extrabold leading-[1.15] ${
              isDark ? 'text-white' : 'text-[#0B2345]'
            }`}
          >
            Guided by Experienced Healthcare Leadership
          </h2>
          <div className="mt-5 mx-auto w-14 h-[3px] rounded-full bg-[#087FC4]" />
        </Reveal>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          {/* Portrait column — subtle image reveal */}
          <motion.div
            className="lg:col-span-5"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.4, ease: EASE_PREMIUM }}
          >
            <div className="relative max-w-md mx-auto lg:max-w-none">
              {/* Decorative offset frame */}
              <motion.div
                aria-hidden="true"
                initial={{ opacity: 0, scale: 0.96 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.6, delay: 0.25, ease: EASE_PREMIUM }}
                className="absolute -top-3.5 -left-3.5 w-24 h-24 border-t-[3px] border-l-[3px] border-[#087FC4] rounded-tl-lg"
              />
              <motion.div
                aria-hidden="true"
                initial={{ opacity: 0, scale: 0.96 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.6, delay: 0.35, ease: EASE_PREMIUM }}
                className="absolute -bottom-3.5 -right-3.5 w-24 h-24 border-b-[3px] border-r-[3px] border-[#087FC4] rounded-br-lg"
              />

              <motion.figure
                initial={{ clipPath: 'inset(0 0 100% 0)', opacity: 0.4 }}
                whileInView={{ clipPath: 'inset(0 0 0% 0)', opacity: 1 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.9, ease: EASE_PREMIUM }}
                className="relative rounded-xl overflow-hidden border border-white/10 shadow-[0_28px_70px_rgba(11,35,69,0.22)] bg-[#0B2345]"
              >
                <img
                  src={portraitSrc}
                  alt={`Portrait placeholder for ${director.fullName}, ${director.designation}`}
                  className="w-full h-[380px] sm:h-[460px] lg:h-[520px] object-cover object-center"
                  loading="lazy"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-[#0B2345]/75 via-transparent to-transparent"
                />
                <figcaption className="absolute bottom-0 inset-x-0 p-5">
                  <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#7CC7F5]">
                    {director.designation}
                  </p>
                  <p className="mt-1 text-white font-extrabold text-lg leading-snug">
                    {director.fullName}
                  </p>
                </figcaption>
              </motion.figure>

              {/* Experience chip */}
              <motion.div
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.5, delay: 0.5, ease: EASE_PREMIUM }}
                className="absolute -bottom-5 left-1/2 -translate-x-1/2 flex items-center gap-2.5 px-4 py-2.5 rounded-full bg-white border border-slate-200 shadow-[0_14px_34px_rgba(11,35,69,0.14)] whitespace-nowrap"
              >
                <BadgeCheck className="w-4.5 h-4.5 text-[#087FC4]" />
                <span className="text-[12.5px] font-bold text-[#0B2345]">
                  {director.yearsOfExperience}
                </span>
              </motion.div>
            </div>
          </motion.div>

          {/* Biography column — staggered text */}
          <StaggerContainer
            staggerDelay={0.1}
            className="lg:col-span-7 lg:pl-4"
          >
            <StaggerItem>
              <div className="flex items-center gap-3 mb-4">
                <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-sm bg-[#087FC4]/10 border border-[#087FC4]/25 text-[11.5px] font-bold uppercase tracking-[0.12em] text-[#087FC4]">
                  <Sparkles className="w-3.5 h-3.5" />
                  Leadership
                </span>
              </div>
            </StaggerItem>

            <StaggerItem>
              <h3 className="text-[30px] sm:text-[36px] font-extrabold text-[#0B2345] leading-[1.12]">
                {director.fullName}
              </h3>
              <p className="mt-2 text-[15.5px] font-semibold text-[#087FC4]">
                {director.designation} — Aesha Health Care
              </p>
            </StaggerItem>

            <StaggerItem>
              <p className="mt-5 text-[15.5px] leading-relaxed text-[#64748B]">
                {director.biography}
              </p>
            </StaggerItem>

            {/* Expertise */}
            <StaggerItem>
              <div className="mt-6">
                <p className="text-[11.5px] font-extrabold uppercase tracking-[0.14em] text-[#0B2345] mb-3">
                  Professional Expertise
                </p>
                <div className="flex flex-wrap gap-2.5">
                  {director.expertise.map((skill) => (
                    <span
                      key={skill}
                      className="px-3.5 py-1.5 rounded-full bg-white border border-slate-200 text-[13px] font-semibold text-[#172B4D] shadow-[0_1px_4px_rgba(11,35,69,0.05)]"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            </StaggerItem>

            {/* Personal message */}
            <StaggerItem>
              <blockquote className="mt-8 relative p-6 rounded-xl bg-[#0B2345] text-white overflow-hidden">
                <div className="absolute inset-0 bg-medical-grid opacity-60 pointer-events-none" />
                <Quote
                  aria-hidden="true"
                  className="absolute top-4 right-4 w-10 h-10 text-white/10"
                />
                <div className="relative">
                  <p className="text-[11.5px] font-extrabold uppercase tracking-[0.14em] text-[#7CC7F5] mb-3">
                    A Message from Our Director
                  </p>
                  <p className="text-[15px] leading-relaxed text-slate-200">
                    {director.message}
                  </p>
                </div>
              </blockquote>
            </StaggerItem>

            {/* Optional links — rendered only when configured (never dead buttons) */}
            {(hasLinkedIn || hasEmail) && (
              <StaggerItem>
                <div className="mt-7 flex flex-wrap items-center gap-3">
                  {hasLinkedIn && (
                    <a
                      href={director.linkedinUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-5 py-2.5 rounded-md bg-[#0A66C2] hover:bg-[#084f97] text-white text-[13.5px] font-bold transition-colors"
                    >
                      <LinkedInGlyph className="w-4 h-4" />
                      LinkedIn Profile
                    </a>
                  )}
                  {hasEmail && (
                    <a
                      href={`mailto:${director.email}`}
                      className="inline-flex items-center gap-2 px-5 py-2.5 rounded-md bg-white border border-slate-300 hover:border-[#087FC4] hover:text-[#087FC4] text-[#0B2345] text-[13.5px] font-bold transition-colors"
                    >
                      <Mail className="w-4 h-4" />
                      Email
                    </a>
                  )}
                </div>
              </StaggerItem>
            )}
          </StaggerContainer>
        </div>
      </div>
    </section>
  );
};

export default DirectorProfile;

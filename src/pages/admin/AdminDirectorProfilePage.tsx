import React, { useEffect, useState } from 'react';
import { IdCard, Save, RotateCcw, ExternalLink } from 'lucide-react';
import AdminDashboardLayout from '../../layouts/AdminDashboardLayout';
import { DashboardCard } from '../../components/dashboard/DashboardCard';
import { PageHeader } from '../../components/dashboard/PageHeader';
import { FormField, inputClass } from '../../components/dashboard/FormField';
import { useDirector } from '../../context/DirectorContext';
import { useToast } from '../../components/NotificationToast';
import { DIRECTOR_EXPERTISE_OPTIONS, type DirectorContent } from '../../data/director';
import { usePageMeta } from '../../hooks/usePageMeta';
import { motion } from 'framer-motion';
import { EASE_PREMIUM } from '../../components/MotionPrimitives';

export const AdminDirectorProfilePage: React.FC = () => {
  const { director, updateDirector, resetDirector } = useDirector();
  const { showToast } = useToast();
  usePageMeta({ title: 'Director Profile', description: 'Leadership content management — admin console.' });

  const [draft, setDraft] = useState<DirectorContent>(director);
  const [expertiseText, setExpertiseText] = useState(director.expertise.join(', '));

  useEffect(() => {
    setDraft(director);
    setExpertiseText(director.expertise.join(', '));
  }, [director]);

  const toggleExpertise = (skill: string) => {
    setDraft((prev) => ({
      ...prev,
      expertise: prev.expertise.includes(skill)
        ? prev.expertise.filter((s) => s !== skill)
        : [...prev.expertise, skill],
    }));
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    const expertise = expertiseText
      .split(',')
      .map((s) => s.trim())
      .filter(Boolean);
    updateDirector({ ...draft, expertise: expertise.length ? expertise : draft.expertise });
    showToast({
      type: 'success',
      title: 'Director profile updated',
      message: 'Changes are reflected on the homepage leadership section (demo).',
    });
  };

  const handleReset = () => {
    resetDirector();
    showToast({
      type: 'info',
      title: 'Reset to placeholders',
      message: 'Original editable placeholder content restored.',
    });
  };

  return (
    <AdminDashboardLayout>
      <PageHeader
        title="Director Profile"
        subtitle="Edit the leadership content shown in the homepage “Meet Our Leadership” section."
        actions={
          <button
            type="button"
            onClick={handleReset}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg border border-slate-300 bg-white text-[13.5px] font-bold text-[#0B2345] hover:border-[#087FC4] hover:text-[#087FC4] transition-colors cursor-pointer"
          >
            <RotateCcw className="w-4 h-4" />
            Reset to Placeholders
          </button>
        }
      />

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
        {/* Live preview */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: EASE_PREMIUM }}
          className="xl:col-span-1"
        >
          <DashboardCard className="overflow-hidden" delay={0.05}>
            <div className="bg-[#0B2345] px-5 py-3.5 flex items-center gap-2.5">
              <IdCard className="w-4.5 h-4.5 text-[#69C4F8]" />
              <p className="text-[12.5px] font-extrabold uppercase tracking-wider text-white">
                Live Preview
              </p>
            </div>
            <div className="p-5">
              <div className="rounded-lg overflow-hidden border border-slate-200 mb-4">
                <img
                  src={
                    draft.imageUrl.trim()
                      ? draft.imageUrl
                      : '/images/director-portrait-placeholder.jpg'
                  }
                  alt="Director portrait preview"
                  className="w-full h-64 object-cover"
                />
              </div>
              <p className="text-[17px] font-extrabold text-[#0B2345] leading-snug">
                {draft.fullName || '[Name placeholder]'}
              </p>
              <p className="text-[13.5px] font-semibold text-[#087FC4] mt-0.5">
                {draft.designation}
              </p>
              <p className="text-[12.5px] text-[#64748B] mt-1">
                {draft.yearsOfExperience}
              </p>
              <p className="mt-3 text-[13px] leading-relaxed text-[#64748B] line-clamp-5">
                {draft.biography}
              </p>
              <div className="mt-3.5 flex flex-wrap gap-1.5">
                {draft.expertise.map((s) => (
                  <span
                    key={s}
                    className="px-2.5 py-1 rounded-full bg-[#EAF5FC] border border-[#087FC4]/20 text-[11.5px] font-bold text-[#087FC4]"
                  >
                    {s}
                  </span>
                ))}
              </div>
              <a
                href="/#leadership"
                className="mt-4 inline-flex items-center gap-1.5 text-[13px] font-bold text-[#087FC4] hover:text-[#0B2345] transition-colors"
              >
                View on homepage
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>
          </DashboardCard>
        </motion.div>

        {/* Edit form */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, delay: 0.1, ease: EASE_PREMIUM }}
          className="xl:col-span-2"
        >
          <DashboardCard className="p-5 sm:p-7" delay={0.1}>
            <h2 className="text-lg font-extrabold text-[#0B2345] mb-1">
              Leadership Content
            </h2>
            <p className="text-[13px] text-[#64748B] mb-5">
              No real name, credentials, or experience figures have been
              pre-filled — replace the placeholders with verified information
              before publishing.
            </p>

            <form onSubmit={handleSave} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <FormField id="d-name" label="Full Name" hint="Editable placeholder">
                  <input
                    id="d-name"
                    value={draft.fullName}
                    onChange={(e) => setDraft({ ...draft, fullName: e.target.value })}
                    className={inputClass}
                  />
                </FormField>
                <FormField id="d-designation" label="Designation">
                  <input
                    id="d-designation"
                    value={draft.designation}
                    onChange={(e) => setDraft({ ...draft, designation: e.target.value })}
                    className={inputClass}
                  />
                </FormField>
                <FormField id="d-exp" label="Years of Experience" hint="Do not publish unverified figures">
                  <input
                    id="d-exp"
                    value={draft.yearsOfExperience}
                    onChange={(e) => setDraft({ ...draft, yearsOfExperience: e.target.value })}
                    className={inputClass}
                  />
                </FormField>
                <FormField id="d-image" label="Profile Image URL" hint="Leave empty for the placeholder portrait">
                  <input
                    id="d-image"
                    value={draft.imageUrl}
                    onChange={(e) => setDraft({ ...draft, imageUrl: e.target.value })}
                    placeholder="/images/director-portrait.jpg"
                    className={inputClass}
                  />
                </FormField>
              </div>

              <FormField id="d-bio" label="Professional Biography">
                <textarea
                  id="d-bio"
                  rows={5}
                  value={draft.biography}
                  onChange={(e) => setDraft({ ...draft, biography: e.target.value })}
                  className={`${inputClass} resize-y`}
                />
              </FormField>

              <FormField
                id="d-message"
                label="A Message from Our Director"
              >
                <textarea
                  id="d-message"
                  rows={4}
                  value={draft.message}
                  onChange={(e) => setDraft({ ...draft, message: e.target.value })}
                  className={`${inputClass} resize-y`}
                />
              </FormField>

              <FormField
                id="d-expertise"
                label="Professional Expertise"
                hint="Comma-separated list, or toggle the suggestions below"
              >
                <input
                  id="d-expertise"
                  value={expertiseText}
                  onChange={(e) => setExpertiseText(e.target.value)}
                  className={inputClass}
                />
              </FormField>
              <div className="flex flex-wrap gap-2 -mt-1">
                {DIRECTOR_EXPERTISE_OPTIONS.map((skill) => {
                  const active = draft.expertise.includes(skill);
                  return (
                    <button
                      key={skill}
                      type="button"
                      onClick={() => toggleExpertise(skill)}
                      className={`px-3 py-1.5 rounded-full text-[12.5px] font-bold transition-all cursor-pointer ${
                        active
                          ? 'bg-[#0B2345] text-white'
                          : 'bg-white border border-slate-200 text-[#64748B] hover:border-[#087FC4] hover:text-[#087FC4]'
                      }`}
                    >
                      {skill}
                    </button>
                  );
                })}
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <FormField id="d-linkedin" label="LinkedIn URL" hint="Optional — link hides when empty">
                  <input
                    id="d-linkedin"
                    value={draft.linkedinUrl}
                    onChange={(e) => setDraft({ ...draft, linkedinUrl: e.target.value })}
                    placeholder="https://linkedin.com/in/…"
                    className={inputClass}
                  />
                </FormField>
                <FormField id="d-email" label="Email" hint="Optional — button hides when empty">
                  <input
                    id="d-email"
                    type="email"
                    value={draft.email}
                    onChange={(e) => setDraft({ ...draft, email: e.target.value })}
                    placeholder="name@aeshahealthcare.com"
                    className={inputClass}
                  />
                </FormField>
              </div>

              <div className="pt-2 flex items-center gap-3">
                <motion.button
                  type="submit"
                  whileHover={{ y: -1 }}
                  whileTap={{ scale: 0.985 }}
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-[#0B2345] hover:bg-[#087FC4] text-white text-[14.5px] font-bold transition-colors cursor-pointer"
                >
                  <Save className="w-4 h-4" />
                  Save Director Profile
                </motion.button>
                <span className="text-[12.5px] text-[#64748B]">
                  Persisted to local demo storage.
                </span>
              </div>
            </form>
          </DashboardCard>
        </motion.div>
      </div>
    </AdminDashboardLayout>
  );
};

export default AdminDirectorProfilePage;

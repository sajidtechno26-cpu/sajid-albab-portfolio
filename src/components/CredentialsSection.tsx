import { useState } from 'react';
import {
  Check,
  Edit3,
  ExternalLink,
  ImagePlus,
  Link2,
  Trash2,
  X,
} from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';
import type { CertificationItem, EducationItem } from '../types/portfolio';

interface CredentialsSectionProps {
  certifications: CertificationItem[];
  onUpdateCertification: (item: CertificationItem) => void;
  education: EducationItem[];
  onUpdateEducation: (items: EducationItem[]) => void;
}

export function CredentialsSection({
  certifications,
  onUpdateCertification,
  education,
  onUpdateEducation,
}: CredentialsSectionProps) {
  const prefersReducedMotion = useReducedMotion();
  const [editingCertId, setEditingCertId] = useState<string | null>(null);
  const [draftCertUrl, setDraftCertUrl] = useState('');

  const [isEditingEdu, setIsEditingEdu] = useState(false);
  const [draftEducation, setDraftEducation] = useState<EducationItem[]>(education);

  const handleCertImageUpload = (
    cert: CertificationItem,
    event: React.ChangeEvent<HTMLInputElement>,
  ) => {
    const file = event.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        onUpdateCertification({
          ...cert,
          imageUrl: reader.result,
        });
      }
    };
    reader.readAsDataURL(file);
  };

  const handleSaveCertUrl = (cert: CertificationItem) => {
    onUpdateCertification({
      ...cert,
      credentialUrl: draftCertUrl.trim(),
    });
    setEditingCertId(null);
  };

  const handleStartEditEducation = () => {
    setDraftEducation(education);
    setIsEditingEdu(true);
  };

  const handleSaveEducation = (event: React.FormEvent) => {
    event.preventDefault();
    onUpdateEducation(
      draftEducation.map((item) => ({
        ...item,
        institution: item.institution.trim(),
        degree: item.degree.trim(),
        fieldOfStudy: item.fieldOfStudy?.trim() || undefined,
        period: item.period.trim(),
      })),
    );
    setIsEditingEdu(false);
  };

  return (
    <section
      id="credentials"
      aria-labelledby="credentials-heading"
      className="border-t border-white/10 bg-[#090D14] py-20 sm:py-28"
    >
      <div className="mx-auto max-w-[1120px] px-5 sm:px-8">
        <div className="grid grid-cols-1 gap-16 lg:grid-cols-12 lg:gap-16">
          {/* Certifications Column */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5"
          >
            <p className="text-sm font-medium text-[#FF6D00]">Certifications</p>
            <h2
              id="credentials-heading"
              className="mt-3 font-display text-2xl font-semibold tracking-tight text-[#F8FAFC] sm:text-3xl"
            >
              Credentials
            </h2>

            <div className="mt-8 divide-y divide-white/10 border-t border-white/10">
              {certifications.map((cert) => {
                const isEditingUrl = editingCertId === cert.id;
                return (
                  <article key={cert.id} className="py-6">
                    <h3 className="font-display text-lg font-medium text-[#F8FAFC]">
                      {cert.title}
                    </h3>

                    {cert.imageUrl && (
                      <div className="mt-4 overflow-hidden rounded-xl border border-white/10 bg-[#101722]">
                        <img
                          src={cert.imageUrl}
                          alt={`${cert.title} preview`}
                          referrerPolicy="no-referrer"
                          className="max-h-44 w-full object-contain"
                        />
                      </div>
                    )}

                    {isEditingUrl ? (
                      <div className="mt-4 flex flex-wrap items-center gap-2">
                        <label htmlFor={`cert-url-${cert.id}`} className="sr-only">
                          Credential URL
                        </label>
                        <input
                          id={`cert-url-${cert.id}`}
                          type="url"
                          value={draftCertUrl}
                          onChange={(e) => setDraftCertUrl(e.target.value)}
                          placeholder="https://credential-link.example"
                          className="min-h-[38px] flex-1 min-w-[180px] rounded-lg border border-white/15 bg-[#101722] px-3 py-1.5 text-xs text-[#F8FAFC] focus:border-[#FF6D00] focus:outline-none"
                        />
                        <button
                          type="button"
                          onClick={() => handleSaveCertUrl(cert)}
                          className="inline-flex min-h-[38px] items-center gap-1 rounded-lg bg-[#FF6D00] px-3 py-1.5 text-xs font-semibold text-[#090D14]"
                        >
                          <Check className="h-3.5 w-3.5" />
                          <span>Save</span>
                        </button>
                        <button
                          type="button"
                          onClick={() => setEditingCertId(null)}
                          className="inline-flex min-h-[38px] items-center rounded-lg border border-white/10 bg-[#101722] px-2.5 py-1.5 text-xs text-[#94A3B8]"
                        >
                          <X className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    ) : (
                      <div className="mt-3 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-[#94A3B8]">
                        <label className="inline-flex min-h-[32px] cursor-pointer items-center gap-1.5 transition-colors hover:text-[#F8FAFC]">
                          <ImagePlus className="h-3.5 w-3.5 text-[#FF6D00]" />
                          <span>
                            {cert.imageUrl ? 'Replace image' : 'Attach certificate'}
                          </span>
                          <input
                            type="file"
                            accept="image/*"
                            onChange={(e) => handleCertImageUpload(cert, e)}
                            className="sr-only"
                          />
                        </label>

                        {cert.imageUrl && (
                          <button
                            type="button"
                            onClick={() =>
                              onUpdateCertification({ ...cert, imageUrl: null })
                            }
                            aria-label={`Remove image for ${cert.title}`}
                            className="inline-flex min-h-[32px] items-center gap-1 text-[#94A3B8] hover:text-red-300"
                          >
                            <Trash2 className="h-3.5 w-3.5" />
                            <span>Remove</span>
                          </button>
                        )}

                        <button
                          type="button"
                          onClick={() => {
                            setDraftCertUrl(cert.credentialUrl || '');
                            setEditingCertId(cert.id);
                          }}
                          className="inline-flex min-h-[32px] items-center gap-1.5 transition-colors hover:text-[#FF6D00]"
                        >
                          <Link2 className="h-3.5 w-3.5" />
                          <span>
                            {cert.credentialUrl ? 'Edit link' : 'Add credential link'}
                          </span>
                        </button>

                        {cert.credentialUrl && (
                          <a
                            href={cert.credentialUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex min-h-[32px] items-center gap-1 font-medium text-[#FF6D00] hover:underline"
                          >
                            <span>View credential</span>
                            <ExternalLink className="h-3 w-3" />
                          </a>
                        )}
                      </div>
                    )}
                  </article>
                );
              })}
            </div>
          </motion.div>

          {/* Education Column */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.35, delay: 0.05, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7"
          >
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div>
                <p className="text-sm font-medium text-[#FF6D00]">Education</p>
                <h2 className="mt-3 font-display text-2xl font-semibold tracking-tight text-[#F8FAFC] sm:text-3xl">
                  Academic Background
                </h2>
              </div>

              {!isEditingEdu && (
                <button
                  type="button"
                  onClick={handleStartEditEducation}
                  className="inline-flex min-h-[36px] items-center gap-1.5 text-xs font-medium text-[#94A3B8] transition-colors hover:text-[#FF6D00]"
                >
                  <Edit3 className="h-3.5 w-3.5" />
                  <span>Edit</span>
                </button>
              )}
            </div>

            {isEditingEdu ? (
              <form
                onSubmit={handleSaveEducation}
                className="mt-8 space-y-5 rounded-2xl border border-white/15 bg-[#151E2B] p-6"
              >
                {draftEducation.map((edu, index) => (
                  <div
                    key={edu.id}
                    className="space-y-3 border-b border-white/10 pb-5 last:border-b-0 last:pb-0"
                  >
                    <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                      <div>
                        <label
                          htmlFor={`edu-inst-${edu.id}`}
                          className="block text-xs text-[#94A3B8]"
                        >
                          Institution
                        </label>
                        <input
                          id={`edu-inst-${edu.id}`}
                          type="text"
                          required
                          value={edu.institution}
                          onChange={(e) => {
                            const next = [...draftEducation];
                            next[index] = { ...edu, institution: e.target.value };
                            setDraftEducation(next);
                          }}
                          className="mt-1 w-full rounded-lg border border-white/15 bg-[#101722] px-3 py-2 text-sm text-[#F8FAFC] focus:border-[#FF6D00] focus:outline-none"
                        />
                      </div>
                      <div>
                        <label
                          htmlFor={`edu-period-${edu.id}`}
                          className="block text-xs text-[#94A3B8]"
                        >
                          Period
                        </label>
                        <input
                          id={`edu-period-${edu.id}`}
                          type="text"
                          required
                          value={edu.period}
                          onChange={(e) => {
                            const next = [...draftEducation];
                            next[index] = { ...edu, period: e.target.value };
                            setDraftEducation(next);
                          }}
                          className="mt-1 w-full rounded-lg border border-white/15 bg-[#101722] px-3 py-2 text-sm text-[#F8FAFC] focus:border-[#FF6D00] focus:outline-none"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                      <div>
                        <label
                          htmlFor={`edu-degree-${edu.id}`}
                          className="block text-xs text-[#94A3B8]"
                        >
                          Degree / Qualification
                        </label>
                        <input
                          id={`edu-degree-${edu.id}`}
                          type="text"
                          required
                          value={edu.degree}
                          onChange={(e) => {
                            const next = [...draftEducation];
                            next[index] = { ...edu, degree: e.target.value };
                            setDraftEducation(next);
                          }}
                          className="mt-1 w-full rounded-lg border border-white/15 bg-[#101722] px-3 py-2 text-sm text-[#F8FAFC] focus:border-[#FF6D00] focus:outline-none"
                        />
                      </div>
                      <div>
                        <label
                          htmlFor={`edu-field-${edu.id}`}
                          className="block text-xs text-[#94A3B8]"
                        >
                          Field of Study (Optional)
                        </label>
                        <input
                          id={`edu-field-${edu.id}`}
                          type="text"
                          value={edu.fieldOfStudy ?? ''}
                          onChange={(e) => {
                            const next = [...draftEducation];
                            next[index] = {
                              ...edu,
                              fieldOfStudy: e.target.value,
                            };
                            setDraftEducation(next);
                          }}
                          className="mt-1 w-full rounded-lg border border-white/15 bg-[#101722] px-3 py-2 text-sm text-[#F8FAFC] focus:border-[#FF6D00] focus:outline-none"
                        />
                      </div>
                    </div>
                  </div>
                ))}

                <div className="flex items-center justify-end gap-3 pt-2">
                  <button
                    type="button"
                    onClick={() => setIsEditingEdu(false)}
                    className="min-h-[40px] rounded-lg border border-white/10 bg-[#101722] px-4 py-2 text-xs font-medium text-[#94A3B8] hover:text-[#F8FAFC]"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="min-h-[40px] rounded-lg bg-[#FF6D00] px-4 py-2 text-xs font-semibold text-[#090D14] hover:bg-[#ff8529]"
                  >
                    Save Education
                  </button>
                </div>
              </form>
            ) : (
              <div className="mt-8 divide-y divide-white/10 border-t border-white/10">
                {education.map((edu) => (
                  <article
                    key={edu.id}
                    className="flex flex-col justify-between gap-2 py-6 sm:flex-row sm:items-baseline"
                  >
                    <div>
                      <h3 className="font-display text-lg font-medium text-[#F8FAFC]">
                        {edu.institution}
                      </h3>
                      <p className="mt-1 text-sm text-[#94A3B8]">
                        {edu.degree}
                        {edu.fieldOfStudy ? ` · ${edu.fieldOfStudy}` : ''}
                      </p>
                    </div>

                    <p className="font-mono text-xs tabular-nums text-[#94A3B8] sm:text-right shrink-0">
                      {edu.period}
                    </p>
                  </article>
                ))}
              </div>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
}

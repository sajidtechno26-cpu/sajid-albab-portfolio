import { useEffect, useState } from 'react';
import {
  ArrowRight,
  Check,
  Copy,
  Edit3,
  ImagePlus,
  Plus,
  Trash2,
  X,
} from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';
import type { CaseStudyItem } from '../types/portfolio';

interface PortfolioSectionProps {
  caseStudies: CaseStudyItem[];
  onUpsertCaseStudy: (item: CaseStudyItem) => void;
  onDeleteCaseStudy: (id: string) => void;
}

function CaseStudyVisual({ item }: { item: CaseStudyItem }) {
  const [imgError, setImgError] = useState(false);

  if (item.imageUrl && !imgError) {
    return (
      <div className="relative h-52 w-full overflow-hidden rounded-xl border border-white/10 bg-[#101722]">
        <img
          src={item.imageUrl}
          alt={item.imageAlt || item.projectName}
          referrerPolicy="no-referrer"
          onError={() => setImgError(true)}
          className="h-full w-full object-cover"
        />
      </div>
    );
  }

  return (
    <div className="flex h-44 w-full flex-col justify-between rounded-xl border border-white/10 bg-[#101722] p-5">
      <p className="text-xs font-medium text-[#FF6D00]">
        {item.isSampleTemplate ? 'Sample Template' : 'Verified Case Study'}
      </p>
      <p className="text-xs text-[#94A3B8]">
        No image attached yet. Use &ldquo;Edit&rdquo; below to upload a campaign screenshot.
      </p>
    </div>
  );
}

export function PortfolioSection({
  caseStudies,
  onUpsertCaseStudy,
  onDeleteCaseStudy,
}: PortfolioSectionProps) {
  const prefersReducedMotion = useReducedMotion();
  const [selectedStudy, setSelectedStudy] = useState<CaseStudyItem | null>(null);
  const [editingStudy, setEditingStudy] = useState<CaseStudyItem | null>(null);
  const [copiedJson, setCopiedJson] = useState(false);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setSelectedStudy(null);
        setEditingStudy(null);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const handleOpenNew = () => {
    setEditingStudy({
      id: `case-study-${Date.now()}`,
      projectName: '',
      clientOrIndustry: '',
      channelFocus: 'Google Ads · Keyword Research',
      businessChallenge: '',
      researchAndStrategy: '',
      execution: '',
      measurableResults: '',
      imageUrl: null,
      imageAlt: '',
      isSampleTemplate: false,
    });
  };

  const handleImageUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file || !editingStudy) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        setEditingStudy({
          ...editingStudy,
          imageUrl: reader.result,
        });
      }
    };
    reader.readAsDataURL(file);
  };

  const handleSaveStudy = (event: React.FormEvent) => {
    event.preventDefault();
    if (!editingStudy || !editingStudy.projectName.trim()) return;
    const saved: CaseStudyItem = {
      ...editingStudy,
      projectName: editingStudy.projectName.trim(),
      clientOrIndustry:
        editingStudy.clientOrIndustry.trim() || 'Client / Industry',
      channelFocus: editingStudy.channelFocus.trim() || 'Marketing Campaign',
      businessChallenge: editingStudy.businessChallenge.trim(),
      researchAndStrategy: editingStudy.researchAndStrategy.trim(),
      execution: editingStudy.execution.trim(),
      measurableResults: editingStudy.measurableResults.trim(),
      imageAlt:
        editingStudy.imageAlt.trim() || `${editingStudy.projectName.trim()} visual`,
    };
    onUpsertCaseStudy(saved);
    if (selectedStudy?.id === saved.id) {
      setSelectedStudy(saved);
    }
    setEditingStudy(null);
  };

  const handleCopyJson = async () => {
    try {
      await navigator.clipboard.writeText(JSON.stringify(caseStudies, null, 2));
      setCopiedJson(true);
      setTimeout(() => setCopiedJson(false), 2000);
    } catch {
      // Ignore clipboard failures
    }
  };

  return (
    <section
      id="portfolio"
      aria-labelledby="portfolio-heading"
      className="border-t border-white/10 bg-[#090D14] py-20 sm:py-28"
    >
      <div className="mx-auto max-w-[1120px] px-5 sm:px-8">
        <div className="flex flex-col justify-between gap-6 border-b border-white/10 pb-8 md:flex-row md:items-end">
          <div className="max-w-xl">
            <p className="text-sm font-medium text-[#FF6D00]">Portfolio</p>
            <h2
              id="portfolio-heading"
              className="mt-3 font-display text-3xl font-semibold tracking-tight text-[#F8FAFC] sm:text-4xl"
            >
              Case Studies
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#94A3B8]">
              Structured campaign templates ready to be replaced with verified client outcomes.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-5 text-sm">
            <button
              type="button"
              onClick={handleCopyJson}
              className="inline-flex min-h-[36px] items-center gap-1.5 text-xs font-medium text-[#94A3B8] transition-colors hover:text-[#F8FAFC]"
            >
              {copiedJson ? (
                <Check className="h-3.5 w-3.5 text-[#FF6D00]" />
              ) : (
                <Copy className="h-3.5 w-3.5" />
              )}
              <span>{copiedJson ? 'Copied JSON' : 'Export JSON'}</span>
            </button>

            <button
              type="button"
              onClick={handleOpenNew}
              className="inline-flex min-h-[40px] items-center gap-1.5 text-sm font-medium text-[#FF6D00] transition-colors hover:text-[#ff8529]"
            >
              <Plus className="h-4 w-4" />
              <span>Add Case Study</span>
            </button>
          </div>
        </div>

        {/* Clean 3-Column Project Grid */}
        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3 md:gap-8">
          {caseStudies.map((study, idx) => (
            <motion.article
              key={study.id}
              initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.1 }}
              transition={{
                duration: 0.35,
                delay: prefersReducedMotion ? 0 : idx * 0.04,
                ease: [0.16, 1, 0.3, 1],
              }}
              className="group flex flex-col justify-between rounded-2xl border border-white/10 bg-[#151E2B] p-7 transition-colors duration-200 hover:border-white/25"
            >
              <div>
                {study.imageUrl && (
                  <div className="mb-5 h-40 w-full overflow-hidden rounded-xl border border-white/10 bg-[#101722]">
                    <img
                      src={study.imageUrl}
                      alt={study.imageAlt || study.projectName}
                      referrerPolicy="no-referrer"
                      className="h-full w-full object-cover"
                    />
                  </div>
                )}

                <p className="text-xs text-[#94A3B8]">
                  <span className={study.isSampleTemplate ? 'text-[#FF6D00]' : 'text-[#F8FAFC]'}>
                    {study.isSampleTemplate ? 'Sample Template' : 'Verified Project'}
                  </span>
                  <span className="mx-2 text-white/25" aria-hidden="true">
                    ·
                  </span>
                  <span>{study.clientOrIndustry}</span>
                </p>

                <h3 className="mt-3 font-display text-lg font-medium leading-snug text-[#F8FAFC]">
                  {study.projectName}
                </h3>

                <p className="mt-3 line-clamp-3 text-sm leading-relaxed text-[#94A3B8]">
                  {study.businessChallenge}
                </p>
              </div>

              <div className="mt-7 pt-2">
                <button
                  type="button"
                  onClick={() => setSelectedStudy(study)}
                  className="inline-flex min-h-[40px] items-center gap-1.5 text-sm font-medium text-[#F8FAFC] transition-colors group-hover:text-[#FF6D00] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#FF6D00]"
                >
                  <span>View Details</span>
                  <ArrowRight className="h-3.5 w-3.5 transition-transform duration-150 group-hover:translate-x-0.5" />
                </button>
              </div>
            </motion.article>
          ))}
        </div>
      </div>

      {/* Case Study Detail Modal */}
      {selectedStudy && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="case-study-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
        >
          <div
            onClick={() => setSelectedStudy(null)}
            className="fixed inset-0 bg-black/75 backdrop-blur-sm"
            aria-hidden="true"
          />
          <div className="relative z-10 max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-white/15 bg-[#090D14] p-6 shadow-2xl sm:p-8">
            <div className="flex items-start justify-between gap-4 border-b border-white/10 pb-5">
              <div>
                <p className="text-xs font-medium text-[#FF6D00]">
                  {selectedStudy.isSampleTemplate
                    ? 'Sample Case Study Template (Not a Live Client Claim)'
                    : 'Verified Case Study'}
                </p>
                <h3
                  id="case-study-modal-title"
                  className="mt-1.5 font-display text-2xl font-semibold text-[#F8FAFC]"
                >
                  {selectedStudy.projectName}
                </h3>
                <p className="mt-1 text-sm text-[#94A3B8]">
                  {selectedStudy.clientOrIndustry} · {selectedStudy.channelFocus}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setSelectedStudy(null)}
                aria-label="Close case study details"
                className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-white/10 bg-[#101722] text-[#94A3B8] hover:text-[#F8FAFC]"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="mt-6">
              <CaseStudyVisual item={selectedStudy} />
            </div>

            <div className="mt-6 space-y-5">
              <div className="border-t border-white/10 pt-4">
                <h4 className="text-xs font-medium text-[#FF6D00]">
                  Business Challenge
                </h4>
                <p className="mt-1.5 text-sm leading-relaxed text-[#F8FAFC]">
                  {selectedStudy.businessChallenge}
                </p>
              </div>

              <div className="border-t border-white/10 pt-4">
                <h4 className="text-xs font-medium text-[#FF6D00]">
                  Research &amp; Strategy
                </h4>
                <p className="mt-1.5 text-sm leading-relaxed text-[#F8FAFC]">
                  {selectedStudy.researchAndStrategy}
                </p>
              </div>

              <div className="border-t border-white/10 pt-4">
                <h4 className="text-xs font-medium text-[#FF6D00]">
                  Execution
                </h4>
                <p className="mt-1.5 text-sm leading-relaxed text-[#F8FAFC]">
                  {selectedStudy.execution}
                </p>
              </div>

              <div className="border-t border-white/10 pt-4">
                <h4 className="text-xs font-medium text-[#FF6D00]">
                  Measurable Results
                </h4>
                <p className="mt-1.5 text-sm leading-relaxed text-[#94A3B8]">
                  {selectedStudy.measurableResults}
                </p>
              </div>
            </div>

            <div className="mt-8 flex flex-wrap items-center justify-between gap-3 border-t border-white/10 pt-5">
              {caseStudies.length > 1 ? (
                <button
                  type="button"
                  onClick={() => {
                    onDeleteCaseStudy(selectedStudy.id);
                    setSelectedStudy(null);
                  }}
                  className="inline-flex min-h-[40px] items-center gap-1.5 text-xs font-medium text-[#94A3B8] hover:text-red-300"
                >
                  <Trash2 className="h-4 w-4" />
                  <span>Delete Entry</span>
                </button>
              ) : (
                <span />
              )}

              <div className="flex items-center gap-3">
                <button
                  type="button"
                  onClick={() => {
                    const target = selectedStudy;
                    setSelectedStudy(null);
                    setEditingStudy(target);
                  }}
                  className="inline-flex min-h-[42px] items-center gap-2 rounded-lg border border-white/15 bg-[#101722] px-4 py-2 text-sm font-medium text-[#F8FAFC] hover:border-[#FF6D00]"
                >
                  <Edit3 className="h-4 w-4" />
                  <span>Edit Project</span>
                </button>
                <button
                  type="button"
                  onClick={() => setSelectedStudy(null)}
                  className="inline-flex min-h-[42px] items-center rounded-lg bg-[#FF6D00] px-5 py-2 text-sm font-semibold text-[#090D14] hover:bg-[#ff8529]"
                >
                  Done
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Case Study Editor Modal */}
      {editingStudy && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="edit-case-study-title"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
        >
          <div
            onClick={() => setEditingStudy(null)}
            className="fixed inset-0 bg-black/75 backdrop-blur-sm"
            aria-hidden="true"
          />
          <form
            onSubmit={handleSaveStudy}
            className="relative z-10 max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-white/15 bg-[#090D14] p-6 shadow-2xl sm:p-8"
          >
            <div className="flex items-start justify-between gap-4 border-b border-white/10 pb-4">
              <div>
                <h3
                  id="edit-case-study-title"
                  className="font-display text-xl font-semibold text-[#F8FAFC]"
                >
                  Edit Case Study Entry
                </h3>
                <p className="mt-1 text-xs text-[#94A3B8]">
                  Saved locally in your browser. Use Export JSON to copy into source code.
                </p>
              </div>
              <button
                type="button"
                onClick={() => setEditingStudy(null)}
                aria-label="Close editor"
                className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-white/10 bg-[#101722] text-[#94A3B8] hover:text-[#F8FAFC]"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="mt-5 space-y-4">
              <div className="flex items-center gap-3">
                <input
                  id="is-sample-checkbox"
                  type="checkbox"
                  checked={editingStudy.isSampleTemplate}
                  onChange={(e) =>
                    setEditingStudy({
                      ...editingStudy,
                      isSampleTemplate: e.target.checked,
                    })
                  }
                  className="h-4 w-4 accent-[#FF6D00]"
                />
                <label
                  htmlFor="is-sample-checkbox"
                  className="text-sm text-[#F8FAFC]"
                >
                  Mark as Sample Template (uncheck once verified client metrics are entered)
                </label>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="cs-name"
                    className="block text-xs font-medium text-[#94A3B8]"
                  >
                    Project Name *
                  </label>
                  <input
                    id="cs-name"
                    type="text"
                    required
                    value={editingStudy.projectName}
                    onChange={(e) =>
                      setEditingStudy({
                        ...editingStudy,
                        projectName: e.target.value,
                      })
                    }
                    placeholder="e.g., Inbound Tour Search Campaign"
                    className="mt-1.5 w-full rounded-lg border border-white/15 bg-[#101722] px-3 py-2 text-sm text-[#F8FAFC] focus:border-[#FF6D00] focus:outline-none"
                  />
                </div>
                <div>
                  <label
                    htmlFor="cs-client"
                    className="block text-xs font-medium text-[#94A3B8]"
                  >
                    Client or Industry
                  </label>
                  <input
                    id="cs-client"
                    type="text"
                    value={editingStudy.clientOrIndustry}
                    onChange={(e) =>
                      setEditingStudy({
                        ...editingStudy,
                        clientOrIndustry: e.target.value,
                      })
                    }
                    placeholder="e.g., Travel & Tourism Agency, Dhaka"
                    className="mt-1.5 w-full rounded-lg border border-white/15 bg-[#101722] px-3 py-2 text-sm text-[#F8FAFC] focus:border-[#FF6D00] focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="cs-channel"
                  className="block text-xs font-medium text-[#94A3B8]"
                >
                  Channel Focus
                </label>
                <input
                  id="cs-channel"
                  type="text"
                  value={editingStudy.channelFocus}
                  onChange={(e) =>
                    setEditingStudy({
                      ...editingStudy,
                      channelFocus: e.target.value,
                    })
                  }
                  className="mt-1.5 w-full rounded-lg border border-white/15 bg-[#101722] px-3 py-2 text-sm text-[#F8FAFC] focus:border-[#FF6D00] focus:outline-none"
                />
              </div>

              <div>
                <label
                  htmlFor="cs-challenge"
                  className="block text-xs font-medium text-[#94A3B8]"
                >
                  Business Challenge
                </label>
                <textarea
                  id="cs-challenge"
                  rows={2}
                  value={editingStudy.businessChallenge}
                  onChange={(e) =>
                    setEditingStudy({
                      ...editingStudy,
                      businessChallenge: e.target.value,
                    })
                  }
                  className="mt-1.5 w-full rounded-lg border border-white/15 bg-[#101722] px-3 py-2 text-sm text-[#F8FAFC] focus:border-[#FF6D00] focus:outline-none"
                />
              </div>

              <div>
                <label
                  htmlFor="cs-strategy"
                  className="block text-xs font-medium text-[#94A3B8]"
                >
                  Research &amp; Strategy
                </label>
                <textarea
                  id="cs-strategy"
                  rows={2}
                  value={editingStudy.researchAndStrategy}
                  onChange={(e) =>
                    setEditingStudy({
                      ...editingStudy,
                      researchAndStrategy: e.target.value,
                    })
                  }
                  className="mt-1.5 w-full rounded-lg border border-white/15 bg-[#101722] px-3 py-2 text-sm text-[#F8FAFC] focus:border-[#FF6D00] focus:outline-none"
                />
              </div>

              <div>
                <label
                  htmlFor="cs-execution"
                  className="block text-xs font-medium text-[#94A3B8]"
                >
                  Execution
                </label>
                <textarea
                  id="cs-execution"
                  rows={2}
                  value={editingStudy.execution}
                  onChange={(e) =>
                    setEditingStudy({
                      ...editingStudy,
                      execution: e.target.value,
                    })
                  }
                  className="mt-1.5 w-full rounded-lg border border-white/15 bg-[#101722] px-3 py-2 text-sm text-[#F8FAFC] focus:border-[#FF6D00] focus:outline-none"
                />
              </div>

              <div>
                <label
                  htmlFor="cs-results"
                  className="block text-xs font-medium text-[#94A3B8]"
                >
                  Measurable Results (Verified Data Only)
                </label>
                <textarea
                  id="cs-results"
                  rows={2}
                  value={editingStudy.measurableResults}
                  onChange={(e) =>
                    setEditingStudy({
                      ...editingStudy,
                      measurableResults: e.target.value,
                    })
                  }
                  className="mt-1.5 w-full rounded-lg border border-white/15 bg-[#101722] px-3 py-2 text-sm text-[#F8FAFC] focus:border-[#FF6D00] focus:outline-none"
                />
              </div>

              <div>
                <span className="block text-xs font-medium text-[#94A3B8]">
                  Project Image (Optional)
                </span>
                <div className="mt-1.5 flex flex-wrap items-center gap-3">
                  <label className="inline-flex min-h-[40px] cursor-pointer items-center gap-2 rounded-lg border border-white/15 bg-[#101722] px-3 py-2 text-xs font-medium text-[#F8FAFC] hover:border-[#FF6D00]">
                    <ImagePlus className="h-4 w-4 text-[#FF6D00]" />
                    <span>Upload Screenshot</span>
                    <input
                      type="file"
                      accept="image/*"
                      onChange={handleImageUpload}
                      className="sr-only"
                    />
                  </label>
                  {editingStudy.imageUrl && (
                    <button
                      type="button"
                      onClick={() =>
                        setEditingStudy({ ...editingStudy, imageUrl: null })
                      }
                      className="text-xs text-[#94A3B8] hover:text-red-300"
                    >
                      Remove Image
                    </button>
                  )}
                </div>
              </div>
            </div>

            <div className="mt-7 flex items-center justify-end gap-3 border-t border-white/10 pt-5">
              <button
                type="button"
                onClick={() => setEditingStudy(null)}
                className="inline-flex min-h-[42px] items-center rounded-lg border border-white/10 bg-[#101722] px-4 py-2 text-sm font-medium text-[#94A3B8] hover:text-[#F8FAFC]"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="inline-flex min-h-[42px] items-center rounded-lg bg-[#FF6D00] px-5 py-2 text-sm font-semibold text-[#090D14] hover:bg-[#ff8529]"
              >
                Save Case Study
              </button>
            </div>
          </form>
        </div>
      )}
    </section>
  );
}

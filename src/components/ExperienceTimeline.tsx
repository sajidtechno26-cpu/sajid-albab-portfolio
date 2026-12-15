import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';
import { EXPERIENCE_LIST } from '../data/portfolioContent';
import type { ExperienceCategory } from '../types/portfolio';

export function ExperienceTimeline() {
  const prefersReducedMotion = useReducedMotion();
  const [filter, setFilter] = useState<ExperienceCategory>('all');
  const [expandedIds, setExpandedIds] = useState<Record<string, boolean>>({});

  const filteredItems =
    filter === 'all'
      ? EXPERIENCE_LIST
      : EXPERIENCE_LIST.filter((item) => item.category === filter);

  const toggleExpand = (id: string) => {
    setExpandedIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <section
      id="experience"
      aria-labelledby="experience-heading"
      className="border-t border-white/10 bg-[#101722] py-20 sm:py-28"
    >
      <div className="mx-auto max-w-[1120px] px-5 sm:px-8">
        <div className="flex flex-col justify-between gap-6 border-b border-white/10 pb-8 md:flex-row md:items-end">
          <div className="max-w-xl">
            <p className="text-sm font-medium text-[#FF6D00]">Experience</p>
            <h2
              id="experience-heading"
              className="mt-3 font-display text-3xl font-semibold tracking-tight text-[#F8FAFC] sm:text-4xl"
            >
              Career Timeline
            </h2>
          </div>

          <div
            role="group"
            aria-label="Filter experience by role type"
            className="flex flex-wrap items-center gap-5 text-sm"
          >
            {(
              [
                { id: 'all', label: 'All Roles' },
                { id: 'marketing', label: 'Marketing & Ads' },
                { id: 'operations', label: 'Advisory & Ops' },
              ] as const
            ).map((tab) => {
              const active = filter === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setFilter(tab.id)}
                  className={`relative min-h-[36px] py-1 transition-colors whitespace-nowrap ${
                    active
                      ? 'font-medium text-[#F8FAFC]'
                      : 'text-[#94A3B8] hover:text-[#F8FAFC]'
                  }`}
                >
                  <span>{tab.label}</span>
                  {active && (
                    <span
                      aria-hidden="true"
                      className="absolute inset-x-0 -bottom-0.5 h-0.5 bg-[#FF6D00]"
                    />
                  )}
                </button>
              );
            })}
          </div>
        </div>

        {/* Clean Vertical Timeline — collapsed by default */}
        <div className="relative mt-10 pl-6 sm:pl-8">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute top-3 bottom-3 left-1.5 w-px bg-white/10"
          />

          <div className="divide-y divide-white/10">
            {filteredItems.map((entry, idx) => {
              const isExpanded = Boolean(expandedIds[entry.id]);
              return (
                <motion.article
                  key={entry.id}
                  initial={prefersReducedMotion ? false : { opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.1 }}
                  transition={{
                    duration: 0.3,
                    delay: prefersReducedMotion ? 0 : idx * 0.03,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  className="relative py-6 first:pt-2 last:pb-2"
                >
                  <span
                    aria-hidden="true"
                    className={`absolute top-8 -left-[22px] sm:-left-[30px] h-2.5 w-2.5 rounded-full border ${
                      entry.category === 'marketing'
                        ? 'border-[#FF6D00] bg-[#FF6D00]'
                        : 'border-white/30 bg-[#101722]'
                    }`}
                  />

                  <button
                    type="button"
                    onClick={() => toggleExpand(entry.id)}
                    aria-expanded={isExpanded}
                    className="group flex w-full flex-col gap-3 text-left sm:flex-row sm:items-center sm:justify-between focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#FF6D00]"
                  >
                    <div className="grid flex-1 grid-cols-1 gap-1 sm:grid-cols-12 sm:items-baseline sm:gap-6">
                      <p className="font-mono text-xs tabular-nums text-[#94A3B8] sm:col-span-4">
                        {entry.period}
                      </p>
                      <div className="sm:col-span-8">
                        <h3 className="font-display text-lg font-medium text-[#F8FAFC] transition-colors group-hover:text-[#FF6D00]">
                          {entry.role}
                        </h3>
                        <p className="mt-0.5 text-sm text-[#94A3B8]">
                          {entry.organization} · {entry.location}
                        </p>
                      </div>
                    </div>

                    <span className="inline-flex min-h-[36px] items-center gap-1.5 text-xs font-medium text-[#94A3B8] transition-colors group-hover:text-[#F8FAFC] shrink-0">
                      <span>{isExpanded ? 'Hide details' : 'View details'}</span>
                      <ChevronDown
                        className={`h-4 w-4 transition-transform duration-200 ${
                          isExpanded ? 'rotate-180 text-[#FF6D00]' : ''
                        }`}
                      />
                    </span>
                  </button>

                  {isExpanded && (
                    <div className="mt-4 sm:ml-[33.3333%] sm:pl-6">
                      {entry.overview && (
                        <p className="text-sm leading-relaxed text-[#F8FAFC]">
                          {entry.overview}
                        </p>
                      )}

                      {entry.highlights.length > 0 && (
                        <ul className="mt-3 space-y-2">
                          {entry.highlights.map((highlight) => (
                            <li
                              key={highlight}
                              className="flex items-start gap-2.5 text-sm text-[#94A3B8]"
                            >
                              <span
                                aria-hidden="true"
                                className="mt-2 h-1 w-1 shrink-0 rounded-full bg-[#FF6D00]"
                              />
                              <span>{highlight}</span>
                            </li>
                          ))}
                        </ul>
                      )}

                      {entry.verifiedNote && (
                        <p className="text-sm text-[#94A3B8]">
                          {entry.verifiedNote}
                        </p>
                      )}
                    </div>
                  )}
                </motion.article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

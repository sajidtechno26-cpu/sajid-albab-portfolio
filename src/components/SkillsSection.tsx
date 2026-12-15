import { motion, useReducedMotion } from 'motion/react';
import { SKILLS_LIST } from '../data/portfolioContent';

export function SkillsSection() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section
      id="skills"
      aria-labelledby="skills-heading"
      className="border-t border-white/10 bg-[#101722] py-20 sm:py-28"
    >
      <div className="mx-auto max-w-[1120px] px-5 sm:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-4">
            <p className="text-sm font-medium text-[#FF6D00]">
              Skills &amp; Expertise
            </p>
            <h2
              id="skills-heading"
              className="mt-3 font-display text-3xl font-semibold tracking-tight text-[#F8FAFC] sm:text-4xl"
            >
              Core Capabilities
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-[#94A3B8]">
              Disciplines built through years of keyword research, ad campaign management, and customer advisory.
            </p>
          </div>

          <motion.ul
            initial={prefersReducedMotion ? false : { opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
            className="grid grid-cols-1 gap-x-10 divide-y divide-white/10 sm:grid-cols-2 lg:col-span-8"
          >
            {SKILLS_LIST.map((skill) => (
              <li
                key={skill.id}
                className="flex items-baseline justify-between gap-4 py-4"
              >
                <span className="font-display text-base font-medium text-[#F8FAFC]">
                  {skill.name}
                </span>
                <span className="text-xs text-[#94A3B8] shrink-0">
                  {skill.focusArea}
                </span>
              </li>
            ))}
          </motion.ul>
        </div>
      </div>
    </section>
  );
}

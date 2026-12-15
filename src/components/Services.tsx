import { ArrowRight, Megaphone, Search, Target } from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';
import { SERVICES_LIST } from '../data/portfolioContent';

interface ServicesProps {
  onSelectService: (inquirySubject: string) => void;
}

const SERVICE_ICONS: Record<string, typeof Search> = {
  'keyword-research': Search,
  'google-ads': Target,
  'facebook-ads': Megaphone,
};

export function Services({ onSelectService }: ServicesProps) {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section
      id="services"
      aria-labelledby="services-heading"
      className="border-t border-white/10 bg-[#090D14] py-20 sm:py-28"
    >
      <div className="mx-auto max-w-[1120px] px-5 sm:px-8">
        <div className="max-w-xl">
          <p className="text-sm font-medium text-[#FF6D00]">Services</p>
          <h2
            id="services-heading"
            className="mt-3 font-display text-3xl font-semibold tracking-tight text-[#F8FAFC] sm:text-4xl"
          >
            What I Do
          </h2>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3 md:gap-8">
          {SERVICES_LIST.map((service, idx) => {
            const Icon = SERVICE_ICONS[service.id] ?? Search;
            return (
              <motion.article
                key={service.id}
                initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{
                  duration: 0.35,
                  delay: prefersReducedMotion ? 0 : idx * 0.05,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="group flex flex-col justify-between rounded-2xl border border-white/10 bg-[#151E2B] p-7 transition-colors duration-200 hover:border-white/25"
              >
                <div>
                  <Icon
                    className="h-5 w-5 text-[#FF6D00]"
                    strokeWidth={1.75}
                  />
                  <h3 className="mt-5 font-display text-xl font-medium text-[#F8FAFC]">
                    {service.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-[#94A3B8]">
                    {service.summary}
                  </p>
                </div>

                <div className="mt-7 pt-2">
                  <button
                    type="button"
                    onClick={() => onSelectService(service.inquirySubject)}
                    className="inline-flex min-h-[40px] items-center gap-1.5 text-sm font-medium text-[#F8FAFC] transition-colors duration-150 group-hover:text-[#FF6D00] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#FF6D00]"
                  >
                    <span>Discuss {service.title}</span>
                    <ArrowRight className="h-3.5 w-3.5 transition-transform duration-150 group-hover:translate-x-0.5" />
                  </button>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

import { GraduationCap } from 'lucide-react';
import { motion } from 'motion/react';
import { EDUCATION_DATA } from '../data/portfolioData';

export function EducationSection() {
  return (
    <section id="education" className="py-16 sm:py-24 border-t border-white/10">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 'some' }}
          transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
        >
          <div className="max-w-2xl mb-10">
            <p className="text-sm font-medium text-violet-300 mb-2">02. Education</p>
            <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-white">
              Academic Foundation
            </h2>
          </div>

          <div className="space-y-6">
            {EDUCATION_DATA.map((entry) => (
              <article
                key={entry.id}
                className="rounded-2xl border border-white/10 bg-[#0D1326] p-6 sm:p-8 hover:border-violet-400/35 transition-colors duration-200"
              >
                <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-4 pb-6 border-b border-white/10">
                  <div className="flex items-start gap-4">
                    <div className="w-11 h-11 rounded-xl bg-violet-500/15 border border-violet-400/25 flex items-center justify-center shrink-0 mt-0.5">
                      <GraduationCap className="w-5 h-5 text-violet-300" />
                    </div>
                    <div>
                      <h3 className="font-display text-lg sm:text-xl font-semibold text-white">
                        {entry.degree}
                      </h3>
                      <p className="text-sm sm:text-base text-slate-300 mt-1">
                        {entry.institution}
                      </p>
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs sm:text-sm text-slate-300 font-mono tabular-nums lg:text-right shrink-0">
                    <span className="text-violet-300 font-medium">{entry.period}</span>
                    <span aria-hidden="true" className="text-slate-600">
                      ·
                    </span>
                    <span>{entry.scoreLabel}</span>
                    <span aria-hidden="true" className="text-slate-600">
                      ·
                    </span>
                    <span className="font-sans text-slate-400">{entry.location}</span>
                  </div>
                </div>

                <div className="pt-5 grid grid-cols-1 lg:grid-cols-12 gap-6">
                  <div className="lg:col-span-7 space-y-2">
                    <p className="text-xs font-medium text-slate-400">Academic Highlights</p>
                    <ul className="space-y-2 text-sm text-slate-300 leading-relaxed">
                      {entry.highlights.map((item, idx) => (
                        <li key={idx} className="flex items-start gap-2.5">
                          <span aria-hidden="true" className="text-violet-400 mt-0.5">
                            —
                          </span>
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="lg:col-span-5 space-y-2">
                    <p className="text-xs font-medium text-slate-400">Relevant Coursework</p>
                    <p className="text-sm text-slate-300 leading-relaxed">
                      {entry.coursework.join(' · ')}
                    </p>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}

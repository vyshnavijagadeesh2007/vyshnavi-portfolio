import { motion } from 'motion/react';
import { ABOUT_DATA } from '../data/portfolioData';

export function AboutSection() {
  return (
    <section id="about" className="py-16 sm:py-24 border-t border-white/10">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 'some' }}
          transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
          className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12"
        >
          {/* Left Column: Heading */}
          <div className="lg:col-span-5">
            <p className="text-sm font-medium text-violet-300 mb-3">01. About Me</p>
            <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-white leading-snug">
              {ABOUT_DATA.lead}
            </h2>
          </div>

          {/* Right Column: Narrative & Pillars */}
          <div className="lg:col-span-7 space-y-6">
            <div className="space-y-4 text-base text-slate-300 leading-relaxed max-w-2xl">
              {ABOUT_DATA.paragraphs.map((paragraph, idx) => (
                <p key={idx}>{paragraph}</p>
              ))}
            </div>

            <div className="pt-6 border-t border-white/10 grid grid-cols-1 sm:grid-cols-3 gap-6">
              {ABOUT_DATA.pillars.map((pillar) => (
                <div key={pillar.index} className="space-y-2">
                  <p className="font-mono text-xs text-violet-300 tabular-nums">
                    {pillar.index}
                  </p>
                  <h3 className="font-display text-base font-semibold text-white">
                    {pillar.title}
                  </h3>
                  <p className="text-sm text-slate-400 leading-relaxed">
                    {pillar.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

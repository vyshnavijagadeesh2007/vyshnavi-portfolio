import { motion } from 'motion/react';
import { useState } from 'react';
import { SKILLS_DATA, SkillCategory } from '../data/portfolioData';

const SKILL_FILTERS: { id: SkillCategory; label: string }[] = [
  { id: 'all', label: 'All Skills' },
  { id: 'languages', label: 'Languages' },
  { id: 'aiml', label: 'AI & ML' },
  { id: 'web', label: 'Web Technologies' },
];

export function SkillsSection() {
  const [activeCategory, setActiveCategory] = useState<SkillCategory>('all');

  const visibleSkills =
    activeCategory === 'all'
      ? SKILLS_DATA
      : SKILLS_DATA.filter((skill) => skill.category === activeCategory);

  return (
    <section id="skills" className="py-16 sm:py-24 border-t border-white/10">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 'some' }}
          transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
        >
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-10">
            <div>
              <p className="text-sm font-medium text-violet-300 mb-2">03. Technical Skills</p>
              <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-white">
                Languages, Machine Learning & Web Stack
              </h2>
            </div>

            {/* Interactive Category Filter Controls */}
            <div
              role="tablist"
              aria-label="Filter technical skills by category"
              className="inline-flex flex-wrap items-center gap-1 p-1 rounded-xl bg-[#0D1326] border border-white/10 self-start md:self-auto"
            >
              {SKILL_FILTERS.map((tab) => {
                const isSelected = activeCategory === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    onClick={() => setActiveCategory(tab.id)}
                    className={`px-3.5 py-2 min-h-[40px] rounded-lg text-xs font-medium transition-colors duration-200 cursor-pointer whitespace-nowrap shrink-0 ${
                      isSelected
                        ? 'bg-violet-600 text-white'
                        : 'text-slate-300 hover:text-white hover:bg-white/5'
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {visibleSkills.map((skill) => (
              <article
                key={skill.id}
                className="rounded-2xl border border-white/10 bg-[#0D1326] p-6 flex flex-col justify-between gap-5 hover:border-violet-400/40 hover:-translate-y-0.5 transition-all duration-200"
              >
                <div>
                  <p className="text-xs font-medium text-violet-300 mb-2">
                    {skill.categoryLabel}
                  </p>
                  <h3 className="font-display text-xl font-bold text-white mb-2.5">
                    {skill.name}
                  </h3>
                  <p className="text-sm text-slate-300 leading-relaxed">{skill.focus}</p>
                </div>

                <div className="pt-4 border-t border-white/10">
                  <p className="font-mono text-xs text-slate-400 leading-relaxed">
                    {skill.tools}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}

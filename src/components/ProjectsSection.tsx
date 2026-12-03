import { ArrowUpRight, ExternalLink, Layers, X } from 'lucide-react';
import { motion } from 'motion/react';
import { useEffect, useState } from 'react';
import {
  PROJECTS_DATA,
  ProjectCategory,
  ProjectItem,
} from '../data/portfolioData';

const PROJECT_FILTERS: { id: ProjectCategory; label: string }[] = [
  { id: 'all', label: 'All Projects' },
  { id: 'ml', label: 'Machine Learning' },
  { id: 'nlp', label: 'NLP' },
  { id: 'analytics', label: 'Analytics' },
];

export function ProjectsSection() {
  const [filter, setFilter] = useState<ProjectCategory>('all');
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  useEffect(() => {
    if (!selectedProject) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setSelectedProject(null);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedProject]);

  const filteredProjects =
    filter === 'all'
      ? PROJECTS_DATA
      : PROJECTS_DATA.filter((project) => project.category === filter);

  return (
    <section id="projects" className="py-16 sm:py-24 border-t border-white/10">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 'some' }}
          transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
        >
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-10">
            <div>
              <p className="text-sm font-medium text-violet-300 mb-2">04. Projects</p>
              <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-white">
                Applied AI & Machine Learning Work
              </h2>
            </div>

            <div
              role="tablist"
              aria-label="Filter projects by domain"
              className="inline-flex flex-wrap items-center gap-1 p-1 rounded-xl bg-[#0D1326] border border-white/10 self-start md:self-auto"
            >
              {PROJECT_FILTERS.map((tab) => {
                const isSelected = filter === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    onClick={() => setFilter(tab.id)}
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

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredProjects.map((project) => {
              const hasFailed = failedImages[project.id];
              return (
                <article
                  key={project.id}
                  className="group rounded-2xl border border-white/10 bg-[#0D1326] overflow-hidden flex flex-col justify-between hover:border-violet-400/40 hover:-translate-y-1 transition-all duration-200"
                >
                  <div>
                    {/* Visual Thumbnail */}
                    <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#080D1E] border-b border-white/10">
                      {!hasFailed ? (
                        <img
                          src={project.image}
                          alt={project.imageAlt}
                          referrerPolicy="no-referrer"
                          onError={() =>
                            setFailedImages((prev) => ({ ...prev, [project.id]: true }))
                          }
                          className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                        />
                      ) : (
                        <div className="w-full h-full flex flex-col items-center justify-center p-6 text-center bg-gradient-to-br from-[#0F172A] via-[#131B36] to-[#231547]">
                          <Layers className="w-8 h-8 text-violet-300 mb-3" />
                          <p className="font-display text-sm font-semibold text-white">
                            {project.title}
                          </p>
                        </div>
                      )}
                    </div>

                    {/* Card Content */}
                    <div className="p-6">
                      <p className="text-xs font-medium text-violet-300 mb-2 tabular-nums">
                        {project.number} · {project.categoryLabel} · {project.domain}
                      </p>

                      <h3 className="font-display text-lg font-bold text-white leading-snug mb-3">
                        {project.title}
                      </h3>

                      <p className="text-sm text-slate-300 leading-relaxed mb-4">
                        {project.summary}
                      </p>
                    </div>
                  </div>

                  {/* Card Footer */}
                  <div className="px-6 pb-6 pt-4 border-t border-white/10 flex flex-col gap-4">
                    <p className="font-mono text-xs text-slate-400">
                      {project.stack.join(' · ')}
                    </p>

                    <button
                      type="button"
                      onClick={() => setSelectedProject(project)}
                      className="inline-flex items-center justify-between w-full px-4 py-2.5 min-h-[42px] rounded-lg bg-white/5 hover:bg-violet-600 text-sm font-medium text-white transition-colors duration-200 cursor-pointer"
                    >
                      <span>View Project Details</span>
                      <ArrowUpRight className="w-4 h-4" />
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        </motion.div>
      </div>

      {/* Project Case Study Modal */}
      {selectedProject && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-[#04060E]/80 backdrop-blur-sm"
          onClick={() => setSelectedProject(null)}
        >
          <div
            className="relative w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-2xl border border-white/15 bg-[#0D1326] p-6 sm:p-8 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 pb-5 border-b border-white/10">
              <div>
                <p className="text-xs font-medium text-violet-300 mb-1.5 tabular-nums">
                  {selectedProject.number} · {selectedProject.categoryLabel} ·{' '}
                  {selectedProject.domain}
                </p>
                <h3
                  id="project-modal-title"
                  className="font-display text-xl sm:text-2xl font-bold text-white"
                >
                  {selectedProject.title}
                </h3>
              </div>

              <button
                type="button"
                onClick={() => setSelectedProject(null)}
                aria-label="Close project details"
                className="inline-flex items-center justify-center w-10 h-10 rounded-lg text-slate-300 hover:text-white hover:bg-white/10 transition-colors cursor-pointer shrink-0"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="py-6 space-y-5 text-sm leading-relaxed">
              <div>
                <h4 className="font-display font-semibold text-white mb-1.5">
                  Problem Statement
                </h4>
                <p className="text-slate-300">{selectedProject.problem}</p>
              </div>

              <div>
                <h4 className="font-display font-semibold text-white mb-1.5">
                  Methodology & Modeling
                </h4>
                <p className="text-slate-300">{selectedProject.approach}</p>
              </div>

              <div>
                <h4 className="font-display font-semibold text-white mb-2">
                  Architecture Highlights
                </h4>
                <ul className="space-y-2 text-slate-300">
                  {selectedProject.architecturePoints.map((point, idx) => (
                    <li key={idx} className="flex items-start gap-2.5">
                      <span aria-hidden="true" className="text-violet-400">
                        —
                      </span>
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h4 className="font-display font-semibold text-white mb-1.5">
                  Outcome
                </h4>
                <p className="text-slate-300">{selectedProject.outcome}</p>
              </div>

              <div className="pt-3 border-t border-white/10">
                <p className="text-xs text-slate-400 mb-1">Technology Stack</p>
                <p className="font-mono text-xs text-slate-200">
                  {selectedProject.stack.join(' · ')}
                </p>
              </div>
            </div>

            <div className="pt-5 border-t border-white/10 flex flex-wrap items-center justify-between gap-4">
              <a
                href={selectedProject.repositoryPlaceholder}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-sm font-medium text-violet-300 hover:text-violet-200 transition-colors"
              >
                <span>GitHub Repository (Placeholder)</span>
                <ExternalLink className="w-4 h-4" />
              </a>

              <button
                type="button"
                onClick={() => setSelectedProject(null)}
                className="px-4 py-2 min-h-[40px] rounded-lg bg-white/10 hover:bg-white/15 text-sm font-medium text-white transition-colors cursor-pointer"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}

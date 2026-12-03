import { Check, Download, Eye, FileText, Upload, X } from 'lucide-react';
import { motion } from 'motion/react';
import { ChangeEvent, useEffect, useRef, useState } from 'react';
import {
  ABOUT_DATA,
  EDUCATION_DATA,
  PROFILE_DATA,
  PROJECTS_DATA,
  SKILLS_DATA,
} from '../data/portfolioData';

import type { ContactLinksState } from '../utils/generateResumePdf';

interface ResumeSectionProps {
  contactLinks: ContactLinksState;
  onDownloadResume: (customUrl?: string | null, customName?: string | null) => void;
}

export function ResumeSection({ contactLinks, onDownloadResume }: ResumeSectionProps) {
  const [downloaded, setDownloaded] = useState(false);
  const [previewOpen, setPreviewOpen] = useState(false);
  const [customPdfUrl, setCustomPdfUrl] = useState<string | null>(null);
  const [customPdfName, setCustomPdfName] = useState<string | null>(null);
  const pdfInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    return () => {
      if (customPdfUrl) {
        URL.revokeObjectURL(customPdfUrl);
      }
    };
  }, [customPdfUrl]);

  useEffect(() => {
    if (!previewOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setPreviewOpen(false);
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [previewOpen]);

  const handleDownloadClick = () => {
    onDownloadResume(customPdfUrl, customPdfName);
    setDownloaded(true);
    setTimeout(() => setDownloaded(false), 3000);
  };

  const handlePdfUpload = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (customPdfUrl) {
      URL.revokeObjectURL(customPdfUrl);
    }
    const url = URL.createObjectURL(file);
    setCustomPdfUrl(url);
    setCustomPdfName(file.name);
  };

  return (
    <section id="resume" className="py-16 sm:py-24 border-t border-white/10">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 'some' }}
          transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
          className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start"
        >
          {/* Left Column: Summary & Actions */}
          <div className="lg:col-span-5 space-y-6">
            <div>
              <p className="text-sm font-medium text-violet-300 mb-2">05. Resume</p>
              <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-white">
                Curriculum Vitae & PDF Document
              </h2>
            </div>

            <p className="text-base text-slate-300 leading-relaxed">
              A concise one-page overview tailored for AI & Machine Learning internships and
              software engineering placement drives. Download the structured PDF placeholder or
              attach your own PDF file to preview it directly here.
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <button
                type="button"
                onClick={handleDownloadClick}
                className="inline-flex items-center gap-2 px-5 py-3 min-h-[44px] rounded-lg bg-violet-600 hover:bg-violet-500 text-white text-sm font-semibold transition-all duration-200 hover:-translate-y-0.5 cursor-pointer whitespace-nowrap shrink-0"
              >
                {downloaded ? (
                  <>
                    <Check className="w-4 h-4" />
                    <span>Resume PDF Downloaded</span>
                  </>
                ) : (
                  <>
                    <Download className="w-4 h-4" />
                    <span>Download Resume</span>
                  </>
                )}
              </button>

              <button
                type="button"
                onClick={() => setPreviewOpen(true)}
                className="inline-flex items-center gap-2 px-4 py-3 min-h-[44px] rounded-lg border border-white/15 hover:border-violet-400/50 hover:bg-white/5 text-slate-200 hover:text-white text-sm font-medium transition-colors duration-200 cursor-pointer whitespace-nowrap shrink-0"
              >
                <Eye className="w-4 h-4 text-violet-300" />
                <span>Preview Document</span>
              </button>
            </div>

            <div className="pt-4 border-t border-white/10">
              <input
                ref={pdfInputRef}
                type="file"
                accept="application/pdf"
                onChange={handlePdfUpload}
                className="sr-only"
                aria-label="Upload custom PDF resume"
              />
              <button
                type="button"
                onClick={() => pdfInputRef.current?.click()}
                className="inline-flex items-center gap-2 text-xs font-medium text-slate-300 hover:text-violet-300 transition-colors cursor-pointer"
              >
                <Upload className="w-3.5 h-3.5" />
                <span>
                  {customPdfName
                    ? `Loaded: ${customPdfName} (Click to replace)`
                    : 'Upload your own PDF resume to replace placeholder'}
                </span>
              </button>
            </div>
          </div>

          {/* Right Column: PDF Resume Placeholder Preview Card */}
          <div className="lg:col-span-7">
            <div className="rounded-2xl border border-white/10 bg-[#0D1326] p-6 sm:p-8">
              <div className="flex items-center justify-between gap-4 pb-5 border-b border-white/10">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-violet-500/15 border border-violet-400/25 flex items-center justify-center shrink-0">
                    <FileText className="w-5 h-5 text-violet-300" />
                  </div>
                  <div>
                    <p className="font-display text-sm font-semibold text-white">
                      {customPdfName || 'Vyshnavi_J_Resume_Placeholder.pdf'}
                    </p>
                    <p className="text-xs text-slate-400">
                      {customPdfUrl ? 'Custom PDF Attached' : 'PDF Resume Placeholder · 1 Page A4'}
                    </p>
                  </div>
                </div>

                <span className="font-mono text-xs text-violet-300 whitespace-nowrap">
                  PDF Format
                </span>
              </div>

              {customPdfUrl ? (
                <div className="mt-6 rounded-xl overflow-hidden border border-white/10 bg-[#070B19] h-[380px]">
                  <iframe
                    src={customPdfUrl}
                    title="Uploaded Resume PDF Preview"
                    className="w-full h-full"
                  />
                </div>
              ) : (
                <div className="mt-6 space-y-5 text-xs sm:text-sm">
                  {/* Resume Header Preview */}
                  <div className="pb-4 border-b border-white/10">
                    <h3 className="font-display text-lg font-bold text-white">
                      {PROFILE_DATA.name}
                    </h3>
                    <p className="text-violet-300 text-xs mt-0.5">{PROFILE_DATA.headline}</p>
                    <p className="font-mono text-[11px] text-slate-400 mt-1.5">
                      {contactLinks.email} · {contactLinks.githubHandle} ·{' '}
                      {contactLinks.linkedinHandle}
                    </p>
                  </div>

                  {/* Summary Preview */}
                  <div>
                    <p className="font-display text-xs font-semibold text-slate-200 mb-1">
                      Profile Summary
                    </p>
                    <p className="text-xs text-slate-400 leading-relaxed">
                      {ABOUT_DATA.paragraphs[0]}
                    </p>
                  </div>

                  {/* Education Preview */}
                  <div>
                    <p className="font-display text-xs font-semibold text-slate-200 mb-1">
                      Education
                    </p>
                    <div className="flex flex-wrap items-baseline justify-between gap-2 text-xs">
                      <span className="text-slate-200 font-medium">
                        {EDUCATION_DATA[0].degree}
                      </span>
                      <span className="font-mono text-slate-400 tabular-nums">
                        {EDUCATION_DATA[0].period}
                      </span>
                    </div>
                    <p className="text-xs text-slate-400 mt-0.5">
                      {EDUCATION_DATA[0].institution} · {EDUCATION_DATA[0].scoreLabel}
                    </p>
                  </div>

                  {/* Skills Preview */}
                  <div>
                    <p className="font-display text-xs font-semibold text-slate-200 mb-1">
                      Technical Skills
                    </p>
                    <p className="text-xs text-slate-400 leading-relaxed">
                      {SKILLS_DATA.map((s) => s.name).join(' · ')}
                    </p>
                  </div>

                  {/* Projects Preview */}
                  <div>
                    <p className="font-display text-xs font-semibold text-slate-200 mb-1.5">
                      Featured Projects
                    </p>
                    <ul className="space-y-1.5 text-xs text-slate-400">
                      {PROJECTS_DATA.map((p) => (
                        <li key={p.id} className="flex items-start gap-2">
                          <span aria-hidden="true" className="text-violet-400">
                            —
                          </span>
                          <span>
                            <strong className="font-medium text-slate-200">{p.title}:</strong>{' '}
                            {p.stack.join(', ')}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              )}
            </div>
          </div>
        </motion.div>
      </div>

      {/* Fullscreen Resume Document Preview Modal */}
      {previewOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="resume-preview-title"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-[#04060E]/85 backdrop-blur-sm"
          onClick={() => setPreviewOpen(false)}
        >
          <div
            className="w-full max-w-3xl max-h-[90vh] overflow-y-auto rounded-2xl border border-white/15 bg-[#0D1326] p-6 sm:p-10 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between gap-4 pb-5 border-b border-white/10">
              <div>
                <h3
                  id="resume-preview-title"
                  className="font-display text-lg font-bold text-white"
                >
                  {customPdfName || 'Resume Placeholder Preview'}
                </h3>
                <p className="text-xs text-slate-400 mt-0.5">
                  Formatted single-page AI & ML student resume layout
                </p>
              </div>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={handleDownloadClick}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-violet-600 hover:bg-violet-500 text-xs font-semibold text-white transition-colors cursor-pointer"
                >
                  <Download className="w-3.5 h-3.5" />
                  <span>Download PDF</span>
                </button>
                <button
                  type="button"
                  onClick={() => setPreviewOpen(false)}
                  aria-label="Close resume preview"
                  className="inline-flex items-center justify-center w-9 h-9 rounded-lg text-slate-300 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>

            {customPdfUrl ? (
              <div className="mt-6 h-[65vh] rounded-xl overflow-hidden border border-white/10">
                <iframe
                  src={customPdfUrl}
                  title="Uploaded Resume Full Preview"
                  className="w-full h-full"
                />
              </div>
            ) : (
              <div className="mt-6 rounded-xl bg-white text-slate-900 p-6 sm:p-10 space-y-6">
                <div className="border-b border-slate-200 pb-4">
                  <h4 className="font-display text-2xl font-bold text-slate-950">
                    {PROFILE_DATA.name}
                  </h4>
                  <p className="text-sm font-medium text-violet-700 mt-0.5">
                    {PROFILE_DATA.headline}
                  </p>
                  <p className="font-mono text-xs text-slate-600 mt-2">
                    {contactLinks.email} · {contactLinks.githubHandle} ·{' '}
                    {contactLinks.linkedinHandle}
                  </p>
                </div>

                <div>
                  <h5 className="font-display text-xs font-bold tracking-wider text-slate-500 uppercase mb-2">
                    Summary
                  </h5>
                  <p className="text-sm text-slate-700 leading-relaxed">
                    {ABOUT_DATA.paragraphs[0]}
                  </p>
                </div>

                <div>
                  <h5 className="font-display text-xs font-bold tracking-wider text-slate-500 uppercase mb-2">
                    Education
                  </h5>
                  {EDUCATION_DATA.map((edu) => (
                    <div key={edu.id} className="mb-3 last:mb-0">
                      <div className="flex flex-wrap justify-between gap-2 text-sm font-semibold text-slate-900">
                        <span>{edu.degree}</span>
                        <span className="font-mono text-xs text-slate-600 tabular-nums">
                          {edu.period}
                        </span>
                      </div>
                      <p className="text-xs text-slate-600 mt-0.5">
                        {edu.institution} · {edu.scoreLabel}
                      </p>
                    </div>
                  ))}
                </div>

                <div>
                  <h5 className="font-display text-xs font-bold tracking-wider text-slate-500 uppercase mb-2">
                    Technical Skills
                  </h5>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-slate-700">
                    {SKILLS_DATA.map((skill) => (
                      <p key={skill.id}>
                        <strong className="text-slate-900">{skill.name}:</strong> {skill.tools}
                      </p>
                    ))}
                  </div>
                </div>

                <div>
                  <h5 className="font-display text-xs font-bold tracking-wider text-slate-500 uppercase mb-2">
                    Selected Projects
                  </h5>
                  <div className="space-y-3">
                    {PROJECTS_DATA.map((proj) => (
                      <div key={proj.id}>
                        <p className="text-sm font-semibold text-slate-900">
                          {proj.title}{' '}
                          <span className="font-mono text-xs font-normal text-slate-500">
                            ({proj.stack.join(', ')})
                          </span>
                        </p>
                        <p className="text-xs text-slate-700 leading-relaxed mt-0.5">
                          {proj.summary}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </section>
  );
}

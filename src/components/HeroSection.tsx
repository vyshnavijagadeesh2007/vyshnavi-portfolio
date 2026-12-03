import { ArrowDownRight, Download, Upload, User } from 'lucide-react';
import { motion } from 'motion/react';
import { ChangeEvent, useRef, useState } from 'react';
import { HERO_HIGHLIGHTS, PROFILE_DATA } from '../data/portfolioData';

interface HeroSectionProps {
  onDownloadResume: () => void;
}

export function HeroSection({ onDownloadResume }: HeroSectionProps) {
  const [photoSrc, setPhotoSrc] = useState<string>(PROFILE_DATA.profileImage);
  const [photoError, setPhotoError] = useState(false);
  const [hasCustomPhoto, setHasCustomPhoto] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handlePhotoUpload = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        setPhotoSrc(reader.result);
        setPhotoError(false);
        setHasCustomPhoto(true);
      }
    };
    reader.readAsDataURL(file);
  };

  const scrollToProjects = () => {
    const el = document.getElementById('projects');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <section
      id="home"
      className="relative overflow-hidden pt-12 pb-16 sm:pt-16 sm:pb-24 lg:pt-20 lg:pb-24"
    >
      {/* Subtle dark navy and purple atmospheric gradient */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_75%_55%_at_70%_15%,rgba(124,58,237,0.18),transparent_65%),radial-gradient(ellipse_60%_50%_at_15%_80%,rgba(49,46,129,0.22),transparent_70%)]"
      />

      <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          {/* Left Column: Typographic Hierarchy & Primary CTA */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7 flex flex-col justify-center"
          >
            <p className="text-sm font-medium text-violet-300 tracking-wide mb-4">
              {PROFILE_DATA.headline} · {PROFILE_DATA.availability}
            </p>

            <h1 className="font-display text-[clamp(2.5rem,4.5vw,4rem)] font-bold tracking-tight leading-[1.08] text-white mb-5 max-w-2xl">
              {PROFILE_DATA.name}
            </h1>

            <p className="font-display text-xl sm:text-2xl font-medium text-slate-200 leading-snug mb-5 max-w-2xl">
              {PROFILE_DATA.tagline}
            </p>

            <p className="text-base text-slate-300 leading-relaxed max-w-xl mb-8">
              {PROFILE_DATA.introduction}
            </p>

            <div className="flex flex-wrap items-center gap-5">
              <button
                type="button"
                onClick={scrollToProjects}
                className="inline-flex items-center gap-2 px-6 py-3 min-h-[44px] rounded-lg bg-violet-600 hover:bg-violet-500 text-white text-sm font-semibold transition-all duration-200 hover:-translate-y-0.5 cursor-pointer whitespace-nowrap shrink-0"
              >
                <span>View Projects</span>
                <ArrowDownRight className="w-4 h-4" />
              </button>

              <button
                type="button"
                onClick={onDownloadResume}
                className="inline-flex items-center gap-2 px-5 py-3 min-h-[44px] rounded-lg border border-white/15 hover:border-violet-400/50 hover:bg-white/5 text-slate-200 hover:text-white text-sm font-medium transition-colors duration-200 cursor-pointer whitespace-nowrap shrink-0"
              >
                <Download className="w-4 h-4 text-violet-300" />
                <span>Download Resume</span>
              </button>
            </div>
          </motion.div>

          {/* Right Column: Profile Photo Placeholder */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5 flex"
          >
            <div className="relative w-full min-h-[340px] lg:min-h-[420px] lg:h-full rounded-2xl overflow-hidden border border-white/10 bg-[#0D1326] group">
              {!photoError ? (
                <img
                  src={photoSrc}
                  alt="Profile photo placeholder for the AI and Machine Learning engineering student"
                  referrerPolicy="no-referrer"
                  onError={() => setPhotoError(true)}
                  className="w-full h-full object-cover object-top transition-transform duration-300 group-hover:scale-[1.02]"
                />
              ) : (
                <div className="w-full h-full min-h-[340px] flex flex-col items-center justify-center bg-gradient-to-br from-[#0F172A] via-[#131B36] to-[#231547] p-8 text-center">
                  <div className="w-20 h-20 rounded-full border border-white/15 bg-white/5 flex items-center justify-center mb-4">
                    <User className="w-9 h-9 text-violet-300" />
                  </div>
                  <p className="font-display text-base font-semibold text-white">
                    Profile Photo Placeholder
                  </p>
                  <p className="text-xs text-slate-400 mt-1">
                    Upload a headshot to preview it here
                  </p>
                </div>
              )}

              {/* Measured bottom contrast scrim */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 bottom-0 h-36 bg-gradient-to-t from-[#060914]/95 via-[#060914]/55 to-transparent"
              />

              <div className="absolute inset-x-0 bottom-0 p-5 flex items-end justify-between gap-4">
                <div>
                  <p className="text-xs font-medium text-violet-300">
                    {hasCustomPhoto ? 'Custom Preview Loaded' : 'Profile Photo Placeholder'}
                  </p>
                  <p className="text-sm font-medium text-white mt-0.5">
                    {PROFILE_DATA.locationPlaceholder}
                  </p>
                </div>

                <input
                  ref={fileInputRef}
                  type="file"
                  accept="image/*"
                  onChange={handlePhotoUpload}
                  className="sr-only"
                  aria-label="Upload profile photo"
                />
                <button
                  type="button"
                  onClick={() => fileInputRef.current?.click()}
                  className="inline-flex items-center gap-1.5 px-3 py-2 min-h-[40px] rounded-lg bg-[#0D1326]/90 hover:bg-violet-600 border border-white/15 hover:border-violet-400 text-xs font-medium text-slate-100 transition-colors duration-200 cursor-pointer whitespace-nowrap shrink-0"
                >
                  <Upload className="w-3.5 h-3.5" />
                  <span>Replace Photo</span>
                </button>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Full-Width 4-Column Highlights Strip Below Split */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.14, ease: [0.16, 1, 0.3, 1] }}
          className="mt-14 pt-8 border-t border-white/10 grid grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8"
        >
          {HERO_HIGHLIGHTS.map((item) => (
            <div key={item.label}>
              <p className="text-xs font-medium text-slate-400 mb-1.5">{item.label}</p>
              <p className="font-display text-base sm:text-lg font-semibold text-white tabular-nums">
                {item.value}
              </p>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

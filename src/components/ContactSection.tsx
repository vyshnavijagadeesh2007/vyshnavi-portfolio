import { Check, Copy, ExternalLink, Github, Linkedin, Mail, Pencil, RotateCcw, Send } from 'lucide-react';
import { motion } from 'motion/react';
import { FormEvent, useState } from 'react';
import { PROFILE_DATA } from '../data/portfolioData';
import type { ContactLinksState } from '../utils/generateResumePdf';

interface ContactSectionProps {
  contactLinks: ContactLinksState;
  onUpdateContactLinks: (next: ContactLinksState) => void;
}

function normalizeUrl(raw: string): string {
  const trimmed = raw.trim();
  if (!trimmed) return '#';
  if (/^https?:\/\//i.test(trimmed)) return trimmed;
  return `https://${trimmed}`;
}

function formatHandle(raw: string): string {
  return raw.trim().replace(/^https?:\/\//i, '');
}

export function ContactSection({ contactLinks, onUpdateContactLinks }: ContactSectionProps) {
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [editingLinks, setEditingLinks] = useState(false);
  const [draftEmail, setDraftEmail] = useState(contactLinks.email);
  const [draftGithub, setDraftGithub] = useState(contactLinks.githubUrl);
  const [draftLinkedin, setDraftLinkedin] = useState(contactLinks.linkedinUrl);

  const [senderName, setSenderName] = useState('');
  const [senderEmail, setSenderEmail] = useState('');
  const [message, setMessage] = useState('');
  const [submittedNote, setSubmittedNote] = useState<string | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(contactLinks.email);
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2500);
    } catch {
      setCopiedEmail(false);
    }
  };

  const handleOpenEdit = () => {
    setDraftEmail(contactLinks.email);
    setDraftGithub(contactLinks.githubUrl);
    setDraftLinkedin(contactLinks.linkedinUrl);
    setEditingLinks(true);
  };

  const handleSavePlaceholders = (e: FormEvent) => {
    e.preventDefault();
    const nextEmail = draftEmail.trim() || PROFILE_DATA.email;
    const nextGithubUrl = normalizeUrl(draftGithub || PROFILE_DATA.githubUrl);
    const nextLinkedinUrl = normalizeUrl(draftLinkedin || PROFILE_DATA.linkedinUrl);

    onUpdateContactLinks({
      email: nextEmail,
      githubUrl: nextGithubUrl,
      githubHandle: formatHandle(nextGithubUrl),
      linkedinUrl: nextLinkedinUrl,
      linkedinHandle: formatHandle(nextLinkedinUrl),
    });
    setEditingLinks(false);
  };

  const handleResetPlaceholders = () => {
    const defaults: ContactLinksState = {
      email: PROFILE_DATA.email,
      githubUrl: PROFILE_DATA.githubUrl,
      githubHandle: PROFILE_DATA.githubHandle,
      linkedinUrl: PROFILE_DATA.linkedinUrl,
      linkedinHandle: PROFILE_DATA.linkedinHandle,
    };
    onUpdateContactLinks(defaults);
    setDraftEmail(defaults.email);
    setDraftGithub(defaults.githubUrl);
    setDraftLinkedin(defaults.linkedinUrl);
    setEditingLinks(false);
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);
    setSubmittedNote(null);

    if (!senderName.trim() || !senderEmail.trim() || !message.trim()) {
      setErrorMsg('Please complete your name, email address, and message before sending.');
      return;
    }

    const subject = encodeURIComponent(`Portfolio Inquiry from ${senderName.trim()}`);
    const body = encodeURIComponent(
      `From: ${senderName.trim()} (${senderEmail.trim()})\n\n${message.trim()}`
    );
    window.location.href = `mailto:${contactLinks.email}?subject=${subject}&body=${body}`;
    setSubmittedNote(
      'Your email client has been prepared with this message. You can also copy the email address directly.'
    );
    setSenderName('');
    setSenderEmail('');
    setMessage('');
  };

  return (
    <section id="contact" className="py-16 sm:py-24 border-t border-white/10">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 'some' }}
          transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
          className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12"
        >
          {/* Left Column: Direct Links */}
          <div className="lg:col-span-5 space-y-6">
            <div className="flex items-end justify-between gap-4">
              <div>
                <p className="text-sm font-medium text-violet-300 mb-2">06. Contact</p>
                <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-white">
                  Get in Touch
                </h2>
              </div>

              {!editingLinks && (
                <button
                  type="button"
                  onClick={handleOpenEdit}
                  className="inline-flex items-center gap-1.5 px-3 py-2 min-h-[38px] rounded-lg border border-white/10 hover:border-violet-400/40 bg-[#0D1326] text-xs font-medium text-slate-300 hover:text-white transition-colors cursor-pointer whitespace-nowrap shrink-0"
                >
                  <Pencil className="w-3.5 h-3.5 text-violet-300" />
                  <span>Edit Links</span>
                </button>
              )}
            </div>

            <p className="text-base text-slate-300 leading-relaxed">
              Interested in collaborating on machine learning projects, internships, or software
              development? Reach out using the placeholder links below or customize them anytime.
            </p>

            {editingLinks ? (
              <form
                onSubmit={handleSavePlaceholders}
                className="rounded-xl border border-violet-400/30 bg-[#0D1326] p-5 space-y-4"
              >
                <div>
                  <label
                    htmlFor="edit-email-placeholder"
                    className="block text-xs font-medium text-slate-300 mb-1.5"
                  >
                    Email Address
                  </label>
                  <input
                    id="edit-email-placeholder"
                    type="email"
                    value={draftEmail}
                    onChange={(e) => setDraftEmail(e.target.value)}
                    placeholder="your.email@example.com"
                    className="w-full px-3.5 py-2.5 rounded-lg bg-[#070B19] border border-white/10 text-sm text-white focus:border-violet-400 focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="edit-github-placeholder"
                    className="block text-xs font-medium text-slate-300 mb-1.5"
                  >
                    GitHub URL
                  </label>
                  <input
                    id="edit-github-placeholder"
                    type="url"
                    value={draftGithub}
                    onChange={(e) => setDraftGithub(e.target.value)}
                    placeholder="https://github.com/your-username"
                    className="w-full px-3.5 py-2.5 rounded-lg bg-[#070B19] border border-white/10 text-sm text-white focus:border-violet-400 focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="edit-linkedin-placeholder"
                    className="block text-xs font-medium text-slate-300 mb-1.5"
                  >
                    LinkedIn URL
                  </label>
                  <input
                    id="edit-linkedin-placeholder"
                    type="url"
                    value={draftLinkedin}
                    onChange={(e) => setDraftLinkedin(e.target.value)}
                    placeholder="https://linkedin.com/in/your-profile"
                    className="w-full px-3.5 py-2.5 rounded-lg bg-[#070B19] border border-white/10 text-sm text-white focus:border-violet-400 focus:outline-none"
                  />
                </div>

                <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
                  <button
                    type="button"
                    onClick={handleResetPlaceholders}
                    className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs font-medium text-slate-400 hover:text-white transition-colors cursor-pointer"
                  >
                    <RotateCcw className="w-3.5 h-3.5" />
                    <span>Reset</span>
                  </button>

                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => setEditingLinks(false)}
                      className="px-3.5 py-2 rounded-lg bg-white/5 hover:bg-white/10 text-xs font-medium text-slate-200 transition-colors cursor-pointer"
                    >
                      Cancel
                    </button>
                    <button
                      type="submit"
                      className="px-4 py-2 rounded-lg bg-violet-600 hover:bg-violet-500 text-xs font-semibold text-white transition-colors cursor-pointer"
                    >
                      Save Links
                    </button>
                  </div>
                </div>
              </form>
            ) : (
              <div className="space-y-3 pt-2">
                {/* Email Link + Copy */}
                <div className="rounded-xl border border-white/10 bg-[#0D1326] p-4 flex items-center justify-between gap-3 hover:border-violet-400/35 transition-colors">
                  <a
                    href={`mailto:${contactLinks.email}`}
                    className="flex items-center gap-3.5 min-w-0 group"
                  >
                    <div className="w-10 h-10 rounded-lg bg-violet-500/15 border border-violet-400/25 flex items-center justify-center shrink-0">
                      <Mail className="w-4 h-4 text-violet-300" />
                    </div>
                    <div className="min-w-0">
                      <p className="text-xs text-slate-400">Email (Editable Placeholder)</p>
                      <p className="text-sm font-medium text-white group-hover:text-violet-300 transition-colors truncate">
                        {contactLinks.email}
                      </p>
                    </div>
                  </a>

                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    aria-label="Copy email address"
                    className="inline-flex items-center gap-1.5 px-3 py-2 min-h-[38px] rounded-lg bg-white/5 hover:bg-white/10 text-xs font-medium text-slate-200 transition-colors cursor-pointer shrink-0"
                  >
                    {copiedEmail ? (
                      <>
                        <Check className="w-3.5 h-3.5 text-violet-300" />
                        <span>Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5" />
                        <span>Copy</span>
                      </>
                    )}
                  </button>
                </div>

                {/* GitHub Link */}
                <a
                  href={contactLinks.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-xl border border-white/10 bg-[#0D1326] p-4 flex items-center justify-between gap-3 hover:border-violet-400/35 transition-colors group"
                >
                  <div className="flex items-center gap-3.5 min-w-0">
                    <div className="w-10 h-10 rounded-lg bg-violet-500/15 border border-violet-400/25 flex items-center justify-center shrink-0">
                      <Github className="w-4 h-4 text-violet-300" />
                    </div>
                    <div className="min-w-0">
                      <p className="text-xs text-slate-400">GitHub (Editable Placeholder)</p>
                      <p className="text-sm font-medium text-white group-hover:text-violet-300 transition-colors truncate">
                        {contactLinks.githubHandle}
                      </p>
                    </div>
                  </div>
                  <ExternalLink className="w-4 h-4 text-slate-400 group-hover:text-violet-300 transition-colors shrink-0" />
                </a>

                {/* LinkedIn Link */}
                <a
                  href={contactLinks.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-xl border border-white/10 bg-[#0D1326] p-4 flex items-center justify-between gap-3 hover:border-violet-400/35 transition-colors group"
                >
                  <div className="flex items-center gap-3.5 min-w-0">
                    <div className="w-10 h-10 rounded-lg bg-violet-500/15 border border-violet-400/25 flex items-center justify-center shrink-0">
                      <Linkedin className="w-4 h-4 text-violet-300" />
                    </div>
                    <div className="min-w-0">
                      <p className="text-xs text-slate-400">LinkedIn (Editable Placeholder)</p>
                      <p className="text-sm font-medium text-white group-hover:text-violet-300 transition-colors truncate">
                        {contactLinks.linkedinHandle}
                      </p>
                    </div>
                  </div>
                  <ExternalLink className="w-4 h-4 text-slate-400 group-hover:text-violet-300 transition-colors shrink-0" />
                </a>
              </div>
            )}
          </div>

          {/* Right Column: Message Form */}
          <div className="lg:col-span-7">
            <form
              onSubmit={handleSubmit}
              noValidate
              className="rounded-2xl border border-white/10 bg-[#0D1326] p-6 sm:p-8 space-y-5"
            >
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block text-xs font-medium text-slate-300 mb-2"
                  >
                    Your Name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    value={senderName}
                    onChange={(e) => setSenderName(e.target.value)}
                    placeholder="Recruiter or colleague name"
                    className="w-full px-4 py-3 rounded-lg bg-[#070B19] border border-white/10 text-sm text-white placeholder:text-slate-500 focus:border-violet-400 focus:outline-none transition-colors"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="block text-xs font-medium text-slate-300 mb-2"
                  >
                    Email Address
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    value={senderEmail}
                    onChange={(e) => setSenderEmail(e.target.value)}
                    placeholder="name@company.com"
                    className="w-full px-4 py-3 rounded-lg bg-[#070B19] border border-white/10 text-sm text-white placeholder:text-slate-500 focus:border-violet-400 focus:outline-none transition-colors"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="block text-xs font-medium text-slate-300 mb-2"
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  rows={4}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Share details about an internship opportunity, project collaboration, or technical inquiry..."
                  className="w-full px-4 py-3 rounded-lg bg-[#070B19] border border-white/10 text-sm text-white placeholder:text-slate-500 focus:border-violet-400 focus:outline-none transition-colors resize-y"
                />
              </div>

              {errorMsg && (
                <p role="alert" className="text-xs font-medium text-rose-300">
                  {errorMsg}
                </p>
              )}

              {submittedNote && (
                <p role="status" className="text-xs font-medium text-violet-300">
                  {submittedNote}
                </p>
              )}

              <div className="flex flex-wrap items-center justify-between gap-4 pt-1">
                <p className="text-xs text-slate-400">
                  Opens your default email application addressed to {contactLinks.email}
                </p>

                <button
                  type="submit"
                  className="inline-flex items-center gap-2 px-5 py-3 min-h-[44px] rounded-lg bg-violet-600 hover:bg-violet-500 text-white text-sm font-semibold transition-colors duration-200 cursor-pointer whitespace-nowrap shrink-0"
                >
                  <Send className="w-4 h-4" />
                  <span>Send Message</span>
                </button>
              </div>
            </form>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

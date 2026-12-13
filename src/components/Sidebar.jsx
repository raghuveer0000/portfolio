import { useState } from 'react';
import {
  Check,
  Copy,
  ExternalLink,
  Github,
  GraduationCap,
  Linkedin,
  Mail,
  MapPin,
  Phone,
  Radio,
  Sparkles,
} from 'lucide-react';

const quickSections = [
  { label: '01. Overview', href: '#overview' },
  { label: '02. Experience', href: '#experience' },
  { label: '03. Projects', href: '#projects' },
  { label: '04. Skills & DSA', href: '#skills' },
  { label: '05. Education', href: '#education' },
  { label: '06. Contact', href: '#contact' },
];

export default function Sidebar({ personal }) {
  const [copied, setCopied] = useState(null);

  const handleCopy = async (key, value) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopied(key);
      setTimeout(() => setCopied(null), 2000);
    } catch {
      setCopied(null);
    }
  };

  return (
    <aside className="lg:sticky lg:top-20 lg:max-h-[calc(100vh-5.5rem)] lg:self-start lg:overflow-y-auto">
      <div className="overflow-hidden rounded-3xl border border-[#C6B89E]/60 bg-[#FCFBF8] shadow-xl shadow-[#263A2E]/5 dark:border-[#71866A]/35 dark:bg-[#1B2A21] dark:shadow-none">
        {/* Top Natural Sage + Forest + Sand Accent Strip */}
        <div className="h-2 w-full bg-gradient-to-r from-[#263A2E] via-[#71866A] to-[#C6B89E]" />

        <div className="p-5 sm:p-6">
          {/* Left-Top Photo + Identity */}
          <div className="flex flex-col items-start">
            <div className="relative">
              <div className="h-28 w-28 overflow-hidden rounded-2xl border-2 border-[#71866A] bg-[#263A2E] shadow-md shadow-[#263A2E]/15 sm:h-32 sm:w-32">
                <img
                  src={personal.photoUrl}
                  alt={personal.name}
                  className="h-full w-full object-cover object-[62%_18%]"
                />
              </div>
              <span
                title="Available for Opportunities"
                className="absolute -bottom-1.5 -right-1.5 flex items-center gap-1 rounded-full border border-[#C6B89E] bg-[#F5F5EF] px-2.5 py-0.5 font-mono text-[10px] font-semibold text-[#263A2E] shadow-sm dark:border-[#71866A] dark:bg-[#16221B] dark:text-[#F5F5EF]"
              >
                <span className="h-2 w-2 rounded-full bg-[#71866A] animate-pulse" />
                OPEN
              </span>
            </div>

            <h1 className="mt-4 font-display text-2xl font-bold tracking-tight text-[#263A2E] dark:text-[#F5F5EF]">
              {personal.name}
            </h1>
            <p className="mt-0.5 text-sm font-semibold text-[#71866A] dark:text-[#C6B89E]">
              {personal.role}
            </p>

            {/* Upskilling Badge */}
            <div className="mt-2.5 inline-flex items-center gap-1.5 rounded-lg border border-[#C6B89E]/70 bg-[#C6B89E]/20 px-2.5 py-1 text-xs font-medium text-[#263A2E] dark:border-[#71866A]/45 dark:bg-[#71866A]/20 dark:text-[#F5F5EF]">
              <Sparkles className="h-3.5 w-3.5 shrink-0 text-[#71866A] dark:text-[#C6B89E]" />
              <span>{personal.upskilling}</span>
            </div>
          </div>

          {/* Personal Details List */}
          <div className="mt-4 space-y-2.5 border-t border-[#C6B89E]/45 pt-4 text-xs dark:border-[#71866A]/30">
            <div className="flex items-start gap-2.5 text-[#263A2E]/85 dark:text-[#F5F5EF]/85">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#71866A] dark:text-[#C6B89E]" />
              <span>{personal.location}</span>
            </div>

            <div className="flex items-start gap-2.5 text-[#263A2E]/85 dark:text-[#F5F5EF]/85">
              <GraduationCap className="mt-0.5 h-4 w-4 shrink-0 text-[#71866A] dark:text-[#C6B89E]" />
              <span>{personal.graduation}</span>
            </div>

            <div className="flex items-center justify-between gap-2 text-[#263A2E]/85 dark:text-[#F5F5EF]/85">
              <a
                href={`mailto:${personal.email}`}
                className="flex min-w-0 items-center gap-2.5 truncate hover:text-[#71866A] dark:hover:text-[#C6B89E]"
              >
                <Mail className="h-4 w-4 shrink-0 text-[#71866A] dark:text-[#C6B89E]" />
                <span className="truncate">{personal.email}</span>
              </a>
              <button
                type="button"
                onClick={() => handleCopy('email', personal.email)}
                aria-label="Copy email"
                className="shrink-0 rounded-md border border-[#C6B89E]/60 p-1 text-[#263A2E]/70 hover:border-[#71866A] hover:text-[#263A2E] dark:border-[#71866A]/40 dark:text-[#C6B89E]"
              >
                {copied === 'email' ? (
                  <Check className="h-3.5 w-3.5 text-[#71866A]" />
                ) : (
                  <Copy className="h-3.5 w-3.5" />
                )}
              </button>
            </div>

            <div className="flex items-center justify-between gap-2 text-[#263A2E]/85 dark:text-[#F5F5EF]/85">
              <a
                href={`tel:${personal.phone.replace(/\s+/g, '')}`}
                className="flex items-center gap-2.5 hover:text-[#71866A] dark:hover:text-[#C6B89E]"
              >
                <Phone className="h-4 w-4 shrink-0 text-[#71866A] dark:text-[#C6B89E]" />
                <span>{personal.phone}</span>
              </a>
              <button
                type="button"
                onClick={() => handleCopy('phone', personal.phone)}
                aria-label="Copy phone"
                className="shrink-0 rounded-md border border-[#C6B89E]/60 p-1 text-[#263A2E]/70 hover:border-[#71866A] hover:text-[#263A2E] dark:border-[#71866A]/40 dark:text-[#C6B89E]"
              >
                {copied === 'phone' ? (
                  <Check className="h-3.5 w-3.5 text-[#71866A]" />
                ) : (
                  <Copy className="h-3.5 w-3.5" />
                )}
              </button>
            </div>
          </div>

          {/* Primary Action Links */}
          <div className="mt-4 space-y-2 border-t border-[#C6B89E]/45 pt-4 dark:border-[#71866A]/30">
            <a
              href={personal.featuredLiveUrl}
              target="_blank"
              rel="noreferrer"
              className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#263A2E] px-4 py-2.5 text-xs font-semibold text-[#F5F5EF] shadow-sm transition hover:bg-[#1D2D23] dark:bg-[#71866A] dark:hover:bg-[#61765B]"
            >
              <Radio className="h-3.5 w-3.5 animate-pulse text-[#C6B89E]" />
              <span>Live Churn Prediction App</span>
              <ExternalLink className="h-3.5 w-3.5" />
            </a>

            <div className="grid grid-cols-2 gap-2">
              <a
                href={personal.linkedinUrl}
                target="_blank"
                rel="noreferrer"
                className="flex items-center justify-center gap-1.5 rounded-xl border border-[#C6B89E]/70 bg-[#F5F5EF] px-3 py-2 text-xs font-semibold text-[#263A2E] transition hover:border-[#71866A] hover:bg-[#71866A]/10 dark:border-[#71866A]/40 dark:bg-[#16221B] dark:text-[#F5F5EF] dark:hover:border-[#C6B89E]"
              >
                <Linkedin className="h-3.5 w-3.5 text-[#71866A] dark:text-[#C6B89E]" />
                LinkedIn
              </a>
              <a
                href={personal.githubUrl}
                target="_blank"
                rel="noreferrer"
                className="flex items-center justify-center gap-1.5 rounded-xl border border-[#C6B89E]/70 bg-[#F5F5EF] px-3 py-2 text-xs font-semibold text-[#263A2E] transition hover:border-[#71866A] hover:bg-[#71866A]/10 dark:border-[#71866A]/40 dark:bg-[#16221B] dark:text-[#F5F5EF] dark:hover:border-[#C6B89E]"
              >
                <Github className="h-3.5 w-3.5 text-[#71866A] dark:text-[#C6B89E]" />
                GitHub
              </a>
            </div>
          </div>

          {/* Section Index */}
          <nav
            aria-label="Portfolio sections"
            className="mt-4 hidden border-t border-[#C6B89E]/45 pt-3.5 dark:border-[#71866A]/30 lg:block"
          >
            <p className="mb-2 font-mono text-[10px] font-semibold uppercase tracking-widest text-[#71866A] dark:text-[#C6B89E]">
              Quick Navigation
            </p>
            <ul className="grid grid-cols-2 gap-1">
              {quickSections.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    className="block rounded-lg px-2 py-1.5 font-mono text-[11px] text-[#263A2E]/80 transition hover:bg-[#71866A]/15 hover:text-[#263A2E] dark:text-[#F5F5EF]/80 dark:hover:bg-[#71866A]/25 dark:hover:text-[#F5F5EF]"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </div>
    </aside>
  );
}

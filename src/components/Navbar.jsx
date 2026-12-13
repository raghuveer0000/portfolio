import { useState } from 'react';
import { Moon, Sun, Menu, X, Linkedin, Github, Radio } from 'lucide-react';

const navLinks = [
  { label: 'Overview', href: '#overview' },
  { label: 'Experience', href: '#experience' },
  { label: 'Projects', href: '#projects' },
  { label: 'Skills', href: '#skills' },
  { label: 'Education', href: '#education' },
  { label: 'Contact', href: '#contact' },
];

export default function Navbar({ darkMode, onToggleTheme, personal }) {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-[#C6B89E]/50 bg-[#F5F5EF]/90 backdrop-blur-md transition-colors dark:border-[#71866A]/30 dark:bg-[#16221B]/90">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6">
        <a
          href="#top"
          className="flex items-center gap-2.5 text-sm font-semibold tracking-tight text-[#263A2E] dark:text-[#F5F5EF]"
        >
          <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#263A2E] font-mono text-xs font-bold text-[#F5F5EF] shadow-sm dark:bg-[#71866A]">
            {personal.initials}
          </span>
          <div className="leading-tight">
            <span className="font-display text-sm font-bold sm:text-base">{personal.name}</span>
            <span className="hidden font-mono text-[11px] font-medium text-[#71866A] dark:text-[#C6B89E] sm:block">
              AI Engineer &amp; Automation
            </span>
          </div>
        </a>

        <div className="flex items-center gap-2">
          <a
            href={personal.featuredLiveUrl}
            target="_blank"
            rel="noreferrer"
            className="hidden items-center gap-1.5 rounded-lg border border-[#71866A]/40 bg-[#71866A]/15 px-3 py-1.5 text-xs font-semibold text-[#263A2E] transition hover:bg-[#71866A]/25 dark:border-[#71866A]/50 dark:bg-[#71866A]/25 dark:text-[#F5F5EF] dark:hover:bg-[#71866A]/40 sm:inline-flex"
          >
            <Radio className="h-3.5 w-3.5 animate-pulse text-[#71866A] dark:text-[#C6B89E]" />
            Live Churn AI
          </a>

          <a
            href={personal.linkedinUrl}
            target="_blank"
            rel="noreferrer"
            aria-label="LinkedIn Profile"
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[#C6B89E]/60 bg-[#FCFBF8] text-[#263A2E] transition hover:border-[#71866A] hover:text-[#71866A] dark:border-[#71866A]/35 dark:bg-[#1E2E24] dark:text-[#F5F5EF] dark:hover:text-[#C6B89E]"
          >
            <Linkedin className="h-4 w-4" />
          </a>

          <a
            href={personal.githubUrl}
            target="_blank"
            rel="noreferrer"
            aria-label="GitHub Profile"
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[#C6B89E]/60 bg-[#FCFBF8] text-[#263A2E] transition hover:border-[#71866A] hover:text-[#71866A] dark:border-[#71866A]/35 dark:bg-[#1E2E24] dark:text-[#F5F5EF] dark:hover:text-[#C6B89E]"
          >
            <Github className="h-4 w-4" />
          </a>

          <button
            type="button"
            onClick={onToggleTheme}
            title={darkMode ? 'Switch to Sage & Cream Theme' : 'Switch to Forest Night Theme'}
            aria-label={darkMode ? 'Switch to light mode' : 'Switch to dark mode'}
            className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-[#C6B89E]/60 bg-[#FCFBF8] px-2.5 text-xs font-medium text-[#263A2E] transition hover:border-[#71866A] dark:border-[#71866A]/35 dark:bg-[#1E2E24] dark:text-[#F5F5EF]"
          >
            {darkMode ? (
              <>
                <Sun className="h-3.5 w-3.5 text-[#C6B89E]" />
                <span className="hidden sm:inline">Cream</span>
              </>
            ) : (
              <>
                <Moon className="h-3.5 w-3.5 text-[#263A2E]" />
                <span className="hidden sm:inline">Forest</span>
              </>
            )}
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label="Toggle navigation menu"
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[#C6B89E]/60 text-[#263A2E] dark:border-[#71866A]/35 dark:text-[#F5F5EF] lg:hidden"
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="border-t border-[#C6B89E]/50 bg-[#F5F5EF] px-4 py-3 dark:border-[#71866A]/30 dark:bg-[#16221B] lg:hidden">
          <nav className="flex flex-col gap-1" aria-label="Mobile Navigation">
            {navLinks.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="rounded-lg px-3 py-2 text-sm font-medium text-[#263A2E] hover:bg-[#71866A]/15 dark:text-[#F5F5EF] dark:hover:bg-[#71866A]/25"
              >
                {item.label}
              </a>
            ))}
          </nav>
        </div>
      )}
    </header>
  );
}

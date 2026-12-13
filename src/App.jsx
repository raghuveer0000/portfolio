import { useEffect, useMemo, useRef, useState } from 'react';
import {
  AlertCircle,
  ArrowRight,
  Award,
  Bot,
  BrainCircuit,
  Briefcase,
  CheckCircle2,
  Code2,
  Cpu,
  Database,
  ExternalLink,
  FolderGit2,
  Github,
  GraduationCap,
  Layers,
  Loader2,
  Radio,
  Send,
  Terminal,
} from 'lucide-react';
import Navbar from './components/Navbar';
import Sidebar from './components/Sidebar';
import ProjectModal from './components/ProjectModal';
import { portfolioData } from './data/portfolio';

const PROJECT_CATEGORIES = ['All', 'AI / ML', 'Full-Stack'];
const SKILL_GROUPS = ['All', 'AI & ML', 'Core & Web', 'Data & Tools'];

function Reveal({ children, className = '', delay = 0 }) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return undefined;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.08 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      style={{ transitionDelay: `${delay}ms` }}
      className={`transition-all duration-600 ease-out ${
        visible ? 'translate-y-0 opacity-100' : 'translate-y-3 opacity-0'
      } ${className}`}
    >
      {children}
    </div>
  );
}

function SectionHeading({ eyebrow, title, subtitle }) {
  return (
    <div className="mb-6">
      <span className="inline-flex items-center rounded-md border border-[#71866A]/35 bg-[#71866A]/12 px-2.5 py-0.5 font-mono text-[11px] font-semibold uppercase tracking-widest text-[#263A2E] dark:border-[#C6B89E]/35 dark:bg-[#71866A]/25 dark:text-[#F5F5EF]">
        {eyebrow}
      </span>
      <h2 className="mt-2.5 font-display text-2xl font-bold tracking-tight text-[#263A2E] dark:text-[#F5F5EF] sm:text-[1.75rem]">
        {title}
      </h2>
      {subtitle && (
        <p className="mt-1.5 text-sm leading-relaxed text-[#263A2E]/75 dark:text-[#F5F5EF]/75">
          {subtitle}
        </p>
      )}
    </div>
  );
}

const pillarIcons = [BrainCircuit, Bot, Database];

export default function App() {
  // Default to Sage Green + Cream + Forest Green Natural Editorial Theme
  const [darkMode, setDarkMode] = useState(false);
  const [activeCategory, setActiveCategory] = useState('All');
  const [activeSkillGroup, setActiveSkillGroup] = useState('All');
  const [selectedProject, setSelectedProject] = useState(null);
  const [contactForm, setContactForm] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
    honey: '',
  });
  const [formStatus, setFormStatus] = useState('idle');
  const [formNotice, setFormNotice] = useState('');

  useEffect(() => {
    const root = document.documentElement;
    if (darkMode) {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
  }, [darkMode]);

  const filteredProjects = useMemo(() => {
    if (activeCategory === 'All') return portfolioData.projects;
    return portfolioData.projects.filter((project) => project.category === activeCategory);
  }, [activeCategory]);

  const filteredSkills = useMemo(() => {
    if (activeSkillGroup === 'All') return portfolioData.skills;
    return portfolioData.skills.filter((skill) => skill.group === activeSkillGroup);
  }, [activeSkillGroup]);

  const totalDsaSolved = portfolioData.codingProfiles.reduce((sum, p) => sum + p.solved, 0);

  const buildMailtoHref = () => {
    const subject = encodeURIComponent(
      contactForm.subject.trim() || `Portfolio Inquiry from ${contactForm.name || 'Visitor'}`
    );
    const body = encodeURIComponent(
      `Name: ${contactForm.name}\nEmail: ${contactForm.email}\n\n${contactForm.message}`
    );
    return `mailto:${portfolioData.personal.email}?subject=${subject}&body=${body}`;
  };

  const handleContactSubmit = async (event) => {
    event.preventDefault();
    if (contactForm.honey) return;

    setFormStatus('sending');
    setFormNotice('');

    const subjectLine =
      contactForm.subject.trim() || `Portfolio Inquiry from ${contactForm.name.trim()}`;

    try {
      const response = await fetch(portfolioData.personal.contactFormEndpoint, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          name: contactForm.name.trim(),
          email: contactForm.email.trim(),
          _subject: subjectLine,
          message: contactForm.message.trim(),
          _template: 'table',
          _captcha: 'false',
          _honey: contactForm.honey,
        }),
      });

      const data = await response.json().catch(() => ({}));
      const isSuccess = response.ok && (data.success === true || data.success === 'true');

      if (isSuccess) {
        setFormStatus('success');
        setFormNotice(
          `Message sent directly to ${portfolioData.personal.email}. Thank you for reaching out!`
        );
        setContactForm({ name: '', email: '', subject: '', message: '', honey: '' });
      } else if (
        typeof data.message === 'string' &&
        data.message.toLowerCase().includes('activat')
      ) {
        setFormStatus('activation');
        setFormNotice(
          `First-time setup: FormSubmit sent an activation email to ${portfolioData.personal.email}. Click that link once to receive all future messages directly.`
        );
      } else {
        setFormStatus('error');
        setFormNotice(
          data.message || 'Could not deliver automatically right now. You can use the direct email link instead.'
        );
      }
    } catch {
      setFormStatus('error');
      setFormNotice(
        'Network error while sending automatically. Please use the direct email button below.'
      );
    }
  };

  return (
    <div
      id="top"
      className="min-h-screen bg-[#F5F5EF] text-[#263A2E] transition-colors duration-200 dark:bg-[#16221B] dark:text-[#F5F5EF]"
    >
      <Navbar
        darkMode={darkMode}
        onToggleTheme={() => setDarkMode((prev) => !prev)}
        personal={portfolioData.personal}
      />

      {/* Subtle Sage Grid & Ambient Sand Glow */}
      <div className="relative">
        <div className="bg-grid-sage pointer-events-none fixed inset-0 opacity-65" />
        <div className="pointer-events-none fixed -top-28 right-0 h-96 w-96 rounded-full bg-[#71866A]/15 blur-3xl dark:bg-[#71866A]/20" />
        <div className="pointer-events-none fixed bottom-0 left-1/3 h-80 w-80 rounded-full bg-[#C6B89E]/25 blur-3xl dark:bg-[#C6B89E]/10" />

        <div className="relative mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:py-10">
          <div className="grid gap-8 lg:grid-cols-12">
            {/* LEFT SIDEBAR: Top-Left Photo + Personal Details */}
            <div className="lg:col-span-4 xl:col-span-4">
              <Sidebar personal={portfolioData.personal} />
            </div>

            {/* RIGHT CONTENT: Natural Editorial Showcase */}
            <main className="space-y-12 lg:col-span-8 xl:col-span-8">
              {/* 01. Overview & KPI Metrics */}
              <section
                id="overview"
                className="scroll-mt-20 rounded-3xl border border-[#C6B89E]/60 bg-[#FCFBF8] p-6 shadow-sm shadow-[#263A2E]/5 dark:border-[#71866A]/35 dark:bg-[#1B2A21] sm:p-8"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-[#71866A]/35 bg-[#71866A]/12 px-3 py-1 font-mono text-[11px] font-semibold uppercase tracking-wider text-[#263A2E] dark:border-[#C6B89E]/35 dark:bg-[#71866A]/25 dark:text-[#F5F5EF]">
                    <Layers className="h-3.5 w-3.5 text-[#71866A] dark:text-[#C6B89E]" />
                    Executive Overview
                  </span>
                  <span className="font-mono text-xs text-[#71866A] dark:text-[#C6B89E]">
                    B.Tech CSE (AI &amp; ML) · 2027
                  </span>
                </div>

                <h2 className="mt-4 font-display text-2xl font-bold tracking-tight text-[#263A2E] dark:text-[#F5F5EF] sm:text-3xl">
                  {portfolioData.personal.headline}
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-[#263A2E]/80 dark:text-[#F5F5EF]/80 sm:text-base">
                  {portfolioData.personal.tagline}
                </p>

                {/* 4 KPI Visual Meters */}
                <div className="mt-7 grid grid-cols-2 gap-3.5 sm:grid-cols-4">
                  {portfolioData.highlights.map((item) => (
                    <div
                      key={item.label}
                      className="rounded-2xl border border-[#C6B89E]/55 bg-[#F5F5EF]/85 p-3.5 transition hover:border-[#71866A] dark:border-[#71866A]/30 dark:bg-[#16221B]"
                    >
                      <div className="flex items-baseline justify-between gap-1">
                        <span className="font-display text-2xl font-bold text-[#263A2E] dark:text-[#F5F5EF]">
                          {item.value}
                        </span>
                        <span className="font-mono text-[11px] font-semibold text-[#71866A] dark:text-[#C6B89E]">
                          {item.unit}
                        </span>
                      </div>
                      <p className="mt-1 text-xs font-semibold text-[#263A2E] dark:text-[#F5F5EF]">
                        {item.label}
                      </p>
                      <p className="mt-0.5 text-[11px] leading-snug text-[#263A2E]/70 dark:text-[#F5F5EF]/70">
                        {item.detail}
                      </p>
                      <div className="mt-2.5 h-1.5 w-full overflow-hidden rounded-full bg-[#C6B89E]/45 dark:bg-[#263A2E]">
                        <div
                          className="animate-bar-fill h-full rounded-full bg-gradient-to-r from-[#263A2E] via-[#71866A] to-[#C6B89E]"
                          style={{ width: `${item.percent}%` }}
                        />
                      </div>
                    </div>
                  ))}
                </div>

                {/* 3 Recruiter Pillars */}
                <div className="mt-7 grid gap-4 md:grid-cols-3">
                  {portfolioData.recruiterPillars.map((pillar, idx) => {
                    const Icon = pillarIcons[idx] || Layers;
                    return (
                      <div
                        key={pillar.title}
                        className="flex flex-col justify-between rounded-2xl border border-[#C6B89E]/55 bg-[#F5F5EF]/75 p-4 transition hover:border-[#71866A] dark:border-[#71866A]/30 dark:bg-[#16221B]/90"
                      >
                        <div>
                          <div className="flex items-center justify-between gap-2">
                            <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-[#71866A]/18 text-[#263A2E] dark:bg-[#71866A]/30 dark:text-[#C6B89E]">
                              <Icon className="h-4 w-4" />
                            </span>
                            <span className="font-mono text-[10px] font-semibold text-[#71866A] dark:text-[#C6B89E]">
                              {pillar.metric}
                            </span>
                          </div>
                          <h3 className="mt-3 font-display text-sm font-bold text-[#263A2E] dark:text-[#F5F5EF]">
                            {pillar.title}
                          </h3>
                          <p className="mt-1.5 text-xs leading-relaxed text-[#263A2E]/75 dark:text-[#F5F5EF]/75">
                            {pillar.summary}
                          </p>
                        </div>
                        <div className="mt-3 flex flex-wrap gap-1 border-t border-[#C6B89E]/45 pt-3 dark:border-[#71866A]/25">
                          {pillar.tags.map((tag) => (
                            <span
                              key={tag}
                              className="rounded bg-[#FCFBF8] px-1.5 py-0.5 font-mono text-[10px] font-medium text-[#263A2E] ring-1 ring-[#C6B89E]/60 dark:bg-[#1B2A21] dark:text-[#F5F5EF] dark:ring-[#71866A]/35"
                            >
                              {tag}
                            </span>
                          ))}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </section>

              {/* 02. Experience */}
              <section id="experience" className="scroll-mt-20">
                <Reveal>
                  <SectionHeading
                    eyebrow="02 · Experience"
                    title="Deep Learning Industry Internship"
                    subtitle="Hands-on neural architecture design, regularization, and training speed optimization."
                  />
                  {portfolioData.experience.map((exp) => (
                    <article
                      key={exp.id}
                      className="rounded-3xl border border-[#C6B89E]/60 bg-[#FCFBF8] p-6 shadow-sm transition hover:border-[#71866A] dark:border-[#71866A]/35 dark:bg-[#1B2A21] sm:p-7"
                    >
                      <div className="grid gap-6 md:grid-cols-12">
                        <div className="md:col-span-8">
                          <div className="flex flex-wrap items-center gap-2.5">
                            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#71866A]/15 px-3 py-1 font-mono text-xs font-semibold text-[#263A2E] dark:bg-[#71866A]/30 dark:text-[#F5F5EF]">
                              <Briefcase className="h-3.5 w-3.5 text-[#71866A] dark:text-[#C6B89E]" />
                              {exp.type}
                            </span>
                            <span className="font-mono text-xs text-[#263A2E]/65 dark:text-[#C6B89E]">
                              {exp.exactDate} · {exp.location}
                            </span>
                          </div>

                          <h3 className="mt-3 font-display text-xl font-bold text-[#263A2E] dark:text-[#F5F5EF]">
                            {exp.role}
                          </h3>
                          <p className="mt-0.5 text-sm font-semibold text-[#71866A] dark:text-[#C6B89E]">
                            {exp.organization}
                          </p>

                          <ul className="mt-4 space-y-2">
                            {exp.highlights.map((item) => (
                              <li
                                key={item}
                                className="flex items-start gap-2.5 text-sm leading-relaxed text-[#263A2E]/85 dark:text-[#F5F5EF]/85"
                              >
                                <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#71866A]" />
                                <span>{item}</span>
                              </li>
                            ))}
                          </ul>

                          <div className="mt-5 flex flex-wrap gap-1.5">
                            {exp.stack.map((tech) => (
                              <span
                                key={tech}
                                className="rounded-lg border border-[#C6B89E]/60 bg-[#F5F5EF] px-2.5 py-1 font-mono text-xs text-[#263A2E] dark:border-[#71866A]/35 dark:bg-[#16221B] dark:text-[#F5F5EF]"
                              >
                                {tech}
                              </span>
                            ))}
                          </div>
                        </div>

                        <div className="flex flex-col justify-center gap-4 rounded-2xl border border-[#C6B89E]/55 bg-[#F5F5EF] p-4 dark:border-[#71866A]/35 dark:bg-[#16221B] md:col-span-4">
                          <p className="font-mono text-[11px] font-semibold uppercase tracking-wider text-[#71866A] dark:text-[#C6B89E]">
                            Measured Outcomes
                          </p>
                          {exp.metrics.map((metric) => (
                            <div key={metric.label}>
                              <div className="flex items-baseline justify-between">
                                <span className="text-xs font-semibold text-[#263A2E] dark:text-[#F5F5EF]">
                                  {metric.label}
                                </span>
                                <span className="font-display text-xl font-bold text-[#263A2E] dark:text-[#C6B89E]">
                                  {metric.value}
                                </span>
                              </div>
                              <div className="mt-1.5 h-2 w-full overflow-hidden rounded-full bg-[#C6B89E]/45 dark:bg-[#263A2E]">
                                <div
                                  className="animate-bar-fill h-full rounded-full bg-gradient-to-r from-[#263A2E] to-[#71866A]"
                                  style={{ width: `${metric.percent}%` }}
                                />
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    </article>
                  ))}
                </Reveal>
              </section>

              {/* 03. Featured Projects */}
              <section id="projects" className="scroll-mt-20">
                <Reveal>
                  <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
                    <SectionHeading
                      eyebrow="03 · Selected Projects"
                      title="Visual Architecture & Live Systems"
                      subtitle="Step-by-step data & API pipelines designed for clarity and live inspection."
                    />

                    <div className="mb-6 inline-flex rounded-xl border border-[#C6B89E]/60 bg-[#FCFBF8] p-1 dark:border-[#71866A]/35 dark:bg-[#1B2A21]">
                      {PROJECT_CATEGORIES.map((category) => {
                        const active = activeCategory === category;
                        return (
                          <button
                            key={category}
                            type="button"
                            onClick={() => setActiveCategory(category)}
                            className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition ${
                              active
                                ? 'bg-[#263A2E] text-[#F5F5EF] dark:bg-[#71866A]'
                                : 'text-[#263A2E]/75 hover:text-[#263A2E] dark:text-[#F5F5EF]/75 dark:hover:text-[#F5F5EF]'
                            }`}
                          >
                            {category}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <div className="grid gap-6 md:grid-cols-2">
                    {filteredProjects.map((project) => (
                      <article
                        key={project.id}
                        className="group flex h-full flex-col justify-between rounded-3xl border border-[#C6B89E]/60 bg-[#FCFBF8] p-6 shadow-sm transition hover:-translate-y-0.5 hover:border-[#71866A] dark:border-[#71866A]/35 dark:bg-[#1B2A21]"
                      >
                        <div>
                          <div className="flex flex-wrap items-center justify-between gap-2">
                            <div className="flex items-center gap-2">
                              <span className="inline-flex items-center gap-1 rounded-full bg-[#71866A]/15 px-2.5 py-0.5 font-mono text-xs font-semibold text-[#263A2E] dark:bg-[#71866A]/30 dark:text-[#F5F5EF]">
                                <FolderGit2 className="h-3 w-3 text-[#71866A] dark:text-[#C6B89E]" />
                                {project.category}
                              </span>
                              <span className="font-mono text-xs text-[#263A2E]/65 dark:text-[#C6B89E]">
                                {project.date}
                              </span>
                            </div>

                            {project.liveUrl ? (
                              <span className="inline-flex items-center gap-1 rounded-full border border-[#71866A]/45 bg-[#71866A]/15 px-2.5 py-0.5 font-mono text-[11px] font-semibold text-[#263A2E] dark:bg-[#71866A]/25 dark:text-[#F5F5EF]">
                                <Radio className="h-3 w-3 animate-pulse text-[#71866A] dark:text-[#C6B89E]" />
                                Live App
                              </span>
                            ) : (
                              <span className="rounded-full bg-[#C6B89E]/25 px-2.5 py-0.5 font-mono text-[11px] font-semibold text-[#263A2E] dark:bg-[#16221B] dark:text-[#C6B89E]">
                                {project.featuredMetric}
                              </span>
                            )}
                          </div>

                          <h3 className="mt-4 font-display text-lg font-bold text-[#263A2E] transition-colors group-hover:text-[#71866A] dark:text-[#F5F5EF] dark:group-hover:text-[#C6B89E] sm:text-xl">
                            {project.title}
                          </h3>
                          <p className="mt-1 text-xs font-medium text-[#71866A] dark:text-[#C6B89E]">
                            {project.subtitle}
                          </p>
                          <p className="mt-3 text-sm leading-relaxed text-[#263A2E]/80 dark:text-[#F5F5EF]/80">
                            {project.summary}
                          </p>

                          {project.pipeline && (
                            <div className="mt-4 rounded-2xl border border-[#C6B89E]/55 bg-[#F5F5EF] p-3 dark:border-[#71866A]/35 dark:bg-[#16221B]">
                              <p className="mb-2 font-mono text-[10px] font-semibold uppercase tracking-wider text-[#71866A] dark:text-[#C6B89E]">
                                Architecture Flow
                              </p>
                              <div className="grid grid-cols-2 gap-2">
                                {project.pipeline.map((node) => (
                                  <div
                                    key={node.step}
                                    className="rounded-xl border border-[#C6B89E]/60 bg-[#FCFBF8] p-2 dark:border-[#71866A]/35 dark:bg-[#1B2A21]"
                                  >
                                    <p className="font-mono text-[10px] font-bold text-[#71866A] dark:text-[#C6B89E]">
                                      {node.step}
                                    </p>
                                    <p className="mt-0.5 text-[11px] font-medium leading-tight text-[#263A2E] dark:text-[#F5F5EF]">
                                      {node.detail}
                                    </p>
                                  </div>
                                ))}
                              </div>
                            </div>
                          )}
                        </div>

                        <div className="mt-5 border-t border-[#C6B89E]/45 pt-4 dark:border-[#71866A]/25">
                          <div className="flex flex-wrap gap-1.5">
                            {project.stack.slice(0, 6).map((tech) => (
                              <span
                                key={tech}
                                className="rounded bg-[#F5F5EF] px-2 py-0.5 font-mono text-[11px] text-[#263A2E] ring-1 ring-[#C6B89E]/50 dark:bg-[#16221B] dark:text-[#F5F5EF] dark:ring-[#71866A]/35"
                              >
                                {tech}
                              </span>
                            ))}
                            {project.stack.length > 6 && (
                              <span className="rounded bg-[#F5F5EF] px-2 py-0.5 font-mono text-[11px] text-[#71866A] ring-1 ring-[#C6B89E]/50 dark:bg-[#16221B] dark:text-[#C6B89E]">
                                +{project.stack.length - 6} more
                              </span>
                            )}
                          </div>

                          <div className="mt-4 flex flex-wrap items-center justify-between gap-2">
                            <div className="flex flex-wrap items-center gap-2">
                              {project.liveUrl && (
                                <a
                                  href={project.liveUrl}
                                  target="_blank"
                                  rel="noreferrer"
                                  className="inline-flex items-center gap-1.5 rounded-xl bg-[#263A2E] px-3 py-1.5 text-xs font-semibold text-[#F5F5EF] transition hover:bg-[#1B2B22] dark:bg-[#71866A] dark:hover:bg-[#5F7358]"
                                >
                                  Live Streamlit App
                                  <ExternalLink className="h-3.5 w-3.5" />
                                </a>
                              )}
                              <button
                                type="button"
                                onClick={() => setSelectedProject(project)}
                                className="inline-flex items-center gap-1.5 rounded-xl border border-[#71866A]/40 bg-[#71866A]/12 px-3 py-1.5 text-xs font-semibold text-[#263A2E] transition hover:bg-[#71866A]/22 dark:bg-[#71866A]/25 dark:text-[#F5F5EF]"
                              >
                                Explore Details
                                <ArrowRight className="h-3.5 w-3.5" />
                              </button>
                            </div>

                            <a
                              href={project.repoUrl}
                              target="_blank"
                              rel="noreferrer"
                              className="inline-flex items-center gap-1 text-xs font-semibold text-[#263A2E]/75 hover:text-[#71866A] dark:text-[#C6B89E]"
                            >
                              <Github className="h-3.5 w-3.5" />
                              GitHub
                            </a>
                          </div>
                        </div>
                      </article>
                    ))}
                  </div>
                </Reveal>
              </section>

              {/* 04. Skills & Coding Profiles */}
              <section id="skills" className="scroll-mt-20">
                <Reveal>
                  <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
                    <SectionHeading
                      eyebrow="04 · Technical Matrix"
                      title="Skills & Algorithmic Practice"
                      subtitle="Filter by stack area and inspect verified DSA problem-solving consistency."
                    />

                    <div className="mb-6 inline-flex flex-wrap rounded-xl border border-[#C6B89E]/60 bg-[#FCFBF8] p-1 dark:border-[#71866A]/35 dark:bg-[#1B2A21]">
                      {SKILL_GROUPS.map((group) => {
                        const active = activeSkillGroup === group;
                        return (
                          <button
                            key={group}
                            type="button"
                            onClick={() => setActiveSkillGroup(group)}
                            className={`rounded-lg px-2.5 py-1.5 text-xs font-semibold transition ${
                              active
                                ? 'bg-[#263A2E] text-[#F5F5EF] dark:bg-[#71866A]'
                                : 'text-[#263A2E]/75 hover:text-[#263A2E] dark:text-[#F5F5EF]/75 dark:hover:text-[#F5F5EF]'
                            }`}
                          >
                            {group}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                    {filteredSkills.map((group) => (
                      <div
                        key={group.category}
                        className="rounded-2xl border border-[#C6B89E]/60 bg-[#FCFBF8] p-5 transition hover:border-[#71866A] dark:border-[#71866A]/35 dark:bg-[#1B2A21]"
                      >
                        <div className="flex items-center gap-2.5">
                          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#71866A]/18 text-[#263A2E] dark:bg-[#71866A]/30 dark:text-[#C6B89E]">
                            <Cpu className="h-4 w-4" />
                          </div>
                          <div>
                            <h3 className="font-display text-sm font-bold text-[#263A2E] dark:text-[#F5F5EF]">
                              {group.category}
                            </h3>
                            <p className="text-[11px] text-[#263A2E]/65 dark:text-[#C6B89E]">
                              {group.description}
                            </p>
                          </div>
                        </div>

                        <div className="mt-3.5 flex flex-wrap gap-1.5">
                          {group.items.map((skill) => (
                            <span
                              key={skill}
                              className="rounded-md border border-[#C6B89E]/60 bg-[#F5F5EF] px-2 py-0.5 font-mono text-[11px] font-medium text-[#263A2E] dark:border-[#71866A]/35 dark:bg-[#16221B] dark:text-[#F5F5EF]"
                            >
                              {skill}
                            </span>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* DSA Breakdown Card */}
                  <div className="mt-6 rounded-3xl border border-[#C6B89E]/60 bg-[#FCFBF8] p-6 dark:border-[#71866A]/35 dark:bg-[#1B2A21]">
                    <div className="flex flex-col justify-between gap-4 border-b border-[#C6B89E]/45 pb-4 dark:border-[#71866A]/30 sm:flex-row sm:items-center">
                      <div>
                        <p className="font-mono text-[11px] font-semibold uppercase tracking-wider text-[#71866A] dark:text-[#C6B89E]">
                          Problem Solving Volume
                        </p>
                        <h3 className="mt-0.5 font-display text-lg font-bold text-[#263A2E] dark:text-[#F5F5EF]">
                          {totalDsaSolved}+ Algorithmic Problems Solved
                        </h3>
                      </div>

                      <div className="w-full sm:w-64">
                        <div className="mb-1 flex justify-between font-mono text-[11px] text-[#263A2E]/75 dark:text-[#C6B89E]">
                          <span>LeetCode (61%)</span>
                          <span>GFG (39%)</span>
                        </div>
                        <div className="flex h-2 w-full overflow-hidden rounded-full bg-[#C6B89E]/40 dark:bg-[#263A2E]">
                          <div className="h-full bg-[#263A2E] dark:bg-[#71866A]" style={{ width: '61%' }} />
                          <div className="h-full bg-[#71866A] dark:bg-[#C6B89E]" style={{ width: '39%' }} />
                        </div>
                      </div>
                    </div>

                    <div className="mt-5 grid gap-4 sm:grid-cols-2">
                      {portfolioData.codingProfiles.map((profile) => (
                        <a
                          key={profile.platform}
                          href={profile.url}
                          target="_blank"
                          rel="noreferrer"
                          className="group flex items-center justify-between rounded-2xl border border-[#C6B89E]/55 bg-[#F5F5EF] p-4 transition hover:border-[#71866A] dark:border-[#71866A]/35 dark:bg-[#16221B]"
                        >
                          <div className="flex items-center gap-3">
                            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#71866A]/18 text-[#263A2E] dark:bg-[#71866A]/30 dark:text-[#C6B89E]">
                              <Terminal className="h-4 w-4" />
                            </div>
                            <div>
                              <div className="flex items-center gap-1.5">
                                <h4 className="font-display text-base font-bold text-[#263A2E] dark:text-[#F5F5EF]">
                                  {profile.platform}
                                </h4>
                                <ExternalLink className="h-3.5 w-3.5 text-[#71866A] group-hover:text-[#263A2E] dark:group-hover:text-[#C6B89E]" />
                              </div>
                              <p className="text-[11px] text-[#263A2E]/70 dark:text-[#F5F5EF]/70">
                                {profile.focus}
                              </p>
                            </div>
                          </div>

                          <div className="text-right">
                            <span className="font-display text-xl font-bold text-[#263A2E] dark:text-[#C6B89E]">
                              {profile.solvedDisplay}
                            </span>
                            <p className="font-mono text-[10px] uppercase text-[#71866A] dark:text-[#F5F5EF]/70">
                              Solved
                            </p>
                          </div>
                        </a>
                      ))}
                    </div>
                  </div>
                </Reveal>
              </section>

              {/* 05. Education & Certifications */}
              <section id="education" className="scroll-mt-20">
                <Reveal>
                  <SectionHeading
                    eyebrow="05 · Credentials"
                    title="Education & Verified Certifications"
                    subtitle="Academic track in CSE (AI & ML) alongside IBM, Microsoft & LinkedIn, and Databricks Generative AI credentials."
                  />

                  <div className="grid gap-6 md:grid-cols-12">
                    <div className="md:col-span-7">
                      <h3 className="mb-3 flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-wider text-[#71866A] dark:text-[#C6B89E]">
                        <GraduationCap className="h-4 w-4 text-[#71866A] dark:text-[#C6B89E]" />
                        Academic Timeline
                      </h3>
                      <div className="relative space-y-3.5 border-l-2 border-[#71866A]/40 pl-4">
                        {portfolioData.education.map((edu) => (
                          <div
                            key={edu.institution}
                            className="relative rounded-2xl border border-[#C6B89E]/60 bg-[#FCFBF8] p-4 dark:border-[#71866A]/35 dark:bg-[#1B2A21]"
                          >
                            <span className="absolute -left-[23px] top-5 h-2.5 w-2.5 rounded-full bg-[#263A2E] ring-4 ring-[#F5F5EF] dark:bg-[#C6B89E] dark:ring-[#16221B]" />
                            <div className="flex flex-wrap items-start justify-between gap-2">
                              <div>
                                <h4 className="font-display text-sm font-bold text-[#263A2E] dark:text-[#F5F5EF] sm:text-base">
                                  {edu.institution}
                                </h4>
                                <p className="text-xs text-[#263A2E]/70 dark:text-[#F5F5EF]/70">
                                  {edu.affiliation} · {edu.location}
                                </p>
                              </div>
                              <span className="rounded-full border border-[#71866A]/40 bg-[#71866A]/15 px-2.5 py-0.5 font-mono text-[11px] font-semibold text-[#263A2E] dark:bg-[#71866A]/30 dark:text-[#F5F5EF]">
                                {edu.badge}
                              </span>
                            </div>
                            <p className="mt-2 text-xs font-semibold text-[#263A2E] dark:text-[#F5F5EF]">
                              {edu.degree}
                            </p>
                            <p className="mt-1 font-mono text-[11px] text-[#71866A] dark:text-[#C6B89E]">
                              {edu.period} · {edu.detail}
                            </p>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="space-y-3.5 md:col-span-5">
                      <h3 className="flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-wider text-[#71866A] dark:text-[#C6B89E]">
                        <Award className="h-4 w-4 text-[#71866A] dark:text-[#C6B89E]" />
                        Certifications
                      </h3>
                      {portfolioData.certifications.map((cert) => (
                        <div
                          key={cert.title}
                          className="rounded-2xl border border-[#C6B89E]/60 bg-[#FCFBF8] p-4 transition hover:border-[#71866A] dark:border-[#71866A]/35 dark:bg-[#1B2A21]"
                        >
                          <div className="flex items-center justify-between gap-2">
                            <span className="rounded bg-[#C6B89E]/25 px-2 py-0.5 font-mono text-[10px] font-semibold text-[#263A2E] dark:bg-[#71866A]/30 dark:text-[#F5F5EF]">
                              {cert.tag}
                            </span>
                            <span className="font-mono text-[11px] text-[#71866A] dark:text-[#C6B89E]">
                              {cert.date}
                            </span>
                          </div>
                          <h4 className="mt-2 font-display text-sm font-bold text-[#263A2E] dark:text-[#F5F5EF]">
                            {cert.title}
                          </h4>
                          <p className="mt-0.5 text-xs text-[#263A2E]/75 dark:text-[#F5F5EF]/75">
                            Issued by {cert.issuer}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>
                </Reveal>
              </section>

              {/* 06. Contact Form */}
              <section id="contact" className="scroll-mt-20">
                <Reveal>
                  <SectionHeading
                    eyebrow="06 · Direct Message"
                    title="Send a Message"
                    subtitle="Messages submit directly to my inbox—no email app popup needed. Personal details are also pinned in the left panel."
                  />

                  <form
                    onSubmit={handleContactSubmit}
                    className="rounded-3xl border border-[#C6B89E]/60 bg-[#FCFBF8] p-6 shadow-sm dark:border-[#71866A]/35 dark:bg-[#1B2A21]"
                  >
                    {/* Honeypot anti-spam field */}
                    <input
                      type="text"
                      name="_honey"
                      tabIndex={-1}
                      autoComplete="off"
                      value={contactForm.honey}
                      onChange={(e) => setContactForm({ ...contactForm, honey: e.target.value })}
                      className="hidden"
                      aria-hidden="true"
                    />

                    <div className="grid gap-4 sm:grid-cols-2">
                      <div>
                        <label
                          htmlFor="contact-name"
                          className="block text-xs font-semibold text-[#263A2E] dark:text-[#F5F5EF]"
                        >
                          Your Name
                        </label>
                        <input
                          id="contact-name"
                          type="text"
                          required
                          value={contactForm.name}
                          onChange={(e) => setContactForm({ ...contactForm, name: e.target.value })}
                          placeholder="Recruiter or Hiring Manager"
                          className="mt-1.5 w-full rounded-xl border border-[#C6B89E]/70 bg-[#F5F5EF] px-3.5 py-2.5 text-sm text-[#263A2E] outline-none focus:border-[#71866A] dark:border-[#71866A]/40 dark:bg-[#16221B] dark:text-[#F5F5EF]"
                        />
                      </div>
                      <div>
                        <label
                          htmlFor="contact-email"
                          className="block text-xs font-semibold text-[#263A2E] dark:text-[#F5F5EF]"
                        >
                          Your Email
                        </label>
                        <input
                          id="contact-email"
                          type="email"
                          required
                          value={contactForm.email}
                          onChange={(e) => setContactForm({ ...contactForm, email: e.target.value })}
                          placeholder="you@company.com"
                          className="mt-1.5 w-full rounded-xl border border-[#C6B89E]/70 bg-[#F5F5EF] px-3.5 py-2.5 text-sm text-[#263A2E] outline-none focus:border-[#71866A] dark:border-[#71866A]/40 dark:bg-[#16221B] dark:text-[#F5F5EF]"
                        />
                      </div>
                    </div>

                    <div className="mt-4">
                      <label
                        htmlFor="contact-subject"
                        className="block text-xs font-semibold text-[#263A2E] dark:text-[#F5F5EF]"
                      >
                        Subject
                      </label>
                      <input
                        id="contact-subject"
                        type="text"
                        value={contactForm.subject}
                        onChange={(e) => setContactForm({ ...contactForm, subject: e.target.value })}
                        placeholder="AI Engineering / Software Role"
                        className="mt-1.5 w-full rounded-xl border border-[#C6B89E]/70 bg-[#F5F5EF] px-3.5 py-2.5 text-sm text-[#263A2E] outline-none focus:border-[#71866A] dark:border-[#71866A]/40 dark:bg-[#16221B] dark:text-[#F5F5EF]"
                      />
                    </div>

                    <div className="mt-4">
                      <label
                        htmlFor="contact-message"
                        className="block text-xs font-semibold text-[#263A2E] dark:text-[#F5F5EF]"
                      >
                        Message
                      </label>
                      <textarea
                        id="contact-message"
                        rows={3}
                        required
                        value={contactForm.message}
                        onChange={(e) => setContactForm({ ...contactForm, message: e.target.value })}
                        placeholder="Write your message here..."
                        className="mt-1.5 w-full rounded-xl border border-[#C6B89E]/70 bg-[#F5F5EF] px-3.5 py-2.5 text-sm text-[#263A2E] outline-none focus:border-[#71866A] dark:border-[#71866A]/40 dark:bg-[#16221B] dark:text-[#F5F5EF]"
                      />
                    </div>

                    <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
                      <button
                        type="submit"
                        disabled={formStatus === 'sending'}
                        className="inline-flex items-center gap-2 rounded-xl bg-[#263A2E] px-5 py-2.5 text-sm font-semibold text-[#F5F5EF] shadow-sm transition hover:bg-[#1B2B22] disabled:cursor-not-allowed disabled:opacity-65 dark:bg-[#71866A] dark:hover:bg-[#5F7358]"
                      >
                        {formStatus === 'sending' ? (
                          <>
                            <Loader2 className="h-4 w-4 animate-spin" />
                            Sending...
                          </>
                        ) : (
                          <>
                            <Send className="h-4 w-4" />
                            Send Message
                          </>
                        )}
                      </button>

                      <span className="font-mono text-[11px] text-[#71866A] dark:text-[#C6B89E]">
                        Direct delivery → {portfolioData.personal.email}
                      </span>
                    </div>

                    {formNotice && (
                      <div
                        role="status"
                        className={`mt-4 flex flex-wrap items-center justify-between gap-2 rounded-2xl border px-4 py-3 text-xs font-medium ${
                          formStatus === 'error'
                            ? 'border-amber-500/40 bg-amber-50 text-amber-900 dark:bg-amber-950/30 dark:text-amber-200'
                            : 'border-[#71866A]/40 bg-[#71866A]/15 text-[#263A2E] dark:bg-[#71866A]/25 dark:text-[#F5F5EF]'
                        }`}
                      >
                        <span className="flex items-center gap-2">
                          {formStatus === 'error' ? (
                            <AlertCircle className="h-4 w-4 shrink-0 text-amber-600 dark:text-amber-400" />
                          ) : (
                            <CheckCircle2 className="h-4 w-4 shrink-0 text-[#71866A] dark:text-[#C6B89E]" />
                          )}
                          <span>{formNotice}</span>
                        </span>

                        {formStatus === 'error' && (
                          <a
                            href={buildMailtoHref()}
                            className="inline-flex items-center gap-1 rounded-lg bg-[#263A2E] px-3 py-1 font-semibold text-[#F5F5EF] hover:bg-[#1B2B22] dark:bg-[#71866A]"
                          >
                            Open Email App
                            <ExternalLink className="h-3 w-3" />
                          </a>
                        )}
                      </div>
                    )}
                  </form>
                </Reveal>
              </section>
            </main>
          </div>
        </div>
      </div>

      <footer className="relative border-t border-[#C6B89E]/50 bg-[#FCFBF8] py-6 dark:border-[#71866A]/30 dark:bg-[#16221B]">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-3 px-4 text-xs text-[#263A2E]/75 dark:text-[#F5F5EF]/75 sm:flex-row sm:px-6">
          <p className="flex items-center gap-1.5">
            <Code2 className="h-3.5 w-3.5 text-[#71866A] dark:text-[#C6B89E]" />
            <span>
              <strong className="text-[#263A2E] dark:text-[#F5F5EF]">
                {portfolioData.personal.name}
              </strong>{' '}
              · Hyderabad, India
            </span>
          </p>
          <p className="font-mono">
            © {new Date().getFullYear()} {portfolioData.personal.githubHandle}
          </p>
        </div>
      </footer>

      <ProjectModal project={selectedProject} onClose={() => setSelectedProject(null)} />
    </div>
  );
}

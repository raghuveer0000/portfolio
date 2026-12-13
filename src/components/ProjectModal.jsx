import { useEffect } from 'react';
import { ArrowRight, ArrowUpRight, CheckCircle2, ExternalLink, Layers, X } from 'lucide-react';

export default function ProjectModal({ project, onClose }) {
  useEffect(() => {
    if (!project) return undefined;
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#263A2E]/65 p-4 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
      onClick={onClose}
    >
      <div
        className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-3xl border border-[#C6B89E]/70 bg-[#FCFBF8] p-6 shadow-2xl dark:border-[#71866A]/45 dark:bg-[#1B2A21] sm:p-8"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4">
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <span className="rounded-full border border-[#71866A]/40 bg-[#71866A]/15 px-2.5 py-0.5 font-mono text-xs font-semibold text-[#263A2E] dark:text-[#F5F5EF]">
                {project.category}
              </span>
              <span className="font-mono text-xs text-[#263A2E]/65 dark:text-[#C6B89E]">
                {project.date}
              </span>
              <span className="rounded-full bg-[#263A2E] px-2.5 py-0.5 font-mono text-xs font-semibold text-[#F5F5EF] dark:bg-[#71866A]">
                {project.featuredMetric}
              </span>
            </div>
            <h3
              id="project-modal-title"
              className="mt-3 font-display text-2xl font-bold text-[#263A2E] dark:text-[#F5F5EF]"
            >
              {project.title}
            </h3>
            <p className="mt-1 text-sm font-medium text-[#71866A] dark:text-[#C6B89E]">
              {project.subtitle}
            </p>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close project details"
            className="rounded-lg border border-[#C6B89E]/60 p-2 text-[#263A2E]/70 transition hover:bg-[#C6B89E]/20 hover:text-[#263A2E] dark:border-[#71866A]/40 dark:text-[#C6B89E] dark:hover:bg-[#71866A]/20"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <p className="mt-4 text-sm leading-relaxed text-[#263A2E]/85 dark:text-[#F5F5EF]/85">
          {project.summary}
        </p>

        {project.pipeline && (
          <div className="mt-6">
            <h4 className="text-xs font-semibold uppercase tracking-wider text-[#71866A] dark:text-[#C6B89E]">
              System Pipeline Flow
            </h4>
            <div className="mt-2.5 grid gap-2 sm:grid-cols-4">
              {project.pipeline.map((node, idx) => (
                <div
                  key={node.step}
                  className="relative rounded-xl border border-[#C6B89E]/60 bg-[#F5F5EF] p-3 dark:border-[#71866A]/35 dark:bg-[#16221B]"
                >
                  <p className="font-mono text-[11px] font-semibold text-[#71866A] dark:text-[#C6B89E]">
                    {node.step}
                  </p>
                  <p className="mt-1 text-xs font-medium text-[#263A2E] dark:text-[#F5F5EF]">
                    {node.detail}
                  </p>
                  {idx < project.pipeline.length - 1 && (
                    <ArrowRight className="hidden h-3.5 w-3.5 text-[#71866A] sm:absolute sm:-right-2.5 sm:top-1/2 sm:block sm:-translate-y-1/2" />
                  )}
                </div>
              ))}
            </div>
          </div>
        )}

        <div className="mt-6">
          <h4 className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#71866A] dark:text-[#C6B89E]">
            <CheckCircle2 className="h-3.5 w-3.5 text-[#71866A]" />
            Key Implementation Details
          </h4>
          <ul className="mt-3 space-y-2.5">
            {project.bullets.map((bullet) => (
              <li
                key={bullet}
                className="flex items-start gap-2.5 text-sm leading-relaxed text-[#263A2E]/85 dark:text-[#F5F5EF]/85"
              >
                <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#71866A]" />
                <span>{bullet}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-6 rounded-2xl border border-[#C6B89E]/55 bg-[#F5F5EF] p-4 dark:border-[#71866A]/35 dark:bg-[#16221B]">
          <h4 className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#71866A] dark:text-[#C6B89E]">
            <Layers className="h-3.5 w-3.5 text-[#71866A]" />
            Architecture Highlights
          </h4>
          <ul className="mt-2.5 space-y-2">
            {project.architectureNotes.map((note) => (
              <li key={note} className="text-xs leading-relaxed text-[#263A2E]/80 dark:text-[#F5F5EF]/80">
                • {note}
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-6">
          <h4 className="text-xs font-semibold uppercase tracking-wider text-[#71866A] dark:text-[#C6B89E]">
            Tools &amp; Stack
          </h4>
          <div className="mt-2.5 flex flex-wrap gap-2">
            {project.stack.map((tech) => (
              <span
                key={tech}
                className="rounded-lg border border-[#C6B89E]/60 bg-[#F5F5EF] px-2.5 py-1 font-mono text-xs text-[#263A2E] dark:border-[#71866A]/35 dark:bg-[#16221B] dark:text-[#F5F5EF]"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>

        <div className="mt-7 flex flex-wrap items-center justify-end gap-3 border-t border-[#C6B89E]/50 pt-5 dark:border-[#71866A]/30">
          <button
            type="button"
            onClick={onClose}
            className="rounded-xl border border-[#C6B89E]/70 px-4 py-2 text-sm font-medium text-[#263A2E] hover:bg-[#C6B89E]/20 dark:border-[#71866A]/45 dark:text-[#F5F5EF] dark:hover:bg-[#71866A]/20"
          >
            Close
          </button>
          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 rounded-xl bg-[#71866A] px-4 py-2 text-sm font-semibold text-[#F5F5EF] hover:bg-[#5E7258]"
            >
              Open Live Streamlit App
              <ExternalLink className="h-4 w-4" />
            </a>
          )}
          <a
            href={project.repoUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1.5 rounded-xl bg-[#263A2E] px-4 py-2 text-sm font-semibold text-[#F5F5EF] hover:bg-[#1D2D23] dark:bg-[#C6B89E] dark:text-[#263A2E]"
          >
            View on GitHub
            <ArrowUpRight className="h-4 w-4" />
          </a>
        </div>
      </div>
    </div>
  );
}

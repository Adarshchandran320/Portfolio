import React from 'react';
import { Link } from 'react-router-dom';
import Tag from '../common/Tag';
import Button from '../common/Button';
import { isRealData } from '../../utils/projects';

export default function ProjectCard({ project, isFlagship = false }) {
  const isCaseStudyLinkable = project.caseStudy !== false;
  const hasLiveUrl = isRealData(project.liveUrl) && Boolean(project.liveUrl);
  const hasGithubUrl = isRealData(project.githubUrl) && Boolean(project.githubUrl);
  const hasDate = isRealData(project.date) && Boolean(project.date);

  // Visual Mockup based on project slug
  const renderVisualMockup = () => {
    switch (project.slug) {
      case 'smart-tech-support-system':
        return (
          <div className="w-full rounded-xl bg-canvas border border-grid-line p-space-md flex flex-col justify-center">
            <div className="rounded-xl bg-surface border-1.5 border-ink shadow-sm overflow-hidden flex flex-col">
              {/* Window top bar */}
              <div className="px-space-md py-space-xs bg-surface-container flex items-center justify-between border-b border-ink">
                <div className="flex items-center gap-1.5">
                  <div className="w-2.5 h-2.5 rounded-full bg-ink" />
                  <div className="w-2.5 h-2.5 rounded-full bg-pill border border-ink" />
                  <div className="w-2.5 h-2.5 rounded-full bg-surface border border-ink" />
                </div>
                <span className="font-mono text-[11px] font-bold text-ink truncate">
                  support-copilot // RAG [Chroma: CONNECTED]
                </span>
                <span className="material-symbols-outlined text-accent text-[16px]">memory</span>
              </div>
              {/* Terminal content */}
              <div className="p-space-md flex flex-col gap-2 font-mono text-xs">
                <div className="p-2 rounded-lg bg-canvas border border-grid-line flex flex-col gap-0.5">
                  <div className="flex items-center justify-between text-muted text-[10px]">
                    <span className="text-accent font-bold">CLIENT #4829</span>
                    <span className="font-semibold text-ink">Priority High</span>
                  </div>
                  <p className="text-ink font-body text-xs">
                    "PostgreSQL connection timeout during batch embedding ingest."
                  </p>
                </div>
                <div className="rounded-lg bg-canvas border border-grid-line p-2 flex flex-col gap-1">
                  <div className="flex items-center justify-between text-[10px] text-accent font-bold">
                    <span>Top Vector Match (Similarity: 0.94)</span>
                    <span className="text-muted">#pg_pool_sizing.md</span>
                  </div>
                  <div className="h-1.5 w-full bg-grid-line rounded-full overflow-hidden">
                    <div className="h-full bg-accent w-[94%]" />
                  </div>
                </div>
                <div className="rounded-lg bg-surface p-2 flex flex-col gap-0.5 border-l-4 border-accent border-t border-r border-b border-grid-line">
                  <span className="text-accent font-bold text-[10px] flex items-center gap-1">
                    <span className="material-symbols-outlined text-[12px]">smart_toy</span>
                    Copilot Auto-Draft:
                  </span>
                  <p className="text-ink font-body text-xs">
                    "Verify max_connections inside pgbouncer.ini; recycle pool worker with 30s timeout."
                  </p>
                </div>
              </div>
            </div>
          </div>
        );

      case 'healthcare-management-solution':
        return (
          <div className="rounded-xl bg-canvas border border-grid-line p-space-md flex flex-col gap-2 shadow-inner">
            <div className="flex items-center justify-between text-muted font-mono text-[11px]">
              <span className="font-bold text-ink">OPD Roster • Cardiology</span>
              <span className="text-accent font-bold">98.4% Occupancy</span>
            </div>
            <div className="grid grid-cols-4 gap-1.5">
              <div className="bg-surface border border-grid-line p-1.5 rounded-lg text-center">
                <span className="block text-[9px] text-muted font-mono">09:00 AM</span>
                <span className="text-ink font-bold text-xs">Booked</span>
              </div>
              <div className="bg-surface border border-accent p-1.5 rounded-lg text-center">
                <span className="block text-[9px] text-muted font-mono">10:30 AM</span>
                <span className="text-accent font-bold text-xs">Open</span>
              </div>
              <div className="bg-surface border border-grid-line p-1.5 rounded-lg text-center">
                <span className="block text-[9px] text-muted font-mono">11:15 AM</span>
                <span className="text-ink font-bold text-xs">Booked</span>
              </div>
              <div className="bg-surface border border-accent p-1.5 rounded-lg text-center">
                <span className="block text-[9px] text-muted font-mono">02:00 PM</span>
                <span className="text-accent font-bold text-xs">Open</span>
              </div>
            </div>
          </div>
        );

      case 'real-estate-price-prediction':
        return (
          <div className="rounded-xl bg-canvas border border-grid-line p-space-md flex flex-col gap-2 shadow-inner">
            <div className="flex items-center justify-between font-mono text-[11px]">
              <span className="text-muted font-medium">Model: King County ML</span>
              <span className="text-accent font-bold">R²: 0.88 / Sub-100ms</span>
            </div>
            <div className="w-full h-12 flex items-end">
              <svg className="w-full h-full overflow-visible" preserveAspectRatio="none" viewBox="0 0 300 50">
                <path
                  className="text-ink"
                  d="M0 45 Q 60 40, 120 28 T 240 12 T 300 6"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                />
                <circle className="fill-ink" cx="120" cy="28" r="3.5" />
                <circle className="fill-accent" cx="240" cy="12" r="3.5" />
                <circle className="fill-accent" cx="300" cy="6" r="3.5" />
              </svg>
            </div>
          </div>
        );

      default:
        return null;
    }
  };

  const visualMockup = renderVisualMockup();

  if (isFlagship) {
    return (
      <article className="lg:col-span-12 rounded-2xl bg-surface border-1.5 border-ink overflow-hidden shadow-sm hover:shadow-xl hover:-translate-y-1 motion-reduce:hover:translate-y-0 transition-all duration-300 flex flex-col lg:flex-row">
        {/* Left Side: Meta & Content */}
        <div className={`p-space-lg md:p-space-xl flex flex-col justify-between ${visualMockup ? 'lg:w-1/2' : 'w-full'} gap-space-lg`}>
          <div className="flex flex-col gap-space-md">
            <div className="flex items-center justify-between gap-2">
              <Tag variant="default" size="sm">
                {project.tagline}
              </Tag>
              {hasDate && (
                <span className="font-mono text-xs text-muted">
                  {project.date}
                </span>
              )}
            </div>

            {isCaseStudyLinkable ? (
              <Link to={`/projects/${project.slug}`} className="group">
                <h3 className="font-headline text-2xl md:text-3xl text-ink font-extrabold tracking-tight group-hover:text-accent transition-colors">
                  {project.title}
                </h3>
              </Link>
            ) : (
              <h3 className="font-headline text-2xl md:text-3xl text-ink font-extrabold tracking-tight">
                {project.title}
              </h3>
            )}

            <p className="font-body text-sm sm:text-base text-muted leading-relaxed">
              {project.subtitle}
            </p>

            <div className="flex flex-wrap gap-1.5 pt-1">
              {project.stack.map((tech) => (
                <Tag key={tech} variant="default" size="sm">
                  {tech}
                </Tag>
              ))}
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex flex-wrap items-center gap-space-sm pt-space-md border-t border-grid-line">
            {isCaseStudyLinkable && (
              <Button
                to={`/projects/${project.slug}`}
                variant="primary"
                size="sm"
                icon={<span className="material-symbols-outlined text-[16px]">arrow_outward</span>}
              >
                View Case Study
              </Button>
            )}

            {hasLiveUrl && (
              <Button
                href={project.liveUrl}
                variant="secondary"
                size="sm"
                target="_blank"
                icon={<span className="material-symbols-outlined text-[16px]">terminal</span>}
              >
                Live Demo
              </Button>
            )}

            {hasGithubUrl && (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noreferrer noopener"
                aria-label={`${project.title} GitHub Repository`}
                className="w-8 h-8 rounded-full bg-pill border-1.5 border-ink text-ink hover:bg-ink hover:text-surface transition-all flex items-center justify-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
              >
                <span className="material-symbols-outlined text-[16px]">code</span>
              </a>
            )}
          </div>
        </div>

        {/* Right Side: Mockup Visual */}
        {visualMockup && (
          <div className="lg:w-1/2 bg-canvas border-t lg:border-t-0 lg:border-l border-grid-line p-space-md md:p-space-lg flex flex-col justify-center">
            {visualMockup}
          </div>
        )}
      </article>
    );
  }

  // Standard Card Layout
  return (
    <article className="rounded-2xl bg-surface border-1.5 border-ink p-space-lg md:p-space-xl flex flex-col justify-between gap-space-md hover:shadow-xl hover:-translate-y-1 motion-reduce:hover:translate-y-0 transition-all duration-300">
      <div className="flex flex-col gap-space-md">
        <div className="flex items-center justify-between gap-2">
          <Tag variant="default" size="sm">
            {project.tagline}
          </Tag>
          <div className="flex items-center gap-2">
            {hasDate && (
              <span className="font-mono text-xs text-muted">
                {project.date}
              </span>
            )}
            {isCaseStudyLinkable && (
              <Link
                to={`/projects/${project.slug}`}
                aria-label={`Open ${project.title} details`}
                className="w-7 h-7 rounded-full bg-pill border border-ink hover:bg-ink hover:text-surface flex items-center justify-center transition-colors text-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
              >
                <span className="material-symbols-outlined text-[16px]">arrow_outward</span>
              </Link>
            )}
          </div>
        </div>

        <div>
          {isCaseStudyLinkable ? (
            <Link to={`/projects/${project.slug}`} className="group">
              <h3 className="font-headline text-xl font-bold text-ink group-hover:text-accent transition-colors">
                {project.title}
              </h3>
            </Link>
          ) : (
            <h3 className="font-headline text-xl font-bold text-ink">
              {project.title}
            </h3>
          )}
          <p className="font-body text-xs sm:text-sm text-muted mt-1 leading-relaxed">
            {project.subtitle}
          </p>
        </div>

        {visualMockup}

        <div className="flex flex-wrap gap-1.5">
          {project.stack.map((tech) => (
            <Tag key={tech} variant="default" size="sm">
              {tech}
            </Tag>
          ))}
        </div>
      </div>

      {/* Card Footer Links */}
      <div className="flex items-center gap-space-md pt-space-xs border-t border-grid-line">
        {isCaseStudyLinkable && (
          <Link
            to={`/projects/${project.slug}`}
            className="font-body text-xs font-bold text-accent hover:text-ink transition-colors flex items-center gap-1"
          >
            <span>View Case Study</span>
            <span className="material-symbols-outlined text-[14px]">arrow_forward</span>
          </Link>
        )}

        {hasLiveUrl && (
          <a
            href={project.liveUrl}
            target="_blank"
            rel="noreferrer noopener"
            className="font-body text-xs font-semibold text-muted hover:text-ink transition-colors flex items-center gap-1"
          >
            <span className="material-symbols-outlined text-[14px]">open_in_new</span>
            <span>Live Demo</span>
          </a>
        )}

        {hasGithubUrl && (
          <a
            href={project.githubUrl}
            target="_blank"
            rel="noreferrer noopener"
            className="font-body text-xs font-semibold text-muted hover:text-ink transition-colors flex items-center gap-1"
          >
            <span className="material-symbols-outlined text-[14px]">code</span>
            <span>GitHub</span>
          </a>
        )}
      </div>
    </article>
  );
}

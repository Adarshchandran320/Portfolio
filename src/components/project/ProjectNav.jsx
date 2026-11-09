import React from 'react';
import { Link } from 'react-router-dom';

export default function ProjectNav({ prevProject, nextProject }) {
  if (!prevProject && !nextProject) return null;

  return (
    <nav aria-label="Case Study Navigation" className="py-space-2xl border-t border-grid-line">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-space-md">
        {prevProject ? (
          <Link
            to={`/projects/${prevProject.slug}`}
            className="rounded-2xl bg-surface border-1.5 border-ink p-space-lg md:p-space-xl hover:border-accent transition-all group shadow-sm flex flex-col justify-between gap-space-sm"
          >
            <span className="font-mono text-xs uppercase text-muted font-bold flex items-center gap-1.5 group-hover:text-accent transition-colors">
              <span className="material-symbols-outlined text-[16px]">arrow_back</span>
              <span>Previous Case Study</span>
            </span>
            <h4 className="font-headline text-lg sm:text-xl text-ink font-bold group-hover:text-accent transition-colors">
              {prevProject.title}
            </h4>
          </Link>
        ) : (
          <div className="hidden md:block" />
        )}

        {nextProject ? (
          <Link
            to={`/projects/${nextProject.slug}`}
            className="rounded-2xl bg-surface border-1.5 border-ink p-space-lg md:p-space-xl hover:border-accent transition-all group shadow-sm flex flex-col justify-between gap-space-sm text-left md:text-right"
          >
            <span className="font-mono text-xs uppercase text-muted font-bold flex items-center md:justify-end gap-1.5 group-hover:text-accent transition-colors">
              <span>Next Case Study</span>
              <span className="material-symbols-outlined text-[16px]">arrow_forward</span>
            </span>
            <h4 className="font-headline text-lg sm:text-xl text-ink font-bold group-hover:text-accent transition-colors">
              {nextProject.title}
            </h4>
          </Link>
        ) : (
          <div className="hidden md:block" />
        )}
      </div>

      <div className="mt-space-lg text-center">
        <Link
          to="/projects"
          className="inline-flex items-center gap-1.5 font-mono text-xs font-bold text-muted hover:text-accent transition-colors"
        >
          <span className="material-symbols-outlined text-[16px]">grid_view</span>
          <span>Return to All Projects</span>
        </Link>
      </div>
    </nav>
  );
}

import React from 'react';
import { profile } from '../../data/profile';
import { isRealData } from '../../utils/projects';

export default function EducationCard() {
  const education = profile.education;
  if (!education || !isRealData(education)) return null;

  return (
    <article className="p-space-lg md:p-space-xl rounded-2xl bg-surface border border-grid-line hover:border-ink shadow-sm transition-all flex flex-col gap-space-lg">
      <div className="flex flex-col gap-space-xs border-b border-grid-line pb-space-md">
        <span className="font-mono text-xs text-accent uppercase font-bold tracking-wider">
          {'// ACADEMIC FOUNDATION'}
        </span>
        <h3 className="font-headline text-xl sm:text-2xl font-extrabold text-ink">
          {education.degree}
        </h3>
        <div className="flex items-center justify-between text-sm text-muted mt-1">
          <span>{education.institution}</span>
          <span className="font-mono text-xs text-ink px-2.5 py-0.5 rounded-full bg-pill border border-ink/20 font-bold">
            {education.years}
          </span>
        </div>
      </div>

      <p className="font-body text-xs sm:text-sm text-muted leading-relaxed">
        Comprehensive academic curriculum spanning algorithmic problem-solving, database engineering, system design, and object-oriented software patterns.
      </p>

      {Array.isArray(education.focus) && education.focus.length > 0 && (
        <div className="flex flex-col gap-space-sm pt-space-xs">
          <span className="font-mono text-[11px] text-ink font-extrabold tracking-wider uppercase">
            Core Curriculum Focus
          </span>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-space-sm">
            {education.focus.map((item, idx) => (
              <div
                key={idx}
                className="p-space-md rounded-xl bg-canvas border border-grid-line flex flex-col gap-1 hover:border-ink transition-all"
              >
                <div className="flex items-center gap-1.5 text-accent">
                  <span className="material-symbols-outlined text-[18px]">
                    {idx === 0 ? 'account_tree' : idx === 1 ? 'database' : idx === 2 ? 'architecture' : 'code'}
                  </span>
                  <span className="font-headline text-xs sm:text-sm font-bold text-ink">
                    {item.topic}
                  </span>
                </div>
                <span className="font-mono text-xs text-muted">
                  {item.note}
                </span>
              </div>
            ))}
          </div>
        </div>
      )}
    </article>
  );
}

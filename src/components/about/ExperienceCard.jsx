import React from 'react';
import { profile } from '../../data/profile';
import { isRealData } from '../../utils/projects';
import Tag from '../common/Tag';

export default function ExperienceCard() {
  const internship = profile.internship;
  if (!internship || !isRealData(internship)) return null;

  return (
    <article className="p-space-lg md:p-space-xl rounded-2xl bg-surface border border-ink shadow-[4px_4px_0px_0px_#111111] flex flex-col gap-space-lg relative overflow-hidden group">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-space-sm border-b border-grid-line pb-space-md">
        <div className="flex flex-col gap-space-xs">
          <span className="font-mono text-xs text-accent uppercase font-bold tracking-wider">
            {'// ACTIVE EXPERIENCE'}
          </span>
          <h3 className="font-headline text-xl sm:text-2xl font-extrabold text-ink">
            {internship.role}
          </h3>
          <span className="font-body text-sm text-muted">
            {internship.organization} • {internship.location}
          </span>
        </div>

        {internship.duration && (
          <div className="self-start sm:self-auto px-3.5 py-1 rounded-full bg-pill border-1.5 border-ink text-ink font-mono text-xs font-bold shrink-0">
            {internship.duration}
          </div>
        )}
      </div>

      {Array.isArray(internship.highlights) && internship.highlights.length > 0 && (
        <div className="flex flex-col gap-space-sm">
          {internship.highlights.map((highlight, index) => (
            <div
              key={index}
              className="flex items-start gap-space-md p-space-md rounded-xl bg-canvas border border-grid-line"
            >
              <span className="material-symbols-outlined text-accent text-[20px] shrink-0 mt-0.5">
                check_circle
              </span>
              <p className="font-body text-xs sm:text-sm text-ink leading-relaxed">
                {highlight}
              </p>
            </div>
          ))}
        </div>
      )}

      <div className="flex flex-wrap gap-1.5 pt-space-xs">
        <Tag variant="default" size="sm">Python</Tag>
        <Tag variant="default" size="sm">Django DRF</Tag>
        <Tag variant="default" size="sm">React</Tag>
        <Tag variant="accent" size="sm">RAG Pipelines</Tag>
        <Tag variant="default" size="sm">Scikit-learn</Tag>
      </div>
    </article>
  );
}

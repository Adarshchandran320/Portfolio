import React, { useState } from 'react';
import BoundingBox from '../common/BoundingBox';
import { isRealData } from '../../utils/projects';

function ScreenItem({ screen, slug, index }) {
  const [imageError, setImageError] = useState(false);
  const imageSrc = `/projects/${slug}/${screen.image}`;

  return (
    <figure className="rounded-2xl bg-surface border-1.5 border-ink overflow-hidden shadow-sm flex flex-col">
      <div className="relative aspect-video bg-canvas border-b border-grid-line flex items-center justify-center overflow-hidden">
        {!imageError && screen.image ? (
          <img
            src={imageSrc}
            alt={screen.caption || screen.title || `Project screen ${index + 1}`}
            width="800"
            height="450"
            loading="lazy"
            decoding="async"
            onError={() => setImageError(true)}
            className="w-full h-full object-cover"
          />
        ) : (
          <BoundingBox className="p-space-lg w-full h-full flex flex-col items-center justify-center text-center bg-canvas">
            <span className="material-symbols-outlined text-4xl text-accent mb-2">
              terminal
            </span>
            <span className="font-mono text-xs font-bold text-ink uppercase tracking-wider">
              {screen.title || `Screen 0${index + 1}`}
            </span>
            <span className="font-mono text-[10px] text-muted mt-1 max-w-sm">
              PLACEHOLDER • Add image to /public/projects/{slug}/{screen.image || 'screen.png'}
            </span>
          </BoundingBox>
        )}
      </div>

      <figcaption className="p-space-md bg-surface flex flex-col gap-1">
        {screen.title && (
          <span className="font-headline text-sm font-bold text-ink">
            {screen.title}
          </span>
        )}
        <p className="font-body text-xs text-muted leading-relaxed">
          {screen.caption}
        </p>
      </figcaption>
    </figure>
  );
}

export default function ProjectScreens({ screens, slug }) {
  if (!isRealData(screens)) return null;

  return (
    <section className="py-space-2xl border-t border-grid-line">
      <div className="flex flex-col gap-1 mb-space-xl">
        <span className="font-mono text-xs uppercase text-accent font-bold tracking-widest">
          {'// 03 • INTERFACE & WORKFLOWS'}
        </span>
        <h2 className="font-headline text-3xl md:text-4xl text-ink font-extrabold tracking-tight">
          Visual Workspaces &amp; Application Interfaces
        </h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-space-lg">
        {screens.map((screen, idx) => (
          <ScreenItem
            key={idx}
            screen={screen}
            slug={slug}
            index={idx}
          />
        ))}
      </div>
    </section>
  );
}

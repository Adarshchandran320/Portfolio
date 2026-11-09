import React from 'react';
import Tag from '../common/Tag';
import { isRealData } from '../../utils/projects';

export default function ProjectArchitecture({ architecture }) {
  if (!isRealData(architecture)) return null;

  return (
    <section className="py-space-2xl border-t border-grid-line">
      <div className="flex flex-col gap-1 mb-space-xl">
        <span className="font-mono text-xs uppercase text-accent font-bold tracking-widest">
          {'// 02 • SYSTEM ARCHITECTURE'}
        </span>
        <h2 className="font-headline text-3xl md:text-4xl text-ink font-extrabold tracking-tight">
          System Decomposition &amp; Engine Architecture
        </h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-space-md">
        {architecture.map((pillar, idx) => (
          <div
            key={idx}
            className="rounded-2xl bg-surface border-1.5 border-ink p-space-xl flex flex-col justify-between shadow-sm hover:shadow-md transition-shadow"
          >
            <div>
              <div className="w-12 h-12 rounded-xl bg-canvas border border-ink text-ink flex items-center justify-center mb-space-md">
                <span className="material-symbols-outlined text-[24px]">
                  {pillar.icon || 'hub'}
                </span>
              </div>
              <span className="font-mono text-xs uppercase text-accent font-bold block mb-1">
                Engine 0{idx + 1}
              </span>
              <h3 className="font-headline text-xl text-ink font-bold mb-2">
                {pillar.title}
              </h3>
              <p className="font-body text-xs sm:text-sm text-muted leading-relaxed">
                {pillar.description}
              </p>
            </div>

            {Array.isArray(pillar.tags) && pillar.tags.length > 0 && (
              <div className="pt-space-md mt-space-md border-t border-grid-line flex flex-wrap gap-1.5">
                {pillar.tags.map((t) => (
                  <Tag key={t} variant="default" size="sm">
                    {t}
                  </Tag>
                ))}
              </div>
            )}
          </div>
        ))}
      </div>
    </section>
  );
}

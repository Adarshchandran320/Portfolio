import React from 'react';
import { visualWorks } from '../../data/visualWork';
import SectionHeading from '../common/SectionHeading';

export default function DesignSection() {
  return (
    <section className="w-full bg-canvas grid-bg py-space-2xl md:py-space-3xl border-b border-grid-line">
      <div className="max-w-[1360px] mx-auto px-margin-mobile md:px-margin flex flex-col gap-space-2xl">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-space-md">
          <SectionHeading
            kicker="// 03 • DESIGN & BRAND VERSATILITY"
            title="Visual & Poster Work"
            description="Engineers with strong design intuition build superior software. A curated collection of poster layouts, typographic explorations, and event branding created with Canva & Affinity."
          />
        </div>

        {/* 3-Column Poster Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-space-lg">
          {visualWorks.map((work) => (
            <article
              key={work.id}
              className="rounded-2xl bg-surface border-1.5 border-ink overflow-hidden group flex flex-col hover:shadow-xl transition-all duration-300"
            >
              {/* Image Frame */}
              <div className="relative aspect-[4/5] bg-surface-container overflow-hidden border-b border-grid-line">
                <img
                  src={work.imageUrl}
                  alt={work.alt}
                  loading="lazy"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                
                {/* Category Chip Overlay */}
                <span className="absolute top-space-md left-space-md px-3 py-1 rounded-full bg-surface/95 border border-ink backdrop-blur-md font-mono text-[11px] text-ink font-bold shadow-sm">
                  {work.category}
                </span>

                {/* Clear Placeholder Marker Tag */}
                <span className="absolute bottom-space-sm right-space-sm px-2.5 py-0.5 rounded-full bg-ink/80 text-surface backdrop-blur-md font-mono text-[10px] font-semibold">
                  PLACEHOLDER
                </span>
              </div>

              {/* Text Info */}
              <div className="p-space-lg flex flex-col gap-space-xs flex-1 justify-between">
                <div>
                  <h3 className="font-headline text-lg sm:text-xl text-ink font-bold tracking-tight">
                    {work.title}
                  </h3>
                  <p className="font-body text-xs sm:text-sm text-muted mt-1 leading-relaxed">
                    {work.description}
                  </p>
                </div>
                <div className="pt-space-sm border-t border-grid-line mt-space-sm">
                  <span className="font-mono text-xs text-muted font-medium">
                    {work.tools}
                  </span>
                </div>
              </div>
            </article>
          ))}
        </div>

      </div>
    </section>
  );
}

import React from 'react';
import { isRealData } from '../../utils/projects';

export default function ProjectMetrics({ metrics }) {
  if (!isRealData(metrics)) return null;

  return (
    <section className="py-space-xl border-t border-grid-line">
      <div className="rounded-2xl bg-surface border-1.5 border-ink p-space-xl md:p-space-2xl relative shadow-sm">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-space-xl">
          <div className="max-w-md">
            <span className="font-mono text-xs uppercase text-accent font-bold tracking-widest block mb-1">
              {'// PRODUCTION IMPACT'}
            </span>
            <h2 className="font-headline text-2xl md:text-3xl text-ink font-bold tracking-tight">
              Measured Performance &amp; Production Benchmarks
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-space-md flex-1">
            {metrics.map((metric, idx) => (
              <div
                key={idx}
                className="flex flex-col gap-1 p-space-md rounded-xl bg-canvas border border-grid-line"
              >
                <span className="font-headline text-3xl sm:text-4xl text-accent font-extrabold tracking-tight">
                  {metric.value}
                </span>
                <span className="font-headline text-sm text-ink font-bold">
                  {metric.label}
                </span>
                {metric.description && (
                  <span className="font-body text-xs text-muted leading-relaxed">
                    {metric.description}
                  </span>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

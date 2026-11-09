import React from 'react';
import { isRealData } from '../../utils/projects';

export default function ProjectChallenges({ challenges }) {
  if (!isRealData(challenges)) return null;

  return (
    <section className="py-space-2xl border-t border-grid-line">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-space-xl">
        <div className="lg:col-span-4 lg:sticky lg:top-28">
          <span className="font-mono text-xs uppercase text-accent font-bold tracking-widest block mb-1">
            {'// 04 • DEEP ENGINEERING'}
          </span>
          <h2 className="font-headline text-2xl md:text-3xl text-ink font-extrabold tracking-tight">
            Hard Challenges &amp; Trade-offs
          </h2>
          <p className="font-body text-xs sm:text-sm text-muted mt-2 leading-relaxed">
            Architectural decisions, boundary conditions, and technical trade-offs resolved during production implementation.
          </p>
        </div>

        <div className="lg:col-span-8 flex flex-col gap-space-lg">
          {challenges.map((item, idx) => (
            <div
              key={idx}
              className="rounded-2xl bg-surface border-1.5 border-ink p-space-lg md:p-space-xl shadow-sm flex flex-col gap-space-md"
            >
              <div className="flex items-center gap-space-sm">
                <span className="w-7 h-7 rounded-full bg-ink text-surface flex items-center justify-center font-mono text-xs font-bold">
                  {idx + 1}
                </span>
                <h3 className="font-headline text-lg sm:text-xl text-ink font-bold">
                  {item.title}
                </h3>
              </div>

              {item.description && (
                <p className="font-body text-xs sm:text-sm text-muted leading-relaxed">
                  {item.description}
                </p>
              )}

              {item.solution && (
                <div className="p-space-md rounded-xl bg-canvas border border-grid-line flex flex-col gap-1 font-mono text-xs">
                  <span className="text-accent font-bold">
                    {'// '}{item.solutionTitle || 'Solution Strategy'}
                  </span>
                  <p className="font-body text-xs text-ink leading-relaxed">
                    {item.solution}
                  </p>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

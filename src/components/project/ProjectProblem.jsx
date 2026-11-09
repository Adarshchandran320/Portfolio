import React from 'react';
import { isRealData } from '../../utils/projects';

export default function ProjectProblem({ problem }) {
  if (!isRealData(problem)) return null;

  const hasPainPoints = Array.isArray(problem.painPoints) && isRealData(problem.painPoints);

  return (
    <section className="py-space-2xl border-t border-grid-line">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-space-xl items-start">
        <div className="lg:col-span-4 lg:sticky lg:top-28">
          <span className="font-mono text-xs uppercase text-accent font-bold tracking-widest block mb-1">
            {'// 01 • THE CHALLENGE'}
          </span>
          <h2 className="font-headline text-2xl md:text-3xl text-ink font-extrabold tracking-tight">
            {problem.title || "The Engineering Challenge"}
          </h2>
        </div>

        <div className="lg:col-span-8 flex flex-col gap-space-lg">
          <div className="rounded-2xl bg-surface border-1.5 border-ink p-space-xl shadow-sm flex flex-col gap-space-md">
            {problem.description && (
              <p className="font-body text-sm sm:text-base text-muted leading-relaxed">
                {problem.description}
              </p>
            )}

            {hasPainPoints && (
              <div className="pt-space-sm border-t border-grid-line flex flex-col gap-space-sm">
                <span className="font-mono text-xs uppercase text-ink font-bold tracking-wider">
                  Critical Friction Points:
                </span>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-space-md">
                  {problem.painPoints.map((point, idx) => (
                    <div
                      key={idx}
                      className="p-space-md rounded-xl bg-canvas border border-grid-line flex items-start gap-space-sm"
                    >
                      <span className="material-symbols-outlined text-error text-[20px] shrink-0 mt-0.5">
                        warning
                      </span>
                      <p className="font-body text-xs sm:text-sm text-ink leading-relaxed">
                        {point}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

import React from 'react';
import { isRealData } from '../../utils/projects';

export default function ProjectOutcome({ outcome }) {
  if (!isRealData(outcome)) return null;

  const hasKeyTakeaways =
    outcome.keyTakeaways && Array.isArray(outcome.keyTakeaways) && isRealData(outcome.keyTakeaways);

  return (
    <section className="py-space-2xl border-t border-grid-line">
      <div className="rounded-2xl bg-surface border-1.5 border-ink p-space-xl md:p-space-2xl shadow-sm">
        <span className="font-mono text-xs uppercase text-accent font-bold tracking-widest block mb-1">
          {'// 05 • KEY TAKEAWAYS'}
        </span>
        <h2 className="font-headline text-2xl md:text-3xl text-ink font-extrabold mb-space-lg">
          {outcome.title || "What This Project Demonstrated"}
        </h2>

        {outcome.description && (
          <p className="font-body text-sm sm:text-base text-muted leading-relaxed mb-space-md">
            {outcome.description}
          </p>
        )}

        {hasKeyTakeaways && (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-space-md">
            {outcome.keyTakeaways.map((takeaway, idx) => (
              <div
                key={idx}
                className="flex flex-col gap-1 p-space-md rounded-xl bg-canvas border border-grid-line"
              >
                {takeaway.kicker && (
                  <span className="font-mono text-[11px] text-accent font-bold">
                    {takeaway.kicker}
                  </span>
                )}
                <h4 className="font-headline text-base text-ink font-bold">
                  {takeaway.title}
                </h4>
                <p className="font-body text-xs text-muted leading-relaxed mt-1">
                  {takeaway.description}
                </p>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}

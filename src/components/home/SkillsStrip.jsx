import React from 'react';
import { skills } from '../../data/skills';

export default function SkillsStrip() {
  return (
    <section className="w-full bg-surface border-b border-grid-line py-space-md overflow-hidden">
      <div className="max-w-[1360px] mx-auto px-margin-mobile md:px-margin">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-space-md py-space-xs">
          
          {/* Section Kicker */}
          <div className="flex items-center gap-1.5 shrink-0">
            <svg className="w-3.5 h-3.5 text-accent shrink-0" fill="currentColor" viewBox="0 0 24 24">
              <path d="M12 0L14.5 9.5L24 12L14.5 14.5L12 24L9.5 14.5L0 12L9.5 9.5L12 0Z" />
            </svg>
            <span className="font-mono text-xs uppercase text-ink tracking-widest font-extrabold">
              Capabilities:
            </span>
          </div>

          {/* Grouped Skills: Web / AI-Data / Tools */}
          <div className="flex flex-wrap items-center gap-x-space-lg gap-y-2 font-mono text-xs text-muted">
            {/* Web Group */}
            <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
              <span className="text-ink font-bold font-mono uppercase text-[11px] tracking-wider">Web:</span>
              {skills.web.slice(0, 5).map((skill) => (
                <span key={skill} className="flex items-center gap-1.5 text-ink">
                  <span className="w-1.5 h-1.5 rounded-full bg-ink" />
                  {skill}
                </span>
              ))}
            </div>

            <span className="hidden lg:inline text-grid-line font-bold">|</span>

            {/* AI-Data Group */}
            <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
              <span className="text-accent font-bold font-mono uppercase text-[11px] tracking-wider">AI-Data:</span>
              {skills.aiData.slice(0, 5).map((skill) => (
                <span key={skill} className="flex items-center gap-1.5 text-accent font-semibold">
                  <span className="w-1.5 h-1.5 rounded-full bg-accent" />
                  {skill}
                </span>
              ))}
            </div>

            <span className="hidden lg:inline text-grid-line font-bold">|</span>

            {/* Tools Group */}
            <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
              <span className="text-ink font-bold font-mono uppercase text-[11px] tracking-wider">Tools:</span>
              {skills.tools.map((skill) => (
                <span key={skill} className="flex items-center gap-1.5 text-ink">
                  <span className="w-1.5 h-1.5 rounded-full bg-muted" />
                  {skill}
                </span>
              ))}
            </div>

          </div>

        </div>
      </div>
    </section>
  );
}

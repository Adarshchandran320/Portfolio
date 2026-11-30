import React, { useState, useEffect, useRef } from 'react';
import { skills } from '../../data/skills';
import { useMotionPreference } from '../../hooks/useMotionPreference';
import TechIcon from '../../assets/tech-icons';

export default function CapabilitiesMarquee() {
  const { shouldReduceMotion } = useMotionPreference();
  const [isHovered, setIsHovered] = useState(false);
  const [isFocused, setIsFocused] = useState(false);
  const [isIntersecting, setIsIntersecting] = useState(true);

  const containerRef = useRef(null);
  const singleTrackRef = useRef(null);

  const groups = [
    { key: 'web', label: 'WEB', items: skills.web },
    { key: 'aiData', label: 'AI·DATA', items: skills.aiData },
    { key: 'tools', label: 'TOOLS', items: skills.tools },
  ];

  // Measure content width and derive animation duration at ~40px/s
  const [duration, setDuration] = useState(45);

  useEffect(() => {
    if (shouldReduceMotion) return;

    const measureWidth = () => {
      if (singleTrackRef.current) {
        const width = singleTrackRef.current.offsetWidth;
        if (width > 0) {
          // 40 pixels per second
          const calculatedDuration = Math.max(15, Math.round(width / 40));
          setDuration(calculatedDuration);
        }
      }
    };

    measureWidth();

    const resizeObserver = new ResizeObserver(() => measureWidth());
    if (singleTrackRef.current) {
      resizeObserver.observe(singleTrackRef.current);
    }

    return () => resizeObserver.disconnect();
  }, [shouldReduceMotion]);

  // Pause when scrolled off-screen via IntersectionObserver
  useEffect(() => {
    if (shouldReduceMotion || !containerRef.current) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsIntersecting(entry.isIntersecting);
      },
      { threshold: 0 }
    );

    observer.observe(containerRef.current);

    return () => observer.disconnect();
  }, [shouldReduceMotion]);

  const animationPlayState =
    isHovered || isFocused || !isIntersecting ? 'paused' : 'running';

  // Render items for a single pass
  const renderGroupedItems = (isDuplicate = false) => (
    <div
      ref={isDuplicate ? null : singleTrackRef}
      className="flex items-center gap-space-lg shrink-0 pr-space-lg"
      aria-hidden={isDuplicate ? 'true' : undefined}
    >
      {groups.map((group, groupIdx) => (
        <React.Fragment key={group.key}>
          {/* Thin divider before group (except very first item) */}
          {groupIdx > 0 && (
            <span
              className="w-px h-4 bg-grid-line mx-1 shrink-0"
              aria-hidden="true"
            />
          )}

          {/* Group Header Chip */}
          <span className="px-2 py-0.5 rounded bg-pill border border-ink/40 text-ink font-mono text-[10px] font-extrabold tracking-wider uppercase select-none shrink-0">
            {group.label}
          </span>

          {/* Skills in group */}
          {group.items.map((skill) => {
            const hasIcon = Boolean(skill.iconKey);

            if (hasIcon) {
              return (
                <div
                  key={skill.name}
                  className="flex items-center gap-2 text-muted hover:text-ink transition-colors cursor-default select-none shrink-0 group h-8"
                >
                  <TechIcon
                    iconKey={skill.iconKey}
                    className="w-5 h-5 shrink-0 transition-colors"
                  />
                  <span className="font-mono text-xs font-semibold tracking-tight whitespace-nowrap">
                    {skill.name}
                  </span>
                </div>
              );
            }

            // Text-only chip
            return (
              <span
                key={skill.name}
                className="inline-flex items-center px-2.5 py-1 rounded-md bg-canvas border border-grid-line text-muted hover:text-ink hover:border-ink/50 font-mono text-xs font-semibold tracking-tight whitespace-nowrap transition-colors cursor-default select-none shrink-0 h-7"
              >
                {skill.name}
              </span>
            );
          })}
        </React.Fragment>
      ))}
    </div>
  );

  return (
    <section
      ref={containerRef}
      id="capabilities"
      className="w-full bg-surface border-b border-grid-line py-space-sm overflow-hidden"
      aria-label="Capabilities and Technical Skills"
    >
      {/* Visually hidden heading for screen readers */}
      <h2 className="sr-only">Capabilities</h2>

      {/* 
        Keyframes for pure compositor-driven transform3d animation:
        translate3d(0, 0, 0) to translate3d(-50%, 0, 0)
      */}
      <style>{`
        @keyframes marquee-scroll {
          from {
            transform: translate3d(0, 0, 0);
          }
          to {
            transform: translate3d(-50%, 0, 0);
          }
        }
      `}</style>

      {/* Screen Reader Visually Hidden List (All Skills read exactly once) */}
      <div className="sr-only">
        {groups.map((group) => (
          <div key={group.key}>
            <h3>{group.label}</h3>
            <ul>
              {group.items.map((item) => (
                <li key={item.name}>{item.name}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <div className="max-w-[1360px] mx-auto px-margin-mobile md:px-margin w-full">
        {/* 
          Marquee Track Container:
          - If prefers-reduced-motion: static wrapped flex layout with no duplicates or edge masks
          - Otherwise: infinite linear sliding marquee with CSS alpha mask fades
        */}
        {shouldReduceMotion ? (
          <div className="flex flex-wrap items-center justify-center gap-x-space-lg gap-y-2.5 py-1">
            {groups.map((group, groupIdx) => (
              <div key={group.key} className="flex flex-wrap items-center gap-2">
                {groupIdx > 0 && (
                  <span className="w-px h-4 bg-grid-line mx-1 shrink-0" aria-hidden="true" />
                )}
                <span className="px-2 py-0.5 rounded bg-pill border border-ink/40 text-ink font-mono text-[10px] font-extrabold tracking-wider uppercase">
                  {group.label}:
                </span>
                {group.items.map((skill) => (
                  <div
                    key={skill.name}
                    className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded bg-canvas border border-grid-line text-ink font-mono text-xs font-semibold"
                  >
                    {skill.iconKey && (
                      <TechIcon iconKey={skill.iconKey} className="w-4 h-4 shrink-0 text-ink" />
                    )}
                    <span>{skill.name}</span>
                  </div>
                ))}
              </div>
            ))}
          </div>
        ) : (
          <div
            className="relative w-full overflow-hidden h-10 flex items-center group/marquee focus-within:[animation-play-state:paused]"
            style={{
              maskImage:
                'linear-gradient(to right, transparent 0%, black 4%, black 96%, transparent 100%)',
              WebkitMaskImage:
                'linear-gradient(to right, transparent 0%, black 4%, black 96%, transparent 100%)',
            }}
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
            onFocusCapture={() => setIsFocused(true)}
            onBlurCapture={() => setIsFocused(false)}
          >
            <div
              className="flex items-center shrink-0 hover:[animation-play-state:paused]"
              aria-hidden="true"
              style={{
                animation: `marquee-scroll ${duration}s linear infinite ${animationPlayState}`,
                animationPlayState,
                willChange: 'transform',
              }}
            >
              {/* 1st copy of items */}
              {renderGroupedItems(false)}

              {/* 2nd duplicate copy for seamless loop */}
              {renderGroupedItems(true)}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}

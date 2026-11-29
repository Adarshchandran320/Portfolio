import React, { useRef, useState, useEffect, Suspense, lazy } from 'react';
import { motion } from 'framer-motion';
import { profile } from '../../data/profile';
import { skills } from '../../data/skills';
import { useMotionPreference } from '../../hooks/useMotionPreference';
import BoundingBox from '../common/BoundingBox';
import Button from '../common/Button';
import Tag from '../common/Tag';

// Lazy-load reactive grid effect via requestIdleCallback to guarantee zero impact on LCP or main thread
const HeroGridField = lazy(() => {
  return new Promise((resolve) => {
    const load = () => import('../effects/HeroGridField').then(resolve);
    if (typeof window !== 'undefined' && 'requestIdleCallback' in window) {
      window.requestIdleCallback(load, { timeout: 2000 });
    } else {
      setTimeout(load, 200);
    }
  });
});

// Lazy-load interactive hanging LanyardBadge on idle after primary hero content has rendered
const LanyardBadge = lazy(() => {
  return new Promise((resolve) => {
    const load = () => import('../effects/LanyardBadge').then(resolve);
    if (typeof window !== 'undefined' && 'requestIdleCallback' in window) {
      window.requestIdleCallback(load, { timeout: 2500 });
    } else {
      setTimeout(load, 300);
    }
  });
});

export default function Hero() {
  const heroRef = useRef(null);
  const { shouldReduceMotion, wordRevealVariant } = useMotionPreference();

  const [, setIsDesktop] = useState(false);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const mq = window.matchMedia('(min-width: 768px)');
    setIsDesktop(mq.matches);
    const handler = (e) => setIsDesktop(e.matches);
    mq.addEventListener('change', handler);
    return () => mq.removeEventListener('change', handler);
  }, []);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: shouldReduceMotion ? 0 : 0.06,
        delayChildren: shouldReduceMotion ? 0 : 0.02,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: shouldReduceMotion ? 0 : 16 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: shouldReduceMotion ? 0 : 0.4,
        ease: 'easeOut',
      },
    },
  };

  // Headline word tokens for the word-by-word reveal (0.8s max total)
  const line1Words = ['Hi,', "I'm", `${profile.name}.`];
  const line2Words = ['PYTHON', 'FULL', 'STACK', 'DEVELOPER'];
  const line3Words = ['building', 'AI-powered', 'apps.'];

  // Top highlight chips from the exact brief skills
  const heroHighlightSkills = [
    skills.web[1]?.name || skills.web[1], // Django
    skills.web[8]?.name || skills.web[8], // React.js
    skills.aiData[7]?.name || skills.aiData[7], // RAG
    skills.aiData[8]?.name || skills.aiData[8], // LLM APIs
    skills.web[11]?.name || skills.web[11], // AWS EC2 & RDS
  ];

  return (
    <section
      ref={heroRef}
      className="relative w-full overflow-hidden bg-canvas grid-bg py-space-2xl md:py-space-3xl border-b border-grid-line"
    >
      {/* Pointer-reactive background grid field (loaded on idle, behind all content) */}
      <Suspense fallback={null}>
        <HeroGridField heroRef={heroRef} />
      </Suspense>

      {/* Interactive Hanging ID Badge (loaded on idle, displays on >= 1280px with fine pointer) */}
      <Suspense fallback={null}>
        <LanyardBadge />
      </Suspense>

      {/* Decorative background grid square accents */}
      <div aria-hidden="true" className="absolute top-[96px] left-[144px] w-12 h-12 bg-surface-container border border-grid-line pointer-events-none hidden lg:block" />
      <div aria-hidden="true" className="absolute top-[288px] right-[192px] w-12 h-12 bg-surface border border-accent/30 pointer-events-none hidden lg:block" />
      <div aria-hidden="true" className="absolute bottom-[48px] right-[96px] w-12 h-12 bg-surface-container border border-grid-line pointer-events-none hidden lg:block" />

      <div className="relative max-w-[1360px] mx-auto px-margin-mobile md:px-margin flex flex-col gap-space-xl z-10">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="flex flex-col gap-space-xl"
        >
          {/* Top Status Pill & Coordinates Accent */}
          <motion.div
            variants={itemVariants}
            className="flex flex-wrap items-center justify-between gap-space-md xl:pr-72 2xl:pr-80"
          >
            <div className="inline-flex items-center gap-space-sm px-3.5 py-1 rounded-full bg-surface border-1.5 border-ink text-ink shadow-sm">
              <span className="relative flex h-2 w-2" aria-hidden="true">
                <span className={`absolute inline-flex h-full w-full rounded-full bg-accent opacity-75 ${shouldReduceMotion ? '' : 'animate-ping'}`} />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-accent" />
              </span>
              <span className="font-mono text-[11px] font-bold text-ink uppercase tracking-wider">
                {profile.availabilityStatus}
              </span>
            </div>

            <div className="hidden sm:flex items-center gap-space-md text-muted font-mono text-xs font-medium" aria-hidden="true">
              <svg className="w-3.5 h-3.5 text-ink shrink-0" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 0L14.5 9.5L24 12L14.5 14.5L12 24L9.5 14.5L0 12L9.5 9.5L12 0Z" />
              </svg>
              <span>{profile.coordinates}</span>
              <span>•</span>
              <span>INDEX: #01_ENGINEERING</span>
              <span className="material-symbols-outlined text-[16px] text-ink">language</span>
            </div>
          </motion.div>

          {/* Monumental Display Headline with Word-by-Word Reveal */}
          <motion.div variants={itemVariants}>
            <div>
              {/* Adjusted max-width at xl to guarantee 100% clearance from the hanging lanyard badge */}
              <BoundingBox className="max-w-5xl xl:max-w-[52rem] 2xl:max-w-[56rem] py-space-md">
                <div className="p-space-md flex flex-col gap-space-md">
                  <h1
                    aria-label={`Hi, I'm ${profile.name}. PYTHON FULL STACK DEVELOPER building AI-powered apps.`}
                    className="font-headline text-[36px] sm:text-[52px] lg:text-[72px] text-ink font-extrabold leading-[1.04] tracking-tight"
                  >
                    {/* Line 1 */}
                    <span className="block">
                      {line1Words.map((word, i) => (
                        <motion.span
                          key={i}
                          variants={wordRevealVariant}
                          aria-hidden="true"
                          className="inline-block mr-3 sm:mr-4"
                        >
                          {word}
                        </motion.span>
                      ))}
                    </span>

                    {/* Line 2 with Accent Underline */}
                    <span className="inline-block underline decoration-accent decoration-[4px] sm:decoration-[5px] underline-offset-8 mt-1">
                      {line2Words.map((word, i) => (
                        <motion.span
                          key={i}
                          variants={wordRevealVariant}
                          aria-hidden="true"
                          className="inline-block mr-2.5 sm:mr-3.5 text-ink"
                        >
                          {word}
                        </motion.span>
                      ))}
                    </span>

                    {/* Line 3 */}
                    <span className="block mt-1">
                      {line3Words.map((word, i) => (
                        <motion.span
                          key={i}
                          variants={wordRevealVariant}
                          aria-hidden="true"
                          className="inline-block mr-2.5 sm:mr-3"
                        >
                          {word}
                        </motion.span>
                      ))}
                    </span>
                  </h1>

                  <p className="max-w-2xl font-body text-base sm:text-lg text-muted leading-relaxed pt-space-xs font-normal">
                    {profile.heroSubtitle}
                  </p>
                </div>
              </BoundingBox>
            </div>
          </motion.div>

          {/* CTAs & Highlight Chips */}
          <motion.div
            variants={itemVariants}
            className="flex flex-col lg:flex-row lg:items-center justify-between gap-space-lg pt-space-sm"
          >
            <div className="flex flex-wrap items-center gap-space-md">
              <Button
                to="/projects"
                variant="primary"
                size="md"
                icon={<span className="material-symbols-outlined text-[19px]">arrow_forward</span>}
              >
                View projects
              </Button>
              <Button
                href={profile.resumePath}
                variant="secondary"
                size="md"
                download="Adarsh_Chandran_Resume.pdf"
                icon={<span className="material-symbols-outlined text-[19px]">download</span>}
                iconPosition="left"
              >
                Download resume
              </Button>
            </div>

            {/* Quick Tech Highlight Chips from exact brief */}
            <div className="flex flex-wrap items-center gap-1.5" aria-label="Core Technology Highlights">
              {heroHighlightSkills.map((techItem) => {
                const tech = typeof techItem === 'object' ? techItem.name : techItem;
                return (
                  <Tag key={tech} variant="default" size="md">
                    {tech}
                  </Tag>
                );
              })}
            </div>
          </motion.div>

          {/* Downward Scroll Indicator */}
          <motion.div
            variants={itemVariants}
            className="pt-space-lg flex items-center justify-between border-t border-grid-line"
          >
            <a
              href="#featured-projects"
              className="inline-flex items-center gap-space-xs text-muted hover:text-accent transition-colors font-mono text-xs tracking-widest uppercase font-bold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
            >
              <span>Explore Work</span>
              <span className={`material-symbols-outlined text-[16px] ${shouldReduceMotion ? '' : 'animate-bounce'}`} aria-hidden="true">
                south
              </span>
            </a>
            <div className="font-mono text-xs text-muted flex items-center gap-2" aria-hidden="true">
              <svg className="w-3 h-3 text-ink shrink-0" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 0L14.5 9.5L24 12L14.5 14.5L12 24L9.5 14.5L0 12L9.5 9.5L12 0Z" />
              </svg>
              <span>{profile.systemIndex}</span>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}

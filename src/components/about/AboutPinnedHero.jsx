import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { profile } from '../../data/profile';
import { skills } from '../../data/skills';
import { useMotionPreference } from '../../hooks/useMotionPreference';
import aboutPortraitWebp from '../../assets/about-portrait.webp';

export default function AboutPinnedHero() {
  const wrapperRef = useRef(null);
  const { shouldReduceMotion } = useMotionPreference();

  // Scroll progress runs 0 to 1 strictly while the tall wrapper is pinned
  const { scrollYProgress } = useScroll({
    target: wrapperRef,
    offset: ['start start', 'end end'],
  });

  // Transform only - GPU compositor driven sideways scroll
  // Row 1 & 3 move LEFT (x values decrease from positive/neutral to negative)
  // Row 2 moves RIGHT (x values increase from negative to positive/neutral)
  const x1 = useTransform(scrollYProgress, [0, 1], ['5%', '-45%']);
  const x2 = useTransform(scrollYProgress, [0, 1], ['-45%', '5%']);
  const x3 = useTransform(scrollYProgress, [0, 1], ['0%', '-40%']);

  // Extract authentic strings from profile.js and skills.js
  const roleWords = (profile.headline.split(' building ')[0] || profile.roleHeadline || profile.shortTitle).trim().toUpperCase();
  const highlightedSkills = [
    skills.web[0]?.name, // Python
    skills.web[1]?.name, // Django
    skills.web[8]?.name, // React.js
    skills.web[9]?.name, // MySQL
    skills.aiData[7]?.name, // RAG
    skills.aiData[8]?.name, // LLM APIs
    skills.web[2]?.name, // Django REST Framework
  ]
    .filter(Boolean)
    .map((s) => s.toUpperCase())
    .join(' ✦ ');

  const aiPhrase = profile.headline.includes(' building ')
    ? ('BUILDING ' + profile.headline.split(' building ')[1].trim()).toUpperCase()
    : 'BUILDING AI-POWERED APPS';

  // Repeat enough times to extend far beyond the viewport width on all displays (360px to 2560px)
  const repeatCount = 10;
  const row1Text = Array(repeatCount).fill(roleWords).join(' ✦ ');
  const row2Text = Array(repeatCount).fill(highlightedSkills).join(' ✦ ');
  const row3Text = Array(repeatCount).fill(aiPhrase).join(' ✦ ');

  return (
    <div
      ref={wrapperRef}
      data-testid="about-tall-wrapper"
      className={`w-full relative ${
        shouldReduceMotion ? 'h-auto py-8' : 'h-[250vh] -mt-20'
      } overflow-x-clip`}
    >
      {/* 
        Sticky Frame:
        Pinned at top: 0, height 100vh.
        Horizontal overflow clipped with overflow-x-clip (does NOT break sticky).
        Under prefers-reduced-motion: relative, no sticky pinning, height auto/constrained.
      */}
      <div
        data-testid="about-sticky-frame"
        className={`w-full overflow-x-clip ${
          shouldReduceMotion
            ? 'relative h-[70vh] min-h-[500px] max-h-[750px]'
            : 'sticky top-0 h-screen'
        } flex flex-col justify-end items-center bg-canvas`}
      >
        {/* 
          1. Behind Portrait: Three Large Scrolling Text Rows
          Stacked vertically at head, shoulder and chest height.
          Lower z-index (z-0), low-contrast ink text so portrait remains the focus.
          Decorative: aria-hidden="true".
        */}
        <div
          aria-hidden="true"
          className="absolute inset-0 z-0 flex flex-col justify-around pt-20 pb-16 pointer-events-none select-none overflow-hidden"
        >
          {/* Row 1: Role words from profile headline (moves LEFT) */}
          <motion.div
            data-testid="about-row-1"
            style={{
              x: shouldReduceMotion ? '0%' : x1,
              willChange: 'transform',
            }}
            className="whitespace-nowrap font-headline font-extrabold text-[clamp(56px,11vw,168px)] leading-[0.9] tracking-tight text-ink/15 select-none uppercase"
          >
            {row1Text}
          </motion.div>

          {/* Row 2: Main skills from skills.js (moves RIGHT) */}
          <motion.div
            data-testid="about-row-2"
            style={{
              x: shouldReduceMotion ? '0%' : x2,
              willChange: 'transform',
            }}
            className="whitespace-nowrap font-headline font-extrabold text-[clamp(56px,11vw,168px)] leading-[0.9] tracking-tight text-ink/15 select-none uppercase"
          >
            {row2Text}
          </motion.div>

          {/* Row 3: AI-powered apps phrase from headline (moves LEFT) */}
          <motion.div
            data-testid="about-row-3"
            style={{
              x: shouldReduceMotion ? '0%' : x3,
              willChange: 'transform',
            }}
            className="whitespace-nowrap font-headline font-extrabold text-[clamp(56px,11vw,168px)] leading-[0.9] tracking-tight text-ink/15 select-none uppercase"
          >
            {row3Text}
          </motion.div>
        </div>

        {/* 
          2. Transparent Portrait Cutout
          Fixed in the middle of the frame, bottom-aligned, max-height ~80vh, object-contain.
          Real width and height attributes (900x900), high fetchpriority, no lazy loading (LCP element).
        */}
        <div className="relative z-10 flex justify-center items-end w-full h-full pointer-events-none select-none">
          <img
            src={aboutPortraitWebp}
            alt="Portrait of Adarsh Chandran"
            width={900}
            height={900}
            fetchPriority="high"
            decoding="async"
            data-testid="about-portrait-img"
            className="max-h-[75vh] sm:max-h-[80vh] w-auto h-auto object-contain object-bottom pointer-events-none select-none drop-shadow-2xl"
          />
        </div>

        {/* 
          3. Accessible Page Heading (Exactly one H1 on the page)
          Visible small mono label near bottom of sticky frame with >= 4.5:1 contrast.
        */}
        <div className="absolute bottom-6 left-6 md:left-12 z-20 flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-surface/90 backdrop-blur-sm border border-grid-line shadow-sm pointer-events-none">
          <span className="w-2 h-2 rounded-full bg-accent animate-pulse" aria-hidden="true" />
          <h1 className="font-mono text-xs uppercase tracking-widest font-extrabold text-ink">
            {profile.aboutHeading || 'About me'}
          </h1>
        </div>
      </div>
    </div>
  );
}

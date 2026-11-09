import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { profile } from '../../data/profile';
import { skills } from '../../data/skills';
import BoundingBox from '../common/BoundingBox';
import Button from '../common/Button';
import Tag from '../common/Tag';

export default function Hero() {
  const shouldReduceMotion = useReducedMotion();

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: shouldReduceMotion ? 0 : 0.08,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: shouldReduceMotion ? 0 : 12 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: shouldReduceMotion ? 0 : 0.35,
        ease: 'easeOut',
      },
    },
  };

  // Top highlight chips from the exact brief skills
  const heroHighlightSkills = [
    skills.web[1], // Django
    skills.web[8], // React.js
    skills.aiData[7], // RAG
    skills.aiData[8], // LLM APIs
    skills.web[11], // AWS EC2 & RDS
  ];

  return (
    <section className="relative w-full overflow-hidden bg-canvas grid-bg py-space-2xl md:py-space-3xl border-b border-grid-line">
      {/* Subtle decorative grid square accents */}
      <div className="absolute top-[96px] left-[144px] w-12 h-12 bg-surface-container border border-grid-line pointer-events-none hidden lg:block" />
      <div className="absolute top-[288px] right-[192px] w-12 h-12 bg-surface border border-accent/30 pointer-events-none hidden lg:block" />
      <div className="absolute bottom-[48px] right-[96px] w-12 h-12 bg-surface-container border border-grid-line pointer-events-none hidden lg:block" />

      <div className="relative max-w-[1360px] mx-auto px-margin-mobile md:px-margin flex flex-col gap-space-xl">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="flex flex-col gap-space-xl"
        >
          {/* Top Status Pill & Coordinates Accent */}
          <motion.div
            variants={itemVariants}
            className="flex flex-wrap items-center justify-between gap-space-md"
          >
            <div className="inline-flex items-center gap-space-sm px-3.5 py-1 rounded-full bg-surface border-1.5 border-ink text-ink shadow-sm">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-accent opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-accent" />
              </span>
              <span className="font-mono text-[11px] font-bold text-ink uppercase tracking-wider">
                {profile.availabilityStatus}
              </span>
            </div>

            <div className="hidden sm:flex items-center gap-space-md text-muted font-mono text-xs font-medium">
              <svg className="w-3.5 h-3.5 text-ink shrink-0" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 0L14.5 9.5L24 12L14.5 14.5L12 24L9.5 14.5L0 12L9.5 9.5L12 0Z" />
              </svg>
              <span>{profile.coordinates}</span>
              <span>•</span>
              <span>INDEX: #01_ENGINEERING</span>
              <span className="material-symbols-outlined text-[16px] text-ink">language</span>
            </div>
          </motion.div>

          {/* Monumental Display Headline with Minimal Corner Handles */}
          <motion.div variants={itemVariants}>
            <BoundingBox className="max-w-5xl py-space-md">
              <div className="p-space-md flex flex-col gap-space-md">
                <h1 className="font-headline text-[36px] sm:text-[52px] lg:text-[72px] text-ink font-extrabold leading-[1.04] tracking-tight">
                  Hi, I'm {profile.name}. <br />
                  <span className="text-ink inline-block underline decoration-accent decoration-[5px] underline-offset-8">
                    {profile.headline.split('building')[0].trim().toUpperCase()}
                  </span>{' '}
                  <br />
                  building AI-powered apps.
                </h1>
                <p className="max-w-2xl font-body text-base sm:text-lg text-muted leading-relaxed pt-space-xs font-normal">
                  {profile.heroSubtitle}
                </p>
              </div>
            </BoundingBox>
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
            <div className="flex flex-wrap items-center gap-1.5">
              {heroHighlightSkills.map((tech) => (
                <Tag key={tech} variant="default" size="md">
                  {tech}
                </Tag>
              ))}
            </div>
          </motion.div>

          {/* Downward Scroll Indicator */}
          <motion.div
            variants={itemVariants}
            className="pt-space-lg flex items-center justify-between border-t border-grid-line"
          >
            <a
              href="#featured-projects"
              className="inline-flex items-center gap-space-xs text-muted hover:text-accent transition-colors font-mono text-xs tracking-widest uppercase font-bold"
            >
              <span>Explore Work</span>
              <span className="material-symbols-outlined text-[16px] animate-bounce">south</span>
            </a>
            <div className="font-mono text-xs text-muted flex items-center gap-2">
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

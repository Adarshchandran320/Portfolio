import React from 'react';
import { motion } from 'framer-motion';
import SEO from '../components/seo/SEO';
import PageTransition from '../components/layout/PageTransition';
import Button from '../components/common/Button';
import ExperienceCard from '../components/about/ExperienceCard';
import EducationCard from '../components/about/EducationCard';
import SkillsGrid from '../components/about/SkillsGrid';
import AboutPinnedHero from '../components/about/AboutPinnedHero';
import { profile } from '../data/profile';
import { isRealData } from '../utils/projects';
import { useMotionPreference } from '../hooks/useMotionPreference';
import SplitText from '../components/effects/SplitText';

export default function AboutPage() {
  const { fadeUpVariant } = useMotionPreference();
  const hasResume = Boolean(isRealData(profile.resumePath) && profile.resumePath);
  const hasGithub = Boolean(isRealData(profile.githubUrl) && profile.githubUrl);
  const hasLinkedin = Boolean(isRealData(profile.linkedinUrl) && profile.linkedinUrl);

  return (
    <PageTransition>
      <SEO
        title="About & Skills"
        description="Learn about Adarsh Chandran, Python Full Stack Developer building AI-powered applications, with training from Faith Infotech Academy, Technopark."
      />

      {/* Pinned Photo & Sideways Scrolling Text Section */}
      <AboutPinnedHero />

      <div className="w-full flex flex-col gap-space-2xl md:gap-space-3xl py-space-xl md:py-space-2xl">
        {/* Bio / Core Focus Section */}
        <section className="max-w-[1360px] mx-auto px-margin-mobile md:px-margin w-full">
          <motion.div
            variants={fadeUpVariant}
            initial="hidden"
            animate="visible"
            className="grid grid-cols-1 lg:grid-cols-12 gap-space-xl items-start"
          >
            {/* Bio and Headline Column */}
            <div className="lg:col-span-8 flex flex-col gap-space-md">
              <div className="inline-flex items-center gap-space-xs self-start px-3 py-1 rounded-full bg-pill border-1.5 border-ink text-ink font-mono text-xs uppercase tracking-widest font-bold">
                <span className="w-2 h-2 rounded-full bg-accent animate-pulse" />
                <span>ENGINEERING PHILOSOPHY</span>
              </div>

              <h2 className="font-headline text-3xl sm:text-4xl lg:text-5xl text-ink tracking-tight leading-[1.08] font-extrabold">
                Building at the intersection of{' '}
                <span className="text-accent underline decoration-2 decoration-accent/40 underline-offset-4">
                  robust backend architecture
                </span>{' '}
                and intelligent AI systems.
              </h2>

              {profile.bio && (
                <p className="font-body text-base sm:text-lg text-muted max-w-3xl leading-relaxed mt-1 font-normal">
                  {profile.bio}
                </p>
              )}

              <div className="flex flex-wrap items-center gap-space-md pt-space-md">
                {hasResume && (
                  <Button
                    href={profile.resumePath}
                    variant="primary"
                    size="md"
                    download="Adarsh_Chandran_Resume.pdf"
                    icon={<span className="material-symbols-outlined text-[19px]">download</span>}
                    iconPosition="left"
                  >
                    Download Resume
                  </Button>
                )}
                <Button
                  to="/contact"
                  variant="secondary"
                  size="md"
                  icon={<span className="material-symbols-outlined text-[18px]">north_east</span>}
                >
                  Discuss an Opportunity
                </Button>

                {hasGithub && (
                  <a
                    href={profile.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${profile.name} on GitHub (opens in a new tab)`}
                    className="w-11 h-11 rounded-full bg-surface border-1.5 border-ink text-ink hover:bg-ink hover:text-surface flex items-center justify-center transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent shadow-sm"
                  >
                    <span className="material-symbols-outlined text-[19px]" aria-hidden="true">code</span>
                  </a>
                )}

                {hasLinkedin && (
                  <a
                    href={profile.linkedinUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${profile.name} on LinkedIn (opens in a new tab)`}
                    className="w-11 h-11 rounded-full bg-surface border-1.5 border-ink text-ink hover:bg-ink hover:text-surface flex items-center justify-center transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent shadow-sm"
                  >
                    <span className="material-symbols-outlined text-[19px]" aria-hidden="true">share</span>
                  </a>
                )}
              </div>
            </div>

            {/* Quick Spec Sidebar Card */}
            <div className="lg:col-span-4 flex flex-col gap-space-md">
              <div className="p-space-lg rounded-2xl bg-surface border border-grid-line shadow-sm flex flex-col gap-space-md">
                <div className="flex items-center justify-between border-b border-grid-line pb-space-sm">
                  <span className="font-mono text-xs uppercase font-bold text-muted">
                    ENGINEER PROFILE
                  </span>
                  <span className="font-mono text-xs text-accent font-bold">
                    ACTIVE
                  </span>
                </div>

                <div className="grid grid-cols-2 gap-space-md">
                  <div>
                    <span className="font-mono text-[11px] text-accent uppercase font-bold block">
                      Status
                    </span>
                    <p className="font-headline text-sm sm:text-base text-ink font-extrabold mt-0.5">
                      Open for Roles
                    </p>
                  </div>
                  <div>
                    <span className="font-mono text-[11px] text-muted uppercase font-bold block">
                      Location
                    </span>
                    <p className="font-mono text-xs sm:text-sm text-ink font-bold mt-0.5">
                      Trivandrum, IN
                    </p>
                  </div>
                </div>

                <div className="pt-space-sm border-t border-grid-line flex items-center justify-between text-xs font-mono">
                  <div className="flex flex-col">
                    <span className="text-muted">Core Language</span>
                    <span className="font-bold text-ink">Python 3.12+</span>
                  </div>
                  <div className="w-px h-8 bg-grid-line" />
                  <div className="flex flex-col">
                    <span className="text-muted">Architecture</span>
                    <span className="font-bold text-ink">DRF &amp; RAG</span>
                  </div>
                  <div className="w-px h-8 bg-grid-line" />
                  <div className="flex flex-col">
                    <span className="text-muted">Focus</span>
                    <span className="font-bold text-accent">Full Stack</span>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </section>

        {/* Experience & Education Section */}
        <section className="w-full bg-surface border-y border-grid-line py-space-2xl md:py-space-3xl" aria-labelledby="trajectory-heading">
          <div className="max-w-[1360px] mx-auto px-margin-mobile md:px-margin flex flex-col gap-space-2xl">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-space-md">
              <div>
                <span className="font-mono text-xs uppercase text-accent tracking-widest block mb-1 font-bold">
                  {'// 01 • TRAJECTORY'}
                </span>
                <SplitText
                  as="h2"
                  id="trajectory-heading"
                  text="Professional Experience & Education"
                  className="font-headline text-2xl sm:text-3xl font-extrabold text-ink tracking-tight scroll-mt-24"
                />
              </div>
              <p className="font-body text-xs sm:text-sm text-muted max-w-md">
                Demonstrated engineering rigor through intensive full stack internship training, modern stack deployment, and academic foundation.
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-space-xl items-start">
              <div className="lg:col-span-7">
                <ExperienceCard />
              </div>
              <div className="lg:col-span-5">
                <EducationCard />
              </div>
            </div>
          </div>
        </section>

        {/* Skills Matrix Section */}
        <div className="max-w-[1360px] mx-auto px-margin-mobile md:px-margin w-full">
          <SkillsGrid />
        </div>
      </div>
    </PageTransition>
  );
}

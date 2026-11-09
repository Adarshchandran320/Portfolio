import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { profile } from '../../data/profile';
import { useMotionPreference } from '../../hooks/useMotionPreference';
import Tag from '../common/Tag';
import SplitText from '../effects/SplitText';

export default function AboutTeaser() {
  const { fadeUpVariant, viewportOnce } = useMotionPreference();
  const teaser = profile.aboutTeaser;

  return (
    <section id="about-teaser" className="w-full bg-surface border-y border-grid-line py-space-2xl md:py-space-3xl scroll-mt-24">
      <div className="max-w-[1360px] mx-auto px-margin-mobile md:px-margin">
        <motion.div
          variants={fadeUpVariant}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          className="grid grid-cols-1 lg:grid-cols-12 gap-space-2xl items-center"
        >
          {/* Philosophy / Story Column */}
          <div className="lg:col-span-7 flex flex-col gap-space-lg">
            <div className="flex items-center gap-2">
              <svg className="w-3.5 h-3.5 text-accent shrink-0" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                <path d="M12 0L14.5 9.5L24 12L14.5 14.5L12 24L9.5 14.5L0 12L9.5 9.5L12 0Z" />
              </svg>
              <span className="font-mono text-xs text-accent uppercase tracking-widest font-bold">
                {teaser.kicker}
              </span>
            </div>

            <SplitText
              as="h2"
              text={`“${teaser.quote}”`}
              className="font-headline text-2xl sm:text-3xl lg:text-4xl text-ink font-extrabold leading-tight"
            />

            <div className="flex flex-col gap-space-sm text-muted font-body text-sm sm:text-base leading-relaxed">
              {teaser.body.map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
              ))}
            </div>

            <div>
              <Link
                to="/about"
                className="inline-flex items-center gap-space-xs font-headline text-base sm:text-lg text-accent hover:text-ink transition-colors font-bold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
              >
                <span>Read Full Story &amp; Technical Journey</span>
                <span className="material-symbols-outlined text-[20px]" aria-hidden="true">arrow_forward</span>
              </Link>
            </div>
          </div>

          {/* Credential Card */}
          <div className="lg:col-span-5 flex flex-col gap-space-md">
            <div className="rounded-2xl bg-canvas border-1.5 border-ink p-space-lg md:p-space-xl flex flex-col gap-space-lg shadow-sm">
              <div className="flex items-center justify-between border-b border-grid-line pb-space-md">
                <span className="font-mono text-xs uppercase text-muted font-bold">
                  {teaser.metricsTitle}
                </span>
                <span className="font-mono text-xs text-accent font-bold">
                  {teaser.metricsLocation}
                </span>
              </div>

              {teaser.stats && Array.isArray(teaser.stats) ? (
                <div className="grid grid-cols-2 gap-space-lg">
                  {teaser.stats.map((stat, idx) => (
                    <div key={idx}>
                      <span className={`font-headline text-3xl sm:text-4xl font-extrabold block ${idx === 1 ? 'text-accent' : 'text-ink'}`}>
                        {stat.value}
                      </span>
                      <span className="font-body text-xs text-muted leading-tight block mt-1">
                        {stat.label}
                      </span>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="grid grid-cols-2 gap-space-lg">
                  <div>
                    <span className="font-headline text-3xl sm:text-4xl font-extrabold block text-ink">
                      {profile.internship.duration}
                    </span>
                    <span className="font-body text-xs text-muted leading-tight block mt-1">
                      {profile.internship.organization}
                    </span>
                  </div>
                  <div>
                    <span className="font-headline text-3xl sm:text-4xl font-extrabold block text-accent">
                      {profile.education.degree.split(' ')[0]}
                    </span>
                    <span className="font-body text-xs text-muted leading-tight block mt-1">
                      {profile.education.years}
                    </span>
                  </div>
                </div>
              )}

              <div className="pt-space-md border-t border-grid-line flex flex-col gap-2">
                <span className="font-mono text-xs text-ink font-bold">
                  Specialization Focus:
                </span>
                <div className="flex flex-wrap gap-1.5">
                  {teaser.specializationFocus.map((spec) => (
                    <Tag key={spec} variant="default" size="sm">
                      {spec}
                    </Tag>
                  ))}
                </div>
              </div>
            </div>
          </div>

        </motion.div>
      </div>
    </section>
  );
}

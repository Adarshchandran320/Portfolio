import React from 'react';
import { motion } from 'framer-motion';
import { profile } from '../../data/profile';
import { isRealData } from '../../utils/projects';
import { useMotionPreference } from '../../hooks/useMotionPreference';
import Button from '../common/Button';
import SplitText from '../effects/SplitText';

export default function ContactCTA() {
  const { fadeUpVariant, viewportOnce } = useMotionPreference();
  const cta = profile.contactCTA;
  const hasGithub = Boolean(isRealData(profile.githubUrl) && profile.githubUrl);
  const hasLinkedin = Boolean(isRealData(profile.linkedinUrl) && profile.linkedinUrl);

  return (
    <section className="w-full bg-surface border-t border-grid-line py-space-2xl md:py-space-3xl">
      <div className="max-w-[1360px] mx-auto px-margin-mobile md:px-margin">
        <motion.div
          variants={fadeUpVariant}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          className="rounded-2xl bg-canvas border-1.5 border-ink p-space-xl md:p-space-2xl lg:p-space-3xl flex flex-col lg:flex-row lg:items-center justify-between gap-space-2xl relative overflow-hidden shadow-sm"
        >
          {/* Subtle background coordinate year watermark */}
          <div aria-hidden="true" className="absolute -right-6 -bottom-8 font-mono text-[110px] md:text-[140px] text-grid-line font-extrabold pointer-events-none select-none">
            2025
          </div>

          <div className="max-w-2xl flex flex-col gap-space-md z-10">
            <div className="flex items-center gap-2">
              <svg className="w-3.5 h-3.5 text-accent shrink-0" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                <path d="M12 0L14.5 9.5L24 12L14.5 14.5L12 24L9.5 14.5L0 12L9.5 9.5L12 0Z" />
              </svg>
              <span className="font-mono text-xs uppercase text-accent tracking-widest font-bold">
                {cta.kicker}
              </span>
            </div>

            <SplitText
              as="h2"
              text={cta.headline}
              className="font-headline text-3xl sm:text-4xl lg:text-5xl text-ink font-extrabold tracking-tight"
            />

            <p className="font-body text-base sm:text-lg text-muted leading-relaxed">
              {cta.description}
            </p>

            <div className="flex flex-wrap items-center gap-space-md text-ink font-mono text-xs pt-1 font-semibold">
              {cta.badges.map((badge, idx) => (
                <span key={badge} className="flex items-center gap-1.5">
                  <span className={`w-2 h-2 rounded-full ${idx === 0 ? 'bg-accent' : 'bg-ink'}`} aria-hidden="true" />
                  {badge}
                </span>
              ))}
            </div>
          </div>

          {/* Action CTAs */}
          <div className="flex flex-col sm:flex-row lg:flex-col gap-space-md shrink-0 z-10">
            <Button
              to="/contact"
              variant="primary"
              size="lg"
              className="justify-center"
              icon={<span className="material-symbols-outlined text-[20px]" aria-hidden="true">arrow_forward</span>}
            >
              Get In Touch
            </Button>

            <Button
              href={`mailto:${profile.email}`}
              variant="secondary"
              size="lg"
              className="justify-center font-mono text-xs tracking-wider"
              icon={<span className="material-symbols-outlined text-[18px]" aria-hidden="true">mail</span>}
              iconPosition="left"
            >
              {profile.email}
            </Button>

            {(hasGithub || hasLinkedin) && (
              <div className="flex items-center justify-center lg:justify-start gap-space-sm pt-1">
                {hasGithub && (
                  <a
                    href={profile.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${profile.name} on GitHub (opens in a new tab)`}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-surface border-1.5 border-ink text-ink hover:bg-ink hover:text-surface text-xs font-mono font-bold transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                  >
                    <span className="material-symbols-outlined text-[15px]" aria-hidden="true">code</span>
                    <span>GitHub</span>
                  </a>
                )}
                {hasLinkedin && (
                  <a
                    href={profile.linkedinUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${profile.name} on LinkedIn (opens in a new tab)`}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-surface border-1.5 border-ink text-ink hover:bg-ink hover:text-surface text-xs font-mono font-bold transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                  >
                    <span className="material-symbols-outlined text-[15px]" aria-hidden="true">share</span>
                    <span>LinkedIn</span>
                  </a>
                )}
              </div>
            )}
          </div>

        </motion.div>
      </div>
    </section>
  );
}

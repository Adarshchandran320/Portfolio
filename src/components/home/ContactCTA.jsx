import React from 'react';
import { motion } from 'framer-motion';
import { profile } from '../../data/profile';
import { useMotionPreference } from '../../hooks/useMotionPreference';
import Button from '../common/Button';

export default function ContactCTA() {
  const { fadeUpVariant, viewportOnce } = useMotionPreference();
  const cta = profile.contactCTA;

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

            <h2 className="font-headline text-3xl sm:text-4xl lg:text-5xl text-ink font-extrabold tracking-tight">
              {cta.headline}
            </h2>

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
          </div>

        </motion.div>
      </div>
    </section>
  );
}

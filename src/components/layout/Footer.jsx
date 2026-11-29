import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import { profile } from '../../data/profile';
import { isRealData } from '../../utils/projects';
import { useMotionPreference } from '../../hooks/useMotionPreference';
import Button from '../common/Button';
import CopyEmailButton from '../common/CopyEmailButton';
import BoundingBox from '../common/BoundingBox';
import snakeWebp from '../../assets/footer/snake.webp';

export default function Footer() {
  const location = useLocation();
  const isContactPage = location.pathname === '/contact';
  const { fadeUpVariant, viewportOnce, shouldReduceMotion } = useMotionPreference();

  const hasResume = Boolean(isRealData(profile.resumePath) && profile.resumePath);
  const hasGithub = Boolean(isRealData(profile.githubUrl) && profile.githubUrl);
  const hasLinkedin = Boolean(isRealData(profile.linkedinUrl) && profile.linkedinUrl);
  const currentYear = new Date().getFullYear();

  const handleBackToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    const mainContent = document.getElementById('main-content');
    if (mainContent) {
      mainContent.focus({ preventScroll: true });
    }
  };

  return (
    <footer className="w-full relative border-t border-grid-line pt-space-2xl pb-space-xl">
      <div className="max-w-[1360px] mx-auto px-margin-mobile md:px-margin flex flex-col gap-space-2xl">
        
        {/* Main Two-Column Row */}
        <div className="flex flex-col xl:flex-row items-start xl:items-end justify-between gap-space-xl xl:gap-space-2xl">
          
          {/* Left Column: Content (~60% on desktop) with optional scroll reveal */}
          <motion.div
            variants={fadeUpVariant}
            initial="hidden"
            whileInView="visible"
            viewport={viewportOnce}
            className="w-full xl:max-w-[60%] flex flex-col items-start gap-space-lg"
          >
            {/* 1. Small mono label with blue availability dot */}
            {profile.availabilityStatus && (
              <div className="inline-flex items-center gap-space-sm px-3.5 py-1 rounded-full bg-surface border-1.5 border-ink text-ink shadow-sm">
                <span className="relative flex h-2 w-2" aria-hidden="true">
                  <span className={`absolute inline-flex h-full w-full rounded-full bg-accent opacity-75 ${shouldReduceMotion ? '' : 'animate-ping'}`} />
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-accent" />
                </span>
                <span className="font-mono text-[11px] font-bold text-ink uppercase tracking-wider">
                  {profile.availabilityStatus}
                </span>
              </div>
            )}

            {/* 2. Large heading from profile.js with BoundingBox corner markers */}
            <BoundingBox className="p-space-md sm:p-space-lg border-1.5 border-ink rounded-2xl">
              <h2 className="font-headline text-3xl sm:text-4xl lg:text-5xl text-ink font-extrabold tracking-tight">
                {profile.footerHeading}
              </h2>
            </BoundingBox>

            {/* 3. One supporting sentence */}
            <p className="font-body text-base sm:text-lg text-muted max-w-xl leading-relaxed">
              {profile.footerText}
            </p>

            {/* 4. Row of actions: copyable email button + secondary download resume */}
            <div className="flex flex-wrap items-center gap-space-md pt-space-xs">
              <CopyEmailButton variant="primary" size="md" />

              {!isContactPage && hasResume && (
                <Button
                  href={profile.resumePath}
                  variant="secondary"
                  size="md"
                  download="Adarsh_Chandran_Resume.pdf"
                  icon={<span className="material-symbols-outlined text-[19px]" aria-hidden="true">download</span>}
                  iconPosition="left"
                >
                  Download resume
                </Button>
              )}
            </div>

            {/* 5. Small text links: Route links + GitHub/LinkedIn */}
            <div className="flex flex-wrap items-center gap-space-lg text-xs font-mono font-bold pt-space-xs">
              <nav aria-label="Footer navigation" className="flex flex-wrap items-center gap-space-md">
                <Link
                  to="/projects"
                  className="text-ink hover:text-accent transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent rounded-sm"
                >
                  Projects
                </Link>
                <Link
                  to="/about"
                  className="text-ink hover:text-accent transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent rounded-sm"
                >
                  About
                </Link>
                {!isContactPage && (
                  <Link
                    to="/contact"
                    className="text-ink hover:text-accent transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent rounded-sm"
                  >
                    Contact
                  </Link>
                )}
              </nav>

              {(hasGithub || hasLinkedin) && (
                <div className="flex items-center gap-space-md" aria-label="Social profiles">
                  {hasGithub && (
                    <a
                      href={profile.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`${profile.name} on GitHub (opens in a new tab)`}
                      className="text-muted hover:text-accent transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent rounded-sm"
                    >
                      GitHub
                    </a>
                  )}
                  {hasLinkedin && (
                    <a
                      href={profile.linkedinUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`${profile.name} on LinkedIn (opens in a new tab)`}
                      className="text-muted hover:text-accent transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent rounded-sm"
                    >
                      LinkedIn
                    </a>
                  )}
                </div>
              )}
            </div>
          </motion.div>

          {/* Right Column: Pixel-art snake (~40% on desktop, bottom-aligned, no motion) */}
          <div className="w-full xl:w-[40%] flex items-end justify-center xl:justify-end shrink-0 self-end">
            <img
              src={snakeWebp}
              alt=""
              aria-hidden="true"
              width={972}
              height={880}
              loading="lazy"
              decoding="async"
              className="w-full max-w-[70%] xl:max-w-none xl:w-[clamp(280px,36vw,520px)] h-auto object-contain pointer-events-none select-none"
            />
          </div>
        </div>

        {/* Bottom Bar: Copyright, Credit, Back to Top */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-space-md pt-space-lg border-t border-grid-line font-mono text-xs text-muted">
          <span>
            © {currentYear} {profile.name}
          </span>

          {profile.footerCredit && (
            <span className="text-[11px] text-muted tracking-tight">
              {profile.footerCredit}
            </span>
          )}

          <button
            type="button"
            onClick={handleBackToTop}
            aria-label="Back to top of page"
            className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-pill border border-ink text-ink hover:bg-ink hover:text-surface transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent font-mono text-xs font-semibold self-start sm:self-auto"
          >
            <span>Back to top</span>
            <span className="material-symbols-outlined text-[15px]" aria-hidden="true">arrow_upward</span>
          </button>
        </div>

      </div>
    </footer>
  );
}

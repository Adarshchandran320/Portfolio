import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import { profile } from '../../data/profile';
import { isRealData } from '../../utils/projects';
import { useMotionPreference } from '../../hooks/useMotionPreference';
import Button from '../common/Button';
import CopyEmailButton from '../common/CopyEmailButton';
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
    <footer className="w-full relative border-t border-grid-line bg-transparent pt-6 pb-4 sm:pt-8 sm:pb-5">
      <div className="max-w-[1360px] mx-auto px-margin-mobile md:px-margin flex flex-col gap-5 sm:gap-6">
        
        {/* Main Two-Column Row */}
        <div className="flex flex-col md:flex-row items-start md:items-end justify-between gap-6 md:gap-8">
          
          {/* Left Column: Content with scroll reveal */}
          <motion.div
            variants={fadeUpVariant}
            initial="hidden"
            whileInView="visible"
            viewport={viewportOnce}
            className="w-full md:max-w-[62%] flex flex-col items-start gap-3 sm:gap-3.5"
          >
            {/* 1. Small mono label with blue availability dot */}
            {profile.availabilityStatus && (
              <div className="inline-flex items-center gap-space-sm px-3 py-0.5 rounded-full bg-surface border-1.5 border-ink text-ink shadow-sm">
                <span className="relative flex h-2 w-2" aria-hidden="true">
                  <span className={`absolute inline-flex h-full w-full rounded-full bg-accent opacity-75 ${shouldReduceMotion ? '' : 'animate-ping'}`} />
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-accent" />
                </span>
                <span className="font-mono text-[11px] font-bold text-ink uppercase tracking-wider">
                  {profile.availabilityStatus}
                </span>
              </div>
            )}

            {/* 2. Large heading from profile.js */}
            <h2 className="font-headline text-3xl sm:text-4xl text-ink font-extrabold tracking-tight">
              {profile.footerHeading}
            </h2>

            {/* 3. One supporting sentence */}
            <p className="font-body text-sm sm:text-base text-muted max-w-xl leading-snug">
              {profile.footerText}
            </p>

            {/* 4. Row of actions: copyable email button + secondary download resume */}
            <div className="flex flex-wrap items-center gap-3 pt-1">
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
          </motion.div>

          {/* Right Column: Pixel-art snake (bottom-aligned, max-h 180px-200px) */}
          <div className="w-full md:w-auto flex items-end justify-center md:justify-end shrink-0 self-end">
            <img
              src={snakeWebp}
              alt=""
              aria-hidden="true"
              width={972}
              height={880}
              loading="lazy"
              decoding="async"
              className="w-auto h-auto max-h-[120px] sm:max-h-[150px] md:max-h-[170px] xl:max-h-[190px] object-contain pointer-events-none select-none"
            />
          </div>
        </div>

        {/* Bottom Bar: Combined single-line that wraps on mobile */}
        <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-3 pt-3.5 border-t border-grid-line font-mono text-xs text-muted">
          <div className="flex flex-wrap items-center gap-x-3.5 sm:gap-x-5 gap-y-1.5">
            <span>
              © {currentYear} {profile.name}
            </span>

            <span className="hidden sm:inline text-grid-line" aria-hidden="true">•</span>

            {/* Combined Route Navigation */}
            <nav aria-label="Footer navigation" className="flex items-center gap-3 sm:gap-4">
              <Link
                to="/projects"
                className="hover:text-ink transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent rounded-sm"
              >
                Projects
              </Link>
              <Link
                to="/about"
                className="hover:text-ink transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent rounded-sm"
              >
                About
              </Link>
              {!isContactPage && (
                <Link
                  to="/contact"
                  className="hover:text-ink transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent rounded-sm"
                >
                  Contact
                </Link>
              )}
            </nav>

            {/* Social links */}
            {(hasGithub || hasLinkedin) && (
              <>
                <span className="hidden sm:inline text-grid-line" aria-hidden="true">•</span>
                <div className="flex items-center gap-3 sm:gap-4" aria-label="Social profiles">
                  {hasGithub && (
                    <a
                      href={profile.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`${profile.name} on GitHub (opens in a new tab)`}
                      className="hover:text-ink transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent rounded-sm"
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
                      className="hover:text-ink transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent rounded-sm"
                    >
                      LinkedIn
                    </a>
                  )}
                </div>
              </>
            )}
          </div>

          <div className="flex items-center gap-4">
            {profile.footerCredit && (
              <span className="text-[11px] text-muted tracking-tight hidden lg:inline">
                {profile.footerCredit}
              </span>
            )}

            <button
              type="button"
              onClick={handleBackToTop}
              aria-label="Back to top of page"
              className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-pill border border-ink text-ink hover:bg-ink hover:text-surface transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent font-mono text-xs font-semibold"
            >
              <span>Back to top</span>
              <span className="material-symbols-outlined text-[15px]" aria-hidden="true">arrow_upward</span>
            </button>
          </div>
        </div>

      </div>
    </footer>
  );
}

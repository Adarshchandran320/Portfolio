import React from 'react';
import { Link } from 'react-router-dom';
import { profile } from '../../data/profile';
import { isRealData } from '../../utils/projects';
import Button from '../common/Button';
import SplitText from '../effects/SplitText';

export default function Footer() {
  const hasEmail = Boolean(isRealData(profile.email) && profile.email);
  const hasGithub = Boolean(isRealData(profile.githubUrl) && profile.githubUrl);
  const hasLinkedin = Boolean(isRealData(profile.linkedinUrl) && profile.linkedinUrl);

  const handleBackToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    const mainContent = document.getElementById('main-content');
    if (mainContent) {
      mainContent.focus({ preventScroll: true });
    }
  };

  return (
    <footer className="w-full bg-canvas border-t border-grid-line pt-space-2xl pb-space-xl">
      <div className="max-w-[1360px] mx-auto px-margin-mobile md:px-margin flex flex-col gap-space-2xl">
        
        {/* Collaboration Banner Card */}
        <div className="rounded-2xl bg-surface border-1.5 border-ink p-space-xl md:p-space-2xl flex flex-col md:flex-row md:items-center justify-between gap-space-xl shadow-sm">
          <div className="max-w-2xl">
            <span className="font-mono text-xs uppercase text-accent tracking-widest block mb-2 font-bold">
              {'// COLLABORATE'}
            </span>
            <SplitText
              as="h2"
              text="Have an AI or Full-Stack project in mind? Let's build something extraordinary."
              className="font-headline text-2xl md:text-3xl text-ink font-extrabold tracking-tight"
            />
          </div>

          <Button
            to="/contact"
            variant="primary"
            size="lg"
            className="shrink-0"
            icon={<span className="material-symbols-outlined text-[19px]">arrow_outward</span>}
          >
            Start a Conversation
          </Button>
        </div>

        {/* Footer Metadata & Secondary Links */}
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-space-lg pt-space-lg text-muted border-t border-grid-line">
          <div className="flex flex-col gap-1">
            {hasEmail && (
              <a
                href={`mailto:${profile.email}`}
                className="font-mono text-xs text-ink font-bold hover:text-accent transition-colors"
              >
                {profile.email}
              </a>
            )}
            <span className="font-body text-xs text-muted">
              © {new Date().getFullYear()} {profile.name}. Built with Python &amp; AI spirit.
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-space-md text-xs font-medium font-body">
            <Link to="/projects" className="hover:text-accent transition-colors">
              Projects
            </Link>
            <Link to="/about" className="hover:text-accent transition-colors">
              About &amp; Skills
            </Link>
            <Link to="/contact" className="hover:text-accent transition-colors">
              Contact
            </Link>
            {hasGithub && (
              <a
                href={profile.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${profile.name} on GitHub (opens in a new tab)`}
                className="hover:text-accent transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent rounded-sm"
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
                className="hover:text-accent transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent rounded-sm"
              >
                LinkedIn
              </a>
            )}
            <button
              type="button"
              onClick={handleBackToTop}
              aria-label="Back to top of page"
              className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-pill border border-ink text-ink hover:bg-ink hover:text-surface transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent font-mono text-xs font-semibold ml-1"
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

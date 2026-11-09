import React, { useState } from 'react';
import { profile } from '../../data/profile';
import { isRealData } from '../../utils/projects';
import Button from '../common/Button';

export default function ChannelCard() {
  const [copiedEmail, setCopiedEmail] = useState(false);

  const hasEmail = Boolean(isRealData(profile.email) && profile.email);
  const hasGithub = Boolean(isRealData(profile.githubUrl) && profile.githubUrl);
  const hasLinkedin = Boolean(isRealData(profile.linkedinUrl) && profile.linkedinUrl);

  const handleCopyEmail = () => {
    if (!hasEmail) return;
    navigator.clipboard.writeText(profile.email);
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2500);
  };

  return (
    <div className="flex flex-col gap-space-md w-full">
      {/* Email Card */}
      {hasEmail && (
        <article className="bg-surface border-1.5 border-ink rounded-2xl p-space-lg shadow-sm flex flex-col gap-space-md">
          <div className="flex items-start justify-between">
            <div className="w-10 h-10 rounded-full bg-pill border border-ink text-ink flex items-center justify-center">
              <span className="material-symbols-outlined text-[20px]">alternate_email</span>
            </div>
            <span className="font-mono text-xs px-3 py-1 rounded-full bg-pill border border-ink text-ink font-bold">
              Primary Channel
            </span>
          </div>

          <div>
            <span className="font-mono text-xs text-muted uppercase tracking-wider font-bold block mb-1">
              Direct Inbox
            </span>
            <span className="font-mono text-sm font-bold text-ink break-all select-all">
              {profile.email}
            </span>
          </div>

          <div className="flex items-center gap-2 pt-space-xs">
            {/* Copy button with visible focus and aria-live status */}
            <Button
              variant="secondary"
              size="sm"
              onClick={handleCopyEmail}
              className="flex-1 justify-center"
              aria-label="Copy email address to clipboard"
              icon={
                <span className="material-symbols-outlined text-[16px]">
                  {copiedEmail ? 'check' : 'content_copy'}
                </span>
              }
              iconPosition="left"
            >
              {copiedEmail ? 'Copied!' : 'Copy Email'}
            </Button>

            {/* Screen reader live announcement */}
            <span className="sr-only" aria-live="polite">
              {copiedEmail ? 'Email copied to clipboard' : ''}
            </span>

            <Button
              href={`mailto:${profile.email}`}
              variant="primary"
              size="sm"
              className="px-3"
              aria-label="Send direct email"
            >
              <span className="material-symbols-outlined text-[18px]">send</span>
            </Button>
          </div>
        </article>
      )}

      {/* GitHub Card */}
      {hasGithub && (
        <a
          href={profile.githubUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`${profile.name} on GitHub (opens in a new tab)`}
          className="bg-surface border-1.5 border-ink rounded-2xl p-space-lg shadow-sm flex flex-col gap-space-sm group hover:border-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent transition-all"
        >
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-full bg-pill border border-ink text-ink flex items-center justify-center">
                <span className="material-symbols-outlined text-[18px]" aria-hidden="true">code</span>
              </div>
              <span className="font-mono text-xs uppercase text-muted font-bold">
                GitHub Profile
              </span>
            </div>
            <span className="material-symbols-outlined text-muted group-hover:text-accent group-hover:translate-x-0.5 transition-all text-[20px]" aria-hidden="true">
              arrow_outward
            </span>
          </div>
          <span className="font-headline text-base sm:text-lg font-bold text-ink group-hover:text-accent transition-colors">
            {profile.githubUrl.replace('https://', '')}
          </span>
          <p className="font-body text-xs text-muted">
            Inspect source repositories, Django REST API blueprints, and open-source contributions.
          </p>
        </a>
      )}

      {/* LinkedIn Card */}
      {hasLinkedin && (
        <a
          href={profile.linkedinUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`${profile.name} on LinkedIn (opens in a new tab)`}
          className="bg-surface border-1.5 border-ink rounded-2xl p-space-lg shadow-sm flex flex-col gap-space-sm group hover:border-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent transition-all"
        >
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-full bg-pill border border-ink text-ink flex items-center justify-center">
                <span className="material-symbols-outlined text-[18px]" aria-hidden="true">share</span>
              </div>
              <span className="font-mono text-xs uppercase text-muted font-bold">
                LinkedIn Profile
              </span>
            </div>
            <span className="material-symbols-outlined text-muted group-hover:text-accent group-hover:translate-x-0.5 transition-all text-[20px]" aria-hidden="true">
              arrow_outward
            </span>
          </div>
          <span className="font-headline text-base sm:text-lg font-bold text-ink group-hover:text-accent transition-colors">
            {profile.linkedinUrl.replace('https://', '')}
          </span>
          <p className="font-body text-xs text-muted">
            Connect for engineering opportunities, professional updates, and collaborations.
          </p>
        </a>
      )}

      {/* Base Location Card (Strictly no home address) */}
      {profile.location && (
        <article className="bg-surface border-1.5 border-ink rounded-2xl p-space-lg shadow-sm flex items-center gap-space-md">
          <div className="w-10 h-10 rounded-full bg-pill border border-ink text-ink flex items-center justify-center shrink-0">
            <span className="material-symbols-outlined text-[20px]" aria-hidden="true">location_on</span>
          </div>
          <div className="flex flex-col">
            <span className="font-mono text-[11px] text-muted uppercase font-bold">
              Base Location
            </span>
            <span className="font-headline text-sm sm:text-base font-bold text-ink">
              {profile.location}
            </span>
          </div>
        </article>
      )}
    </div>
  );
}

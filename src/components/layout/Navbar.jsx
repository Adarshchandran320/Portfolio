import React, { useState } from 'react';
import { NavLink, Link } from 'react-router-dom';
import { profile } from '../../data/profile';
import { isRealData } from '../../utils/projects';
import Tag from '../common/Tag';
import Button from '../common/Button';

export default function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navLinks = [
    { name: 'Projects', to: '/projects' },
    { name: 'About', to: '/about' },
    { name: 'Contact', to: '/contact' },
  ];

  const hasResume = Boolean(isRealData(profile.resumePath) && profile.resumePath);
  const hasGithub = Boolean(isRealData(profile.githubUrl) && profile.githubUrl);
  const hasLinkedin = Boolean(isRealData(profile.linkedinUrl) && profile.linkedinUrl);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-canvas/90 backdrop-blur-md border-b border-grid-line">
      <div className="h-20 max-w-[1360px] mx-auto px-margin-mobile md:px-margin flex items-center justify-between gap-space-md">
        
        {/* Brand / Logo */}
        <div className="flex items-center gap-space-md">
          <Link to="/" className="flex items-center gap-space-sm group">
            <span className="font-headline text-lg sm:text-xl font-extrabold tracking-tight text-ink group-hover:text-accent transition-colors">
              {profile.name.toUpperCase()}
            </span>
            <Tag variant="default" size="sm" className="hidden lg:inline-flex">
              {profile.shortTitle}
            </Tag>
          </Link>
        </div>

        {/* Desktop Navigation Links */}
        <nav className="hidden md:flex items-center gap-space-lg" aria-label="Main Navigation">
          {navLinks.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              className={({ isActive }) =>
                `transition-colors font-body text-sm font-medium relative py-1 ${
                  isActive
                    ? 'text-accent font-bold after:absolute after:bottom-0 after:left-0 after:w-full after:h-0.5 after:bg-accent'
                    : 'text-muted hover:text-ink'
                }`
              }
            >
              {link.name}
            </NavLink>
          ))}
        </nav>

        {/* Right Action Icons & Buttons */}
        <div className="flex items-center gap-2 sm:gap-space-sm">
          {/* Resume Download Button */}
          {hasResume && (
            <Button
              href={profile.resumePath}
              variant="secondary"
              size="sm"
              download="Adarsh_Chandran_Resume.pdf"
              className="hidden sm:inline-flex"
              icon={<span className="material-symbols-outlined text-[16px]">download</span>}
              iconPosition="left"
            >
              Resume
            </Button>
          )}

          {/* GitHub Icon Link */}
          {hasGithub && (
            <a
              href={profile.githubUrl}
              target="_blank"
              rel="noreferrer noopener"
              aria-label="GitHub Profile"
              className="w-9 h-9 rounded-full bg-pill border-1.5 border-ink text-ink hover:bg-ink hover:text-surface flex items-center justify-center transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
            >
              <span className="material-symbols-outlined text-[17px]">code</span>
            </a>
          )}

          {/* LinkedIn Icon Link */}
          {hasLinkedin && (
            <a
              href={profile.linkedinUrl}
              target="_blank"
              rel="noreferrer noopener"
              aria-label="LinkedIn Profile"
              className="w-9 h-9 rounded-full bg-pill border-1.5 border-ink text-ink hover:bg-ink hover:text-surface flex items-center justify-center transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
            >
              <span className="material-symbols-outlined text-[17px]">share</span>
            </a>
          )}

          {/* Contact CTA Button */}
          <Button
            to="/contact"
            variant="primary"
            size="sm"
            className="hidden xs:inline-flex"
            icon={<span className="material-symbols-outlined text-[16px]">arrow_forward</span>}
          >
            Let's Talk
          </Button>

          {/* Mobile Menu Toggle Button */}
          <button
            type="button"
            className="md:hidden w-9 h-9 rounded-full bg-surface border-1.5 border-ink text-ink flex items-center justify-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileMenuOpen}
          >
            <span className="material-symbols-outlined text-[20px]">
              {mobileMenuOpen ? 'close' : 'menu'}
            </span>
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden border-t border-grid-line bg-canvas px-margin-mobile py-space-md flex flex-col gap-space-md animate-in slide-in-from-top-2 duration-200">
          <nav className="flex flex-col gap-space-sm" aria-label="Mobile Navigation">
            {navLinks.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                onClick={() => setMobileMenuOpen(false)}
                className={({ isActive }) =>
                  `px-3 py-2 rounded-lg font-headline text-base ${
                    isActive
                      ? 'bg-surface font-bold text-accent border border-accent/20'
                      : 'text-ink hover:bg-surface-container-low'
                  }`
                }
              >
                {link.name}
              </NavLink>
            ))}
          </nav>

          <div className="pt-space-xs border-t border-grid-line flex flex-col gap-2">
            {hasResume && (
              <Button
                href={profile.resumePath}
                variant="secondary"
                download="Adarsh_Chandran_Resume.pdf"
                className="w-full justify-center"
                icon={<span className="material-symbols-outlined text-[16px]">download</span>}
                iconPosition="left"
              >
                Download Resume
              </Button>
            )}
            <Button
              to="/contact"
              variant="primary"
              className="w-full justify-center"
              onClick={() => setMobileMenuOpen(false)}
              icon={<span className="material-symbols-outlined text-[16px]">arrow_forward</span>}
            >
              Let's Talk
            </Button>
          </div>
        </div>
      )}
    </header>
  );
}

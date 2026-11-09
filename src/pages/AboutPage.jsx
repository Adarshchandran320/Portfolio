import React from 'react';
import SEO from '../components/seo/SEO';
import PageTransition from '../components/layout/PageTransition';
import Tag from '../components/common/Tag';
import Button from '../components/common/Button';
import { profile } from '../data/profile';
import { skills } from '../data/skills';

export default function AboutPage() {
  return (
    <PageTransition>
      <SEO
        title="About & Skills"
        description="Learn about Adarsh Chandran, full-stack engineer and applied AI builder based in Trivandrum, India."
      />

      <div className="max-w-[1360px] mx-auto px-margin-mobile md:px-margin py-space-xl flex flex-col gap-space-2xl">
        {/* Header */}
        <div className="flex flex-col gap-space-md max-w-4xl">
          <div className="inline-flex items-center gap-space-xs self-start px-3 py-1 rounded-full bg-pill border-1.5 border-ink text-ink font-mono text-xs font-bold uppercase tracking-wider">
            <span className="w-2 h-2 rounded-full bg-accent animate-pulse" />
            <span>ABOUT ME &amp; EXPERTISE</span>
          </div>

          <h1 className="font-headline text-3xl sm:text-4xl lg:text-5xl text-ink tracking-tight font-extrabold leading-[1.08]">
            Building at the intersection of{' '}
            <span className="text-accent underline decoration-2 decoration-accent/40 underline-offset-4">
              robust backend architecture
            </span>{' '}
            and intelligent AI agents.
          </h1>

          <p className="font-body text-base sm:text-lg text-muted max-w-3xl leading-relaxed">
            {profile.bio}
          </p>

          <div className="flex flex-wrap items-center gap-space-md pt-space-xs">
            <Button
              href={profile.resumePath}
              variant="primary"
              size="md"
              download="Adarsh_Chandran_Resume.pdf"
              icon={<span className="material-symbols-outlined text-[19px]">download</span>}
              iconPosition="left"
            >
              Download Complete Resume
            </Button>
            <Button to="/contact" variant="secondary" size="md">
              Discuss an Opportunity
            </Button>
          </div>
        </div>

        {/* Experience & Education Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-space-xl">
          {/* Active Experience Card */}
          <div className="lg:col-span-7 rounded-2xl bg-surface border-1.5 border-ink p-space-xl flex flex-col gap-space-md shadow-sm">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-grid-line pb-space-sm">
              <div>
                <span className="font-mono text-xs text-accent font-bold uppercase tracking-wider">
                  Professional Experience
                </span>
                <h2 className="font-headline text-xl font-bold text-ink">
                  {profile.internship.role}
                </h2>
                <p className="font-body text-xs text-muted">
                  {profile.internship.organization} • {profile.internship.location}
                </p>
              </div>
              <Tag variant="default" size="sm" className="self-start sm:self-auto font-bold">
                {profile.internship.duration}
              </Tag>
            </div>

            <ul className="flex flex-col gap-2 font-body text-sm text-ink list-disc list-inside">
              {profile.internship.highlights.map((h, i) => (
                <li key={i} className="leading-relaxed">
                  {h}
                </li>
              ))}
            </ul>
          </div>

          {/* Education Card (Strictly no DOB, no CGPA) */}
          <div className="lg:col-span-5 rounded-2xl bg-surface border-1.5 border-ink p-space-xl flex flex-col gap-space-md shadow-sm">
            <div className="border-b border-grid-line pb-space-sm">
              <span className="font-mono text-xs text-accent font-bold uppercase tracking-wider">
                Academic Foundation
              </span>
              <h2 className="font-headline text-xl font-bold text-ink">
                {profile.education.degree}
              </h2>
              <div className="flex items-center justify-between text-xs text-muted mt-1">
                <span>{profile.education.institution}</span>
                <Tag variant="default" size="sm" className="font-bold">
                  {profile.education.years}
                </Tag>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {profile.education.focus.map((item, idx) => (
                <div key={idx} className="p-2.5 rounded-xl bg-canvas border border-grid-line flex flex-col">
                  <span className="font-headline text-xs font-bold text-ink">
                    {item.topic}
                  </span>
                  <span className="font-mono text-[10px] text-muted">
                    {item.note}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Skills Preview */}
        <div className="rounded-2xl bg-surface border-1.5 border-ink p-space-xl shadow-sm flex flex-col gap-space-lg">
          <div>
            <span className="font-mono text-xs text-accent font-bold uppercase tracking-wider">
              {'// ARSENAL'}
            </span>
            <h2 className="font-headline text-2xl font-bold text-ink">
              Core Technical Skills
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-space-lg">
            <div className="flex flex-col gap-2">
              <span className="font-mono text-xs font-bold text-ink uppercase">Web &amp; Systems</span>
              <div className="flex flex-wrap gap-1.5">
                {skills.web.map((s) => (
                  <Tag key={s} variant="default" size="sm">{s}</Tag>
                ))}
              </div>
            </div>

            <div className="flex flex-col gap-2">
              <span className="font-mono text-xs font-bold text-accent uppercase">AI &amp; Data Science</span>
              <div className="flex flex-wrap gap-1.5">
                {skills.aiData.map((s) => (
                  <Tag key={s} variant="default" size="sm">{s}</Tag>
                ))}
              </div>
            </div>

            <div className="flex flex-col gap-2">
              <span className="font-mono text-xs font-bold text-ink uppercase">Tools &amp; Workflows</span>
              <div className="flex flex-wrap gap-1.5">
                {skills.tools.map((s) => (
                  <Tag key={s} variant="default" size="sm">{s}</Tag>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </PageTransition>
  );
}

import React from 'react';
import { useParams, Link } from 'react-router-dom';
import SEO from '../components/seo/SEO';
import PageTransition from '../components/layout/PageTransition';
import Tag from '../components/common/Tag';
import Button from '../components/common/Button';
import ProjectMetrics from '../components/project/ProjectMetrics';
import ProjectProblem from '../components/project/ProjectProblem';
import ProjectArchitecture from '../components/project/ProjectArchitecture';
import ProjectScreens from '../components/project/ProjectScreens';
import ProjectChallenges from '../components/project/ProjectChallenges';
import ProjectOutcome from '../components/project/ProjectOutcome';
import ProjectNav from '../components/project/ProjectNav';
import NotFoundPage from './NotFoundPage';

import { projects } from '../data/projects';
import {
  getProjectBySlug,
  isCaseStudyAccessible,
  isRealData,
  getAdjacentProjects,
} from '../utils/projects';

export default function ProjectDetailPage() {
  const { slug } = useParams();
  const project = getProjectBySlug(projects, slug);

  // If unknown slug or caseStudy: false, render 404 page directly
  if (!project || !isCaseStudyAccessible(project)) {
    return <NotFoundPage />;
  }

  const hasLiveUrl = isRealData(project.liveUrl) && Boolean(project.liveUrl);
  const hasGithubUrl = isRealData(project.githubUrl) && Boolean(project.githubUrl);
  const hasDate = isRealData(project.date) && Boolean(project.date);
  const hasTimeline = isRealData(project.timeline) && Boolean(project.timeline);
  const hasSummary = isRealData(project.summary) && Boolean(project.summary);
  const hasWhatIBuilt = isRealData(project.whatIBuilt) && Array.isArray(project.whatIBuilt);

  // Adjacent project navigation
  const { prevProject, nextProject } = getAdjacentProjects(projects, slug);

  return (
    <PageTransition>
      <SEO
        title={`${project.title} | Case Study`}
        description={project.subtitle}
      />

      <div className="w-full bg-canvas grid-bg min-h-screen py-space-xl">
        <div className="relative w-full max-w-[1360px] mx-auto px-margin-mobile md:px-margin flex flex-col gap-space-2xl">
          
          {/* 1. Header Area */}
          <header className="flex flex-col gap-space-md">
            {/* Breadcrumb & Tag Row */}
            <div className="flex flex-wrap items-center justify-between gap-space-sm">
              <div className="flex items-center gap-space-xs font-mono text-xs text-muted font-medium">
                <Link to="/" className="hover:text-accent transition-colors flex items-center gap-1 font-semibold text-ink">
                  <span className="material-symbols-outlined text-[16px]">home</span>
                  <span>Home</span>
                </Link>
                <span className="text-border-light">/</span>
                <Link to="/projects" className="hover:text-accent transition-colors font-semibold text-ink">
                  Projects
                </Link>
                <span className="text-border-light">/</span>
                <span className="text-muted truncate max-w-[200px] sm:max-w-md">{project.title}</span>
              </div>

              <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-surface border-1.5 border-ink text-ink font-mono text-xs font-bold shadow-sm">
                <span className="w-2 h-2 rounded-full bg-accent" />
                <span>{project.tagline}</span>
              </div>
            </div>

            {/* Headline & Subtitle */}
            <div className="max-w-5xl">
              <h1 className="font-headline text-3xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-ink leading-[1.08] mb-space-sm">
                {project.title}
              </h1>
              <p className="font-body text-base sm:text-lg text-muted max-w-3xl leading-relaxed">
                {project.subtitle}
              </p>
            </div>

            {/* Action Buttons (Render ONLY if URL exists; hide when null) */}
            {(hasLiveUrl || hasGithubUrl) && (
              <div className="flex flex-wrap items-center gap-space-md pt-space-xs">
                {hasLiveUrl && (
                  <Button
                    href={project.liveUrl}
                    variant="primary"
                    size="md"
                    target="_blank"
                    icon={<span className="material-symbols-outlined text-[18px]">arrow_outward</span>}
                  >
                    Launch Live Demo
                  </Button>
                )}
                {hasGithubUrl && (
                  <Button
                    href={project.githubUrl}
                    variant="secondary"
                    size="md"
                    target="_blank"
                    icon={<span className="material-symbols-outlined text-[18px]">code</span>}
                  >
                    View Repository
                  </Button>
                )}
              </div>
            )}

            {/* Metadata Bento Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-space-md pt-space-md">
              <div className="rounded-2xl bg-surface border-1.5 border-ink p-space-lg flex flex-col justify-between shadow-sm">
                <span className="font-mono text-xs uppercase text-muted tracking-wider font-bold block mb-1">
                  Role
                </span>
                <div className="font-headline text-lg font-bold text-ink">
                  {project.role}
                </div>
              </div>

              {hasTimeline && (
                <div className="rounded-2xl bg-surface border-1.5 border-ink p-space-lg flex flex-col justify-between shadow-sm">
                  <span className="font-mono text-xs uppercase text-muted tracking-wider font-bold block mb-1">
                    Timeline
                  </span>
                  <div className="font-headline text-lg font-bold text-ink">
                    {project.timeline}
                  </div>
                </div>
              )}

              {hasDate && (
                <div className="rounded-2xl bg-surface border-1.5 border-ink p-space-lg flex flex-col justify-between shadow-sm">
                  <span className="font-mono text-xs uppercase text-muted tracking-wider font-bold block mb-1">
                    Date
                  </span>
                  <div className="font-headline text-lg font-bold text-ink">
                    {project.date}
                  </div>
                </div>
              )}

              <div className={`rounded-2xl bg-surface border-1.5 border-ink p-space-lg flex flex-col justify-between shadow-sm ${!hasTimeline && !hasDate ? 'sm:col-span-2 lg:col-span-3' : 'lg:col-span-2'}`}>
                <span className="font-mono text-xs uppercase text-muted tracking-wider font-bold block mb-2">
                  Stack
                </span>
                <div className="flex flex-wrap gap-1.5">
                  {project.stack.map((item) => (
                    <Tag key={item} variant="default" size="sm">
                      {item}
                    </Tag>
                  ))}
                </div>
              </div>
            </div>
          </header>

          {/* 2. Summary & Deliverables Section (Render ONLY if present) */}
          {(hasSummary || hasWhatIBuilt) && (
            <section className="py-space-xl border-t border-grid-line">
              <div className="rounded-2xl bg-surface border-1.5 border-ink p-space-xl md:p-space-2xl shadow-sm flex flex-col gap-space-lg">
                <div>
                  <span className="font-mono text-xs uppercase text-accent font-bold tracking-widest block mb-1">
                    {'// OVERVIEW'}
                  </span>
                  <h2 className="font-headline text-2xl md:text-3xl text-ink font-extrabold tracking-tight">
                    Project Overview &amp; Execution
                  </h2>
                </div>

                {hasSummary && (
                  <p className="font-body text-base text-ink leading-relaxed">
                    {project.summary}
                  </p>
                )}

                {hasWhatIBuilt && (
                  <div className="pt-space-md border-t border-grid-line flex flex-col gap-space-sm">
                    <span className="font-mono text-xs uppercase text-ink font-bold tracking-wider">
                      Key Capabilities Delivered:
                    </span>
                    <ul className="grid grid-cols-1 md:grid-cols-2 gap-space-sm font-body text-sm text-ink list-none p-0">
                      {project.whatIBuilt.map((item, idx) => (
                        <li key={idx} className="flex items-start gap-2 p-space-xs">
                          <span className="material-symbols-outlined text-accent text-[18px] shrink-0 mt-0.5">
                            check_circle
                          </span>
                          <span className="leading-relaxed">{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            </section>
          )}

          {/* 3. Metrics Section */}
          <ProjectMetrics metrics={project.metrics} />

          {/* 4. Problem & Pain Points Section */}
          <ProjectProblem problem={project.problem} />

          {/* 5. Architecture Breakdown Section */}
          <ProjectArchitecture architecture={project.architecture} />

          {/* 6. Screens Gallery Section */}
          <ProjectScreens screens={project.screens} slug={project.slug} />

          {/* 7. Challenges & Solutions Section */}
          <ProjectChallenges challenges={project.challenges} />

          {/* 8. Outcome & Key Takeaways Section */}
          <ProjectOutcome outcome={project.outcome} />

          {/* 9. Previous / Next Project Navigation */}
          <ProjectNav prevProject={prevProject} nextProject={nextProject} />

        </div>
      </div>
    </PageTransition>
  );
}

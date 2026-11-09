import React, { useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import SEO from '../components/seo/SEO';
import PageTransition from '../components/layout/PageTransition';
import SectionHeading from '../components/common/SectionHeading';
import ProjectCard from '../components/home/ProjectCard';
import { projects } from '../data/projects';
import {
  getVisibleProjects,
  getUniqueStackTags,
  filterProjectsByTag,
} from '../utils/projects';

export default function ProjectsPage() {
  const shouldReduceMotion = useReducedMotion();
  const [selectedTag, setSelectedTag] = useState('All');

  // 1. Get visible projects (caseStudy !== false OR has liveUrl/githubUrl), sorted by date
  const visibleProjects = getVisibleProjects(projects);

  // 2. Generate unique stack tags automatically
  const uniqueTags = ['All', ...getUniqueStackTags(visibleProjects)];

  // 3. Filter projects client-side
  const filteredProjects = filterProjectsByTag(visibleProjects, selectedTag);

  // Show filter chips row ONLY when there are more than 6 projects
  const showFilterChips = visibleProjects.length > 6;

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: shouldReduceMotion ? 0 : 0.08,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: shouldReduceMotion ? 0 : 16 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: shouldReduceMotion ? 0 : 0.35,
        ease: 'easeOut',
      },
    },
  };

  return (
    <PageTransition>
      <SEO
        title="Projects & Case Studies"
        description="Comprehensive portfolio of software engineering projects, AI-powered applications, and full-stack systems by Adarsh Chandran."
      />

      <div className="w-full bg-canvas grid-bg min-h-screen py-space-xl md:py-space-2xl">
        <div className="max-w-[1360px] mx-auto px-margin-mobile md:px-margin flex flex-col gap-space-2xl">
          
          {/* Header */}
          <div className="flex flex-col gap-space-md">
            <SectionHeading
              kicker="// ENGINEERING ARCHIVE"
              title="All Projects &amp; Case Studies"
              description="A complete catalog of full-stack platforms, autonomous RAG architectures, machine learning models, and production web systems."
            />

            {/* Filter Chips (Visible ONLY when > 6 projects) */}
            {showFilterChips && (
              <div
                className="flex flex-wrap items-center gap-2 pt-space-xs"
                role="toolbar"
                aria-label="Filter projects by technology stack"
              >
                <span className="font-mono text-xs uppercase text-muted font-bold mr-1">
                  Filter by Stack:
                </span>
                {uniqueTags.map((tag) => {
                  const isActive = selectedTag === tag;
                  return (
                    <button
                      key={tag}
                      type="button"
                      onClick={() => setSelectedTag(tag)}
                      aria-pressed={isActive}
                      className={`px-3 py-1 rounded-full font-mono text-xs transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent ${
                        isActive
                          ? 'bg-accent text-surface border border-accent font-bold shadow-sm'
                          : 'bg-surface border-1.5 border-ink text-ink hover:bg-pill font-medium'
                      }`}
                    >
                      {tag}
                    </button>
                  );
                })}
              </div>
            )}
          </div>

          {/* Project Cards Grid */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            key={selectedTag}
            className="grid grid-cols-1 lg:grid-cols-12 gap-space-xl"
          >
            {filteredProjects.length === 0 ? (
              <div className="lg:col-span-12 p-space-2xl rounded-2xl bg-surface border-1.5 border-ink text-center flex flex-col items-center gap-space-sm shadow-sm">
                <span className="material-symbols-outlined text-4xl text-muted">search_off</span>
                <h3 className="font-headline text-xl font-bold text-ink">No matching projects found</h3>
                <p className="font-body text-sm text-muted">No projects found with the "{selectedTag}" stack filter.</p>
                <button
                  type="button"
                  onClick={() => setSelectedTag('All')}
                  className="mt-2 px-4 py-1.5 rounded-full bg-ink text-surface font-headline text-xs font-bold hover:bg-accent transition-colors"
                >
                  Reset Filter
                </button>
              </div>
            ) : (
              filteredProjects.map((project, index) => {
                // If viewing all projects, first card can be flagship (12 cols) for prominence
                const isFirst = index === 0 && selectedTag === 'All';
                const colSpan = isFirst ? 'lg:col-span-12' : 'lg:col-span-6';

                return (
                  <motion.div key={project.slug} variants={itemVariants} className={colSpan}>
                    <ProjectCard project={project} isFlagship={isFirst} />
                  </motion.div>
                );
              })
            )}
          </motion.div>

        </div>
      </div>
    </PageTransition>
  );
}

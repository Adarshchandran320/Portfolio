import React from 'react';
import { motion } from 'framer-motion';
import { projects } from '../../data/projects';
import { getFeaturedProjects } from '../../utils/projects';
import { useMotionPreference } from '../../hooks/useMotionPreference';
import SectionHeading from '../common/SectionHeading';
import ProjectCard from './ProjectCard';

export default function FeaturedProjects() {
  const { staggerContainerVariant, fadeUpVariant, viewportOnce } = useMotionPreference();
  const featuredList = getFeaturedProjects(projects, 4);

  return (
    <section id="featured-projects" className="w-full bg-canvas grid-bg py-space-2xl md:py-space-3xl scroll-mt-24">
      <div className="max-w-[1360px] mx-auto px-margin-mobile md:px-margin flex flex-col gap-space-2xl">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-space-md">
          <SectionHeading
            kicker="// 01 • CURATED CASE STUDIES"
            title="Featured Projects"
            description="Production-grade applications combining robust backend services, stateful database operations, and high-performance AI inference layers."
          />
        </div>

        {/* Project Grid */}
        <motion.div
          variants={staggerContainerVariant}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          className="grid grid-cols-1 lg:grid-cols-12 gap-space-xl"
        >
          {featuredList.map((project, index) => {
            const isFlagship = index === 0;
            const colSpan = index === 0 || index === 3 ? 'lg:col-span-12' : 'lg:col-span-6';

            return (
              <motion.div key={project.slug} variants={fadeUpVariant} className={colSpan}>
                <ProjectCard project={project} isFlagship={isFlagship} />
              </motion.div>
            );
          })}
        </motion.div>

      </div>
    </section>
  );
}

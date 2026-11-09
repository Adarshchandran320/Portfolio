import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { projects } from '../../data/projects';
import { getFeaturedProjects } from '../../utils/projects';
import SectionHeading from '../common/SectionHeading';
import ProjectCard from './ProjectCard';

export default function FeaturedProjects() {
  const shouldReduceMotion = useReducedMotion();
  const featuredList = getFeaturedProjects(projects, 4);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: shouldReduceMotion ? 0 : 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: shouldReduceMotion ? 0 : 16 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: shouldReduceMotion ? 0 : 0.4,
        ease: 'easeOut',
      },
    },
  };

  return (
    <section id="featured-projects" className="w-full bg-canvas grid-bg py-space-2xl md:py-space-3xl">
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
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
          className="grid grid-cols-1 lg:grid-cols-12 gap-space-xl"
        >
          {featuredList.map((project, index) => {
            // Index 0: Flagship Hero Card (12 cols)
            // Index 1, 2: Two 6-col Cards
            // Index 3: 12-col Card
            const isFlagship = index === 0;
            const colSpan = index === 0 || index === 3 ? 'lg:col-span-12' : 'lg:col-span-6';

            return (
              <motion.div key={project.slug} variants={itemVariants} className={colSpan}>
                <ProjectCard project={project} isFlagship={isFlagship} />
              </motion.div>
            );
          })}
        </motion.div>

      </div>
    </section>
  );
}

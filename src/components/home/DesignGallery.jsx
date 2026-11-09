import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { visualWorks } from '../../data/visualWork';
import SectionHeading from '../common/SectionHeading';
import Tag from '../common/Tag';

export default function DesignGallery() {
  const shouldReduceMotion = useReducedMotion();

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: shouldReduceMotion ? 0 : 0.1,
      },
    },
  };

  const cardVariants = {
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
    <section className="w-full bg-canvas grid-bg py-space-2xl md:py-space-3xl">
      <div className="max-w-[1360px] mx-auto px-margin-mobile md:px-margin flex flex-col gap-space-2xl">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-space-md">
          <SectionHeading
            kicker="// 03 • DESIGN & BRAND VERSATILITY"
            title="Visual & Poster Work"
            description="Engineers with strong design intuition build superior software. A curated collection of poster layouts, typographic explorations, and event branding created with Canva & Affinity."
          />
        </div>

        {/* 3 Visual Showcase Cards */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
          className="grid grid-cols-1 md:grid-cols-3 gap-space-lg"
        >
          {visualWorks.map((work) => (
            <motion.article
              key={work.id}
              variants={cardVariants}
              className="rounded-2xl bg-surface border-1.5 border-ink overflow-hidden group flex flex-col hover:shadow-xl transition-all duration-300"
            >
              {/* Media Container with 4:5 Aspect Ratio */}
              <div className="relative aspect-[4/5] bg-surface-container-low overflow-hidden">
                <img
                  src={work.imageUrl}
                  alt={work.alt}
                  loading="lazy"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                
                {/* Category Pill Overlay */}
                <div className="absolute top-space-md left-space-md">
                  <Tag variant="white" size="sm">
                    {work.category}
                  </Tag>
                </div>
              </div>

              {/* Text Description */}
              <div className="p-space-lg flex flex-col gap-1.5 flex-1 justify-between bg-surface">
                <div>
                  <h3 className="font-headline text-lg font-bold text-ink group-hover:text-accent transition-colors">
                    {work.title}
                  </h3>
                  <p className="font-body text-xs sm:text-sm text-muted mt-1 leading-relaxed">
                    {work.description}
                  </p>
                </div>

                <div className="pt-space-xs border-t border-grid-line mt-2">
                  <span className="font-mono text-[11px] text-muted font-medium">
                    {work.tools}
                  </span>
                </div>
              </div>
            </motion.article>
          ))}
        </motion.div>

      </div>
    </section>
  );
}

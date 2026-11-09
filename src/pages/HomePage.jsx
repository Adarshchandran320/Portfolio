import React, { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import SEO from '../components/seo/SEO';
import PageTransition from '../components/layout/PageTransition';
import Hero from '../components/home/Hero';
import SkillsStrip from '../components/home/SkillsStrip';
import FeaturedProjects from '../components/home/FeaturedProjects';
import AboutTeaser from '../components/home/AboutTeaser';
import DesignGallery from '../components/home/DesignGallery';
import ContactCTA from '../components/home/ContactCTA';
import { profile } from '../data/profile';

export default function HomePage({ scrollToProjects = false }) {
  const location = useLocation();

  useEffect(() => {
    if (scrollToProjects || location.hash === '#featured-projects') {
      const element = document.getElementById('featured-projects');
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
      }
    }
  }, [scrollToProjects, location.hash]);

  return (
    <PageTransition>
      <SEO
        title="Home"
        description={profile.heroSubtitle}
      />

      <div className="flex flex-col w-full">
        {/* 1. Hero Section */}
        <Hero />

        {/* 2. Skills & Capabilities Strip */}
        <SkillsStrip />

        {/* 3. Featured Projects Showcase */}
        <FeaturedProjects />

        {/* 4. About Teaser & Philosophy */}
        <AboutTeaser />

        {/* 5. Design & Visual Work Gallery */}
        <DesignGallery />

        {/* 6. Ready to Hire / Direct Contact CTA */}
        <ContactCTA />
      </div>
    </PageTransition>
  );
}

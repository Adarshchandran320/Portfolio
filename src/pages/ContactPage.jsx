import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import SEO from '../components/seo/SEO';
import PageTransition from '../components/layout/PageTransition';
import ContactForm from '../components/contact/ContactForm';
import ChannelCard from '../components/contact/ChannelCard';
import { profile } from '../data/profile';

export default function ContactPage() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <PageTransition>
      <SEO
        title="Contact"
        description="Get in touch with Adarsh Chandran for junior full-stack developer and AI engineering roles."
      />

      <div className="max-w-[1360px] mx-auto px-margin-mobile md:px-margin py-space-xl md:py-space-2xl flex flex-col gap-space-2xl">
        {/* Availability Header */}
        <motion.div
          initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: shouldReduceMotion ? 0 : 0.4 }}
          className="flex flex-col gap-space-md max-w-4xl"
        >
          {profile.availabilityStatus && (
            <div className="inline-flex items-center gap-2.5 self-start px-3.5 py-1 rounded-full bg-pill border-1.5 border-ink text-ink shadow-sm">
              <span className="relative flex h-2.5 w-2.5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-accent opacity-75" />
                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-accent" />
              </span>
              <span className="font-mono text-xs uppercase tracking-wider text-ink font-bold">
                {profile.availabilityStatus}
              </span>
            </div>
          )}

          <h1 className="font-headline text-3xl sm:text-4xl lg:text-5xl font-extrabold text-ink tracking-tight">
            Let's build something{' '}
            <span className="text-accent underline decoration-2 decoration-ink underline-offset-8">
              exceptional
            </span>{' '}
            together.
          </h1>

          <p className="font-body text-base sm:text-lg text-muted max-w-2xl leading-relaxed">
            Whether you have an opening on your engineering team, an AI project in mind, or want to discuss Python architectures — my inbox is always open.
          </p>
        </motion.div>

        {/* Form and Channel Grid */}
        <section aria-label="Contact options" className="grid grid-cols-1 lg:grid-cols-12 gap-space-xl items-start">
          {/* Left: Contact Form */}
          <div className="lg:col-span-7">
            <ContactForm />
          </div>

          {/* Right: Direct Channels */}
          <div className="lg:col-span-5">
            <ChannelCard />
          </div>
        </section>
      </div>
    </PageTransition>
  );
}

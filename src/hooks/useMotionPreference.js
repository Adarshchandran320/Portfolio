import { useReducedMotion } from 'framer-motion';

/**
 * Shared motion preference hook ensuring uniform compliance with prefers-reduced-motion.
 * Animates strictly transform and opacity; never animates layout dimensions (width, height, top, left).
 */
export function useMotionPreference() {
  const shouldReduceMotion = useReducedMotion();

  // Scroll reveal variant: fade up 24px, 0.5s ease-out, viewport once: true
  const fadeUpVariant = {
    hidden: {
      opacity: 0,
      y: shouldReduceMotion ? 0 : 24,
    },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: shouldReduceMotion ? 0 : 0.5,
        ease: 'easeOut',
      },
    },
  };

  // Stagger container variant for grids: stagger 0.08s
  const staggerContainerVariant = {
    hidden: {
      opacity: shouldReduceMotion ? 1 : 0,
    },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: shouldReduceMotion ? 0 : 0.08,
      },
    },
  };

  // Hero headline word-by-word reveal: 0.8s max total
  const wordRevealVariant = {
    hidden: {
      opacity: 0,
      y: shouldReduceMotion ? 0 : 12,
    },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: shouldReduceMotion ? 0 : 0.25,
        ease: 'easeOut',
      },
    },
  };

  // Page route transition: 0.25s fade
  const pageTransitionVariant = {
    initial: {
      opacity: 0,
    },
    animate: {
      opacity: 1,
      transition: {
        duration: 0.25,
        ease: 'easeOut',
      },
    },
    exit: {
      opacity: 0,
      transition: {
        duration: 0.15,
        ease: 'easeIn',
      },
    },
  };

  // Hover states: cards lift 4px, buttons scale 1.02
  const cardHoverProps = shouldReduceMotion
    ? {}
    : {
        whileHover: { y: -4, transition: { duration: 0.2, ease: 'easeOut' } },
      };

  const buttonHoverProps = shouldReduceMotion
    ? {}
    : {
        whileHover: { scale: 1.02, transition: { duration: 0.15, ease: 'easeOut' } },
        whileTap: { scale: 0.98 },
      };

  return {
    shouldReduceMotion,
    fadeUpVariant,
    staggerContainerVariant,
    wordRevealVariant,
    pageTransitionVariant,
    cardHoverProps,
    buttonHoverProps,
    viewportOnce: { once: true, margin: '-40px' },
  };
}

export default useMotionPreference;

import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';

/**
 * SplitText component for accessible, staggered word-by-word reveal animations.
 *
 * Accessibility:
 * - Parent container declares aria-label={text} so screen readers announce
 *   the entire heading as a single natural sentence, rather than individual words.
 * - Split animated elements declare aria-hidden="true".
 * - Under prefers-reduced-motion: reduce, renders static unmasked plain text with zero animation.
 *
 * Layout safety:
 * - Words wrap naturally down to 360px mobile viewports.
 * - Compensating bottom padding (pb-[0.14em] -mb-[0.14em]) prevents clipped descenders (g, j, p, q, y).
 */
export default function SplitText({
  text,
  as: Component = 'h2',
  mode = 'words',
  className = '',
  delay = 0,
  id,
  ...rest
}) {
  const shouldReduceMotion = useReducedMotion();

  // If reduced motion is requested or text is empty, render plain semantic text with no masks
  if (shouldReduceMotion || !text || typeof text !== 'string') {
    return (
      <Component id={id} className={className} {...rest}>
        {text}
      </Component>
    );
  }

  const tokens = mode === 'chars' ? text.trim().split('') : text.trim().split(/\s+/);

  const containerVariants = {
    hidden: { opacity: 1 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: mode === 'chars' ? 0.015 : 0.04,
        delayChildren: delay,
      },
    },
  };

  const tokenChildVariants = {
    hidden: {
      y: '100%',
      opacity: 0,
    },
    visible: {
      y: '0%',
      opacity: 1,
      transition: {
        duration: 0.5,
        ease: [0.25, 1, 0.5, 1], // Fluid ease-out
      },
    },
  };

  return (
    <Component
      id={id}
      aria-label={text}
      className={`${className} whitespace-normal break-words`}
      {...rest}
    >
      <motion.span
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: '-40px' }}
        className="inline"
        aria-hidden="true"
      >
        {tokens.map((token, idx) => (
          <span
            key={idx}
            className={`inline-block overflow-hidden align-top ${
              mode === 'chars' ? '' : 'mr-[0.25em] last:mr-0'
            } pb-[0.14em] -mb-[0.14em]`}
          >
            <motion.span
              variants={tokenChildVariants}
              className="inline-block transform-gpu"
            >
              {token === ' ' ? '\u00A0' : token}
            </motion.span>
          </span>
        ))}
      </motion.span>
    </Component>
  );
}

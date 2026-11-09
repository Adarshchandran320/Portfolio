import React from 'react';
import { motion } from 'framer-motion';
import { useMotionPreference } from '../../hooks/useMotionPreference';

export default function MotionSection({
  children,
  className = '',
  id,
  delay = 0,
  ...props
}) {
  const { shouldReduceMotion, fadeUpVariant, viewportOnce } = useMotionPreference();

  const customVariant = delay > 0 && !shouldReduceMotion ? {
    hidden: fadeUpVariant.hidden,
    visible: {
      ...fadeUpVariant.visible,
      transition: {
        ...fadeUpVariant.visible.transition,
        delay,
      },
    },
  } : fadeUpVariant;

  return (
    <motion.section
      id={id}
      className={className}
      initial="hidden"
      whileInView="visible"
      viewport={viewportOnce}
      variants={customVariant}
      {...props}
    >
      {children}
    </motion.section>
  );
}

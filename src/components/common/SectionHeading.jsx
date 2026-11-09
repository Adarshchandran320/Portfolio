import React from 'react';

export default function SectionHeading({
  kicker,
  title,
  description,
  align = 'left',
  className = '',
}) {
  const isCenter = align === 'center';

  return (
    <div className={`flex flex-col gap-2 ${isCenter ? 'items-center text-center' : 'items-start'} ${className}`}>
      {kicker && (
        <div className="flex items-center gap-2 mb-1">
          <svg className="w-3.5 h-3.5 text-accent shrink-0" fill="currentColor" viewBox="0 0 24 24">
            <path d="M12 0L14.5 9.5L24 12L14.5 14.5L12 24L9.5 14.5L0 12L9.5 9.5L12 0Z" />
          </svg>
          <span className="font-mono text-xs text-accent uppercase tracking-widest font-bold">
            {kicker}
          </span>
        </div>
      )}
      {title && (
        <h2 className="font-headline text-3xl sm:text-4xl lg:text-5xl font-extrabold text-ink tracking-tight uppercase">
          {title}
        </h2>
      )}
      {description && (
        <p className={`font-body text-sm sm:text-base text-muted max-w-2xl leading-relaxed mt-1 ${isCenter ? 'mx-auto' : ''}`}>
          {description}
        </p>
      )}
    </div>
  );
}

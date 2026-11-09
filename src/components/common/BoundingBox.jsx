import React from 'react';

export default function BoundingBox({ children, className = '' }) {
  return (
    <div className={`relative ${className}`}>
      {/* 4 Corner Vertices (Drafting Anchor Handles) */}
      <div className="absolute -top-1.5 -left-1.5 w-3 h-3 bg-surface border-1.5 border-ink z-10 pointer-events-none" />
      <div className="absolute -top-1.5 -right-1.5 w-3 h-3 bg-surface border-1.5 border-ink z-10 pointer-events-none" />
      <div className="absolute -bottom-1.5 -left-1.5 w-3 h-3 bg-surface border-1.5 border-ink z-10 pointer-events-none" />
      <div className="absolute -bottom-1.5 -right-1.5 w-3 h-3 bg-surface border-1.5 border-ink z-10 pointer-events-none" />

      {/* Dashed Perimeter Frame */}
      <div className="absolute inset-0 border border-dashed border-ink/30 pointer-events-none rounded-sm" />

      {/* Content wrapper */}
      <div className="relative z-0">
        {children}
      </div>
    </div>
  );
}

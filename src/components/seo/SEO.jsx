import React from 'react';
import { Helmet } from 'react-helmet-async';
import { useLocation } from 'react-router-dom';

export default function SEO({
  title,
  description,
  canonicalUrl,
  ogImage = '/og-image.png',
  noindex = false,
}) {
  const location = useLocation();
  const siteUrl = (import.meta.env.VITE_SITE_URL || 'https://adarshchandran.dev').replace(/\/$/, '');

  const baseTitle = "Adarsh Chandran | Python Full Stack Developer building AI-powered apps";
  const fullTitle = title ? `${title} | Adarsh Chandran` : baseTitle;
  const metaDescription = description || "Production-ready portfolio of Adarsh Chandran, Python Full Stack Developer specializing in AI-powered applications, Django REST, React, and RAG architectures.";
  
  const currentCanonical = canonicalUrl || `${siteUrl}${location.pathname}`;
  const absoluteOgImage = ogImage.startsWith('http') ? ogImage : `${siteUrl}${ogImage}`;

  return (
    <Helmet>
      <title>{fullTitle}</title>
      <meta name="description" content={metaDescription} />
      <link rel="canonical" href={currentCanonical} />

      {/* Robots meta tag */}
      {noindex ? (
        <meta name="robots" content="noindex, nofollow" />
      ) : (
        <meta name="robots" content="index, follow" />
      )}

      {/* Open Graph */}
      <meta property="og:title" content={fullTitle} />
      <meta property="og:description" content={metaDescription} />
      <meta property="og:url" content={currentCanonical} />
      <meta property="og:image" content={absoluteOgImage} />
      <meta property="og:type" content="website" />

      {/* Twitter Card */}
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={fullTitle} />
      <meta name="twitter:description" content={metaDescription} />
      <meta name="twitter:image" content={absoluteOgImage} />
    </Helmet>
  );
}

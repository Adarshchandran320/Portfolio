import React from 'react';
import { Helmet } from 'react-helmet-async';

export default function SEO({
  title,
  description,
  canonicalUrl,
  ogImage = '/og-image.png'
}) {
  const baseTitle = "Adarsh Chandran — Python Full Stack Developer building AI-powered apps";
  const fullTitle = title ? `${title} | Adarsh Chandran` : baseTitle;
  const metaDescription = description || "Production-ready portfolio of Adarsh Chandran, Python Full Stack Developer specializing in AI-powered applications, Django REST, React, and RAG architectures.";

  return (
    <Helmet>
      <title>{fullTitle}</title>
      <meta name="description" content={metaDescription} />
      {canonicalUrl && <link rel="canonical" href={canonicalUrl} />}

      {/* Open Graph */}
      <meta property="og:title" content={fullTitle} />
      <meta property="og:description" content={metaDescription} />
      <meta property="og:image" content={ogImage} />

      {/* Twitter */}
      <meta name="twitter:title" content={fullTitle} />
      <meta name="twitter:description" content={metaDescription} />
      <meta name="twitter:image" content={ogImage} />
    </Helmet>
  );
}

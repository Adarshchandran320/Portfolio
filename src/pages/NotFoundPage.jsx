import React from 'react';
import SEO from '../components/seo/SEO';
import PageTransition from '../components/layout/PageTransition';
import Button from '../components/common/Button';
import BoundingBox from '../components/common/BoundingBox';

export default function NotFoundPage() {
  return (
    <PageTransition>
      <SEO
        title="404 - Not Found"
        description="The requested route does not exist."
        noindex={true}
      />

      <div className="min-h-[70vh] w-full bg-canvas grid-bg flex flex-col items-center justify-center px-margin-mobile md:px-margin py-space-3xl text-center">
        <BoundingBox className="p-space-xl max-w-lg bg-surface shadow-sm rounded-2xl border-1.5 border-ink">
          <div className="flex flex-col items-center gap-space-md">
            <span className="font-mono text-xs uppercase text-error tracking-widest font-bold">
              {'// ERR_404_ROUTE_NOT_FOUND'}
            </span>

            <h1 className="font-headline text-6xl sm:text-7xl font-extrabold text-ink tracking-tight">
              404
            </h1>

            <p className="font-body text-sm text-muted max-w-sm">
              The page or resource you are attempting to access does not exist on this portfolio system.
            </p>

            <div className="flex flex-wrap items-center justify-center gap-space-sm pt-space-xs">
              <Button
                to="/"
                variant="primary"
                size="md"
                icon={<span className="material-symbols-outlined text-[18px]">home</span>}
                iconPosition="left"
              >
                Return to Home
              </Button>
              <Button
                to="/projects"
                variant="secondary"
                size="md"
                icon={<span className="material-symbols-outlined text-[18px]">folder</span>}
                iconPosition="left"
              >
                View Projects
              </Button>
            </div>
          </div>
        </BoundingBox>
      </div>
    </PageTransition>
  );
}

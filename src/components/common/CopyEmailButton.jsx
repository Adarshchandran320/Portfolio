import React, { useState } from 'react';
import { profile } from '../../data/profile';
import { isRealData } from '../../utils/projects';
import Button from './Button';

export default function CopyEmailButton({
  variant = 'primary',
  size = 'md',
  className = '',
  label = 'Copy email',
  copiedLabel = 'Copied!',
}) {
  const [copied, setCopied] = useState(false);
  const hasEmail = Boolean(isRealData(profile.email) && profile.email);

  if (!hasEmail) return null;

  const handleCopy = () => {
    if (typeof navigator !== 'undefined' && navigator.clipboard) {
      navigator.clipboard.writeText(profile.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    }
  };

  return (
    <div className="inline-flex items-center">
      <Button
        type="button"
        variant={variant}
        size={size}
        onClick={handleCopy}
        className={className}
        aria-label="Copy email address to clipboard"
        icon={
          <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
            {copied ? 'check' : 'content_copy'}
          </span>
        }
        iconPosition="left"
      >
        {copied ? copiedLabel : label}
      </Button>

      {/* Screen reader live notification */}
      <span className="sr-only" aria-live="polite">
        {copied ? 'Email copied to clipboard' : ''}
      </span>
    </div>
  );
}

import React, { useState, useRef } from 'react';
import { profile } from '../../data/profile';
import Button from '../common/Button';
import SplitText from '../effects/SplitText';

export default function ContactForm() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
    _gotcha: '', // Honeypot field
  });

  const [errors, setErrors] = useState({});
  const [formState, setFormState] = useState('idle'); // 'idle' | 'submitting' | 'success' | 'error'
  const [errorMessage, setErrorMessage] = useState('');

  // Refs for focusing first invalid field
  const nameRef = useRef(null);
  const emailRef = useRef(null);
  const messageRef = useRef(null);

  const formspreeId = import.meta.env.VITE_FORMSPREE_ID;
  const isDev = import.meta.env.DEV;

  const validate = () => {
    const newErrors = {};

    // Name validation
    if (!formData.name || formData.name.trim().length < 2) {
      newErrors.name = 'Please enter your name (at least 2 characters).';
    }

    // Email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!formData.email || !emailRegex.test(formData.email.trim())) {
      newErrors.email = 'Please provide a valid email address.';
    }

    // Message validation
    if (!formData.message || formData.message.trim().length < 10) {
      newErrors.message = 'Message must be at least 10 characters long.';
    }

    return newErrors;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));

    // Clear inline error on change
    if (errors[name]) {
      setErrors((prev) => {
        const updated = { ...prev };
        delete updated[name];
        return updated;
      });
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    // 1. Check honeypot (bots)
    if (formData._gotcha) {
      // Silently reject and show fake success state to deceive bots
      setFormState('success');
      return;
    }

    // 2. Validate form
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);

      // Focus first invalid field
      if (validationErrors.name && nameRef.current) {
        nameRef.current.focus();
      } else if (validationErrors.email && emailRef.current) {
        emailRef.current.focus();
      } else if (validationErrors.message && messageRef.current) {
        messageRef.current.focus();
      }
      return;
    }

    setFormState('submitting');
    setErrorMessage('');

    // 3. Handle missing Formspree ID
    if (!formspreeId) {
      if (isDev) {
        console.warn(
          'VITE_FORMSPREE_ID is unset. Mocking successful submission in development mode.'
        );
        setTimeout(() => {
          setFormState('success');
        }, 500);
        return;
      } else {
        // Production: never fake success!
        setFormState('error');
        setErrorMessage(
          'Form delivery service is currently unconfigured. Please send an email directly using the mailto link below.'
        );
        return;
      }
    }

    // 4. Dispatch to Formspree
    try {
      const response = await fetch(`https://formspree.io/f/${formspreeId}`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          name: formData.name.trim(),
          email: formData.email.trim(),
          subject: formData.subject.trim() || 'Direct Inquiry from Portfolio',
          message: formData.message.trim(),
        }),
      });

      if (response.ok) {
        setFormState('success');
        setFormData({ name: '', email: '', subject: '', message: '', _gotcha: '' });
      } else {
        const errorData = await response.json().catch(() => ({}));
        setFormState('error');
        setErrorMessage(
          errorData?.error || 'Failed to dispatch transmission. Please email me directly.'
        );
      }
    } catch {
      setFormState('error');
      setErrorMessage(
        'Network error occurred during dispatch. Please email me directly.'
      );
    }
  };

  const handleReset = () => {
    setFormState('idle');
    setErrorMessage('');
    setErrors({});
    setFormData({ name: '', email: '', subject: '', message: '', _gotcha: '' });
  };

  return (
    <div className="bg-surface border-1.5 border-ink rounded-2xl p-space-lg md:p-space-xl shadow-sm relative overflow-hidden">
      <div className="flex items-center justify-between pb-space-md mb-space-md border-b border-grid-line">
        <div>
          <span className="font-mono text-xs text-accent tracking-widest uppercase block font-bold">
            {'// DIRECT TRANSMISSION'}
          </span>
          <SplitText
            as="h2"
            text="Send a Message"
            className="font-headline text-xl sm:text-2xl font-extrabold text-ink"
          />
        </div>
        <div className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-pill border border-ink font-mono text-xs text-ink font-semibold">
          <span className="w-2 h-2 rounded-full bg-accent" />
          <span>Formspree</span>
        </div>
      </div>

      {formState === 'success' ? (
        <div
          role="status"
          aria-live="polite"
          className="py-space-xl flex flex-col items-center justify-center text-center gap-space-md"
        >
          <div className="w-14 h-14 rounded-full bg-pill border-1.5 border-ink text-ink flex items-center justify-center shadow">
            <span className="material-symbols-outlined text-[32px] text-accent">
              check_circle
            </span>
          </div>
          <h3 className="font-headline text-2xl font-bold text-ink">
            Transmission Dispatched!
          </h3>
          <p className="font-body text-sm text-muted max-w-sm">
            Thank you for reaching out. Your message has been received and I will review it promptly.
          </p>
          <Button
            variant="secondary"
            size="md"
            onClick={handleReset}
          >
            Send Another Message
          </Button>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="flex flex-col gap-space-md" noValidate>
          {/* Honeypot field (hidden from screen readers and real users) */}
          <div className="hidden" aria-hidden="true">
            <label htmlFor="_gotcha">Do not fill this field</label>
            <input
              id="_gotcha"
              type="text"
              name="_gotcha"
              value={formData._gotcha}
              onChange={handleChange}
              tabIndex="-1"
              autoComplete="off"
            />
          </div>

          {/* Error Banner with retry and mailto fallback */}
          {formState === 'error' && (
            <div
              role="alert"
              className="p-3.5 rounded-xl bg-canvas border border-ink text-ink text-xs font-mono flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2"
            >
              <div className="flex items-center gap-2">
                <span className="material-symbols-outlined text-[18px] text-ink shrink-0">
                  error
                </span>
                <span>{errorMessage}</span>
              </div>
              <div className="flex items-center gap-2 shrink-0">
                <button
                  type="button"
                  onClick={handleSubmit}
                  className="px-2.5 py-1 rounded-md bg-pill border border-ink text-ink hover:bg-ink hover:text-surface transition-colors font-bold"
                >
                  Retry
                </button>
                <a
                  href={`mailto:${profile.email}?subject=${encodeURIComponent(formData.subject || 'Portfolio Inquiry')}&body=${encodeURIComponent(formData.message || '')}`}
                  className="px-2.5 py-1 rounded-md bg-ink text-surface hover:bg-accent transition-colors font-bold"
                >
                  Mailto Fallback
                </a>
              </div>
            </div>
          )}

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-space-md">
            {/* Full Name */}
            <div className="flex flex-col gap-1">
              <label htmlFor="contact-name" className="font-mono text-xs text-ink font-semibold">
                Full Name *
              </label>
              <input
                ref={nameRef}
                id="contact-name"
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                placeholder="e.g. Maya Lin"
                aria-required="true"
                aria-invalid={Boolean(errors.name)}
                aria-describedby={errors.name ? 'name-error' : undefined}
                className={`w-full bg-canvas border text-ink px-4 py-3 rounded-xl font-body text-base md:text-sm focus:outline-none focus:bg-surface focus-visible:ring-2 focus-visible:ring-accent transition-all ${
                  errors.name ? 'border-ink bg-pill/30' : 'border-grid-line focus:border-ink'
                }`}
              />
              {errors.name && (
                <span id="name-error" className="font-mono text-xs text-ink font-bold mt-0.5">
                  {errors.name}
                </span>
              )}
            </div>

            {/* Email Address */}
            <div className="flex flex-col gap-1">
              <label htmlFor="contact-email" className="font-mono text-xs text-ink font-semibold">
                Email Address *
              </label>
              <input
                ref={emailRef}
                id="contact-email"
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="e.g. maya@acme.ai"
                aria-required="true"
                aria-invalid={Boolean(errors.email)}
                aria-describedby={errors.email ? 'email-error' : undefined}
                className={`w-full bg-canvas border text-ink px-4 py-3 rounded-xl font-body text-base md:text-sm focus:outline-none focus:bg-surface focus-visible:ring-2 focus-visible:ring-accent transition-all ${
                  errors.email ? 'border-ink bg-pill/30' : 'border-grid-line focus:border-ink'
                }`}
              />
              {errors.email && (
                <span id="email-error" className="font-mono text-xs text-ink font-bold mt-0.5">
                  {errors.email}
                </span>
              )}
            </div>
          </div>

          {/* Optional Subject */}
          <div className="flex flex-col gap-1">
            <label htmlFor="contact-subject" className="font-mono text-xs text-ink font-semibold">
              Subject (Optional)
            </label>
            <input
              id="contact-subject"
              type="text"
              name="subject"
              value={formData.subject}
              onChange={handleChange}
              placeholder="e.g. Junior Full Stack & AI Role"
              className="w-full bg-canvas border border-grid-line text-ink px-4 py-3 rounded-xl font-body text-base md:text-sm focus:outline-none focus:border-ink focus:bg-surface focus-visible:ring-2 focus-visible:ring-accent transition-all"
            />
          </div>

          {/* Message Textarea */}
          <div className="flex flex-col gap-1">
            <label htmlFor="contact-message" className="font-mono text-xs text-ink font-semibold">
              Your Message *
            </label>
            <textarea
              ref={messageRef}
              id="contact-message"
              name="message"
              rows="5"
              value={formData.message}
              onChange={handleChange}
              placeholder="Tell me about your project, engineering role, or team..."
              aria-required="true"
              aria-invalid={Boolean(errors.message)}
              aria-describedby={errors.message ? 'message-error' : undefined}
              className={`w-full bg-canvas border text-ink px-4 py-3 rounded-xl font-body text-base md:text-sm focus:outline-none focus:bg-surface focus-visible:ring-2 focus-visible:ring-accent transition-all resize-y ${
                errors.message ? 'border-ink bg-pill/30' : 'border-grid-line focus:border-ink'
              }`}
            />
            {errors.message && (
              <span id="message-error" className="font-mono text-xs text-ink font-bold mt-0.5">
                {errors.message}
              </span>
            )}
          </div>

          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-space-md pt-space-xs">
            <span className="font-mono text-xs text-muted flex items-center gap-1">
              <span className="material-symbols-outlined text-[15px] text-accent">lock</span>
              Direct Formspree Dispatch
            </span>

            <Button
              type="submit"
              variant="primary"
              size="md"
              disabled={formState === 'submitting'}
              icon={<span className="material-symbols-outlined text-[18px]">arrow_forward</span>}
            >
              {formState === 'submitting' ? 'Sending...' : 'Send Message'}
            </Button>
          </div>
        </form>
      )}
    </div>
  );
}

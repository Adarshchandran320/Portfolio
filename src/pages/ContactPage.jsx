import React, { useState } from 'react';
import SEO from '../components/seo/SEO';
import PageTransition from '../components/layout/PageTransition';
import Button from '../components/common/Button';
import { profile } from '../data/profile';

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
    _gotcha: '', // Honeypot
  });

  const [formState, setFormState] = useState('idle'); // 'idle' | 'submitting' | 'success' | 'error'
  const [errorMessage, setErrorMessage] = useState('');
  const [copiedEmail, setCopiedEmail] = useState(false);

  const formspreeId = import.meta.env.VITE_FORMSPREE_ID;
  const isDev = import.meta.env.DEV;

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(profile.email);
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2500);
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    // Spam honeypot check
    if (formData._gotcha) {
      setFormState('error');
      setErrorMessage('Bot submission detected.');
      return;
    }

    // Client-side regex email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(formData.email)) {
      setFormState('error');
      setErrorMessage('Please provide a valid email address.');
      return;
    }

    if (formData.name.trim().length < 2) {
      setFormState('error');
      setErrorMessage('Please provide your full name.');
      return;
    }

    if (formData.message.trim().length < 10) {
      setFormState('error');
      setErrorMessage('Message must be at least 10 characters long.');
      return;
    }

    setFormState('submitting');
    setErrorMessage('');

    // If Formspree ID is missing
    if (!formspreeId) {
      if (isDev) {
        // Dev mode simulation
        setTimeout(() => {
          setFormState('success');
        }, 600);
        return;
      } else {
        // Production: never fake success!
        setFormState('error');
        setErrorMessage(
          'Contact form service is not configured. Please email me directly using the button below.'
        );
        return;
      }
    }

    try {
      const response = await fetch(`https://formspree.io/f/${formspreeId}`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          name: formData.name,
          email: formData.email,
          subject: formData.subject || 'Direct Portfolio Inquiry',
          message: formData.message,
        }),
      });

      if (response.ok) {
        setFormState('success');
        setFormData({ name: '', email: '', subject: '', message: '', _gotcha: '' });
      } else {
        const data = await response.json().catch(() => ({}));
        setFormState('error');
        setErrorMessage(
          data?.error || 'Failed to dispatch transmission. Please email me directly.'
        );
      }
    } catch {
      setFormState('error');
      setErrorMessage('Network error occurred. Please reach out via email directly.');
    }
  };

  return (
    <PageTransition>
      <SEO
        title="Contact"
        description="Get in touch with Adarsh Chandran for junior full-stack and AI engineering opportunities."
      />

      <div className="max-w-[1360px] mx-auto px-margin-mobile md:px-margin py-space-xl flex flex-col gap-space-2xl">
        {/* Availability Header */}
        <div className="flex flex-col gap-space-md max-w-4xl">
          <div className="inline-flex items-center gap-2.5 self-start px-3.5 py-1 rounded-full bg-pill border-1.5 border-ink text-ink shadow-sm">
            <span className="relative flex h-2.5 w-2.5">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-accent opacity-75" />
              <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-accent" />
            </span>
            <span className="font-mono text-xs uppercase tracking-wider text-ink font-bold">
              {profile.availabilityStatus}
            </span>
          </div>

          <h1 className="font-headline text-3xl sm:text-4xl lg:text-5xl font-extrabold text-ink tracking-tight">
            Let's build something{' '}
            <span className="text-accent underline decoration-2 decoration-ink underline-offset-8">
              exceptional
            </span>{' '}
            together.
          </h1>

          <p className="font-body text-base sm:text-lg text-muted max-w-2xl leading-relaxed">
            Whether you have an opening on your engineering team, an AI project in mind, or want to discuss Python architectures — my inbox is always open.
          </p>

          <div className="flex flex-wrap items-center gap-space-md pt-space-xs text-ink font-mono text-xs">
            <div className="flex items-center gap-space-xs px-3 py-1.5 rounded-full bg-surface border border-border-light shadow-sm">
              <span className="material-symbols-outlined text-[16px] text-accent">bolt</span>
              <span className="font-medium">Response Time: {profile.responseTime}</span>
            </div>
            <div className="flex items-center gap-space-xs px-3 py-1.5 rounded-full bg-surface border border-border-light shadow-sm">
              <span className="material-symbols-outlined text-[16px] text-ink">schedule</span>
              <span className="text-muted">{profile.timezone}</span>
            </div>
          </div>
        </div>

        {/* Form and Channel Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-space-xl items-start">
          {/* Left: Contact Form */}
          <div className="lg:col-span-7 bg-surface border-1.5 border-ink rounded-2xl p-space-lg md:p-space-xl shadow-sm relative overflow-hidden">
            <div className="flex items-center justify-between pb-space-md mb-space-md border-b border-grid-line">
              <div>
                <span className="font-mono text-xs text-accent tracking-widest uppercase block font-bold">
                  Direct Transmission
                </span>
                <h2 className="font-headline text-xl font-bold text-ink">
                  Send a Message
                </h2>
              </div>
              <div className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-pill border border-ink font-mono text-xs text-ink font-semibold">
                <span className="w-2 h-2 rounded-full bg-accent" />
                <span>API Ready</span>
              </div>
            </div>

            {formState === 'success' ? (
              <div className="py-space-xl flex flex-col items-center justify-center text-center gap-space-md">
                <div className="w-14 h-14 rounded-full bg-pill border-1.5 border-ink text-ink flex items-center justify-center shadow">
                  <span className="material-symbols-outlined text-[32px] text-accent">check_circle</span>
                </div>
                <h3 className="font-headline text-2xl font-bold text-ink">
                  Transmission Dispatched!
                </h3>
                <p className="font-body text-sm text-muted max-w-sm">
                  Thank you for reaching out. Your transmission was received and I will reply within 4 hours.
                </p>
                <Button
                  variant="secondary"
                  size="md"
                  onClick={() => setFormState('idle')}
                >
                  Send Another Transmission
                </Button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="flex flex-col gap-space-md" noValidate>
                {/* Honeypot field hidden from real users */}
                <input
                  type="text"
                  name="_gotcha"
                  value={formData._gotcha}
                  onChange={handleChange}
                  className="hidden"
                  tabIndex="-1"
                  autoComplete="off"
                />

                {formState === 'error' && (
                  <div className="p-3 rounded-xl bg-surface border border-error text-error text-xs font-mono flex items-center justify-between gap-2">
                    <span>{errorMessage}</span>
                    <a
                      href={`mailto:${profile.email}`}
                      className="underline font-bold hover:text-ink shrink-0"
                    >
                      Email directly
                    </a>
                  </div>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-space-md">
                  <div className="flex flex-col gap-1">
                    <label htmlFor="name" className="font-mono text-xs text-ink font-semibold">
                      Full Name *
                    </label>
                    <input
                      id="name"
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      placeholder="e.g. Maya Lin"
                      required
                      className="w-full bg-canvas border border-grid-line text-ink px-4 py-2.5 rounded-xl font-body text-sm focus:outline-none focus:border-ink focus:bg-surface transition-all"
                    />
                  </div>

                  <div className="flex flex-col gap-1">
                    <label htmlFor="email" className="font-mono text-xs text-ink font-semibold">
                      Email Address *
                    </label>
                    <input
                      id="email"
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="e.g. maya@acme.ai"
                      required
                      className="w-full bg-canvas border border-grid-line text-ink px-4 py-2.5 rounded-xl font-body text-sm focus:outline-none focus:border-ink focus:bg-surface transition-all"
                    />
                  </div>
                </div>

                <div className="flex flex-col gap-1">
                  <label htmlFor="subject" className="font-mono text-xs text-ink font-semibold">
                    Subject (Optional)
                  </label>
                  <input
                    id="subject"
                    type="text"
                    name="subject"
                    value={formData.subject}
                    onChange={handleChange}
                    placeholder="e.g. Junior Full Stack Role Inquiry"
                    className="w-full bg-canvas border border-grid-line text-ink px-4 py-2.5 rounded-xl font-body text-sm focus:outline-none focus:border-ink focus:bg-surface transition-all"
                  />
                </div>

                <div className="flex flex-col gap-1">
                  <label htmlFor="message" className="font-mono text-xs text-ink font-semibold">
                    Your Message *
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    rows="5"
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="Tell me about your project, team, or opportunity..."
                    required
                    className="w-full bg-canvas border border-grid-line text-ink px-4 py-2.5 rounded-xl font-body text-sm focus:outline-none focus:border-ink focus:bg-surface transition-all resize-y"
                  />
                </div>

                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-space-md pt-space-xs">
                  <span className="font-mono text-xs text-muted flex items-center gap-1">
                    <span className="material-symbols-outlined text-[15px] text-accent">lock</span>
                    End-to-end encrypted dispatch
                  </span>

                  <Button
                    type="submit"
                    variant="primary"
                    size="md"
                    disabled={formState === 'submitting'}
                    icon={<span className="material-symbols-outlined text-[18px]">arrow_forward</span>}
                  >
                    {formState === 'submitting' ? 'Transmitting...' : 'Send Message'}
                  </Button>
                </div>
              </form>
            )}
          </div>

          {/* Right: Direct Channels */}
          <div className="lg:col-span-5 flex flex-col gap-space-md">
            {/* Email Card */}
            <div className="bg-surface border-1.5 border-ink rounded-2xl p-space-lg shadow-sm flex flex-col gap-space-md">
              <div className="flex items-start justify-between">
                <div className="w-10 h-10 rounded-full bg-pill border border-ink text-ink flex items-center justify-center">
                  <span className="material-symbols-outlined text-[20px]">alternate_email</span>
                </div>
                <span className="font-mono text-xs px-3 py-1 rounded-full bg-pill border border-ink text-ink font-bold">
                  Primary Channel
                </span>
              </div>

              <div>
                <span className="font-mono text-xs text-muted uppercase tracking-wider font-bold block mb-1">
                  Direct Inbox
                </span>
                <span className="font-mono text-sm font-bold text-ink break-all select-all">
                  {profile.email}
                </span>
              </div>

              <div className="flex items-center gap-2 pt-space-xs">
                <Button
                  variant="secondary"
                  size="sm"
                  onClick={handleCopyEmail}
                  className="flex-1 justify-center"
                  icon={<span className="material-symbols-outlined text-[16px]">{copiedEmail ? 'check' : 'content_copy'}</span>}
                  iconPosition="left"
                >
                  {copiedEmail ? 'Copied!' : 'Copy Email'}
                </Button>

                <Button
                  href={`mailto:${profile.email}`}
                  variant="primary"
                  size="sm"
                  className="px-3"
                  aria-label="Send direct email"
                >
                  <span className="material-symbols-outlined text-[18px]">send</span>
                </Button>
              </div>
            </div>

            {/* GitHub Card */}
            <a
              href={profile.githubUrl}
              target="_blank"
              rel="noreferrer noopener"
              className="bg-surface border-1.5 border-ink rounded-2xl p-space-lg shadow-sm flex flex-col gap-space-sm group hover:border-accent transition-all"
            >
              <div className="flex items-center justify-between">
                <span className="font-mono text-xs uppercase text-muted font-bold">GitHub</span>
                <span className="material-symbols-outlined text-muted group-hover:text-accent group-hover:translate-x-0.5 transition-all text-[20px]">
                  arrow_outward
                </span>
              </div>
              <span className="font-headline text-lg font-bold text-ink group-hover:text-accent transition-colors">
                github.com/adarshchandran
              </span>
              <p className="font-body text-xs text-muted">
                Inspect source repositories, REST API blueprints, and open-source contributions.
              </p>
            </a>

            {/* LinkedIn Card */}
            <a
              href={profile.linkedinUrl}
              target="_blank"
              rel="noreferrer noopener"
              className="bg-surface border-1.5 border-ink rounded-2xl p-space-lg shadow-sm flex flex-col gap-space-sm group hover:border-accent transition-all"
            >
              <div className="flex items-center justify-between">
                <span className="font-mono text-xs uppercase text-muted font-bold">LinkedIn</span>
                <span className="material-symbols-outlined text-muted group-hover:text-accent group-hover:translate-x-0.5 transition-all text-[20px]">
                  arrow_outward
                </span>
              </div>
              <span className="font-headline text-lg font-bold text-ink group-hover:text-accent transition-colors">
                linkedin.com/in/adarshchandran
              </span>
              <p className="font-body text-xs text-muted">
                Connect for professional networking, recommendations, and credentials.
              </p>
            </a>

            {/* Location Card */}
            <div className="bg-surface border-1.5 border-ink rounded-2xl p-space-lg shadow-sm flex items-center gap-space-md">
              <div className="w-10 h-10 rounded-full bg-pill border border-ink text-ink flex items-center justify-center shrink-0">
                <span className="material-symbols-outlined text-[20px]">location_on</span>
              </div>
              <div className="flex flex-col">
                <span className="font-mono text-[11px] text-muted uppercase font-bold">Base Location</span>
                <span className="font-headline text-sm font-bold text-ink">{profile.location}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </PageTransition>
  );
}

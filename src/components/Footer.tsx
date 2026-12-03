import { FormEvent, useState } from 'react';
import { profile } from '../data/profile';

interface FooterProps {
  variant?: 'full' | 'compact';
}

type SubmitStatus = 'idle' | 'submitting' | 'success' | 'error';

const WEB3FORMS_ENDPOINT = 'https://api.web3forms.com/submit';
const WEB3FORMS_ACCESS_KEY = '3b42954d-162b-4874-94e5-196d83ea0090';

export function Footer({ variant = 'compact' }: FooterProps) {
  const [status, setStatus] = useState<SubmitStatus>('idle');
  const [errorMessage, setErrorMessage] = useState('');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (status === 'submitting') return;

    setStatus('submitting');
    setErrorMessage('');

    try {
      const response = await fetch(WEB3FORMS_ENDPOINT, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          access_key: WEB3FORMS_ACCESS_KEY,
          name,
          email,
          message,
        }),
      });

      const data = (await response.json().catch(() => null)) as {
        success?: boolean;
        message?: string;
      } | null;

      if (response.ok && data?.success) {
        setStatus('success');
        setName('');
        setEmail('');
        setMessage('');
      } else {
        setStatus('error');
        setErrorMessage(
          data?.message || 'Unable to send message right now. Please try again shortly.'
        );
      }
    } catch {
      setStatus('error');
      setErrorMessage('Network error while sending message. Please check your connection and retry.');
    }
  };

  if (variant === 'compact') {
    return (
      <footer className="border-t-2 border-primary bg-surface-canvas">
        <div className="max-w-6xl mx-auto px-gutter-md md:px-gutter-xl py-gutter-lg flex flex-col sm:flex-row items-center justify-between gap-gutter-md">
          <span className="font-label text-label-sm text-on-surface-variant">
            © 2026 {profile.name}. All rights reserved.
          </span>
          <div className="flex items-center gap-gutter-md">
            <a
              href={profile.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="font-label text-label-sm text-on-surface hover:text-primary transition-colors duration-state-change"
            >
              GitHub -&gt;
            </a>
            <a
              href={profile.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="font-label text-label-sm text-on-surface hover:text-primary transition-colors duration-state-change"
            >
              LinkedIn -&gt;
            </a>
          </div>
        </div>
      </footer>
    );
  }

  return (
    <footer id="contact" className="border-t-2 border-primary bg-surface-canvas">
      <div className="max-w-6xl mx-auto px-gutter-md md:px-gutter-xl py-section grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl">
        {/* Left Info */}
        <div className="lg:col-span-5 flex flex-col justify-between gap-gutter-lg">
          <div className="flex flex-col gap-gutter-md">
            <span className="font-label text-label-md text-primary">
              06 // CONTACT
            </span>
            <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-on-surface">
              Get in Touch
            </h2>
            <p className="font-body text-body-md text-on-surface-variant max-w-prose">
              {profile.contactIntro}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-gutter-md">
            <a
              href={profile.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-gutter-xs px-gutter-md py-gutter-sm bg-surface border border-outline-variant text-on-surface hover:border-primary hover:text-primary font-label text-label-md transition-colors duration-state-change"
            >
              GitHub -&gt;
            </a>
            <a
              href={profile.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-gutter-xs px-gutter-md py-gutter-sm bg-surface border border-outline-variant text-on-surface hover:border-primary hover:text-primary font-label text-label-md transition-colors duration-state-change"
            >
              LinkedIn -&gt;
            </a>
          </div>
        </div>

        {/* Right Contact Form */}
        <div className="lg:col-span-7">
          <form
            onSubmit={handleSubmit}
            className="bg-surface border border-outline-variant p-gutter-lg flex flex-col gap-gutter-md"
          >
            <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter-md">
              <label className="flex flex-col gap-gutter-xs">
                <span className="font-label text-label-md text-on-surface">Name</span>
                <input
                  type="text"
                  name="name"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Your name or organization"
                  className="w-full px-gutter-md py-gutter-sm bg-surface-canvas border border-outline-variant text-on-surface placeholder:text-on-surface-variant font-body text-body-md rounded-none focus:border-primary focus:ring-0 focus:outline-none transition-colors duration-state-change"
                />
              </label>

              <label className="flex flex-col gap-gutter-xs">
                <span className="font-label text-label-md text-on-surface">Email</span>
                <input
                  type="email"
                  name="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@domain.com"
                  className="w-full px-gutter-md py-gutter-sm bg-surface-canvas border border-outline-variant text-on-surface placeholder:text-on-surface-variant font-body text-body-md rounded-none focus:border-primary focus:ring-0 focus:outline-none transition-colors duration-state-change"
                />
              </label>
            </div>

            <label className="flex flex-col gap-gutter-xs">
              <span className="font-label text-label-md text-on-surface">Message</span>
              <textarea
                name="message"
                rows={4}
                required
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Scope, security inquiry, or project brief..."
                className="w-full px-gutter-md py-gutter-sm bg-surface-canvas border border-outline-variant text-on-surface placeholder:text-on-surface-variant font-body text-body-md rounded-none focus:border-primary focus:ring-0 focus:outline-none transition-colors duration-state-change"
              />
            </label>

            <div className="flex flex-wrap items-center justify-between gap-gutter-md pt-gutter-xs">
              {status === 'submitting' && (
                <span className="font-label text-label-sm text-on-surface-variant" role="status">
                  [..] Sending message...
                </span>
              )}
              {status === 'success' && (
                <span className="font-label text-label-sm text-success" role="status">
                  [OK] Message delivered. Tilashma will respond shortly.
                </span>
              )}
              {status === 'error' && (
                <span className="font-label text-label-sm text-error" role="alert">
                  [ERR] {errorMessage}
                </span>
              )}
              <button
                type="submit"
                disabled={status === 'submitting'}
                className="ml-auto inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-3 bg-primary text-on-primary hover:bg-primary-hover disabled:opacity-60 disabled:cursor-not-allowed focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary rounded-sm transition-colors duration-state-change ease-state-change cursor-pointer"
              >
                <span className="font-label text-label-lg">
                  {status === 'submitting' ? 'Sending...' : 'Send Message'}
                </span>
              </button>
            </div>
          </form>
        </div>
      </div>

      <div className="border-t border-outline-variant bg-surface">
        <div className="max-w-6xl mx-auto px-gutter-md md:px-gutter-xl py-gutter-md flex flex-col sm:flex-row items-center justify-between gap-gutter-sm">
          <span className="font-label text-label-sm text-on-surface-variant">
            © 2026 {profile.name}. All rights reserved.
          </span>
          <span className="font-label text-label-sm text-on-surface-variant">
            TILASHMA NEUPANE // TACTICAL LIGHT
          </span>
        </div>
      </div>
    </footer>
  );
}

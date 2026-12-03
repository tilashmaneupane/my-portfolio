import { Link } from 'react-router-dom';
import { CornerCrosshairs } from './CornerCrosshairs';
import { focusDomains, profile } from '../data/profile';

export function HeroSection() {
  return (
    <section className="relative overflow-hidden tactical-grid-bg border-b border-outline-variant">
      {/* Subtle Packet / Radar Grid SVG Motif */}
      <svg
        className="pointer-events-none absolute right-0 top-0 h-full w-1/2 opacity-30 hidden lg:block text-outline"
        viewBox="0 0 600 500"
        fill="none"
        aria-hidden="true"
      >
        <circle cx="420" cy="240" r="90" stroke="currentColor" strokeWidth="1" strokeDasharray="4 4" />
        <circle cx="420" cy="240" r="170" stroke="currentColor" strokeWidth="1" />
        <circle cx="420" cy="240" r="250" stroke="currentColor" strokeOpacity="0.6" strokeWidth="1" strokeDasharray="6 6" />
        <line x1="120" y1="240" x2="600" y2="240" stroke="currentColor" strokeOpacity="0.6" strokeWidth="1" />
        <line x1="420" y1="0" x2="420" y2="500" stroke="currentColor" strokeOpacity="0.6" strokeWidth="1" />
        <circle cx="420" cy="240" r="4" fill="#DC2626" />
        <circle cx="315" cy="145" r="3" fill="#DC2626" />
        <line x1="420" y1="240" x2="315" y2="145" stroke="#DC2626" strokeWidth="1" strokeDasharray="3 3" />
      </svg>

      <div className="relative max-w-6xl mx-auto px-gutter-md md:px-gutter-xl py-16 md:py-24 grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center">
        {/* Left Column */}
        <div className="lg:col-span-7 flex flex-col items-start gap-gutter-lg">
          <span
            role="status"
            className="inline-flex items-center gap-gutter-sm px-gutter-sm py-gutter-xs bg-primary-container text-on-primary-container border border-primary rounded-sm"
          >
            <span className="w-2 h-2 rounded-full bg-primary" aria-hidden="true" />
            <span className="font-label text-label-md">{profile.statusBadge}</span>
          </span>

          <div className="flex flex-col gap-gutter-md">
            <h1 className="font-display text-display-lg-mobile md:text-display-lg text-on-surface text-balance">
              {profile.name}
            </h1>
            <p className="font-body text-body-lg text-on-surface-variant max-w-prose text-pretty">
              {profile.bio}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-gutter-md pt-gutter-xs">
            <Link
              to="/#projects"
              className="inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-3 bg-primary text-on-primary hover:bg-primary-hover focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary rounded-sm transition-colors duration-state-change ease-state-change"
            >
              <span className="font-label text-label-lg">Explore Projects</span>
              <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                arrow_forward
              </span>
            </Link>

            <div className="flex items-center gap-gutter-sm">
              <a
                href={profile.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-gutter-xs px-gutter-md py-3 bg-surface text-on-surface border border-outline-variant hover:border-secondary hover:text-primary rounded-sm transition-colors duration-state-change"
              >
                <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                  code
                </span>
                <span className="font-label text-label-md">GitHub</span>
              </a>
              <a
                href={profile.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-gutter-xs px-gutter-md py-3 bg-surface text-on-surface border border-outline-variant hover:border-secondary hover:text-primary rounded-sm transition-colors duration-state-change"
              >
                <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                  person
                </span>
                <span className="font-label text-label-md">LinkedIn</span>
              </a>
            </div>
          </div>
        </div>

        {/* Right Column: Tactical Recon / Terminal Card */}
        <div className="lg:col-span-5">
          <article className="relative bg-surface border border-outline-variant rounded-none">
            <CornerCrosshairs variant="primary" size="md" />

            {/* Terminal Title Bar */}
            <header className="px-gutter-md py-gutter-sm bg-surface-container border-b border-outline-variant flex items-center justify-between gap-gutter-sm">
              <div className="flex items-center gap-gutter-xs">
                <span className="w-2.5 h-2.5 rounded-full bg-primary" aria-hidden="true" />
                <span className="w-2.5 h-2.5 rounded-full bg-outline" aria-hidden="true" />
                <span className="w-2.5 h-2.5 rounded-full bg-outline" aria-hidden="true" />
              </div>
              <span className="font-label text-label-md text-on-surface-variant">recon_profile.sh</span>
              <span className="font-label text-label-sm text-on-primary-container">ACTIVE</span>
            </header>

            <div className="p-gutter-lg flex flex-col gap-gutter-md">
              <div className="pb-gutter-sm border-b border-outline-variant">
                <p className="font-label text-label-md text-on-surface">
                  <span className="text-primary">root@tilashma:~#</span> ./list-domains --active
                </p>
              </div>

              <ul className="flex flex-col gap-gutter-md" aria-label="Active security focus areas">
                {focusDomains.map((domain) => (
                  <li key={domain.title} className="flex items-start justify-between gap-gutter-md">
                    <div className="flex items-center gap-gutter-sm">
                      <span
                        role="status"
                        aria-label={domain.active ? 'Active' : 'Inactive'}
                        className="inline-block w-2 h-2 rounded-full bg-primary shrink-0"
                      />
                      <span className="font-title text-title-md text-on-surface">{domain.title}</span>
                    </div>
                    <span className="font-label text-label-md text-on-surface-variant text-right shrink-0">{domain.tag}</span>
                  </li>
                ))}
              </ul>

              <div className="pt-gutter-sm border-t border-outline-variant flex items-center justify-between gap-gutter-sm">
                <span className="font-label text-label-md text-on-surface-variant">{profile.locationLabel}</span>
                <span className="font-label text-label-md text-primary">ONLINE</span>
              </div>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}

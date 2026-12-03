import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { profile } from '../data/profile';
import { useTheme } from '../hooks/useTheme';

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const { pathname } = useLocation();
  const { theme, toggleTheme } = useTheme();

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  const isAlbum = pathname.startsWith('/album');
  const isBlog = pathname.startsWith('/blog');

  const navLinkClass = (active: boolean) =>
    `font-label text-label-md transition-colors duration-state-change ${
      active ? 'text-primary' : 'text-on-surface-variant hover:text-primary'
    }`;

  const mobileLinkClass = (active: boolean) =>
    `font-label text-label-lg py-gutter-xs transition-colors duration-state-change ${
      active ? 'text-primary' : 'text-on-surface hover:text-primary'
    }`;

  const themeLabel = theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode';

  return (
    <header className="sticky top-0 z-40 bg-surface border-b border-outline-variant transition-colors duration-state-change">
      <div className="max-w-6xl mx-auto px-gutter-md md:px-gutter-xl h-16 flex items-center justify-between gap-gutter-md">
        <Link
          to="/#top"
          className="inline-flex items-center gap-gutter-sm group focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary"
        >
          <span
            className="inline-flex items-center justify-center w-7 h-7 bg-secondary text-on-secondary font-label text-label-md border border-secondary group-hover:bg-primary group-hover:border-primary transition-colors duration-state-change"
            aria-hidden="true"
          >
            &gt;_
          </span>
          <span className="font-label text-label-lg text-on-surface">
            {profile.brandName}
          </span>
        </Link>

        <nav aria-label="Primary navigation" className="hidden md:flex items-center gap-gutter-lg">
          <Link to="/#projects" className={navLinkClass(false)}>
            Products &amp; Projects
          </Link>
          <Link to="/#achievements" className={navLinkClass(false)}>
            Achievements
          </Link>
          <Link to="/blog" aria-current={isBlog ? 'page' : undefined} className={navLinkClass(isBlog)}>
            Blog
          </Link>
          <Link to="/album" aria-current={isAlbum ? 'page' : undefined} className={navLinkClass(isAlbum)}>
            Album
          </Link>
          <Link to="/#education" className={navLinkClass(false)}>
            Education
          </Link>

          <button
            type="button"
            onClick={toggleTheme}
            aria-label={themeLabel}
            title={themeLabel}
            className="inline-flex items-center justify-center w-9 h-9 bg-surface-canvas text-on-surface border border-outline-variant hover:border-primary hover:text-primary focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary rounded-sm transition-colors duration-state-change cursor-pointer"
          >
            <span className="material-symbols-outlined text-title-md" aria-hidden="true">
              {theme === 'dark' ? 'light_mode' : 'dark_mode'}
            </span>
          </button>

          <Link
            to="/#contact"
            className="inline-flex items-center justify-center gap-gutter-sm px-gutter-md py-gutter-sm bg-surface text-primary border border-primary hover:bg-primary-container focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary rounded-sm transition-colors duration-state-change ease-state-change"
          >
            <span className="font-label text-label-md">Contact</span>
          </Link>
        </nav>

        <div className="md:hidden flex items-center gap-gutter-sm">
          <button
            type="button"
            onClick={toggleTheme}
            aria-label={themeLabel}
            title={themeLabel}
            className="inline-flex items-center justify-center w-10 h-10 bg-surface-canvas text-on-surface border border-outline-variant hover:border-primary hover:text-primary rounded-sm transition-colors duration-state-change cursor-pointer"
          >
            <span className="material-symbols-outlined text-title-md" aria-hidden="true">
              {theme === 'dark' ? 'light_mode' : 'dark_mode'}
            </span>
          </button>

          <button
            type="button"
            aria-label="Toggle navigation menu"
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-drawer"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex items-center justify-center w-10 h-10 bg-surface text-on-surface border border-outline-variant hover:border-primary rounded-sm transition-colors duration-state-change"
          >
            <span className="material-symbols-outlined text-title-md" aria-hidden="true">
              {mobileOpen ? 'close' : 'menu'}
            </span>
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div
          id="mobile-nav-drawer"
          className="md:hidden border-t border-outline-variant bg-surface px-gutter-md py-gutter-md"
        >
          <nav aria-label="Mobile navigation" className="flex flex-col gap-gutter-sm">
            <Link to="/#projects" onClick={() => setMobileOpen(false)} className={mobileLinkClass(false)}>
              Products &amp; Projects
            </Link>
            <Link to="/#achievements" onClick={() => setMobileOpen(false)} className={mobileLinkClass(false)}>
              Achievements
            </Link>
            <Link
              to="/blog"
              aria-current={isBlog ? 'page' : undefined}
              onClick={() => setMobileOpen(false)}
              className={mobileLinkClass(isBlog)}
            >
              Blog
            </Link>
            <Link
              to="/album"
              aria-current={isAlbum ? 'page' : undefined}
              onClick={() => setMobileOpen(false)}
              className={mobileLinkClass(isAlbum)}
            >
              Album
            </Link>
            <Link to="/#education" onClick={() => setMobileOpen(false)} className={mobileLinkClass(false)}>
              Education
            </Link>
            <Link
              to="/#contact"
              onClick={() => setMobileOpen(false)}
              className="font-label text-label-lg text-primary py-gutter-xs border-t border-outline-variant pt-gutter-sm"
            >
              Contact -&gt;
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
}

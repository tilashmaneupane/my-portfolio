import { useState } from 'react';
import { CornerCrosshairs } from './CornerCrosshairs';
import { ProjectCategory, ProjectItem, projects } from '../data/projects';
import { profile } from '../data/profile';

function ProjectCard({ project }: { project: ProjectItem }) {
  const isProduct = project.category === 'product';

  return (
    <article className="relative h-full bg-surface-canvas border border-outline-variant p-gutter-lg rounded-none flex flex-col justify-between gap-gutter-md hover:border-secondary transition-colors duration-state-change">
      <CornerCrosshairs variant="secondary" size="sm" />

      <div className="flex flex-col gap-gutter-md">
        <div className="bg-surface border border-outline-variant p-gutter-md flex flex-col gap-gutter-xs font-label text-label-sm">
          {project.terminalHeader && (
            <div className="flex items-center justify-between border-b border-outline-variant pb-gutter-xs mb-gutter-xs">
              <span className="text-on-surface-variant">{project.terminalHeader}</span>
              {project.terminalStatus && <span className="text-primary">{project.terminalStatus}</span>}
            </div>
          )}
          {project.terminalLines.map((line, idx) => (
            <p key={idx} className={line.muted ? 'text-on-surface-variant' : 'text-on-surface'}>
              {line.prefix && <span className="text-primary">{line.prefix} </span>}
              {line.text}
            </p>
          ))}
        </div>

        <header className="flex flex-col gap-gutter-xs">
          <div className="flex items-center justify-between gap-gutter-sm">
            <h3 className="font-headline text-headline-sm text-on-surface">{project.title}</h3>
            {isProduct && (
              <span className="font-label text-label-sm text-on-primary-container bg-primary-container px-gutter-sm py-gutter-xs shrink-0">
                {project.badge}
              </span>
            )}
          </div>
          <p className="font-body text-body-md text-on-surface-variant">{project.description}</p>
        </header>

        <div className="flex flex-wrap gap-gutter-xs">
          {project.tags.map((tag) => (
            <span
              key={tag}
              className="font-label text-label-sm bg-surface border border-outline-variant text-on-surface-variant px-gutter-sm py-gutter-xs"
            >
              {tag}
            </span>
          ))}
        </div>
      </div>

      <footer className="pt-gutter-md border-t border-outline-variant flex items-center justify-between gap-gutter-md">
        <a
          href={project.githubUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="font-label text-label-md text-on-surface hover:text-primary transition-colors duration-state-change"
        >
          GitHub -&gt;
        </a>
        {isProduct && project.liveUrl ? (
          <a
            href={project.liveUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="font-label text-label-md text-primary hover:text-primary-hover transition-colors duration-state-change"
          >
            Live Preview -&gt;
          </a>
        ) : (
          <span className="font-label text-label-sm text-on-surface-variant">{project.badge}</span>
        )}
      </footer>
    </article>
  );
}

export function ProjectsSection() {
  const [activeTab, setActiveTab] = useState<ProjectCategory>('product');
  const visibleProjects = projects.filter((p) => p.category === activeTab);

  return (
    <section id="projects" className="py-section border-b border-outline-variant bg-surface">
      <div className="max-w-6xl mx-auto px-gutter-md md:px-gutter-xl flex flex-col gap-gutter-xl">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-gutter-lg">
          <div className="flex flex-col gap-gutter-xs">
            <span className="font-label text-label-md text-primary">01 // PROJECTS &amp; PRODUCTS</span>
            <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-on-surface">
              Products &amp; Projects
            </h2>
          </div>

          {projects.length > 0 && (
            <div
              role="tablist"
              aria-label="Project categories"
              className="inline-flex flex-wrap border border-outline-variant bg-surface-canvas p-gutter-xs gap-gutter-xs"
            >
              <button
                role="tab"
                type="button"
                id="tab-products"
                aria-selected={activeTab === 'product'}
                aria-controls="panel-projects"
                onClick={() => setActiveTab('product')}
                className={`px-gutter-sm md:px-gutter-md py-gutter-sm transition-colors duration-state-change ease-state-change cursor-pointer ${
                  activeTab === 'product'
                    ? 'bg-secondary text-on-secondary'
                    : 'bg-surface text-on-surface-variant hover:text-on-surface'
                }`}
              >
                <span className="font-label text-label-md">Products</span>
              </button>
              <button
                role="tab"
                type="button"
                id="tab-security-projects"
                aria-selected={activeTab === 'security'}
                aria-controls="panel-projects"
                onClick={() => setActiveTab('security')}
                className={`px-gutter-sm md:px-gutter-md py-gutter-sm transition-colors duration-state-change ease-state-change cursor-pointer ${
                  activeTab === 'security'
                    ? 'bg-secondary text-on-secondary'
                    : 'bg-surface text-on-surface-variant hover:text-on-surface'
                }`}
              >
                <span className="font-label text-label-md">Security &amp; Dev Projects</span>
              </button>
            </div>
          )}
        </div>

        {projects.length === 0 ? (
          <article className="relative bg-surface-canvas border border-outline-variant p-gutter-lg md:p-gutter-xl rounded-none flex flex-col md:flex-row md:items-center justify-between gap-gutter-lg">
            <CornerCrosshairs variant="primary" size="md" />

            <div className="flex flex-col gap-gutter-sm">
              <span className="self-start inline-flex items-center gap-gutter-sm px-gutter-sm py-gutter-xs bg-primary-container text-on-primary-container border border-primary rounded-sm font-label text-label-sm">
                <span className="w-2 h-2 rounded-full bg-primary" aria-hidden="true" />
                [ STATUS: INITIALIZING ]
              </span>
              <h3 className="font-headline text-headline-sm text-on-surface">
                Products &amp; Security Projects in development
              </h3>
              <p className="font-body text-body-md text-on-surface-variant max-w-prose">
                Check back soon or follow progress on GitHub.
              </p>
            </div>

            <a
              href={profile.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="self-start md:self-center shrink-0 inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-3 bg-primary text-on-primary hover:bg-primary-hover focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary rounded-sm transition-colors duration-state-change ease-state-change"
            >
              <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                code
              </span>
              <span className="font-label text-label-lg">Follow on GitHub -&gt;</span>
            </a>
          </article>
        ) : (
          <div
            role="tabpanel"
            id="panel-projects"
            aria-labelledby={activeTab === 'product' ? 'tab-products' : 'tab-security-projects'}
            className="grid grid-cols-1 md:grid-cols-2 gap-gutter-lg items-stretch"
          >
            {visibleProjects.map((project) => (
              <ProjectCard key={project.id} project={project} />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}

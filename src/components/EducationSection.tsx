import { educationMilestones } from '../data/profile';

export function EducationSection() {
  return (
    <section id="education" className="py-section border-b border-outline-variant bg-surface">
      <div className="max-w-6xl mx-auto px-gutter-md md:px-gutter-xl flex flex-col gap-gutter-xl">
        <div className="flex flex-col gap-gutter-xs">
          <span className="font-label text-label-md text-primary">05 // EDUCATION</span>
          <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-on-surface">
            Educational Background
          </h2>
        </div>

        <ol className="relative border-l border-outline-variant ml-3 flex flex-col gap-gutter-xl">
          {educationMilestones.map((milestone) => (
            <li key={milestone.id} className="pl-gutter-lg relative">
              <span
                className={`absolute -left-1.5 top-1.5 w-3 h-3 rounded-full border-2 border-surface ${
                  milestone.current ? 'bg-primary' : 'bg-secondary'
                }`}
                aria-hidden="true"
              />
              <div className="bg-surface-canvas border border-outline-variant p-gutter-lg flex flex-col md:flex-row md:items-center justify-between gap-gutter-sm">
                <div className="flex flex-col gap-gutter-xs">
                  <h3 className="font-headline text-headline-sm text-on-surface">{milestone.degree}</h3>
                  <p className="font-body text-body-md text-on-surface-variant">{milestone.institution}</p>
                </div>
                <span
                  className={`font-label text-label-md px-gutter-sm py-gutter-xs tabular-nums self-start md:self-center ${
                    milestone.current
                      ? 'text-on-primary-container bg-primary-container'
                      : 'text-on-surface-variant bg-surface border border-outline-variant'
                  }`}
                >
                  {milestone.period}
                </span>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

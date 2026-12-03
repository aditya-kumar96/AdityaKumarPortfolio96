
import type { PageId, TransitionType } from '../types/portfolio';
import { useEffect } from 'react';


import { useAppDispatch } from '../hooks/useAppDispatch';
import { useAppSelector } from '../hooks/useAppSelector';
import { fetchExperiences } from '../store/slices/experienceSlice';

interface ExperiencePageProps {
  onNavigate: (page: PageId, transition?: TransitionType) => void;
  onOpenResume: () => void;
}

export function ExperiencePage({ onOpenResume }: ExperiencePageProps) {
  const accentBars = ['primary', 'secondary', 'outline'] as const;
  const dispatch = useAppDispatch();

  const { data: experiences, loading, error } = useAppSelector(
    (state) => state.experience
  );

  useEffect(() => {
    dispatch(fetchExperiences());
  }, [dispatch]);

  const getAccentBarClass = (bar: 'primary' | 'secondary' | 'outline') => {
    if (bar === 'primary') return 'bg-primary';
    if (bar === 'secondary') return 'bg-secondary';
    return 'bg-outline-variant';
  };

  const getTenureColor = (bar: 'primary' | 'secondary' | 'outline') => {
    if (bar === 'primary') return 'text-primary';
    if (bar === 'secondary') return 'text-secondary';
    return 'text-outline';
  };

  const formatMonthYear = (date: string) => {
    const parsedDate = new Date(`${date}T00:00:00Z`);

    return new Intl.DateTimeFormat('en-US', {
      month: 'short',
      year: 'numeric',
      timeZone: 'UTC',
    }).format(parsedDate);
  };

  const getPeriodBadge = (
    startDate: string,
    endDate: string | null,
    isCurrent: boolean
  ) => {
    const start = formatMonthYear(startDate);
    const end = isCurrent || !endDate
      ? 'Present'
      : formatMonthYear(endDate);

    return `${start} – ${end}`;
  };

  const getTenureLabel = (
    startDate: string,
    endDate: string | null,
    isCurrent: boolean
  ) => {
    const start = new Date(`${startDate}T00:00:00Z`);
    const end = isCurrent || !endDate
      ? new Date()
      : new Date(`${endDate}T00:00:00Z`);

    let months =
      (end.getUTCFullYear() - start.getUTCFullYear()) * 12 +
      (end.getUTCMonth() - start.getUTCMonth());

    months = Math.max(0, months);

    const years = Math.floor(months / 12);
    const remainingMonths = months % 12;

    const duration = [
      years > 0 ? `${years} Year${years !== 1 ? 's' : ''}` : '',
      remainingMonths > 0
        ? `${remainingMonths} Month${remainingMonths !== 1 ? 's' : ''}`
        : '',
    ].filter(Boolean).join(' ');

    return `${isCurrent ? 'Present Role' : 'Previous Role'} · ${duration || 'Less than 1 Month'}`;
  };



  return (
    <div className="flex flex-col w-full">
      {/* Top Ambient Telemetry Gradient */}
      <div className="w-full relative overflow-hidden bg-surface-container-lowest py-space-xl">
        <div className="absolute -top-24 right-1/4 w-96 h-96 rounded-full bg-primary/5 blur-3xl pointer-events-none"></div>
        <div className="absolute bottom-0 left-10 w-72 h-72 rounded-full bg-secondary/5 blur-2xl pointer-events-none"></div>
        <div className="max-w-7xl mx-auto px-gutter relative z-10">

          {/* Main Header Block */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-space-lg items-end">
            <div className="lg:col-span-8 space-y-space-sm">
              <h1 className="font-headline-xl text-headline-xl text-on-surface tracking-tight">
                Experience &amp; Engineering Impact
              </h1>
              <p className="font-body-lg text-body-lg text-on-surface-variant max-w-3xl">
                5+ years building and scaling cross-platform mobile apps, native Android kiosk software, payment integrations, and high-concurrency microservices.
              </p>
            </div>

            {/* Action Panel */}
            <div className="lg:col-span-4 flex flex-col sm:flex-row lg:flex-col gap-2.5 items-stretch lg:items-end">
              <button
                type="button"
                onClick={onOpenResume}
                className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg bg-primary text-on-primary font-label-md text-label-md hover:bg-primary-fixed transition-colors shadow-md group whitespace-nowrap shrink-0"
              >
                <span className="material-symbols-outlined text-[18px]">description</span>
                <span>Download Full Resume (.PDF)</span>
                <span className="material-symbols-outlined text-[14px] group-hover:translate-x-0.5 transition-transform">
                  download
                </span>
              </button>

            </div>
          </div>




        </div>
      </div>

      {/* Main Timeline Content Container */}
      <div className="w-full bg-surface py-space-xl">
        <div className="max-w-7xl mx-auto px-gutter grid grid-cols-1 lg:grid-cols-12 gap-space-xl">
          {/* Left Column: Chronological Career Path (8 Columns) */}
          <div className="lg:col-span-8 space-y-space-lg">
            <div className="flex items-center justify-between pb-space-sm">
              <h2 className="font-headline-lg text-headline-lg text-on-surface">
                Career Path &amp; Deliverables
              </h2>
              <span className="font-code-sm text-code-sm text-outline">SCROLL TO INSPECT</span>
            </div>

            {loading && (
              <p className="font-body-md text-body-md text-on-surface-variant">
                Loading experience...
              </p>
            )}

            {error && !loading && (
              <p className="font-body-md text-body-md text-error">
                Failed to load experience: {error}
              </p>
            )}

            {!loading && !error && experiences.length === 0 && (
              <p className="font-body-md text-body-md text-on-surface-variant">
                No experience added yet.
              </p>
            )}
            {!loading && !error && experiences.map((role, index) => {
              const accentBar = accentBars[index % accentBars.length];

              return (
                <article
                  key={role.id}
                  className="p-space-lg bg-surface-container rounded-xl shadow-sm hover:shadow-md transition-shadow relative overflow-hidden group"
                >
                  <div
                    className={`absolute top-0 left-0 w-1.5 h-full ${getAccentBarClass(accentBar)}`}
                  ></div>
                  <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-space-xs mb-space-sm">
                    <div>
                      <span
                        className={`font-code-sm text-code-sm uppercase tracking-wider ${getTenureColor(accentBar)}`}
                      >
                        {getTenureLabel(
                          role.start_date,
                          role.end_date,
                          role.is_current
                        )}
                      </span>
                      <h3 className="font-headline-md text-headline-md text-on-surface mt-0.5">
                        {role.role}
                      </h3>
                      <p
                        className={`font-body-md text-body-md font-medium ${accentBar === 'primary'
                          ? 'text-secondary'
                          : accentBar === 'secondary'
                            ? 'text-primary'
                            : 'text-on-surface-variant'
                          }`}
                      >
                        {role.company}
                      </p>
                    </div>
                    <div className="sm:text-right">
                      <span className="inline-block px-2.5 py-1 rounded-full bg-surface-container-high text-on-surface-variant font-code-sm text-code-sm">
                        {getPeriodBadge(
                          role.start_date,
                          role.end_date,
                          role.is_current
                        )}
                      </span>
                    </div>
                  </div>

                  <div className="p-3 bg-surface-container-low rounded-lg mb-space-md">
                    <p className="font-body-md text-body-md text-on-surface-variant leading-relaxed">
                      <span className="font-semibold text-on-surface">Scope:</span> {role.description}
                    </p>
                  </div>

                  <div className="space-y-space-sm mb-space-md">
                    <h4 className="font-label-sm text-label-sm uppercase tracking-wider text-outline">
                      Key Contributions
                    </h4>
                    {role.contributions.map((item) => (
                      <div key={item} className="flex items-start gap-3">
                        <span className="material-symbols-outlined text-[18px] text-secondary mt-0.5 shrink-0">
                          check_circle
                        </span>
                        <p className="font-body-md text-body-md text-on-surface leading-relaxed">
                          {item}
                        </p>
                      </div>
                    ))}
                  </div>





                  <div className="flex flex-wrap items-center gap-1.5 pt-space-xs">
                    {role.tech_stack.map((tech) => (
                      <span
                        key={tech}
                        className="font-code-sm text-code-sm px-2.5 py-0.5 rounded-full bg-surface-container-high text-on-surface"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </article>
              )
            })}
          </div>

          {/* Right Column: Sidebar Specs & Philosophy (4 Columns) */}
          <aside className="lg:col-span-4 space-y-space-lg">


            {/* Platform Competencies */}
            <div className="p-space-lg bg-surface-container rounded-xl shadow-sm">
              <div className="flex items-center gap-2 mb-space-md">
                <span className="material-symbols-outlined text-[20px] text-secondary">
                  memory
                </span>
                <h3 className="font-headline-md text-headline-md text-on-surface">
                  Platform Competencies
                </h3>
              </div>
              <div className="space-y-3 font-code-sm text-code-sm">

              </div>
            </div>




          </aside>
        </div>
      </div>

      {/* Bottom Conversion & Direct Outreach CTA */}
      <section className="w-full bg-surface-container-lowest py-space-xl border-t border-surface-container-highest/60 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-gutter relative z-10">
          <div className="p-space-xl bg-surface-container rounded-2xl flex flex-col md:flex-row items-start md:items-center justify-between gap-space-lg">
            <div className="space-y-space-xs max-w-xl">
              <span className="font-code-sm text-code-sm text-secondary uppercase tracking-wider">
                INITIATE TECHNICAL COLLABORATION
              </span>
              <h2 className="font-headline-lg text-headline-lg text-on-surface">
                Let’s build something meaningful.
              </h2>
              <p className="font-body-md text-body-md text-on-surface-variant">
                I’m open to discussing mobile and full-stack development opportunities.
              </p>
            </div>
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-space-sm w-full md:w-auto">
              <a
                href="mailto:aadi.kori.6395@gmail.com"
                className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-lg bg-primary text-on-primary font-label-md text-label-md hover:bg-primary-fixed transition-colors shadow-md whitespace-nowrap shrink-0"
              >
                <span className="material-symbols-outlined text-[18px]">mail</span>
                <span>aadi.kori.6395@gmail.com</span>
              </a>
              <button
                type="button"
                onClick={onOpenResume}
                className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-lg bg-surface-container-high text-on-surface hover:bg-surface-bright font-label-md text-label-md transition-colors whitespace-nowrap shrink-0"
              >
                <span className="material-symbols-outlined text-[18px]">file_download</span>
                <span>Download .PDF</span>
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

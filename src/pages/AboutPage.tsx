import type { PageId, TransitionType } from '../types/portfolio';
import { PortraitImage } from '../components/PortraitImage';
import { useEffect, useState } from 'react';
import { useAppDispatch } from '../hooks/useAppDispatch';
import { useAppSelector } from '../hooks/useAppSelector';
import { fetchAbout } from '../store/slices/aboutSlice';


interface AboutPageProps {
  onNavigate: (page: PageId, transition?: TransitionType) => void;
}

export function AboutPage({ onNavigate }: AboutPageProps) {
  const [copiedCode, setCopiedCode] = useState(false);

  const dispatch = useAppDispatch();

  const { data, loading, error } = useAppSelector(
    (state) => state.about
  );

  useEffect(() => {
    dispatch(fetchAbout());
  }, [dispatch]);

  const handleCopyContract = async () => {
    const code = data?.code_example_content;
    if (typeof code !== 'string') {
      return;
    }
    try {
      await navigator.clipboard.writeText(code);
      setCopiedCode(true);
      setTimeout(() => setCopiedCode(false), 1800);
    } catch {
      // Clipboard fallback ignored
    }
  };

  const handlePushLink = (e: React.MouseEvent<HTMLAnchorElement>, page: PageId) => {
    e.preventDefault();
    onNavigate(page, 'push');
  };
  if (loading) {
    return (
      <div className="w-full max-w-7xl mx-auto px-gutter py-space-xl">
        <p className="font-body-md text-body-md text-on-surface-variant">
          Loading About page...
        </p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="w-full max-w-7xl mx-auto px-gutter py-space-xl">
        <p className="font-body-md text-body-md text-error">
          Failed to load About page: {error}
        </p>
      </div>
    );
  }

  if (!data) {
    return (
      <div className="w-full max-w-7xl mx-auto px-gutter py-space-xl">
        <p className="font-body-md text-body-md text-on-surface-variant">
          About content is not available.
        </p>
      </div>
    );
  }

  return (
    <div className="flex flex-col w-full">
      {/* Top Technical Masthead */}
      <section className="w-full max-w-7xl mx-auto px-gutter pt-space-lg pb-space-xl">
        <div className="flex flex-col gap-space-sm max-w-4xl">
          <div className="flex items-center gap-space-sm">
            <span className="font-code-sm text-code-sm text-secondary bg-surface-container-low px-2.5 py-1 rounded-full border-none shadow-sm">
              04 // ENGINEERING PROFILE &amp; CORE PRINCIPLES
            </span>
            <span className="inline-block w-2 h-2 rounded-full bg-secondary animate-pulse"></span>
          </div>
          <h1 className="font-headline-xl text-headline-xl text-on-surface tracking-tight">
            About &amp; Technical Strengths
          </h1>
          <p className="font-body-lg text-body-lg text-on-surface-variant leading-relaxed">
            A product-minded mobile and full-stack software developer with 5+ years of experience crafting dependable, high-performance systems.
          </p>
        </div>
      </section>

      {/* Main Asymmetric Split */}
      <section className="w-full max-w-7xl mx-auto px-gutter pb-space-xl">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-space-lg items-start">
          {/* Left Column (7 cols) */}
          <div className="lg:col-span-7 flex flex-col gap-space-lg">
            {/* Story Card */}
            <div className="bg-surface-container-low rounded-xl p-space-lg shadow-sm flex flex-col gap-space-md">
              <div className="flex items-center justify-between pb-space-xs">
                <span className="font-code-sm text-code-sm text-outline tracking-wider uppercase">
                  01 / ARCHITECTURE PERSPECTIVE
                </span>
                <span className="font-code-sm text-code-sm text-secondary">sys_uptime: 5+ yrs</span>
              </div>
              <h2 className="font-headline-md text-headline-md text-on-surface">
                Hello, I&apos;m Aditya Kumar.
              </h2>
              <div className="space-y-space-md font-body-md text-body-md text-on-surface-variant leading-relaxed">
                {data.story.map((paragraph, index) => (
                  <p key={index}>{paragraph}</p>
                ))}
              </div>
              {/* Micro Telemetry Sparkline */}
              <div className="bg-surface-container rounded-lg p-space-sm mt-space-xs flex flex-wrap items-center justify-between gap-space-md">
                <div className="flex items-center gap-space-sm">
                  <span className="material-symbols-outlined text-secondary text-[20px]">speed</span>
                  <span className="font-code-sm text-code-sm text-on-surface">
                    Target Frame Budget
                  </span>
                </div>
                <div className="flex items-center gap-3">
                  <svg className="w-32 h-6 text-secondary" fill="none" viewBox="0 0 128 24">
                    <path
                      d="M0 12 L20 12 L30 4 L40 18 L50 12 L70 12 L80 6 L90 14 L100 12 L128 12"
                      stroke="currentColor"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="1.75"
                    />
                  </svg>
                  <span className="font-code-sm text-code-sm text-secondary bg-surface-container-high px-2 py-0.5 rounded tabular-nums">
                    16.6ms (60 FPS)
                  </span>
                </div>
              </div>
            </div>

            {/* Quick Facts Matrix Card */}
            <div className="bg-surface-container-low rounded-xl p-space-lg shadow-sm">
              <h3 className="font-label-md text-label-md text-outline uppercase tracking-wider mb-space-md">
                Operational Blueprint &amp; Logistics
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-space-md">
                <div className="bg-surface-container rounded-lg p-space-sm flex flex-col gap-1">
                  <div className="flex items-center gap-1.5 text-outline">
                    <span className="material-symbols-outlined text-[16px]">location_on</span>
                    <span className="font-label-sm text-label-sm">Location</span>
                  </div>
                  <p className="font-body-md text-body-md text-on-surface font-medium">
                    Noida,India
                  </p>
                  <span className="font-code-sm text-code-sm text-outline">
                    Global Remote
                  </span>
                </div>
                <div className="bg-surface-container rounded-lg p-space-sm flex flex-col gap-1">
                  <div className="flex items-center gap-1.5 text-outline">
                    <span className="material-symbols-outlined text-[16px]">translate</span>
                    <span className="font-label-sm text-label-sm">Languages</span>
                  </div>
                  <p className="font-body-md text-body-md text-on-surface font-medium">
                    English (Conversational)
                  </p>
                  <span className="font-code-sm text-code-sm text-outline">
                    Hindi (Native)
                  </span>
                </div>
                <div className="bg-surface-container rounded-lg p-space-sm flex flex-col gap-1">
                  <div className="flex items-center gap-1.5 text-outline">
                    <span className="material-symbols-outlined text-[16px]">sync_alt</span>
                    <span className="font-label-sm text-label-sm">Work Style</span>
                  </div>
                  <p className="font-body-md text-body-md text-on-surface font-medium">
                    Async-First
                  </p>
                  <span className="font-code-sm text-code-sm text-outline">
                    RFCs &amp; Clean Docs
                  </span>
                </div>
              </div>
            </div>

            {/* Architecture Excerpt / Code Snippet Preview */}
            <div className="bg-surface-container-lowest rounded-xl p-space-md shadow-sm">
              <div className="flex items-center justify-between pb-space-xs text-outline font-code-sm text-code-sm">
                <div className="flex items-center gap-2">
                  <span className="inline-block w-2.5 h-2.5 rounded-full bg-error"></span>
                  <span className="inline-block w-2.5 h-2.5 rounded-full bg-tertiary"></span>
                  <span className="inline-block w-2.5 h-2.5 rounded-full bg-secondary"></span>
                  <span className="ml-2 text-on-surface-variant">
                    {data.code_example_filename}
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-outline">Spec v3</span>
                  <button
                    type="button"
                    onClick={handleCopyContract}
                    className="inline-flex items-center gap-1 px-2 py-0.5 rounded bg-surface-container-high text-on-surface-variant hover:text-on-surface transition-colors"
                  >
                    <span className="material-symbols-outlined text-[13px]">
                      {copiedCode ? 'check' : 'content_copy'}
                    </span>
                    <span>{copiedCode ? 'Copied' : 'Copy'}</span>
                  </button>
                </div>
              </div>
              <pre className="font-code-sm text-code-sm text-on-surface-variant overflow-x-auto pt-space-xs leading-relaxed">
                <code>{data.code_example_content}</code>
              </pre>
            </div>
          </div>

          {/* Right Column: Profile Showcase & Focus Areas (5 cols) */}
          <div className="lg:col-span-5 flex flex-col gap-space-lg">
            {/* Photographic Frame Card */}
            <div className="bg-surface-container-low rounded-xl p-space-md shadow-md flex flex-col gap-space-md">
              <div className="relative w-full aspect-square rounded-lg overflow-hidden bg-surface-container-highest group">
                <PortraitImage
                  alt="Aditya Kumar Portrait"
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-surface-container-lowest via-transparent to-transparent opacity-80"></div>
                <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between p-space-xs bg-surface-container-low/90 backdrop-blur-md rounded-lg">
                  <div className="flex flex-col">
                    <span className="font-label-sm text-label-sm text-on-surface font-semibold">
                      Aditya Kumar
                    </span>
                    <span className="font-code-sm text-code-sm text-secondary">
                      Full Stack Developer
                    </span>
                  </div>
                  <span className="font-code-sm text-code-sm text-outline px-2 py-0.5 rounded bg-surface-container">
                    Noida · Remote
                  </span>
                </div>
              </div>

            </div>

            {/* Four Focus Areas List */}
            <div className="bg-surface-container-low rounded-xl p-space-lg shadow-sm flex flex-col gap-space-md">
              <h3 className="font-label-md text-label-md text-outline uppercase tracking-wider">
                Primary Engineering Focus Areas
              </h3>

              <div className="flex flex-col gap-space-sm">
                {data.focus_areas.map((area, index) => {
                  const icons = ['phone_iphone', 'point_of_sale', 'dns', 'web'];
                  const iconClasses = [
                    'text-primary',
                    'text-secondary',
                    'text-tertiary',
                    'text-on-surface',
                  ];

                  return (
                    <div
                      key={area.title}
                      className="bg-surface-container rounded-lg p-space-sm flex items-start gap-space-sm transition-all hover:bg-surface-container-high"
                    >
                      <span
                        className={`material-symbols-outlined ${iconClasses[index % iconClasses.length]} text-[22px] mt-0.5`}
                      >
                        {icons[index % icons.length]}
                      </span>

                      <div className="flex flex-col">
                        <span className="font-body-md text-body-md text-on-surface font-semibold">
                          {area.title}
                        </span>

                        <p className="font-body-sm text-body-sm text-on-surface-variant">
                          {area.description}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Technical Competency Matrix */}
      <section className="w-full max-w-7xl mx-auto px-gutter pb-space-xl">
        <div className="flex flex-col gap-space-sm mb-space-lg">
          <div className="flex items-center gap-space-xs">
            <span className="font-code-sm text-code-sm text-secondary bg-surface-container-low px-2 py-0.5 rounded">
              02 // STACK TAXONOMY
            </span>
          </div>
          <h2 className="font-headline-lg text-headline-lg text-on-surface tracking-tight">
            Structured Technology Matrix
          </h2>
          <p className="font-body-md text-body-md text-on-surface-variant">
            A verified inventory of technologies utilized in commercial high-scale deployments, with no arbitrary percentages or metric gauges.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-space-md">
          {data.stack_categories.map((cat) => (
            <div
              key={cat.category}
              className="bg-surface-container-low rounded-xl p-space-md shadow-sm flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center gap-space-sm pb-space-sm">
                  <span className="material-symbols-outlined text-primary text-[20px]">
                    code
                  </span>
                  <h3 className="font-label-md text-label-md text-on-surface font-semibold">
                    {cat.category}
                  </h3>
                </div>

                <div className="flex flex-wrap gap-1.5">
                  {cat.items.map((tag) => (
                    <span
                      key={tag}
                      className="font-code-sm text-code-sm px-2.5 py-1 rounded bg-surface-container text-on-surface"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Work Approach & Engineering Principles */}
      <section className="w-full max-w-7xl mx-auto px-gutter pb-space-xl">
        <div className="bg-surface-container-low rounded-xl p-space-lg shadow-sm">
          <div className="flex flex-col gap-space-sm mb-space-lg">
            <span className="font-code-sm text-code-sm text-secondary bg-surface-container px-2.5 py-1 rounded-full w-fit">
              03 // WORK APPROACH
            </span>
            <h2 className="font-headline-lg text-headline-lg text-on-surface tracking-tight">
              How I Build &amp; Lead Systems
            </h2>
            <p className="font-body-md text-body-md text-on-surface-variant max-w-3xl">
              Code is cheap to write but expensive to maintain. I operate with disciplined engineering patterns that safeguard project velocity as systems scale.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-space-lg">
            {data.work_principles.map((principle, index) => {
              const icons = ['verified_user', 'troubleshoot', 'groups'];
              const iconClasses = ['text-primary', 'text-secondary', 'text-tertiary'];

              return (
                <div
                  key={principle.title}
                  className="bg-surface-container rounded-xl p-space-md flex flex-col gap-space-sm"
                >
                  <div
                    className={`w-10 h-10 rounded-lg bg-surface-container-high flex items-center justify-center ${iconClasses[index % iconClasses.length]}`}
                  >
                    <span className="material-symbols-outlined text-[24px]">
                      {icons[index % icons.length]}
                    </span>
                  </div>

                  <h3 className="font-headline-md text-headline-md text-on-surface">
                    {principle.title}
                  </h3>

                  <p className="font-body-md text-body-md text-on-surface-variant leading-relaxed">
                    {principle.description}
                  </p>
                </div>
              );
            })}


          </div>
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="w-full max-w-7xl mx-auto px-gutter pb-space-xl">
        <div className="bg-surface-container-low rounded-xl p-space-lg shadow-sm flex flex-col md:flex-row items-start md:items-center justify-between gap-space-lg">
          <div className="space-y-space-xs max-w-2xl">
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-secondary"></span>
              <span className="font-code-sm text-code-sm text-secondary font-medium">
                Ready for impactful challenges
              </span>
            </div>
            <h3 className="font-headline-lg text-headline-lg text-on-surface tracking-tight">
              {data.cta_title}
            </h3>
            <p className="font-body-md text-body-md text-on-surface-variant">
              {data.cta_description}
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-space-sm">
            <a
              href="#contact"
              data-path="contact"
              onClick={(e) => handlePushLink(e, 'contact')}
              className="inline-flex items-center gap-2 h-10 px-space-md bg-primary text-on-primary font-label-md text-label-md rounded-lg shadow-sm hover:opacity-90 transition-all whitespace-nowrap shrink-0"
            >
              <span>Start a Conversation</span>
              <span className="material-symbols-outlined text-[16px]">arrow_forward</span>
            </a>
            <a
              href="#projects"
              data-path="projects"
              onClick={(e) => handlePushLink(e, 'projects')}
              className="inline-flex items-center gap-2 h-10 px-space-md bg-surface-container text-on-surface font-label-md text-label-md rounded-lg hover:bg-surface-container-high transition-all whitespace-nowrap shrink-0"
            >
              <span>View Production Work</span>
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}

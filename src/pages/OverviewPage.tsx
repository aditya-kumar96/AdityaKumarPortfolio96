
import { PortraitImage } from '../components/PortraitImage';
import type { MouseEvent } from 'react'


import type {
  PageId,
  TransitionType,
  PortfolioProfile,
  PortfolioProject,
} from '../types/portfolio';

interface OverviewPageProps {
  profile: PortfolioProfile | null;
  profileLoading: boolean;
  profileError: string | null;

  projects: PortfolioProject[];
  projectsLoading: boolean;
  projectsError: string | null;

  onNavigate: (page: PageId, transition?: TransitionType) => void;
  onInspectProject: (project: PortfolioProject) => void;
}

const HIGHLIGHTS = [
  {
    icon: 'verified',
    iconClass: 'text-secondary',
    index: '01',
    title: '5+ Years',
    subtitle: 'Professional Software Development',
  },
  {
    icon: 'smartphone',
    iconClass: 'text-primary',
    index: '02',
    title: 'Mobile Development',
    subtitle: 'React Native, TypeScript, JavaScript',
  },
  {
    icon: 'terminal',
    iconClass: 'text-tertiary',
    index: '03',
    title: 'Native Android',
    subtitle: 'Kotlin, Java, Native Modules',
  },
  {
    icon: 'cloud_sync',
    iconClass: 'text-secondary-fixed',
    index: '04',
    title: 'Full-Stack',
    subtitle: 'React, FastAPI, PostgreSQL',
  },
];

const COMPETENCIES = [
  {
    icon: 'phone_iphone',
    iconClass: 'text-primary',
    title: 'Mobile Development',
    desc: 'Building cross-platform mobile applications, integrating APIs, managing application state, and improving performance.',
    tags: [
      'React Native',
      'TypeScript',
      'React Navigation',
      'Redux Toolkit',
      'Firebase',
    ],
  },
  {
    icon: 'desktop_windows',
    iconClass: 'text-secondary',
    title: 'Frontend Development',
    desc: 'Creating responsive web interfaces with reusable components, modern state management, and maintainable UI architecture.',
    tags: [
      'React.js',
      'JavaScript',
      'Tailwind CSS',
      'HTML',
      'CSS',
    ],
  },
  {
    icon: 'dns',
    iconClass: 'text-tertiary',
    title: 'Backend Development',
    desc: 'Developing REST APIs, handling authentication, integrating databases, and building backend services for applications.',
    tags: [
      'Python',
      'FastAPI',
      'SQLAlchemy',
      'PostgreSQL',
      'JWT',
    ],
  },
  {
    icon: 'memory',
    iconClass: 'text-secondary-fixed',
    title: 'Native Android',
    desc: 'Working with native Android code and integrating platform-specific functionality into React Native applications.',
    tags: [
      'Kotlin',
      'Java',
      'Android SDK',
      'Native Modules',
      'Jetpack Compose',
    ],
  },
];

export function OverviewPage({
  profile,
  profileLoading,
  profileError,
  projects,
  projectsLoading,
  projectsError,
  onNavigate,
  onInspectProject,
}: OverviewPageProps) {

  const handlePushLink = (
    e: MouseEvent<HTMLAnchorElement>,
    page: PageId,
  ) => {
    e.preventDefault();
    onNavigate(page, 'push');
  };

  return (
    <div className="flex flex-col w-full">
      {/* Hero Section */}
      <section className="relative w-full px-gutter py-space-xl overflow-hidden">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[720px] h-[720px] rounded-full bg-gradient-to-tr from-primary-container/10 via-secondary/5 to-transparent blur-3xl pointer-events-none -z-10"></div>
        <div className="max-w-6xl mx-auto flex flex-col items-center text-center">
          {/* Status Badge */}
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-surface-container-low shadow-sm mb-space-lg">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-secondary opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-secondary"></span>
            </span>
            <span className="font-code-sm text-code-sm text-secondary tracking-wide">
              {profileLoading
                ? 'Loading profile…'
                : profileError
                  ? 'Profile details temporarily unavailable'
                  : profile?.is_available
                    ? 'Available for opportunities'
                    : 'React Native · Full-Stack Development'}
            </span>
          </div>

          {/* Centered Developer Portrait */}
          <div className="relative mb-space-lg group">
            <div className="p-1 rounded-full bg-gradient-to-b from-surface-container-highest via-surface-container to-surface-container-low shadow-xl">
              <div className="p-1 rounded-full bg-surface-dim">
                <PortraitImage
                  alt={`${profile?.full_name || 'Aditya Kumar'} portrait`}
                  className="w-32 h-32 md:w-40 md:h-40 rounded-full object-cover shadow-inner transition-transform duration-300 group-hover:scale-[1.02]"
                />
              </div>
            </div>
          </div>

          {/* Typography Header */}
          <h1 className="font-headline-xl text-headline-xl tracking-tight text-on-surface mb-space-xs font-bold">
            {profile?.full_name || 'Aditya Kumar'}
          </h1>
          <p className="font-headline-md text-headline-md text-primary font-medium tracking-tight mb-space-md">
            {profile?.headline || 'React Native & Full-Stack Developer'}
          </p>

          {/* Positioning Statement */}
          <p className="font-body-lg text-body-lg text-on-surface-variant max-w-2xl text-center mb-space-lg font-normal">
            {profile?.short_bio}
          </p>

          {/* Action Buttons */}
          <div className="flex flex-wrap items-center justify-center gap-space-sm mb-space-xl">
            <a
              href="#projects"
              onClick={(e) => handlePushLink(e, 'projects')}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-primary-container text-on-primary font-label-md text-label-md transition-all hover:bg-primary duration-200 shadow-md whitespace-nowrap shrink-0"
            >
              <span>Explore Projects</span>
              <span className="material-symbols-outlined text-[18px]">arrow_downward</span>
            </a>
            <a
              href="#contact"
              onClick={(e) => handlePushLink(e, 'contact')}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-surface-container-high text-on-surface hover:bg-surface-container-highest font-label-md text-label-md transition-all duration-200 shadow-sm whitespace-nowrap shrink-0"
            >
              <span> Contact Me</span>
              <span className="material-symbols-outlined text-[18px] text-outline">north_east</span>
            </a>
          </div>

          {/* Key Technical Highlights Bar */}
          <div className="w-full grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-space-sm pt-space-md text-left">
            {HIGHLIGHTS.map((item) => (
              <div
                key={item.index}
                className="p-space-md rounded-xl bg-surface-container-low shadow-sm flex flex-col justify-between"
              >
                <div className="flex items-center justify-between mb-space-sm">
                  <span className={`material-symbols-outlined ${item.iconClass} text-[24px]`}>
                    {item.icon}
                  </span>
                  <span className="font-code-sm text-code-sm text-outline">{item.index}</span>
                </div>
                <div>
                  <div className="font-headline-md text-headline-md text-on-surface font-semibold mb-1">
                    {item.title}
                  </div>
                  <div className="font-body-sm text-body-sm text-on-surface-variant">
                    {item.subtitle}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Projects Section */}
      <section
        className="w-full px-gutter py-space-xl bg-surface-container-lowest"
        id="projects"
      >
        <div className="max-w-6xl mx-auto">
          <div className="mb-space-xl">
            <span className="font-code-sm text-code-sm text-secondary tracking-widest uppercase">
              Selected Work
            </span>

            <h2 className="font-headline-lg text-headline-lg text-on-surface mt-1 font-bold">
              Featured Projects
            </h2>
          </div>

          {projectsLoading ? (
            <p className="text-on-surface-variant">Loading projects…</p>
          ) : projectsError ? (
            <p className="text-on-surface-variant">
              Projects are temporarily unavailable.
            </p>
          ) : projects.filter((project) => project.featured).length === 0 ? (
            <p className="text-on-surface-variant">
              No featured projects available yet.
            </p>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-space-lg">
              {projects
                .filter((project) => project.featured)
                .map((project) => (
                  <article
                    key={project.id}
                    className="p-space-lg rounded-xl bg-surface-container-low shadow-sm flex flex-col"
                  >
                    <h3 className="font-headline-lg text-headline-lg text-on-surface font-semibold mb-space-sm">
                      {project.title}
                    </h3>

                    <p className="font-body-md text-body-md text-on-surface-variant mb-space-md">
                      {project.description}
                    </p>

                    <div className="flex flex-wrap gap-1.5 mb-space-lg">
                      {project.tech_stack
                        .split(",")
                        .map((tech) => tech.trim())
                        .filter(Boolean)
                        .map((tech) => (
                          <span
                            key={tech}
                            className="font-code-sm text-code-sm px-2.5 py-1 rounded bg-surface-container text-on-surface"
                          >
                            {tech}
                          </span>
                        ))}
                    </div>

                    <div className="mt-auto flex flex-wrap items-center gap-space-md">
                      <button
                        type="button"
                        onClick={() => onInspectProject(project)}
                        className="font-label-md text-label-md text-primary hover:text-primary-fixed transition-colors"
                      >
                        View Details →
                      </button>

                      {project.github_url && (
                        <a
                          href={project.github_url}
                          target="_blank"
                          rel="noreferrer"
                          className="font-label-md text-label-md text-on-surface-variant hover:text-on-surface transition-colors"
                        >
                          GitHub ↗
                        </a>
                      )}

                      {project.live_url && (
                        <a
                          href={project.live_url}
                          target="_blank"
                          rel="noreferrer"
                          className="font-label-md text-label-md text-on-surface-variant hover:text-on-surface transition-colors"
                        >
                          Live Demo ↗
                        </a>
                      )}
                    </div>
                  </article>
                ))}
            </div>
          )}
        </div>
      </section>

      {/* Concise Technology Overview Section */}
      <section className="w-full px-gutter py-space-xl">
        <div className="max-w-6xl mx-auto">
          <div className="mb-space-lg">
            <span className="font-code-sm text-code-sm text-secondary tracking-widest uppercase">
              Competencies
            </span>
            <h2 className="font-headline-lg text-headline-lg text-on-surface mt-1 font-bold">
              Technology Stack &amp; Disciplines
            </h2>
            <p className="font-body-md text-body-md text-on-surface-variant max-w-xl mt-space-xs">
              Technologies and skills I use to build mobile, web, and backend
              applications, from user-facing features to API integrations.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-space-md">
            {COMPETENCIES.map((comp) => (
              <div
                key={comp.title}
                className="p-space-lg rounded-xl bg-surface-container-low shadow-sm flex flex-col justify-between"
              >
                <div>
                  <div className="w-10 h-10 rounded-lg bg-surface-container flex items-center justify-center mb-space-md">
                    <span className={`material-symbols-outlined ${comp.iconClass} text-[24px]`}>
                      {comp.icon}
                    </span>
                  </div>
                  <h3 className="font-headline-md text-headline-md text-on-surface font-semibold mb-space-xs">
                    {comp.title}
                  </h3>
                  <p className="font-body-sm text-body-sm text-on-surface-variant mb-space-md">
                    {comp.desc}
                  </p>
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {comp.tags.map((tag) => (
                    <span
                      key={tag}
                      className="font-code-sm text-code-sm px-2.5 py-1 rounded bg-surface-container text-on-surface"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>


      {/* Closing Callout */}
      <section
        className="w-full px-gutter py-space-xl bg-surface-container-lowest"
        id="contact"
      >
        <div className="max-w-4xl mx-auto p-space-lg md:p-space-xl rounded-xl bg-surface-container-low text-center shadow-lg relative overflow-hidden">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-surface-container mb-space-sm">
            <span className="h-2 w-2 rounded-full bg-secondary"></span>
            <span className="font-code-sm text-code-sm text-on-surface">
              Open to Opportunities
            </span>
          </div>

          <h2 className="font-headline-xl text-headline-xl text-on-surface font-bold tracking-tight mb-space-xs">
            Let’s build something impactful.
          </h2>

          <p className="font-body-lg text-body-lg text-on-surface-variant max-w-xl mx-auto mb-space-lg">
            I build mobile and web applications using React Native, React, and
            Python. I’m interested in solving real product challenges and
            creating reliable, user-focused software.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-space-sm">
            <a
              href="#contact"
              onClick={(e) => handlePushLink(e, 'contact')}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-primary-container text-on-primary font-label-md text-label-md hover:bg-primary transition-all duration-200 shadow-md whitespace-nowrap shrink-0"
            >
              <span className="material-symbols-outlined text-[18px]">
                mail
              </span>
              <span>Get in Touch</span>
            </a>
          </div>
        </div>
      </section>

    </div>
  );
}

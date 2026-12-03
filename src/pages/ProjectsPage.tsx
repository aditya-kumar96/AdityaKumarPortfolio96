
import type { PortfolioProject } from '../types/portfolio'

interface ProjectsPageProps {
  projects: PortfolioProject[]
  loading: boolean
  error: string | null
  onInspectProject: (project: PortfolioProject) => void
}

export function ProjectsPage({
  projects,
  loading,
  error,
  onInspectProject,
}: ProjectsPageProps) {
  return (
    <section className="flex flex-col w-full">
      <div className="relative w-full overflow-hidden py-space-xl">
        <div className="absolute -top-32 left-1/4 w-[600px] h-[350px] bg-primary/5 rounded-full blur-3xl pointer-events-none -z-10" />

        <div className="absolute top-12 right-12 w-[350px] h-[250px] bg-secondary/5 rounded-full blur-2xl pointer-events-none -z-10" />

        <div className="max-w-7xl mx-auto px-gutter">
          {/* Section Header */}
          <div className="max-w-3xl space-y-space-sm pb-space-xl">
            <span className="font-code-sm text-code-sm px-2.5 py-0.5 rounded-full bg-surface-container-high text-secondary">
              PROJECTS
            </span>

            <h1 className="font-headline-xl text-headline-xl text-on-surface tracking-tight">
              Selected Projects
            </h1>

            <p className="font-body-lg text-body-lg text-on-surface-variant leading-relaxed">
              A collection of web, mobile, and backend
              applications I've worked on.
            </p>
          </div>

          {/* Loading */}
          {loading && (
            <div className="py-space-xl text-center text-on-surface-variant">
              Loading projects...
            </div>
          )}

          {/* Error */}
          {!loading && error && (
            <div
              role="alert"
              className="py-space-xl text-center text-error"
            >
              Unable to load projects. Please try again later.
            </div>
          )}

          {/* Empty State */}
          {!loading && !error && projects.length === 0 && (
            <div className="py-space-xl text-center text-on-surface-variant">
              No projects available yet.
            </div>
          )}

          {/* Project Cards */}
          {!loading && !error && projects.length > 0 && (
            <div
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-space-lg"
              id="projects-grid"
            >
              {projects.map((project) => {
                const technologies = project.tech_stack
                  .split(',')
                  .map((tech) => tech.trim())
                  .filter(Boolean)

                return (
                  <article
                    key={project.id}
                    className="project-card flex flex-col justify-between bg-surface-container-low rounded-xl p-space-lg hover:bg-surface-container transition-all duration-200 group"
                  >
                    <div className="space-y-space-md">
                      {/* Project Meta */}
                      {project.featured && (
                        <div className="flex">
                          <span className="font-code-sm text-code-sm px-2 py-0.5 rounded bg-surface-container-high text-secondary">
                            Featured
                          </span>
                        </div>
                      )}

                      {/* Title and Description */}
                      <div className="space-y-space-xs">
                        <h2 className="font-headline-md text-headline-md text-on-surface group-hover:text-primary transition-colors">
                          {project.title}
                        </h2>

                        <p className="font-body-md text-body-md text-on-surface-variant leading-relaxed">
                          {project.description}
                        </p>
                      </div>

                      {/* Tech Stack */}
                      {technologies.length > 0 && (
                        <div className="flex flex-wrap gap-1.5 pt-space-xs">
                          {technologies.map((tech) => (
                            <span
                              key={tech}
                              className="font-code-sm text-code-sm px-2 py-0.5 rounded-full bg-surface-container-high text-on-surface"
                            >
                              {tech}
                            </span>
                          ))}
                        </div>
                      )}
                    </div>

                    {/* Actions */}
                    <div className="pt-space-md mt-space-md flex items-center justify-between gap-space-sm">
                      <button
                        type="button"
                        onClick={() =>
                          onInspectProject(project)
                        }
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-primary text-on-primary hover:opacity-90 font-label-sm text-label-sm transition-colors"
                      >
                        <span>View Details</span>
                        <span className="material-symbols-outlined text-[14px]">
                          arrow_forward
                        </span>
                      </button>

                      {project.live_url && (
                        <a
                          href={project.live_url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-surface-container-high text-on-surface-variant hover:text-on-surface font-label-sm text-label-sm transition-colors"
                        >
                          <span>Live Demo</span>
                          <span className="material-symbols-outlined text-[14px]">
                            north_east
                          </span>
                        </a>
                      )}
                    </div>
                  </article>
                )
              })}
            </div>
          )}
        </div>
      </div>
    </section>
  )
}

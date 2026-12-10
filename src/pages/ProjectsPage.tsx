import { useEffect, useState } from 'react';
import { ArrowRight, CheckCircle2, Clock, MapPin, Users, X } from 'lucide-react';
import { COMMUNITY_PROJECTS } from '../data/gmadData';
import { CommunityProject, ProjectCategory, ProjectStatus } from '../types';
import { SafeImage } from '../components/SafeImage';

interface ProjectsPageProps {
  initialCategory?: ProjectCategory;
  initialProjectId?: string;
  onVolunteerForProject: (projectTitle: string) => void;
}

const CATEGORIES: ProjectCategory[] = [
  'All',
  'Sustainability',
  'Youth & Education',
  'Food Security',
  'Civic Action',
];

const STATUSES: ('All' | ProjectStatus)[] = ['All', 'Active', 'Upcoming', 'Completed'];

export function ProjectsPage({
  initialCategory = 'All',
  initialProjectId,
  onVolunteerForProject,
}: ProjectsPageProps) {
  const [selectedCategory, setSelectedCategory] = useState<ProjectCategory>(initialCategory);
  const [selectedStatus, setSelectedStatus] = useState<'All' | ProjectStatus>('All');
  const [activeProject, setActiveProject] = useState<CommunityProject | null>(() =>
    initialProjectId
      ? COMMUNITY_PROJECTS.find((p) => p.id === initialProjectId) ?? null
      : null
  );

  useEffect(() => {
    setSelectedCategory(initialCategory);
  }, [initialCategory]);

  useEffect(() => {
    if (initialProjectId) {
      const match = COMMUNITY_PROJECTS.find((p) => p.id === initialProjectId);
      if (match) setActiveProject(match);
    }
  }, [initialProjectId]);

  const filteredProjects = COMMUNITY_PROJECTS.filter((project) => {
    const categoryMatch =
      selectedCategory === 'All' || project.category === selectedCategory;
    const statusMatch = selectedStatus === 'All' || project.status === selectedStatus;
    return categoryMatch && statusMatch;
  });

  return (
    <div className="bg-[#fafaf8] text-[#07130d] min-h-[75vh]">
      {/* Header */}
      <section className="bg-white border-b border-[#07130d]/10 py-14 sm:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          <div className="max-w-2xl space-y-3">
            <p className="text-xs font-semibold text-[#07130d]/60">
              Neighborhood Action · 2026–2027 Portfolio
            </p>
            <h1
              className="font-display font-extrabold tracking-tight text-[#07130d]"
              style={{
                fontSize: 'clamp(2rem, 3.8vw, 3.25rem)',
                textWrap: 'balance',
              }}
            >
              Community Projects
            </h1>
            <p className="text-base text-[#07130d]/75 leading-relaxed">
              Every GMAD initiative is co-designed with local residents and tracked with transparent
              outcomes. Filter by focus area or open any project to join a work crew.
            </p>
          </div>

          {/* Interactive Filters */}
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pt-2">
            <div
              role="group"
              aria-label="Filter projects by category"
              className="flex flex-wrap items-center gap-1.5 p-1 bg-[#eef2ef] rounded-lg self-start"
            >
              {CATEGORIES.map((category) => {
                const isSelected = selectedCategory === category;
                return (
                  <button
                    key={category}
                    type="button"
                    onClick={() => setSelectedCategory(category)}
                    className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      isSelected
                        ? 'bg-[#07130d] text-white'
                        : 'text-[#07130d]/75 hover:text-[#07130d]'
                    }`}
                  >
                    {category}
                  </button>
                );
              })}
            </div>

            <div
              role="group"
              aria-label="Filter projects by status"
              className="flex items-center gap-1.5 p-1 bg-[#eef2ef] rounded-lg self-start"
            >
              {STATUSES.map((status) => {
                const isSelected = selectedStatus === status;
                return (
                  <button
                    key={status}
                    type="button"
                    onClick={() => setSelectedStatus(status)}
                    className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      isSelected
                        ? 'bg-[#f3cb09] text-[#07130d] font-semibold'
                        : 'text-[#07130d]/75 hover:text-[#07130d]'
                    }`}
                  >
                    {status}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Projects Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        {filteredProjects.length === 0 ? (
          <div className="bg-white border border-[#07130d]/10 rounded-lg p-12 text-center space-y-4">
            <h2 className="font-display text-lg font-bold text-[#07130d]">
              No projects match those filters
            </h2>
            <p className="text-sm text-[#07130d]/70">
              Try resetting the category or status filter to view all GMAD initiatives.
            </p>
            <button
              type="button"
              onClick={() => {
                setSelectedCategory('All');
                setSelectedStatus('All');
              }}
              className="px-4 py-2 text-xs font-semibold bg-[#f3cb09] text-[#07130d] rounded-md hover:bg-[#e0bb07] transition-colors cursor-pointer"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredProjects.map((project) => {
              const progressPct = Math.min(
                100,
                Math.round((project.volunteersCount / project.volunteersNeeded) * 100)
              );

              return (
                <article
                  key={project.id}
                  className="bg-white rounded-lg border border-[#07130d]/10 overflow-hidden flex flex-col justify-between hover:border-[#07130d]/25 transition-colors"
                >
                  <div>
                    {/* Visual Header: Photo or Intentional Typographic Card */}
                    {project.image ? (
                      <div className="aspect-[16/10] bg-[#eef2ef] overflow-hidden">
                        <SafeImage
                          src={project.image}
                          alt={project.imageAlt || project.title}
                          className="w-full h-full object-cover"
                        />
                      </div>
                    ) : (
                      <div className="aspect-[16/10] bg-[#07130d] text-white p-6 flex flex-col justify-between">
                        <div className="text-xs font-medium text-[#f3cb09]">
                          {project.category} · {project.district}
                        </div>
                        <div className="font-display text-xl font-bold text-white leading-snug">
                          {project.impactMetric}
                        </div>
                      </div>
                    )}

                    <div className="p-6 space-y-3">
                      <div className="flex items-center gap-2 text-xs text-[#07130d]/60">
                        <span className="font-semibold text-[#07130d]">{project.category}</span>
                        <span aria-hidden="true">·</span>
                        <span>{project.district}</span>
                        <span aria-hidden="true">·</span>
                        <span
                          className={
                            project.status === 'Active'
                              ? 'text-[#07130d] font-medium'
                              : 'text-[#07130d]/60'
                          }
                        >
                          {project.status}
                        </span>
                      </div>

                      <h2 className="font-display text-lg font-bold tracking-tight text-[#07130d]">
                        {project.title}
                      </h2>

                      <p className="text-sm text-[#07130d]/75 leading-relaxed">
                        {project.summary}
                      </p>

                      {/* Volunteer Roster Progress */}
                      <div className="pt-2 space-y-1.5">
                        <div className="flex items-center justify-between text-xs">
                          <span className="text-[#07130d]/70">Volunteer Crew</span>
                          <span className="font-semibold text-[#07130d] tabular-nums">
                            {project.volunteersCount}/{project.volunteersNeeded} joined
                          </span>
                        </div>
                        <div className="h-1.5 w-full bg-[#eef2ef] rounded-full overflow-hidden">
                          <div
                            className="h-full bg-[#f3cb09]"
                            style={{ width: `${progressPct}%` }}
                          />
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="px-6 py-4 border-t border-[#07130d]/10 flex items-center justify-between gap-4">
                    <span className="text-xs font-semibold text-[#07130d] tabular-nums">
                      {project.impactMetric}
                    </span>
                    <button
                      type="button"
                      onClick={() => setActiveProject(project)}
                      className="inline-flex items-center gap-1 text-xs font-semibold text-[#07130d] underline decoration-[#f3cb09] decoration-2 underline-offset-4 hover:text-[#07130d]/70 whitespace-nowrap cursor-pointer"
                    >
                      <span>Project Details</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </section>

      {/* Project Detail Modal */}
      {activeProject && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#07130d]/60 backdrop-blur-sm"
          onClick={() => setActiveProject(null)}
        >
          <div
            className="bg-white rounded-lg border border-[#07130d]/15 max-w-2xl w-full max-h-[90vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            {activeProject.image && (
              <div className="aspect-[16/9] bg-[#eef2ef] overflow-hidden relative">
                <SafeImage
                  src={activeProject.image}
                  alt={activeProject.imageAlt || activeProject.title}
                  className="w-full h-full object-cover"
                />
                <button
                  type="button"
                  onClick={() => setActiveProject(null)}
                  aria-label="Close project details"
                  className="absolute top-3 right-3 w-9 h-9 rounded-md bg-white/95 text-[#07130d] flex items-center justify-center hover:bg-white transition-colors cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            )}

            <div className="p-6 sm:p-8 space-y-6">
              <div className="flex items-start justify-between gap-4">
                <div className="space-y-2">
                  <div className="flex flex-wrap items-center gap-2 text-xs text-[#07130d]/60">
                    <span className="font-semibold text-[#07130d]">{activeProject.category}</span>
                    <span aria-hidden="true">·</span>
                    <span>{activeProject.district}</span>
                    <span aria-hidden="true">·</span>
                    <span>{activeProject.status}</span>
                  </div>
                  <h2
                    id="project-modal-title"
                    className="font-display text-2xl font-bold tracking-tight text-[#07130d]"
                  >
                    {activeProject.title}
                  </h2>
                </div>

                {!activeProject.image && (
                  <button
                    type="button"
                    onClick={() => setActiveProject(null)}
                    aria-label="Close project details"
                    className="w-9 h-9 rounded-md border border-[#07130d]/15 text-[#07130d] flex items-center justify-center hover:bg-[#eef2ef] transition-colors shrink-0 cursor-pointer"
                  >
                    <X className="w-4 h-4" />
                  </button>
                )}
              </div>

              <p className="text-sm sm:text-base text-[#07130d]/80 leading-relaxed">
                {activeProject.description}
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 p-4 bg-[#fafaf8] rounded-lg border border-[#07130d]/10 text-xs">
                <div className="space-y-1">
                  <div className="flex items-center gap-1.5 text-[#07130d]/60">
                    <Clock className="w-3.5 h-3.5" />
                    <span>Schedule</span>
                  </div>
                  <div className="font-semibold text-[#07130d]">{activeProject.schedule}</div>
                </div>
                <div className="space-y-1">
                  <div className="flex items-center gap-1.5 text-[#07130d]/60">
                    <Users className="w-3.5 h-3.5" />
                    <span>Hours Logged</span>
                  </div>
                  <div className="font-semibold text-[#07130d] tabular-nums">
                    {activeProject.hoursLogged.toLocaleString()} hrs
                  </div>
                </div>
                <div className="space-y-1">
                  <div className="flex items-center gap-1.5 text-[#07130d]/60">
                    <MapPin className="w-3.5 h-3.5" />
                    <span>Coordinator</span>
                  </div>
                  <div className="font-semibold text-[#07130d]">{activeProject.coordinator}</div>
                </div>
              </div>

              <div className="space-y-2.5">
                <h3 className="font-display text-sm font-bold text-[#07130d]">
                  Key Project Milestones
                </h3>
                <ul className="space-y-2">
                  {activeProject.highlights.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 text-sm text-[#07130d]/80"
                    >
                      <CheckCircle2 className="w-4 h-4 text-[#07130d] shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="pt-2 flex flex-col sm:flex-row items-stretch sm:items-center justify-end gap-3 border-t border-[#07130d]/10">
                <button
                  type="button"
                  onClick={() => setActiveProject(null)}
                  className="px-4 py-2.5 text-xs font-semibold border border-[#07130d]/20 text-[#07130d] rounded-md hover:bg-[#eef2ef] transition-colors cursor-pointer"
                >
                  Close
                </button>
                <button
                  type="button"
                  onClick={() => {
                    const title = activeProject.title;
                    setActiveProject(null);
                    onVolunteerForProject(title);
                  }}
                  className="inline-flex items-center justify-center gap-2 px-5 py-2.5 text-xs font-semibold bg-[#f3cb09] text-[#07130d] rounded-md hover:bg-[#e0bb07] transition-colors cursor-pointer"
                >
                  <span>Volunteer for This Project</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

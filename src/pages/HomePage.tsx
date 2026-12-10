import { useState } from 'react';
import { ArrowRight, CalendarDays, HeartHandshake, MapPin } from 'lucide-react';
import { COMMUNITY_EVENTS, COMMUNITY_PROJECTS, GMAD_IMAGES, HERO_SLIDES } from '../data/gmadData';
import { PageId, ProjectCategory } from '../types';
import { SafeImage } from '../components/SafeImage';

interface HomePageProps {
  onNavigate: (page: PageId, options?: { projectCategory?: ProjectCategory; projectId?: string }) => void;
}

export function HomePage({ onNavigate }: HomePageProps) {
  const [activeSlideIndex, setActiveSlideIndex] = useState(0);
  const activeSlide = HERO_SLIDES[activeSlideIndex];
  const nextEvent = COMMUNITY_EVENTS[2]; // Dec 19 Winter Greenhouse Build

  return (
    <div className="bg-[#fafaf8] text-[#07130d]">
      {/* 1. Dynamic Multi-Panel Hero Mosaic (Inspired by shared reference layout) */}
      <section aria-label="Featured GMAD Movement" className="relative bg-[#07130d] overflow-hidden">
        <div className="grid grid-cols-12 gap-[2px] h-[540px] sm:h-[580px] lg:h-[630px] bg-[#07130d]">
          {/* Left 3-photo vertical stack (visible on lg+) */}
          <div className="hidden lg:grid lg:col-span-2 grid-rows-3 gap-[2px] h-full">
            <div className="relative overflow-hidden">
              <SafeImage
                src={GMAD_IMAGES.communityGarden}
                alt="Volunteers building raised cedar garden beds"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="relative overflow-hidden">
              <SafeImage
                src={GMAD_IMAGES.youthMentorship}
                alt="Youth mentorship coding and design workshop"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="relative overflow-hidden">
              <SafeImage
                src={GMAD_IMAGES.civicGathering}
                alt="Neighbors gathered on sunlit community steps"
                className="w-full h-full object-cover"
              />
            </div>
          </div>

          {/* Center-Left Large Portrait */}
          <div className="col-span-6 lg:col-span-4 relative overflow-hidden h-full">
            <SafeImage
              src={GMAD_IMAGES.portraitLeft}
              alt="GMAD community organizer smiling in morning sunlight"
              className="w-full h-full object-cover object-top"
            />
          </div>

          {/* Center-Right Large Portrait */}
          <div className="col-span-6 lg:col-span-4 relative overflow-hidden h-full">
            <SafeImage
              src={GMAD_IMAGES.portraitRight}
              alt="GMAD volunteer leader smiling in a neighborhood garden"
              className="w-full h-full object-cover object-top"
            />
          </div>

          {/* Right 2-photo vertical stack (visible on lg+) */}
          <div className="hidden lg:grid lg:col-span-2 grid-rows-2 gap-[2px] h-full">
            <div className="relative overflow-hidden">
              <SafeImage
                src={GMAD_IMAGES.neighborhoodCare}
                alt="Community volunteers sorting fresh local produce crates"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="relative overflow-hidden">
              <SafeImage
                src={GMAD_IMAGES.communityGarden}
                alt="Neighbors planting greenery together"
                className="w-full h-full object-cover object-right"
              />
            </div>
          </div>
        </div>

        {/* Measured Contrast Scrim */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#07130d]/90 via-[#07130d]/45 to-[#07130d]/30 pointer-events-none"
        />

        {/* Hero Overlay Content */}
        <div className="absolute inset-0 flex flex-col justify-end pb-12 sm:pb-16 px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto w-full text-center space-y-5">
            {/* Dynamic Focus Switcher */}
            <div
              role="tablist"
              aria-label="GMAD focus highlights"
              className="inline-flex flex-wrap items-center justify-center gap-1.5 p-1 bg-[#07130d]/70 backdrop-blur-md border border-white/15 rounded-lg"
            >
              {HERO_SLIDES.map((slide, idx) => {
                const isSelected = idx === activeSlideIndex;
                return (
                  <button
                    key={slide.id}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    onClick={() => setActiveSlideIndex(idx)}
                    className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                      isSelected
                        ? 'bg-[#f3cb09] text-[#07130d] font-semibold'
                        : 'text-white/80 hover:text-white hover:bg-white/10'
                    }`}
                  >
                    {slide.focusLabel}
                  </button>
                );
              })}
            </div>

            <h1
              className="font-display font-extrabold tracking-tight text-white leading-[1.08]"
              style={{
                fontSize: 'clamp(2.25rem, 4.4vw, 3.75rem)',
                textWrap: 'balance',
              }}
            >
              {activeSlide.headline}
            </h1>

            <p className="text-base sm:text-lg text-white/90 max-w-2xl mx-auto leading-relaxed">
              {activeSlide.subtitle}
            </p>

            <div className="pt-1">
              <button
                type="button"
                onClick={() => onNavigate(activeSlide.targetPage)}
                className="inline-flex items-center gap-2 px-6 py-3 text-sm font-semibold bg-[#f3cb09] text-[#07130d] rounded-md hover:bg-[#e0bb07] active:scale-[0.98] transition-all duration-150 whitespace-nowrap cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
              >
                <span>{activeSlide.ctaLabel}</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Circular Seal Stamp (Echoing reference bottom-right emblem) */}
          <div className="hidden md:flex items-center justify-center absolute right-8 bottom-8 w-24 h-24 pointer-events-none select-none">
            <svg viewBox="0 0 120 120" className="w-full h-full text-white/90" aria-hidden="true">
              <defs>
                <path
                  id="gmadSealPath"
                  d="M 60, 60 m -42, 0 a 42,42 0 1,1 84,0 a 42,42 0 1,1 -84,0"
                />
              </defs>
              <circle
                cx="60"
                cy="60"
                r="24"
                fill="none"
                stroke="#f3cb09"
                strokeWidth="1.5"
              />
              <path
                d="M60 47 v26 M52 57 c0 -6 8 -10 8 -10 s8 4 8 10 c0 5 -3.5 8 -8 8 s-8 -3 -8 -8 z"
                fill="none"
                stroke="#ffffff"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <text
                fill="#ffffff"
                fontSize="9.5"
                fontWeight="700"
                letterSpacing="2.4"
              >
                <textPath href="#gmadSealPath" startOffset="0%">
                  GROW · SERVE · IMPACT · GMAD ·
                </textPath>
              </text>
            </svg>
          </div>
        </div>
      </section>

      {/* 2. Clean Announcement Strip */}
      <div className="bg-white border-b border-[#07130d]/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3.5 flex flex-col sm:flex-row items-center justify-center gap-2 sm:gap-4 text-xs sm:text-sm text-[#07130d]">
          <span className="font-semibold tracking-tight">
            Next Community Action
          </span>
          <span aria-hidden="true" className="hidden sm:inline text-[#07130d]/30">
            ·
          </span>
          <span className="text-[#07130d]/80 text-center">
            {nextEvent.title} · Sat, Dec 19 at {nextEvent.startTime}
          </span>
          <button
            type="button"
            onClick={() => onNavigate('events')}
            className="inline-flex items-center gap-1 font-semibold text-[#07130d] underline decoration-[#f3cb09] decoration-2 underline-offset-4 hover:text-[#07130d]/70 transition-colors whitespace-nowrap cursor-pointer"
          >
            <span>See Calendar</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* 3. Three-Column Color-Blocked Action Band (Light Mode Adaptation of Reference) */}
      <section aria-label="Quick Actions" className="grid grid-cols-1 md:grid-cols-3">
        {/* Tile 1: Signature Gold #f3cb09 */}
        <div className="bg-[#f3cb09] text-[#07130d] px-8 py-12 flex flex-col items-center text-center justify-between">
          <div className="space-y-3 max-w-xs">
            <div className="w-11 h-11 mx-auto rounded-lg border border-[#07130d]/25 flex items-center justify-center">
              <HeartHandshake className="w-5 h-5 text-[#07130d]" />
            </div>
            <h2 className="font-display text-lg font-bold tracking-tight">
              Join Our Movement
            </h2>
            <p className="text-sm text-[#07130d]/85 leading-relaxed">
              Learn how neighbors across nine local chapters collaborate to strengthen every block.
            </p>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('about')}
            className="mt-7 px-6 py-2.5 text-xs font-semibold border border-[#07130d] text-[#07130d] rounded-md hover:bg-[#07130d] hover:text-white transition-colors duration-150 whitespace-nowrap cursor-pointer"
          >
            About GMAD
          </button>
        </div>

        {/* Tile 2: Subtle Sage Surface #e6ebe8 */}
        <div className="bg-[#e6ebe8] text-[#07130d] px-8 py-12 flex flex-col items-center text-center justify-between border-y md:border-y-0 md:border-x border-[#07130d]/10">
          <div className="space-y-3 max-w-xs">
            <div className="w-11 h-11 mx-auto rounded-lg border border-[#07130d]/20 flex items-center justify-center">
              <MapPin className="w-5 h-5 text-[#07130d]" />
            </div>
            <h2 className="font-display text-lg font-bold tracking-tight">
              Community Projects
            </h2>
            <p className="text-sm text-[#07130d]/75 leading-relaxed">
              Explore active urban gardens, youth mentorship labs, and mobile food hubs near you.
            </p>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('projects')}
            className="mt-7 px-6 py-2.5 text-xs font-semibold border border-[#07130d] text-[#07130d] rounded-md hover:bg-[#07130d] hover:text-white transition-colors duration-150 whitespace-nowrap cursor-pointer"
          >
            Explore Projects
          </button>
        </div>

        {/* Tile 3: Deep Forest #07130d */}
        <div className="bg-[#07130d] text-white px-8 py-12 flex flex-col items-center text-center justify-between">
          <div className="space-y-3 max-w-xs">
            <div className="w-11 h-11 mx-auto rounded-lg border border-[#f3cb09]/40 flex items-center justify-center">
              <CalendarDays className="w-5 h-5 text-[#f3cb09]" />
            </div>
            <h2 className="font-display text-lg font-bold tracking-tight text-white">
              Events Calendar
            </h2>
            <p className="text-sm text-white/75 leading-relaxed">
              RSVP for Saturday builds, farm crate packing shifts, and monthly chapter town halls.
            </p>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('events')}
            className="mt-7 px-6 py-2.5 text-xs font-semibold border border-[#f3cb09] text-[#f3cb09] rounded-md hover:bg-[#f3cb09] hover:text-[#07130d] transition-colors duration-150 whitespace-nowrap cursor-pointer"
          >
            View Calendar
          </button>
        </div>
      </section>

      {/* 4. Three-Card Vertical Editorial Focus Grid (Matching Reference Section 2) */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="text-center max-w-2xl mx-auto mb-12 space-y-3">
          <p className="text-xs font-semibold text-[#07130d]/60 tracking-wide">
            Programs · Mentorship · Outreach
          </p>
          <h2
            className="font-display text-2xl sm:text-3xl lg:text-4xl font-extrabold tracking-tight text-[#07130d]"
            style={{ textWrap: 'balance' }}
          >
            Connect With Neighbors Making Change
          </h2>
          <p className="text-sm sm:text-base text-[#07130d]/70 leading-relaxed">
            You do not have to tackle neighborhood challenges alone. Step into a working team where
            practical skills meet shared purpose.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            {
              title: 'Youth Mentorship',
              subtitle: 'Design, code & career labs',
              image: GMAD_IMAGES.youthMentorship,
              alt: 'Mentor guiding students at the Saturday Youth Code and Design Lab',
              category: 'Youth & Education' as ProjectCategory,
            },
            {
              title: 'Urban Gardens',
              subtitle: 'Shared beds & green spaces',
              image: GMAD_IMAGES.communityGarden,
              alt: 'Volunteers planting cedar garden beds in the neighborhood park',
              category: 'Sustainability' as ProjectCategory,
            },
            {
              title: 'Neighborhood Care',
              subtitle: 'Fresh farm hubs & food security',
              image: GMAD_IMAGES.neighborhoodCare,
              alt: 'Volunteers organizing fresh local produce crates',
              category: 'Food Security' as ProjectCategory,
            },
          ].map((card) => (
            <button
              key={card.title}
              type="button"
              onClick={() => onNavigate('projects', { projectCategory: card.category })}
              className="group relative aspect-[3/4] w-full overflow-hidden rounded-lg bg-[#eef2ef] text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#f3cb09] cursor-pointer"
            >
              <SafeImage
                src={card.image}
                alt={card.alt}
                className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-[#07130d]/85 via-[#07130d]/25 to-transparent"
              />
              <div className="absolute inset-x-0 bottom-0 p-6 text-center">
                <span className="block text-xs font-medium text-[#f3cb09] mb-1">
                  {card.subtitle}
                </span>
                <h3 className="font-display text-xl font-bold tracking-tight text-white">
                  {card.title}
                </h3>
              </div>
            </button>
          ))}
        </div>
      </section>

      {/* 5. Two-Column Full-Width Architectural Split (Matching Reference Section 3) */}
      <section className="bg-white border-y border-[#07130d]/10 pt-16">
        <div className="max-w-2xl mx-auto px-4 text-center mb-12 space-y-3">
          <p className="text-xs font-semibold text-[#07130d]/60 tracking-wide">
            Every Generation · Every Block
          </p>
          <h2
            className="font-display text-2xl sm:text-3xl lg:text-4xl font-extrabold tracking-tight text-[#07130d]"
            style={{ textWrap: 'balance' }}
          >
            From Student Labs to Civic Action
          </h2>
          <p className="text-sm sm:text-base text-[#07130d]/70 leading-relaxed">
            Whether mentoring teenagers on Saturday mornings or restoring local creek trails with
            neighbors, there is a place for your energy.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2">
          <button
            type="button"
            onClick={() => onNavigate('projects', { projectCategory: 'Youth & Education' })}
            className="group relative aspect-[16/10] overflow-hidden bg-[#07130d] text-left cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#f3cb09]"
          >
            <SafeImage
              src={GMAD_IMAGES.youthMentorship}
              alt="Students collaborating with a mentor on laptops"
              className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-t from-[#07130d]/85 via-[#07130d]/40 to-transparent"
            />
            <div className="absolute inset-0 flex flex-col items-center justify-end pb-10 px-6 text-center">
              <h3 className="font-display text-2xl sm:text-3xl font-extrabold tracking-tight text-white">
                Youth Leadership
              </h3>
              <span className="mt-2 inline-flex items-center gap-1.5 text-xs font-semibold text-[#f3cb09]">
                Explore youth initiatives <ArrowRight className="w-3.5 h-3.5" />
              </span>
            </div>
          </button>

          <button
            type="button"
            onClick={() => onNavigate('projects', { projectCategory: 'Civic Action' })}
            className="group relative aspect-[16/10] overflow-hidden bg-[#07130d] text-left cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#f3cb09]"
          >
            <SafeImage
              src={GMAD_IMAGES.civicGathering}
              alt="Families and community members gathered outdoors on stone steps"
              className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-t from-[#07130d]/85 via-[#07130d]/40 to-transparent"
            />
            <div className="absolute inset-0 flex flex-col items-center justify-end pb-10 px-6 text-center">
              <h3 className="font-display text-2xl sm:text-3xl font-extrabold tracking-tight text-white">
                Civic Stewardship
              </h3>
              <span className="mt-2 inline-flex items-center gap-1.5 text-xs font-semibold text-[#f3cb09]">
                Explore park & trail builds <ArrowRight className="w-3.5 h-3.5" />
              </span>
            </div>
          </button>
        </div>
      </section>

      {/* 6. Quantified Community Impact & Featured Projects Preview */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 space-y-16">
        {/* Impact Metrics Row */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 p-8 bg-[#eef2ef] rounded-lg border border-[#07130d]/10">
          {[
            { value: '1,420+', label: 'Active Volunteers Across 9 Wards' },
            { value: '28', label: 'Community Projects Launched' },
            { value: '14,500', label: 'Volunteer Hours Logged in 2026' },
            { value: '4,800 lbs', label: 'Fresh Urban Produce Harvested' },
          ].map((stat) => (
            <div key={stat.label} className="space-y-1">
              <div className="font-display text-2xl sm:text-3xl font-extrabold text-[#07130d] tabular-nums">
                {stat.value}
              </div>
              <div className="text-xs sm:text-sm text-[#07130d]/70 leading-snug">
                {stat.label}
              </div>
            </div>
          ))}
        </div>

        {/* Featured Projects Preview */}
        <div className="space-y-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div className="space-y-1">
              <p className="text-xs font-semibold text-[#07130d]/60">Active Initiatives</p>
              <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#07130d]">
                Featured Community Projects
              </h2>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('projects')}
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#07130d] hover:text-[#07130d]/70 transition-colors cursor-pointer self-start sm:self-auto"
            >
              <span>View all 6 projects</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {COMMUNITY_PROJECTS.slice(0, 3).map((project) => (
              <article
                key={project.id}
                className="bg-white rounded-lg border border-[#07130d]/10 overflow-hidden flex flex-col justify-between hover:border-[#07130d]/25 transition-colors"
              >
                <div>
                  <div className="aspect-[16/10] bg-[#eef2ef] overflow-hidden">
                    <SafeImage
                      src={project.image}
                      alt={project.imageAlt || project.title}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="p-6 space-y-3">
                    <div className="flex items-center gap-2 text-xs text-[#07130d]/60">
                      <span className="font-medium text-[#07130d]">{project.category}</span>
                      <span aria-hidden="true">·</span>
                      <span>{project.district}</span>
                    </div>
                    <h3 className="font-display text-lg font-bold tracking-tight text-[#07130d]">
                      {project.title}
                    </h3>
                    <p className="text-sm text-[#07130d]/75 leading-relaxed">
                      {project.summary}
                    </p>
                  </div>
                </div>
                <div className="px-6 py-4 border-t border-[#07130d]/10 flex items-center justify-between text-xs">
                  <span className="font-semibold text-[#07130d] tabular-nums">
                    {project.impactMetric}
                  </span>
                  <button
                    type="button"
                    onClick={() => onNavigate('projects', { projectId: project.id })}
                    className="font-semibold text-[#07130d] underline decoration-[#f3cb09] decoration-2 underline-offset-4 hover:text-[#07130d]/70 cursor-pointer"
                  >
                    Details
                  </button>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

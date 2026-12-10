import { ArrowRight, MapPin } from 'lucide-react';
import { CORE_PILLARS, GMAD_IMAGES, LEADERSHIP_TEAM } from '../data/gmadData';
import { PageId } from '../types';
import { SafeImage } from '../components/SafeImage';

interface AboutPageProps {
  onNavigate: (page: PageId) => void;
}

export function AboutPage({ onNavigate }: AboutPageProps) {
  return (
    <div className="bg-[#fafaf8] text-[#07130d]">
      {/* Page Header */}
      <section className="bg-white border-b border-[#07130d]/10 py-16 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-7 space-y-5">
            <p className="text-xs font-semibold text-[#07130d]/60">
              About GMAD · Founded 2019
            </p>
            <h1
              className="font-display font-extrabold tracking-tight text-[#07130d] leading-[1.1]"
              style={{
                fontSize: 'clamp(2.25rem, 4vw, 3.5rem)',
                textWrap: 'balance',
              }}
            >
              Growing to Make a Difference Together
            </h1>
            <p className="text-base sm:text-lg text-[#07130d]/75 leading-relaxed max-w-2xl">
              GMAD began when twelve neighbors cleared an overgrown corner lot to plant tomatoes and
              build a free reading bench. Today, nine local chapters unite residents, educators, and
              makers around tangible projects that make neighborhoods healthier and more connected.
            </p>
            <div className="pt-2 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={() => onNavigate('projects')}
                className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold bg-[#f3cb09] text-[#07130d] rounded-md hover:bg-[#e0bb07] transition-colors cursor-pointer whitespace-nowrap"
              >
                <span>See Our Projects</span>
                <ArrowRight className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => onNavigate('contact')}
                className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold border border-[#07130d]/25 text-[#07130d] rounded-md hover:bg-[#07130d] hover:text-white transition-colors cursor-pointer whitespace-nowrap"
              >
                Connect With a Chapter
              </button>
            </div>
          </div>

          <div className="lg:col-span-5 grid grid-cols-2 gap-3">
            <div className="aspect-[3/4] rounded-lg overflow-hidden bg-[#eef2ef]">
              <SafeImage
                src={GMAD_IMAGES.portraitLeft}
                alt="GMAD Eastside garden organizer smiling"
                className="w-full h-full object-cover object-top"
              />
            </div>
            <div className="aspect-[3/4] rounded-lg overflow-hidden bg-[#eef2ef] mt-6">
              <SafeImage
                src={GMAD_IMAGES.portraitRight}
                alt="GMAD community volunteer holding a garden trowel"
                className="w-full h-full object-cover object-top"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Quantified Impact Strip */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 bg-[#07130d] text-white rounded-lg p-8 sm:p-10">
          {[
            { metric: '9 Chapters', detail: 'Active neighborhood hubs across the metro area' },
            { metric: '1,420+', detail: 'Registered volunteers contributing in 2026' },
            { metric: '14,500 hrs', detail: 'Hands-on community service logged this year' },
            { metric: '96%', detail: 'Of donations directed straight to local project materials' },
          ].map((item) => (
            <div key={item.metric} className="space-y-1.5">
              <div className="font-display text-2xl sm:text-3xl font-extrabold text-[#f3cb09] tabular-nums">
                {item.metric}
              </div>
              <p className="text-xs sm:text-sm text-white/80 leading-relaxed">{item.detail}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Core Pillars */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="max-w-2xl mb-12 space-y-2">
          <p className="text-xs font-semibold text-[#07130d]/60">How We Work</p>
          <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#07130d]">
            Four Principles Guiding Every Project
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {CORE_PILLARS.map((pillar) => (
            <div
              key={pillar.number}
              className="bg-white p-8 rounded-lg border border-[#07130d]/10 space-y-3"
            >
              <div className="font-display text-sm font-bold text-[#07130d]/50 tabular-nums">
                {pillar.number}
              </div>
              <h3 className="font-display text-xl font-bold tracking-tight text-[#07130d]">
                {pillar.title}
              </h3>
              <p className="text-sm text-[#07130d]/75 leading-relaxed">{pillar.description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Leadership Directory */}
      <section className="bg-white border-t border-[#07130d]/10 py-16 mt-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div className="space-y-2">
              <p className="text-xs font-semibold text-[#07130d]/60">Leadership & Coordinators</p>
              <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#07130d]">
                The Neighbors Stewarding GMAD
              </h2>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('events')}
              className="text-sm font-semibold text-[#07130d] underline decoration-[#f3cb09] decoration-2 underline-offset-4 hover:text-[#07130d]/70 cursor-pointer self-start sm:self-auto"
            >
              Meet us at the next Town Hall
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {LEADERSHIP_TEAM.map((member) => (
              <div
                key={member.id}
                className="bg-[#fafaf8] p-6 rounded-lg border border-[#07130d]/10 space-y-4"
              >
                <div className="flex items-center justify-between">
                  <div className="w-11 h-11 rounded-md bg-[#07130d] text-[#f3cb09] font-display font-bold text-sm flex items-center justify-center">
                    {member.initials}
                  </div>
                  <span className="inline-flex items-center gap-1 text-xs text-[#07130d]/60">
                    <MapPin className="w-3.5 h-3.5" />
                    {member.chapter}
                  </span>
                </div>
                <div className="space-y-1">
                  <h3 className="font-display text-base font-bold text-[#07130d]">
                    {member.name}
                  </h3>
                  <p className="text-xs font-medium text-[#07130d]/65">{member.role}</p>
                </div>
                <p className="text-sm text-[#07130d]/75 leading-relaxed">{member.bio}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

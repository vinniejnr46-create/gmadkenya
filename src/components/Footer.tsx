import { PageId } from '../types';

interface FooterProps {
  onNavigate: (page: PageId) => void;
}

export function Footer({ onNavigate }: FooterProps) {
  return (
    <footer className="bg-[#07130d] text-white border-t border-[#07130d]/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-white/10">
          <div className="md:col-span-5 space-y-4">
            <div className="font-display text-2xl font-extrabold tracking-tight text-white">
              GMAD
            </div>
            <p className="text-sm text-white/75 leading-relaxed max-w-sm">
              Growing to Make a Difference. A community-led organization advancing urban gardens,
              youth mentorship, food security, and neighborhood stewardship across nine local
              chapters.
            </p>
            <div className="text-xs text-[#f3cb09] font-medium">
              210 Market Avenue, Suite 300 · Central District
            </div>
          </div>

          <div className="md:col-span-3 space-y-3">
            <h3 className="text-xs font-semibold tracking-wider text-white/50 uppercase">
              Explore
            </h3>
            <ul className="space-y-2.5 text-sm">
              {(
                [
                  ['home', 'Home'],
                  ['about', 'About Us'],
                  ['projects', 'Community Projects'],
                  ['events', 'Events Calendar'],
                  ['contact', 'Contact & Volunteer'],
                ] as [PageId, string][]
              ).map(([id, label]) => (
                <li key={id}>
                  <a
                    href={`#${id}`}
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate(id);
                    }}
                    className="text-white/80 hover:text-[#f3cb09] transition-colors"
                  >
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-4 space-y-3">
            <h3 className="text-xs font-semibold tracking-wider text-white/50 uppercase">
              Connect With Our Chapters
            </h3>
            <div className="space-y-2 text-sm text-white/80">
              <p>hello@gmadcommunity.org</p>
              <p className="tabular-nums">(555) 234-8910 · Tue–Sat, 9 AM – 5 PM</p>
              <p className="text-white/60 text-xs pt-2">
                Weekly open orientation every 2nd Saturday at GMAD Central Hub.
              </p>
            </div>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-white/55">
          <p>© 2026 GMAD — Growing to Make a Difference. Registered 501(c)(3) Community Organization.</p>
          <div className="flex items-center gap-6">
            <button
              type="button"
              onClick={() => onNavigate('about')}
              className="hover:text-white transition-colors cursor-pointer"
            >
              Annual Impact Report
            </button>
            <button
              type="button"
              onClick={() => onNavigate('contact')}
              className="hover:text-white transition-colors cursor-pointer"
            >
              Start a Chapter
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}

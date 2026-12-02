import React from 'react';
import { ArrowRight, MapPin } from 'lucide-react';
import { PUNE_INSIGHTS } from '../data/insights';
import { PROPERTY_LISTINGS, type PuneLocality } from '../data/properties';
import { Reveal } from './Reveal';

interface LocationExplorerSectionProps {
  onExploreLocality: (locality: PuneLocality) => void;
}

export const LocationExplorerSection: React.FC<
  LocationExplorerSectionProps
> = ({ onExploreLocality }) => {
  return (
    <section
      id="locations"
      className="relative bg-[#FAF5EA] py-20 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <span className="inline-block text-xs font-semibold uppercase tracking-[0.25em] text-[#C89B3C]">
                Explore Pune Micro-Markets
              </span>
              <h2 className="font-serif-luxury mt-2 text-3xl font-semibold text-[#10291F] sm:text-5xl">
                Pune Location Explorer
              </h2>
              <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[#10110F]/75 sm:text-base">
                Browse the Pune corridors currently covered in our sample land
                portfolio and filter listings by region.
              </p>
            </div>
            <span className="text-xs font-medium text-[#10291F]/70">
              Counts reflect current demo listings
            </span>
          </div>
        </Reveal>

        <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {PUNE_INSIGHTS.map((loc, idx) => {
            const count = PROPERTY_LISTINGS.filter(
              (p) => p.locality === loc.locality
            ).length;

            return (
              <Reveal key={loc.locality} delayMs={idx * 65}>
                <div className="group relative flex h-80 flex-col justify-end overflow-hidden rounded-2xl border border-[#C89B3C]/35 bg-[#10291F] shadow-[0_16px_40px_rgba(16,41,31,0.12)]">
                  <img
                    src={loc.image}
                    alt={`${loc.locality}, Pune aerial view`}
                    loading="lazy"
                    className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#10110F]/95 via-[#10110F]/45 to-[#10110F]/15 transition-opacity duration-300 group-hover:via-[#10110F]/55" />

                  <div className="relative z-10 p-6">
                    <div className="flex items-center justify-between gap-2">
                      <span className="inline-flex items-center gap-1.5 rounded-full border border-[#E8C982]/40 bg-[#10291F]/85 px-3 py-1 text-[11px] font-semibold text-[#E8C982] backdrop-blur-sm">
                        <MapPin className="h-3 w-3 text-[#C89B3C]" />
                        {loc.zone}
                      </span>
                      <span className="rounded-full bg-[#10110F]/75 px-3 py-1 text-[11px] font-semibold text-[#FAF5EA]">
                        {count} {count === 1 ? 'Demo Listing' : 'Demo Listings'}
                      </span>
                    </div>

                    <h3 className="font-serif-luxury mt-3 text-3xl font-semibold text-[#FFFDF7]">
                      {loc.locality}
                    </h3>
                    <p className="mt-1.5 line-clamp-2 text-xs leading-relaxed text-[#FAF5EA]/80">
                      {loc.summary}
                    </p>

                    <button
                      type="button"
                      onClick={() => onExploreLocality(loc.locality)}
                      className="mt-4 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.14em] text-[#E8C982] transition-colors group-hover:text-[#FFFDF7] cursor-pointer"
                    >
                      Explore Properties
                      <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                    </button>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
};

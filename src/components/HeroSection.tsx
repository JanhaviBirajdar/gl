import React, { useEffect, useState } from 'react';
import {
  ChevronDown,
  MapPin,
  MessageCircle,
  Search,
  Sparkles,
} from 'lucide-react';
import {
  BUDGET_OPTIONS,
  PLOT_SIZE_OPTIONS,
  PUNE_LOCALITIES,
} from '../data/properties';
import { buildWhatsAppUrl } from '../data/siteConfig';

export interface HeroFilterValues {
  locality: string;
  budget: string;
  plotSize: string;
}

interface HeroSectionProps {
  filters: HeroFilterValues;
  onChangeFilters: (next: HeroFilterValues) => void;
  onSearchSubmit: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({
  filters,
  onChangeFilters,
  onSearchSubmit,
}) => {
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    const onScroll = () => {
      if (window.scrollY < 900) {
        setScrollY(window.scrollY);
      }
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSearchSubmit();
  };

  const whatsappUrl = buildWhatsAppUrl(
    'Hello Gokarna Realty, I would like assistance finding the right plot in Pune.'
  );

  return (
    <section
      id="home"
      className="relative flex min-h-[94vh] items-center overflow-hidden bg-[#10110F] pt-24 pb-16 sm:pt-28 sm:pb-20"
    >
      {/* Parallax Aerial Background */}
      <div
        className="pointer-events-none absolute inset-0 scale-105 will-change-transform"
        style={{
          transform: `translate3d(0, ${Math.min(scrollY * 0.22, 110)}px, 0) scale(1.06)`,
        }}
      >
        <img
          src="/images/hero-pune-aerial.jpg"
          alt="Aerial landscape of Pune hills and luxury plotted land development"
          className="h-full w-full object-cover object-center opacity-75"
        />
      </div>

      {/* Luxury Dark Gradient Overlay for Readability */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#10110F]/82 via-[#10110F]/58 to-[#10291F]/95"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#10110F]/80 via-transparent to-[#10110F]/65"
      />

      {/* Subtle Gold Horizon Accent */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-[#C89B3C]/65 to-transparent"
      />

      <div className="relative z-10 mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-4xl text-center">
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-[#C89B3C]/45 bg-[#10291F]/70 px-4 py-1.5 backdrop-blur-sm">
            <Sparkles className="h-3.5 w-3.5 text-[#E8C982]" strokeWidth={1.6} />
            <span className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#E8C982]">
              Exclusively in Pune, Maharashtra
            </span>
          </div>

          <h1 className="font-serif-luxury text-4xl font-semibold leading-[1.08] tracking-tight text-[#FFFDF7] sm:text-6xl lg:text-7xl">
            Find Your Land.{' '}
            <span className="text-gold-gradient italic">Build Your Future.</span>
          </h1>

          <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-[#FAF5EA]/85 sm:text-lg">
            Discover premium land and plots across Pune with Gokarna Realty.
          </p>
        </div>

        {/* Luxury Search & Filter Bar */}
        <form
          onSubmit={handleSubmit}
          className="mx-auto mt-10 max-w-5xl rounded-2xl border border-[#C89B3C]/35 bg-[#10110F]/82 p-4 shadow-[0_24px_60px_rgba(0,0,0,0.55)] backdrop-blur-md sm:p-5"
        >
          <div className="grid grid-cols-1 gap-3.5 md:grid-cols-12 md:items-end">
            {/* Pune Locality Search */}
            <div className="md:col-span-4">
              <label
                htmlFor="hero-locality"
                className="mb-1.5 flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#E8C982]"
              >
                <MapPin className="h-3.5 w-3.5 text-[#C89B3C]" />
                Pune Locality
              </label>
              <div className="relative">
                <select
                  id="hero-locality"
                  value={filters.locality}
                  onChange={(e) =>
                    onChangeFilters({ ...filters, locality: e.target.value })
                  }
                  className="w-full appearance-none rounded-xl border border-[#C89B3C]/30 bg-[#10291F]/70 px-4 py-3 pr-10 text-sm text-[#FFFDF7] transition focus:border-[#E8C982] focus:outline-none"
                >
                  <option value="all" className="bg-[#10110F]">
                    All Pune Corridors
                  </option>
                  {PUNE_LOCALITIES.map((loc) => (
                    <option key={loc} value={loc} className="bg-[#10110F]">
                      {loc}
                    </option>
                  ))}
                </select>
                <ChevronDown className="pointer-events-none absolute right-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#C89B3C]" />
              </div>
            </div>

            {/* Budget Filter */}
            <div className="md:col-span-3">
              <label
                htmlFor="hero-budget"
                className="mb-1.5 block text-[11px] font-semibold uppercase tracking-[0.16em] text-[#E8C982]"
              >
                Budget Range
              </label>
              <div className="relative">
                <select
                  id="hero-budget"
                  value={filters.budget}
                  onChange={(e) =>
                    onChangeFilters({ ...filters, budget: e.target.value })
                  }
                  className="w-full appearance-none rounded-xl border border-[#C89B3C]/30 bg-[#10291F]/70 px-4 py-3 pr-10 text-sm text-[#FFFDF7] transition focus:border-[#E8C982] focus:outline-none"
                >
                  {BUDGET_OPTIONS.map((opt) => (
                    <option
                      key={opt.value}
                      value={opt.value}
                      className="bg-[#10110F]"
                    >
                      {opt.label}
                    </option>
                  ))}
                </select>
                <ChevronDown className="pointer-events-none absolute right-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#C89B3C]" />
              </div>
            </div>

            {/* Plot Size Filter */}
            <div className="md:col-span-3">
              <label
                htmlFor="hero-plot-size"
                className="mb-1.5 block text-[11px] font-semibold uppercase tracking-[0.16em] text-[#E8C982]"
              >
                Plot Size
              </label>
              <div className="relative">
                <select
                  id="hero-plot-size"
                  value={filters.plotSize}
                  onChange={(e) =>
                    onChangeFilters({ ...filters, plotSize: e.target.value })
                  }
                  className="w-full appearance-none rounded-xl border border-[#C89B3C]/30 bg-[#10291F]/70 px-4 py-3 pr-10 text-sm text-[#FFFDF7] transition focus:border-[#E8C982] focus:outline-none"
                >
                  {PLOT_SIZE_OPTIONS.map((opt) => (
                    <option
                      key={opt.value}
                      value={opt.value}
                      className="bg-[#10110F]"
                    >
                      {opt.label}
                    </option>
                  ))}
                </select>
                <ChevronDown className="pointer-events-none absolute right-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#C89B3C]" />
              </div>
            </div>

            {/* Gold Search Button */}
            <div className="md:col-span-2">
              <button
                type="submit"
                className="btn-gold-shimmer flex w-full items-center justify-center gap-2 rounded-xl px-5 py-3 text-xs font-bold uppercase tracking-[0.12em] cursor-pointer"
              >
                <Search className="h-4 w-4" strokeWidth={2.2} />
                Search
              </button>
            </div>
          </div>

          <div className="mt-4 flex flex-col items-center justify-between gap-3 border-t border-[#C89B3C]/15 pt-4 sm:flex-row">
            <p className="text-xs text-[#FAF5EA]/70">
              Curated residential, commercial &amp; select agricultural land across
              Pune’s growth belts.
            </p>
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-[#C89B3C]/50 bg-[#10291F]/75 px-4 py-2 text-xs font-semibold text-[#E8C982] transition hover:border-[#E8C982] hover:bg-[#10291F]"
            >
              <MessageCircle className="h-3.5 w-3.5 text-[#C89B3C]" />
              Enquire on WhatsApp
            </a>
          </div>
        </form>
      </div>
    </section>
  );
};

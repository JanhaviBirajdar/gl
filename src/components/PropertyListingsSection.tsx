import React from 'react';
import {
  ArrowUpRight,
  ChevronDown,
  Info,
  MapPin,
  Maximize2,
  MessageCircle,
  RotateCcw,
} from 'lucide-react';
import {
  BUDGET_OPTIONS,
  PLOT_SIZE_OPTIONS,
  PROPERTY_CATEGORIES,
  PUNE_LOCALITIES,
  type PropertyListing,
} from '../data/properties';
import { buildWhatsAppUrl } from '../data/siteConfig';
import type { HeroFilterValues } from './HeroSection';
import { Reveal } from './Reveal';

export interface PropertyFilters extends HeroFilterValues {
  propertyType: string;
}

interface PropertyListingsSectionProps {
  listings: PropertyListing[];
  filters: PropertyFilters;
  onChangeFilters: (next: PropertyFilters) => void;
  onResetFilters: () => void;
  onSelectProperty: (property: PropertyListing) => void;
}

export const PropertyListingsSection: React.FC<PropertyListingsSectionProps> = ({
  listings,
  filters,
  onChangeFilters,
  onResetFilters,
  onSelectProperty,
}) => {
  const hasActiveFilters =
    filters.locality !== 'all' ||
    filters.budget !== 'all' ||
    filters.plotSize !== 'all' ||
    filters.propertyType !== 'all';

  return (
    <section
      id="properties"
      className="relative bg-[#FAF5EA] py-20 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div>
              <span className="inline-block text-xs font-semibold uppercase tracking-[0.25em] text-[#C89B3C]">
                Curated Land Portfolio
              </span>
              <h2 className="font-serif-luxury mt-2 text-3xl font-semibold text-[#10291F] sm:text-5xl">
                Featured Pune Land &amp; Plots
              </h2>
              <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[#10110F]/75 sm:text-base">
                Explore residential, commercial, and select agricultural land parcels
                across Pune’s established and emerging corridors.
              </p>
            </div>

            <div className="flex items-start gap-2.5 rounded-xl border border-[#C89B3C]/35 bg-[#FFFDF7] px-4 py-3 text-xs text-[#10291F]/85 shadow-sm lg:max-w-sm">
              <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#C89B3C]" />
              <span>
                <strong>Demo Listings:</strong> Current entries are clearly marked sample
                listings structured for Pune land formats and can be edited anytime.
              </span>
            </div>
          </div>
        </Reveal>

        {/* Property Type Pills + Filter Controls */}
        <Reveal delayMs={80}>
          <div className="mt-10 rounded-2xl border border-[#C89B3C]/25 bg-[#FFFDF7] p-4 shadow-[0_12px_36px_rgba(16,41,31,0.05)] sm:p-6">
            {/* Category Tabs */}
            <div className="flex flex-wrap items-center gap-2 border-b border-[#C89B3C]/15 pb-4">
              <button
                type="button"
                onClick={() =>
                  onChangeFilters({ ...filters, propertyType: 'all' })
                }
                className={`rounded-full px-4 py-2 text-xs font-semibold tracking-wide transition cursor-pointer ${
                  filters.propertyType === 'all'
                    ? 'bg-[#10291F] text-[#E8C982] shadow-sm'
                    : 'border border-[#C89B3C]/30 bg-[#FAF5EA] text-[#10291F] hover:border-[#C89B3C]'
                }`}
              >
                All Land Types
              </button>
              {PROPERTY_CATEGORIES.map((category) => (
                <button
                  key={category}
                  type="button"
                  onClick={() =>
                    onChangeFilters({ ...filters, propertyType: category })
                  }
                  className={`rounded-full px-4 py-2 text-xs font-semibold tracking-wide transition cursor-pointer ${
                    filters.propertyType === category
                      ? 'bg-[#10291F] text-[#E8C982] shadow-sm'
                      : 'border border-[#C89B3C]/30 bg-[#FAF5EA] text-[#10291F] hover:border-[#C89B3C]'
                  }`}
                >
                  {category}
                </button>
              ))}
            </div>

            {/* Dropdown Filters */}
            <div className="mt-4 grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:grid-cols-4 lg:items-end">
              <div>
                <label
                  htmlFor="filter-locality"
                  className="mb-1.5 block text-[11px] font-semibold uppercase tracking-[0.14em] text-[#10291F]/75"
                >
                  Pune Locality
                </label>
                <div className="relative">
                  <select
                    id="filter-locality"
                    value={filters.locality}
                    onChange={(e) =>
                      onChangeFilters({ ...filters, locality: e.target.value })
                    }
                    className="w-full appearance-none rounded-xl border border-[#C89B3C]/30 bg-[#FAF5EA] px-3.5 py-2.5 pr-9 text-sm text-[#10110F] focus:border-[#C89B3C] focus:outline-none"
                  >
                    <option value="all">All Pune Localities</option>
                    {PUNE_LOCALITIES.map((loc) => (
                      <option key={loc} value={loc}>
                        {loc}
                      </option>
                    ))}
                  </select>
                  <ChevronDown className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#C89B3C]" />
                </div>
              </div>

              <div>
                <label
                  htmlFor="filter-budget"
                  className="mb-1.5 block text-[11px] font-semibold uppercase tracking-[0.14em] text-[#10291F]/75"
                >
                  Budget
                </label>
                <div className="relative">
                  <select
                    id="filter-budget"
                    value={filters.budget}
                    onChange={(e) =>
                      onChangeFilters({ ...filters, budget: e.target.value })
                    }
                    className="w-full appearance-none rounded-xl border border-[#C89B3C]/30 bg-[#FAF5EA] px-3.5 py-2.5 pr-9 text-sm text-[#10110F] focus:border-[#C89B3C] focus:outline-none"
                  >
                    {BUDGET_OPTIONS.map((opt) => (
                      <option key={opt.value} value={opt.value}>
                        {opt.label}
                      </option>
                    ))}
                  </select>
                  <ChevronDown className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#C89B3C]" />
                </div>
              </div>

              <div>
                <label
                  htmlFor="filter-size"
                  className="mb-1.5 block text-[11px] font-semibold uppercase tracking-[0.14em] text-[#10291F]/75"
                >
                  Plot Size
                </label>
                <div className="relative">
                  <select
                    id="filter-size"
                    value={filters.plotSize}
                    onChange={(e) =>
                      onChangeFilters({ ...filters, plotSize: e.target.value })
                    }
                    className="w-full appearance-none rounded-xl border border-[#C89B3C]/30 bg-[#FAF5EA] px-3.5 py-2.5 pr-9 text-sm text-[#10110F] focus:border-[#C89B3C] focus:outline-none"
                  >
                    {PLOT_SIZE_OPTIONS.map((opt) => (
                      <option key={opt.value} value={opt.value}>
                        {opt.label}
                      </option>
                    ))}
                  </select>
                  <ChevronDown className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#C89B3C]" />
                </div>
              </div>

              <div className="flex items-center justify-between gap-3 rounded-xl border border-[#C89B3C]/20 bg-[#FAF5EA]/70 px-4 py-2.5">
                <span className="text-xs font-medium text-[#10291F]">
                  Showing{' '}
                  <strong className="text-[#10110F]">{listings.length}</strong>{' '}
                  {listings.length === 1 ? 'listing' : 'listings'}
                </span>
                {hasActiveFilters && (
                  <button
                    type="button"
                    onClick={onResetFilters}
                    className="inline-flex items-center gap-1 text-xs font-semibold text-[#C89B3C] transition hover:text-[#10291F] cursor-pointer"
                  >
                    <RotateCcw className="h-3.5 w-3.5" />
                    Reset
                  </button>
                )}
              </div>
            </div>
          </div>
        </Reveal>

        {/* Listings Grid */}
        {listings.length === 0 ? (
          <div className="mt-12 rounded-2xl border border-[#C89B3C]/30 bg-[#FFFDF7] p-12 text-center">
            <h3 className="font-serif-luxury text-2xl font-semibold text-[#10291F]">
              No matching land parcels found
            </h3>
            <p className="mx-auto mt-2 max-w-md text-sm text-[#10110F]/70">
              Try broadening your Pune locality, budget, or plot size selection, or
              reach out directly for bespoke land sourcing in Pune.
            </p>
            <div className="mt-6 flex flex-wrap justify-center gap-3">
              <button
                type="button"
                onClick={onResetFilters}
                className="btn-gold-shimmer rounded-full px-6 py-2.5 text-xs font-bold uppercase tracking-[0.12em] cursor-pointer"
              >
                View All Listings
              </button>
            </div>
          </div>
        ) : (
          <div className="mt-10 grid grid-cols-1 gap-7 md:grid-cols-2 lg:grid-cols-3">
            {listings.map((property, index) => {
              const whatsappHref = buildWhatsAppUrl(
                `Hello Gokarna Realty, I am interested in ${property.title} (ID: ${property.id}) in ${property.locality}, Pune.`
              );

              return (
                <Reveal key={property.id} delayMs={index * 60}>
                  <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-[#C89B3C]/28 bg-[#FFFDF7] shadow-[0_14px_38px_rgba(16,41,31,0.06)] transition-all duration-500 hover:-translate-y-1.5 hover:border-[#C89B3C]/70 hover:shadow-[0_24px_54px_rgba(16,41,31,0.13)]">
                    {/* Aerial Image */}
                    <div className="relative h-60 overflow-hidden bg-[#10291F]">
                      <img
                        src={property.image}
                        alt={`${property.title} aerial view in ${property.locality}`}
                        loading="lazy"
                        className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-108"
                      />
                      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#10110F]/80 via-[#10110F]/15 to-transparent" />

                      {/* Top Badges */}
                      <div className="absolute left-3.5 right-3.5 top-3.5 flex items-center justify-between gap-2">
                        <span className="inline-flex items-center gap-1 rounded-full border border-[#E8C982]/45 bg-[#10291F]/90 px-3 py-1 text-[11px] font-semibold tracking-wide text-[#E8C982] backdrop-blur-sm">
                          <MapPin className="h-3 w-3 text-[#C89B3C]" />
                          {property.locality}
                        </span>
                        {property.isDemo && (
                          <span className="rounded-full bg-[#10110F]/75 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.14em] text-[#FAF5EA]/90 backdrop-blur-sm">
                            Demo Listing
                          </span>
                        )}
                      </div>

                      {/* Bottom Image Meta */}
                      <div className="absolute bottom-3.5 left-3.5 right-3.5 flex items-center justify-between text-xs">
                        <span className="rounded-md bg-[#C89B3C] px-2.5 py-1 text-[11px] font-bold uppercase tracking-wider text-[#10110F]">
                          {property.propertyType}
                        </span>
                        <span className="rounded-md border border-[#FAF5EA]/25 bg-[#10110F]/75 px-2.5 py-1 font-mono text-[11px] font-medium text-[#E8C982]">
                          {property.id}
                        </span>
                      </div>
                    </div>

                    {/* Card Content */}
                    <div className="flex flex-1 flex-col p-5 sm:p-6">
                      <h3 className="font-serif-luxury text-2xl font-semibold leading-snug text-[#10291F] transition-colors group-hover:text-[#C89B3C]">
                        {property.title}
                      </h3>
                      <p className="mt-1 text-xs text-[#10110F]/65">
                        {property.microLocation}
                      </p>

                      {/* Key Figures */}
                      <div className="mt-5 grid grid-cols-2 gap-3 rounded-xl border border-[#C89B3C]/20 bg-[#FAF5EA] p-3.5">
                        <div>
                          <span className="block text-[10px] font-semibold uppercase tracking-[0.15em] text-[#10291F]/65">
                            Plot Size
                          </span>
                          <span className="mt-0.5 flex items-center gap-1 text-sm font-bold text-[#10110F]">
                            <Maximize2 className="h-3.5 w-3.5 text-[#C89B3C]" />
                            {property.areaSqFt.toLocaleString('en-IN')} sq.ft
                          </span>
                          <span className="text-[11px] text-[#10291F]/70">
                            {property.areaGuntha.toFixed(1)} Guntha
                          </span>
                        </div>

                        <div className="border-l border-[#C89B3C]/20 pl-3">
                          <span className="block text-[10px] font-semibold uppercase tracking-[0.15em] text-[#10291F]/65">
                            Indicative Price
                          </span>
                          <span className="mt-0.5 block text-sm font-bold text-[#10291F]">
                            {property.priceDisplay}
                          </span>
                          <span className="text-[11px] text-[#10291F]/70">
                            ₹{property.pricePerSqFt.toLocaleString('en-IN')} / sq.ft
                          </span>
                        </div>
                      </div>

                      {/* CTAs */}
                      <div className="mt-auto grid grid-cols-2 gap-2.5 pt-5">
                        <button
                          type="button"
                          onClick={() => onSelectProperty(property)}
                          className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-[#10291F]/25 bg-transparent px-3.5 py-2.5 text-xs font-semibold text-[#10291F] transition hover:border-[#C89B3C] hover:bg-[#10291F] hover:text-[#E8C982] cursor-pointer"
                        >
                          View Details
                          <ArrowUpRight className="h-3.5 w-3.5" />
                        </button>

                        <a
                          href={whatsappHref}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="btn-gold-shimmer inline-flex items-center justify-center gap-1.5 rounded-xl px-3.5 py-2.5 text-xs font-bold"
                        >
                          <MessageCircle className="h-3.5 w-3.5" />
                          WhatsApp
                        </a>
                      </div>
                    </div>
                  </article>
                </Reveal>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
};

import React, { useState } from 'react';
import {
  ExternalLink,
  Film,
  Instagram,
  MapPin,
  Play,
  X,
} from 'lucide-react';
import {
  INSTAGRAM_SHOWCASE,
  type InstagramShowcaseItem,
} from '../data/instagram';
import { SITE_CONFIG } from '../data/siteConfig';
import { Reveal } from './Reveal';

export const InstagramSection: React.FC = () => {
  const [activeItem, setActiveItem] = useState<InstagramShowcaseItem | null>(
    null
  );

  return (
    <section
      id="instagram"
      className="relative bg-[#10110F] py-20 text-[#FAF5EA] sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div>
              <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.24em] text-[#E8C982]">
                <Instagram className="h-4 w-4 text-[#C89B3C]" />
                {SITE_CONFIG.instagramHandle}
              </div>
              <h2 className="font-serif-luxury mt-2 text-3xl font-semibold text-[#FFFDF7] sm:text-5xl">
                Follow Our{' '}
                <span className="text-gold-gradient italic">
                  Property Journey
                </span>
              </h2>
              <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[#FAF5EA]/75 sm:text-base">
                Aerial perspectives, Pune corridor tours, and land spotlights shared
                on Instagram. Connect with us directly on{' '}
                <a
                  href={SITE_CONFIG.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-semibold text-[#E8C982] underline decoration-[#C89B3C]/50 underline-offset-4 hover:text-[#FFFDF7]"
                >
                  {SITE_CONFIG.instagramHandle}
                </a>
                .
              </p>
            </div>

            <a
              href={SITE_CONFIG.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-gold-shimmer inline-flex shrink-0 items-center justify-center gap-2 rounded-full px-6 py-3 text-xs font-bold uppercase tracking-[0.12em]"
            >
              <Instagram className="h-4 w-4" />
              Follow on Instagram
            </a>
          </div>
        </Reveal>

        {/* Showcase Gallery & Reel Preview Cards */}
        <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {INSTAGRAM_SHOWCASE.map((item, idx) => (
            <Reveal key={item.id} delayMs={idx * 60}>
              <button
                type="button"
                onClick={() => setActiveItem(item)}
                className="group relative flex aspect-[4/3] w-full flex-col justify-end overflow-hidden rounded-2xl border border-[#C89B3C]/30 bg-[#10291F] text-left transition-all duration-300 hover:border-[#E8C982]/75 cursor-pointer"
              >
                <img
                  src={item.image}
                  alt={item.title}
                  loading="lazy"
                  className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-108"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#10110F]/92 via-[#10110F]/30 to-[#10110F]/20" />

                {/* Top Badge */}
                <div className="absolute left-4 right-4 top-4 flex items-center justify-between">
                  <span className="inline-flex items-center gap-1 rounded-full bg-[#10110F]/75 px-3 py-1 text-[11px] font-medium text-[#E8C982] backdrop-blur-sm">
                    <MapPin className="h-3 w-3 text-[#C89B3C]" />
                    {item.locationTag}
                  </span>

                  {item.type === 'reel' && (
                    <span className="inline-flex items-center gap-1 rounded-full border border-[#E8C982]/40 bg-[#10291F]/85 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wider text-[#E8C982]">
                      <Film className="h-3 w-3" />
                      {item.duration ?? 'Reel Preview'}
                    </span>
                  )}
                </div>

                {/* Center Play Indicator for Reels */}
                {item.type === 'reel' && (
                  <div className="absolute inset-0 flex items-center justify-center">
                    <span className="flex h-12 w-12 items-center justify-center rounded-full border border-[#E8C982]/70 bg-[#10110F]/65 text-[#E8C982] backdrop-blur-sm transition-transform duration-300 group-hover:scale-110">
                      <Play className="ml-0.5 h-5 w-5 fill-current" />
                    </span>
                  </div>
                )}

                <div className="relative z-10 p-5">
                  <h3 className="font-serif-luxury text-xl font-semibold text-[#FFFDF7]">
                    {item.title}
                  </h3>
                  <p className="mt-1 line-clamp-2 text-xs text-[#FAF5EA]/75">
                    {item.caption}
                  </p>
                </div>
              </button>
            </Reveal>
          ))}
        </div>

        <p className="mt-6 text-center text-[11px] text-[#FAF5EA]/55">
          Preview showcase cards curated for @gokarna_realty. Live Instagram feed
          embeds can be linked directly via{' '}
          <code className="text-[#E8C982]/80">src/data/instagram.ts</code>.
        </p>
      </div>

      {/* Preview Lightbox Modal */}
      {activeItem && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#10110F]/85 p-4 backdrop-blur-sm"
          onClick={() => setActiveItem(null)}
        >
          <div
            className="relative w-full max-w-xl overflow-hidden rounded-2xl border border-[#C89B3C]/45 bg-[#10291F] shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setActiveItem(null)}
              aria-label="Close preview"
              className="absolute right-3 top-3 z-10 flex h-9 w-9 items-center justify-center rounded-full bg-[#10110F]/80 text-[#E8C982] hover:bg-[#10110F] cursor-pointer"
            >
              <X className="h-4 w-4" />
            </button>

            <div className="relative aspect-[16/10] w-full overflow-hidden">
              <img
                src={activeItem.image}
                alt={activeItem.title}
                className="h-full w-full object-cover"
              />
            </div>

            <div className="p-6">
              <div className="flex items-center justify-between text-xs text-[#E8C982]">
                <span>{activeItem.locationTag}</span>
                <span>{SITE_CONFIG.instagramHandle}</span>
              </div>
              <h3 className="font-serif-luxury mt-2 text-2xl font-semibold text-[#FFFDF7]">
                {activeItem.title}
              </h3>
              <p className="mt-2 text-sm text-[#FAF5EA]/80">
                {activeItem.caption}
              </p>

              <a
                href={activeItem.postUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-gold-shimmer mt-5 inline-flex w-full items-center justify-center gap-2 rounded-xl px-5 py-3 text-xs font-bold uppercase tracking-[0.12em]"
              >
                <Instagram className="h-4 w-4" />
                View on Instagram
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

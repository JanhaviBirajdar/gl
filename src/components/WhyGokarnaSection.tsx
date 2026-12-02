import React from 'react';
import {
  Compass,
  Eye,
  Handshake,
  Layers,
  MapPin,
} from 'lucide-react';
import { Reveal } from './Reveal';

const TRUST_PILLARS = [
  {
    icon: MapPin,
    title: 'Pune-Focused Land Expertise',
    description:
      'Dedicated exclusively to Pune’s residential, commercial, and select estate corridors—from Hinjewadi and Mulshi to Kharadi, Wagholi, and Purandar.',
  },
  {
    icon: Eye,
    title: 'Transparent Property Details',
    description:
      'Clear presentation of plot dimensions, Guntha and square-foot measurements, road frontage, and corridor context so you evaluate with clarity.',
  },
  {
    icon: Compass,
    title: 'Personalized Site Visit Support',
    description:
      'Guided on-ground inspections tailored to your schedule, allowing you to inspect approach roads, surroundings, and terrain firsthand.',
  },
  {
    icon: Layers,
    title: 'Curated Land Portfolio',
    description:
      'Thoughtfully shortlisted land parcels across varied budgets and plot sizes rather than overwhelming, unorganized listings.',
  },
  {
    icon: Handshake,
    title: 'Dedicated Client Assistance',
    description:
      'Responsive consultation from initial enquiry and site orientation through coordinating documentation discussions with the concerned parties.',
  },
];

export const WhyGokarnaSection: React.FC = () => {
  return (
    <section
      id="about"
      className="relative border-y border-[#C89B3C]/20 bg-[#FFFDF7] py-20 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="mx-auto max-w-3xl text-center">
            <span className="inline-block text-xs font-semibold uppercase tracking-[0.25em] text-[#C89B3C]">
              The Gokarna Standard
            </span>
            <h2 className="font-serif-luxury mt-2 text-3xl font-semibold text-[#10291F] sm:text-5xl">
              Why Gokarna Realty
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-[#10110F]/75 sm:text-base">
              Land acquisition is personal and generational. We combine local Pune
              corridor familiarity with a calm, transparent advisory experience.
            </p>
          </div>
        </Reveal>

        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {TRUST_PILLARS.map((pillar, idx) => {
            const Icon = pillar.icon;
            return (
              <Reveal key={pillar.title} delayMs={idx * 70}>
                <div className="group flex h-full flex-col rounded-2xl border border-[#C89B3C]/25 bg-[#FAF5EA]/75 p-7 transition-all duration-300 hover:-translate-y-1 hover:border-[#C89B3C]/70 hover:bg-[#FFFDF7] hover:shadow-[0_18px_45px_rgba(16,41,31,0.08)]">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-[#C89B3C]/45 bg-[#10291F] text-[#E8C982] transition-transform duration-300 group-hover:scale-105">
                    <Icon className="h-5 w-5" strokeWidth={1.5} />
                  </div>
                  <h3 className="font-serif-luxury mt-5 text-2xl font-semibold text-[#10291F]">
                    {pillar.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#10110F]/75">
                    {pillar.description}
                  </p>
                </div>
              </Reveal>
            );
          })}

          {/* Editorial Brand Statement Card */}
          <Reveal delayMs={350}>
            <div className="flex h-full flex-col justify-between rounded-2xl border border-[#C89B3C]/45 bg-[#10291F] p-7 text-[#FAF5EA] shadow-[0_18px_45px_rgba(16,41,31,0.18)]">
              <div>
                <span className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#E8C982]">
                  Pune Exclusive
                </span>
                <h3 className="font-serif-luxury mt-3 text-3xl font-semibold leading-snug text-[#FFFDF7]">
                  Every Plot Evaluated on Ground Reality.
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-[#FAF5EA]/80">
                  We encourage every buyer to walk the land, verify official land
                  records independently, and make decisions backed by complete clarity.
                </p>
              </div>
              <a
                href="#contact"
                className="mt-6 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.16em] text-[#E8C982] transition hover:text-[#FFFDF7]"
              >
                Book a Guided Pune Site Visit →
              </a>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
};

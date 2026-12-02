import React from 'react';
import { Instagram, MapPin, MessageCircle, Phone } from 'lucide-react';
import { buildWhatsAppUrl, SITE_CONFIG } from '../data/siteConfig';
import { BrandLogo } from './BrandLogo';
import type { LegalDocType } from './LegalModal';

interface FooterProps {
  onOpenLegal: (doc: LegalDocType) => void;
}

export const Footer: React.FC<FooterProps> = ({ onOpenLegal }) => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-[#C89B3C]/30 bg-[#10291F] text-[#FAF5EA]">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-16">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
          {/* Brand Column */}
          <div className="md:col-span-5">
            <BrandLogo />
            <p className="font-serif-luxury mt-4 text-xl italic text-[#E8C982]">
              “{SITE_CONFIG.tagline}”
            </p>
            <p className="mt-3 max-w-sm text-xs leading-relaxed text-[#FAF5EA]/75">
              Curated residential, commercial, and select estate land opportunities
              exclusively across Pune, Maharashtra.
            </p>
            <div className="mt-5 flex items-center gap-3">
              <a
                href={SITE_CONFIG.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Gokarna Realty on Instagram"
                className="inline-flex items-center gap-2 rounded-full border border-[#C89B3C]/45 bg-[#10110F]/40 px-4 py-2 text-xs font-semibold text-[#E8C982] transition hover:border-[#E8C982] hover:bg-[#10110F]"
              >
                <Instagram className="h-3.5 w-3.5" />
                {SITE_CONFIG.instagramHandle}
              </a>
              <a
                href={buildWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Message Gokarna Realty on WhatsApp"
                className="inline-flex items-center gap-2 rounded-full border border-[#C89B3C]/45 bg-[#10110F]/40 px-4 py-2 text-xs font-semibold text-[#E8C982] transition hover:border-[#E8C982] hover:bg-[#10110F]"
              >
                <MessageCircle className="h-3.5 w-3.5" />
                WhatsApp
              </a>
            </div>
          </div>

          {/* Navigation Column */}
          <div className="md:col-span-3">
            <h4 className="text-xs font-bold uppercase tracking-[0.2em] text-[#E8C982]">
              Navigation
            </h4>
            <ul className="mt-4 space-y-2.5 text-xs text-[#FAF5EA]/80">
              <li>
                <a href="#home" className="transition hover:text-[#E8C982]">
                  Home
                </a>
              </li>
              <li>
                <a href="#properties" className="transition hover:text-[#E8C982]">
                  Properties
                </a>
              </li>
              <li>
                <a href="#locations" className="transition hover:text-[#E8C982]">
                  Pune Locations
                </a>
              </li>
              <li>
                <a href="#insights" className="transition hover:text-[#E8C982]">
                  Investment Insights
                </a>
              </li>
              <li>
                <a href="#about" className="transition hover:text-[#E8C982]">
                  About Us
                </a>
              </li>
              <li>
                <a href="#contact" className="transition hover:text-[#E8C982]">
                  Contact &amp; Site Visit
                </a>
              </li>
            </ul>
          </div>

          {/* Contact Column */}
          <div className="md:col-span-4">
            <h4 className="text-xs font-bold uppercase tracking-[0.2em] text-[#E8C982]">
              Pune Land Desk
            </h4>
            <ul className="mt-4 space-y-3 text-xs text-[#FAF5EA]/80">
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#C89B3C]" />
                <span>{SITE_CONFIG.officeLocation}</span>
              </li>
              <li className="flex items-start gap-2.5">
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-[#C89B3C]" />
                <a
                  href={SITE_CONFIG.telHref}
                  className="transition hover:text-[#E8C982]"
                >
                  {SITE_CONFIG.displayPhone}
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <Instagram className="mt-0.5 h-4 w-4 shrink-0 text-[#C89B3C]" />
                <a
                  href={SITE_CONFIG.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="transition hover:text-[#E8C982]"
                >
                  instagram.com/gokarna_realty
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Legal Row */}
        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-[#C89B3C]/20 pt-7 text-[11px] text-[#FAF5EA]/65 sm:flex-row">
          <p>
            © {currentYear} {SITE_CONFIG.brandName}. Exclusively serving{' '}
            {SITE_CONFIG.region}.
          </p>
          <div className="flex items-center gap-5">
            <button
              type="button"
              onClick={() => onOpenLegal('privacy')}
              className="transition hover:text-[#E8C982] cursor-pointer"
            >
              Privacy Policy
            </button>
            <button
              type="button"
              onClick={() => onOpenLegal('terms')}
              className="transition hover:text-[#E8C982] cursor-pointer"
            >
              Terms &amp; Conditions
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
};

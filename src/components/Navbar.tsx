import React, { useEffect, useState } from 'react';
import { Menu, MessageCircle, X } from 'lucide-react';
import { BrandLogo } from './BrandLogo';
import { buildWhatsAppUrl } from '../data/siteConfig';

const NAV_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'Properties', href: '#properties' },
  { label: 'Pune Locations', href: '#locations' },
  { label: 'Investment Insights', href: '#insights' },
  { label: 'About Us', href: '#about' },
  { label: 'Contact', href: '#contact' },
];

export const Navbar: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 36);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const whatsappHref = buildWhatsAppUrl(
    'Hello Gokarna Realty, I am interested in exploring premium land & plots in Pune.'
  );

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
        scrolled || mobileOpen
          ? 'border-b border-[#C89B3C]/25 bg-[#10110F]/92 shadow-[0_10px_35px_rgba(0,0,0,0.45)] backdrop-blur-md'
          : 'border-b border-transparent bg-gradient-to-b from-[#10110F]/75 via-[#10110F]/35 to-transparent'
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3.5 sm:px-6 lg:px-8">
        <a
          href="#home"
          aria-label="Gokarna Realty Home"
          className="focus:outline-none"
        >
          <BrandLogo />
        </a>

        {/* Desktop Nav */}
        <nav
          aria-label="Primary Navigation"
          className="hidden items-center gap-7 lg:flex"
        >
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="nav-link-underline text-[13px] font-medium tracking-[0.06em] text-[#FAF5EA]/90 transition-colors hover:text-[#E8C982]"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="hidden items-center gap-3 lg:flex">
          <a
            href={whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-gold-shimmer inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.1em]"
          >
            <MessageCircle className="h-4 w-4" strokeWidth={2} />
            WhatsApp Enquiry
          </a>
        </div>

        {/* Mobile Menu Trigger */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={mobileOpen}
          className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-[#C89B3C]/40 bg-[#10291F]/80 text-[#E8C982] transition hover:border-[#E8C982] lg:hidden"
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="border-t border-[#C89B3C]/20 bg-[#10110F]/98 px-5 py-6 lg:hidden">
          <nav className="flex flex-col space-y-4">
            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="border-b border-[#C89B3C]/10 pb-2.5 text-sm font-medium tracking-wide text-[#FAF5EA] transition hover:text-[#E8C982]"
              >
                {item.label}
              </a>
            ))}
            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setMobileOpen(false)}
              className="btn-gold-shimmer mt-2 inline-flex items-center justify-center gap-2 rounded-full px-5 py-3 text-xs font-semibold uppercase tracking-[0.1em]"
            >
              <MessageCircle className="h-4 w-4" strokeWidth={2} />
              WhatsApp Enquiry
            </a>
          </nav>
        </div>
      )}
    </header>
  );
};

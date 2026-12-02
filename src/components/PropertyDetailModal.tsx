import React, { useEffect } from 'react';
import {
  Calendar,
  Compass,
  Maximize2,
  MapPin,
  MessageCircle,
  Route,
  Ruler,
  X,
} from 'lucide-react';
import type { PropertyListing } from '../data/properties';
import { buildWhatsAppUrl } from '../data/siteConfig';

interface PropertyDetailModalProps {
  property: PropertyListing | null;
  onClose: () => void;
  onRequestSiteVisit: (property: PropertyListing) => void;
}

export const PropertyDetailModal: React.FC<PropertyDetailModalProps> = ({
  property,
  onClose,
  onRequestSiteVisit,
}) => {
  useEffect(() => {
    if (!property) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [property, onClose]);

  if (!property) return null;

  const whatsappUrl = buildWhatsAppUrl(
    `Hello Gokarna Realty, I would like to enquire about ${property.title} (Property ID: ${property.id}) in ${property.locality}, Pune.`
  );

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-property-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#10110F]/80 p-4 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="relative max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-2xl border border-[#C89B3C]/40 bg-[#FFFDF7] shadow-[0_30px_90px_rgba(0,0,0,0.65)]"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close property details"
          className="absolute right-4 top-4 z-20 flex h-10 w-10 items-center justify-center rounded-full border border-[#C89B3C]/40 bg-[#10110F]/80 text-[#E8C982] transition hover:bg-[#10110F] cursor-pointer"
        >
          <X className="h-5 w-5" />
        </button>

        {/* Image Header */}
        <div className="relative h-64 w-full overflow-hidden sm:h-80">
          <img
            src={property.image}
            alt={`${property.title} in ${property.locality}`}
            className="h-full w-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#10110F]/90 via-[#10110F]/25 to-transparent" />
          <div className="absolute bottom-5 left-6 right-6 flex flex-wrap items-end justify-between gap-3">
            <div>
              <div className="mb-2 flex flex-wrap items-center gap-2">
                <span className="rounded-full border border-[#C89B3C]/50 bg-[#10291F]/90 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#E8C982]">
                  {property.locality}
                </span>
                <span className="rounded-full bg-[#C89B3C] px-3 py-1 text-[11px] font-bold uppercase tracking-[0.12em] text-[#10110F]">
                  {property.propertyType}
                </span>
                {property.isDemo && (
                  <span className="rounded-full border border-[#FAF5EA]/30 bg-[#10110F]/75 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.14em] text-[#FAF5EA]/85">
                    Demo Listing
                  </span>
                )}
              </div>
              <h3
                id="modal-property-title"
                className="font-serif-luxury text-2xl font-semibold text-[#FFFDF7] sm:text-3xl"
              >
                {property.title}
              </h3>
            </div>
            <div className="text-left sm:text-right">
              <div className="text-[11px] font-medium uppercase tracking-[0.16em] text-[#E8C982]">
                ID: {property.id}
              </div>
              <div className="font-serif-luxury text-2xl font-bold text-[#E8C982] sm:text-3xl">
                {property.priceDisplay}
              </div>
            </div>
          </div>
        </div>

        {/* Body */}
        <div className="p-6 sm:p-8">
          <div className="flex items-center gap-2 text-xs font-medium text-[#10291F]/80">
            <MapPin className="h-4 w-4 text-[#C89B3C]" />
            <span>{property.microLocation}</span>
          </div>

          <p className="mt-4 text-sm leading-relaxed text-[#10110F]/80">
            {property.description}
          </p>

          {/* Specs Grid */}
          <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-3">
            <div className="rounded-xl border border-[#C89B3C]/25 bg-[#FAF5EA] p-3.5">
              <div className="flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-[#10291F]/70">
                <Maximize2 className="h-3.5 w-3.5 text-[#C89B3C]" />
                Plot Area
              </div>
              <div className="mt-1 text-sm font-bold text-[#10110F]">
                {property.areaSqFt.toLocaleString('en-IN')} sq.ft
              </div>
              <div className="text-xs text-[#10291F]/70">
                ≈ {property.areaGuntha.toFixed(1)} Guntha
              </div>
            </div>

            <div className="rounded-xl border border-[#C89B3C]/25 bg-[#FAF5EA] p-3.5">
              <div className="flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-[#10291F]/70">
                <Ruler className="h-3.5 w-3.5 text-[#C89B3C]" />
                Rate / Sq.Ft
              </div>
              <div className="mt-1 text-sm font-bold text-[#10110F]">
                ₹{property.pricePerSqFt.toLocaleString('en-IN')} / sq.ft
              </div>
              <div className="text-xs text-[#10291F]/70">
                ₹{(property.pricePerSqFt * 1089).toLocaleString('en-IN')} / Guntha
              </div>
            </div>

            <div className="rounded-xl border border-[#C89B3C]/25 bg-[#FAF5EA] p-3.5">
              <div className="flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-[#10291F]/70">
                <Compass className="h-3.5 w-3.5 text-[#C89B3C]" />
                Orientation
              </div>
              <div className="mt-1 text-sm font-bold text-[#10110F]">
                {property.facing}
              </div>
              <div className="text-xs text-[#10291F]/70">{property.dimensions}</div>
            </div>

            <div className="col-span-2 rounded-xl border border-[#C89B3C]/25 bg-[#FAF5EA] p-3.5 sm:col-span-3">
              <div className="flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-[#10291F]/70">
                <Route className="h-3.5 w-3.5 text-[#C89B3C]" />
                Road Access
              </div>
              <div className="mt-1 text-sm font-semibold text-[#10110F]">
                {property.roadAccess}
              </div>
            </div>
          </div>

          {/* Highlights */}
          <div className="mt-6">
            <h4 className="text-xs font-bold uppercase tracking-[0.16em] text-[#10291F]">
              Site Highlights
            </h4>
            <ul className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-2">
              {property.highlights.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-2 text-xs leading-relaxed text-[#10110F]/80"
                >
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#C89B3C]" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Honest Verification Note */}
          <p className="mt-5 rounded-lg border border-[#C89B3C]/25 bg-[#FAF5EA]/70 px-3.5 py-2.5 text-[11px] leading-relaxed text-[#10291F]/80">
            <strong>Transparency Note:</strong> Property specifications shown above are
            illustrative demo data. Original title records, measurement documents, and
            applicable statutory permissions should be reviewed directly during your
            assisted site inspection.
          </p>

          {/* Actions */}
          <div className="mt-6 flex flex-col gap-3 sm:flex-row">
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-gold-shimmer inline-flex flex-1 items-center justify-center gap-2 rounded-xl px-5 py-3.5 text-xs font-bold uppercase tracking-[0.12em]"
            >
              <MessageCircle className="h-4 w-4" />
              Enquire on WhatsApp
            </a>
            <button
              type="button"
              onClick={() => {
                onClose();
                onRequestSiteVisit(property);
              }}
              className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl border border-[#10291F] bg-[#10291F] px-5 py-3.5 text-xs font-bold uppercase tracking-[0.12em] text-[#E8C982] transition hover:bg-[#10110F] cursor-pointer"
            >
              <Calendar className="h-4 w-4" />
              Request Site Visit
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

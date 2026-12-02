import React, { useEffect } from 'react';
import { X } from 'lucide-react';
import { SITE_CONFIG } from '../data/siteConfig';

export type LegalDocType = 'privacy' | 'terms' | null;

interface LegalModalProps {
  docType: LegalDocType;
  onClose: () => void;
}

export const LegalModal: React.FC<LegalModalProps> = ({ docType, onClose }) => {
  useEffect(() => {
    if (!docType) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [docType, onClose]);

  if (!docType) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#10110F]/80 p-4 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="relative max-h-[85vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-[#C89B3C]/40 bg-[#FFFDF7] p-6 text-[#10110F] shadow-2xl sm:p-8"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close legal document"
          className="absolute right-4 top-4 flex h-9 w-9 items-center justify-center rounded-full border border-[#C89B3C]/35 text-[#10291F] hover:bg-[#FAF5EA] cursor-pointer"
        >
          <X className="h-4 w-4" />
        </button>

        {docType === 'privacy' ? (
          <>
            <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#C89B3C]">
              {SITE_CONFIG.brandName}
            </span>
            <h3 className="font-serif-luxury mt-1 text-3xl font-semibold text-[#10291F]">
              Privacy Policy
            </h3>
            <div className="mt-4 space-y-3 text-sm leading-relaxed text-[#10110F]/80">
              <p>
                {SITE_CONFIG.brandName} respects your privacy. Information submitted
                through our enquiry or site visit request forms—such as your name,
                phone number, preferred Pune locality, and plot requirements—is
                used solely to respond to your property enquiries and coordinate
                requested site inspections.
              </p>
              <p>
                We do not sell or rent visitor contact information to third-party
                marketing lists. When you choose to initiate a conversation via
                WhatsApp or Instagram, your interaction is governed by those
                respective platforms’ privacy practices.
              </p>
              <p>
                For questions or removal requests regarding enquiry details,
                please write to{' '}
                <span className="font-semibold text-[#10291F]">
                  {SITE_CONFIG.email}
                </span>
                .
              </p>
            </div>
          </>
        ) : (
          <>
            <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#C89B3C]">
              {SITE_CONFIG.brandName}
            </span>
            <h3 className="font-serif-luxury mt-1 text-3xl font-semibold text-[#10291F]">
              Terms &amp; Conditions
            </h3>
            <div className="mt-4 space-y-3 text-sm leading-relaxed text-[#10110F]/80">
              <p>
                Property listings, locality price ranges, Guntha/square-foot
                calculators, and corridor highlights presented on this website are
                for informational and exploratory purposes only. Listings marked
                as demo listings represent sample configurations until live
                inventory is finalized.
              </p>
              <p>
                Nothing on this website constitutes legal, tax, financial, or
                title-verification advice, nor does it guarantee future land
                appreciation. Prospective buyers are encouraged to independently
                review official revenue records, zoning norms, and statutory
                approvals before entering any transaction.
              </p>
              <p>
                Availability, dimensions, and pricing are subject to final
                confirmation during direct consultation with {SITE_CONFIG.brandName}.
              </p>
            </div>
          </>
        )}
      </div>
    </div>
  );
};

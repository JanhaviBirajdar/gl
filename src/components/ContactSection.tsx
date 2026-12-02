import React, { useEffect, useState } from 'react';
import {
  Calendar,
  CheckCircle2,
  Clock,
  ExternalLink,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Send,
} from 'lucide-react';
import { PUNE_LOCALITIES, type PropertyListing } from '../data/properties';
import { buildWhatsAppUrl, SITE_CONFIG } from '../data/siteConfig';
import { Reveal } from './Reveal';

interface ContactSectionProps {
  preselectedProperty: PropertyListing | null;
}

export const ContactSection: React.FC<ContactSectionProps> = ({
  preselectedProperty,
}) => {
  const [enquiryType, setEnquiryType] = useState<'site-visit' | 'general'>(
    'site-visit'
  );
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [locality, setLocality] = useState<string>('Hinjewadi Phase 3');
  const [visitDate, setVisitDate] = useState('');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (preselectedProperty) {
      setEnquiryType('site-visit');
      setLocality(preselectedProperty.locality);
      setMessage(
        `Interested in scheduling a site visit for ${preselectedProperty.title} (ID: ${preselectedProperty.id}).`
      );
      setSubmitted(false);
    }
  }, [preselectedProperty]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !phone.trim()) return;
    setSubmitted(true);
  };

  const composedWhatsAppUrl = buildWhatsAppUrl(
    `Hello Gokarna Realty,\nName: ${name || 'Prospective Buyer'}\nPhone: ${phone || 'Not shared'}\nEnquiry Type: ${
      enquiryType === 'site-visit' ? 'Site Visit Request' : 'Land Enquiry'
    }\nPreferred Locality: ${locality}${
      visitDate ? `\nPreferred Date: ${visitDate}` : ''
    }${message ? `\nNotes: ${message}` : ''}`
  );

  return (
    <section
      id="contact"
      className="relative bg-[#FAF5EA] py-20 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="mx-auto max-w-3xl text-center">
            <span className="inline-block text-xs font-semibold uppercase tracking-[0.25em] text-[#C89B3C]">
              Personal Consultation &amp; Site Visits
            </span>
            <h2 className="font-serif-luxury mt-2 text-3xl font-semibold text-[#10291F] sm:text-5xl">
              Arrange a Private Pune Site Visit
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#10110F]/75 sm:text-base">
              Connect with Gokarna Realty directly via WhatsApp, phone, or request
              a guided site tour across any of our Pune corridors.
            </p>
          </div>
        </Reveal>

        <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Left Column: Direct Channels & Pune Location */}
          <Reveal className="lg:col-span-5">
            <div className="flex h-full flex-col justify-between gap-6 rounded-2xl border border-[#C89B3C]/35 bg-[#10291F] p-6 text-[#FAF5EA] shadow-[0_20px_50px_rgba(16,41,31,0.18)] sm:p-8">
              <div>
                <h3 className="font-serif-luxury text-3xl font-semibold text-[#FFFDF7]">
                  Direct Land Desk
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-[#FAF5EA]/75">
                  Speak with our Pune advisory desk for plot availability, site
                  coordinates, and inspection scheduling.
                </p>

                {/* Instant WhatsApp & Phone Buttons */}
                <div className="mt-6 space-y-3">
                  <a
                    href={buildWhatsAppUrl()}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-gold-shimmer flex w-full items-center justify-center gap-2.5 rounded-xl px-5 py-3.5 text-xs font-bold uppercase tracking-[0.12em]"
                  >
                    <MessageCircle className="h-4 w-4" />
                    WhatsApp Enquiry
                  </a>

                  <a
                    href={SITE_CONFIG.telHref}
                    className="flex w-full items-center justify-center gap-2.5 rounded-xl border border-[#C89B3C]/50 bg-[#10110F]/50 px-5 py-3.5 text-xs font-bold uppercase tracking-[0.12em] text-[#E8C982] transition hover:border-[#E8C982] hover:bg-[#10110F]"
                  >
                    <Phone className="h-4 w-4 text-[#C89B3C]" />
                    Direct Phone Call
                  </a>
                </div>

                {/* Contact Details */}
                <div className="mt-7 space-y-4 border-t border-[#C89B3C]/20 pt-6 text-xs">
                  <div className="flex items-start gap-3">
                    <Phone className="mt-0.5 h-4 w-4 shrink-0 text-[#C89B3C]" />
                    <div>
                      <span className="block font-semibold text-[#E8C982]">
                        Phone / WhatsApp
                      </span>
                      <span className="text-[#FAF5EA]/85">
                        {SITE_CONFIG.displayPhone}
                      </span>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <Mail className="mt-0.5 h-4 w-4 shrink-0 text-[#C89B3C]" />
                    <div>
                      <span className="block font-semibold text-[#E8C982]">
                        Email
                      </span>
                      <a
                        href={`mailto:${SITE_CONFIG.email}`}
                        className="text-[#FAF5EA]/85 hover:text-[#FFFDF7]"
                      >
                        {SITE_CONFIG.email}
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <Clock className="mt-0.5 h-4 w-4 shrink-0 text-[#C89B3C]" />
                    <div>
                      <span className="block font-semibold text-[#E8C982]">
                        Consultation Hours
                      </span>
                      <span className="text-[#FAF5EA]/85">
                        {SITE_CONFIG.officeHours}
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Business Location Card */}
              <div className="rounded-xl border border-[#C89B3C]/30 bg-[#10110F]/55 p-4">
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-start gap-2.5">
                    <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#C89B3C]" />
                    <div>
                      <div className="text-xs font-semibold text-[#FFFDF7]">
                        {SITE_CONFIG.brandName}
                      </div>
                      <div className="text-[11px] text-[#FAF5EA]/75">
                        {SITE_CONFIG.officeLocation}
                      </div>
                    </div>
                  </div>
                  <a
                    href="https://maps.google.com/?q=Pune,Maharashtra,India"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 rounded-lg border border-[#C89B3C]/40 px-2.5 py-1 text-[11px] font-semibold text-[#E8C982] transition hover:border-[#E8C982]"
                  >
                    Map
                    <ExternalLink className="h-3 w-3" />
                  </a>
                </div>
              </div>
            </div>
          </Reveal>

          {/* Right Column: Contact & Site Visit Request Form */}
          <Reveal delayMs={100} className="lg:col-span-7">
            <div className="h-full rounded-2xl border border-[#C89B3C]/30 bg-[#FFFDF7] p-6 shadow-[0_18px_45px_rgba(16,41,31,0.06)] sm:p-8">
              {/* Toggle Tabs */}
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#C89B3C]/20 pb-4">
                <h3 className="font-serif-luxury text-2xl font-semibold text-[#10291F] sm:text-3xl">
                  {enquiryType === 'site-visit'
                    ? 'Site Visit Request'
                    : 'Customer Land Enquiry'}
                </h3>

                <div className="flex rounded-full border border-[#C89B3C]/30 bg-[#FAF5EA] p-1 text-xs font-semibold">
                  <button
                    type="button"
                    onClick={() => {
                      setEnquiryType('site-visit');
                      setSubmitted(false);
                    }}
                    className={`rounded-full px-3.5 py-1.5 transition cursor-pointer ${
                      enquiryType === 'site-visit'
                        ? 'bg-[#10291F] text-[#E8C982]'
                        : 'text-[#10291F]/75 hover:text-[#10291F]'
                    }`}
                  >
                    Site Visit
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setEnquiryType('general');
                      setSubmitted(false);
                    }}
                    className={`rounded-full px-3.5 py-1.5 transition cursor-pointer ${
                      enquiryType === 'general'
                        ? 'bg-[#10291F] text-[#E8C982]'
                        : 'text-[#10291F]/75 hover:text-[#10291F]'
                    }`}
                  >
                    General Enquiry
                  </button>
                </div>
              </div>

              {submitted ? (
                <div className="mt-8 rounded-2xl border border-[#C89B3C]/40 bg-[#FAF5EA] p-6 text-center sm:p-8">
                  <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-[#10291F] text-[#E8C982]">
                    <CheckCircle2 className="h-6 w-6" />
                  </div>
                  <h4 className="font-serif-luxury mt-4 text-2xl font-semibold text-[#10291F]">
                    Request Prepared for {name}
                  </h4>
                  <p className="mx-auto mt-2 max-w-md text-xs leading-relaxed text-[#10110F]/75 sm:text-sm">
                    Your {enquiryType === 'site-visit' ? 'site visit request' : 'enquiry'}{' '}
                    for <strong>{locality}</strong> is ready. Send it instantly via
                    WhatsApp to connect directly with our Pune desk.
                  </p>

                  <div className="mt-6 flex flex-col justify-center gap-3 sm:flex-row">
                    <a
                      href={composedWhatsAppUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-gold-shimmer inline-flex items-center justify-center gap-2 rounded-xl px-6 py-3 text-xs font-bold uppercase tracking-[0.12em]"
                    >
                      <MessageCircle className="h-4 w-4" />
                      Send Details via WhatsApp
                    </a>
                    <button
                      type="button"
                      onClick={() => setSubmitted(false)}
                      className="rounded-xl border border-[#10291F]/25 px-5 py-3 text-xs font-semibold text-[#10291F] hover:border-[#C89B3C] cursor-pointer"
                    >
                      Edit Details
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="mt-6 space-y-4">
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="contact-name"
                        className="mb-1.5 block text-[11px] font-bold uppercase tracking-[0.14em] text-[#10291F]/80"
                      >
                        Full Name *
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        required
                        placeholder="Your full name"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        className="w-full rounded-xl border border-[#C89B3C]/35 bg-[#FAF5EA] px-4 py-3 text-sm text-[#10110F] placeholder:text-[#10110F]/40 focus:border-[#C89B3C] focus:bg-[#FFFDF7] focus:outline-none"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="contact-phone"
                        className="mb-1.5 block text-[11px] font-bold uppercase tracking-[0.14em] text-[#10291F]/80"
                      >
                        Phone / WhatsApp Number *
                      </label>
                      <input
                        id="contact-phone"
                        type="tel"
                        required
                        placeholder="+91 98XXX XXXXX"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        className="w-full rounded-xl border border-[#C89B3C]/35 bg-[#FAF5EA] px-4 py-3 text-sm text-[#10110F] placeholder:text-[#10110F]/40 focus:border-[#C89B3C] focus:bg-[#FFFDF7] focus:outline-none"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="contact-locality"
                        className="mb-1.5 block text-[11px] font-bold uppercase tracking-[0.14em] text-[#10291F]/80"
                      >
                        Preferred Pune Locality
                      </label>
                      <select
                        id="contact-locality"
                        value={locality}
                        onChange={(e) => setLocality(e.target.value)}
                        className="w-full rounded-xl border border-[#C89B3C]/35 bg-[#FAF5EA] px-4 py-3 text-sm text-[#10110F] focus:border-[#C89B3C] focus:bg-[#FFFDF7] focus:outline-none"
                      >
                        {PUNE_LOCALITIES.map((loc) => (
                          <option key={loc} value={loc}>
                            {loc}
                          </option>
                        ))}
                        <option value="Other Pune Locality">
                          Other Pune Locality
                        </option>
                      </select>
                    </div>

                    <div>
                      <label
                        htmlFor="contact-date"
                        className="mb-1.5 flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-[0.14em] text-[#10291F]/80"
                      >
                        <Calendar className="h-3.5 w-3.5 text-[#C89B3C]" />
                        {enquiryType === 'site-visit'
                          ? 'Preferred Visit Date'
                          : 'Target Timeline (Optional)'}
                      </label>
                      <input
                        id="contact-date"
                        type={enquiryType === 'site-visit' ? 'date' : 'text'}
                        placeholder="e.g., This weekend"
                        value={visitDate}
                        onChange={(e) => setVisitDate(e.target.value)}
                        className="w-full rounded-xl border border-[#C89B3C]/35 bg-[#FAF5EA] px-4 py-3 text-sm text-[#10110F] focus:border-[#C89B3C] focus:bg-[#FFFDF7] focus:outline-none"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-message"
                      className="mb-1.5 block text-[11px] font-bold uppercase tracking-[0.14em] text-[#10291F]/80"
                    >
                      Plot Requirements / Property ID
                    </label>
                    <textarea
                      id="contact-message"
                      rows={4}
                      placeholder="Share your preferred plot size (sq.ft or Guntha), budget range, or specific Property ID..."
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      className="w-full rounded-xl border border-[#C89B3C]/35 bg-[#FAF5EA] px-4 py-3 text-sm text-[#10110F] placeholder:text-[#10110F]/40 focus:border-[#C89B3C] focus:bg-[#FFFDF7] focus:outline-none"
                    />
                  </div>

                  <div className="flex flex-col gap-3 pt-2 sm:flex-row">
                    <button
                      type="submit"
                      className="btn-gold-shimmer inline-flex flex-1 items-center justify-center gap-2 rounded-xl px-6 py-3.5 text-xs font-bold uppercase tracking-[0.12em] cursor-pointer"
                    >
                      <Send className="h-4 w-4" />
                      {enquiryType === 'site-visit'
                        ? 'Submit Site Visit Request'
                        : 'Submit Land Enquiry'}
                    </button>
                    <a
                      href={composedWhatsAppUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-2 rounded-xl border border-[#10291F]/25 px-5 py-3.5 text-xs font-bold uppercase tracking-[0.12em] text-[#10291F] transition hover:border-[#C89B3C] hover:bg-[#10291F] hover:text-[#E8C982]"
                    >
                      <MessageCircle className="h-4 w-4" />
                      Direct WhatsApp
                    </a>
                  </div>
                </form>
              )}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
};

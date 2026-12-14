import { ArrowUpRight, Instagram, MapPin, MessageCircle } from 'lucide-react';
import { buildWhatsAppUrl, SITE_CONFIG } from '../config/site';

interface ContactFooterProps {
  onBookClick: () => void;
}

export default function ContactFooter({ onBookClick }: ContactFooterProps) {
  const quickWhatsAppHref = buildWhatsAppUrl(
    `Hello ${SITE_CONFIG.brandName} Concierge, I would like to discuss a luxury vehicle reservation.`
  );

  return (
    <footer
      id="contact"
      className="relative bg-[#0D1117] border-t border-[#111318]/15 pt-20 pb-12 text-[#F5F6F8]"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        {/* Top Contact Split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 pb-16 border-b border-[#F5F6F8]/12">
          <div className="lg:col-span-5 space-y-5">
            <p className="text-xs tracking-[0.22em] uppercase text-[#9DB4D4] font-medium">
              Direct Concierge
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-normal text-[#F5F6F8]">
              Begin a Private Conversation.
            </h2>
            <p className="text-sm text-[#9CA6B5] leading-relaxed max-w-md">
              Reach our concierge team for bespoke multi-day schedules, airport tarmac arrivals,
              or tailored fleet requests.
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-2">
              <a
                href={quickWhatsAppHref}
                target="_blank"
                rel="noopener noreferrer"
                className="min-h-[48px] inline-flex items-center justify-center gap-2 px-6 py-3 text-xs font-medium tracking-[0.14em] uppercase bg-[#F5F6F8] text-[#111318] hover:bg-[#DCE4F0] transition-colors whitespace-nowrap"
              >
                <MessageCircle className="w-4 h-4 text-[#16325B]" />
                <span>WhatsApp Concierge</span>
              </a>

              <button
                type="button"
                onClick={onBookClick}
                className="min-h-[48px] inline-flex items-center justify-center gap-2 px-6 py-3 text-xs font-medium tracking-[0.14em] uppercase border border-[#F5F6F8]/25 bg-[#16325B]/60 text-[#F5F6F8] hover:bg-[#1F447A] hover:border-[#9DB4D4] transition-colors whitespace-nowrap cursor-pointer"
              >
                <span>Reservation Form</span>
                <ArrowUpRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Configurable Placeholder Contact Details */}
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-3 gap-8">
            <div className="space-y-2.5">
              <p className="text-xs uppercase tracking-[0.16em] text-[#9DB4D4]">
                WhatsApp &amp; Desk
              </p>
              <a
                href={quickWhatsAppHref}
                target="_blank"
                rel="noopener noreferrer"
                className="block text-sm text-[#F5F6F8] hover:text-[#9DB4D4] transition-colors"
              >
                {SITE_CONFIG.whatsappDisplay}
              </a>
              <p className="text-xs text-[#9CA6B5]">{SITE_CONFIG.emailDisplay}</p>
              <p className="text-xs text-[#9CA6B5] pt-1">{SITE_CONFIG.conciergeHours}</p>
            </div>

            <div className="space-y-2.5">
              <p className="text-xs uppercase tracking-[0.16em] text-[#9DB4D4]">
                Social Journal
              </p>
              <a
                href={SITE_CONFIG.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-sm text-[#F5F6F8] hover:text-[#9DB4D4] transition-colors"
              >
                <Instagram className="w-4 h-4 text-[#9DB4D4]" />
                <span>{SITE_CONFIG.instagramHandle}</span>
              </a>
              <p className="text-xs text-[#9CA6B5] leading-relaxed">
                Placeholder social handle configured for brand showcase.
              </p>
            </div>

            <div className="space-y-2.5">
              <p className="text-xs uppercase tracking-[0.16em] text-[#9DB4D4]">
                Location
              </p>
              <div className="flex items-start gap-2 text-sm text-[#F5F6F8]">
                <MapPin className="w-4 h-4 text-[#9DB4D4] shrink-0 mt-0.5" />
                <div>
                  <p>{SITE_CONFIG.showroomAddressLine1}</p>
                  <p className="text-xs text-[#9CA6B5] mt-1">
                    {SITE_CONFIG.showroomAddressLine2}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Quiet Footer Bar */}
        <div className="pt-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-2 max-w-xl">
            <div className="flex items-center gap-4">
              <span className="font-display text-lg tracking-[0.18em] text-[#F5F6F8]">
                {SITE_CONFIG.brandName}
              </span>
              <span className="text-xs text-[#9CA6B5]">·</span>
              <span className="text-xs text-[#9CA6B5]">
                © {new Date().getFullYear()} {SITE_CONFIG.brandName} Showcase
              </span>
            </div>
            <p className="text-xs text-[#9CA6B5]/90 leading-relaxed">{SITE_CONFIG.demoNotice}</p>
          </div>

          <nav
            aria-label="Footer navigation"
            className="flex flex-wrap items-center gap-6 text-xs text-[#9CA6B5]"
          >
            <a href="#home" className="hover:text-[#F5F6F8] transition-colors">
              Home
            </a>
            <a href="#fleet" className="hover:text-[#F5F6F8] transition-colors">
              Our Fleet
            </a>
            <a href="#atelier" className="hover:text-[#F5F6F8] transition-colors">
              Atelier
            </a>
            <a href="#experience" className="hover:text-[#F5F6F8] transition-colors">
              Experience
            </a>
            <a href="#about" className="hover:text-[#F5F6F8] transition-colors">
              About
            </a>
            <a href="#booking" className="hover:text-[#F5F6F8] transition-colors">
              Reserve
            </a>
          </nav>
        </div>
      </div>
    </footer>
  );
}

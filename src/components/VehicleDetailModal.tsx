import { useEffect } from 'react';
import { ArrowUpRight, Check, MessageCircle, X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { buildWhatsAppUrl } from '../config/site';
import type { Vehicle } from '../data/fleet';
import VehicleVisual from './VehicleVisual';

interface VehicleDetailModalProps {
  vehicle: Vehicle | null;
  onClose: () => void;
  onProceedToBooking: (vehicle: Vehicle) => void;
}

export default function VehicleDetailModal({
  vehicle,
  onClose,
  onProceedToBooking,
}: VehicleDetailModalProps) {
  useEffect(() => {
    if (!vehicle) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [vehicle, onClose]);

  const directWhatsAppUrl = vehicle
    ? buildWhatsAppUrl(
        `Hello LUXE DRIVE Concierge,\n\nI would like to inquire about availability for:\n• Vehicle: ${vehicle.brand} ${vehicle.model} (${vehicle.year})\n• Illustrative Tariff: ${vehicle.dailyPriceMad.toLocaleString('en-US')} MAD / day\n\nPlease share available dates and handover options.`
      )
    : '#';

  return (
    <AnimatePresence>
      {vehicle && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="vehicle-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={onClose}
            className="fixed inset-0 bg-[#0B0E14]/75 backdrop-blur-sm"
            aria-hidden="true"
          />

          <motion.div
            initial={{ opacity: 0, y: 18, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 14, scale: 0.98 }}
            transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
            className="relative z-10 w-full max-w-5xl max-h-[90vh] overflow-y-auto bg-[#FFFFFF] border border-[#111318]/12 shadow-2xl"
          >
            {/* Top Bar */}
            <div className="sticky top-0 z-20 flex items-center justify-between gap-4 px-6 py-4 bg-[#FFFFFF]/95 backdrop-blur-md border-b border-[#111318]/10">
              <div className="flex items-center gap-3 text-xs text-[#555B66] truncate">
                <span className="uppercase tracking-[0.16em] text-[#16325B] font-medium">
                  {vehicle.category}
                </span>
                <span aria-hidden="true">·</span>
                <span className="truncate">Vehicle Dossier</span>
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label="Close vehicle details"
                className="w-10 h-10 inline-flex items-center justify-center border border-[#111318]/15 text-[#111318] hover:border-[#16325B] hover:text-[#16325B] transition-colors cursor-pointer shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#16325B]"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12">
              {/* Visual Column */}
              <div className="lg:col-span-6 bg-[#F5F6F8] border-b lg:border-b-0 lg:border-r border-[#111318]/10 flex flex-col justify-between">
                <div className="aspect-[4/3] w-full">
                  <VehicleVisual vehicle={vehicle} priority />
                </div>

                <div className="p-6 space-y-4 border-t border-[#111318]/10">
                  <p className="text-xs uppercase tracking-[0.18em] text-[#16325B] font-semibold">
                    Architectural Highlights
                  </p>
                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {vehicle.highlights.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2.5 text-xs sm:text-sm text-[#111318]/85 leading-snug"
                      >
                        <Check className="w-3.5 h-3.5 text-[#16325B] shrink-0 mt-0.5" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Specifications & Action Column */}
              <div className="lg:col-span-6 p-6 sm:p-8 flex flex-col justify-between space-y-8 bg-[#FFFFFF]">
                <div className="space-y-6">
                  <div className="space-y-2">
                    <p className="text-xs uppercase tracking-[0.18em] text-[#555B66]">
                      {vehicle.brand} · {vehicle.generation} · {vehicle.year}
                    </p>
                    <h3
                      id="vehicle-modal-title"
                      className="font-display text-3xl sm:text-4xl font-medium text-[#111318]"
                    >
                      {vehicle.model}
                    </h3>
                    <p className="text-sm text-[#555B66] leading-relaxed pt-1">
                      {vehicle.editorialNote}
                    </p>
                  </div>

                  {/* Rate Block */}
                  <div className="flex items-baseline justify-between gap-4 py-4 border-y border-[#111318]/10">
                    <div>
                      <p className="text-xs uppercase tracking-[0.16em] text-[#555B66]">
                        Illustrative Daily Tariff
                      </p>
                      <p className="text-[11px] text-[#555B66] mt-0.5">
                        Demo rate · Subject to itinerary &amp; duration
                      </p>
                    </div>
                    <p className="text-2xl font-semibold text-[#111318] tabular-nums">
                      {vehicle.dailyPriceMad.toLocaleString('en-US')}{' '}
                      <span className="text-sm font-medium text-[#16325B]">MAD / day</span>
                    </p>
                  </div>

                  {/* Specs Grid */}
                  <div className="space-y-3">
                    <p className="text-xs uppercase tracking-[0.18em] text-[#16325B] font-semibold">
                      Technical Specifications
                    </p>
                    <dl className="grid grid-cols-2 gap-x-6 gap-y-3.5 text-sm">
                      <div>
                        <dt className="text-xs text-[#555B66]">Powertrain</dt>
                        <dd className="text-[#111318] font-medium mt-0.5">{vehicle.specs.engine}</dd>
                      </div>
                      <div>
                        <dt className="text-xs text-[#555B66]">Output</dt>
                        <dd className="text-[#111318] font-medium tabular-nums mt-0.5">
                          {vehicle.specs.power}
                        </dd>
                      </div>
                      <div>
                        <dt className="text-xs text-[#555B66]">Acceleration</dt>
                        <dd className="text-[#111318] font-medium tabular-nums mt-0.5">
                          {vehicle.specs.acceleration}
                        </dd>
                      </div>
                      <div>
                        <dt className="text-xs text-[#555B66]">Transmission</dt>
                        <dd className="text-[#111318] font-medium mt-0.5">{vehicle.transmission}</dd>
                      </div>
                      <div>
                        <dt className="text-xs text-[#555B66]">Drivetrain</dt>
                        <dd className="text-[#111318] font-medium mt-0.5">{vehicle.specs.drivetrain}</dd>
                      </div>
                      <div>
                        <dt className="text-xs text-[#555B66]">Capacity &amp; Luggage</dt>
                        <dd className="text-[#111318] font-medium tabular-nums mt-0.5">
                          {vehicle.passengers} Seats · {vehicle.specs.luggage}
                        </dd>
                      </div>
                    </dl>
                  </div>

                  {/* Rental Information */}
                  <div className="space-y-2.5 pt-2">
                    <p className="text-xs uppercase tracking-[0.18em] text-[#555B66]">
                      Rental Information (Illustrative)
                    </p>
                    <ul className="space-y-1.5 text-xs sm:text-sm text-[#111318]/80">
                      {vehicle.rentalTerms.map((term) => (
                        <li key={term} className="flex items-center gap-2">
                          <span className="w-1.5 h-1.5 bg-[#16325B] shrink-0" aria-hidden="true" />
                          <span>{term}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* CTAs */}
                <div className="pt-6 border-t border-[#111318]/10 flex flex-col sm:flex-row gap-3">
                  <button
                    type="button"
                    onClick={() => onProceedToBooking(vehicle)}
                    className="flex-1 min-h-[48px] inline-flex items-center justify-center gap-2 px-6 py-3 text-xs font-medium tracking-[0.14em] uppercase bg-[#16325B] text-[#F5F6F8] hover:bg-[#1F447A] transition-colors whitespace-nowrap cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#16325B]"
                  >
                    <span>Reserve This Vehicle</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </button>

                  <a
                    href={directWhatsAppUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 min-h-[48px] inline-flex items-center justify-center gap-2 px-6 py-3 text-xs font-medium tracking-[0.14em] uppercase border border-[#111318]/25 text-[#111318] hover:border-[#16325B] hover:text-[#16325B] transition-colors whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#16325B]"
                  >
                    <MessageCircle className="w-4 h-4 text-[#16325B]" />
                    <span>WhatsApp Inquiry</span>
                  </a>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}

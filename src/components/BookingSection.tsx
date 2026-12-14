import { useEffect, useMemo, useState, type FormEvent } from 'react';
import { Check, Copy, MessageCircle } from 'lucide-react';
import { buildWhatsAppUrl, SITE_CONFIG } from '../config/site';
import { FLEET_VEHICLES } from '../data/fleet';
import VehicleVisual from './VehicleVisual';

interface BookingSectionProps {
  selectedVehicleId: string;
  onVehicleChange: (vehicleId: string) => void;
}

interface FormErrors {
  vehicleId?: string;
  pickupDate?: string;
  returnDate?: string;
  pickupLocation?: string;
  phone?: string;
}

function formatDateInput(offsetDays: number): string {
  const date = new Date();
  date.setDate(date.getDate() + offsetDays);
  return date.toISOString().split('T')[0];
}

export default function BookingSection({
  selectedVehicleId,
  onVehicleChange,
}: BookingSectionProps) {
  const [pickupDate, setPickupDate] = useState<string>(() => formatDateInput(1));
  const [returnDate, setReturnDate] = useState<string>(() => formatDateInput(4));
  const [pickupLocation, setPickupLocation] = useState<string>(SITE_CONFIG.pickupLocations[0]);
  const [customerName, setCustomerName] = useState<string>('');
  const [customerPhone, setCustomerPhone] = useState<string>('');
  const [errors, setErrors] = useState<FormErrors>({});
  const [generatedMessage, setGeneratedMessage] = useState<string | null>(null);
  const [copied, setCopied] = useState<boolean>(false);

  const selectedVehicle = useMemo(
    () => FLEET_VEHICLES.find((v) => v.id === selectedVehicleId) ?? FLEET_VEHICLES[0],
    [selectedVehicleId]
  );

  // Clear stale inquiry when parameters change so user sees updated summary first
  useEffect(() => {
    setGeneratedMessage(null);
    setCopied(false);
  }, [selectedVehicleId, pickupDate, returnDate, pickupLocation]);

  const rentalDays = useMemo(() => {
    if (!pickupDate || !returnDate) return 0;
    const start = new Date(`${pickupDate}T00:00:00`);
    const end = new Date(`${returnDate}T00:00:00`);
    const diffMs = end.getTime() - start.getTime();
    const diffDays = Math.round(diffMs / (1000 * 60 * 60 * 24));
    return diffDays > 0 ? diffDays : 0;
  }, [pickupDate, returnDate]);

  const estimatedTotalMad = rentalDays * selectedVehicle.dailyPriceMad;

  const validate = (): boolean => {
    const nextErrors: FormErrors = {};
    const todayStr = formatDateInput(0);

    if (!selectedVehicle) {
      nextErrors.vehicleId = 'Please select a vehicle from the collection.';
    }
    if (!pickupDate) {
      nextErrors.pickupDate = 'Please choose a pickup date.';
    } else if (pickupDate < todayStr) {
      nextErrors.pickupDate = 'Pickup date cannot be in the past.';
    }

    if (!returnDate) {
      nextErrors.returnDate = 'Please choose a return date.';
    } else if (pickupDate && returnDate <= pickupDate) {
      nextErrors.returnDate = 'Return date must be at least one day after pickup.';
    }

    if (!pickupLocation) {
      nextErrors.pickupLocation = 'Please select a handover location.';
    }

    if (customerPhone.trim().length > 0) {
      const digits = customerPhone.replace(/\D/g, '');
      if (digits.length < 7) {
        nextErrors.phone = 'Please enter a valid contact number (minimum 7 digits) or leave blank.';
      }
    }

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!validate()) {
      setGeneratedMessage(null);
      return;
    }

    const lines = [
      `Hello ${SITE_CONFIG.brandName} Concierge,`,
      ``,
      `I would like to request availability for the following illustrative reservation:`,
      `• Vehicle: ${selectedVehicle.brand} ${selectedVehicle.model} (${selectedVehicle.year})`,
      `• Pickup Date: ${pickupDate}`,
      `• Return Date: ${returnDate} (${rentalDays} ${rentalDays === 1 ? 'day' : 'days'})`,
      `• Handover Location: ${pickupLocation}`,
      `• Illustrative Estimate: ${estimatedTotalMad.toLocaleString('en-US')} MAD (${selectedVehicle.dailyPriceMad.toLocaleString('en-US')} MAD/day)`,
    ];

    if (customerName.trim()) {
      lines.push(`• Guest Name: ${customerName.trim()}`);
    }
    if (customerPhone.trim()) {
      lines.push(`• Phone: ${customerPhone.trim()}`);
    }

    lines.push(``, `Please confirm availability and next handover steps.`);
    setGeneratedMessage(lines.join('\n'));
  };

  const handleCopy = async () => {
    if (!generatedMessage) return;
    try {
      await navigator.clipboard.writeText(generatedMessage);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section
      id="booking"
      className="relative py-20 sm:py-28 bg-[#EBEDF2] border-t border-[#111318]/10"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="max-w-2xl space-y-3 mb-12">
          <p className="text-xs tracking-[0.22em] uppercase text-[#16325B] font-semibold">
            Concierge Inquiry
          </p>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-normal text-[#111318]">
            Prepare Your Reservation Brief
          </h2>
          <p className="text-sm sm:text-base text-[#555B66] leading-relaxed">
            Configure your preferred model, dates, and handover city to generate a formatted
            WhatsApp concierge message. No payment or account is required.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
          {/* Interactive Form */}
          <form
            onSubmit={handleSubmit}
            noValidate
            className="lg:col-span-7 bg-[#FFFFFF] border border-[#111318]/10 p-6 sm:p-8 flex flex-col justify-between space-y-6"
          >
            <div className="space-y-6">
              {/* Vehicle Select */}
              <div>
                <label
                  htmlFor="booking-vehicle"
                  className="block text-xs uppercase tracking-[0.16em] text-[#555B66] font-medium mb-2"
                >
                  Select Vehicle
                </label>
                <select
                  id="booking-vehicle"
                  value={selectedVehicle.id}
                  onChange={(e) => onVehicleChange(e.target.value)}
                  className="w-full min-h-[48px] px-4 py-3 bg-[#F5F6F8] border border-[#111318]/15 text-sm text-[#111318] focus:outline-none focus:border-[#16325B] transition-colors"
                >
                  {FLEET_VEHICLES.map((v) => (
                    <option key={v.id} value={v.id}>
                      {v.brand} {v.model} — {v.dailyPriceMad.toLocaleString('en-US')} MAD / day
                    </option>
                  ))}
                </select>
                {errors.vehicleId && (
                  <p role="alert" className="mt-1.5 text-xs text-rose-700 font-medium">
                    {errors.vehicleId}
                  </p>
                )}
              </div>

              {/* Dates */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label
                    htmlFor="booking-pickup-date"
                    className="block text-xs uppercase tracking-[0.16em] text-[#555B66] font-medium mb-2"
                  >
                    Pickup Date
                  </label>
                  <input
                    id="booking-pickup-date"
                    type="date"
                    min={formatDateInput(0)}
                    value={pickupDate}
                    onChange={(e) => {
                      setPickupDate(e.target.value);
                      setErrors((prev) => ({ ...prev, pickupDate: undefined }));
                    }}
                    className="w-full min-h-[48px] px-4 py-3 bg-[#F5F6F8] border border-[#111318]/15 text-sm text-[#111318] tabular-nums focus:outline-none focus:border-[#16325B] transition-colors"
                  />
                  {errors.pickupDate && (
                    <p role="alert" className="mt-1.5 text-xs text-rose-700 font-medium">
                      {errors.pickupDate}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="booking-return-date"
                    className="block text-xs uppercase tracking-[0.16em] text-[#555B66] font-medium mb-2"
                  >
                    Return Date
                  </label>
                  <input
                    id="booking-return-date"
                    type="date"
                    min={pickupDate || formatDateInput(1)}
                    value={returnDate}
                    onChange={(e) => {
                      setReturnDate(e.target.value);
                      setErrors((prev) => ({ ...prev, returnDate: undefined }));
                    }}
                    className="w-full min-h-[48px] px-4 py-3 bg-[#F5F6F8] border border-[#111318]/15 text-sm text-[#111318] tabular-nums focus:outline-none focus:border-[#16325B] transition-colors"
                  />
                  {errors.returnDate && (
                    <p role="alert" className="mt-1.5 text-xs text-rose-700 font-medium">
                      {errors.returnDate}
                    </p>
                  )}
                </div>
              </div>

              {/* Location */}
              <div>
                <label
                  htmlFor="booking-location"
                  className="block text-xs uppercase tracking-[0.16em] text-[#555B66] font-medium mb-2"
                >
                  Pickup Location
                </label>
                <select
                  id="booking-location"
                  value={pickupLocation}
                  onChange={(e) => setPickupLocation(e.target.value)}
                  className="w-full min-h-[48px] px-4 py-3 bg-[#F5F6F8] border border-[#111318]/15 text-sm text-[#111318] focus:outline-none focus:border-[#16325B] transition-colors"
                >
                  {SITE_CONFIG.pickupLocations.map((loc) => (
                    <option key={loc} value={loc}>
                      {loc}
                    </option>
                  ))}
                </select>
                {errors.pickupLocation && (
                  <p role="alert" className="mt-1.5 text-xs text-rose-700 font-medium">
                    {errors.pickupLocation}
                  </p>
                )}
              </div>

              {/* Optional Name & Phone */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label
                    htmlFor="booking-name"
                    className="block text-xs uppercase tracking-[0.16em] text-[#555B66] font-medium mb-2"
                  >
                    Your Name <span className="normal-case text-[#555B66]/70">(Optional)</span>
                  </label>
                  <input
                    id="booking-name"
                    type="text"
                    placeholder="e.g. Karim Bennani"
                    value={customerName}
                    onChange={(e) => setCustomerName(e.target.value)}
                    className="w-full min-h-[48px] px-4 py-3 bg-[#F5F6F8] border border-[#111318]/15 text-sm text-[#111318] placeholder:text-[#555B66]/55 focus:outline-none focus:border-[#16325B] transition-colors"
                  />
                </div>

                <div>
                  <label
                    htmlFor="booking-phone"
                    className="block text-xs uppercase tracking-[0.16em] text-[#555B66] font-medium mb-2"
                  >
                    Phone / WhatsApp <span className="normal-case text-[#555B66]/70">(Optional)</span>
                  </label>
                  <input
                    id="booking-phone"
                    type="tel"
                    placeholder="e.g. +212 600 000 000"
                    value={customerPhone}
                    onChange={(e) => {
                      setCustomerPhone(e.target.value);
                      setErrors((prev) => ({ ...prev, phone: undefined }));
                    }}
                    className="w-full min-h-[48px] px-4 py-3 bg-[#F5F6F8] border border-[#111318]/15 text-sm text-[#111318] placeholder:text-[#555B66]/55 focus:outline-none focus:border-[#16325B] transition-colors"
                  />
                  {errors.phone && (
                    <p role="alert" className="mt-1.5 text-xs text-rose-700 font-medium">
                      {errors.phone}
                    </p>
                  )}
                </div>
              </div>
            </div>

            <div className="pt-4 border-t border-[#111318]/10 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <p className="text-xs text-[#555B66]">
                Generates a structured WhatsApp inquiry using demo concierge routing.
              </p>
              <button
                type="submit"
                className="min-h-[48px] px-7 py-3.5 text-xs font-medium tracking-[0.14em] uppercase bg-[#16325B] text-[#F5F6F8] hover:bg-[#1F447A] transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#16325B]"
              >
                Generate WhatsApp Inquiry
              </button>
            </div>
          </form>

          {/* Live Summary & Output Panel */}
          <div className="lg:col-span-5 bg-[#FFFFFF] border border-[#111318]/10 flex flex-col justify-between">
            <div>
              <div className="aspect-[16/10] w-full border-b border-[#111318]/10">
                <VehicleVisual vehicle={selectedVehicle} />
              </div>

              <div className="p-6 sm:p-8 space-y-5">
                <div>
                  <p className="text-[11px] uppercase tracking-[0.16em] text-[#16325B] font-semibold">
                    {selectedVehicle.category}
                  </p>
                  <h3 className="font-display text-2xl sm:text-3xl text-[#111318] mt-1">
                    {selectedVehicle.brand} {selectedVehicle.model}
                  </h3>
                </div>

                <dl className="space-y-3 text-sm border-t border-[#111318]/10 pt-4">
                  <div className="flex items-center justify-between gap-4">
                    <dt className="text-[#555B66]">Illustrative Daily Rate</dt>
                    <dd className="text-[#111318] font-medium tabular-nums">
                      {selectedVehicle.dailyPriceMad.toLocaleString('en-US')} MAD
                    </dd>
                  </div>
                  <div className="flex items-center justify-between gap-4">
                    <dt className="text-[#555B66]">Duration</dt>
                    <dd className="text-[#111318] font-medium tabular-nums">
                      {rentalDays > 0
                        ? `${rentalDays} ${rentalDays === 1 ? 'Day' : 'Days'}`
                        : 'Select valid dates'}
                    </dd>
                  </div>
                  <div className="flex items-baseline justify-between gap-4 pt-3 border-t border-[#111318]/10">
                    <dt className="text-xs uppercase tracking-[0.14em] text-[#555B66]">
                      Estimated Total (Demo)
                    </dt>
                    <dd className="text-xl font-semibold text-[#16325B] tabular-nums">
                      {rentalDays > 0
                        ? `${estimatedTotalMad.toLocaleString('en-US')} MAD`
                        : '—'}
                    </dd>
                  </div>
                </dl>

                {generatedMessage && (
                  <div className="pt-4 border-t border-[#111318]/10 space-y-4">
                    <div className="flex items-center justify-between">
                      <p className="text-xs uppercase tracking-[0.16em] text-[#16325B] font-semibold">
                        Inquiry Ready
                      </p>
                      <button
                        type="button"
                        onClick={handleCopy}
                        className="inline-flex items-center gap-1.5 text-xs text-[#555B66] hover:text-[#111318] transition-colors cursor-pointer"
                      >
                        {copied ? (
                          <>
                            <Check className="w-3.5 h-3.5 text-[#16325B]" />
                            <span>Copied</span>
                          </>
                        ) : (
                          <>
                            <Copy className="w-3.5 h-3.5" />
                            <span>Copy text</span>
                          </>
                        )}
                      </button>
                    </div>

                    <pre className="p-4 bg-[#0D1117] border border-[#111318]/15 text-xs font-mono text-[#F5F6F8]/90 whitespace-pre-wrap leading-relaxed">
                      {generatedMessage}
                    </pre>

                    <a
                      href={buildWhatsAppUrl(generatedMessage)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full min-h-[48px] inline-flex items-center justify-center gap-2.5 px-6 py-3.5 text-xs font-medium tracking-[0.14em] uppercase bg-[#16325B] text-[#F5F6F8] hover:bg-[#1F447A] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#16325B]"
                    >
                      <MessageCircle className="w-4 h-4" />
                      <span>Open in WhatsApp</span>
                    </a>
                  </div>
                )}
              </div>
            </div>

            <div className="px-6 py-4 bg-[#F5F6F8] border-t border-[#111318]/10 text-[11px] text-[#555B66] leading-relaxed">
              Tariffs are illustrative demonstration estimates. Final terms are confirmed directly
              with your concierge.
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

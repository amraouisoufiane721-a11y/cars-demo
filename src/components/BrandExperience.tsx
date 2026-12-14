import { ArrowUpRight } from 'lucide-react';
import { motion } from 'motion/react';
import { EXPERIENCE_IMAGE, EXPERIENCE_PILLARS } from '../data/fleet';

interface BrandExperienceProps {
  onBookClick: () => void;
}

export default function BrandExperience({ onBookClick }: BrandExperienceProps) {
  return (
    <>
      {/* F. Brand Experience */}
      <section
        id="experience"
        className="relative py-20 sm:py-28 bg-[#FFFFFF] border-t border-[#111318]/10"
      >
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
            {/* Editorial Real Interior Photography */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
              className="lg:col-span-6 relative min-h-[340px] sm:min-h-[440px] lg:min-h-full overflow-hidden border border-[#111318]/10 bg-[#EBEDF2]"
            >
              <img
                src={EXPERIENCE_IMAGE}
                alt="Mercedes-Benz S-Class quilted leather interior cabin and panoramic glass roof"
                referrerPolicy="no-referrer"
                loading="lazy"
                decoding="async"
                className="w-full h-full lg:h-full object-cover object-center"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-[#0B0E14]/88 via-[#0B0E14]/15 to-transparent"
              />
              <div className="absolute bottom-6 left-6 right-6 flex items-end justify-between gap-4">
                <div>
                  <p className="text-[11px] font-mono uppercase tracking-[0.18em] text-[#9DB4D4]">
                    Cabin Craftsmanship
                  </p>
                  <p className="font-display text-2xl text-[#F5F6F8] mt-1">
                    Quiet Confidence Behind Every Wheel
                  </p>
                </div>
              </div>
            </motion.div>

            {/* Editorial Narrative */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.6, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
              className="lg:col-span-6 flex flex-col justify-between py-2 space-y-8"
            >
              <div className="space-y-6">
                <p className="text-xs tracking-[0.22em] uppercase text-[#16325B] font-semibold">
                  The LUXE DRIVE Experience
                </p>
                <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-normal leading-[1.1] text-[#111318]">
                  Designed Around Comfort, Freedom &amp; Unhurried Journeys.
                </h2>
                <div className="space-y-4 text-sm sm:text-base text-[#555B66] leading-relaxed max-w-xl">
                  <p>
                    True luxury mobility is measured in the absence of friction. From the tactile
                    calm of a hand-stitched cabin to an engine calibrated for effortless coastal
                    grand touring, every detail exists to serve the rhythm of your journey.
                  </p>
                  <p>
                    Whether arriving at a private residence, stepping off an international flight,
                    or crossing mountain passes at dawn, our vehicles are prepared to meet the
                    moment with understated authority.
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-6 pt-6 border-t border-[#111318]/10">
                <div>
                  <p className="font-display text-3xl sm:text-4xl text-[#111318] tabular-nums">
                    4 Cities
                  </p>
                  <p className="text-xs text-[#555B66] mt-1">
                    Casablanca, Marrakech, Rabat &amp; Tangier handovers
                  </p>
                </div>
                <div>
                  <p className="font-display text-3xl sm:text-4xl text-[#111318] tabular-nums">
                    Direct
                  </p>
                  <p className="text-xs text-[#555B66] mt-1">
                    Personal concierge preparation via WhatsApp
                  </p>
                </div>
              </div>

              <div>
                <button
                  type="button"
                  onClick={onBookClick}
                  className="inline-flex items-center gap-2.5 min-h-[48px] px-7 py-3.5 text-xs font-medium tracking-[0.14em] uppercase border border-[#16325B] text-[#16325B] hover:bg-[#16325B] hover:text-[#F5F6F8] transition-colors duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#16325B]"
                >
                  <span>Reserve Your Itinerary</span>
                  <ArrowUpRight className="w-4 h-4" />
                </button>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* G. Why Choose Us / About */}
      <section
        id="about"
        className="relative py-20 sm:py-28 bg-[#F5F6F8] border-t border-[#111318]/10"
      >
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-12 border-b border-[#111318]/10">
            <div className="space-y-3 max-w-2xl">
              <p className="text-xs tracking-[0.22em] uppercase text-[#16325B] font-semibold">
                Why Choose Us
              </p>
              <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-normal text-[#111318]">
                Five Pillars of Private Mobility
              </h2>
            </div>
            <p className="text-sm text-[#555B66] max-w-md leading-relaxed">
              Every touchpoint is structured for clarity, discretion, and mechanical readiness.
            </p>
          </div>

          <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-6">
            {EXPERIENCE_PILLARS.map((pillar, index) => {
              const spanClass = index < 2 ? 'lg:col-span-3' : 'lg:col-span-2';
              return (
                <motion.div
                  key={pillar.number}
                  initial={{ opacity: 0, y: 14 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.45, delay: index * 0.05, ease: [0.16, 1, 0.3, 1] }}
                  className={`${spanClass} bg-[#FFFFFF] border border-[#111318]/10 p-7 sm:p-8 flex flex-col justify-between space-y-6 hover:border-[#16325B]/40 transition-colors`}
                >
                  <div className="space-y-4">
                    <div className="flex items-center justify-between text-xs font-mono text-[#555B66]">
                      <span className="text-[#16325B] font-semibold">{pillar.number}.</span>
                      <span>{pillar.subtitle}</span>
                    </div>
                    <h3 className="font-display text-2xl sm:text-3xl font-normal text-[#111318]">
                      {pillar.title}
                    </h3>
                  </div>

                  <p className="text-sm text-[#555B66] leading-relaxed">{pillar.description}</p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}

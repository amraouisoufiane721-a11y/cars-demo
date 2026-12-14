import { useRef } from 'react';
import { ArrowDownRight, ArrowUpRight } from 'lucide-react';
import { motion, useScroll, useTransform } from 'motion/react';
import { HERO_IMAGE } from '../data/fleet';

interface HeroProps {
  onExploreFleet: () => void;
  onBookExperience: () => void;
}

export default function Hero({ onExploreFleet, onBookExperience }: HeroProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  });

  const imageY = useTransform(scrollYProgress, [0, 1], ['0%', '14%']);
  const imageScale = useTransform(scrollYProgress, [0, 1], [1.02, 1.08]);

  return (
    <section
      id="home"
      ref={sectionRef}
      className="relative min-h-[92vh] lg:min-h-screen flex items-end overflow-hidden bg-[#0B0E14] pt-24 pb-14 sm:pb-20"
    >
      {/* Real Automotive Photography with Parallax */}
      <motion.div
        style={{ y: imageY, scale: imageScale }}
        className="absolute inset-0 z-0 will-change-transform"
        aria-hidden="true"
      >
        <img
          src={HERO_IMAGE}
          alt="Porsche 911 Carrera photographed on a rainy evening boulevard"
          referrerPolicy="no-referrer"
          loading="eager"
          decoding="async"
          className="w-full h-full object-cover object-center opacity-88"
        />
      </motion.div>

      {/* Measured Editorial Scrims for Contrast */}
      <div
        aria-hidden="true"
        className="absolute inset-0 z-10 bg-gradient-to-t from-[#0B0E14] via-[#0B0E14]/50 to-[#0B0E14]/65"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 z-10 bg-gradient-to-r from-[#0B0E14]/92 via-[#0B0E14]/40 to-transparent"
      />

      {/* Editorial Foreground Content */}
      <div className="relative z-20 mx-auto w-full max-w-7xl px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-end">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-8 space-y-6"
          >
            <p className="text-xs sm:text-sm tracking-[0.22em] uppercase text-[#9DB4D4] font-medium">
              Curated Automotive Concierge · Casablanca &amp; Marrakech
            </p>

            <h1 className="font-display text-[clamp(2.65rem,5.4vw,4.9rem)] leading-[1.03] font-normal tracking-[-0.015em] text-[#F5F6F8] max-w-3xl">
              Sculpted Performance,
              <span className="block italic text-[#C7D6EA]">Privately Delivered.</span>
            </h1>

            <p className="max-w-xl text-sm sm:text-base text-[#F5F6F8]/82 leading-relaxed">
              An illustrative collection of flagship grand tourers, executive sedans, and
              commanding SUVs tailored for unhurried arrivals and direct concierge booking.
            </p>

            <div className="flex flex-wrap items-center gap-4 pt-2">
              <button
                type="button"
                onClick={onExploreFleet}
                className="inline-flex items-center justify-center gap-2.5 min-h-[48px] px-7 py-3.5 text-xs font-medium tracking-[0.14em] uppercase bg-[#F5F6F8] text-[#111318] hover:bg-[#DCE4F0] transition-colors duration-200 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F5F6F8]"
              >
                <span>Explore Our Fleet</span>
                <ArrowDownRight className="w-4 h-4" />
              </button>

              <button
                type="button"
                onClick={onBookExperience}
                className="inline-flex items-center justify-center gap-2.5 min-h-[48px] px-7 py-3.5 text-xs font-medium tracking-[0.14em] uppercase border border-[#F5F6F8]/35 bg-[#16325B]/75 text-[#F5F6F8] hover:bg-[#1F447A] hover:border-[#9DB4D4] transition-colors duration-200 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#9DB4D4]"
              >
                <span>Book Your Experience</span>
                <ArrowUpRight className="w-4 h-4" />
              </button>
            </div>
          </motion.div>

          {/* Editorial Scroll Indicator & Quiet Context */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.25 }}
            className="lg:col-span-4 flex flex-col lg:items-end justify-end gap-5 border-t border-[#F5F6F8]/15 lg:border-t-0 pt-6 lg:pt-0"
          >
            <div className="lg:text-right space-y-1.5">
              <p className="text-xs uppercase tracking-[0.18em] text-[#9DB4D4]">
                Illustrative Collection
              </p>
              <p className="text-sm text-[#F5F6F8]/88 tabular-nums">
                8 Signature Models · From 720 MAD / Day
              </p>
            </div>

            <a
              href="#fleet"
              className="inline-flex items-center gap-3 text-xs tracking-[0.2em] uppercase text-[#C7D6EA]/85 hover:text-[#F5F6F8] transition-colors w-fit"
            >
              <span>Scroll to Collection</span>
              <span className="relative block w-8 h-[1px] bg-[#F5F6F8]/25 overflow-hidden">
                <motion.span
                  animate={{ x: ['-100%', '100%'] }}
                  transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
                  className="absolute inset-y-0 left-0 w-1/2 bg-[#9DB4D4]"
                />
              </span>
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

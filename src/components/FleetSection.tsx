import { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { motion } from 'motion/react';
import {
  FLEET_FILTERS,
  FLEET_VEHICLES,
  type FleetFilter,
  type Vehicle,
} from '../data/fleet';
import VehicleVisual from './VehicleVisual';

interface FleetSectionProps {
  onSelectVehicle: (vehicle: Vehicle) => void;
  onReserveVehicle: (vehicle: Vehicle) => void;
}

export default function FleetSection({
  onSelectVehicle,
  onReserveVehicle,
}: FleetSectionProps) {
  const [activeFilter, setActiveFilter] = useState<FleetFilter>('All');

  const filteredVehicles =
    activeFilter === 'All'
      ? FLEET_VEHICLES
      : FLEET_VEHICLES.filter((v) => v.category === activeFilter);

  return (
    <section
      id="fleet"
      className="relative py-20 sm:py-28 bg-[#F5F6F8] border-t border-[#111318]/10"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        {/* Section Header + Category Filters */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 pb-12 border-b border-[#111318]/10">
          <div className="space-y-4 max-w-2xl">
            <p className="text-xs tracking-[0.22em] uppercase text-[#16325B] font-semibold">
              The Collection
            </p>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-normal tracking-tight text-[#111318]">
              Curated Vehicles for Discerning Routes
            </h2>
            <p className="text-sm sm:text-base text-[#555B66] leading-relaxed">
              Every model and daily MAD tariff below is presented as an illustrative showcase of
              our curated fleet architecture. Select any vehicle to inspect full specifications.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Filter fleet by vehicle category"
            className="flex flex-wrap items-center gap-1.5 p-1 bg-[#EBEDF2] border border-[#111318]/10 w-fit"
          >
            {FLEET_FILTERS.map((filter) => {
              const isActive = activeFilter === filter;
              return (
                <button
                  key={filter}
                  role="tab"
                  type="button"
                  aria-selected={isActive}
                  onClick={() => setActiveFilter(filter)}
                  className={`min-h-[40px] px-3.5 py-2 text-xs font-medium tracking-wide transition-colors duration-200 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#16325B] ${
                    isActive
                      ? 'bg-[#16325B] text-[#F5F6F8]'
                      : 'text-[#555B66] hover:text-[#111318]'
                  }`}
                >
                  {filter}
                </button>
              );
            })}
          </div>
        </div>

        {/* Fleet Grid */}
        <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {filteredVehicles.map((vehicle, idx) => (
            <motion.article
              key={vehicle.id}
              layout
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.45, delay: Math.min(idx * 0.04, 0.2), ease: [0.16, 1, 0.3, 1] }}
              className="group flex flex-col bg-[#FFFFFF] border border-[#111318]/10 hover:border-[#16325B]/45 transition-colors duration-300 shadow-[0_2px_12px_rgba(17,19,24,0.03)]"
            >
              {/* Uniform 4:3 Media Frame */}
              <button
                type="button"
                onClick={() => onSelectVehicle(vehicle)}
                aria-label={`Inspect details for ${vehicle.brand} ${vehicle.model}`}
                className="relative aspect-[4/3] w-full overflow-hidden text-left cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#16325B]"
              >
                <VehicleVisual vehicle={vehicle} priority={idx < 3} />
              </button>

              {/* Card Content */}
              <div className="flex flex-1 flex-col justify-between p-6 space-y-5">
                <div className="space-y-3">
                  {/* Quiet Category Kicker */}
                  <div className="flex items-center justify-between gap-3 text-xs text-[#555B66]">
                    <span className="uppercase tracking-[0.14em] text-[#16325B] font-medium">
                      {vehicle.category}
                    </span>
                    <span className="font-mono tabular-nums text-[#555B66]">{vehicle.year}</span>
                  </div>

                  {/* Brand & Model */}
                  <h3 className="font-display text-2xl font-medium text-[#111318] leading-snug">
                    {vehicle.brand} {vehicle.model}
                  </h3>

                  {/* Unboxed Metadata with Typographic Separators */}
                  <p className="text-xs text-[#555B66] flex flex-wrap items-center gap-x-2 gap-y-1">
                    <span>{vehicle.transmission}</span>
                    <span aria-hidden="true">·</span>
                    <span>{vehicle.fuelType}</span>
                    <span aria-hidden="true">·</span>
                    <span className="tabular-nums">{vehicle.passengers} Seats</span>
                  </p>

                  <p className="text-sm text-[#555B66] leading-relaxed line-clamp-2 pt-1">
                    {vehicle.summary}
                  </p>
                </div>

                {/* Price & Actions Baseline */}
                <div className="pt-5 border-t border-[#111318]/10 flex items-center justify-between gap-4">
                  <div>
                    <p className="text-[11px] uppercase tracking-[0.14em] text-[#555B66]">
                      Illustrative Rate
                    </p>
                    <p className="text-base font-semibold text-[#111318] tabular-nums">
                      {vehicle.dailyPriceMad.toLocaleString('en-US')}{' '}
                      <span className="text-xs font-medium text-[#16325B]">MAD / day</span>
                    </p>
                  </div>

                  <div className="flex items-center gap-2 shrink-0">
                    <button
                      type="button"
                      onClick={() => onSelectVehicle(vehicle)}
                      className="min-h-[40px] px-3.5 py-2 text-xs font-medium tracking-wide text-[#111318] border border-[#111318]/20 hover:border-[#16325B] hover:text-[#16325B] transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#16325B]"
                    >
                      View Details
                    </button>
                    <button
                      type="button"
                      onClick={() => onReserveVehicle(vehicle)}
                      aria-label={`Reserve ${vehicle.brand} ${vehicle.model}`}
                      className="min-h-[40px] w-10 inline-flex items-center justify-center bg-[#16325B] text-[#F5F6F8] hover:bg-[#1F447A] transition-colors shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#16325B]"
                    >
                      <ArrowUpRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}

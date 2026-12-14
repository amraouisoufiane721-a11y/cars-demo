import { useState } from 'react';
import type { Vehicle } from '../data/fleet';

interface VehicleVisualProps {
  vehicle: Vehicle;
  className?: string;
  priority?: boolean;
}

export default function VehicleVisual({
  vehicle,
  className = '',
  priority = false,
}: VehicleVisualProps) {
  const [imgError, setImgError] = useState(false);

  if (!imgError && vehicle.image) {
    return (
      <div className={`relative w-full h-full bg-[#EBEDF2] overflow-hidden ${className}`}>
        <img
          src={vehicle.image}
          alt={vehicle.imageAlt}
          referrerPolicy="no-referrer"
          loading={priority ? 'eager' : 'lazy'}
          decoding="async"
          onError={() => setImgError(true)}
          className="w-full h-full object-cover object-center transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.04]"
        />
        {/* Clean Gallery Edge Shading */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0B0E14]/25 via-transparent to-transparent"
        />
      </div>
    );
  }

  return (
    <div
      className={`relative w-full h-full bg-[#EBEDF2] border border-[#111318]/10 flex flex-col items-center justify-center p-6 text-center ${className}`}
    >
      <p className="text-xs uppercase tracking-[0.18em] text-[#16325B]">
        Photography Placeholder · {vehicle.brand}
      </p>
      <p className="font-display text-2xl text-[#111318] mt-1">{vehicle.model}</p>
      <p className="text-xs text-[#555B66] mt-1">{vehicle.generation}</p>
    </div>
  );
}

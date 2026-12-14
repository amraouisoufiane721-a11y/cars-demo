import { useState } from 'react';
import { MotionConfig } from 'motion/react';
import BookingSection from './components/BookingSection';
import BrandExperience from './components/BrandExperience';
import ContactFooter from './components/ContactFooter';
import FleetSection from './components/FleetSection';
import Hero from './components/Hero';
import Navbar from './components/Navbar';
import CinematicDepthShowcase from './components/CinematicDepthShowcase';
import VehicleDetailModal from './components/VehicleDetailModal';
import { FLEET_VEHICLES, type Vehicle } from './data/fleet';

export default function App() {
  const [detailVehicle, setDetailVehicle] = useState<Vehicle | null>(null);
  const [bookingVehicleId, setBookingVehicleId] = useState<string>(FLEET_VEHICLES[0].id);

  const scrollToElement = (selector: string) => {
    const el = document.querySelector(selector);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleReserveVehicle = (vehicle: Vehicle) => {
    setBookingVehicleId(vehicle.id);
    setDetailVehicle(null);
    scrollToElement('#booking');
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[#F5F6F8] text-[#111318]">
        <Navbar onBookClick={() => scrollToElement('#booking')} />

        <main>
          <Hero
            onExploreFleet={() => scrollToElement('#fleet')}
            onBookExperience={() => scrollToElement('#booking')}
          />

          <FleetSection
            onSelectVehicle={(vehicle) => setDetailVehicle(vehicle)}
            onReserveVehicle={handleReserveVehicle}
          />

          <CinematicDepthShowcase />

          <BrandExperience onBookClick={() => scrollToElement('#booking')} />

          <BookingSection
            selectedVehicleId={bookingVehicleId}
            onVehicleChange={(id) => setBookingVehicleId(id)}
          />
        </main>

        <ContactFooter onBookClick={() => scrollToElement('#booking')} />

        <VehicleDetailModal
          vehicle={detailVehicle}
          onClose={() => setDetailVehicle(null)}
          onProceedToBooking={handleReserveVehicle}
        />
      </div>
    </MotionConfig>
  );
}

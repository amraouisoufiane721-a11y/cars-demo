import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { SITE_CONFIG } from '../config/site';

interface NavbarProps {
  onBookClick: () => void;
}

const NAV_ITEMS = [
  { label: 'Home', href: '#home' },
  { label: 'Our Fleet', href: '#fleet' },
  { label: 'Experience', href: '#experience' },
  { label: 'About', href: '#about' },
  { label: 'Contact', href: '#contact' },
];

export default function Navbar({ onBookClick }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 36);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const handleLinkClick = () => {
    setMobileOpen(false);
  };

  const handleMobileBook = () => {
    setMobileOpen(false);
    onBookClick();
  };

  return (
    <>
      <header
        className={`fixed top-0 inset-x-0 z-40 transition-colors duration-300 ${
          scrolled
            ? 'bg-[#F5F6F8]/95 backdrop-blur-md border-b border-[#111318]/10'
            : 'bg-gradient-to-b from-[#0B0E14]/80 to-transparent border-b border-transparent'
        }`}
      >
        <div className="mx-auto max-w-7xl px-5 sm:px-8 h-16 md:h-20 flex items-center justify-between gap-8">
          {/* Zone 1: Brand Wordmark */}
          <a
            href="#home"
            className={`font-display text-xl md:text-2xl font-medium tracking-[0.18em] whitespace-nowrap shrink-0 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#16325B] ${
              scrolled ? 'text-[#111318]' : 'text-[#F5F6F8]'
            }`}
          >
            {SITE_CONFIG.brandName}
          </a>

          {/* Zone 2: Primary Nav Links */}
          <nav
            aria-label="Primary navigation"
            className={`hidden lg:flex items-center gap-8 text-sm font-normal tracking-wide ${
              scrolled ? 'text-[#555B66]' : 'text-[#F5F6F8]/80'
            }`}
          >
            {NAV_ITEMS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className={`relative py-1 whitespace-nowrap shrink-0 transition-colors duration-200 after:content-[''] after:absolute after:left-0 after:bottom-0 after:h-[1px] after:w-0 hover:after:w-full after:transition-all after:duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#16325B] ${
                  scrolled
                    ? 'hover:text-[#111318] after:bg-[#16325B]'
                    : 'hover:text-[#F5F6F8] after:bg-[#9DB4D4]'
                }`}
              >
                {item.label}
              </a>
            ))}
          </nav>

          {/* Zone 3: Single Primary Action + Mobile Trigger */}
          <div className="flex items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={onBookClick}
              className={`hidden sm:inline-flex items-center justify-center px-5 py-2.5 text-xs font-medium tracking-[0.12em] uppercase transition-colors duration-200 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 ${
                scrolled
                  ? 'bg-[#16325B] text-[#F5F6F8] hover:bg-[#1F447A] focus-visible:ring-[#16325B]'
                  : 'bg-[#F5F6F8] text-[#111318] hover:bg-[#DCE4F0] focus-visible:ring-[#F5F6F8]'
              }`}
            >
              Reserve Now
            </button>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-expanded={mobileOpen}
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              className={`lg:hidden inline-flex items-center justify-center w-11 h-11 border transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#16325B] ${
                scrolled
                  ? 'text-[#111318] border-[#111318]/15 bg-[#FFFFFF]/80 hover:border-[#16325B]'
                  : 'text-[#F5F6F8] border-[#F5F6F8]/20 bg-[#0B0E14]/65 hover:border-[#9DB4D4]'
              }`}
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="fixed inset-x-0 top-16 bottom-0 z-30 bg-[#F5F6F8]/98 backdrop-blur-lg border-t border-[#111318]/10 lg:hidden flex flex-col justify-between px-6 py-8 overflow-y-auto"
          >
            <nav aria-label="Mobile navigation" className="flex flex-col divide-y divide-[#111318]/10">
              {NAV_ITEMS.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={handleLinkClick}
                  className="py-4 min-h-[48px] flex items-center justify-between font-display text-2xl tracking-wide text-[#111318] hover:text-[#16325B] transition-colors"
                >
                  <span>{item.label}</span>
                  <span className="text-xs font-sans tracking-widest uppercase text-[#555B66]">→</span>
                </a>
              ))}
            </nav>

            <div className="pt-8 space-y-4">
              <button
                type="button"
                onClick={handleMobileBook}
                className="w-full min-h-[48px] px-6 py-3.5 text-xs font-medium tracking-[0.14em] uppercase bg-[#16325B] text-[#F5F6F8] hover:bg-[#1F447A] transition-colors cursor-pointer"
              >
                Book Your Experience
              </button>
              <p className="text-xs text-[#555B66] leading-relaxed">
                {SITE_CONFIG.showroomAddressLine2} · {SITE_CONFIG.conciergeHours}
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

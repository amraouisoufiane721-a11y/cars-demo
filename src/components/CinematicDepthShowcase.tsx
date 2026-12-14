import { useState, type MouseEvent } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'motion/react';
import { ATELIER_IMAGE, EXPERIENCE_IMAGE, HERO_IMAGE } from '../data/fleet';

interface StudyView {
  id: string;
  label: string;
  title: string;
  caption: string;
  image: string;
  alt: string;
}

const PHOTO_STUDIES: StudyView[] = [
  {
    id: 'flagship',
    label: 'Flagship Presence',
    title: 'Mercedes-Benz S-Class (W223)',
    caption: 'Long-wheelbase obsidian finish engineered for serene executive arrivals.',
    image: ATELIER_IMAGE,
    alt: 'Mercedes-Benz S-Class W223 exterior profile in obsidian black',
  },
  {
    id: 'grand-tourer',
    label: 'Evening Grand Touring',
    title: 'Porsche 911 Carrera',
    caption: 'Iconic rear-engine poise captured under wet twilight city illumination.',
    image: HERO_IMAGE,
    alt: 'Porsche 911 Carrera rear stance in twilight city rain',
  },
  {
    id: 'sanctuary',
    label: 'Cabin Architecture',
    title: 'Hand-Stitched Sanctuary',
    caption: 'Quilted saddle leather, ambient lighting, and panoramic glass composure.',
    image: EXPERIENCE_IMAGE,
    alt: 'Mercedes-Benz S-Class quilted leather interior and panoramic roof',
  },
];

type GradeMode = 'twilight' | 'editorial' | 'monochrome';

export default function CinematicDepthShowcase() {
  const [activeStudyId, setActiveStudyId] = useState<string>('flagship');
  const [gradeMode, setGradeMode] = useState<GradeMode>('twilight');

  const pointerX = useMotionValue(0);
  const pointerY = useMotionValue(0);

  const smoothX = useSpring(pointerX, { stiffness: 120, damping: 20 });
  const smoothY = useSpring(pointerY, { stiffness: 120, damping: 20 });

  const rotateY = useTransform(smoothX, [-0.5, 0.5], [-4.5, 4.5]);
  const rotateX = useTransform(smoothY, [-0.5, 0.5], [3.5, -3.5]);
  const layerShiftX = useTransform(smoothX, [-0.5, 0.5], ['-1.5%', '1.5%']);
  const layerShiftY = useTransform(smoothY, [-0.5, 0.5], ['-1.5%', '1.5%']);
  const lightX = useTransform(smoothX, [-0.5, 0.5], ['20%', '80%']);
  const lightY = useTransform(smoothY, [-0.5, 0.5], ['20%', '80%']);

  const activeStudy =
    PHOTO_STUDIES.find((s) => s.id === activeStudyId) ?? PHOTO_STUDIES[0];

  const handleMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    pointerX.set(nx);
    pointerY.set(ny);
  };

  const handleMouseLeave = () => {
    pointerX.set(0);
    pointerY.set(0);
  };

  const filterClass =
    gradeMode === 'monochrome'
      ? 'grayscale contrast-125 brightness-95'
      : gradeMode === 'twilight'
      ? 'contrast-105 saturate-90 brightness-95'
      : 'contrast-100 saturate-100 brightness-100';

  return (
    <section
      id="atelier"
      className="relative py-20 sm:py-28 bg-[#EBEDF2] border-t border-[#111318]/10"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div className="space-y-3 max-w-2xl">
            <p className="text-xs tracking-[0.22em] uppercase text-[#16325B] font-semibold">
              Photographic Atelier
            </p>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-normal text-[#111318]">
              Cinematic Depth &amp; Atmosphere Study
            </h2>
          </div>
          <p className="text-sm text-[#555B66] max-w-md leading-relaxed">
            Move across the frame to shift perspective depth and lighting reflections across real
            automotive photography.
          </p>
        </div>

        {/* Interactive Perspective & Layered Parallax Frame */}
        <div
          onMouseMove={handleMouseMove}
          onMouseLeave={handleMouseLeave}
          style={{ perspective: '1200px' }}
          className="relative w-full h-[460px] sm:h-[540px] lg:h-[600px] bg-[#0B0E14] border border-[#111318]/15 overflow-hidden shadow-[0_12px_40px_rgba(17,19,24,0.12)]"
        >
          <motion.div
            style={{ rotateX, rotateY }}
            className="relative w-full h-full will-change-transform"
          >
            {/* Background Photographic Depth Layer */}
            <motion.div
              style={{ x: layerShiftX, y: layerShiftY, scale: 1.06 }}
              className="absolute inset-0 will-change-transform"
            >
              <img
                key={activeStudy.id}
                src={activeStudy.image}
                alt={activeStudy.alt}
                referrerPolicy="no-referrer"
                loading="lazy"
                decoding="async"
                className={`w-full h-full object-cover object-center transition-all duration-500 ${filterClass}`}
              />
            </motion.div>

            {/* Dynamic Specular Light Sweep Layer */}
            <motion.div
              aria-hidden="true"
              style={{
                background: useTransform(
                  [lightX, lightY],
                  ([x, y]) =>
                    `radial-gradient(circle 420px at ${x} ${y}, rgba(157,180,212,0.18), transparent 70%)`
                ),
              }}
              className="pointer-events-none absolute inset-0"
            />

            {/* Measured Architectural Framing Scrim */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0B0E14]/90 via-[#0B0E14]/20 to-[#0B0E14]/50"
            />
          </motion.div>

          {/* Top-Left Study Title */}
          <div className="pointer-events-none absolute top-5 left-5 sm:top-7 sm:left-7 z-10 max-w-md">
            <p className="text-[11px] font-mono uppercase tracking-[0.18em] text-[#9DB4D4]">
              {activeStudy.label}
            </p>
            <h3 className="font-display text-2xl sm:text-3xl text-[#F5F6F8] mt-1">
              {activeStudy.title}
            </h3>
            <p className="text-xs sm:text-sm text-[#F5F6F8]/80 mt-1.5 leading-relaxed">
              {activeStudy.caption}
            </p>
          </div>

          {/* Bottom Control Dock */}
          <div className="absolute bottom-5 inset-x-5 sm:inset-x-7 z-20 flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-[#0D1117]/92 border border-[#F5F6F8]/15 px-4 py-3 sm:px-5">
            <div className="flex flex-wrap items-center gap-2">
              {PHOTO_STUDIES.map((study) => {
                const active = study.id === activeStudyId;
                return (
                  <button
                    key={study.id}
                    type="button"
                    onClick={() => setActiveStudyId(study.id)}
                    className={`px-3 py-1.5 text-xs font-medium tracking-wide transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#9DB4D4] ${
                      active
                        ? 'bg-[#F5F6F8] text-[#111318]'
                        : 'text-[#C7D6EA]/80 hover:text-[#F5F6F8] border border-[#F5F6F8]/15'
                    }`}
                  >
                    {study.label}
                  </button>
                );
              })}
            </div>

            <div className="flex items-center gap-1.5 border border-[#F5F6F8]/15 p-0.5 bg-[#090B10] w-fit">
              {(['twilight', 'editorial', 'monochrome'] as GradeMode[]).map((mode) => (
                <button
                  key={mode}
                  type="button"
                  onClick={() => setGradeMode(mode)}
                  className={`px-2.5 py-1 text-[11px] uppercase tracking-wider transition-colors cursor-pointer ${
                    gradeMode === mode
                      ? 'bg-[#16325B] text-[#F5F6F8]'
                      : 'text-[#9DB4D4]/80 hover:text-[#F5F6F8]'
                  }`}
                >
                  {mode}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

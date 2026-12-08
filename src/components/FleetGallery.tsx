import { useState } from 'react';
import { ChevronLeft, ChevronRight, Sparkles, ShieldCheck, Armchair } from 'lucide-react';

const FLEET_SLIDES = [
  {
    image: '/coastbus-bus-interior.jpg',
    title: 'Executive VIP Leather Recliners',
    description: 'Ultra-wide 2x1 leather recliners with 140° recline, individual armrests, and footrests for first-class comfort.',
  },
  {
    image: '/coastbus-interior-led.jpg',
    title: 'Ambient Mood Lighting & Climate Control',
    description: 'Soothing interior LED atmosphere with personalized AC vents and overhead reading lamps for peaceful night travel.',
  },
  {
    image: '/coastbus-interior-screens.jpg',
    title: 'Personal In-Seat Entertainment',
    description: 'High-definition seatback entertainment screens, high-speed Wi-Fi, and individual USB fast-charging ports.',
  },
  {
    image: '/fleet/coastbus-scania-front.jpeg',
    title: 'Modern Scania Coach Fleet',
    description: 'State-of-the-art European Scania coaches with advanced electronic stability control and smooth air suspension.',
  },
];

export default function FleetGallery() {
  const [currentIdx, setCurrentIdx] = useState(0);

  const prevSlide = () => {
    setCurrentIdx((prev) => (prev === 0 ? FLEET_SLIDES.length - 1 : prev - 1));
  };

  const nextSlide = () => {
    setCurrentIdx((prev) => (prev === FLEET_SLIDES.length - 1 ? 0 : prev + 1));
  };

  const slide = FLEET_SLIDES[currentIdx];

  return (
    <section className="px-3 py-4">
      {/* Section Header */}
      <div className="flex items-center gap-2 mb-1.5 px-1">
        <div className="w-6 h-6 rounded-md bg-[#c41e1e] flex items-center justify-center text-white shadow-2xs">
          <Armchair className="w-3.5 h-3.5" />
        </div>
        <h2 className="text-base font-extrabold text-gray-950 tracking-tight">Luxury on Wheels</h2>
      </div>
      <p className="text-[11px] text-gray-500 mb-3 px-1 leading-relaxed">
        Experience maximum comfort with our VIP leather recliners, onboard entertainment, and spacious legroom.
      </p>

      {/* Main Carousel Card */}
      <div className="relative rounded-2xl overflow-hidden bg-gray-950 shadow-md border border-gray-200/80 group">
        <div className="relative aspect-[16/10] w-full overflow-hidden">
          <img
            src={slide.image}
            alt={slide.title}
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
            loading="lazy"
          />
          {/* Subtle gradient overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-transparent" />

          {/* Navigation Arrows */}
          <button
            onClick={prevSlide}
            aria-label="Previous slide"
            className="absolute left-2.5 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-black/50 hover:bg-black/75 active:scale-95 text-white flex items-center justify-center backdrop-blur-xs transition-all shadow-md"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>
          <button
            onClick={nextSlide}
            aria-label="Next slide"
            className="absolute right-2.5 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-black/50 hover:bg-black/75 active:scale-95 text-white flex items-center justify-center backdrop-blur-xs transition-all shadow-md"
          >
            <ChevronRight className="w-4 h-4" />
          </button>

          {/* Indicators */}
          <div className="absolute top-2.5 right-3 flex items-center gap-1.5 bg-black/40 px-2 py-0.5 rounded-full backdrop-blur-xs">
            {FLEET_SLIDES.map((_, i) => (
              <button
                key={i}
                onClick={() => setCurrentIdx(i)}
                aria-label={`Go to slide ${i + 1}`}
                className={`w-1.5 h-1.5 rounded-full transition-all ${
                  i === currentIdx ? 'bg-amber-400 w-4' : 'bg-white/60 hover:bg-white'
                }`}
              />
            ))}
          </div>

          {/* Caption inside image */}
          <div className="absolute bottom-3 left-3 right-3 text-white">
            <div className="inline-flex items-center gap-1 bg-amber-500/90 text-black px-2 py-0.5 rounded-md text-[9px] font-black uppercase tracking-wider mb-1">
              <Sparkles className="w-2.5 h-2.5" />
              VIP Experience
            </div>
            <h3 className="text-sm font-extrabold leading-snug drop-shadow-sm">
              {slide.title}
            </h3>
            <p className="text-[10px] text-gray-200 mt-0.5 line-clamp-2 leading-relaxed">
              {slide.description}
            </p>
          </div>
        </div>
      </div>

      {/* Fleet quick stats bar */}
      <div className="grid grid-cols-3 gap-2 mt-2 px-0.5">
        <div className="bg-gray-50 border border-gray-100 rounded-xl p-2 text-center">
          <span className="block text-[11px] font-extrabold text-gray-900">140° Recline</span>
          <span className="text-[9px] text-gray-500">Zero Gravity</span>
        </div>
        <div className="bg-gray-50 border border-gray-100 rounded-xl p-2 text-center">
          <span className="block text-[11px] font-extrabold text-gray-900">4G Wi-Fi</span>
          <span className="text-[9px] text-gray-500">Free Onboard</span>
        </div>
        <div className="bg-gray-50 border border-gray-100 rounded-xl p-2 text-center">
          <span className="block text-[11px] font-extrabold text-gray-900">2x1 Seating</span>
          <span className="text-[9px] text-gray-500">Spacious Aisle</span>
        </div>
      </div>
    </section>
  );
}

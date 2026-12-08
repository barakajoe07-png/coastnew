import { useState, useEffect, useRef } from 'react';

const FEATURED_IMAGE = '/tahmeed-bus-interior.jpg';

const SLIDES = [
  {
    src: '/tahmeed-bus-interior.jpg',
    alt: 'Tahmeed VIP bus interior with plush seating',
  },
  {
    src: '/tahmeed-interior-led.jpg',
    alt: 'Tahmeed luxury interior LED lighting',
  },
  {
    src: '/tahmeed-interior-screens.jpg',
    alt: 'Tahmeed interior entertainment screens',
  },
];

export default function Carousel() {
  const [current, setCurrent] = useState(0);
  const touchStartX = useRef<number | null>(null);

  useEffect(() => {
    const t = setInterval(() => {
      setCurrent((prev) => (prev + 1) % SLIDES.length);
    }, 4000);
    return () => clearInterval(t);
  }, []);

  const goTo = (idx: number) => setCurrent(idx);
  const prev = () => setCurrent((c) => (c - 1 + SLIDES.length) % SLIDES.length);
  const next = () => setCurrent((c) => (c + 1) % SLIDES.length);

  return (
    <div className="w-full">
      <div className="w-full h-44 overflow-hidden mb-3">
        <img
          src={FEATURED_IMAGE}
          alt="Tahmeed Coach Exterior"
          className="w-full h-full object-cover object-center"
        />
      </div>

      <div
        className="relative w-full overflow-hidden select-none"
        style={{ aspectRatio: '16/9' }}
        onTouchStart={(e) => { touchStartX.current = e.touches[0].clientX; }}
        onTouchEnd={(e) => {
          if (touchStartX.current === null) return;
          const diff = touchStartX.current - e.changedTouches[0].clientX;
          if (Math.abs(diff) > 40) diff > 0 ? next() : prev();
          touchStartX.current = null;
        }}
      >
        <div
          className="flex h-full transition-transform duration-500 ease-in-out"
          style={{ transform: `translateX(-${current * 100}%)`, width: `${SLIDES.length * 100}%` }}
        >
          {SLIDES.map((slide, i) => (
            <div key={i} className="h-full shrink-0" style={{ width: `${100 / SLIDES.length}%` }}>
              <img
                src={slide.src}
                alt={slide.alt}
                className="w-full h-full object-cover"
                draggable={false}
              />
            </div>
          ))}
        </div>

        {current === SLIDES.length - 1 && (
          <div className="absolute bottom-3 right-3 z-20">
            <img
              src="/tahmeed-logo.svg"
              alt="Tahmeed"
              className="h-8 object-contain opacity-80 drop-shadow"
            />
          </div>
        )}

        <div className="absolute bottom-2.5 left-0 right-0 z-20 flex justify-center items-center gap-1.5">
          {SLIDES.map((_, i) => (
            <button
              key={i}
              type="button"
              onClick={() => goTo(i)}
              aria-label={`Slide ${i + 1}`}
              className={`h-1.5 rounded-full transition-all ${
                current === i ? 'w-5 bg-white shadow' : 'w-1.5 bg-white/50 hover:bg-white/70'
              }`}
            />
          ))}
        </div>
      </div>
    </div>
  );
}

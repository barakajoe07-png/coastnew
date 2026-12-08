import TravelBanner from './TravelBanner';

export default function Carousel() {
  return (
    <section className="space-y-1 md:space-y-2 px-2 md:px-3 py-0 md:py-2">
      <TravelBanner destination="Mombasa" image="/coastbus-bus-exterior-1.png" variant="yellow" />
      <div
        role="region"
        aria-label="Carousel focus"
        className="relative h-[124px] overflow-hidden rounded-lg bg-[#f0f0f0] md:hidden"
      >
        <span aria-hidden="true" className="text-[9px] text-gray-500">Carousel focus</span>
        <div aria-hidden="true" className="absolute inset-x-0 bottom-2 flex justify-center gap-1">
          <span className="h-1 w-1 rounded-full bg-white/70" />
          <span className="h-1 w-3 rounded-full bg-white" />
          <span className="h-1 w-1 rounded-full bg-white/70" />
        </div>
      </div>
      <div className="hidden md:block">
        <TravelBanner destination="Kisumu" image="/coastbus-bus-exterior-2.png" variant="green" />
      </div>
    </section>
  );
}

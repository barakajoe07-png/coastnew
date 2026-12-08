export default function TravelBanner() {
  return (
    <div className="px-3 py-1.5 w-full max-w-lg mx-auto">
      <div className="relative rounded-2xl overflow-hidden shadow-sm h-36 sm:h-40 bg-gradient-to-r from-[#eab308] via-[#f59e0b] to-[#d97706] select-none">
        {/* Coach background photo with multiply blend */}
        <img
          src="/fleet/tahmeed-modern-coach.jpeg"
          alt="Tahmeed Coach"
          className="w-full h-full object-cover mix-blend-multiply opacity-35"
        />

        <div className="absolute inset-0 p-3.5 sm:p-4 flex flex-col justify-between">
          {/* Top Row: Logo & Tagline */}
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-1.5">
              <img src="/tahmeed-logo.svg" alt="Tahmeed" className="w-6 h-6 object-contain" />
              <div className="flex flex-col">
                <span className="font-black text-xs uppercase tracking-wider text-[#7f1d1d] leading-none">
                  TAHMEED
                </span>
                <span className="text-[6.5px] font-extrabold text-[#92400e] tracking-tight">
                  COACH KENYA
                </span>
              </div>
            </div>

            <span className="text-[10px] sm:text-xs font-bold text-[#8b1111] tracking-tight text-right truncate">
              Buy your travel tickets hustle free
            </span>
          </div>

          {/* Middle/Bottom: White Border Frame + Destination + Red Button */}
          <div className="relative pt-1">
            {/* White outline accent framing the destination title */}
            <div className="border-t-2 border-l-2 border-white/95 rounded-tl-xl pl-2 pt-1.5 mb-1 max-w-[65%]">
              <h3 className="font-black text-lg sm:text-2xl text-[#8b1111] uppercase tracking-tight leading-none drop-shadow-2xs">
                TRAVEL TO MOMBASA
              </h3>
            </div>

            {/* Red Pill Button positioned on the right */}
            <div className="flex justify-end -mt-7 sm:-mt-8">
              <a
                href="https://wa.me/254182150889?text=Hello%20Tahmeed,%20I%20want%20to%20book%20a%20ticket%20to%20Mombasa"
                target="_blank"
                rel="noreferrer"
                className="bg-[#8b1111] hover:bg-[#730d0d] active:scale-95 text-white text-[10px] sm:text-xs font-extrabold px-3.5 sm:px-4 py-1.5 sm:py-2 rounded-full uppercase tracking-wider shadow-md transition-all shrink-0 cursor-pointer"
              >
                BOOK YOUR TICKET
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

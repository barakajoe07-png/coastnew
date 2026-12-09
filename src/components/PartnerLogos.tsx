export function TravlerLogo({ className = 'h-8' }: { className?: string }) {
  return (
    <div className={`inline-flex items-center gap-1 font-sans ${className}`} aria-label="Travler">
      {/* Red Rolling Suitcase 't' */}
      <svg className="h-full aspect-[28/38] shrink-0" viewBox="0 0 28 38" fill="none">
        {/* Top Handle */}
        <path
          d="M10 6V3a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v3"
          stroke="#e11d48"
          strokeWidth="2.5"
          strokeLinecap="round"
        />
        {/* Suitcase Body */}
        <rect x="2" y="6" width="24" height="26" rx="4" fill="#e11d48" />
        {/* Handle grip recess */}
        <rect x="8" y="9" width="12" height="4" rx="2" fill="white" />
        {/* Center baggage band */}
        <line x1="2" y1="18" x2="26" y2="18" stroke="#be123c" strokeWidth="1.5" />
        {/* Wheels */}
        <circle cx="7" cy="34" r="2.5" fill="#e11d48" />
        <circle cx="21" cy="34" r="2.5" fill="#e11d48" />
        <circle cx="7" cy="34" r="1" fill="#1e293b" />
        <circle cx="21" cy="34" r="1" fill="#1e293b" />
      </svg>

      {/* Blue 'ravler' text */}
      <span className="text-[1.35em] font-black tracking-tight text-[#254580] lowercase -ml-0.5 leading-none select-none">
        ravler
      </span>
    </div>
  );
}

export function VolticLogo({ className = 'h-7' }: { className?: string }) {
  return (
    <div className={`inline-flex flex-col items-center select-none ${className}`} aria-label="Voltic">
      {/* Voltic Eagle / Circuit Bird Logo */}
      <svg className="h-6 w-auto mb-0.5" viewBox="0 0 60 30" fill="none">
        <path
          d="M10 14h25l4-8h12l-4 8 8 10h-8l-5-7h-12"
          stroke="#f97316"
          strokeWidth="3.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <circle cx="48" cy="8" r="1.5" fill="#ea580c" />
      </svg>
      {/* VOLTIC text */}
      <span className="text-[1.1em] font-black tracking-[0.22em] text-[#dc2626] uppercase leading-none">
        VOLTIC
      </span>
      <span className="text-[0.45em] font-bold text-gray-500 tracking-wider uppercase mt-0.5">
        Powered by Voltic
      </span>
    </div>
  );
}

export function AppStoreBadges({ stacked = false }: { stacked?: boolean }) {
  return (
    <div className={`flex items-center justify-center gap-2.5 ${stacked ? 'flex-col' : 'flex-row'}`}>
      {/* Google Play Badge */}
      <a
        href="https://play.google.com"
        target="_blank"
        rel="noreferrer"
        className="inline-flex items-center gap-2 bg-black hover:bg-neutral-900 border border-neutral-700 px-3.5 py-1.5 rounded-lg shadow-sm transition-all active:scale-95 text-white"
        title="Get it on Google Play"
      >
        <svg className="w-4 h-4 shrink-0" viewBox="0 0 24 24" fill="none">
          <path
            d="M3.609 1.814L13.793 12 3.61 22.186A2.215 2.215 0 0 1 3 20.627V3.373c0-.6.22-1.163.609-1.559z"
            fill="#00E676"
          />
          <path
            d="M17.158 8.635L4.857 1.536a2.213 2.213 0 0 0-1.248-.327L13.793 12l3.365-3.365z"
            fill="#FFD600"
          />
          <path
            d="M3.609 22.791c.382 0 .764-.108 1.1-.303l12.449-7.189L13.793 12 3.609 22.186v.605z"
            fill="#F44336"
          />
          <path
            d="M21.159 10.932l-3.998-2.298L13.793 12l3.368 3.368 4-2.3a2.08 2.08 0 0 0 0-3.136z"
            fill="#00B0FF"
          />
        </svg>
        <div className="text-left leading-none">
          <span className="block text-[7px] text-gray-300 font-medium uppercase tracking-wider">
            GET IT ON
          </span>
          <span className="block text-[11px] font-bold text-white tracking-tight">
            Google Play
          </span>
        </div>
      </a>

      {/* App Store Badge */}
      <a
        href="https://apple.com/app-store"
        target="_blank"
        rel="noreferrer"
        className="inline-flex items-center gap-2 bg-black hover:bg-neutral-900 border border-neutral-700 px-3.5 py-1.5 rounded-lg shadow-sm transition-all active:scale-95 text-white"
        title="Download on the App Store"
      >
        <svg className="w-4 h-4 fill-current shrink-0" viewBox="0 0 24 24">
          <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.01-.35 3.59-2.44 2.83M15.97 6.89c.65-.79 1.1-1.9 0.98-3.01-3 .53-5.92.44-2.82 1.46-.58.68-1.1 1.79-.96 2.88 1.12.09 2.16-.54 2.8-1.33z" />
        </svg>
        <div className="text-left leading-none">
          <span className="block text-[7px] text-gray-300 font-medium uppercase tracking-wider">
            Download on the
          </span>
          <span className="block text-[11px] font-bold text-white tracking-tight">
            App Store
          </span>
        </div>
      </a>
    </div>
  );
}

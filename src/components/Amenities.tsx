import React from 'react';

export default function Amenities() {
  return (
    <div className="px-3.5 py-4">
      {/* Section Header matching Inspo */}
      <div className="px-1 mb-3.5">
        <h2 className="text-xl font-bold text-gray-900 tracking-tight">Amenities</h2>
        <p className="text-gray-500 text-xs sm:text-sm font-normal mt-0.5">
          Recognized and trusted across Kenya
        </p>
      </div>

      {/* 2x2 Grid with smooth rounded-2xl cards and soft borders */}
      <div className="grid grid-cols-2 gap-3 sm:gap-3.5">
        {/* Card 1: Lipa na Mpesa */}
        <div className="bg-white border border-gray-100 rounded-[22px] overflow-hidden flex flex-col items-center justify-center text-center shadow-xs hover:border-gray-200 transition-all">
          <img
            src="/lipa-na-mpesa.jpg"
            alt="Lipa na Mpesa"
            className="w-full object-cover"
            style={{ aspectRatio: '3/2' }}
          />
          <span className="text-xs sm:text-[13px] text-[#43a047] font-semibold tracking-tight py-2 px-2">
            Lipa na Mpesa
          </span>
        </div>

        {/* Card 2: Power Outlets */}
        <div className="bg-white border border-gray-100 rounded-[22px] p-5 flex flex-col items-center justify-center text-center shadow-xs h-34 hover:border-gray-200 transition-all">
          <div className="w-11 h-11 flex items-center justify-center mb-2">
            <svg
              className="w-9 h-9 text-[#f87171]"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.75"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <rect x="5" y="4" width="14" height="15" rx="3" />
              <path d="M12 8v3l-2 2h3l-1 3" />
              <line x1="9" y1="2" x2="9" y2="4" />
              <line x1="15" y1="2" x2="15" y2="4" />
            </svg>
          </div>
          <span className="text-xs sm:text-[13px] text-gray-600 font-medium tracking-tight">
            Power Outlets
          </span>
        </div>

        {/* Card 3: Extra Legroom */}
        <div className="bg-white border border-gray-100 rounded-[22px] p-5 flex flex-col items-center justify-center text-center shadow-xs h-34 hover:border-gray-200 transition-all">
          <div className="w-11 h-11 flex items-center justify-center mb-2">
            <svg
              className="w-9 h-9 text-[#f87171]"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.75"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M7 3v12a2 2 0 0 0 2 2h8" />
              <path d="M11 21h7" />
              <circle cx="8" cy="3" r="1" fill="currentColor" />
              <path d="M9 13h5" />
            </svg>
          </div>
          <span className="text-xs sm:text-[13px] text-gray-600 font-medium tracking-tight">
            Extra Legroom
          </span>
        </div>

        {/* Card 4: VIP Seating */}
        <div className="bg-white border border-gray-100 rounded-[22px] p-5 flex flex-col items-center justify-center text-center shadow-xs h-34 hover:border-gray-200 transition-all">
          <div className="w-11 h-11 rounded-full border-2 border-dotted border-[#f87171] flex items-center justify-center text-[#f87171] mb-2 font-bold text-[11px] tracking-wider">
            VIP
          </div>
          <span className="text-xs sm:text-[13px] text-gray-600 font-medium tracking-tight">
            VIP Seating
          </span>
        </div>
      </div>
    </div>
  );
}


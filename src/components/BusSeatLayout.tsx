import React from 'react';
import { X, ChevronDown, Info, Armchair } from 'lucide-react';

export interface SeatDefinition {
  id: string;
  displayNumber: string;
  category: 'vip' | 'normal' | 'business';
}

// Seat Categories helper functions
export const isVipSeatId = (id: string) => {
  return ['A', 'B', 'C'].includes(id);
};

export const isBusinessSeatId = (id: string) => {
  return ['3', '4', '5'].includes(id);
};

export interface CoachRow {
  left: (SeatDefinition | null)[];
  right: (SeatDefinition | null)[];
}

// Layout matching the real Coastbus Coach screenshot:
// Row 1: Right has B, C behind steering wheel; Left is Door
// Row 2: Left has A behind door; Right has 1, 2
// Rows 3-11: 4 seats per row (left 2, right 2)
// Row 12 (Back Row): All 5 seats across (39, 40 on left, 41 center aisle, 42, 43 on right)
const BUS_SEAT_ROWS: CoachRow[] = [
  // Row 1: Left is Door; Right has B & C
  {
    left: [],
    right: [
      { id: 'B', displayNumber: 'B', category: 'vip' },
      { id: 'C', displayNumber: 'C', category: 'vip' },
    ],
  },
  // Row 2: Left has A (behind door); Right has 1 & 2
  {
    left: [{ id: 'A', displayNumber: 'A', category: 'vip' }],
    right: [
      { id: '1', displayNumber: '1', category: 'normal' },
      { id: '2', displayNumber: '2', category: 'normal' },
    ],
  },
  // Row 3: Left 3, 4 (business); Right 5 (business), 6 (normal)
  {
    left: [
      { id: '3', displayNumber: '3', category: 'business' },
      { id: '4', displayNumber: '4', category: 'business' },
    ],
    right: [
      { id: '5', displayNumber: '5', category: 'business' },
      { id: '6', displayNumber: '6', category: 'normal' },
    ],
  },
  // Row 4: Left 7, 8; Right 9, 10
  {
    left: [
      { id: '7', displayNumber: '7', category: 'normal' },
      { id: '8', displayNumber: '8', category: 'normal' },
    ],
    right: [
      { id: '9', displayNumber: '9', category: 'normal' },
      { id: '10', displayNumber: '10', category: 'normal' },
    ],
  },
  // Row 5: Left 11, 12; Right 13, 14
  {
    left: [
      { id: '11', displayNumber: '11', category: 'normal' },
      { id: '12', displayNumber: '12', category: 'normal' },
    ],
    right: [
      { id: '13', displayNumber: '13', category: 'normal' },
      { id: '14', displayNumber: '14', category: 'normal' },
    ],
  },
  // Row 6: Left 15, 16; Right 17, 18
  {
    left: [
      { id: '15', displayNumber: '15', category: 'normal' },
      { id: '16', displayNumber: '16', category: 'normal' },
    ],
    right: [
      { id: '17', displayNumber: '17', category: 'normal' },
      { id: '18', displayNumber: '18', category: 'normal' },
    ],
  },
  // Row 7: Left 19, 20; Right 21, 22
  {
    left: [
      { id: '19', displayNumber: '19', category: 'normal' },
      { id: '20', displayNumber: '20', category: 'normal' },
    ],
    right: [
      { id: '21', displayNumber: '21', category: 'normal' },
      { id: '22', displayNumber: '22', category: 'normal' },
    ],
  },
  // Row 8: Left 23, 24; Right 25, 26
  {
    left: [
      { id: '23', displayNumber: '23', category: 'normal' },
      { id: '24', displayNumber: '24', category: 'normal' },
    ],
    right: [
      { id: '25', displayNumber: '25', category: 'normal' },
      { id: '26', displayNumber: '26', category: 'normal' },
    ],
  },
  // Row 9: Left 27, 28; Right 29, 30
  {
    left: [
      { id: '27', displayNumber: '27', category: 'normal' },
      { id: '28', displayNumber: '28', category: 'normal' },
    ],
    right: [
      { id: '29', displayNumber: '29', category: 'normal' },
      { id: '30', displayNumber: '30', category: 'normal' },
    ],
  },
  // Row 10: Left 31, 32; Right 33, 34
  {
    left: [
      { id: '31', displayNumber: '31', category: 'normal' },
      { id: '32', displayNumber: '32', category: 'normal' },
    ],
    right: [
      { id: '33', displayNumber: '33', category: 'normal' },
      { id: '34', displayNumber: '34', category: 'normal' },
    ],
  },
  // Row 11: Left 35, 36; Right 37, 38
  {
    left: [
      { id: '35', displayNumber: '35', category: 'normal' },
      { id: '36', displayNumber: '36', category: 'normal' },
    ],
    right: [
      { id: '37', displayNumber: '37', category: 'normal' },
      { id: '38', displayNumber: '38', category: 'normal' },
    ],
  },
];

// Back Row (Row 12 / Rear Bench): 5 continuous seats across the rear
// Left: 39 (window, behind 35) & 40 (aisle, behind 36)
// Center: 41 (in the middle aisle)
// Right: 42 (aisle, behind 37) & 43 (window, behind 38)
const BACK_ROW_BENCH = {
  leftSeats: [
    { id: '39', displayNumber: '39', category: 'normal' as const },
    { id: '40', displayNumber: '40', category: 'normal' as const },
  ],
  centerSeat: { id: '41', displayNumber: '41', category: 'normal' as const },
  rightSeats: [
    { id: '42', displayNumber: '42', category: 'normal' as const },
    { id: '43', displayNumber: '43', category: 'normal' as const },
  ],
};

interface BusSeatLayoutProps {
  selectedSeats: string[];
  bookedSeats: Set<string>;
  onToggleSeat: (seatId: string) => void;
  onClose: () => void;
  onContinue: () => void;
  boardingPoint: string;
  onSelectBoarding: (point: string) => void;
  droppingPoint: string;
  onSelectDropping: (point: string) => void;
  boardingOptions: { label: string; value: string }[];
  droppingOptions: { label: string; value: string }[];
  seatPriceResolver: (seatId: string) => number;
  formatMoney: (val: number | string) => string;
}

export default function BusSeatLayout({
  selectedSeats,
  bookedSeats,
  onToggleSeat,
  onClose,
  onContinue,
  boardingPoint,
  onSelectBoarding,
  droppingPoint,
  onSelectDropping,
  boardingOptions,
  droppingOptions,
  seatPriceResolver,
  formatMoney,
}: BusSeatLayoutProps) {
  // Guaranteed always-available seats: VIP B & C, Business 4 & 5
  const ALWAYS_AVAILABLE_SEATS = new Set(['B', 'C', '4', '5']);

  const renderBucketSeat = (seat: SeatDefinition | null) => {
    if (!seat) {
      return <div className="w-[36px] h-[28px]" />;
    }

    const isBooked   = ALWAYS_AVAILABLE_SEATS.has(seat.id) ? false : bookedSeats.has(seat.id);
    const isSelected = selectedSeats.includes(seat.id);

    // Color definitions per category
    let shellColor  = '#1677ff'; // Normal: vibrant Coastbus blue
    let strokeColor = '#1677ff';
    let textColor   = '#1677ff';

    if (seat.category === 'vip') {
      shellColor  = '#ff7a00'; // VIP: Coastbus orange
      strokeColor = '#ff7a00';
      textColor   = '#ea580c';
    } else if (seat.category === 'business') {
      shellColor  = '#22c55e'; // Business: emerald green
      strokeColor = '#22c55e';
      textColor   = '#16a34a';
    }

    if (isBooked) {
      shellColor  = '#b0b7c3'; // Booked: slate 400
      strokeColor = '#cbd5e1';
      textColor   = '#94a3b8';
    }

    if (isSelected) {
      shellColor  = '#dc2626'; // Selected: Vibrant Coastbus Red
      strokeColor = '#dc2626';
      textColor   = '#ffffff';
    }

    return (
      <button
        key={seat.id}
        type="button"
        disabled={isBooked}
        onClick={() => onToggleSeat(seat.id)}
        className={`relative flex items-center justify-center w-[36px] h-[28px] transition-transform select-none focus:outline-none ${
          isBooked
            ? 'cursor-not-allowed opacity-85'
            : isSelected
            ? 'scale-105 filter drop-shadow-[0_2px_8px_rgba(220,38,38,0.55)] z-10'
            : 'cursor-pointer hover:scale-105 active:scale-95'
        }`}
        title={`Seat ${seat.id}${
          isBooked
            ? ' (Booked)'
            : isSelected
            ? ' (Selected)'
            : ` (${seat.category.toUpperCase()} – KES ${formatMoney(seatPriceResolver(seat.id))})`
        }`}
      >
        <svg
          width="36"
          height="28"
          viewBox="0 0 36 28"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          {/* Outer armchair shell with shorter armrests and wider stouter profile */}
          <path
            d="M1.5 13C1.5 12.2 2.1 11.5 3 11.5H5C5.6 11.5 6 12 6 12.6V22.5H30V12.6C30 12 30.4 11.5 31 11.5H33C33.9 11.5 34.5 12.2 34.5 13V25C34.5 26.1 33.6 27 32.5 27H3.5C2.4 27 1.5 26.1 1.5 25V13Z"
            fill={shellColor}
          />

          {/* Inner Backrest Cushion with crisp corners matching original */}
          <rect
            x="6"
            y="1.5"
            width="24"
            height="22"
            rx="2"
            fill={isSelected ? '#dc2626' : isBooked ? '#f1f5f9' : '#ffffff'}
            stroke={strokeColor}
            strokeWidth="1.5"
          />

          {/* Seat Number text centered INSIDE the cushion */}
          <text
            x="18"
            y="12.5"
            fontSize={seat.displayNumber.length > 2 ? '9.5' : '11'}
            fontWeight="700"
            fontFamily="system-ui, -apple-system, sans-serif"
            textAnchor="middle"
            dominantBaseline="middle"
            fill={textColor}
          >
            {seat.displayNumber}
          </text>
        </svg>
      </button>
    );
  };

  const totalAmount = selectedSeats.reduce((sum, id) => sum + seatPriceResolver(id), 0);

  return (
    <div className="bg-white rounded-3xl p-3 sm:p-4 shadow-xl border border-gray-100 flex flex-col animate-in fade-in duration-200">
      {/* Header */}
      <div className="flex items-center justify-between mb-2 pb-2 border-b border-gray-100">
        <h3 className="text-sm sm:text-base font-bold text-slate-800 tracking-tight">Seat Selection</h3>
        <button
          onClick={onClose}
          aria-label="Close"
          className="w-6 h-6 rounded-full hover:bg-gray-100 active:scale-90 flex items-center justify-center text-gray-400 hover:text-gray-700 transition-all cursor-pointer"
        >
          <X className="w-3.5 h-3.5 stroke-[2.2]" />
        </button>
      </div>

      {/* Legend */}
      <div className="flex items-center justify-center gap-3 mb-2.5 py-1.5 px-2 bg-slate-50/80 rounded-xl border border-slate-100">
        {[
          { label: 'VIP',      color: '#ff7a00' },
          { label: 'Normal',   color: '#1677ff' },
          { label: 'Business', color: '#22c55e' },
          { label: 'Booked',   color: '#b0b7c3' },
        ].map(({ label, color }) => (
          <div key={label} className="flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-xs shrink-0" style={{ background: color }} />
            <span className="text-[10px] text-slate-700 font-medium">{label}</span>
          </div>
        ))}
      </div>

      {/* Bus interior */}
      <div className="flex flex-col items-center w-full max-w-[290px] mx-auto">
        {/* Door + Steering wheel header */}
        <div className="flex items-start justify-between w-full mb-1.5 px-1">
          <div className="w-[32px] h-[52px] border-2 border-dashed border-slate-300 rounded-sm flex items-center justify-center text-[10px] text-slate-400 font-medium [writing-mode:vertical-lr] rotate-180 bg-slate-50/50">
            Door
          </div>
          <div className="w-[74px] flex justify-center pt-0.5">
            <svg className="w-8 h-8 text-slate-700" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="12" cy="12" r="10" />
              <circle cx="12" cy="12" r="3" />
              <path d="M12 2v7" />
              <path d="M4.93 16.07l6.07-3.07" />
              <path d="M19.07 16.07l-6.07-3.07" />
            </svg>
          </div>
        </div>

        {/* Seat rows 1 to 11 */}
        <div className="flex flex-col gap-[3px] w-full px-1">
          {BUS_SEAT_ROWS.map((row, rowIdx) => (
            <div key={rowIdx} className="flex items-center justify-between w-full">
              {/* Left seats */}
              <div className="flex items-center gap-1 w-[76px] justify-start">
                {row.left.map((seat, idx) => (
                  <React.Fragment key={idx}>{renderBucketSeat(seat)}</React.Fragment>
                ))}
              </div>

              {/* Central Aisle */}
              <div className="w-[32px] shrink-0" />

              {/* Right seats */}
              <div className="flex items-center gap-1 w-[76px] justify-end">
                {row.right.map((seat, idx) => (
                  <React.Fragment key={idx}>{renderBucketSeat(seat)}</React.Fragment>
                ))}
              </div>
            </div>
          ))}

          {/* Row 12 (Back Row Rear Bench): Full 5 continuous seats across the rear */}
          {/* Seats 39, 40 behind 35, 36 | 41 in center aisle | 42, 43 behind 37, 38 */}
          <div className="flex items-center justify-between w-full pt-[2px]">
            {/* Left 2 seats: 39 & 40 */}
            <div className="flex items-center gap-1 w-[76px] justify-start">
              {BACK_ROW_BENCH.leftSeats.map((seat) => (
                <React.Fragment key={seat.id}>{renderBucketSeat(seat)}</React.Fragment>
              ))}
            </div>

            {/* Center aisle seat: 41 */}
            <div className="w-[36px] flex justify-center shrink-0">
              {renderBucketSeat(BACK_ROW_BENCH.centerSeat)}
            </div>

            {/* Right 2 seats: 42 & 43 */}
            <div className="flex items-center gap-1 w-[76px] justify-end">
              {BACK_ROW_BENCH.rightSeats.map((seat) => (
                <React.Fragment key={seat.id}>{renderBucketSeat(seat)}</React.Fragment>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* 4. Selected Seats Summary matching Inspo */}
      <div className="mt-6 px-1 border-t border-slate-100 pt-3">
        <h4 className="text-xs font-bold text-slate-800 uppercase tracking-wider mb-1">
          SELECTED SEATS
        </h4>
        <p className="text-xs text-slate-400 font-medium">
          {selectedSeats.length === 0 ? (
            <span>No seats selected</span>
          ) : (
            <span className="text-[#0066ff] font-bold">
              Seats: {selectedSeats.join(', ')} (KES {formatMoney(totalAmount)})
            </span>
          )}
        </p>
      </div>

      {/* 5. Boarding & Dropping Point Dropdowns */}
      <div className="grid grid-cols-2 gap-2.5 mt-4 px-1">
        {/* Boarding Point */}
        <div>
          <label className="block text-[11px] font-bold text-gray-700 mb-1">
            Boarding Point
          </label>
          <div className="relative">
            <select
              value={boardingPoint}
              onChange={(e) => onSelectBoarding(e.target.value)}
              className="w-full text-xs font-semibold py-2.5 px-3 bg-white border border-gray-200 rounded-xl text-gray-800 appearance-none focus:outline-none focus:ring-1 focus:ring-blue-500 shadow-2xs pr-7 cursor-pointer"
            >
              <option value="">Select a boarding...</option>
              {boardingOptions.map((opt) => (
                <option key={opt.value} value={opt.value}>
                  {opt.label}
                </option>
              ))}
            </select>
            <ChevronDown className="w-3.5 h-3.5 text-gray-400 absolute right-2.5 top-1/2 -translate-y-1/2 pointer-events-none" />
          </div>
        </div>

        {/* Dropping Point */}
        <div>
          <label className="block text-[11px] font-bold text-gray-700 mb-1">
            Dropping Point
          </label>
          <div className="relative">
            <select
              value={droppingPoint}
              onChange={(e) => onSelectDropping(e.target.value)}
              className="w-full text-xs font-semibold py-2.5 px-3 bg-white border border-gray-200 rounded-xl text-gray-800 appearance-none focus:outline-none focus:ring-1 focus:ring-blue-500 shadow-2xs pr-7 cursor-pointer"
            >
              <option value="">Select a dropping...</option>
              {droppingOptions.map((opt) => (
                <option key={opt.value} value={opt.value}>
                  {opt.label}
                </option>
              ))}
            </select>
            <ChevronDown className="w-3.5 h-3.5 text-gray-400 absolute right-2.5 top-1/2 -translate-y-1/2 pointer-events-none" />
          </div>
        </div>
      </div>

      {/* 6. Bottom Action Button */}
      <div className="mt-5 px-1">
        {selectedSeats.length === 0 ? (
          <button
            type="button"
            disabled
            className="w-full py-3.5 rounded-full bg-slate-400 text-white font-bold text-xs uppercase tracking-wider flex items-center justify-center gap-1.5 cursor-not-allowed shadow-xs select-none"
          >
            <span>Select at least one seat</span>
            <Info className="w-4 h-4 fill-white text-slate-400" />
          </button>
        ) : (
          <button
            type="button"
            onClick={onContinue}
            className="w-full py-3.5 rounded-full bg-black hover:bg-neutral-800 active:scale-95 text-white font-bold text-xs uppercase tracking-wider flex items-center justify-center gap-1.5 shadow-md transition-all select-none cursor-pointer"
          >
            <span>Continue ({selectedSeats.length} Selected)</span>
          </button>
        )}
      </div>
    </div>
  );
}

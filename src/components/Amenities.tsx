import { Armchair, PlugZap } from 'lucide-react';
import type { ReactNode } from 'react';

export default function Amenities() {
  return (
    <section className="px-2 md:px-3.5 pt-4 pb-3">
      <div className="px-1 mb-2">
        <h2 className="text-[15px] font-extrabold text-[#2147c9] tracking-tight">Amenities</h2>
        <p className="text-[9px] text-gray-500 mt-0.5">Recognized and trusted across Kenya</p>
      </div>

      <div className="grid grid-cols-2 gap-2.5">
        <AmenityCard icon={<span className="rounded-full bg-black px-1.5 py-0.5 text-[8px] font-extrabold text-white">WiFi</span>} label="Free Wi-Fi" />
        <AmenityCard icon={<PlugZap />} label="Power Outlets" />
        <AmenityCard icon={<Armchair />} label="Extra Legroom" />
        <AmenityCard icon={<span className="flex h-7 w-7 items-center justify-center rounded-full border-2 border-dotted border-[#ef8b80] text-[8px] font-black text-[#ef8b80]">VIP</span>} label="VIP Seating" />
      </div>
    </section>
  );
}

function AmenityCard({ icon, label }: { icon: ReactNode; label: string }) {
  return (
    <div className="h-[84px] md:h-[76px] rounded-xl border border-[#edf0fa] bg-white flex flex-col items-center justify-center text-center shadow-[0_2px_8px_rgba(39,65,150,0.04)]">
      <div className="flex h-8 items-center justify-center text-[#ef8b80] [&>svg]:w-6 [&>svg]:h-6 [&>svg]:stroke-[1.35] mb-1">{icon}</div>
      <span className="text-[9px] font-semibold text-gray-600">{label}</span>
    </div>
  );
}

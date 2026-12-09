import { Package, ArrowRight } from 'lucide-react';

export default function CargoCallout() {
  return (
    <section className="px-3 py-3">
      <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-[#1e293b] via-[#24335c] to-[#1e293b] p-5 text-white shadow-lg border border-slate-700/50">
        {/* Decorative background glow */}
        <div className="absolute -right-8 -bottom-8 w-36 h-36 bg-blue-500/10 rounded-full blur-2xl pointer-events-none" />

        <div className="relative z-10">
          <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-blue-500/20 text-blue-200 border border-blue-400/30 text-[9px] font-black uppercase tracking-wider mb-2.5">
            <Package className="w-3 h-3 text-blue-300" />
            Coastbus Express Logistics
          </div>

          <h3 className="text-base font-black tracking-tight text-white mb-1.5 leading-snug">
            Looking for Parcel Delivery or Cargo?
          </h3>

          <p className="text-[11px] text-slate-300 leading-relaxed mb-4 max-w-sm">
            Send parcels, heavy cargo, and business goods securely across Kenya and East Africa. Safe handling, depot pickup, and real-time dispatch updates.
          </p>

          <a
            href="https://wa.me/254135359244?text=Hi%20Coastbus!%20I%20would%20like%20to%20send%20a%20parcel%20or%20cargo."
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white hover:bg-slate-100 active:scale-95 text-[#1e293b] text-xs font-black uppercase tracking-wider shadow-md transition-all"
          >
            <span>Courier Services</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </a>
        </div>
      </div>
    </section>
  );
}

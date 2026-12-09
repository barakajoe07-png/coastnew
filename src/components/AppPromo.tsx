import CoastbusLogo from './CoastbusLogo';

export default function AppPromo() {
  return (
    <div className="px-1.5 py-6">
      <div className="bg-gradient-to-r from-[#0b0f19] via-slate-900 to-amber-950 border border-amber-500/20 rounded-3xl overflow-hidden flex items-center relative h-56 shadow-xl">
        <div className="p-6 w-1/2 z-10">
          <span className="text-[10px] bg-amber-500/20 text-amber-400 font-extrabold px-2.5 py-0.5 rounded-full uppercase tracking-wider mb-2 inline-block border border-amber-500/30">
            Fast Booking
          </span>
          <h2 className="text-white text-2xl font-black leading-tight mb-4">
            Book your Coastbus journey on WhatsApp
          </h2>
          <a 
            href="https://wa.me/254135359244?text=Hello%20Coastbus,%20I%20want%20to%20book%20a%20ticket"
            target="_blank" 
            rel="noreferrer" 
            className="inline-flex rounded-full bg-amber-500 hover:bg-amber-400 px-4 py-2 text-sm font-black text-black shadow-lg transition-transform active:scale-95"
          >
            Start Booking
          </a>
        </div>
        
        {/* Phone mock positioned on the right */}
        <div className="absolute right-[-20px] top-6 w-56 h-[400px] bg-white rounded-3xl border-4 border-amber-500/30 shadow-2xl transform rotate-[-5deg] overflow-hidden">
           <div className="w-16 h-4 bg-gray-200 absolute top-0 left-1/2 -translate-x-1/2 rounded-b-xl z-20"></div>
           <div className="pt-12 px-4 flex flex-col items-center text-center">
             <span className="text-xs text-gray-500 font-bold mb-1">Welcome to</span>
             <div className="scale-90 origin-center mb-3">
               <CoastbusLogo />
             </div>
             <div className="text-[9px] text-amber-700 font-black uppercase tracking-wider bg-amber-50 px-2 py-1 rounded-md border border-amber-200">
               VIP Passenger & Parcel Express
             </div>
           </div>
        </div>
      </div>
    </div>
  );
}

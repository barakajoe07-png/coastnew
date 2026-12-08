import { useState } from 'react';
import { ArrowRight, Ticket, ChevronDown } from 'lucide-react';

interface RouteItem {
  origin: string;
  destination: string;
  fare: string;
  slug: string;
}

const PRIMARY_ROUTES: RouteItem[] = [
  { origin: 'Nairobi', destination: 'Mombasa', fare: 'KES 1,700', slug: 'nairobi-to-mombasa' },
  { origin: 'Nairobi', destination: 'Mtwapa', fare: 'KES 1,700', slug: 'nairobi-to-mtwapa' },
  { origin: 'Nairobi', destination: 'Kilifi', fare: 'KES 2,500', slug: 'nairobi-to-kilifi' },
  { origin: 'Nairobi', destination: 'Lamu', fare: 'KES 2,500', slug: 'nairobi-to-lamu' },
  { origin: 'Nairobi', destination: 'Kampala', fare: 'KES 3,500', slug: 'nairobi-to-kampala' },
  { origin: 'Nairobi', destination: 'Kisumu', fare: 'KES 3,500', slug: 'nairobi-to-kisumu' },
  { origin: 'Nairobi', destination: 'Malaba', fare: 'KES 2,500', slug: 'nairobi-to-malaba' },
  { origin: 'Nairobi', destination: 'Malindi', fare: 'KES 1,500', slug: 'nairobi-to-malindi' },
];

export default function PopularRoutesList() {
  const [isExpanded, setIsExpanded] = useState(false);

  const handleSelect = (origin: string, destination: string) => {
    const url = new URL(window.location.href);
    url.searchParams.set('from', origin);
    url.searchParams.set('to', destination);
    window.history.pushState({}, '', url.toString());
    window.dispatchEvent(new PopStateEvent('popstate'));
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <section className="px-3 py-2">
      {/* Pill Toggle Button */}
      <div className="flex justify-center mb-2">
        <button
          type="button"
          onClick={() => setIsExpanded(!isExpanded)}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-slate-50 hover:bg-slate-100 border border-slate-200/90 text-slate-700 hover:text-slate-900 text-xs font-semibold shadow-2xs transition-all cursor-pointer group"
          aria-expanded={isExpanded}
        >
          <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
          <Ticket className="w-3.5 h-3.5 text-red-600" />
          <span>Popular Routes & Bus Fares</span>
          <ChevronDown
            className={`w-3.5 h-3.5 text-slate-400 group-hover:text-slate-600 transition-transform duration-200 ${
              isExpanded ? 'rotate-180' : ''
            }`}
          />
        </button>
      </div>

      {/* Collapsible Section: Remains in DOM for Search Engines / SEO */}
      <div className={isExpanded ? 'block animate-in fade-in duration-200' : 'hidden'}>
        {/* Header */}
        <div className="text-center mb-3.5 mt-2">
          <span className="inline-block px-2.5 py-0.5 rounded-full bg-red-100 text-[#c41e1e] text-[9px] font-bold uppercase tracking-wider mb-1">
            GET BUS TICKETS
          </span>
          <h2 className="text-base font-bold text-gray-950 tracking-tight">
            Coastbus Online Booking
          </h2>
          <p className="text-[11px] text-gray-500 max-w-xs mx-auto leading-relaxed mt-0.5">
            Experience comfortable, safe, and punctual luxury coach travel across Kenya and Uganda with Coastbus.
          </p>
        </div>

        {/* Routes List Cards */}
        <div className="space-y-2">
          {PRIMARY_ROUTES.map((route) => (
            <div
              key={route.slug}
              onClick={() => handleSelect(route.origin, route.destination)}
              className="flex items-center justify-between p-3 rounded-xl bg-white border border-gray-200/80 hover:border-red-400 hover:shadow-xs active:scale-[0.99] transition-all cursor-pointer group"
            >
              <div className="flex items-center gap-2.5">
                <div className="w-7 h-7 rounded-lg bg-gray-100 group-hover:bg-red-50 text-gray-600 group-hover:text-[#c41e1e] flex items-center justify-center transition-colors">
                  <Ticket className="w-3.5 h-3.5" />
                </div>
                <div>
                  <h3 className="text-xs font-bold text-gray-900 group-hover:text-[#c41e1e] transition-colors">
                    {route.origin} to {route.destination}
                  </h3>
                  <span className="text-[10px] text-gray-400 font-medium">Daily Scheduled Departures</span>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <span className="px-2.5 py-1 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200/70 text-[10px] font-bold tracking-tight">
                  From {route.fare}
                </span>
                <ArrowRight className="w-3.5 h-3.5 text-gray-400 group-hover:text-[#c41e1e] group-hover:translate-x-0.5 transition-all" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}


import { useState, useMemo } from 'react';
import { MapPin, Search, Compass, X } from 'lucide-react';
import { routesData } from '../data/routes';

export default function SEORoutesContent() {
  const [searchQuery, setSearchQuery] = useState('');

  // Map routes with clean slugs
  const allRoutes = useMemo(() => {
    return routesData.map(r => {
      const slug = `${r.origin.toLowerCase().replace(/\s+/g, '-')}-to-${r.destination.toLowerCase().replace(/\s+/g, '-')}`;
      return {
        ...r,
        slug,
        title: `${r.origin.toUpperCase()} — ${r.destination.toUpperCase()}`
      };
    });
  }, []);

  const filteredRoutes = useMemo(() => {
    if (!searchQuery.trim()) return allRoutes;
    const q = searchQuery.toLowerCase();
    return allRoutes.filter(r => 
      r.origin.toLowerCase().includes(q) ||
      r.destination.toLowerCase().includes(q) ||
      r.title.toLowerCase().includes(q)
    );
  }, [allRoutes, searchQuery]);

  const handleRouteClick = (e: React.MouseEvent, origin: string, destination: string, slug: string) => {
    // If user wants to open the SEO page in new tab, let normal link behavior occur
    if (e.metaKey || e.ctrlKey) return;
    
    // Otherwise update URL params and scroll to top for instant booking
    e.preventDefault();
    const url = new URL(window.location.href);
    url.searchParams.set('from', origin);
    url.searchParams.set('to', destination);
    window.history.pushState({}, '', url.toString());

    // Dispatch popstate event so BookingForm picks up parameters
    window.dispatchEvent(new PopStateEvent('popstate'));
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <section className="px-3 py-4">
      {/* Header with Dark Square Icon */}
      <div className="flex items-center gap-2.5 mb-2.5">
        <div className="w-6 h-6 rounded-md bg-[#18181b] flex items-center justify-center text-white shadow-2xs">
          <Compass className="w-3.5 h-3.5" />
        </div>
        <h2 className="text-base font-bold text-gray-950 tracking-tight">Our routes</h2>
      </div>

      {/* Pill Search Input */}
      <div className="relative mb-2">
        <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-gray-400">
          <Search className="w-4 h-4" />
        </div>
        <input
          type="text"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          placeholder="Search a route..."
          className="w-full pl-9 pr-8 py-2 bg-gray-100 hover:bg-gray-100/90 focus:bg-white border border-gray-200/80 rounded-full text-xs text-gray-800 placeholder:text-gray-400 outline-none focus:ring-2 focus:ring-gray-900/10 transition-all font-medium"
        />
        {searchQuery && (
          <button 
            onClick={() => setSearchQuery('')}
            className="absolute inset-y-0 right-0 pr-3 flex items-center text-gray-400 hover:text-gray-600"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        )}
      </div>

      {/* Subtitle */}
      <p className="text-[11px] text-gray-500 mb-3 font-normal px-1">
        Popular destinations our buses travel to every day
      </p>

      {/* Route Pills Flex-wrap */}
      <div className="flex flex-wrap gap-1.5">
        {filteredRoutes.map((route) => (
          <a
            key={route.slug}
            href={`/routes/${route.slug}/`}
            onClick={(e) => handleRouteClick(e, route.origin, route.destination, route.slug)}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#f1f3f5] hover:bg-[#e4e7eb] active:scale-95 text-gray-800 border border-gray-200/80 text-[10px] font-black uppercase tracking-tight transition-all select-none"
            title={`Book Tahmeed bus from ${route.origin} to ${route.destination}`}
          >
            <MapPin className="w-2.5 h-2.5 text-gray-400 shrink-0" />
            <span>{route.title}</span>
          </a>
        ))}

        {filteredRoutes.length === 0 && (
          <div className="w-full py-6 text-center text-xs text-gray-400 font-medium">
            No routes matching &ldquo;{searchQuery}&rdquo;
          </div>
        )}
      </div>
    </section>
  );
}

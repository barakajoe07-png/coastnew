import React, { useState, useMemo } from 'react';
import { MapPin, Search, Compass, X, ChevronDown } from 'lucide-react';
import { routesData } from '../data/routes';

const INITIAL_VISIBLE = 220; // keep the long single-column mobile route directory visible like the reference

export default function SEORoutesContent() {
  const [searchQuery, setSearchQuery] = useState('');
  const [showAll, setShowAll] = useState(false);

  // Map routes with clean slugs
  const allRoutes = useMemo(() => {
    return routesData.map(r => {
      const slug = `${r.origin.toLowerCase().replace(/\s+/g, '-')}-to-${r.destination.toLowerCase().replace(/\s+/g, '-')}`;
      return {
        ...r,
        slug,
        title: `${r.origin} — ${r.destination}`
      };
    });
  }, []);

  const filteredRoutes = useMemo(() => {
    if (!searchQuery.trim()) return allRoutes;
    const q = searchQuery.toLowerCase();
    return allRoutes.filter(r =>
      r.origin.toLowerCase().includes(q) ||
      r.destination.toLowerCase().includes(q)
    );
  }, [allRoutes, searchQuery]);

  const visibleRoutes = useMemo(() => {
    // When searching, show all matching results
    if (searchQuery.trim()) return filteredRoutes;
    return showAll ? filteredRoutes : filteredRoutes.slice(0, INITIAL_VISIBLE);
  }, [filteredRoutes, showAll, searchQuery]);

  const hasMore = !searchQuery.trim() && filteredRoutes.length > INITIAL_VISIBLE && !showAll;

  const handleRouteClick = (e: React.MouseEvent, origin: string, destination: string) => {
    if (e.metaKey || e.ctrlKey) return;
    e.preventDefault();
    const url = new URL(window.location.href);
    url.searchParams.set('from', origin);
    url.searchParams.set('to', destination);
    window.history.pushState({}, '', url.toString());
    window.dispatchEvent(new PopStateEvent('popstate'));
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <section className="bg-[#f8fafc] px-5 md:px-4 py-4">
      {/* Header */}
      <div className="flex items-center gap-2.5 mb-2.5">
        <div className="w-6 h-6 rounded-md bg-[#e7edff] flex items-center justify-center text-[#2147c9] shadow-2xs">
          <Compass className="w-3.5 h-3.5" />
        </div>
        <h2 className="text-base font-bold text-gray-950 tracking-tight">Our routes</h2>
      </div>

      {/* Pill Search Input */}
      <div className="relative mb-3">
        <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-gray-400">
          <Search className="w-4 h-4" />
        </div>
        <input
          type="text"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          placeholder="Search a route..."
          className="w-full pl-9 pr-8 py-2 bg-white hover:bg-white focus:bg-white border border-[#e6eafb] rounded-full text-[10px] text-gray-800 placeholder:text-gray-400 outline-none focus:ring-2 focus:ring-[#2147c9]/10 transition-all font-medium"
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

      <p className="text-[9px] md:text-[11px] text-gray-500 mb-2.5 font-normal px-0.5">
        Popular destinations our buses travel to every day
      </p>

      <div className="flex flex-wrap gap-1.5">
        {visibleRoutes.map((route) => (
          <a
            key={route.slug}
            href={`/routes/${route.slug}/`}
            onClick={(e) => handleRouteClick(e, route.origin, route.destination)}
            className="inline-flex max-w-full items-center gap-1 md:gap-1.5 py-1 md:py-1.5 px-2 md:px-2.5 rounded-full bg-[#f2f4ff] border border-[#e9edfb] hover:bg-[#e9edfb] active:bg-[#e2e8ff] transition-colors group"
            title={`Book Coastbus bus from ${route.origin} to ${route.destination}`}
          >
            <MapPin className="w-2.5 h-2.5 md:w-3 md:h-3 text-[#2147c9] shrink-0 transition-colors" />
            <span className="text-[8px] md:text-[9px] font-semibold text-[#40518e] group-hover:text-[#2147c9] truncate transition-colors">
              {route.origin} — {route.destination}
            </span>
          </a>
        ))}
      </div>

      {/* No results */}
      {filteredRoutes.length === 0 && (
        <div className="w-full py-6 text-center text-xs text-gray-400 font-medium">
          No routes matching &ldquo;{searchQuery}&rdquo;
        </div>
      )}

      {/* Load more / Collapse toggle */}
      {!searchQuery.trim() && filteredRoutes.length > INITIAL_VISIBLE && (
        <button
          onClick={() => setShowAll(!showAll)}
          className="mt-3 w-full flex items-center justify-center gap-1.5 text-[12px] font-bold text-gray-600 hover:text-gray-900 py-2 border border-gray-200 rounded-full hover:border-gray-300 hover:bg-gray-50 transition-all"
        >
          {showAll ? (
            <>
              <span>Show fewer routes</span>
              <ChevronDown className="w-3.5 h-3.5 rotate-180 transition-transform" />
            </>
          ) : (
            <>
              <span>Load more routes</span>
              <ChevronDown className="w-3.5 h-3.5 transition-transform" />
            </>
          )}
        </button>
      )}
    </section>
  );
}

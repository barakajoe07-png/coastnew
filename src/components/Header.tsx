import { Menu, X } from 'lucide-react';
import { useState } from 'react';
import CoastbusLogo from './CoastbusLogo';

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <div className="sticky top-0 z-50 bg-white border-b border-[#edf0fa] shadow-[0_1px_5px_rgba(39,65,150,0.05)]">
      <header className="w-full max-w-3xl lg:max-w-4xl xl:max-w-5xl mx-auto flex justify-between items-center px-3 py-2">
        <CoastbusLogo compact />

        {/* Desktop nav links — hidden on mobile */}
        <nav className="hidden md:flex items-center gap-6 text-[13px] font-bold text-gray-600">
          <button className="hover:text-[#c41e1e] transition-colors">Track My Ticket</button>
          <button className="hover:text-[#c41e1e] transition-colors">Bus Routes &amp; Fares</button>
          <button className="hover:text-[#c41e1e] transition-colors">Terms</button>
          <a
            href="https://wa.me/254135359244"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1.5 bg-[#25d366] hover:bg-[#20bd5a] text-white text-xs font-extrabold px-3.5 py-1.5 rounded-full transition-all shadow-sm"
          >
            24/7 Support
          </a>
        </nav>

        <div className="flex items-center gap-2 relative md:hidden">
          {/* Circular UK flag for English */}
          <div className="w-6 h-6 rounded-full overflow-hidden border border-gray-200 shadow-2xs flex items-center justify-center shrink-0" title="English">
            <svg viewBox="0 0 60 30" className="w-full h-full object-cover">
              <clipPath id="s">
                <path d="M0,0 v30 h60 v-30 z"/>
              </clipPath>
              <clipPath id="t">
                <path d="M30,15 h30 v15 z v15 h-30 z h-30 v-15 z v-15 h30 z"/>
              </clipPath>
              <g clipPath="url(#s)">
                <path d="M0,0 v30 h60 v-30 z" fill="#012169"/>
                <path d="M0,0 L60,30 M60,0 L0,30" stroke="#fff" strokeWidth="6"/>
                <path d="M0,0 L60,30 M60,0 L0,30" clipPath="url(#t)" stroke="#C8102E" strokeWidth="4"/>
                <path d="M30,0 v30 M0,15 h60" stroke="#fff" strokeWidth="10"/>
                <path d="M30,0 v30 M0,15 h60" stroke="#C8102E" strokeWidth="6"/>
              </g>
            </svg>
          </div>

          <button
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle menu"
            className="w-7 h-7 rounded-full bg-[#2147c9] hover:bg-[#173aa9] text-white flex items-center justify-center transition-all shadow-sm"
          >
            {menuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
          </button>

          {menuOpen && (
            <div className="absolute top-12 right-0 bg-white shadow-xl border border-gray-100 rounded-2xl py-2 w-52 text-sm font-bold z-50 flex flex-col overflow-hidden animate-in fade-in slide-in-from-top-2">
              <div className="px-4 py-2 bg-red-50 border-b border-red-100 text-xs text-[#c41e1e] font-extrabold flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-[#c41e1e] animate-pulse" />
                Coastbus East Africa
              </div>
              <button onClick={() => setMenuOpen(false)} className="w-full text-left px-4 py-3 hover:bg-red-50 hover:text-[#c41e1e] transition-colors">Track My Ticket</button>
              <button onClick={() => setMenuOpen(false)} className="w-full text-left px-4 py-3 hover:bg-red-50 hover:text-[#c41e1e] transition-colors">Bus Routes &amp; Fares</button>
              <button onClick={() => setMenuOpen(false)} className="w-full text-left px-4 py-3 hover:bg-red-50 hover:text-[#c41e1e] transition-colors">Terms &amp; Conditions</button>
              <div className="h-px bg-gray-100 my-1 w-full" />
              <button onClick={() => setMenuOpen(false)} className="w-full text-left px-4 py-3 hover:bg-red-50 hover:text-[#c41e1e] transition-colors">24/7 WhatsApp Support</button>
            </div>
          )}
        </div>

        {/* Desktop right side — UK flag visible on desktop too */}
        <div className="hidden md:flex items-center gap-2">
          <div className="w-6 h-6 rounded-full overflow-hidden border border-gray-200 shadow-2xs flex items-center justify-center shrink-0" title="English">
            <svg viewBox="0 0 60 30" className="w-full h-full object-cover">
              <clipPath id="sd">
                <path d="M0,0 v30 h60 v-30 z"/>
              </clipPath>
              <clipPath id="td">
                <path d="M30,15 h30 v15 z v15 h-30 z h-30 v-15 z v-15 h30 z"/>
              </clipPath>
              <g clipPath="url(#sd)">
                <path d="M0,0 v30 h60 v-30 z" fill="#012169"/>
                <path d="M0,0 L60,30 M60,0 L0,30" stroke="#fff" strokeWidth="6"/>
                <path d="M0,0 L60,30 M60,0 L0,30" clipPath="url(#td)" stroke="#C8102E" strokeWidth="4"/>
                <path d="M30,0 v30 M0,15 h60" stroke="#fff" strokeWidth="10"/>
                <path d="M30,0 v30 M0,15 h60" stroke="#C8102E" strokeWidth="6"/>
              </g>
            </svg>
          </div>
        </div>
      </header>
    </div>
  );
}

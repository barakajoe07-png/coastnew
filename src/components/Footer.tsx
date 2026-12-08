import { useState } from 'react';
import { Mail, ChevronDown } from 'lucide-react';
import TahmeedLogo from './TahmeedLogo';
import { TravlerLogo, VolticLogo, AppStoreBadges } from './PartnerLogos';

/** All 65 GSC-indexed route pages grouped for SEO crawlability */
const ROUTE_GROUPS: { heading: string; routes: { label: string; slug: string }[] }[] = [
  {
    heading: 'Nairobi Routes',
    routes: [
      { label: 'Nairobi → Mombasa', slug: 'nairobi-to-mombasa' },
      { label: 'Nairobi → Kampala', slug: 'nairobi-to-kampala' },
      { label: 'Nairobi → Lamu', slug: 'nairobi-to-lamu' },
      { label: 'Nairobi → Malindi', slug: 'nairobi-to-malindi' },
      { label: 'Nairobi → Mtwapa', slug: 'nairobi-to-mtwapa' },
      { label: 'Nairobi → Kilifi', slug: 'nairobi-to-kilifi' },
    ],
  },
  {
    heading: 'From Mombasa',
    routes: [
      { label: 'Mombasa → Nairobi', slug: 'mombasa-to-nairobi' },
      { label: 'Mombasa → Lamu', slug: 'mombasa-to-lamu' },
      { label: 'Mombasa → Kisumu', slug: 'mombasa-to-kisumu' },
      { label: 'Mombasa → Mtwapa', slug: 'mombasa-to-mtwapa' },
      { label: 'Mombasa → Malaba', slug: 'mombasa-to-malaba' },
      { label: 'Mombasa → Kitui', slug: 'mombasa-to-kitui' },
      { label: 'Mombasa → Migori', slug: 'mombasa-to-migori' },
      { label: 'Mombasa → Mumias', slug: 'mombasa-to-mumias' },
    ],
  },
  {
    heading: 'Western Kenya',
    routes: [
      { label: 'Kisumu → Nairobi', slug: 'kisumu-to-nairobi' },
      { label: 'Kisumu → Mombasa', slug: 'kisumu-to-mombasa' },
      { label: 'Eldoret → Nairobi', slug: 'eldoret-to-nairobi' },
      { label: 'Eldoret → Mombasa', slug: 'eldoret-to-mombasa' },
      { label: 'Eldoret → Kampala', slug: 'eldoret-to-kampala' },
      { label: 'Kakamega → Nairobi', slug: 'kakamega-to-nairobi' },
      { label: 'Kakamega → Mombasa', slug: 'kakamega-to-mombasa' },
      { label: 'Bungoma → Mombasa', slug: 'bungoma-to-mombasa' },
      { label: 'Busia → Nairobi', slug: 'busia-to-nairobi' },
      { label: 'Busia → Mombasa', slug: 'busia-to-mombasa' },
      { label: 'Malaba → Nairobi', slug: 'malaba-to-nairobi' },
      { label: 'Malaba → Mombasa', slug: 'malaba-to-mombasa' },
      { label: 'Webuye → Nairobi', slug: 'webuye-to-nairobi' },
      { label: 'Kitale → Mombasa', slug: 'kitale-to-mombasa' },
    ],
  },
  {
    heading: 'Nyanza & Rift',
    routes: [
      { label: 'Kisii → Nairobi', slug: 'kisii-to-nairobi' },
      { label: 'Kisii → Mombasa', slug: 'kisii-to-mombasa' },
      { label: 'Homa Bay → Nairobi', slug: 'homa-bay-to-nairobi' },
      { label: 'Kendu Bay → Nairobi', slug: 'kendu-bay-to-nairobi' },
      { label: 'Siaya → Nairobi', slug: 'siaya-to-nairobi' },
      { label: 'Mbita → Nairobi', slug: 'mbita-to-nairobi' },
      { label: 'Oyugis → Nairobi', slug: 'oyugis-to-nairobi' },
      { label: 'Bondo → Nairobi', slug: 'bondo-to-nairobi' },
      { label: 'Usenge → Nairobi', slug: 'usenge-to-nairobi' },
      { label: 'Nyadorera → Nairobi', slug: 'nyadorera-to-nairobi' },
      { label: 'Nakuru → Nairobi', slug: 'nakuru-to-nairobi' },
      { label: 'Nakuru → Mombasa', slug: 'nakuru-to-mombasa' },
      { label: 'Kericho → Nairobi', slug: 'kericho-to-nairobi' },
      { label: 'Bomet → Nairobi', slug: 'bomet-to-nairobi' },
    ],
  },
  {
    heading: 'Eastern & Coast',
    routes: [
      { label: 'Meru → Nairobi', slug: 'meru-to-nairobi' },
      { label: 'Embu → Nairobi', slug: 'embu-to-nairobi' },
      { label: 'Chuka → Nairobi', slug: 'chuka-to-nairobi' },
      { label: 'Kathwana → Nairobi', slug: 'kathwana-to-nairobi' },
      { label: 'Isiolo → Nairobi', slug: 'isiolo-to-nairobi' },
      { label: 'Nanyuki → Nairobi', slug: 'nanyuki-to-nairobi' },
      { label: 'Nyeri → Nairobi', slug: 'nyeri-to-nairobi' },
      { label: 'Thika → Nairobi', slug: 'thika-to-nairobi' },
      { label: 'Kitui → Mombasa', slug: 'kitui-to-mombasa' },
      { label: 'Malindi → Mombasa', slug: 'malindi-to-mombasa' },
      { label: 'Malindi → Nairobi', slug: 'malindi-to-nairobi' },
      { label: 'Mtwapa → Mombasa', slug: 'mtwapa-to-mombasa' },
      { label: 'Mtwapa → Nairobi', slug: 'mtwapa-to-nairobi' },
      { label: 'Lamu → Mombasa', slug: 'lamu-to-mombasa' },
      { label: 'Lamu → Nairobi', slug: 'lamu-to-nairobi' },
    ],
  },
  {
    heading: 'Other Routes',
    routes: [
      { label: 'Kampala → Nairobi', slug: 'kampala-to-nairobi' },
      { label: 'Port Victoria → Nairobi', slug: 'port-victoria-to-nairobi' },
      { label: 'Kehancha → Nairobi', slug: 'kehancha-to-nairobi' },
      { label: 'Sirare → Nairobi', slug: 'sirare-to-nairobi' },
    ],
  },
];

export default function Footer() {
  const [showRoutes, setShowRoutes] = useState(false);

  return (
    <footer className="w-full bg-[#18181b] text-gray-300">
      {/* 1. Phone App Promo Section on Light/White Container before Dark Section */}
      <div className="bg-white pt-8 pb-10 px-4 text-center border-t border-gray-100 flex flex-col items-center">
        {/* Smartphone mockup */}
        <div className="w-56 h-36 rounded-t-3xl border-4 border-b-0 border-neutral-900 bg-white shadow-xl relative overflow-hidden flex flex-col items-center justify-center pt-3">
          {/* Top Speaker Notch */}
          <div className="absolute top-0 w-24 h-4 bg-neutral-900 rounded-b-xl flex items-center justify-center">
            <div className="w-8 h-1 bg-neutral-700 rounded-full" />
          </div>
          {/* Logo inside Phone */}
          <div className="mt-4 scale-110">
            <TravlerLogo className="h-9" />
          </div>
        </div>

        {/* Stacked Badges directly under the phone */}
        <div className="mt-5 w-56 flex flex-col gap-2">
          <AppStoreBadges stacked={true} />
        </div>
      </div>

      {/* 2. Deep Dark Footer Ending (matching the target screenshot) */}
      <div className="bg-[#18181b] px-4 pt-10 pb-28 flex flex-col items-center text-center">
        {/* Tahmeed Logo */}
        <div className="mb-6 flex justify-center">
          <TahmeedLogo />
        </div>

        {/* Travler Partner Logo */}
        <div className="mb-5 flex justify-center">
          <TravlerLogo className="h-7 brightness-110" />
        </div>

        {/* Voltic Partner Logo */}
        <div className="mb-6 flex justify-center">
          <VolticLogo className="h-7" />
        </div>

        {/* App Download Badges (Horizontal) */}
        <div className="mb-7 flex flex-col items-center gap-3">
          <span className="text-sm font-bold text-white tracking-tight">Download App</span>
          <AppStoreBadges stacked={false} />
        </div>

        {/* Email Envelope Icon */}
        <a
          href="mailto:info@tahmeedexpress.com"
          className="inline-flex items-center gap-2 text-gray-300 hover:text-white transition-colors mb-6 text-sm"
          title="Email info@tahmeedexpress.com"
        >
          <Mail className="w-4 h-4 shrink-0" />
          <span>info@tahmeedexpress.com</span>
        </a>

        {/* Primary Navigation Links */}
        <nav className="flex flex-wrap items-center justify-center gap-x-4 gap-y-2 text-xs font-bold text-gray-300 mb-6 max-w-sm">
          <a href="/routes/" className="hover:text-red-400 transition-colors">About</a>
          <a href="/book-bus-ticket-online/" className="hover:text-red-400 transition-colors">Print Ticket</a>
          <a href="https://wa.me/254182150889" target="_blank" rel="noreferrer" className="hover:text-red-400 transition-colors">Get In Touch</a>
          <a href="/faq/" className="hover:text-red-400 transition-colors">Terms</a>
          <a href="/faq/" className="hover:text-red-400 transition-colors">Privacy Policy</a>
        </nav>

        {/* Social Icons (Facebook, X, LinkedIn) */}
        <div className="flex items-center justify-center gap-4 text-gray-400 mb-6">
          {/* Facebook */}
          <a
            href="https://facebook.com"
            target="_blank"
            rel="noreferrer"
            aria-label="Facebook"
            className="w-8 h-8 rounded-full bg-neutral-800 hover:bg-neutral-700 hover:text-white flex items-center justify-center transition-all border border-neutral-700/50"
          >
            <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
              <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
            </svg>
          </a>

          {/* X / Twitter */}
          <a
            href="https://x.com"
            target="_blank"
            rel="noreferrer"
            aria-label="X (formerly Twitter)"
            className="w-8 h-8 rounded-full bg-neutral-800 hover:bg-neutral-700 hover:text-white flex items-center justify-center transition-all border border-neutral-700/50"
          >
            <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24">
              <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
            </svg>
          </a>

          {/* LinkedIn */}
          <a
            href="https://linkedin.com"
            target="_blank"
            rel="noreferrer"
            aria-label="LinkedIn"
            className="w-8 h-8 rounded-full bg-neutral-800 hover:bg-neutral-700 hover:text-white flex items-center justify-center transition-all border border-neutral-700/50"
          >
            <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24">
              <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" />
            </svg>
          </a>
        </div>

        {/* Copyright notice */}
        <div className="text-[10px] text-gray-500 max-w-xs leading-relaxed mb-4">
          <p>© {new Date().getFullYear()} Tahmeed Coach. All rights reserved.</p>
          <p className="text-gray-600 mt-1">Online booking technology powered by Travler &amp; Voltic.</p>
        </div>

        {/* Collapsible 65-route GSC SEO directory */}
        <div className="w-full max-w-sm mt-3 pt-3 border-t border-neutral-800/80">
          <button
            onClick={() => setShowRoutes(!showRoutes)}
            className="inline-flex items-center gap-1.5 text-[10px] font-bold text-gray-400 hover:text-white uppercase tracking-wider transition-colors py-1 px-2 rounded-md hover:bg-neutral-800"
          >
            <span>Tahmeed Bus Routes Directory (65 Routes)</span>
            <ChevronDown
              className={`w-3.5 h-3.5 transition-transform duration-200 ${
                showRoutes ? 'rotate-180' : ''
              }`}
            />
          </button>

          {showRoutes && (
            <div className="mt-4 text-left space-y-3.5 pt-2">
              {ROUTE_GROUPS.map((group) => (
                <div key={group.heading}>
                  <h4 className="text-[9px] font-black uppercase tracking-widest text-gray-400 mb-1 px-1">
                    {group.heading}
                  </h4>
                  <div className="flex flex-wrap gap-x-3 gap-y-1">
                    {group.routes.map((r) => (
                      <a
                        key={r.slug}
                        href={`/routes/${r.slug}/`}
                        className="text-[10px] text-gray-400 hover:text-red-400 transition-colors"
                      >
                        {r.label}
                      </a>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </footer>
  );
}

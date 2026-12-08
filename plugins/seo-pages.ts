/**
 * Build-time generator for the crawlable, static half of the site.
 *
 * The booking app itself is a single-page app, so search engines only ever see one
 * document. This plugin emits a real HTML page per topic (fares, how to book, FAQ)
 * and per route, each with its own title, copy and structured data, then builds
 * sitemap.xml from exactly those pages so the sitemap can never drift from what
 * actually ships.
 */
import fs from 'node:fs';
import path from 'node:path';
import type { Plugin } from 'vite';
import type { RouteData } from '../src/data/routes.ts';
import {
  BOOKING_PATH,
  BRAND,
  CURRENCY,
  FAQ_PATH,
  FARES_PATH,
  LOGO_URL,
  OG_IMAGE_URL,
  ROUTES_PATH,
  SITE_NAME,
  SITE_URL,
  SUPPORT_EMAIL,
  WHATSAPP_NUMBER,
  allRoutes,
  countryOf,
  departureSummary,
  fareLabel,
  findReturnRoute,
  formatMoney,
  isOvernight,
  parseFare,
  routeFaqs,
  routePath,
  routePriority,
  siteFaqs,
  type Faq,
} from '../src/data/seo.ts';

interface GeneratedPage {
  /** Site-relative URL, always with a trailing slash. */
  url: string;
  html: string;
  changefreq: string;
  priority: string;
}

const esc = (value: string) =>
  value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');

const abs = (urlPath: string) => `${SITE_URL}${urlPath}`;

const whatsappLink = (message: string) =>
  `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;

const bookingAppLink = (route?: RouteData) =>
  route ? `/?from=${encodeURIComponent(route.origin)}&to=${encodeURIComponent(route.destination)}` : '/';

const STYLES = `
:root{--red:#d97706;--navy:#0b0f19;--ink:#0f172a;--muted:#64748b;--line:#e2e8f0;--bg:#f8fafc;--green:#059669}
*{box-sizing:border-box}
body{margin:0;background:var(--bg);color:var(--ink);font-family:ui-sans-serif,system-ui,-apple-system,"Segoe UI",Roboto,Helvetica,Arial,sans-serif;line-height:1.65;-webkit-font-smoothing:antialiased}
a{color:var(--red)}
.wrap{max-width:860px;margin:0 auto;padding:0 20px}
header.site{background:#fff;border-bottom:1px solid var(--line);position:sticky;top:0;z-index:10}
header.site .wrap{display:flex;align-items:center;justify-content:space-between;gap:16px;min-height:64px;flex-wrap:wrap}
.brand{display:flex;align-items:center;gap:10px;font-weight:900;letter-spacing:-.02em;color:var(--ink);text-decoration:none;font-size:19px}
.brand img{width:34px;height:34px;border-radius:9px;object-fit:cover}
nav.site a{display:inline-block;margin-left:18px;font-size:14px;font-weight:700;color:var(--muted);text-decoration:none}
nav.site a:hover,nav.site a[aria-current]{color:var(--red)}
.crumbs{font-size:12.5px;color:var(--muted);padding:16px 0 0}
.crumbs a{color:var(--muted);text-decoration:none}
.crumbs a:hover{color:var(--red)}
main{padding-bottom:56px}
h1{font-size:clamp(26px,4.4vw,38px);line-height:1.2;letter-spacing:-.03em;margin:14px 0 10px;font-weight:900}
h2{font-size:22px;letter-spacing:-.02em;margin:38px 0 12px;font-weight:800}
h3{font-size:16px;margin:22px 0 6px;font-weight:800}
p{margin:0 0 14px}
.lede{font-size:17px;color:#334155}
.eyebrow{display:inline-block;background:#fef3c7;color:var(--red);font-size:11px;font-weight:800;letter-spacing:.08em;text-transform:uppercase;padding:5px 11px;border-radius:999px}
.card{background:#fff;border:1px solid var(--line);border-radius:16px;padding:20px;margin:18px 0}
.grid{display:grid;gap:12px;grid-template-columns:repeat(auto-fit,minmax(190px,1fr))}
.stat{background:#fff;border:1px solid var(--line);border-radius:14px;padding:14px 16px}
.stat .k{font-size:11px;text-transform:uppercase;letter-spacing:.07em;color:var(--muted);font-weight:800}
.stat .v{font-size:19px;font-weight:900;letter-spacing:-.02em;margin-top:2px}
.stat .v.price{color:var(--green)}
.cta{display:inline-block;background:var(--red);color:#fff;font-weight:800;text-decoration:none;padding:13px 22px;border-radius:999px;margin:6px 10px 6px 0}
.cta.alt{background:var(--navy)}
.cta:hover{filter:brightness(1.08)}
table{width:100%;border-collapse:collapse;background:#fff;font-size:14.5px}
.tablewrap{overflow-x:auto;border:1px solid var(--line);border-radius:14px;margin:16px 0}
th,td{text-align:left;padding:11px 14px;border-bottom:1px solid var(--line);white-space:nowrap}
th{background:#f1f5f9;font-size:12px;text-transform:uppercase;letter-spacing:.06em;color:#475569}
tr:last-child td{border-bottom:0}
td.price{color:var(--green);font-weight:800}
ol.steps{padding-left:20px;margin:0}
ol.steps li{margin-bottom:10px}
details{background:#fff;border:1px solid var(--line);border-radius:14px;padding:14px 18px;margin-bottom:10px}
details summary{font-weight:800;cursor:pointer;font-size:15px}
details p{margin:10px 0 0;color:#475569;font-size:15px}
ul.links{list-style:none;padding:0;margin:0;display:grid;gap:8px;grid-template-columns:repeat(auto-fit,minmax(230px,1fr))}
ul.links a{display:block;background:#fff;border:1px solid var(--line);border-radius:12px;padding:11px 14px;text-decoration:none;font-weight:700;font-size:14.5px}
ul.links a:hover{border-color:var(--navy)}
ul.links span{display:block;font-weight:600;font-size:12.5px;color:var(--muted)}
footer.site{background:#111827;color:#cbd5e1;padding:34px 0;font-size:14px}
footer.site a{color:#fff}
footer.site .cols{display:grid;gap:22px;grid-template-columns:repeat(auto-fit,minmax(200px,1fr))}
footer.site h4{margin:0 0 8px;font-size:13px;text-transform:uppercase;letter-spacing:.07em;color:#94a3b8}
footer.site ul{list-style:none;padding:0;margin:0}
footer.site li{margin-bottom:5px}
footer.site .fine{margin-top:26px;padding-top:18px;border-top:1px solid #1f2937;font-size:12px;color:#94a3b8}
`.trim();

const navLinks: Array<[string, string]> = [
  ['/', 'Book'],
  [ROUTES_PATH, 'Routes'],
  [FARES_PATH, 'Fares'],
  [BOOKING_PATH, 'How to book'],
  [FAQ_PATH, 'FAQ'],
];

const organizationSchema = {
  '@type': 'TravelAgency',
  '@id': `${SITE_URL}/#organization`,
  name: SITE_NAME,
  url: SITE_URL,
  logo: LOGO_URL,
  image: OG_IMAGE_URL,
  description: `Online bus ticket booking for ${BRAND} services across Kenya and East Africa.`,
  areaServed: [
    { '@type': 'Country', name: 'Kenya' },
    { '@type': 'Country', name: 'Uganda' },
  ],
  email: SUPPORT_EMAIL,
  telephone: `+${WHATSAPP_NUMBER}`,
  priceRange: `${CURRENCY} 300 – ${CURRENCY} 6,600`,
  currenciesAccepted: CURRENCY,
};

const breadcrumbSchema = (trail: Array<[string, string]>) => ({
  '@type': 'BreadcrumbList',
  itemListElement: trail.map(([url, name], i) => ({
    '@type': 'ListItem',
    position: i + 1,
    name,
    item: abs(url),
  })),
});

const faqSchema = (faqs: Faq[]) => ({
  '@type': 'FAQPage',
  mainEntity: faqs.map((f) => ({
    '@type': 'Question',
    name: f.q,
    acceptedAnswer: { '@type': 'Answer', text: f.a },
  })),
});

const busTripSchema = (route: RouteData) => {
  const { standard, vip, hasRange } = parseFare(route.fare);
  return {
    '@type': 'BusTrip',
    name: `${route.origin} to ${route.destination} bus`,
    description: `${BRAND} bus service from ${route.origin} to ${route.destination}, a journey of about ${route.duration}.`,
    url: abs(routePath(route)),
    provider: { '@id': `${SITE_URL}/#organization` },
    departureBusStop: {
      '@type': 'BusStation',
      name: `${route.origin} bus terminal`,
      address: { '@type': 'PostalAddress', addressLocality: route.origin, addressCountry: countryOf(route.origin) },
    },
    arrivalBusStop: {
      '@type': 'BusStation',
      name: `${route.destination} bus terminal`,
      address: {
        '@type': 'PostalAddress',
        addressLocality: route.destination,
        addressCountry: countryOf(route.destination),
      },
    },
    offers: hasRange
      ? {
          '@type': 'AggregateOffer',
          priceCurrency: CURRENCY,
          lowPrice: standard,
          highPrice: vip,
          offerCount: 2,
          availability: 'https://schema.org/InStock',
          url: abs(routePath(route)),
        }
      : {
          '@type': 'Offer',
          priceCurrency: CURRENCY,
          price: standard,
          availability: 'https://schema.org/InStock',
          url: abs(routePath(route)),
        },
  };
};

interface ShellOptions {
  url: string;
  title: string;
  description: string;
  keywords: string;
  trail: Array<[string, string]>;
  schemas: object[];
  body: string;
}

const shell = ({ url, title, description, keywords, trail, schemas, body }: ShellOptions) => {
  const graph = {
    '@context': 'https://schema.org',
    '@graph': [organizationSchema, breadcrumbSchema(trail), ...schemas],
  };
  const crumbs = trail
    .map(([href, name], i) =>
      i === trail.length - 1 ? `<span>${esc(name)}</span>` : `<a href="${href}">${esc(name)}</a>`,
    )
    .join(' <span aria-hidden="true">›</span> ');

  return `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>${esc(title)}</title>
<meta name="description" content="${esc(description)}">
<meta name="keywords" content="${esc(keywords)}">
<meta name="robots" content="index,follow,max-image-preview:large,max-snippet:-1">
<meta name="theme-color" content="#b90812">
<link rel="canonical" href="${abs(url)}">
<link rel="icon" type="image/jpeg" href="/coastbus-favicon.jpg">
<link rel="apple-touch-icon" sizes="180x180" href="/coastbus-favicon.jpg">
<meta property="og:type" content="website">
<meta property="og:site_name" content="${esc(SITE_NAME)}">
<meta property="og:locale" content="en_KE">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(description)}">
<meta property="og:url" content="${abs(url)}">
<meta property="og:image" content="${OG_IMAGE_URL}">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="${esc(title)}">
<meta name="twitter:description" content="${esc(description)}">
<meta name="twitter:image" content="${OG_IMAGE_URL}">
<style>${STYLES}</style>
<script type="application/ld+json">${JSON.stringify(graph)}</script>
</head>
<body>
<header class="site">
  <div class="wrap">
    <a class="brand" href="/"><img src="/coastbus-logo.png" alt="${esc(BRAND)} logo" width="34" height="34" style="border-radius:6px">${esc(BRAND)}</a>
    <nav class="site">${navLinks
      .map(([href, label]) => `<a href="${href}"${href === url ? ' aria-current="page"' : ''}>${esc(label)}</a>`)
      .join('')}</nav>
  </div>
</header>
<main>
  <div class="wrap">
    <nav class="crumbs" aria-label="Breadcrumb">${crumbs}</nav>
${body}
  </div>
</main>
<footer class="site">
  <div class="wrap">
    <div class="cols">
      <div>
        <h4>Book</h4>
        <ul>
          <li><a href="/">Bus booking app</a></li>
          <li><a href="${BOOKING_PATH}">How to book online</a></li>
          <li><a href="${ROUTES_PATH}">All bus routes</a></li>
          <li><a href="${FARES_PATH}">Bus fares &amp; prices</a></li>
          <li><a href="${FAQ_PATH}">Frequently asked questions</a></li>
        </ul>
      </div>
      <div>
        <h4>Popular routes</h4>
        <ul>${allRoutes
          .filter(
            (r) =>
              (r.origin === 'Nairobi' && ['Mombasa', 'Kampala', 'Lamu', 'Mtwapa'].includes(r.destination)) ||
              (r.origin === 'Mombasa' && r.destination === 'Nairobi'),
          )
          .map((r) => `<li><a href="${routePath(r)}">${esc(r.origin)} to ${esc(r.destination)}</a></li>`)
          .join('')}</ul>
      </div>
      <div>
        <h4>Support</h4>
        <ul>
          <li><a href="https://wa.me/${WHATSAPP_NUMBER}" rel="noopener">WhatsApp +${WHATSAPP_NUMBER}</a></li>
          <li><a href="mailto:${SUPPORT_EMAIL}">${SUPPORT_EMAIL}</a></li>
        </ul>
      </div>
    </div>
    <p class="fine">© ${new Date().getFullYear()} ${esc(SITE_NAME)}. Fares are indicative and confirmed at booking.</p>
  </div>
</footer>
</body>
</html>`;
};

const faqBlock = (faqs: Faq[], heading: string) => `
    <h2>${esc(heading)}</h2>
${faqs
  .map(
    (f) => `    <details><summary>${esc(f.q)}</summary><p>${esc(f.a)}</p></details>`,
  )
  .join('\n')}`;

const routeLinkList = (routes: RouteData[]) => `
    <ul class="links">
${routes
  .map(
    (r) =>
      `      <li><a href="${routePath(r)}">${esc(r.origin)} to ${esc(r.destination)}<span>${esc(
        fareLabel(r.fare),
      )} · ${esc(r.duration)}</span></a></li>`,
  )
  .join('\n')}
    </ul>`;

const fareTable = (routes: RouteData[]) => `
    <div class="tablewrap">
    <table>
      <thead><tr><th>Route</th><th>Standard fare</th><th>VIP fare</th><th>Journey time</th><th>Book</th></tr></thead>
      <tbody>
${routes
  .map((r) => {
    const { standard, vip } = parseFare(r.fare);
    return `        <tr><td><a href="${routePath(r)}">${esc(r.origin)} to ${esc(r.destination)}</a></td><td class="price">${CURRENCY} ${formatMoney(
      standard,
    )}</td><td class="price">${CURRENCY} ${formatMoney(vip)}</td><td>${esc(r.duration)}</td><td><a href="${bookingAppLink(
      r,
    )}">Book</a></td></tr>`;
  })
  .join('\n')}
      </tbody>
    </table>
    </div>`;

/* ---------------------------------------------------------------- route page */

const routePage = (route: RouteData): GeneratedPage => {
  const { standard, vip, hasRange } = parseFare(route.fare);
  const back = findReturnRoute(route);
  const pair = `${route.origin} to ${route.destination}`;
  const faqs = routeFaqs(route);
  const fromSameOrigin = allRoutes
    .filter((r) => r.origin === route.origin && r.destination !== route.destination)
    .slice(0, 6);
  const toSameDestination = allRoutes
    .filter((r) => r.destination === route.destination && r.origin !== route.origin)
    .slice(0, 6);

  const body = `
    <span class="eyebrow">${esc(countryOf(route.origin))} · Bus ticket booking</span>
    <h1>${esc(pair)} Bus — Book Tickets from ${CURRENCY} ${formatMoney(standard)}</h1>
    <p class="lede">Book your ${esc(pair)} bus ticket online with ${esc(BRAND)}. Fares are ${esc(
      fareLabel(route.fare),
    )} depending on seat class, the journey takes about ${esc(
      route.duration,
    )}, and you choose your own seat before you pay.</p>
    <p><a class="cta" href="${bookingAppLink(route)}">Book ${esc(pair)} online</a>
       <a class="cta alt" href="${whatsappLink(
         `Hello Coastbus, I would like to book a bus ticket from ${route.origin} to ${route.destination}.`,
       )}" rel="noopener">Book on WhatsApp</a></p>

    <h2>${esc(pair)} bus fares</h2>
    <div class="grid">
      <div class="stat"><div class="k">Standard seat</div><div class="v price">${CURRENCY} ${formatMoney(
        standard,
      )}</div></div>
      <div class="stat"><div class="k">VIP seat</div><div class="v price">${CURRENCY} ${formatMoney(vip)}</div></div>
      <div class="stat"><div class="k">Round trip from</div><div class="v price">${CURRENCY} ${formatMoney(
        standard * 2,
      )}</div></div>
      <div class="stat"><div class="k">Journey time</div><div class="v">${esc(route.duration)}</div></div>
    </div>
    <p>${
      hasRange
        ? `The ${esc(pair)} fare range reflects seat class. Standard seats are ${CURRENCY} ${formatMoney(
            standard,
          )}, while VIP seats in the front two rows — the widest recline and the most legroom on the coach — are ${CURRENCY} ${formatMoney(
            vip,
          )}. Every seat shows its exact price on the seat map before you confirm.`
        : `${esc(pair)} is a flat ${CURRENCY} ${formatMoney(
            standard,
          )} fare, so every seat on the coach costs the same. Pick whichever seat you prefer on the seat map before you confirm.`
    }</p>

    <h2>${esc(pair)} bus schedule</h2>
    <div class="tablewrap">
    <table>
      <tbody>
        <tr><th>Departure city</th><td>${esc(route.origin)}, ${esc(countryOf(route.origin))}</td></tr>
        <tr><th>Arrival city</th><td>${esc(route.destination)}, ${esc(countryOf(route.destination))}</td></tr>
        <tr><th>Journey time</th><td>${esc(route.duration)}</td></tr>
        <tr><th>Departures</th><td>${esc(departureSummary(route))}</td></tr>
        <tr><th>Service type</th><td>${
          isOvernight(route) ? 'Overnight long-distance coach' : 'Daytime express coach'
        }</td></tr>
        <tr><th>Onboard</th><td>Free Wi-Fi, power outlets, extra legroom, VIP seating</td></tr>
        <tr><th>Fare range</th><td>${esc(fareLabel(route.fare))}</td></tr>
      </tbody>
    </table>
    </div>

    <h2>How to book the ${esc(pair)} bus online</h2>
    <div class="card">
      <ol class="steps">
        <li>Open the <a href="${bookingAppLink(
          route,
        )}">booking form</a> — ${esc(route.origin)} and ${esc(route.destination)} are already selected.</li>
        <li>Pick your travel date and choose one way or round trip, then search.</li>
        <li>Choose a departure time and pick your seats on the live seat map, standard or VIP.</li>
        <li>Add passenger details and your pickup point, then confirm — a ${esc(
          BRAND,
        )} agent completes ticketing with you on WhatsApp.</li>
      </ol>
      <p style="margin-top:14px"><a href="${BOOKING_PATH}">See the full booking guide</a></p>
    </div>
${faqBlock(faqs, `${pair} bus — frequently asked questions`)}
${
  back
    ? `
    <h2>Return trip: ${esc(back.origin)} to ${esc(back.destination)}</h2>
    <p>Travelling back? The ${esc(back.origin)} to ${esc(back.destination)} bus is ${esc(
        fareLabel(back.fare),
      )} and takes about ${esc(back.duration)}. <a href="${routePath(back)}">See ${esc(
        back.origin,
      )} to ${esc(back.destination)} fares and schedule</a>.</p>`
    : ''
}
${
  fromSameOrigin.length
    ? `
    <h2>Other buses from ${esc(route.origin)}</h2>${routeLinkList(fromSameOrigin)}`
    : ''
}
${
  toSameDestination.length
    ? `
    <h2>Other buses to ${esc(route.destination)}</h2>${routeLinkList(toSameDestination)}`
    : ''
}
    <p style="margin-top:28px"><a href="${ROUTES_PATH}">Browse all ${allRoutes.length} routes</a> · <a href="${FARES_PATH}">Compare every fare</a> · <a href="${FAQ_PATH}">Read the FAQ</a></p>`;

  return {
    url: routePath(route),
    changefreq: 'weekly',
    priority: routePriority(route),
    html: shell({
      url: routePath(route),
      title: `${pair} Bus Ticket Booking | Fares from ${CURRENCY} ${formatMoney(standard)} | ${BRAND}`,
      description: `Book the ${pair} bus online. Fares ${fareLabel(route.fare)}, journey time ${
        route.duration
      }, seat selection, and instant WhatsApp confirmation with ${BRAND}.`,
      keywords: `${route.origin} to ${route.destination} bus, ${route.origin} ${route.destination} bus fare, ${pair} bus ticket, ${BRAND.toLowerCase()} booking, bus booking ${route.origin.toLowerCase()}`,
      trail: [
        ['/', 'Home'],
        [ROUTES_PATH, 'Routes'],
        [routePath(route), pair],
      ],
      schemas: [busTripSchema(route), faqSchema(faqs)],
      body,
    }),
  };
};

/* ------------------------------------------------------------- topic pages */

const faresPage = (): GeneratedPage => {
  const sorted = [...allRoutes].sort(
    (a, b) => a.origin.localeCompare(b.origin) || a.destination.localeCompare(b.destination),
  );
  const prices = allRoutes.map((r) => parseFare(r.fare));
  const min = Math.min(...prices.map((p) => p.standard));
  const max = Math.max(...prices.map((p) => p.vip));
  const faqs = [
    siteFaqs[1],
    siteFaqs[2],
    siteFaqs[3],
    siteFaqs[4],
    siteFaqs[9],
  ];

  const body = `
    <span class="eyebrow">Prices</span>
    <h1>${BRAND} Bus Fares &amp; Ticket Prices in Kenya (${new Date().getFullYear()})</h1>
    <p class="lede">The full ${esc(BRAND)} price list — standard and VIP fares in Kenyan shillings for all ${
      allRoutes.length
    } routes, with journey times and a direct booking link for each one. Fares run from ${CURRENCY} ${formatMoney(
      min,
    )} on short coastal hops to ${CURRENCY} ${formatMoney(max)} on the longest cross-country and cross-border trips.</p>
    <div class="grid">
      <div class="stat"><div class="k">Routes priced</div><div class="v">${allRoutes.length}</div></div>
      <div class="stat"><div class="k">Lowest fare</div><div class="v price">${CURRENCY} ${formatMoney(
        min,
      )}</div></div>
      <div class="stat"><div class="k">Highest fare</div><div class="v price">${CURRENCY} ${formatMoney(
        max,
      )}</div></div>
      <div class="stat"><div class="k">Currency</div><div class="v">${CURRENCY}</div></div>
    </div>
    <p><a class="cta" href="/">Check fares &amp; book now</a><a class="cta alt" href="${BOOKING_PATH}">How booking works</a></p>

    <h2>How ${esc(BRAND)} pricing works</h2>
    <p>Every route is priced per seat class. The <strong>standard fare</strong> is the entry price for a regular reclining seat. The <strong>VIP fare</strong> covers the front two rows, which have the widest recline and the most legroom. Where a route shows a single price, all seats cost the same. A round trip is simply double the one-way fare and can be booked in one go by switching the booking form to round trip.</p>
    <p>Prices below are the published fares used by the booking engine. The exact total for your seats, date and trip type is always shown before you confirm.</p>

    <h2>Full bus fare list — all ${allRoutes.length} routes</h2>${fareTable(sorted)}
${faqBlock(faqs, 'Bus fare questions')}
    <p style="margin-top:28px"><a href="${ROUTES_PATH}">Browse routes by city</a> · <a href="${FAQ_PATH}">More questions answered</a></p>`;

  return {
    url: FARES_PATH,
    changefreq: 'weekly',
    priority: '0.9',
    html: shell({
      url: FARES_PATH,
      title: `${BRAND} Bus Fares & Ticket Prices — All Routes in ${CURRENCY} | ${SITE_NAME}`,
      description: `Complete ${BRAND} bus fare list: standard and VIP ticket prices in ${CURRENCY} for all ${allRoutes.length} routes across Kenya and to Uganda, with journey times and instant online booking.`,
      keywords: `coastbus bus fares, coastbus ticket prices, bus fare kenya, nairobi mombasa bus fare, nairobi kampala bus price, bus ticket prices kenya, coastbus booking price`,
      trail: [
        ['/', 'Home'],
        [FARES_PATH, 'Bus fares'],
      ],
      schemas: [
        {
          '@type': 'ItemList',
          name: `${BRAND} bus fares by route`,
          numberOfItems: sorted.length,
          itemListElement: sorted.map((r, i) => {
            const { standard, vip, hasRange } = parseFare(r.fare);
            return {
              '@type': 'ListItem',
              position: i + 1,
              name: `${r.origin} to ${r.destination} bus fare`,
              url: abs(routePath(r)),
              item: {
                '@type': 'Offer',
                name: `${r.origin} to ${r.destination} bus ticket`,
                url: abs(routePath(r)),
                priceCurrency: CURRENCY,
                price: standard,
                ...(hasRange ? { priceSpecification: {
                  '@type': 'PriceSpecification',
                  priceCurrency: CURRENCY,
                  minPrice: standard,
                  maxPrice: vip,
                } } : {}),
                availability: 'https://schema.org/InStock',
              },
            };
          }),
        },
        faqSchema(faqs),
      ],
      body,
    }),
  };
};

const bookingPage = (): GeneratedPage => {
  const faqs = [siteFaqs[0], siteFaqs[8], siteFaqs[9], siteFaqs[11], siteFaqs[12], siteFaqs[13]];
  const steps = [
    {
      name: 'Choose your route and date',
      text: 'Open the booking form on the home page, select your departure city and destination from the dropdowns, pick your travel date and choose one way or round trip.',
    },
    {
      name: 'Search available departures',
      text: 'Tap search to see the departures running on your date, each with its departure time, coach type, rating and fare.',
    },
    {
      name: 'Pick your seats',
      text: 'Open the seat map for the departure you want. Taken seats are marked, and you can choose standard seats or VIP seats in the front two rows. The total updates as you select.',
    },
    {
      name: 'Add passenger and pickup details',
      text: 'Enter passenger name, phone number and ID, then choose your pickup and drop-off points from the stops served on your route, and note any luggage or medical needs.',
    },
    {
      name: 'Confirm on WhatsApp',
      text: `Confirm the booking and your fully formatted request opens in WhatsApp with a ${BRAND} booking agent on +${WHATSAPP_NUMBER}, who finalises payment and issues your ticket.`,
    },
  ];

  const body = `
    <span class="eyebrow">Booking guide</span>
    <h1>How to Book a ${BRAND} Bus Ticket Online</h1>
    <p class="lede">Booking a ${esc(
      BRAND,
    )} bus ticket takes a couple of minutes from your phone: choose your route and date, pick your seat on a live seat map, and confirm with a booking agent on WhatsApp. No account, no app download.</p>
    <p><a class="cta" href="/">Start booking now</a><a class="cta alt" href="${whatsappLink(
      'Hello Coastbus, I would like help booking a bus ticket.',
    )}" rel="noopener">Book on WhatsApp</a></p>

    <h2>Booking step by step</h2>
    <div class="card">
      <ol class="steps">
${steps.map((s) => `        <li><strong>${esc(s.name)}.</strong> ${esc(s.text)}</li>`).join('\n')}
      </ol>
    </div>

    <h2>What you need before you book</h2>
    <div class="grid">
      <div class="stat"><div class="k">Travel details</div><div class="v">Route &amp; date</div></div>
      <div class="stat"><div class="k">Passenger</div><div class="v">Name, phone, ID</div></div>
      <div class="stat"><div class="k">Boarding</div><div class="v">Pickup point</div></div>
      <div class="stat"><div class="k">Confirmation</div><div class="v">WhatsApp</div></div>
    </div>

    <h2>Choosing between standard and VIP seats</h2>
    <p>Every ${esc(
      BRAND,
    )} coach has VIP seating in the first two rows and standard reclining seats behind. VIP seats carry the higher fare shown on each route, standard seats the lower one. Both are marked clearly on the seat map, so you can compare the price of a specific seat before committing. Compare seat prices for every route on the <a href="${FARES_PATH}">bus fares page</a>.</p>

    <h2>Pickup and drop-off points</h2>
    <p>Rather than heading to a single terminal, you can board at the stop nearest you. Nairobi departures alone cover River Road, Tearoom, Eastleigh, South C, General Motors, Cabanas, Westlands, Kangemi, Kikuyu, Limuru, Naivasha, Nakuru, Mlolongo, Machakos Junction, Salama, Emali, Kibwezi and Mtito Andei among others. The stops available for your journey appear once you have chosen your route.</p>

    <h2>Booking a round trip</h2>
    <p>Switch the trip type to round trip before searching and the fare covers both directions. You can also book each leg separately from its own route page — every route page links to its return.</p>

    <h2>Getting your ticket</h2>
    <p>Once an agent confirms your booking on WhatsApp you have your ticket details in the chat, and the Print Ticket tab in the app lets you reprint a confirmed ticket whenever you need a copy for boarding.</p>
${faqBlock(faqs, 'Booking questions')}
    <h2>Popular routes to book</h2>${routeLinkList(
      allRoutes
        .filter(
          (r) =>
            (r.origin === 'Nairobi' && ['Mombasa', 'Kampala', 'Lamu', 'Mtwapa', 'Malindi', 'Kilifi'].includes(r.destination)) ||
            (r.destination === 'Nairobi' && ['Mombasa', 'Kisumu', 'Eldoret', 'Nakuru', 'Kampala'].includes(r.origin)),
        )
        .slice(0, 12),
    )}
    <p style="margin-top:28px"><a href="${ROUTES_PATH}">All routes</a> · <a href="${FARES_PATH}">All fares</a> · <a href="${FAQ_PATH}">FAQ</a></p>`;

  return {
    url: BOOKING_PATH,
    changefreq: 'monthly',
    priority: '0.9',
    html: shell({
      url: BOOKING_PATH,
      title: `How to Book a ${BRAND} Bus Ticket Online | Step-by-Step Guide`,
      description: `Book a ${BRAND} bus ticket online in minutes: choose your route and date, compare standard and VIP fares, pick your seat on a live seat map and confirm instantly on WhatsApp.`,
      keywords: `book coastbus bus ticket online, coastbus booking, online bus booking kenya, how to book bus ticket kenya, coastbus online booking, bus ticket booking whatsapp`,
      trail: [
        ['/', 'Home'],
        [BOOKING_PATH, 'How to book'],
      ],
      schemas: [
        {
          '@type': 'HowTo',
          name: `How to book a ${BRAND} bus ticket online`,
          description: `Step-by-step guide to booking a ${BRAND} bus ticket online, from choosing your route to receiving your ticket on WhatsApp.`,
          totalTime: 'PT5M',
          supply: [{ '@type': 'HowToSupply', name: 'Passenger name, phone number and ID' }],
          step: steps.map((s, i) => ({
            '@type': 'HowToStep',
            position: i + 1,
            name: s.name,
            text: s.text,
            url: `${abs(BOOKING_PATH)}#step-${i + 1}`,
          })),
        },
        faqSchema(faqs),
      ],
      body,
    }),
  };
};

const faqPage = (): GeneratedPage => {
  const body = `
    <span class="eyebrow">Help centre</span>
    <h1>${BRAND} Booking FAQ — Fares, Seats, Schedules &amp; Support</h1>
    <p class="lede">Answers to the questions passengers ask most about booking ${esc(
      BRAND,
    )} bus tickets online: what tickets cost, how seat classes differ, when buses leave, where you can board, and how to reach a human when you need one.</p>
    <p><a class="cta" href="/">Book a ticket</a><a class="cta alt" href="${whatsappLink(
      'Hello Coastbus, I have a question about booking.',
    )}" rel="noopener">Ask on WhatsApp</a></p>
${faqBlock(siteFaqs, 'Frequently asked questions')}
    <h2>Still need help?</h2>
    <div class="card">
      <p>WhatsApp is the fastest way to reach the booking team — message <a href="https://wa.me/${WHATSAPP_NUMBER}" rel="noopener">+${WHATSAPP_NUMBER}</a> for seat availability, schedule changes or help finishing a booking. For anything else, email <a href="mailto:${SUPPORT_EMAIL}">${SUPPORT_EMAIL}</a>.</p>
    </div>
    <h2>Keep exploring</h2>${routeLinkList(
      allRoutes.filter((r) => r.origin === 'Nairobi' || (r.destination === 'Nairobi' && r.origin === 'Mombasa')).slice(0, 8),
    )}
    <p style="margin-top:28px"><a href="${FARES_PATH}">Bus fares</a> · <a href="${BOOKING_PATH}">How to book</a> · <a href="${ROUTES_PATH}">All routes</a></p>`;

  return {
    url: FAQ_PATH,
    changefreq: 'monthly',
    priority: '0.8',
    html: shell({
      url: FAQ_PATH,
      title: `${BRAND} Booking FAQ | Bus Fares, Seats, Schedules & Support`,
      description: `Frequently asked questions about ${BRAND} online bus booking — ticket prices in ${CURRENCY}, standard vs VIP seats, departure times, pickup points, round trips and customer support.`,
      keywords: `coastbus faq, coastbus booking questions, bus booking help kenya, coastbus bus fares questions, coastbus customer care, bus ticket faq kenya`,
      trail: [
        ['/', 'Home'],
        [FAQ_PATH, 'FAQ'],
      ],
      schemas: [faqSchema(siteFaqs)],
      body,
    }),
  };
};

const routesIndexPage = (): GeneratedPage => {
  const origins = Array.from(new Set(allRoutes.map((r) => r.origin))).sort();
  const faqs = [siteFaqs[5], siteFaqs[4], siteFaqs[6], siteFaqs[7]];

  const body = `
    <span class="eyebrow">Route network</span>
    <h1>All ${BRAND} Bus Routes — Fares, Journey Times &amp; Booking</h1>
    <p class="lede">${esc(BRAND)} connects ${origins.length} departure cities across ${
      allRoutes.length
    } routes in Kenya and into Uganda. Pick your departure city below to see the fare, journey time and booking page for each destination.</p>
    <p><a class="cta" href="/">Book a ticket</a><a class="cta alt" href="${FARES_PATH}">Compare all fares</a></p>
${origins
  .map((origin) => {
    const routes = allRoutes.filter((r) => r.origin === origin);
    return `
    <h2 id="${origin.toLowerCase().replace(/\s+/g, '-')}">Buses from ${esc(origin)}</h2>${routeLinkList(routes)}`;
  })
  .join('\n')}
${faqBlock(faqs, 'Route questions')}
    <p style="margin-top:28px"><a href="${FARES_PATH}">Full fare table</a> · <a href="${BOOKING_PATH}">How to book</a> · <a href="${FAQ_PATH}">FAQ</a></p>`;

  return {
    url: ROUTES_PATH,
    changefreq: 'weekly',
    priority: '0.9',
    html: shell({
      url: ROUTES_PATH,
      title: `All ${BRAND} Bus Routes in Kenya & East Africa | Fares & Schedules`,
      description: `Every ${BRAND} bus route — ${allRoutes.length} city pairs across Kenya and to Uganda with fares in ${CURRENCY}, journey times and online booking for each route.`,
      keywords: `coastbus bus routes, bus routes kenya, nairobi bus routes, mombasa bus routes, kenya bus network, coastbus destinations, bus to kampala`,
      trail: [
        ['/', 'Home'],
        [ROUTES_PATH, 'Routes'],
      ],
      schemas: [
        {
          '@type': 'ItemList',
          name: `${BRAND} bus routes`,
          numberOfItems: allRoutes.length,
          itemListElement: allRoutes.map((r, i) => ({
            '@type': 'ListItem',
            position: i + 1,
            name: `${r.origin} to ${r.destination} bus`,
            url: abs(routePath(r)),
          })),
        },
        faqSchema(faqs),
      ],
      body,
    }),
  };
};

/* ------------------------------------------------------------------ sitemap */

const sitemapXml = (pages: GeneratedPage[], lastmod: string) => `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <!-- Booking app -->
  <url>
    <loc>${SITE_URL}/</loc>
    <lastmod>${lastmod}</lastmod>
    <changefreq>daily</changefreq>
    <priority>1.0</priority>
  </url>
${pages
  .map(
    (p) => `  <url>
    <loc>${abs(p.url)}</loc>
    <lastmod>${lastmod}</lastmod>
    <changefreq>${p.changefreq}</changefreq>
    <priority>${p.priority}</priority>
  </url>`,
  )
  .join('\n')}
</urlset>
`;

const robotsTxt = () => `# ${SITE_NAME}
User-agent: *
Allow: /

Sitemap: ${SITE_URL}/sitemap.xml
`;

/** Every page this build produces, in sitemap order. */
export const buildPages = (): GeneratedPage[] => {
  const seen = new Set<string>();
  const pages = [routesIndexPage(), faresPage(), bookingPage(), faqPage()];
  for (const route of allRoutes) {
    const page = routePage(route);
    if (seen.has(page.url)) continue;
    seen.add(page.url);
    pages.push(page);
  }
  return pages;
};

export const buildFiles = (lastmod = '2026-10-16') => {
  const pages = buildPages();
  const files: Array<{ path: string; contents: string }> = pages.map((p) => ({
    path: `${p.url.replace(/^\/|\/$/g, '')}/index.html`.replace(/^\//, ''),
    contents: p.html,
  }));
  const sitemapPath = path.resolve(__dirname, '../public/sitemap.xml');
  const sitemapContent = fs.existsSync(sitemapPath)
    ? fs.readFileSync(sitemapPath, 'utf8')
    : sitemapXml(pages, lastmod);
  files.push({ path: 'sitemap.xml', contents: sitemapContent });
  files.push({ path: 'robots.txt', contents: robotsTxt() });
  return files;
};

export default function seoPages(): Plugin {
  let outDir = 'dist';
  return {
    name: 'coastbus-seo-pages',
    configResolved(config) {
      outDir = path.resolve(config.root, config.build.outDir);
    },
    // Serve the generated pages in `vite dev` too, so local previews match production.
    configureServer(server) {
      let pages: GeneratedPage[] | null = null;
      server.middlewares.use((req, res, next) => {
        const url = (req.url || '/').split('?')[0];
        if (url !== '/sitemap.xml' && (url === '/' || !url.endsWith('/'))) return next();
        pages = pages || buildPages();
        if (url === '/sitemap.xml') {
          res.setHeader('Content-Type', 'application/xml; charset=utf-8');
          const sitemapPath = path.resolve(__dirname, '../public/sitemap.xml');
          const sitemapContent = fs.existsSync(sitemapPath)
            ? fs.readFileSync(sitemapPath, 'utf8')
            : sitemapXml(pages, '2026-10-16');
          res.end(sitemapContent);
          return;
        }
        const page = pages.find((p) => p.url === url);
        if (!page) return next();
        res.setHeader('Content-Type', 'text/html; charset=utf-8');
        res.end(page.html);
      });
    },
    closeBundle() {
      const lastmod = '2026-10-16';
      const files = buildFiles(lastmod);
      for (const file of files) {
        const target = path.join(outDir, file.path);
        fs.mkdirSync(path.dirname(target), { recursive: true });
        fs.writeFileSync(target, file.contents, 'utf8');
      }
      this.info?.(`generated ${files.length - 2} SEO pages, sitemap.xml and robots.txt`);
    },
  };
}

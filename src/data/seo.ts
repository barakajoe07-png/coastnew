import { routesData, type RouteData } from './routes.ts';

/** Canonical production origin. Every absolute URL in metadata and the sitemap uses this. */
export const SITE_URL = 'https://coastbusbooking.co.ke';
export const SITE_NAME = 'Coastbus Online Booking';
export const BRAND = 'Coastbus';
export const WHATSAPP_NUMBER = '254184713082';
export const SUPPORT_EMAIL = 'info@tahmeedbooking.com';
export const LOGO_URL = `${SITE_URL}/coastbus-logo.png`;
export const OG_IMAGE_URL = `${SITE_URL}/coastbus-logo.png`;
export const CURRENCY = 'KES';

/** Cities outside Kenya that appear in the route network. */
const COUNTRY_BY_CITY: Record<string, string> = {
  Kampala: 'Uganda',
};

export const countryOf = (city: string) => COUNTRY_BY_CITY[city] || 'Kenya';

export const slugify = (value: string) =>
  value
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');

export const routeSlug = (route: RouteData) =>
  `${slugify(route.origin)}-to-${slugify(route.destination)}`;

/** Trailing-slash directory URLs keep the canonical form unambiguous. */
export const routePath = (route: RouteData) => `/routes/${routeSlug(route)}/`;

export const FARES_PATH = '/bus-fares/';
export const BOOKING_PATH = '/book-bus-ticket-online/';
export const FAQ_PATH = '/faq/';
export const ROUTES_PATH = '/routes/';

export interface Fare {
  /** Standard-seat fare — the low end of the published range. */
  standard: number;
  /** VIP-seat fare — the high end of the published range. */
  vip: number;
  hasRange: boolean;
}

/**
 * Mirrors the booking engine: the first number in a fare string is the standard
 * seat price and the last is the VIP seat price.
 */
export const parseFare = (fare: string): Fare => {
  const numbers = [...fare.matchAll(/(\d+)/g)].map((m) => Number(m[1]));
  const standard = numbers[0] ?? 0;
  const vip = numbers.length > 1 ? numbers[numbers.length - 1] : standard;
  return { standard, vip, hasRange: vip > standard };
};

export const formatMoney = (value: number) => value.toLocaleString('en-KE');

export const fareLabel = (fare: string) => {
  const { standard, vip, hasRange } = parseFare(fare);
  return hasRange
    ? `${CURRENCY} ${formatMoney(standard)} – ${formatMoney(vip)}`
    : `${CURRENCY} ${formatMoney(standard)}`;
};

/** Leading hour of a duration string such as "8–10 hours". */
export const durationHours = (duration: string) => {
  const match = duration.match(/(\d+)/);
  return match ? Number(match[1]) : 0;
};

/** The booking engine only offers night departures on trips of 10 hours or more. */
export const isOvernight = (route: RouteData) => durationHours(route.duration) >= 10;

export const departureSummary = (route: RouteData) =>
  isOvernight(route)
    ? 'Night departures, typically between 9:30 PM and 10:15 PM'
    : 'Daytime and evening departures, typically 8:30 AM, 11:00 AM, 3:00 PM, 6:00 PM and late evening';

export const routeTitle = (route: RouteData) => `${route.origin} to ${route.destination}`;

export const findReturnRoute = (route: RouteData) =>
  routesData.find((r) => r.origin === route.destination && r.destination === route.origin);

/** Hub cities carry the most search demand, so they rank higher in the sitemap. */
const MAJOR_CITIES = ['Nairobi', 'Mombasa', 'Kampala', 'Kisumu', 'Eldoret', 'Nakuru'];

export const routePriority = (route: RouteData) => {
  const majors = [route.origin, route.destination].filter((c) => MAJOR_CITIES.includes(c)).length;
  if (majors === 2) return '0.9';
  if (majors === 1) return '0.8';
  return '0.7';
};

export interface Faq {
  q: string;
  a: string;
}

const cheapest = routesData.find((r) => r.origin === 'Mombasa' && r.destination === 'Mtwapa')!;
const nairobiMombasa = routesData.find((r) => r.origin === 'Nairobi' && r.destination === 'Mombasa')!;
const nairobiKampala = routesData.find((r) => r.origin === 'Nairobi' && r.destination === 'Kampala')!;

/** Site-wide FAQ, reused by the FAQ page and its FAQPage structured data. */
export const siteFaqs: Faq[] = [
  {
    q: 'How do I book a Coastbus bus ticket online?',
    a: 'Open the booking form on the Coastbus home page, pick your departure city, destination and travel date, then tap search. Choose a departure time, select your seats on the interactive seat map, add passenger and pickup details, and confirm. Your completed booking request is sent straight to a Coastbus booking agent on WhatsApp for instant ticketing.',
  },
  {
    q: 'How much does a Coastbus bus ticket cost?',
    a: `Fares depend on the route and seat class. Short hops such as Mombasa to Mtwapa start at ${fareLabel(cheapest.fare)}, ${nairobiMombasa.origin} to ${nairobiMombasa.destination} runs ${fareLabel(nairobiMombasa.fare)}, and cross-border trips such as Nairobi to Kampala run ${fareLabel(nairobiKampala.fare)}. The full price list for all ${routesData.length} routes is published on the bus fares page.`,
  },
  {
    q: 'What is the difference between a standard seat and a VIP seat?',
    a: 'Standard seats are priced at the lower end of each route fare range. VIP seats sit in the first two rows of the coach, offer the most legroom and recline, and are priced at the upper end of the range. Both classes are shown side by side on the seat map before you pay, so you always see the exact price for the seat you pick.',
  },
  {
    q: 'What is the bus fare from Nairobi to Mombasa?',
    a: `The Nairobi to Mombasa fare is ${fareLabel(nairobiMombasa.fare)} depending on seat class, and the trip takes about ${nairobiMombasa.duration}. Mombasa to Nairobi is priced the same way.`,
  },
  {
    q: 'Does Coastbus run cross-border buses to Uganda?',
    a: `Yes. Nairobi to Kampala is ${fareLabel(nairobiKampala.fare)} and takes ${nairobiKampala.duration}. Eldoret to Kampala is also available, and the return leg from Kampala to Nairobi can be booked the same way.`,
  },
  {
    q: 'How many routes can I book on Coastbus?',
    a: `Coastbus covers ${routesData.length} city-pair routes across Kenya and into Uganda, connecting hubs such as Nairobi, Mombasa, Kisumu, Eldoret, Nakuru, Malindi, Lamu, Mtwapa and Kampala. Every route has its own page with fares, journey time and a booking link in the route directory.`,
  },
  {
    q: 'How long does the journey take?',
    a: 'Journey times range from about an hour on short coastal hops such as Mombasa to Mtwapa up to 15–17 hours on the longest cross-country trips such as Busia to Mombasa. The exact duration for your route is listed on its route page and on the fares table.',
  },
  {
    q: 'What time do Coastbus buses depart?',
    a: 'Long-distance trips of ten hours or more are scheduled as overnight departures, generally between 9:30 PM and 10:15 PM. Shorter routes have several daytime and evening options, typically 8:30 AM, 11:00 AM, 3:00 PM, 6:00 PM and late evening. Live departure options for your date appear as soon as you search.',
  },
  {
    q: 'Can I choose my own seat?',
    a: 'Yes. After you pick a departure you get a full seat map of the coach showing which seats are already taken, which are standard and which are VIP. Tap the seats you want and the total updates instantly before you confirm.',
  },
  {
    q: 'Can I book a return trip?',
    a: 'Yes. Switch the trip type to round trip on the booking form before you search and the fare shown covers both legs of the journey.',
  },
  {
    q: 'What amenities are on board?',
    a: 'Coastbus coaches are fitted with free Wi-Fi, power outlets at the seats, extra legroom and VIP seating in the front rows, with reclining seats and onboard entertainment on the long-distance fleet.',
  },
  {
    q: 'Which pickup points can I board from?',
    a: 'Pickup points are listed for your departure city once you start a booking. Nairobi alone offers dozens, including River Road, Tearoom, Eastleigh, South C, Westlands, Kikuyu, Naivasha, Nakuru, Mlolongo, Machakos Junction, Emali and Mtito Andei, so you can join the bus at the stop closest to you.',
  },
  {
    q: 'How do I get my ticket after booking?',
    a: `Your booking is confirmed by a Coastbus agent on WhatsApp at +${WHATSAPP_NUMBER}, and you can reprint a confirmed ticket at any time from the Print Ticket tab in the app.`,
  },
  {
    q: 'How do I change or cancel a booking?',
    a: `Message the Coastbus booking team on WhatsApp at +${WHATSAPP_NUMBER} or email ${SUPPORT_EMAIL} with your booking details and they will confirm what is possible for your departure.`,
  },
  {
    q: 'How do I contact Coastbus customer support?',
    a: `WhatsApp is the fastest channel — message +${WHATSAPP_NUMBER} for booking help, seat availability and schedule questions. For general enquiries and feedback, email ${SUPPORT_EMAIL}.`,
  },
];

/** Route-specific FAQ, generated from the published fare and duration for that city pair. */
export const routeFaqs = (route: RouteData): Faq[] => {
  const { standard, vip, hasRange } = parseFare(route.fare);
  const back = findReturnRoute(route);
  const faqs: Faq[] = [
    {
      q: `How much is the bus fare from ${route.origin} to ${route.destination}?`,
      a: hasRange
        ? `A standard seat from ${route.origin} to ${route.destination} costs ${CURRENCY} ${formatMoney(standard)} and a VIP seat costs ${CURRENCY} ${formatMoney(vip)}. A round trip is priced at double the one-way fare, from ${CURRENCY} ${formatMoney(standard * 2)}.`
        : `The fare from ${route.origin} to ${route.destination} is ${CURRENCY} ${formatMoney(standard)} one way, or ${CURRENCY} ${formatMoney(standard * 2)} for a round trip.`,
    },
    {
      q: `How long is the bus journey from ${route.origin} to ${route.destination}?`,
      a: `The ${route.origin} to ${route.destination} trip takes about ${route.duration}. ${
        isOvernight(route)
          ? 'It is scheduled as an overnight service, so you travel while you sleep and arrive in the morning.'
          : 'It runs during the day and evening, so you can pick a departure that fits your plans.'
      }`,
    },
    {
      q: `What time do buses leave ${route.origin} for ${route.destination}?`,
      a: `${departureSummary(route)}. The exact departures available for your travel date are shown the moment you search the route.`,
    },
    {
      q: `How do I book a ${route.origin} to ${route.destination} bus ticket online?`,
      a: `Open the Coastbus booking form with ${route.origin} and ${route.destination} pre-selected, choose your date and departure, pick your seats on the seat map, add passenger and pickup details, and confirm. A booking agent completes the ticket with you on WhatsApp at +${WHATSAPP_NUMBER}.`,
    },
  ];
  if (back) {
    faqs.push({
      q: `Can I book the return trip from ${route.destination} to ${route.origin}?`,
      a: `Yes. The ${route.destination} to ${route.origin} leg is ${fareLabel(back.fare)} and takes about ${back.duration}. You can also switch the booking form to round trip and pay for both legs at once.`,
    });
  }
  return faqs;
};

export const allRoutes = routesData;

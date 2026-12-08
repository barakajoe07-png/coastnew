export interface RouteData {
  origin: string;
  destination: string;
  fare: string;
  duration: string;
}

const BASE_ROUTES: RouteData[] = [
  { origin: 'Bomet', destination: 'Nairobi', fare: '1200 - 1600', duration: '4–5 hours' },
  { origin: 'Bondo', destination: 'Nairobi', fare: '1900', duration: '8–9 hours' },
  { origin: 'Bungoma', destination: 'Mombasa', fare: '2400 - 3000', duration: '14–16 hours' },
  { origin: 'Busia', destination: 'Mombasa', fare: '1900 - 3000', duration: '15–17 hours' },
  { origin: 'Busia', destination: 'Nairobi', fare: '1800 - 1900', duration: '8–9 hours' },
  { origin: 'Chuka', destination: 'Nairobi', fare: '1700 - 1900', duration: '4–5 hours' },
  { origin: 'Eldoret', destination: 'Mombasa', fare: '2200', duration: '13–15 hours' },
  { origin: 'Eldoret', destination: 'Nairobi', fare: '1500 - 2600', duration: '5–6 hours' },
  { origin: 'Eldoret', destination: 'Kampala', fare: '3000 - 4000', duration: '6–8 hours' },
  { origin: 'Embu', destination: 'Nairobi', fare: '1700 - 1900', duration: '3–4 hours' },
  { origin: 'Homa Bay', destination: 'Nairobi', fare: '1700 - 1800', duration: '7–8 hours' },
  { origin: 'Isiolo', destination: 'Nairobi', fare: '1700 - 1900', duration: '5–6 hours' },
  { origin: 'Kakamega', destination: 'Mombasa', fare: '2400 - 3000', duration: '14–16 hours' },
  { origin: 'Kakamega', destination: 'Nairobi', fare: '1700 - 1900', duration: '7–8 hours' },
  { origin: 'Kampala', destination: 'Nairobi', fare: '2600 - 4600', duration: '11–13 hours' },
  { origin: 'Kathwana', destination: 'Nairobi', fare: '1700 - 1900', duration: '4–5 hours' },
  { origin: 'Kehancha', destination: 'Nairobi', fare: '1800 - 1900', duration: '8–9 hours' },
  { origin: 'Kendu Bay', destination: 'Nairobi', fare: '1700 - 1800', duration: '6–7 hours' },
  { origin: 'Kericho', destination: 'Nairobi', fare: '1200 - 1600', duration: '5–6 hours' },
  { origin: 'Kilifi', destination: 'Nairobi', fare: '1500 - 2000', duration: '9–10 hours' },
  { origin: 'Kisii', destination: 'Mombasa', fare: '3000 - 3600', duration: '14–16 hours' },
  { origin: 'Kisii', destination: 'Nairobi', fare: '1400 - 1900', duration: '6–7 hours' },
  { origin: 'Kisumu', destination: 'Mombasa', fare: '3000', duration: '14–16 hours' },
  { origin: 'Kisumu', destination: 'Nairobi', fare: '3000', duration: '6–7 hours' },
  { origin: 'Kitale', destination: 'Mombasa', fare: '3000 - 3600', duration: '14–16 hours' },
  { origin: 'Kitale', destination: 'Nairobi', fare: '1400 - 1800', duration: '7–8 hours' },
  { origin: 'Kitui', destination: 'Mombasa', fare: '1200 - 2800', duration: '8–9 hours' },
  { origin: 'Lamu', destination: 'Mombasa', fare: '2200', duration: '7–9 hours' },
  { origin: 'Lamu', destination: 'Nairobi', fare: '2200', duration: '12–14 hours' },
  { origin: 'Malaba', destination: 'Mombasa', fare: '3600 - 6600', duration: '15–17 hours' },
  { origin: 'Malaba', destination: 'Nairobi', fare: '3000', duration: '8–9 hours' },
  { origin: 'Malindi', destination: 'Mombasa', fare: '600 - 1200', duration: '2–3 hours' },
  { origin: 'Malindi', destination: 'Nairobi', fare: '1500 - 2000', duration: '10–11 hours' },
  { origin: 'Mbita', destination: 'Nairobi', fare: '1700 - 1800', duration: '8–9 hours' },
  { origin: 'Meru', destination: 'Nairobi', fare: '1700 - 1900', duration: '5–6 hours' },
  { origin: 'Mombasa', destination: 'Eldoret', fare: '2200', duration: '13–15 hours' },
  { origin: 'Mombasa', destination: 'Kisumu', fare: '3400 - 6000', duration: '14–16 hours' },
  { origin: 'Mombasa', destination: 'Kitui', fare: '1200 - 2800', duration: '8–9 hours' },
  { origin: 'Mombasa', destination: 'Lamu', fare: '2200', duration: '7–9 hours' },
  { origin: 'Mombasa', destination: 'Malaba', fare: '3600 - 6600', duration: '15–17 hours' },
  { origin: 'Mombasa', destination: 'Migori', fare: '3600 - 6600', duration: '15–16 hours' },
  { origin: 'Mombasa', destination: 'Mtwapa', fare: '300', duration: '1 hour' },
  { origin: 'Mombasa', destination: 'Mumias', fare: '3400 - 6000', duration: '14–15 hours' },
  { origin: 'Mombasa', destination: 'Nairobi', fare: '1500', duration: '8–10 hours' },
  { origin: 'Mtwapa', destination: 'Mombasa', fare: '300', duration: '1 hour' },
  { origin: 'Mtwapa', destination: 'Nairobi', fare: '1800', duration: '9–11 hours' },
  { origin: 'Nairobi', destination: 'Kampala', fare: '2500 - 5000', duration: '11–13 hours' },
  { origin: 'Nairobi', destination: 'Kilifi', fare: '1500 - 2000', duration: '9–10 hours' },
  { origin: 'Nairobi', destination: 'Lamu', fare: '2200', duration: '12–14 hours' },
  { origin: 'Nairobi', destination: 'Malindi', fare: '1500 - 2000', duration: '10–11 hours' },
  { origin: 'Nairobi', destination: 'Mombasa', fare: '1500', duration: '8–10 hours' },
  { origin: 'Nairobi', destination: 'Mtwapa', fare: '1700 - 2000', duration: '9–11 hours' },
  { origin: 'Nakuru', destination: 'Mombasa', fare: '2200 - 3000', duration: '10–12 hours' },
  { origin: 'Nakuru', destination: 'Nairobi', fare: '700 - 1200', duration: '3–4 hours' },
  { origin: 'Nanyuki', destination: 'Nairobi', fare: '600 - 1000', duration: '4–5 hours' },
  { origin: 'Nyadorera', destination: 'Nairobi', fare: '1900', duration: '7–8 hours' },
  { origin: 'Nyeri', destination: 'Nairobi', fare: '600 - 1000', duration: '3–4 hours' },
  { origin: 'Oyugis', destination: 'Nairobi', fare: '1700 - 1800', duration: '6–7 hours' },
  { origin: 'Port Victoria', destination: 'Nairobi', fare: '1900 - 2200', duration: '8–9 hours' },
  { origin: 'Siaya', destination: 'Nairobi', fare: '1900', duration: '7–8 hours' },
  { origin: 'Sirare', destination: 'Nairobi', fare: '1800 - 1900', duration: '8–9 hours' },
  { origin: 'Thika', destination: 'Nairobi', fare: '100', duration: '1–2 hours' },
  { origin: 'Usenge', destination: 'Nairobi', fare: '1900', duration: '8–9 hours' },
  { origin: 'Webuye', destination: 'Nairobi', fare: '1800', duration: '8–9 hours' },
  { origin: 'Nairobi', destination: 'Mtito Andei', fare: '1500', duration: '8–9 hours' },
  { origin: 'Nairobi', destination: 'Voi', fare: '1500', duration: '8–9 hours' },
  { origin: 'Nairobi', destination: 'Changamwe', fare: '1500', duration: '8–9 hours' },
  { origin: 'Nairobi', destination: 'Bungoma', fare: '2200', duration: '10–11 hours' },
  { origin: 'Nairobi', destination: 'Kakamega', fare: '2200', duration: '10–11 hours' },
  { origin: 'Kisumu', destination: 'Nakuru', fare: '3000', duration: '15–16 hours' },
  { origin: 'Voi', destination: 'Mombasa', fare: '1500', duration: '1–2 hours' },
  { origin: 'Mtito Andei', destination: 'Mombasa', fare: '1500', duration: '3–4 hours' },
  { origin: 'Malaba', destination: 'Emali', fare: '3000', duration: '19–20 hours' }
];

/**
 * Top routes and intermediate stops shown in the long mobile markup capture.
 * Existing routes retain their existing fare; only missing pairs are filled
 * from the photographed corridor fare rule.
 */
const TOP_ROUTE_DESTINATIONS: Record<string, string[]> = {
  Nairobi: ['Mombasa', 'Mtito Andei', 'Voi', 'Emali', 'Kibwezi', 'Makindu', 'Mariakani', 'Changamwe', 'Malaba', 'Eldoret', 'Bungoma', 'Kakamega', 'Nakuru', 'Webuye', 'Mumias'],
  Kisumu: ['Nairobi', 'Mombasa', 'Nakuru', 'Mtito Andei', 'Voi', 'Kericho'],
  Nakuru: ['Nairobi', 'Mombasa', 'Mtito Andei', 'Voi', 'Emali', 'Kibwezi', 'Makindu', 'Mariakani', 'Changamwe', 'Malaba', 'Eldoret', 'Bungoma', 'Webuye', 'Mumias'],
  'Mtito Andei': ['Mombasa', 'Voi', 'Mariakani', 'Changamwe', 'Nairobi', 'Malaba', 'Eldoret', 'Bungoma', 'Nakuru', 'Emali', 'Webuye', 'Kibwezi', 'Mumias', 'Machakos Junction'],
  Voi: ['Mombasa', 'Mariakani', 'Changamwe', 'Nairobi', 'Malaba', 'Eldoret', 'Bungoma', 'Nakuru', 'Emali', 'Mtito Andei', 'Webuye', 'Kibwezi', 'Mumias', 'Machakos Junction'],
  Kericho: ['Nairobi', 'Mombasa', 'Nakuru', 'Mtito Andei', 'Voi'],
  Malaba: ['Nairobi', 'Eldoret', 'Mombasa', 'Bungoma', 'Nakuru', 'Emali', 'Mtito Andei', 'Voi', 'Webuye', 'Kibwezi', 'Makindu', 'Mariakani', 'Changamwe'],
  Eldoret: ['Nairobi', 'Mombasa', 'Nakuru', 'Emali', 'Mtito Andei', 'Voi', 'Kibwezi', 'Makindu', 'Mariakani', 'Changamwe', 'Malaba', 'Bungoma', 'Webuye', 'Mumias'],
  Bungoma: ['Nairobi', 'Eldoret', 'Mombasa', 'Nakuru', 'Emali', 'Mtito Andei', 'Voi', 'Webuye', 'Kibwezi', 'Makindu', 'Mariakani', 'Changamwe', 'Malaba', 'Mumias'],
  Webuye: ['Nairobi', 'Eldoret', 'Mombasa', 'Nakuru', 'Emali', 'Mtito Andei', 'Voi', 'Kibwezi', 'Makindu', 'Mariakani', 'Changamwe', 'Malaba', 'Bungoma', 'Mumias'],
  Emali: ['Mombasa', 'Mtito Andei', 'Voi', 'Kibwezi', 'Makindu', 'Mariakani', 'Changamwe', 'Nairobi', 'Malaba', 'Eldoret', 'Bungoma', 'Nakuru', 'Webuye', 'Mumias', 'Machakos Junction'],
  Kibwezi: ['Mombasa', 'Mtito Andei', 'Voi', 'Mariakani', 'Changamwe', 'Nairobi', 'Malaba', 'Eldoret', 'Bungoma', 'Nakuru', 'Emali', 'Webuye', 'Mumias', 'Machakos Junction'],
  Makindu: ['Mombasa', 'Mtito Andei', 'Voi', 'Kibwezi', 'Mariakani', 'Changamwe'],
  Mariakani: ['Mombasa', 'Changamwe', 'Nairobi', 'Malaba', 'Eldoret', 'Bungoma', 'Nakuru', 'Emali', 'Mtito Andei', 'Voi', 'Webuye', 'Kibwezi', 'Mumias', 'Machakos Junction'],
  Mombasa: ['Nairobi', 'Malaba', 'Eldoret', 'Bungoma', 'Nakuru', 'Emali', 'Mtito Andei', 'Voi', 'Machakos Junction', 'Kibwezi', 'Mariakani', 'Changamwe', 'Webuye', 'Mumias'],
  Mumias: ['Malaba'],
  Changamwe: ['Nairobi', 'Malaba', 'Eldoret', 'Bungoma', 'Nakuru', 'Emali', 'Mtito Andei', 'Voi', 'Webuye', 'Kibwezi', 'Mariakani', 'Mumias', 'Machakos Junction'],
  'Machakos Junction': ['Nairobi'],
};

const COAST_CORRIDOR = new Set(['Nairobi', 'Mombasa', 'Emali', 'Mtito Andei', 'Voi', 'Kibwezi', 'Makindu', 'Mariakani', 'Changamwe', 'Machakos Junction']);
const LAKE_CORRIDOR = new Set(['Kisumu', 'Kericho']);
const WESTERN_FARE_2200 = new Set(['Bungoma', 'Kakamega']);

const routeKey = (origin: string, destination: string) => `${origin}→${destination}`;
const baseRoutesByKey = new Map(BASE_ROUTES.map((route) => [routeKey(route.origin, route.destination), route]));

const inferredFare = (origin: string, destination: string) => {
  if (COAST_CORRIDOR.has(origin) && COAST_CORRIDOR.has(destination)) return '1500';
  if (LAKE_CORRIDOR.has(origin) || LAKE_CORRIDOR.has(destination)) return '3000';
  if (origin === 'Malaba' || destination === 'Malaba') return '3000';
  if (WESTERN_FARE_2200.has(origin) || WESTERN_FARE_2200.has(destination)) return '2200';
  if (origin === 'Eldoret' || destination === 'Eldoret') return '2200';
  if (origin === 'Webuye' || destination === 'Webuye') return '1800';
  if (origin === 'Mumias' || destination === 'Mumias') return '3000';
  return '2200';
};

const inferredTopRoutes = Object.entries(TOP_ROUTE_DESTINATIONS).flatMap(([origin, destinations]) =>
  destinations.flatMap((destination) => {
    if (origin === destination) return [];
    const existingRoute = baseRoutesByKey.get(routeKey(origin, destination));
    return [existingRoute ?? {
      origin,
      destination,
      fare: existingRoute?.fare ?? inferredFare(origin, destination),
      duration: '8–10 hours',
    }];
  }),
);

const topRouteKeys = new Set(inferredTopRoutes.map((route) => routeKey(route.origin, route.destination)));
export const routesData: RouteData[] = [
  ...inferredTopRoutes,
  ...BASE_ROUTES.filter((route) => !topRouteKeys.has(routeKey(route.origin, route.destination))),
];

export const uniqueOrigins = Array.from(new Set(routesData.map(r => r.origin))).sort();
export const uniqueDestinations = Array.from(new Set(routesData.map(r => r.destination))).sort();

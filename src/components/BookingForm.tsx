import { useState, useMemo, useEffect, useRef } from 'react';
import { Bus, MapPin, Calendar, Info, ChevronDown, ArrowLeft, Check, User, Phone, CreditCard, Briefcase, HeartPulse, Armchair, Star, Search, X, Clock, ArrowRight } from 'lucide-react';
import { routesData, uniqueOrigins } from '../data/routes';
import BookingFormSkeleton from './BookingFormSkeleton';
import CoastbusLogo from './CoastbusLogo';
import BusSeatLayout, { isVipSeatId, isBusinessSeatId } from './BusSeatLayout';

type Step = 'search' | 'results' | 'seats' | 'details';

interface BusTrip {
  id: string;
  time: string;
  departureLabel: string;
  duration: string;
  normalFare: string;
  businessFare: string;
  vipFare: string;
  bookedSeats: Set<string>;
  totalSeats: number;
  rating: string;
  vehicleType?: string;
  isBestTrip?: boolean;
  bestTripLabel?: string;
  viaRoute?: string;
}

interface PickupPointItem {
  value: string;
  label: string;
  group?: string;
}

interface RouteSpecificTrip {
  time: string;
  normalFare: number;
  businessFare: number;
  vipFare: number;
  isBest?: boolean;
  bestLabel?: string;
  vehicleType?: string;
  viaRoute?: string;
}

const SPECIFIC_ROUTE_SCHEDULES: Record<string, RouteSpecificTrip[]> = {
  // 1. Voi – Malindi & Malindi – Voi
  'VOI-MALINDI': [
    { time: '02:10 AM', normalFare: 2500, businessFare: 2000, vipFare: 2500, vehicleType: '46 seater', viaRoute: 'VOI - MALINDI HIGHWAY' },
    { time: '03:10 AM', normalFare: 2500, businessFare: 2300, vipFare: 3000, isBest: true, bestLabel: 'Best Trip • VIP 3,000 / B-Class 2,300', vehicleType: '44 SEATER G8 Cruiser', viaRoute: 'VOI - MALINDI EXPRESS' },
  ],
  'MALINDI-VOI': [
    { time: '02:10 AM', normalFare: 2500, businessFare: 2000, vipFare: 2500, vehicleType: '46 seater', viaRoute: 'MALINDI - VOI HIGHWAY' },
    { time: '03:10 AM', normalFare: 2500, businessFare: 2300, vipFare: 3000, isBest: true, bestLabel: 'Best Trip • VIP 3,000 / B-Class 2,300', vehicleType: '44 SEATER G8 Cruiser', viaRoute: 'MALINDI - VOI EXPRESS' },
  ],

  // 2. Voi – Kaloleni & Kaloleni – Voi
  'VOI-KALOLENI': [
    { time: '03:10 AM', normalFare: 2000, businessFare: 2200, vipFare: 3000, isBest: true, bestLabel: 'Best Trip • Normal 2,000 / VIP 3,000', vehicleType: '46 seater', viaRoute: 'VOI - KALOLENI EXPRESS' },
    { time: '02:30 PM', normalFare: 2200, businessFare: 3000, vipFare: 2200, vehicleType: '42 SEATER premium class G7', viaRoute: 'VOI - KALOLENI DAYLINE' },
  ],
  'KALOLENI-VOI': [
    { time: '03:10 AM', normalFare: 2000, businessFare: 2200, vipFare: 3000, isBest: true, bestLabel: 'Best Trip • Normal 2,000 / VIP 3,000', vehicleType: '46 seater', viaRoute: 'KALOLENI - VOI EXPRESS' },
    { time: '02:30 PM', normalFare: 2200, businessFare: 3000, vipFare: 2200, vehicleType: '42 SEATER premium class G7', viaRoute: 'KALOLENI - VOI DAYLINE' },
  ],

  // 3. Mtito Andei – Gede & Gede – Mtito Andei
  'MTITO ANDEI-GEDE': [
    { time: '12:15 AM', normalFare: 2000, businessFare: 2000, vipFare: 2500, isBest: true, bestLabel: 'Best Trip • Normal 2,000 / VIP 2,500', vehicleType: '46 seater', viaRoute: 'MTITO ANDEI - GEDE COASTAL' },
    { time: '12:45 PM', normalFare: 2000, businessFare: 2500, vipFare: 2500, vehicleType: '44 SEATER G8 Cruiser', viaRoute: 'MTITO ANDEI - GEDE DAYLINE' },
  ],
  'GEDE-MTITO ANDEI': [
    { time: '12:15 AM', normalFare: 2000, businessFare: 2000, vipFare: 2500, isBest: true, bestLabel: 'Best Trip • Normal 2,000 / VIP 2,500', vehicleType: '46 seater', viaRoute: 'GEDE - MTITO ANDEI COASTAL' },
    { time: '12:45 PM', normalFare: 2000, businessFare: 2500, vipFare: 2500, vehicleType: '44 SEATER G8 Cruiser', viaRoute: 'GEDE - MTITO ANDEI DAYLINE' },
  ],

  // 4. Mtito Andei – Malindi & Malindi – Mtito Andei
  'MTITO ANDEI-MALINDI': [
    { time: '12:15 AM', normalFare: 2500, businessFare: 2000, vipFare: 2500, isBest: true, bestLabel: 'Best Trip • B-Class 2,000 / VIP 2,500', vehicleType: '46 seater', viaRoute: 'MTITO ANDEI - MALINDI NIGHT' },
    { time: '12:45 PM', normalFare: 2000, businessFare: 2500, vipFare: 3000, vehicleType: '45 SEATER Scania Cruiser', viaRoute: 'MTITO ANDEI - MALINDI DAYLINE' },
  ],
  'MALINDI-MTITO ANDEI': [
    { time: '12:15 AM', normalFare: 2500, businessFare: 2000, vipFare: 2500, isBest: true, bestLabel: 'Best Trip • B-Class 2,000 / VIP 2,500', vehicleType: '46 seater', viaRoute: 'MALINDI - MTITO ANDEI NIGHT' },
    { time: '12:45 PM', normalFare: 2000, businessFare: 2500, vipFare: 3000, vehicleType: '45 SEATER Scania Cruiser', viaRoute: 'MALINDI - MTITO ANDEI DAYLINE' },
  ],

  // 5. Mtito Andei – Timboni & Timboni – Mtito Andei
  'MTITO ANDEI-TIMBONI': [
    { time: '12:15 AM', normalFare: 2000, businessFare: 2000, vipFare: 2500, isBest: true, bestLabel: 'Best Trip • Normal 2,000 / VIP 2,500', vehicleType: '46 seater', viaRoute: 'MTITO ANDEI - TIMBONI NIGHT' },
    { time: '12:45 PM', normalFare: 2000, businessFare: 2500, vipFare: 2500, vehicleType: '44 SEATER G8 Cruiser', viaRoute: 'MTITO ANDEI - TIMBONI DAYLINE' },
  ],
  'TIMBONI-MTITO ANDEI': [
    { time: '12:15 AM', normalFare: 2000, businessFare: 2000, vipFare: 2500, isBest: true, bestLabel: 'Best Trip • Normal 2,000 / VIP 2,500', vehicleType: '46 seater', viaRoute: 'TIMBONI - MTITO ANDEI NIGHT' },
    { time: '12:45 PM', normalFare: 2000, businessFare: 2500, vipFare: 2500, vehicleType: '44 SEATER G8 Cruiser', viaRoute: 'TIMBONI - MTITO ANDEI DAYLINE' },
  ],

  // 6. Mtito Andei – Kilifi & Kilifi – Mtito Andei
  'MTITO ANDEI-KILIFI': [
    { time: '12:15 AM', normalFare: 2000, businessFare: 2000, vipFare: 2500, isBest: true, bestLabel: 'Best Trip • Normal 2,000 / VIP 2,500', vehicleType: '46 seater', viaRoute: 'MTITO ANDEI - KILIFI NIGHT' },
    { time: '12:45 PM', normalFare: 2000, businessFare: 2500, vipFare: 2500, vehicleType: '45 SEATER Scania Cruiser', viaRoute: 'MTITO ANDEI - KILIFI DAYLINE' },
  ],
  'KILIFI-MTITO ANDEI': [
    { time: '12:15 AM', normalFare: 2000, businessFare: 2000, vipFare: 2500, isBest: true, bestLabel: 'Best Trip • Normal 2,000 / VIP 2,500', vehicleType: '46 seater', viaRoute: 'KILIFI - MTITO ANDEI NIGHT' },
    { time: '12:45 PM', normalFare: 2000, businessFare: 2500, vipFare: 2500, vehicleType: '45 SEATER Scania Cruiser', viaRoute: 'KILIFI - MTITO ANDEI DAYLINE' },
  ],

  // 7. Mtito Andei – Kaloleni & Kaloleni – Mtito Andei
  'MTITO ANDEI-KALOLENI': [
    { time: '12:15 AM', normalFare: 2000, businessFare: 2000, vipFare: 2500, isBest: true, bestLabel: 'Best Trip • Normal 2,000 / VIP 2,500', vehicleType: '46 seater', viaRoute: 'MTITO ANDEI - KALOLENI NIGHT' },
    { time: '12:45 PM', normalFare: 2000, businessFare: 2500, vipFare: 2500, vehicleType: '44 SEATER G8 Cruiser', viaRoute: 'MTITO ANDEI - KALOLENI DAYLINE' },
  ],
  'KALOLENI-MTITO ANDEI': [
    { time: '12:15 AM', normalFare: 2000, businessFare: 2000, vipFare: 2500, isBest: true, bestLabel: 'Best Trip • Normal 2,000 / VIP 2,500', vehicleType: '46 seater', viaRoute: 'KALOLENI - MTITO ANDEI NIGHT' },
    { time: '12:45 PM', normalFare: 2000, businessFare: 2500, vipFare: 2500, vehicleType: '44 SEATER G8 Cruiser', viaRoute: 'KALOLENI - MTITO ANDEI DAYLINE' },
  ],

  // 8. Mombasa – Thika & Thika – Mombasa
  'MOMBASA-THIKA': [
    { time: '09:00 PM', normalFare: 1700, businessFare: 1700, vipFare: 2200, isBest: true, bestLabel: 'Best Trip • Normal 1,700 / VIP 2,200', vehicleType: '46 seater', viaRoute: 'MOMBASA - THIKA VIA NBI' },
  ],
  'THIKA-MOMBASA': [
    { time: '09:00 PM', normalFare: 1700, businessFare: 1700, vipFare: 2200, isBest: true, bestLabel: 'Best Trip • Normal 1,700 / VIP 2,200', vehicleType: '46 seater', viaRoute: 'THIKA - MOMBASA VIA NBI' },
  ],

  // 9. Mtito Andei – Voi & Voi – Mtito Andei
  'MTITO ANDEI-VOI': [
    { time: '12:15 AM', normalFare: 1700, businessFare: 2000, vipFare: 2500, vehicleType: '46 seater', viaRoute: 'MTITO ANDEI - VOI EXPRESS' },
    { time: '12:15 AM', normalFare: 1700, businessFare: 1800, vipFare: 2000, isBest: true, bestLabel: 'Best Trip • Normal 1,700 / VIP 2,000', vehicleType: '44 SEATER G8 Cruiser', viaRoute: 'MTITO ANDEI - VOI SHUTTLE' },
    { time: '12:20 AM', normalFare: 1700, businessFare: 1700, vipFare: 2000, vehicleType: '42 SEATER premium class G7', viaRoute: 'MTITO ANDEI - VOI HIGHWAY' },
  ],
  'VOI-MTITO ANDEI': [
    { time: '12:15 AM', normalFare: 1700, businessFare: 2000, vipFare: 2500, vehicleType: '46 seater', viaRoute: 'VOI - MTITO ANDEI EXPRESS' },
    { time: '12:15 AM', normalFare: 1700, businessFare: 1800, vipFare: 2000, isBest: true, bestLabel: 'Best Trip • Normal 1,700 / VIP 2,000', vehicleType: '44 SEATER G8 Cruiser', viaRoute: 'VOI - MTITO ANDEI SHUTTLE' },
    { time: '12:20 AM', normalFare: 1700, businessFare: 1700, vipFare: 2000, vehicleType: '42 SEATER premium class G7', viaRoute: 'VOI - MTITO ANDEI HIGHWAY' },
  ],

  // 10. Nairobi – Kaloleni & Kaloleni – Nairobi
  'NAIROBI-KALOLENI': [
    { time: '07:30 AM', normalFare: 2500, businessFare: 3000, vipFare: 3200, vehicleType: '45 SEATER Scania Cruiser', viaRoute: 'NAIROBI - KALOLENI DAYLINE' },
    { time: '07:30 PM', normalFare: 2500, businessFare: 2500, vipFare: 3000, isBest: true, bestLabel: 'Best Trip • B-Class 2,500 / VIP 3,000', vehicleType: '46 seater', viaRoute: 'NAIROBI - KALOLENI NIGHT EXPRESS' },
  ],
  'KALOLENI-NAIROBI': [
    { time: '07:30 AM', normalFare: 2500, businessFare: 3000, vipFare: 3200, vehicleType: '45 SEATER Scania Cruiser', viaRoute: 'KALOLENI - NAIROBI DAYLINE' },
    { time: '07:30 PM', normalFare: 2500, businessFare: 2500, vipFare: 3000, isBest: true, bestLabel: 'Best Trip • B-Class 2,500 / VIP 3,000', vehicleType: '46 seater', viaRoute: 'KALOLENI - NAIROBI NIGHT EXPRESS' },
  ],

  // 11. Nairobi – Timboni & Timboni – Nairobi
  'NAIROBI-TIMBONI': [
    { time: '07:30 AM', normalFare: 2500, businessFare: 3000, vipFare: 3200, vehicleType: '45 SEATER Scania Cruiser', viaRoute: 'NAIROBI - TIMBONI DAYLINE' },
    { time: '07:30 PM', normalFare: 2500, businessFare: 2500, vipFare: 3000, isBest: true, bestLabel: 'Best Trip • B-Class 2,500 / VIP 3,000', vehicleType: '46 seater', viaRoute: 'NAIROBI - TIMBONI NIGHT EXPRESS' },
  ],
  'TIMBONI-NAIROBI': [
    { time: '07:30 AM', normalFare: 2500, businessFare: 3000, vipFare: 3200, vehicleType: '45 SEATER Scania Cruiser', viaRoute: 'TIMBONI - NAIROBI DAYLINE' },
    { time: '07:30 PM', normalFare: 2500, businessFare: 2500, vipFare: 3000, isBest: true, bestLabel: 'Best Trip • B-Class 2,500 / VIP 3,000', vehicleType: '46 seater', viaRoute: 'TIMBONI - NAIROBI NIGHT EXPRESS' },
  ],

  // 12. Nairobi – Gede & Gede – Nairobi
  'NAIROBI-GEDE': [
    { time: '07:30 AM', normalFare: 2500, businessFare: 3000, vipFare: 3200, vehicleType: '45 SEATER Scania Cruiser', viaRoute: 'NAIROBI - GEDE DAYLINE' },
    { time: '07:30 PM', normalFare: 2500, businessFare: 2500, vipFare: 3000, isBest: true, bestLabel: 'Best Trip • B-Class 2,500 / VIP 3,000', vehicleType: '46 seater', viaRoute: 'NAIROBI - GEDE NIGHT EXPRESS' },
  ],
  'GEDE-NAIROBI': [
    { time: '07:30 AM', normalFare: 2500, businessFare: 3000, vipFare: 3200, vehicleType: '45 SEATER Scania Cruiser', viaRoute: 'GEDE - NAIROBI DAYLINE' },
    { time: '07:30 PM', normalFare: 2500, businessFare: 2500, vipFare: 3000, isBest: true, bestLabel: 'Best Trip • B-Class 2,500 / VIP 3,000', vehicleType: '46 seater', viaRoute: 'GEDE - NAIROBI NIGHT EXPRESS' },
  ],

  // 13. Nairobi – Mtito Andei & Mtito Andei – Nairobi
  'NAIROBI-MTITO ANDEI': [
    { time: '10:00 PM', normalFare: 1500, businessFare: 1500, vipFare: 1500, isBest: true, bestLabel: 'Best Trip • Normal 1,500', vehicleType: '46 seater', viaRoute: 'NAIROBI TO MOMBASA' },
  ],
  'MTITO ANDEI-NAIROBI': [
    { time: '07:30 PM', normalFare: 3000, businessFare: 2500, vipFare: 3000, vehicleType: '46 seater', viaRoute: 'MTITO ANDEI - NAIROBI EXPRESS' },
    { time: '10:00 PM', normalFare: 1700, businessFare: 1500, vipFare: 2500, isBest: true, bestLabel: 'Best Trip • B-Class 1,500 / Normal 1,700', vehicleType: '44 SEATER G8 Cruiser', viaRoute: 'MTITO ANDEI - NAIROBI LATE COACH' },
    { time: '10:15 PM', normalFare: 2000, businessFare: 1700, vipFare: 2200, vehicleType: '42 SEATER premium class G7', viaRoute: 'MTITO ANDEI - NAIROBI SHUTTLE' },
  ],

  // 14. Mombasa – Voi & Voi – Mombasa
  'MOMBASA-VOI': [
    { time: '09:30 PM', normalFare: 1700, businessFare: 1700, vipFare: 2200, isBest: true, bestLabel: 'Best Trip • Normal 1,700 / VIP 2,200', vehicleType: '46 seater', viaRoute: 'MOMBASA - VOI EXPRESS' },
  ],
  'VOI-MOMBASA': [
    { time: '05:00 AM', normalFare: 1500, businessFare: 1500, vipFare: 1500, isBest: true, bestLabel: 'Best Trip • Normal 1,500', vehicleType: '46 seater', viaRoute: 'NAIROBI TO MOMBASA' },
  ],

  // 15. Voi – Nairobi & Nairobi – Voi
  'VOI-NAIROBI': [
    { time: '12:10 AM', normalFare: 1700, businessFare: 1700, vipFare: 2200, isBest: true, bestLabel: 'Best Trip • Normal 1,700 / VIP 2,200', vehicleType: '46 seater', viaRoute: 'VOI - NAIROBI EXPRESS' },
    { time: '01:40 AM', normalFare: 1700, businessFare: 1700, vipFare: 2100, vehicleType: '44 SEATER G8 Cruiser', viaRoute: 'VOI - NAIROBI NIGHT CRUISER' },
  ],
  'NAIROBI-VOI': [
    { time: '10:00 PM', normalFare: 1500, businessFare: 1500, vipFare: 1500, isBest: true, bestLabel: 'Best Trip • Normal 1,500', vehicleType: '46 seater', viaRoute: 'NAIROBI TO MOMBASA' },
  ],

  // 16. Mombasa – Nairobi & Nairobi – Mombasa
  'MOMBASA-NAIROBI': [
    { time: '08:30 AM', normalFare: 1500, businessFare: 1700, vipFare: 2200, vehicleType: '45 SEATER Scania Cruiser', viaRoute: 'MOMBASA - NAIROBI DAYLINE' },
    { time: '11:00 AM', normalFare: 1500, businessFare: 1700, vipFare: 2200, vehicleType: '44 SEATER G8 Cruiser', viaRoute: 'MOMBASA - NAIROBI MIDDAY' },
    { time: '02:30 PM', normalFare: 1500, businessFare: 1700, vipFare: 2200, vehicleType: '42 SEATER premium class G7', viaRoute: 'MOMBASA - NAIROBI AFTERNOON' },
    { time: '06:00 PM', normalFare: 1500, businessFare: 1700, vipFare: 2200, vehicleType: '46 seater', viaRoute: 'MOMBASA - NAIROBI TWILIGHT' },
    { time: '09:00 PM', normalFare: 1500, businessFare: 1700, vipFare: 2200, isBest: true, bestLabel: 'Best Trip • Normal 1,500 / VIP 2,200', vehicleType: '46 seater', viaRoute: 'MOMBASA - NAIROBI VIA HIGHWAY' },
    { time: '09:30 PM', normalFare: 1500, businessFare: 1700, vipFare: 2200, isBest: true, bestLabel: 'Best Trip • Night Express', vehicleType: '46 SEATER A', viaRoute: 'MOMBASA - NAIROBI NIGHT EXPRESS' },
    { time: '10:30 PM', normalFare: 1500, businessFare: 1700, vipFare: 2200, vehicleType: '44 SEATER G8 Cruiser', viaRoute: 'MOMBASA - NAIROBI LATE COACH' },
  ],
  'NAIROBI-MOMBASA': [
    { time: '10:00 PM', normalFare: 1500, businessFare: 1500, vipFare: 1500, isBest: true, bestLabel: 'Best Trip • Normal 1,500', vehicleType: '46 seater', viaRoute: 'NAIROBI TO MOMBASA' },
  ],

  // Existing additional long-distance routes
  'NAIROBI-MTWAPA': [
    { time: '09:30 PM', normalFare: 1700, businessFare: 1700, vipFare: 2200, isBest: true, bestLabel: 'Best Trip • Normal 1,700 / VIP 2,200', vehicleType: '45 SEATER Scania Cruiser' },
    { time: '10:00 PM', normalFare: 1700, businessFare: 1700, vipFare: 2200, isBest: true, bestLabel: 'Best Trip • Night Express', vehicleType: '44 SEATER G8 Cruiser' },
    { time: '10:30 PM', normalFare: 1700, businessFare: 1700, vipFare: 2200, isBest: true, bestLabel: 'Best Trip • Late Coach', vehicleType: '42 SEATER premium class G7' },
  ],
  'MTWAPA-NAIROBI': [
    { time: '09:30 PM', normalFare: 1700, businessFare: 1700, vipFare: 2200, isBest: true, bestLabel: 'Best Trip • Normal 1,700 / VIP 2,200', vehicleType: '45 SEATER Scania Cruiser' },
    { time: '10:00 PM', normalFare: 1700, businessFare: 1700, vipFare: 2200, isBest: true, bestLabel: 'Best Trip • Night Express', vehicleType: '44 SEATER G8 Cruiser' },
    { time: '10:30 PM', normalFare: 1700, businessFare: 1700, vipFare: 2200, isBest: true, bestLabel: 'Best Trip • Late Coach', vehicleType: '42 SEATER premium class G7' },
  ],
  'NAIROBI-KILIFI': [
    { time: '07:30 PM', normalFare: 2500, businessFare: 2500, vipFare: 3000, isBest: true, bestLabel: 'Best Trip • Normal 2,500 / VIP 3,000', vehicleType: '45 SEATER Scania Cruiser' },
    { time: '08:30 PM', normalFare: 2500, businessFare: 2500, vipFare: 3000, isBest: true, bestLabel: 'Best Trip • Evening Express', vehicleType: '44 SEATER G8 Cruiser' },
  ],
  'KILIFI-NAIROBI': [
    { time: '07:30 PM', normalFare: 2500, businessFare: 2500, vipFare: 3000, isBest: true, bestLabel: 'Best Trip • Normal 2,500 / VIP 3,000', vehicleType: '45 SEATER Scania Cruiser' },
    { time: '08:30 PM', normalFare: 2500, businessFare: 2500, vipFare: 3000, isBest: true, bestLabel: 'Best Trip • Evening Express', vehicleType: '44 SEATER G8 Cruiser' },
  ],
  'NAIROBI-LAMU': [
    { time: '08:00 PM', normalFare: 2500, businessFare: 2600, vipFare: 2800, isBest: true, bestLabel: 'Best Trip • Cheapest VIP (2,800)', vehicleType: '45 SEATER Executive Cruiser' },
    { time: '09:00 PM', normalFare: 2500, businessFare: 2600, vipFare: 2800, vehicleType: '44 SEATER G8 Cruiser' },
  ],
  'LAMU-NAIROBI': [
    { time: '08:00 PM', normalFare: 2500, businessFare: 2600, vipFare: 2800, isBest: true, bestLabel: 'Best Trip • Cheapest VIP (2,800)', vehicleType: '45 SEATER Executive Cruiser' },
  ],
  'NAIROBI-KAMPALA': [
    { time: '04:00 PM', normalFare: 3500, businessFare: 3500, vipFare: 4500, isBest: true, bestLabel: 'Best Trip • Normal 3,500 / VIP 4,500', vehicleType: '45 SEATER Cross-Border Express' },
    { time: '06:00 PM', normalFare: 3500, businessFare: 3500, vipFare: 4500, vehicleType: '44 SEATER G8 Cruiser' },
  ],
  'KAMPALA-NAIROBI': [
    { time: '04:00 PM', normalFare: 3500, businessFare: 3500, vipFare: 4500, isBest: true, bestLabel: 'Best Trip • Normal 3,500 / VIP 4,500', vehicleType: '45 SEATER Cross-Border Express' },
  ],
  'NAIROBI-MALABA': [
    { time: '04:00 PM', normalFare: 2500, businessFare: 4000, vipFare: 4000, isBest: true, bestLabel: 'Best Trip • Normal 2,500 / VIP 4,000', vehicleType: '45 SEATER Scania Cruiser' },
    { time: '08:00 PM', normalFare: 2500, businessFare: 4000, vipFare: 4000, vehicleType: '44 SEATER G8 Cruiser' },
  ],
  'MALABA-NAIROBI': [
    { time: '12:00 PM', normalFare: 3000, businessFare: 3000, vipFare: 3000, isBest: true, bestLabel: 'Best Trip • Normal 3,000', vehicleType: '46 seater' },
  ],
  'NAIROBI-KISUMU': [
    { time: '06:00 PM', normalFare: 3500, businessFare: 6000, vipFare: 4500, isBest: true, bestLabel: 'Best Trip • Cheapest VIP (4,500)', vehicleType: '45 SEATER Lakeside Express' },
    { time: '08:00 AM', normalFare: 3500, businessFare: 6000, vipFare: 4500, vehicleType: '42 SEATER premium class G7' },
  ],
  'KISUMU-NAIROBI': [
    { time: '04:00 PM', normalFare: 3000, businessFare: 3000, vipFare: 3000, isBest: true, bestLabel: 'Best Trip • Normal 3,000', vehicleType: '46 seater' },
  ],
  'KISUMU-MOMBASA': [
    { time: '04:00 PM', normalFare: 3000, businessFare: 3000, vipFare: 3000, isBest: true, bestLabel: 'Best Trip • Normal 3,000', vehicleType: '46 seater', viaRoute: 'KISUMU TO MOMBASA' },
  ],
  'KISUMU-NAKURU': [
    { time: '04:00 PM', normalFare: 3000, businessFare: 3000, vipFare: 3000, isBest: true, bestLabel: 'Best Trip • Normal 3,000', vehicleType: '46 seater', viaRoute: 'KISUMU TO NAKURU' },
  ],
  'MTITO ANDEI-MOMBASA': [
    { time: '02:55 AM', normalFare: 1500, businessFare: 1500, vipFare: 1500, isBest: true, bestLabel: 'Best Trip • Normal 1,500', vehicleType: '46 seater', viaRoute: 'NAIROBI TO MOMBASA' },
  ],
  'MALABA-EMALI': [
    { time: '12:00 PM', normalFare: 3000, businessFare: 3000, vipFare: 3000, isBest: true, bestLabel: 'Best Trip • Normal 3,000', vehicleType: '46 seater' },
  ],
  'NAIROBI-CHANGAMWE': [
    { time: '10:00 PM', normalFare: 1500, businessFare: 1500, vipFare: 1500, isBest: true, bestLabel: 'Best Trip • Normal 1,500', vehicleType: '46 seater', viaRoute: 'NAIROBI TO MOMBASA' },
  ],
  'NAIROBI-BUNGOMA': [
    { time: '10:55 PM', normalFare: 2200, businessFare: 2200, vipFare: 2200, isBest: true, bestLabel: 'Best Trip • Normal 2,200', vehicleType: '46 seater' },
  ],
  'NAIROBI-KAKAMEGA': [
    { time: '10:55 PM', normalFare: 2200, businessFare: 2200, vipFare: 2200, isBest: true, bestLabel: 'Best Trip • Normal 2,200', vehicleType: '46 seater' },
  ],
};

const TOTAL_SEATS_COUNT = 46;

const isVipSeat = (seatId: string) => {
  return isVipSeatId(seatId);
};

const isBusinessSeat = (seatId: string) => {
  return isBusinessSeatId(seatId);
};

const getSeatPrice = (seatId: string, bus: BusTrip) => {
  if (isVipSeat(seatId)) return Number(bus.vipFare);
  if (isBusinessSeat(seatId)) return Number(bus.businessFare || bus.vipFare);
  return Number(bus.normalFare);
};

function generateRandomBookedSeats(): Set<string> {
  const booked = new Set<string>();
  // Match realistic booked seats pattern from Coastbus Coach (Nairobi - Malindi screenshot)
  // Guarantees VIP seats (B & C) and Business seats (4 & 5) are ALWAYS available
  const sampleBooked = [
    '3', '7', '8', '11', '14', '15', '16', '17', '18', '22'
  ];
  sampleBooked.forEach(s => booked.add(s));

  // Hard safety guarantee: Never mark B, C (VIP) as booked
  booked.delete('B');
  booked.delete('C');
  booked.delete('A');

  // Hard safety guarantee: Never mark 4 and 5 (Business) as booked
  booked.delete('4');
  booked.delete('5');

  return booked;
}

const getPickupPoints = (origin: string): PickupPointItem[] => {
  if (origin === 'Nairobi') {
    return [
      // Nairobi City & Eastern Suburbs
      { value: 'River Road', label: 'River Road', group: 'Nairobi City & Eastern Suburbs' },
      { value: 'Tearoom', label: 'Tearoom', group: 'Nairobi City & Eastern Suburbs' },
      { value: 'Eastleigh', label: 'Eastleigh', group: 'Nairobi City & Eastern Suburbs' },
      { value: 'South C', label: 'South C', group: 'Nairobi City & Eastern Suburbs' },
      { value: 'Airtel Total', label: 'Airtel Total', group: 'Nairobi City & Eastern Suburbs' },
      { value: 'General Motors', label: 'General Motors', group: 'Nairobi City & Eastern Suburbs' },
      { value: 'Imara Daima Total', label: 'Imara Daima Total', group: 'Nairobi City & Eastern Suburbs' },
      { value: 'Cabanas', label: 'Cabanas', group: 'Nairobi City & Eastern Suburbs' },
      { value: 'GSU - Allsops', label: 'GSU - Allsops', group: 'Nairobi City & Eastern Suburbs' },
      { value: 'Industrial Area Go Down', label: 'Industrial Area Go Down', group: 'Nairobi City & Eastern Suburbs' },

      // Nairobi West & Nakuru Highway (Heading West)
      { value: 'Westlands Shell', label: 'Westlands Shell', group: 'Nairobi West & Nakuru Highway (Heading West)' },
      { value: 'Kangemi Stage', label: 'Kangemi Stage', group: 'Nairobi West & Nakuru Highway (Heading West)' },
      { value: 'Kikuyu Stage', label: 'Kikuyu Stage', group: 'Nairobi West & Nakuru Highway (Heading West)' },
      { value: 'Kinoo 87 Stage', label: 'Kinoo 87 Stage', group: 'Nairobi West & Nakuru Highway (Heading West)' },
      { value: 'Zambezi Stage', label: 'Zambezi Stage', group: 'Nairobi West & Nakuru Highway (Heading West)' },
      { value: 'Gitaru Stage', label: 'Gitaru Stage', group: 'Nairobi West & Nakuru Highway (Heading West)' },
      { value: 'Limuru Stage', label: 'Limuru Stage', group: 'Nairobi West & Nakuru Highway (Heading West)' },
      { value: 'Fly Over Stage', label: 'Fly Over Stage', group: 'Nairobi West & Nakuru Highway (Heading West)' },
      { value: 'Kimende Stage', label: 'Kimende Stage', group: 'Nairobi West & Nakuru Highway (Heading West)' },
      { value: 'Naivasha Stage', label: 'Naivasha Stage', group: 'Nairobi West & Nakuru Highway (Heading West)' },
      { value: 'Nakuru Stage', label: 'Nakuru Stage', group: 'Nairobi West & Nakuru Highway (Heading West)' },
      { value: 'Londiani Stage', label: 'Londiani Stage', group: 'Nairobi West & Nakuru Highway (Heading West)' },
      { value: 'Gilgil', label: 'Gilgil', group: 'Nairobi West & Nakuru Highway (Heading West)' },
      { value: 'Ruaka', label: 'Ruaka', group: 'Nairobi West & Nakuru Highway (Heading West)' },
      { value: 'TRM Thika Road', label: 'TRM Thika Road', group: 'Nairobi West & Nakuru Highway (Heading West)' },
      { value: 'Eldoret Stage', label: 'Eldoret Stage', group: 'Nairobi West & Nakuru Highway (Heading West)' },

      // Mombasa Highway Stops (Heading South-East)
      { value: 'Mlolongo - Petmark', label: 'Mlolongo - Petmark', group: 'Mombasa Highway Stops (Heading South-East)' },
      { value: 'Mlolongo (Prestige)', label: 'Mlolongo (Prestige)', group: 'Mombasa Highway Stops (Heading South-East)' },
      { value: 'Arthriver - Devki', label: 'Arthriver - Devki', group: 'Mombasa Highway Stops (Heading South-East)' },
      { value: 'Machakos Junction', label: 'Machakos Junction', group: 'Mombasa Highway Stops (Heading South-East)' },
      { value: 'Salama', label: 'Salama', group: 'Mombasa Highway Stops (Heading South-East)' },
      { value: 'Sultan Hamud', label: 'Sultan Hamud', group: 'Mombasa Highway Stops (Heading South-East)' },
      { value: 'Emali', label: 'Emali', group: 'Mombasa Highway Stops (Heading South-East)' },
      { value: 'Makutano', label: 'Makutano', group: 'Mombasa Highway Stops (Heading South-East)' },
      { value: 'Kibwezi', label: 'Kibwezi', group: 'Mombasa Highway Stops (Heading South-East)' },
      { value: 'Mtito Andei', label: 'Mtito Andei', group: 'Mombasa Highway Stops (Heading South-East)' },

      { value: 'Other', label: 'Other / Along the way' }
    ];
  }

  if (origin === 'Mombasa') {
    return [
      { value: 'Mwembe Tayari', label: 'Mwembe Tayari' },
      { value: 'Nyali', label: 'Nyali' },
      { value: 'Bamburi', label: 'Bamburi' },
      { value: 'Mtwapa Stage', label: 'Mtwapa Stage' },
      { value: 'Kilifi Stage', label: 'Kilifi Stage' },
      { value: 'Malindi Stage', label: 'Malindi Stage' },
      { value: 'Other', label: 'Other / Along the way' }
    ];
  }

  if (origin === 'Eldoret') {
    return [
      { value: 'Eldoret Main Stage', label: 'Eldoret Main Stage' },
      { value: 'Nakuru Stage', label: 'Nakuru Stage' },
      { value: 'Naivasha Stage', label: 'Naivasha Stage' },
      { value: 'Other', label: 'Other / Along the way' }
    ];
  }

  return [
    { value: `${origin} Main Stage`, label: `${origin} Main Stage` },
    { value: 'Other', label: 'Other / Along the way' }
  ];
};

const getDropPoints = (destination: string): PickupPointItem[] => {
  if (destination === 'Mombasa') {
    return [
      { value: 'Mwembe Tayari', label: 'Mwembe Tayari' },
      { value: 'Nyali', label: 'Nyali' },
      { value: 'Bamburi', label: 'Bamburi' },
      { value: 'Mtwapa Stage', label: 'Mtwapa Stage' },
      { value: 'Kilifi Stage', label: 'Kilifi Stage' },
      { value: 'Malindi Stage', label: 'Malindi Stage' },
      { value: 'Other', label: 'Other / Along the way' }
    ];
  }

  if (destination === 'Nairobi') {
    return [
      { value: 'River Road', label: 'River Road', group: 'Nairobi City & Eastern Suburbs' },
      { value: 'Tearoom', label: 'Tearoom', group: 'Nairobi City & Eastern Suburbs' },
      { value: 'Eastleigh', label: 'Eastleigh', group: 'Nairobi City & Eastern Suburbs' },
      { value: 'South C', label: 'South C', group: 'Nairobi City & Eastern Suburbs' },
      { value: 'Airtel Total', label: 'Airtel Total', group: 'Nairobi City & Eastern Suburbs' },
      { value: 'General Motors', label: 'General Motors', group: 'Nairobi City & Eastern Suburbs' },
      { value: 'Imara Daima Total', label: 'Imara Daima Total', group: 'Nairobi City & Eastern Suburbs' },
      { value: 'Cabanas', label: 'Cabanas', group: 'Nairobi City & Eastern Suburbs' },
      { value: 'Westlands Shell', label: 'Westlands Shell', group: 'Nairobi West & Nakuru Highway' },
      { value: 'Other', label: 'Other / Along the way' }
    ];
  }

  if (destination === 'Eldoret') {
    return [
      { value: 'Eldoret Main Stage', label: 'Eldoret Main Stage' },
      { value: 'Other', label: 'Other / Along the way' }
    ];
  }

  return [
    { value: `${destination} Main Stage`, label: `${destination} Main Stage` },
    { value: 'Other', label: 'Other / Along the way' }
  ];
};

const formatMoney = (val: string | number) => {
  const numericVal = typeof val === 'string' ? parseInt(val) || 0 : val;
  return new Intl.NumberFormat('en-KE').format(numericVal);
};

const getRouteAbbreviation = (fromCity: string, toCity: string) => {
  const getAbbr = (city: string) => {
    const c = city.toUpperCase();
    if (c === 'NAIROBI') return 'NBI';
    if (c === 'MOMBASA') return 'MSA';
    if (c === 'MTWAPA') return 'MTWP';
    if (c === 'ELDORET') return 'ELD';
    if (c === 'NAKURU') return 'NKR';
    if (c === 'MALINDI') return 'MLD';
    if (c === 'KILIFI') return 'KLF';
    if (c === 'BAMBURI') return 'BMB';
    return c.slice(0, 3);
  };
  return `${getAbbr(fromCity)}-${getAbbr(toCity)}`;
};

const formatTimePadded = (timeStr: string) => {
  const parts = timeStr.split(' ');
  if (parts.length === 2) {
    const timeParts = parts[0].split(':');
    if (timeParts.length === 2) {
      const hours = timeParts[0].padStart(2, '0');
      return `${hours}:${timeParts[1]} ${parts[1]}`;
    }
  }
  return timeStr;
};

const calculateArrivalTime = (departureTimeStr: string, durationStr: string) => {
  try {
    const [time, modifier] = departureTimeStr.split(' ');
    let [hours, minutes] = time.split(':').map(Number);
    if (!minutes) minutes = 0;

    if (modifier === 'PM' && hours < 12) hours += 12;
    if (modifier === 'AM' && hours === 12) hours = 0;

    let durationHours = 0;
    let durationMinutes = 0;

    const hMatch = durationStr.match(/(\d+)\s*h/);
    const mMatch = durationStr.match(/(\d+)\s*m/);
    const hrMatch = durationStr.match(/(\d+)\s*hour/);

    if (hMatch) {
      durationHours = parseInt(hMatch[1]);
    } else if (hrMatch) {
      durationHours = parseInt(hrMatch[1]);
    }

    if (mMatch) {
      durationMinutes = parseInt(mMatch[1]);
    } else {
      // If no minutes match, check if it's "14-16 hours" and take average or similar
      const rangeMatch = durationStr.match(/(\d+)-(\d+)\s*hours/);
      if (rangeMatch) {
        durationHours = Math.round((parseInt(rangeMatch[1]) + parseInt(rangeMatch[2])) / 2);
      }
    }

    let finalHours = (hours + durationHours) % 24;
    let finalMinutes = minutes + durationMinutes;
    if (finalMinutes >= 60) {
      finalHours = (finalHours + Math.floor(finalMinutes / 60)) % 24;
      finalMinutes = finalMinutes % 60;
    }

    const ampm = finalHours >= 12 ? 'PM' : 'AM';
    let displayHours = finalHours % 12;
    if (displayHours === 0) displayHours = 12;
    const displayMinutes = finalMinutes.toString().padStart(2, '0');

    return `${displayHours.toString().padStart(2, '0')}:${displayMinutes} ${ampm}`;
  } catch (e) {
    return '07:00 AM';
  }
};

export function getLocalDateString(d: Date = new Date()): string {
  const year = d.getFullYear();
  const month = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

export function parseTimeStringToMinutes(timeStr: string): number {
  if (!timeStr) return 0;
  const match = timeStr.trim().match(/^(\d{1,2}):(\d{2})\s*(AM|PM)?$/i);
  if (!match) return 0;
  let hours = parseInt(match[1], 10);
  const minutes = parseInt(match[2], 10);
  const meridiem = match[3]?.toUpperCase();
  if (meridiem === 'PM' && hours < 12) hours += 12;
  else if (meridiem === 'AM' && hours === 12) hours = 0;
  return hours * 60 + minutes;
}

const CoastbusLogoMini = () => (
  <CoastbusLogo compact className="scale-90 origin-left" />
);

export default function BookingForm() {
  const [step, setStep] = useState<Step>('search');
  const [isStepLoading, setIsStepLoading] = useState(false);
  const [targetStep, setTargetStep] = useState<Step>('search');
  const dateInputRef = useRef<HTMLInputElement>(null);

  // Live Time & Date state updated every second
  const [now, setNow] = useState(() => new Date());

  useEffect(() => {
    const timer = setInterval(() => {
      setNow(new Date());
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const goToStep = (newStep: Step) => {
    setIsStepLoading(true);
    setTargetStep(newStep);
    window.scrollTo({ top: 0, behavior: 'smooth' });

    const timer = setTimeout(() => {
      setStep(newStep);
      setIsStepLoading(false);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }, 750);

    return () => clearTimeout(timer);
  };

  // Search State - defaults to current local date
  const [tripType, setTripType] = useState('one-way');
  const [from, setFrom] = useState('');
  const [to, setTo] = useState('');
  const [date, setDate] = useState(() => getLocalDateString());

  // Custom Dropdown States
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const [fromSearch, setFromSearch] = useState('');
  const [toSearch, setToSearch] = useState('');
  const [pickupSearch, setPickupSearch] = useState('');
  const [dropSearch, setDropSearch] = useState('');

  // Results State
  const [availableBuses, setAvailableBuses] = useState<BusTrip[]>([]);
  const [selectedBus, setSelectedBus] = useState<BusTrip | null>(null);

  // Seats State
  const [selectedSeats, setSelectedSeats] = useState<string[]>([]);

  // Details State
  const [passengerName, setPassengerName] = useState('');
  const [phoneNumber, setPhoneNumber] = useState('');
  const [idNumber, setIdNumber] = useState('');
  const [pickupPoint, setPickupPoint] = useState('');
  const [customPickup, setCustomPickup] = useState('');
  const [dropPoint, setDropPoint] = useState('');
  const [customDrop, setCustomDrop] = useState('');
  const [luggage, setLuggage] = useState('No heavy luggage');
  const [medical, setMedical] = useState('');

  const availableDestinations = useMemo(() => {
    const dests = routesData.filter(r => r.origin === from).map(r => r.destination);
    return Array.from(new Set(dests)).sort();
  }, [from]);

  useEffect(() => {
    if (availableDestinations.length > 0 && !availableDestinations.includes(to)) {
      setTo(availableDestinations[0]);
    }
  }, [from, availableDestinations, to]);

  const currentRoute = routesData.find(r => r.origin === from && r.destination === to);
  const tripMultiplier = tripType === 'round-trip' ? 2 : 1;

  const { normalFare, vipFare } = useMemo(() => {
    if (!currentRoute) return { normalFare: '', vipFare: '' };
    const matches = [...currentRoute.fare.matchAll(/(\d+)/g)].map(m => m[1]);
    if (matches.length > 1) {
      return { normalFare: matches[0], vipFare: matches[matches.length - 1] };
    }
    return { normalFare: matches[0] || currentRoute.fare, vipFare: matches[0] || currentRoute.fare };
  }, [currentRoute]);

  const isLongDistance = useMemo(() => {
    if (!currentRoute) return false;
    const match = currentRoute.duration.match(/(\d+)/);
    return match ? parseInt(match[1]) >= 10 : false;
  }, [currentRoute]);

  const handleSearch = (overrideDate?: string) => {
    if (!currentRoute) return;
    const searchDate = overrideDate || date;
    const todayStr = getLocalDateString(now);
    const isToday = searchDate === todayStr;
    const currentMinutes = now.getHours() * 60 + now.getMinutes();

    const routeKey = `${from.toUpperCase()}-${to.toUpperCase()}`;
    const specificSchedule = SPECIFIC_ROUTE_SCHEDULES[routeKey];

    let buses: BusTrip[];

    if (specificSchedule && specificSchedule.length > 0) {
      // If booking for today, exclude departures whose time has already passed
      const availableSchedule = isToday
        ? specificSchedule.filter(trip => parseTimeStringToMinutes(trip.time) > currentMinutes)
        : specificSchedule;

      buses = availableSchedule.map((trip, i) => {
        const booked = generateRandomBookedSeats();
        return {
          id: `bus-${i}`,
          time: trip.time,
          departureLabel: formatTimePadded(trip.time),
          duration: currentRoute.duration,
          normalFare: String(trip.normalFare),
          businessFare: String(trip.businessFare),
          vipFare: String(trip.vipFare),
          bookedSeats: booked,
          totalSeats: TOTAL_SEATS_COUNT,
          rating: '5.0',
          vehicleType: trip.vehicleType || '46 seater',
          isBestTrip: trip.isBest,
          bestTripLabel: trip.bestLabel,
          viaRoute: trip.viaRoute || `${from.toUpperCase()} - ${to.toUpperCase()} VIA HIGHWAY`,
        };
      });
    } else {
      const allTimes = isLongDistance
        ? ['08:30 AM', '11:00 AM', '02:30 PM', '06:00 PM', '09:00 PM', '09:30 PM', '10:30 PM']
        : ['08:30 AM', '11:00 AM', '03:00 PM', '06:00 PM', '09:30 PM', '10:15 PM'];

      const filteredTimes = isToday
        ? allTimes.filter(t => parseTimeStringToMinutes(t) > currentMinutes)
        : allTimes;

      const vehicleTypesList = [
        '46 seater',
        '46 SEATER A',
        '42 SEATER premium class G7',
        '45 SEATER premium class'
      ];

      const viaList = [
        'MTWAPA - THIKA VIA NBI',
        'MTWAPA-BONDENI-EASTLEIGH',
        'MTWAPA-BAMBURI-EASTLEIGH',
        `${from.toUpperCase()} - ${to.toUpperCase()} VIA HIGHWAY`
      ];

      const defaultBusiness = String(Math.round((Number(vipFare) + Number(normalFare)) / 2));

      buses = filteredTimes.map((t, i) => {
        const booked = generateRandomBookedSeats();
        return {
          id: `bus-${i}`,
          time: t,
          departureLabel: formatTimePadded(t),
          duration: currentRoute.duration,
          normalFare,
          businessFare: defaultBusiness,
          vipFare,
          bookedSeats: booked,
          totalSeats: TOTAL_SEATS_COUNT,
          rating: '5.0',
          vehicleType: vehicleTypesList[i % vehicleTypesList.length],
          isBestTrip: i === 0,
          viaRoute: viaList[i % viaList.length],
        };
      });
    }

    setAvailableBuses(buses);
    goToStep('results');
  };

  const handleViewSeats = (bus: BusTrip) => {
    setSelectedBus(bus);
    setSelectedSeats([]);
    goToStep('seats');
  };

  const playSeatSound = (_selected: boolean) => {};

  const toggleSeat = (seatId: string) => {
    if (selectedBus?.bookedSeats.has(seatId) && !['B', 'C', '4', '5'].includes(seatId)) return;

    if (selectedSeats.includes(seatId)) {
      setSelectedSeats(selectedSeats.filter(s => s !== seatId));
      playSeatSound(false);
    } else {
      setSelectedSeats([...selectedSeats, seatId]);
      playSeatSound(true);
    }
  };

  const getTotalPrice = () => {
    if (!selectedBus) return 0;
    const oneWayTotal = selectedSeats.reduce((acc, seat) => {
      return acc + getSeatPrice(seat, selectedBus);
    }, 0);

    return oneWayTotal * tripMultiplier;
  };

  const handleFinalBook = () => {
    const seatsStr = selectedSeats.join(', ');
    const totalFare = formatMoney(getTotalPrice());
    const selectedDepartureTime = selectedBus?.departureLabel || 'Pending';
    const finalPickup = pickupPoint === 'Other' ? (customPickup || 'Other') : (pickupPoint || 'Not specified');
    const finalDrop = dropPoint === 'Other' ? (customDrop || 'Other') : (dropPoint || 'Not specified');

    let text = `*━━━━━━━━━━━━━━━━━━━━━*\n`;
    text += `   *COASTBUS COACH*\n`;
    text += `   _Comfort in Motion Across East Africa_\n`;
    text += `*━━━━━━━━━━━━━━━━━━━━━*\n\n`;
    text += `*OFFICIAL BOOKING REQUEST*\n`;
    text += `---------------------------------------------\n`;
    text += `*Route:* _${from.toUpperCase()} to ${to.toUpperCase()}_\n`;
    text += `*Trip Type:* _${tripType === 'one-way' ? 'One-Way' : 'Round-Trip'}_\n`;
    text += `*Date of Travel:* _${date}_\n`;
    text += `*Scheduled Departure:* _${selectedDepartureTime}_\n`;
    text += `*Service Class:* _${selectedBus?.vehicleType || 'Executive Class'}_\n\n`;

    text += `*PASSENGER INFORMATION:*\n`;
    text += `• *Name:* _${passengerName}_\n`;
    text += `• *ID / Passport:* _${idNumber}_\n`;
    text += `• *Contact Phone:* _${phoneNumber}_\n\n`;

    text += `*SEAT RESERVATION:*\n`;
    text += `• *Selected Seat(s):* *${seatsStr}*\n`;
    text += `• *Total Payable Fare:* *KES ${totalFare}*\n\n`;

    text += `*TRAVEL STATIONS:*\n`;
    text += `• *Boarding Point:* *${finalPickup}*\n`;
    text += `• *Alighting Point:* *${finalDrop}*\n\n`;

    text += `*ADDITIONAL SPECIFICATIONS:*\n`;
    text += `• *Luggage Allowance:* _${luggage}_\n`;
    text += `• *Special Medical Needs:* _${medical || 'None specified'}_\n\n`;

    text += `*━━━━━━━━━━━━━━━━━━━━━*\n`;
    text += `_Thank you for choosing Coastbus. This request has been pre-validated and formatted via the official online booking engine._`;

    const whatsappUrl = `https://wa.me/254184713082?text=${encodeURIComponent(text)}`;
    window.open(whatsappUrl, '_blank');
  };

  useEffect(() => {
    const handleSelectRoute = (e: Event) => {
      const customEvent = e as CustomEvent;
      if (customEvent.detail) {
        const { from, to } = customEvent.detail;
        if (from) setFrom(from);
        if (to) setTo(to);
        goToStep('search');
      }
    };
    window.addEventListener('select-route', handleSelectRoute);
    return () => window.removeEventListener('select-route', handleSelectRoute);
  }, []);

  // Route landing pages link here as /?from=Nairobi&to=Mombasa, so arrive pre-filled.
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const paramFrom = params.get('from');
    const paramTo = params.get('to');
    if (!paramFrom && !paramTo) return;

    const match = routesData.find(
      r =>
        (!paramFrom || r.origin.toLowerCase() === paramFrom.toLowerCase()) &&
        (!paramTo || r.destination.toLowerCase() === paramTo.toLowerCase())
    );
    if (!match) return;

    setFrom(match.origin);
    setTo(match.destination);
  }, []);

  useEffect(() => {
    setPickupPoint('');
    setCustomPickup('');
  }, [from]);

  useEffect(() => {
    setDropPoint('');
    setCustomDrop('');
  }, [to]);

  const renderCustomDropDropdown = (onSelect: (value: string) => void, selectedValue: string, dropdownId: string) => {
    const points = getDropPoints(to);
    const filteredPoints = points.filter(p => p.label.toLowerCase().includes(dropSearch.toLowerCase()));

    // Group filteredPoints by their group field
    const groups: { [key: string]: PickupPointItem[] } = {};
    const nonGrouped: PickupPointItem[] = [];

    filteredPoints.forEach(p => {
      if (p.group) {
        if (!groups[p.group]) {
          groups[p.group] = [];
        }
        groups[p.group].push(p);
      } else {
        nonGrouped.push(p);
      }
    });

    return (
      <div className="absolute top-full left-0 right-0 mt-2 bg-white border border-gray-200 rounded-2xl shadow-xl z-50 overflow-hidden animate-in fade-in slide-in-from-top-2 duration-200">
        <div className="p-2 border-b border-gray-100 flex items-center gap-2 bg-gray-50">
          <Search className="w-4 h-4 text-gray-400" />
          <input
            type="text"
            placeholder="Search dropping point..."
            value={dropSearch}
            onChange={(e) => setDropSearch(e.target.value)}
            onClick={(e) => e.stopPropagation()}
            className="w-full text-sm font-bold bg-transparent outline-none text-gray-800"
          />
          {dropSearch && (
            <button onClick={(e) => { e.stopPropagation(); setDropSearch(''); }}>
              <X className="w-4 h-4 text-gray-400" />
            </button>
          )}
        </div>
        <div className="max-h-64 overflow-y-auto py-1">
          {Object.keys(groups).map(groupName => (
            <div key={groupName}>
              <div className="px-4 py-2 text-[10px] font-black text-gray-400 uppercase tracking-widest bg-gray-50/50">
                {groupName}
              </div>
              {groups[groupName].map(item => (
                <button
                  key={item.value}
                  onClick={(e) => {
                    e.stopPropagation();
                    onSelect(item.value);
                    setOpenDropdown(null);
                    setDropSearch('');
                  }}
                  className={`w-full text-left px-6 py-2.5 text-sm font-bold flex items-center justify-between transition-colors ${selectedValue === item.value ? 'bg-red-50 text-red-600' : 'text-gray-700 hover:bg-gray-50'}`}
                >
                  <span>{item.label}</span>
                  {selectedValue === item.value && <Check className="w-4 h-4 text-red-600" />}
                </button>
              ))}
            </div>
          ))}
          {nonGrouped.length > 0 && (
            <div>
              {Object.keys(groups).length > 0 && (
                <div className="px-4 py-2 text-[10px] font-black text-gray-400 uppercase tracking-widest bg-gray-50/50 border-t border-gray-100">
                  Stations
                </div>
              )}
              {nonGrouped.map(item => (
                <button
                  key={item.value}
                  onClick={(e) => {
                    e.stopPropagation();
                    onSelect(item.value);
                    setOpenDropdown(null);
                    setDropSearch('');
                  }}
                  className={`w-full text-left px-4 py-2.5 text-sm font-bold flex items-center justify-between transition-colors ${selectedValue === item.value ? 'bg-red-50 text-red-600' : 'text-gray-700 hover:bg-gray-50'}`}
                >
                  <span>{item.label}</span>
                  {selectedValue === item.value && <Check className="w-4 h-4 text-red-600" />}
                </button>
              ))}
            </div>
          )}
          {filteredPoints.length === 0 && (
            <div className="px-4 py-6 text-center text-sm text-gray-400 font-medium">
              No dropping points found
            </div>
          )}
        </div>
      </div>
    );
  };

  const renderCustomPickupDropdown = (onSelect: (value: string) => void, selectedValue: string, dropdownId: string) => {
    const points = getPickupPoints(from);
    const filteredPoints = points.filter(p => p.label.toLowerCase().includes(pickupSearch.toLowerCase()));

    // Group filteredPoints by their group field
    const groups: { [key: string]: PickupPointItem[] } = {};
    const nonGrouped: PickupPointItem[] = [];

    filteredPoints.forEach(p => {
      if (p.group) {
        if (!groups[p.group]) {
          groups[p.group] = [];
        }
        groups[p.group].push(p);
      } else {
        nonGrouped.push(p);
      }
    });

    return (
      <div className="absolute top-full left-0 right-0 mt-2 bg-white border border-gray-200 rounded-2xl shadow-xl z-50 overflow-hidden animate-in fade-in slide-in-from-top-2 duration-200">
        <div className="p-2 border-b border-gray-100 flex items-center gap-2 bg-gray-50">
          <Search className="w-4 h-4 text-gray-400" />
          <input
            type="text"
            placeholder="Search boarding point..."
            value={pickupSearch}
            onChange={(e) => setPickupSearch(e.target.value)}
            onClick={(e) => e.stopPropagation()}
            className="w-full text-sm font-bold bg-transparent outline-none text-gray-800"
          />
          {pickupSearch && (
            <button onClick={(e) => { e.stopPropagation(); setPickupSearch(''); }}>
              <X className="w-4 h-4 text-gray-400" />
            </button>
          )}
        </div>
        <div className="max-h-64 overflow-y-auto py-1">
          {Object.keys(groups).map(groupName => (
            <div key={groupName}>
              <div className="px-4 py-2 text-[10px] font-black text-gray-400 uppercase tracking-widest bg-gray-50/50">
                {groupName}
              </div>
              {groups[groupName].map(item => (
                <button
                  key={item.value}
                  onClick={(e) => {
                    e.stopPropagation();
                    onSelect(item.value);
                    setOpenDropdown(null);
                    setPickupSearch('');
                  }}
                  className={`w-full text-left px-6 py-2.5 text-sm font-bold flex items-center justify-between transition-colors ${selectedValue === item.value ? 'bg-red-50 text-red-600' : 'text-gray-700 hover:bg-gray-50'}`}
                >
                  <span>{item.label}</span>
                  {selectedValue === item.value && <Check className="w-4 h-4 text-red-600" />}
                </button>
              ))}
            </div>
          ))}
          {nonGrouped.length > 0 && (
            <div>
              {Object.keys(groups).length > 0 && (
                <div className="px-4 py-2 text-[10px] font-black text-gray-400 uppercase tracking-widest bg-gray-50/50 border-t border-gray-100">
                  Stations
                </div>
              )}
              {nonGrouped.map(item => (
                <button
                  key={item.value}
                  onClick={(e) => {
                    e.stopPropagation();
                    onSelect(item.value);
                    setOpenDropdown(null);
                    setPickupSearch('');
                  }}
                  className={`w-full text-left px-4 py-2.5 text-sm font-bold flex items-center justify-between transition-colors ${selectedValue === item.value ? 'bg-red-50 text-red-600' : 'text-gray-700 hover:bg-gray-50'}`}
                >
                  <span>{item.label}</span>
                  {selectedValue === item.value && <Check className="w-4 h-4 text-red-600" />}
                </button>
              ))}
            </div>
          )}
          {filteredPoints.length === 0 && (
            <div className="px-4 py-6 text-center text-sm text-gray-400 font-medium">
              No boarding points found
            </div>
          )}
        </div>
      </div>
    );
  };

  const formattedDisplayDate = useMemo(() => {
    try {
      if (!date) return 'Select Date';
      const parts = date.split('-');
      if (parts.length === 3) {
        const d = new Date(parseInt(parts[0]), parseInt(parts[1]) - 1, parseInt(parts[2]));
        return d.toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' });
      }
      return date;
    } catch {
      return date;
    }
  }, [date]);

  const renderSearchStep = () => (
    <>
      {/* Trip Type Radio Selector */}
      <div className="flex items-center gap-4 md:gap-6 mb-2.5 md:mb-3 px-1">
        <label className="flex items-center gap-1.5 md:gap-2 text-[9px] md:text-xs font-bold text-gray-800 cursor-pointer select-none">
          <span className={`w-3 h-3 md:w-4 md:h-4 rounded-full border-2 flex items-center justify-center transition-all ${tripType === 'one-way' ? 'border-[#2147c9] bg-white' : 'border-gray-300 bg-white'}`}>
            {tripType === 'one-way' && <span className="w-1.5 h-1.5 md:w-2 md:h-2 rounded-full bg-[#2147c9]" />}
          </span>
          <input
            type="radio"
            name="tripType"
            checked={tripType === 'one-way'}
            onChange={() => setTripType('one-way')}
            className="hidden"
          />
          One Way
        </label>
        <label className="flex items-center gap-1.5 md:gap-2 text-[9px] md:text-xs font-bold text-gray-500 hover:text-gray-800 transition-colors cursor-pointer select-none">
          <span className={`w-3 h-3 md:w-4 md:h-4 rounded-full border-2 flex items-center justify-center transition-all ${tripType === 'round-trip' ? 'border-[#2147c9] bg-white' : 'border-gray-300 bg-white'}`}>
            {tripType === 'round-trip' && <span className="w-1.5 h-1.5 md:w-2 md:h-2 rounded-full bg-[#2147c9]" />}
          </span>
          <input
            type="radio"
            name="tripType"
            checked={tripType === 'round-trip'}
            onChange={() => setTripType('round-trip')}
            className="hidden"
          />
          Round Trip
        </label>
      </div>

      {/* Book your next ticket using travler subtitle */}
      <div className="text-center mb-2.5 md:mb-3 text-[9px] md:text-xs text-gray-600 font-medium flex items-center justify-center gap-1 md:gap-1.5 select-none whitespace-nowrap">
        <span>Book your next ticket using</span>
        <span className="inline-flex items-center gap-0.5 font-black tracking-tight">
          <span className="w-3 h-3 md:w-4 md:h-4 rounded-sm bg-[#c41e1e] text-white text-[8px] md:text-[10px] flex items-center justify-center font-bold">t</span>
          <span className="text-[#1e3a8a] text-[11px] md:text-sm font-black">ravler</span>
        </span>
      </div>

      {/* 3 Clean White Input Boxes */}
      <div className="space-y-1.5 md:space-y-2.5">
        {/* From Field */}
        <div className={`relative bg-white border border-[#cbd5ff] md:border-gray-200 rounded-md md:rounded-xl p-2 md:p-3 shadow-2xs transition-all ${openDropdown === 'from' ? 'z-40 ring-2 ring-gray-900/10' : 'z-10'}`}>
          <label className="block text-[8px] md:text-[10px] font-bold tracking-wide md:tracking-wider text-gray-500 md:text-gray-400 md:uppercase mb-0.5">From</label>
          <div
            onClick={() => setOpenDropdown(openDropdown === 'from' ? null : 'from')}
            className="flex items-center justify-between gap-2 md:gap-3 cursor-pointer select-none"
          >
            <div className="flex items-center gap-2 md:gap-3">
              <Bus className="w-3.5 h-3.5 md:w-5 md:h-5 text-gray-500 md:text-gray-400 shrink-0" />
              <span className={`text-[10px] md:text-base tracking-tight ${from ? 'text-gray-900 font-bold uppercase' : 'text-gray-600 font-medium'}`}>{from || 'e.g. Mombasa'}</span>
            </div>
            <ChevronDown className={`w-3 h-3 md:w-4 md:h-4 text-gray-400 transition-transform duration-200 ${openDropdown === 'from' ? 'rotate-180' : ''}`} />
          </div>

          {openDropdown === 'from' && (
            <div className="absolute top-full left-0 right-0 mt-2 bg-white border border-gray-200 rounded-2xl shadow-xl z-50 overflow-hidden animate-in fade-in slide-in-from-top-2 duration-200">
              <div className="p-2.5 border-b border-gray-100 flex items-center gap-2 bg-gray-50">
                <Search className="w-4 h-4 text-gray-400" />
                <input
                  type="text"
                  placeholder="Search origin..."
                  value={fromSearch}
                  onChange={(e) => setFromSearch(e.target.value)}
                  onClick={(e) => e.stopPropagation()}
                  className="w-full text-sm font-semibold bg-transparent outline-none text-gray-800"
                />
                {fromSearch && (
                  <button onClick={(e) => { e.stopPropagation(); setFromSearch(''); }}>
                    <X className="w-4 h-4 text-gray-400" />
                  </button>
                )}
              </div>
              <div className="max-h-60 overflow-y-auto py-1">
                {uniqueOrigins
                  .filter(o => o.toLowerCase().includes(fromSearch.toLowerCase()))
                  .map(origin => (
                    <button
                      key={origin}
                      onClick={() => {
                        setFrom(origin);
                        setOpenDropdown(null);
                        setFromSearch('');
                      }}
                      className={`w-full text-left px-4 py-3 text-sm font-semibold flex items-center justify-between transition-colors ${from === origin ? 'bg-red-50 text-red-600' : 'text-gray-700 hover:bg-gray-50'}`}
                    >
                      <div className="flex items-center gap-2">
                        <MapPin className="w-4 h-4 text-gray-400" />
                        <span>{origin}</span>
                      </div>
                      {from === origin && <Check className="w-4 h-4 text-red-600" />}
                    </button>
                  ))}
              </div>
            </div>
          )}
        </div>

        {/* To Field */}
        <div className={`relative bg-white border border-[#cbd5ff] md:border-gray-200 rounded-md md:rounded-xl p-2 md:p-3 shadow-2xs transition-all ${openDropdown === 'to' ? 'z-40 ring-2 ring-gray-900/10' : 'z-10'}`}>
          <label className="block text-[8px] md:text-[10px] font-bold tracking-wide md:tracking-wider text-gray-500 md:text-gray-400 md:uppercase mb-0.5">To</label>
          <div
            onClick={() => setOpenDropdown(openDropdown === 'to' ? null : 'to')}
            className="flex items-center justify-between gap-2 md:gap-3 cursor-pointer select-none"
          >
            <div className="flex items-center gap-2 md:gap-3">
              <MapPin className="w-3.5 h-3.5 md:w-5 md:h-5 text-gray-500 md:text-gray-400 shrink-0" />
              <span className={`text-[10px] md:text-base tracking-tight ${to ? 'text-gray-900 font-bold uppercase' : 'text-gray-600 font-medium'}`}>{to || 'e.g. Nairobi'}</span>
            </div>
            <ChevronDown className={`w-3 h-3 md:w-4 md:h-4 text-gray-400 transition-transform duration-200 ${openDropdown === 'to' ? 'rotate-180' : ''}`} />
          </div>

          {openDropdown === 'to' && (
            <div className="absolute top-full left-0 right-0 mt-2 bg-white border border-gray-200 rounded-2xl shadow-xl z-50 overflow-hidden animate-in fade-in slide-in-from-top-2 duration-200">
              <div className="p-2.5 border-b border-gray-100 flex items-center gap-2 bg-gray-50">
                <Search className="w-4 h-4 text-gray-400" />
                <input
                  type="text"
                  placeholder="Search destination..."
                  value={toSearch}
                  onChange={(e) => setToSearch(e.target.value)}
                  onClick={(e) => e.stopPropagation()}
                  className="w-full text-sm font-semibold bg-transparent outline-none text-gray-800"
                />
                {toSearch && (
                  <button onClick={(e) => { e.stopPropagation(); setToSearch(''); }}>
                    <X className="w-4 h-4 text-gray-400" />
                  </button>
                )}
              </div>
              <div className="max-h-60 overflow-y-auto py-1">
                {(availableDestinations.length > 0 ? availableDestinations : [to])
                  .filter(d => d.toLowerCase().includes(toSearch.toLowerCase()))
                  .map(dest => (
                    <button
                      key={dest}
                      onClick={() => {
                        setTo(dest);
                        setOpenDropdown(null);
                        setToSearch('');
                      }}
                      className={`w-full text-left px-4 py-3 text-sm font-semibold flex items-center justify-between transition-colors ${to === dest ? 'bg-red-50 text-red-600' : 'text-gray-700 hover:bg-gray-50'}`}
                    >
                      <div className="flex items-center gap-2">
                        <MapPin className="w-4 h-4 text-gray-400" />
                        <span>{dest}</span>
                      </div>
                      {to === dest && <Check className="w-4 h-4 text-red-600" />}
                    </button>
                  ))}
              </div>
            </div>
          )}
        </div>

        {/* Travel Date Field - Entire region is tappable */}
        <div
          onClick={() => {
            try {
              if (dateInputRef.current && 'showPicker' in dateInputRef.current) {
                dateInputRef.current.showPicker();
              } else {
                dateInputRef.current?.focus();
                dateInputRef.current?.click();
              }
            } catch (err) {
              dateInputRef.current?.click();
            }
          }}
          className="relative bg-white border border-[#cbd5ff] md:border-gray-200 hover:border-gray-300 active:border-gray-400 rounded-md md:rounded-xl p-2 md:p-3 shadow-2xs transition-all z-10 cursor-pointer select-none"
        >
          <div className="flex items-center justify-between mb-0.5 pointer-events-none">
            <label className="block text-[8px] md:text-[10px] font-bold tracking-wide md:tracking-wider text-gray-500 md:text-gray-400 md:uppercase cursor-pointer">Travel Date</label>
            {date === getLocalDateString(now) && (
              <span className="hidden md:inline text-[9px] font-black text-red-600 bg-red-50 border border-red-200/80 px-1.5 py-0.2 rounded uppercase tracking-wider">
                Today
              </span>
            )}
          </div>
          <div className="flex items-center gap-2 md:gap-3 pointer-events-none">
            <Calendar className="w-3.5 h-3.5 md:w-5 md:h-5 text-gray-500 md:text-gray-400 shrink-0" />
            <span className="font-bold text-gray-900 text-[10px] md:text-base tracking-tight">
              {formattedDisplayDate}
            </span>
          </div>
          <input
            ref={dateInputRef}
            type="date"
            value={date}
            min={getLocalDateString(now)}
            onChange={(e) => setDate(e.target.value)}
            className="absolute inset-0 opacity-0 cursor-pointer w-full h-full z-20"
          />
        </div>
      </div>

      {/* Live System Time indicator */}
      <div className="hidden flex items-center justify-between px-1.5 py-1 text-[11px] text-gray-500 font-semibold select-none">
        <div className="flex items-center gap-1.5">
          <Clock className="w-3.5 h-3.5 text-red-600" />
          <span>Current Time: <strong className="text-gray-800">{now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' })}</strong></span>
        </div>
        <span className="text-[10px] text-gray-400 font-medium">
          {Intl.DateTimeFormat().resolvedOptions().timeZone}
        </span>
      </div>

      {/* Pill SEARCH BUS button */}
      <button
        onClick={() => handleSearch()}
        className="w-full mt-2 md:mt-2.5 bg-[#657ee4] hover:bg-[#526bd4] active:scale-[0.99] text-white font-extrabold py-2 md:py-2.5 rounded-full transition-all text-[9px] tracking-wide md:tracking-wider uppercase shadow-sm flex items-center justify-center cursor-pointer"
      >
        SEARCH BUS
      </button>
    </>
  );

  const renderResultsStep = () => (
    <div className="animate-in fade-in slide-in-from-bottom-4 duration-300">
      {/* Premium Dark Header Bar */}
      <div className="bg-[#2147c9] text-white -mx-2.5 -mt-2.5 p-2.5 rounded-t-xl flex items-center gap-2.5 mb-2 border-b border-[#173aa9] shadow-md">
        <button
          onClick={() => goToStep('search')}
          className="p-1 hover:bg-blue-700 active:scale-90 rounded-full transition-all text-white shrink-0"
        >
          <ArrowLeft className="w-5 h-5" />
        </button>
        <div className="bg-blue-300/60 p-1.5 rounded-md border border-blue-100/40 shrink-0">
          <Bus className="w-4 h-4 text-white" />
        </div>
        <div>
          <h3 className="font-extrabold text-[15px] uppercase tracking-wider leading-tight">{from} - {to}</h3>
          <p className="text-[10px] text-blue-100 font-medium mt-0.5">{date}</p>
        </div>
      </div>

      {/* Filter Chips Row matching Image 2 */}
      <div className="flex items-center gap-1.5 overflow-x-auto pb-2 pt-0 -mx-2.5 px-0 scrollbar-none select-none">
        <button
          onClick={() => goToStep('search')}
          className="bg-[#2147c9] hover:bg-[#173aa9] text-white text-[11px] font-medium px-3 py-1.5 rounded-full shrink-0 shadow-xs transition-all active:scale-95"
        >
          Modify Trip
        </button>
        <button
          onClick={() => setOpenDropdown(openDropdown === 'pickup-results' ? null : 'pickup-results')}
          className="bg-white border border-gray-200 hover:border-gray-300 text-gray-700 text-[11px] font-bold px-2.5 py-1.5 rounded-lg shrink-0 flex items-center gap-1 shadow-xs transition-all active:scale-95 cursor-pointer"
        >
          <div className="w-5 h-5 rounded-md bg-[#e7edff] flex items-center justify-center shrink-0">
            <MapPin className="w-2.5 h-2.5 text-gray-700" />
          </div>
          <span>{pickupPoint ? 'Boarding: ' + (pickupPoint === 'Other' ? customPickup || 'Other' : pickupPoint) : 'Boarding'}</span>
          <ChevronDown className="w-3.5 h-3.5 text-gray-400" />
        </button>
        <button
          onClick={() => setOpenDropdown(openDropdown === 'drop-results' ? null : 'drop-results')}
          className="bg-white border border-gray-200 hover:border-gray-300 text-gray-700 text-[11px] font-bold px-2.5 py-1.5 rounded-lg shrink-0 flex items-center gap-1 shadow-xs transition-all active:scale-95 cursor-pointer"
        >
          <div className="w-5 h-5 rounded-md bg-[#e7edff] flex items-center justify-center shrink-0">
            <MapPin className="w-2.5 h-2.5 text-gray-700" />
          </div>
          <span>{dropPoint ? 'Dropping: ' + (dropPoint === 'Other' ? customDrop || 'Other' : dropPoint) : 'Dropping'}</span>
          <ChevronDown className="w-3.5 h-3.5 text-gray-400" />
        </button>
      </div>

      {/* Boarding point selection inside results if they click the chip */}
      {(openDropdown === 'pickup-results' || openDropdown === 'pickup-results-sub') && (
        <div className="mb-4 relative z-40">
          <div className="bg-gray-50 rounded-2xl p-3 border border-gray-200/80 shadow-inner">
            <label className="block text-xs font-bold text-gray-500 mb-1.5">Selected Boarding Point</label>
            <div className="relative">
              <div
                onClick={() => setOpenDropdown(openDropdown === 'pickup-results-sub' ? 'pickup-results' : 'pickup-results-sub')}
                className="flex items-center justify-between gap-3 bg-white border border-gray-300 rounded-xl p-2.5 cursor-pointer select-none"
              >
                <div className="flex items-center gap-2">
                  <MapPin className="w-4 h-4 text-gray-400 shrink-0" />
                  <span className="font-extrabold text-gray-800 text-sm">
                    {pickupPoint || 'Select boarding point...'}
                  </span>
                </div>
                <ChevronDown className="w-4 h-4 text-gray-400" />
              </div>
              {openDropdown === 'pickup-results-sub' && renderCustomPickupDropdown((val) => setPickupPoint(val), pickupPoint, 'pickup-results-sub')}
            </div>

            {pickupPoint === 'Other' && (
              <div className="mt-3 relative border border-gray-300 bg-white rounded-xl p-2.5 focus-within:border-[#1b36d1] focus-within:ring-1 focus-within:ring-[#1b36d1] transition-all">
                <label className="block text-xs font-medium text-gray-500 mb-1">Specify Pickup Point</label>
                <div className="flex items-center gap-2">
                  <MapPin className="w-4 h-4 text-gray-400 shrink-0" />
                  <input
                    type="text"
                    value={customPickup}
                    onChange={(e) => setCustomPickup(e.target.value)}
                    placeholder="e.g. Voi Total Station"
                    className="w-full font-bold text-gray-900 outline-none bg-transparent text-xs"
                  />
                </div>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Dropping point selection inside results if they click the chip */}
      {(openDropdown === 'drop-results' || openDropdown === 'drop-results-sub') && (
        <div className="mb-4 relative z-40">
          <div className="bg-gray-50 rounded-2xl p-3 border border-gray-200/80 shadow-inner">
            <label className="block text-xs font-bold text-gray-500 mb-1.5">Selected Dropping Point</label>
            <div className="relative">
              <div
                onClick={() => setOpenDropdown(openDropdown === 'drop-results-sub' ? 'drop-results' : 'drop-results-sub')}
                className="flex items-center justify-between gap-3 bg-white border border-gray-300 rounded-xl p-2.5 cursor-pointer select-none"
              >
                <div className="flex items-center gap-2">
                  <MapPin className="w-4 h-4 text-gray-400 shrink-0" />
                  <span className="font-extrabold text-gray-800 text-sm">
                    {dropPoint || 'Select dropping point...'}
                  </span>
                </div>
                <ChevronDown className="w-4 h-4 text-gray-400" />
              </div>
              {openDropdown === 'drop-results-sub' && renderCustomDropDropdown((val) => setDropPoint(val), dropPoint, 'drop-results-sub')}
            </div>

            {dropPoint === 'Other' && (
              <div className="mt-3 relative border border-gray-300 bg-white rounded-xl p-2.5 focus-within:border-[#1b36d1] focus-within:ring-1 focus-within:ring-[#1b36d1] transition-all">
                <label className="block text-xs font-medium text-gray-500 mb-1">Specify Dropping Point</label>
                <div className="flex items-center gap-2">
                  <MapPin className="w-4 h-4 text-gray-400 shrink-0" />
                  <input
                    type="text"
                    value={customDrop}
                    onChange={(e) => setCustomDrop(e.target.value)}
                    placeholder="e.g. Nyali Cinema"
                    className="w-full font-bold text-gray-900 outline-none bg-transparent text-xs"
                  />
                </div>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Results Header Status */}
      <div className="flex justify-between items-center text-[11px] font-semibold text-gray-500 mb-2 px-1">
        <span>Search Result</span>
        <span>{availableBuses.length} Found</span>
      </div>

      {/* Bus Cards List matching Image 2 */}
      {availableBuses.length === 0 ? (
        <div className="bg-white border border-gray-200 rounded-2xl p-6 sm:p-8 text-center shadow-xs">
          <div className="w-12 h-12 rounded-full bg-red-50 text-red-600 flex items-center justify-center mx-auto mb-3">
            <Clock className="w-6 h-6" />
          </div>
          <h4 className="text-base font-black text-gray-900 mb-1">No Remaining Trips For Today</h4>
          <p className="text-xs text-gray-500 max-w-xs mx-auto mb-4 leading-relaxed">
            All scheduled buses for today ({formattedDisplayDate}) have already departed (current time is {now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}). View tomorrow's schedule to book.
          </p>
          <button
            onClick={() => {
              const tmrw = new Date(now);
              tmrw.setDate(tmrw.getDate() + 1);
              const tmrwStr = getLocalDateString(tmrw);
              setDate(tmrwStr);
              handleSearch(tmrwStr);
            }}
            className="inline-flex items-center gap-2 bg-[#dc2626] hover:bg-red-700 active:scale-95 text-white font-extrabold text-xs px-5 py-2.5 rounded-full transition-all shadow-sm cursor-pointer"
          >
            <span>Book for Tomorrow</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      ) : (
        <div className="space-y-4">
          {availableBuses.map((bus) => {
            const availableSeatsCount = bus.totalSeats - bus.bookedSeats.size;
            const arrivalTime = calculateArrivalTime(bus.time, bus.duration);
            const routeViaText = bus.viaRoute || `${from.toUpperCase()} - ${to.toUpperCase()} VIA HIGHWAY`;

            return (
              <div
                key={bus.id}
                className="relative overflow-hidden rounded-xl bg-white border border-gray-200/90 shadow-xs p-2.5 flex flex-col gap-1.5 transition-all hover:shadow-md"
              >
                {/* Red Diagonal Corner Ribbon: Highway */}
                <div className="absolute -top-1 -left-1 overflow-hidden w-20 h-20 pointer-events-none z-10">
                  <div className="absolute top-3 -left-6 w-24 bg-[#dc2626] text-white text-[8px] font-black uppercase text-center py-0.5 tracking-wider -rotate-45 shadow-sm">
                    Highway
                  </div>
                </div>

                {/* Top Center Route Pill */}
                <div className="flex justify-center w-full">
                  <span className="bg-[#f7f8fb] border border-gray-200/80 text-gray-500 text-[8px] font-black uppercase px-2 py-0.5 rounded-full tracking-wider shadow-2xs">
                    {routeViaText}
                  </span>
                </div>

                {/* Timeline Row (Origin -> Connecting Line -> Destination) */}
                <div className="grid grid-cols-[1fr_auto_1fr] items-center gap-2 pt-1">
                  {/* Origin */}
                  <div className="flex flex-col">
                    <span className="text-[9px] font-extrabold text-gray-500 uppercase tracking-wider">{from}</span>
                    <span className="text-[13px] font-black text-gray-900 leading-tight">
                      {bus.departureLabel}
                    </span>
                  </div>

                  {/* Center Line with Duration */}
                  <div className="flex items-center justify-center gap-1.5 w-24 sm:w-28 px-1">
                    <div className="h-px bg-gray-200 flex-1" />
                    <span className="text-[10px] font-bold text-gray-500 whitespace-nowrap">
                      {bus.duration}
                    </span>
                    <div className="h-px bg-gray-200 flex-1" />
                  </div>

                  {/* Destination */}
                  <div className="flex flex-col items-end text-right">
                    <span className="text-[9px] font-extrabold text-gray-500 uppercase tracking-wider">{to}</span>
                    <span className="text-[13px] font-black text-gray-900 leading-tight">
                      {arrivalTime}
                    </span>
                  </div>
                </div>

                {/* Middle Row: Coastbus Logo + Vehicle Type + Rating */}
                <div className="flex items-center justify-between pt-1">
                  <div className="flex items-center gap-2">
                    <img
                      src="/coastbus-logo.png"
                      alt="Coastbus"
                      className="w-8 h-5 object-contain shrink-0 drop-shadow-2xs"
                    />
                  </div>

                  <span className="text-[8px] font-medium text-gray-500 tracking-tight text-center">
                    Luxury Coach - Extra Legroom, Charging, WiFi, Water
                  </span>

                  <span className="inline-flex items-center gap-1 rounded-md bg-emerald-50 border border-emerald-200/60 px-2 py-0.5 text-[10px] font-black text-emerald-700 shadow-2xs">
                    <Star className="w-2.5 h-2.5 fill-emerald-600 text-emerald-600" />
                    0.0
                  </span>
                </div>

                {/* Thin Divider Line */}
                <div className="border-t border-gray-100 my-1" />

                {/* Bottom Row: Fares Left + Seats Left & View Seats Right */}
                <div className="flex items-end justify-between pt-0.5">
                  {/* Screenshoted fare row */}
                  <div className="flex flex-col gap-0.5 text-xs">
                    <div className="flex items-center gap-1.5">
                      <span className="text-slate-500 font-semibold text-[11px]">Normal:</span>
                      <span className="text-[#dc2626] font-black text-xs sm:text-sm">
                        {formatMoney(Number(bus.normalFare) * tripMultiplier)}
                      </span>
                    </div>
                  </div>

                  {/* Right Column: Seats Left and View Seats Button */}
                  <div className="flex flex-col items-end gap-1.5">
                    <span className="text-[11px] font-bold text-gray-700">
                      {availableSeatsCount} left
                    </span>
                    <button
                      onClick={() => handleViewSeats(bus)}
                      className="bg-[#2147c9] hover:bg-[#173aa9] text-white font-black text-[10px] px-3 py-1.5 rounded-full transition-all active:scale-95 shadow-sm hover:shadow-md cursor-pointer"
                    >
                      View Seats
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );

  const renderSeatsStep = () => {
    if (!selectedBus) return null;

    const boardingOpts = getPickupPoints(from);
    const droppingOpts = getDropPoints(to);

    return (
      <div className="animate-in fade-in slide-in-from-bottom-4 duration-300">
        <BusSeatLayout
          selectedSeats={selectedSeats}
          bookedSeats={selectedBus.bookedSeats}
          onToggleSeat={toggleSeat}
          onClose={() => goToStep('results')}
          onContinue={() => goToStep('details')}
          boardingPoint={pickupPoint}
          onSelectBoarding={setPickupPoint}
          droppingPoint={dropPoint}
          onSelectDropping={setDropPoint}
          boardingOptions={boardingOpts}
          droppingOptions={droppingOpts}
          seatPriceResolver={(id) => getSeatPrice(id, selectedBus) * tripMultiplier}
          formatMoney={formatMoney}
        />
      </div>
    );
  };

  const renderDetailsStep = () => (
    <div className="animate-in fade-in slide-in-from-bottom-4 duration-300">
      <div className="flex items-center gap-3 mb-6">
        <button onClick={() => goToStep('seats')} className="p-2 hover:bg-gray-100 rounded-full transition-colors -ml-2">
          <ArrowLeft className="w-5 h-5 text-gray-700" />
        </button>
        <h3 className="font-bold text-gray-900 text-lg">Finalise Booking</h3>
      </div>

      <div className="bg-gray-100 border border-gray-200 rounded-2xl p-4 mb-6 flex justify-between items-center">
        <div>
          <p className="text-xs text-gray-600 font-semibold mb-0.5 uppercase tracking-wider">Currently Selected</p>
          <p className="font-black text-black text-lg">{selectedSeats.length} Seat(s): {selectedSeats.join(', ')}</p>
          <p className="mt-1 text-xs font-bold text-blue-700">Departure: {selectedBus?.departureLabel || 'Pending'}</p>
        </div>
        <div className="text-right">
          <p className="text-xs text-gray-600 font-semibold mb-0.5 uppercase tracking-wider">Total</p>
          <p className="font-black text-black text-xl">KES {formatMoney(getTotalPrice())}</p>
          {tripType === 'round-trip' && (
            <p className="mt-0.5 text-[10px] font-bold uppercase tracking-wider text-gray-500">Includes return journey</p>
          )}
        </div>
      </div>

      <div className="space-y-4">
        <div className="relative bg-white/40 hover:bg-white/80 border border-gray-200/90 rounded-2xl p-3 focus-within:border-[#1b36d1] focus-within:bg-white/95 focus-within:ring-2 focus-within:ring-blue-100/50 shadow-[0_2px_10px_rgba(31,41,55,0.01)] transition-all">
          <label className="block text-[10px] font-bold tracking-wider text-gray-400 uppercase mb-1">Full Name</label>
          <div className="flex items-center gap-3">
            <User className="w-5 h-5 text-gray-400 shrink-0" />
            <input
              type="text"
              value={passengerName}
              onChange={(e) => setPassengerName(e.target.value)}
              placeholder="e.g. John Doe"
              className="w-full font-semibold text-gray-900 outline-none bg-transparent text-base"
            />
          </div>
        </div>

        <div className="relative bg-white/40 hover:bg-white/80 border border-gray-200/90 rounded-2xl p-3 focus-within:border-[#1b36d1] focus-within:bg-white/95 focus-within:ring-2 focus-within:ring-blue-100/50 shadow-[0_2px_10px_rgba(31,41,55,0.01)] transition-all">
          <label className="block text-[10px] font-bold tracking-wider text-gray-400 uppercase mb-1">Phone Number</label>
          <div className="flex items-center gap-3">
            <Phone className="w-5 h-5 text-gray-400 shrink-0" />
            <input
              type="tel"
              value={phoneNumber}
              onChange={(e) => setPhoneNumber(e.target.value)}
              placeholder="07..."
              className="w-full font-semibold text-gray-900 outline-none bg-transparent text-base"
            />
          </div>
        </div>

        <div className="relative bg-white/40 hover:bg-white/80 border border-gray-200/90 rounded-2xl p-3 focus-within:border-[#1b36d1] focus-within:bg-white/95 focus-within:ring-2 focus-within:ring-blue-100/50 shadow-[0_2px_10px_rgba(31,41,55,0.01)] transition-all">
          <label className="block text-[10px] font-bold tracking-wider text-gray-400 uppercase mb-1">ID Number / Passport</label>
          <div className="flex items-center gap-3">
            <CreditCard className="w-5 h-5 text-gray-400 shrink-0" />
            <input
              type="text"
              value={idNumber}
              onChange={(e) => setIdNumber(e.target.value)}
              placeholder="National ID"
              className="w-full font-semibold text-gray-900 outline-none bg-transparent text-base"
            />
          </div>
        </div>

        <div className={`relative bg-white/40 hover:bg-white/80 border border-gray-200/90 rounded-2xl p-3 focus-within:border-[#1b36d1] focus-within:bg-white/95 focus-within:ring-2 focus-within:ring-blue-100/50 shadow-[0_2px_10px_rgba(31,41,55,0.01)] transition-all ${openDropdown === 'pickup-details' ? 'z-40' : 'z-10'}`}>
          <label className="block text-[10px] font-bold tracking-wider text-gray-400 uppercase mb-1">Pick-up Point</label>
          <div
            onClick={() => setOpenDropdown(openDropdown === 'pickup-details' ? null : 'pickup-details')}
            className="flex items-center justify-between gap-3 cursor-pointer select-none"
          >
            <div className="flex items-center gap-3">
              <MapPin className="w-5 h-5 text-gray-400 shrink-0" />
              <span className={`text-base font-semibold tracking-tight ${pickupPoint ? 'text-gray-900' : 'text-gray-400 font-medium'}`}>
                {pickupPoint || 'Select boarding point...'}
              </span>
            </div>
            <ChevronDown className={`w-5 h-5 text-gray-400 transition-transform duration-200 ${openDropdown === 'pickup-details' ? 'rotate-180' : ''}`} />
          </div>

          {openDropdown === 'pickup-details' && renderCustomPickupDropdown((val) => setPickupPoint(val), pickupPoint, 'pickup-details')}
        </div>

        {pickupPoint === 'Other' && (
          <div className="relative bg-white/40 hover:bg-white/80 border border-gray-200/90 rounded-2xl p-3 focus-within:border-[#1b36d1] focus-within:bg-white/95 focus-within:ring-2 focus-within:ring-blue-100/50 shadow-[0_2px_10px_rgba(31,41,55,0.01)] transition-all z-10">
            <label className="block text-[10px] font-bold tracking-wider text-gray-400 uppercase mb-1">Specify Pickup Point</label>
            <div className="flex items-center gap-3">
              <MapPin className="w-5 h-5 text-gray-400 shrink-0" />
              <input
                type="text"
                value={customPickup}
                onChange={(e) => setCustomPickup(e.target.value)}
                placeholder="e.g. Voi Total Station"
                className="w-full font-semibold text-gray-900 outline-none bg-transparent text-base"
              />
            </div>
          </div>
        )}

        <div className={`relative bg-white/40 hover:bg-white/80 border border-gray-200/90 rounded-2xl p-3 focus-within:border-[#1b36d1] focus-within:bg-white/95 focus-within:ring-2 focus-within:ring-blue-100/50 shadow-[0_2px_10px_rgba(31,41,55,0.01)] transition-all ${openDropdown === 'drop-details' ? 'z-40' : 'z-10'}`}>
          <label className="block text-[10px] font-bold tracking-wider text-gray-400 uppercase mb-1">Drop-off Point</label>
          <div
            onClick={() => setOpenDropdown(openDropdown === 'drop-details' ? null : 'drop-details')}
            className="flex items-center justify-between gap-3 cursor-pointer select-none"
          >
            <div className="flex items-center gap-3">
              <MapPin className="w-5 h-5 text-gray-400 shrink-0" />
              <span className={`text-base font-semibold tracking-tight ${dropPoint ? 'text-gray-900' : 'text-gray-400 font-medium'}`}>
                {dropPoint || 'Select dropping point...'}
              </span>
            </div>
            <ChevronDown className={`w-5 h-5 text-gray-400 transition-transform duration-200 ${openDropdown === 'drop-details' ? 'rotate-180' : ''}`} />
          </div>

          {openDropdown === 'drop-details' && renderCustomDropDropdown((val) => setDropPoint(val), dropPoint, 'drop-details')}
        </div>

        {dropPoint === 'Other' && (
          <div className="relative bg-white/40 hover:bg-white/80 border border-gray-200/90 rounded-2xl p-3 focus-within:border-[#1b36d1] focus-within:bg-white/95 focus-within:ring-2 focus-within:ring-blue-100/50 shadow-[0_2px_10px_rgba(31,41,55,0.01)] transition-all z-10">
            <label className="block text-[10px] font-bold tracking-wider text-gray-400 uppercase mb-1">Specify Dropping Point</label>
            <div className="flex items-center gap-3">
              <MapPin className="w-5 h-5 text-gray-400 shrink-0" />
              <input
                type="text"
                value={customDrop}
                onChange={(e) => setCustomDrop(e.target.value)}
                placeholder="e.g. Nyali Cinema"
                className="w-full font-semibold text-gray-900 outline-none bg-transparent text-base"
              />
            </div>
          </div>
        )}

        <div className="relative bg-white/40 hover:bg-white/80 border border-gray-200/90 rounded-2xl p-3 focus-within:border-[#1b36d1] focus-within:bg-white/95 focus-within:ring-2 focus-within:ring-blue-100/50 shadow-[0_2px_10px_rgba(31,41,55,0.01)] transition-all">
          <label className="block text-[10px] font-bold tracking-wider text-gray-400 uppercase mb-1">Luggage?</label>
          <div className="flex items-center gap-3 relative">
            <Briefcase className="w-5 h-5 text-gray-400 shrink-0" />
            <select
              value={luggage}
              onChange={(e) => setLuggage(e.target.value)}
              className="w-full font-semibold text-gray-900 outline-none bg-transparent text-base appearance-none cursor-pointer pr-8"
            >
              <option value="No heavy luggage">No heavy luggage</option>
              <option value="Yes, heavy luggage">Yes, heavy luggage</option>
            </select>
            <ChevronDown className="w-5 h-5 text-gray-400 absolute right-0 pointer-events-none" />
          </div>
        </div>

        <div className="relative bg-white/40 hover:bg-white/80 border border-gray-200/90 rounded-2xl p-3 focus-within:border-[#1b36d1] focus-within:bg-white/95 focus-within:ring-2 focus-within:ring-blue-100/50 shadow-[0_2px_10px_rgba(31,41,55,0.01)] transition-all">
          <label className="block text-[10px] font-bold tracking-wider text-gray-400 uppercase mb-1">Medical Conditions (Optional)</label>
          <div className="flex items-start gap-3">
            <HeartPulse className="w-5 h-5 text-gray-400 shrink-0 mt-0.5" />
            <textarea
              value={medical}
              onChange={(e) => setMedical(e.target.value)}
              placeholder="Any conditions we should know about?"
              rows={2}
              className="w-full font-semibold text-gray-900 outline-none bg-transparent text-base resize-none"
            />
          </div>
        </div>
      </div>

      <button
        onClick={handleFinalBook}
        disabled={!passengerName || !phoneNumber || !idNumber || (pickupPoint === 'Other' && !customPickup) || (dropPoint === 'Other' && !customDrop)}
        className={`w-full mt-6 font-bold py-4 rounded-full transition-colors text-lg shadow-md flex items-center justify-center gap-2
          ${(!passengerName || !phoneNumber || !idNumber || (pickupPoint === 'Other' && !customPickup) || (dropPoint === 'Other' && !customDrop))
            ? 'bg-gray-200 text-gray-400 cursor-not-allowed'
            : 'bg-[#00a859] hover:bg-green-700 text-white'}
        `}
      >
        <span className="w-5 h-5 rounded flex items-center justify-center border-2 border-current mr-1">
          <div className="w-3 h-3 bg-current rounded-sm opacity-20" />
        </span>
        Book Now
      </button>
      <p className="text-center text-xs text-gray-400 font-bold tracking-widest uppercase mt-4">
                Authorized by Coastbus East Africa
      </p>
    </div>
  );

  return (
    <div className="p-1.5 md:p-2.5 bg-[#f2f4ff] md:bg-white rounded-xl border border-[#e7eafb] shadow-[0_2px_10px_rgba(39,65,150,0.05)] mx-2 md:mx-3 mt-0 md:my-2 mb-1.5 md:mb-2 overflow-visible relative z-10">
      {/* Click-away overlay for custom dropdown lists */}
      {openDropdown && (
        <div
          className="fixed inset-0 z-20 bg-transparent"
          onClick={() => {
            setOpenDropdown(null);
            setFromSearch('');
            setToSearch('');
            setPickupSearch('');
            setDropSearch('');
          }}
        />
      )}

      {isStepLoading ? (
        <BookingFormSkeleton targetStep={targetStep} from={from} to={to} date={date} />
      ) : (
        <>
          {step === 'search' && renderSearchStep()}
          {step === 'results' && renderResultsStep()}
          {step === 'seats' && renderSeatsStep()}
          {step === 'details' && renderDetailsStep()}
        </>
      )}
    </div>
  );
}

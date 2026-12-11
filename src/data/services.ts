import { MEDIA } from './media';

export type ServiceCategory =
  | 'Emergency & Roadside'
  | 'Engine & Emissions'
  | 'Brakes, Air & Chassis'
  | 'Trailer & Maintenance';

export interface ServiceItem {
  number: string;
  slug: string;
  name: string;
  shortDescription: string;
  category: ServiceCategory;
  seoTitle: string;
  metaDescription: string;
  imageKey?: keyof typeof MEDIA;
  overview: string[];
  commonSituations: string[];
  whatToShare: string[];
  roadsideNote: string;
}

export const SERVICES: ServiceItem[] = [
  {
    number: '01',
    slug: 'heavy-duty-truck-repair',
    name: 'Heavy-Duty Truck Repair',
    shortDescription:
      'Professional mobile repair support for commercial heavy-duty trucks. Our service approach helps truck operators address mechanical issues at their location whenever a suitable roadside repair is possible.',
    category: 'Emergency & Roadside',
    seoTitle: 'Mobile Heavy-Duty Truck Repair Brampton | SRSS Truck and Trailer INC',
    metaDescription:
      '24/7 mobile heavy-duty truck repair in Brampton, Ontario. On-site mechanical support for commercial trucks, subject to roadside safety and technician assessment.',
    imageKey: 'heroRoadside',
    overview: [
      'Commercial heavy-duty trucks operate under demanding loads, long highway corridors, and tight delivery schedules across Brampton and the Greater Toronto Area.',
      'SRSS Truck and Trailer INC brings mobile heavy-duty repair support directly to customer yards, commercial loading docks, and safe roadside locations so operators can evaluate mechanical faults without immediately arranging a shop tow when on-site repair is feasible.',
    ],
    commonSituations: [
      'Unexpected mechanical faults during regional or long-haul dispatches',
      'Coolant, belt, hose, or mechanical component failures identified during pre-trip inspections',
      'Commercial tractors sidelined in customer yards or truck parking lots',
      'Follow-up mechanical inspections after roadside warnings',
    ],
    whatToShare: [
      'Truck make, model, engine type, and unit number',
      'Exact location (yard address, nearest highway exit, or landmark)',
      'Observable symptoms, noises, leaks, or dashboard warnings',
      'Whether the truck is loaded or bobtail and parked in a safe work area',
    ],
    roadsideNote:
      'Not every heavy-duty mechanical issue can be completed roadside. Our technician evaluates safety, access, fault severity, and parts availability before confirming whether an on-site repair is appropriate.',
  },
  {
    number: '02',
    slug: 'mobile-diesel-engine-repair',
    name: 'Mobile Diesel Engine Repair',
    shortDescription:
      'Mobile diesel engine repair assistance for commercial truck operators experiencing engine-related issues. Contact our team with your truck details and symptoms to discuss service availability.',
    category: 'Engine & Emissions',
    seoTitle: 'Mobile Diesel Engine Repair Brampton | SRSS Truck and Trailer INC',
    metaDescription:
      'Mobile diesel engine diagnostics and repair support in Brampton, Ontario. Contact SRSS Truck and Trailer INC 24/7 with your truck details and symptoms.',
    imageKey: 'scheduledDivision',
    overview: [
      'When a commercial diesel engine loses power, refuses to start, overheats, or triggers check-engine alerts, accurate initial assessment is critical before making repair decisions.',
      'SRSS Truck and Trailer INC assists owner-operators and fleet managers in Brampton and confirmed surrounding areas with mobile diesel engine inspection and on-site repair support where conditions permit.',
    ],
    commonSituations: [
      'Hard starting, crank-no-start, or sudden loss of engine power',
      'Active check-engine or stop-engine dashboard warning lights',
      'Fuel delivery concerns, air-intake leaks, or belt and cooling system issues',
      'Scheduled engine-bay checks at customer yards',
    ],
    whatToShare: [
      'Engine manufacturer and truck model year',
      'Any active dashboard messages or diagnostic trouble codes if visible',
      'Whether the engine currently starts or is derated',
      'Recent maintenance history or fuel filter changes',
    ],
    roadsideNote:
      'Major internal engine overhauls or repairs requiring overhead lifts cannot be performed roadside. On-site feasibility is confirmed following technician assessment and parts availability.',
  },
  {
    number: '03',
    slug: 'trailer-repair',
    name: 'Trailer Repair',
    shortDescription:
      'Mobile trailer repair assistance for commercial transportation operators. Get in touch when your trailer experiences a mechanical issue that requires professional attention.',
    category: 'Trailer & Maintenance',
    seoTitle: 'Mobile Trailer Repair Brampton | SRSS Truck and Trailer INC',
    metaDescription:
      '24/7 mobile commercial trailer repair in Brampton, Ontario. On-site support for trailer mechanical, brake, air line, and electrical faults.',
    imageKey: 'brakesAndTrailer',
    overview: [
      'A sidelined commercial trailer holds up both freight and tractor utilisation. Moving a damaged trailer across busy GTA corridors can create safety and compliance risks.',
      'SRSS Truck and Trailer INC provides mobile trailer repair support directly at distribution centres, shipper yards, and safe roadside locations across Brampton and confirmed GTA corridors.',
    ],
    commonSituations: [
      'Trailer air line leaks, gladhand damage, or brake chamber faults',
      'Trailer marker, brake, and signal lighting electrical faults',
      'Air suspension leaks, leveling valve concerns, and wheel-end checks',
      'Scheduled yard inspections for dry vans, flatbeds, and tandem trailers',
    ],
    whatToShare: [
      'Trailer type (dry van, reefer, flatbed, chassis, or specialty)',
      'Whether the trailer is loaded or empty and hooked to a tractor',
      'Specific mechanical, lighting, tire, or air-system issue observed',
      'Yard access instructions or security gate requirements',
    ],
    roadsideNote:
      'Mobile trailer repair depends on safe working clearance, load conditions, required replacement components, and technician inspection.',
  },
  {
    number: '04',
    slug: 'dpf-repair-and-regeneration',
    name: 'DPF Repair and Regeneration',
    shortDescription:
      'Diesel Particulate Filter-related issues can affect vehicle performance and cause warning messages or regeneration problems. Provide your truck details and fault information so the repair team can assess the issue.',
    category: 'Engine & Emissions',
    seoTitle: 'DPF Repair & Regeneration Brampton | SRSS Truck and Trailer INC',
    metaDescription:
      'Mobile DPF repair and regeneration assistance in Brampton, Ontario. Share your truck details and fault codes for 24/7 diagnostic assessment.',
    overview: [
      'Diesel Particulate Filter (DPF) warnings and failed parked regenerations can lead to engine derate conditions that disrupt commercial operations.',
      'SRSS Truck and Trailer INC offers mobile DPF diagnostic checks and regeneration support to help commercial operators identify whether an on-site forced regeneration, sensor inspection, or deeper aftertreatment repair is needed.',
    ],
    commonSituations: [
      'DPF soot-level warnings or regeneration-required dashboard alerts',
      'Parked regeneration failing to initiate or complete normally',
      'Engine speed or power derate tied to aftertreatment warnings',
      'Differential pressure sensor or exhaust temperature fault checks',
    ],
    whatToShare: [
      'Truck manufacturer, model, year, and engine family',
      'Exact DPF or aftertreatment warning lights and messages on the dash',
      'Whether the truck is currently in derate mode',
      'When the last successful regeneration occurred',
    ],
    roadsideNote:
      'If a DPF core is severely plugged, cracked, or requires off-vehicle bake-and-clean equipment, on-site regeneration may not resolve the root fault. Technician diagnostics determine the safe next step.',
  },
  {
    number: '05',
    slug: 'scr-system-repair',
    name: 'SCR System Repair',
    shortDescription:
      'Support for commercial diesel vehicles experiencing Selective Catalytic Reduction system faults. Proper diagnostics are essential to identify the cause of emissions-system problems.',
    category: 'Engine & Emissions',
    seoTitle: 'SCR System Repair Brampton | SRSS Truck and Trailer INC',
    metaDescription:
      'Mobile SCR and DEF emissions system diagnostics and repair support for commercial diesel trucks in Brampton, Ontario. Available 24/7.',
    overview: [
      'Selective Catalytic Reduction (SCR) systems rely on accurate DEF dosing, NOx sensors, wiring harnesses, and temperature readings to keep commercial diesel vehicles operating properly.',
      'SRSS Truck and Trailer INC provides mobile diagnostic evaluation and SCR system repair assistance to help pinpoint emissions faults rather than relying on guesswork.',
    ],
    commonSituations: [
      'DEF quality or SCR efficiency warning lights on the instrument cluster',
      'Countdown or speed-limitation alerts related to SCR faults',
      'DEF dosing injector, line, or sensor-related fault codes',
      'Cold-weather DEF system line or heater circuit concerns in Ontario winters',
    ],
    whatToShare: [
      'Truck make, model, and engine specification',
      'Exact warning messages or countdown alerts displayed',
      'Whether DEF was recently topped up or exposed to freezing conditions',
      'Any known active fault codes from the dash display',
    ],
    roadsideNote:
      'SCR repairs frequently depend on proper diagnostic code verification and OEM-specific replacement sensors or parts availability.',
  },
  {
    number: '06',
    slug: 'truck-tire-service',
    name: 'Truck Tire Service',
    shortDescription:
      'Mobile truck tire service assistance for commercial vehicles experiencing tire damage or roadside tire problems.',
    category: 'Emergency & Roadside',
    seoTitle: 'Mobile Truck Tire Service Brampton | SRSS Truck and Trailer INC',
    metaDescription:
      '24/7 mobile commercial truck and trailer tire service in Brampton, Ontario. Roadside and yard tire assistance subject to tire size and safety.',
    imageKey: 'emergencyDivision',
    overview: [
      'A blown steer, drive, or trailer tire can immediately bring a commercial haul to a halt and create serious road-safety hazards if not handled properly.',
      'SRSS Truck and Trailer INC assists commercial drivers and fleet operators in Brampton and confirmed surrounding areas with mobile truck and trailer tire service enquiries.',
    ],
    commonSituations: [
      'Roadside blowouts, sidewall cuts, or rapid air loss on drive or trailer axles',
      'Valve stem leaks or dual-tire pressure problems found during yard checks',
      'Spare tire mounting or tire replacement enquiries (subject to stock)',
      'Commercial yard tire service requests before departure',
    ],
    whatToShare: [
      'Exact tire size (e.g., 11R22.5, 295/75R22.5, super single) and axle position',
      'Whether you have a mounted spare available on the truck or trailer',
      'Whether the vehicle is stopped in a safe, flat shoulder or commercial lot',
      'Any visible rim or wheel-stud damage',
    ],
    roadsideNote:
      'Roadside tire work requires safe clearance from live highway traffic and confirmation of the required tire size and parts availability.',
  },
  {
    number: '07',
    slug: 'battery-boosting-and-replacement',
    name: 'Battery Boosting and Replacement',
    shortDescription:
      'Battery-related problems can prevent commercial trucks from starting. Request assistance for truck battery issues and replacement requirements.',
    category: 'Emergency & Roadside',
    seoTitle: 'Truck Battery Boosting & Replacement Brampton | SRSS Truck and Trailer INC',
    metaDescription:
      '24/7 commercial truck battery boosting, testing, and replacement in Brampton, Ontario. Mobile roadside and yard service.',
    overview: [
      'Heavy-duty commercial diesel engines depend on healthy multi-battery banks and clean cable connections—especially during freezing Ontario winters or extended sleeper-cab stops.',
      'SRSS Truck and Trailer INC provides 24/7 mobile battery boosting, voltage checks, and commercial battery replacement support at truck stops, yards, and roadside locations.',
    ],
    commonSituations: [
      'No-crank or slow-crank starting failures in cold weather or after overnight stops',
      'Corroded battery terminals, loose grounds, or parasitic draw symptoms',
      'Multi-battery commercial bank replacement requests',
      'Checking whether a no-start is caused by weak batteries or a charging fault',
    ],
    whatToShare: [
      'Truck make and number of batteries in the battery box (typically 3 or 4)',
      'Whether the dash lights turn on or clicking is heard when turning the key',
      'If a jump-start was already attempted without success',
      'Your exact parking or yard location',
    ],
    roadsideNote:
      'If testing reveals a failed starter motor or alternator rather than depleted batteries, our technician will advise on the appropriate repair path and parts availability.',
  },
  {
    number: '08',
    slug: 'brake-and-drum-repair',
    name: 'Brake and Drum Repair',
    shortDescription:
      'Commercial truck braking systems require proper inspection and maintenance. Get professional assistance for brake and drum-related mechanical problems.',
    category: 'Brakes, Air & Chassis',
    seoTitle: 'Mobile Truck Brake & Drum Repair Brampton | SRSS Truck and Trailer INC',
    metaDescription:
      'Mobile commercial truck and trailer brake and drum repair in Brampton, Ontario. Inspections, chambers, shoes, and brake-system maintenance.',
    imageKey: 'brakesAndTrailer',
    overview: [
      'Reliable braking performance is fundamental to commercial road safety and regulatory compliance across Ontario.',
      'SRSS Truck and Trailer INC provides mobile brake and drum inspection and repair support for heavy-duty tractors and trailers, both for urgent roadside issues and scheduled yard maintenance.',
    ],
    commonSituations: [
      'Frozen, dragging, or locked-up tractor or trailer brakes',
      'Leaking air brake chambers, slack adjuster issues, or uneven brake wear',
      'Scheduled brake lining and drum inspections in customer yards',
      'Pre-trip or post-trip braking anomalies requiring technician evaluation',
    ],
    whatToShare: [
      'Whether the issue affects the tractor or trailer and which axle/wheel position',
      'Whether the truck is building normal air pressure',
      'Any burning smell, smoke, air hissing, or locked wheel symptoms',
      'Whether the vehicle is parked safely on level ground',
    ],
    roadsideNote:
      'Heavy brake and wheel-end work requires level, secure ground away from live lanes, appropriate parts availability, and a full technician safety assessment.',
  },
  {
    number: '09',
    slug: 'truck-electrical-repair',
    name: 'Truck Electrical Repair',
    shortDescription:
      'Electrical issues can affect truck starting, charging, lighting and other important vehicle systems. Request professional diagnostic and repair assistance.',
    category: 'Brakes, Air & Chassis',
    seoTitle: 'Mobile Truck Electrical Repair Brampton | SRSS Truck and Trailer INC',
    metaDescription:
      '24/7 mobile truck electrical diagnostics and repair in Brampton, Ontario. Starting, charging, lighting, and wiring support.',
    overview: [
      'Modern commercial vehicles rely on interconnected electrical circuits for starting, charging, engine sensors, ABS, and trailer lighting.',
      'SRSS Truck and Trailer INC provides mobile electrical diagnostic and repair support to trace charging losses, lighting outages, starter circuit faults, and damaged wiring harnesses at your location.',
    ],
    commonSituations: [
      'Alternator charging warnings or sudden voltage drops while driving',
      'Tractor or trailer marker, brake, and turn-signal lighting outages',
      'Damaged 7-way trailer cords, corroded junction boxes, or blown fuses',
      'Starter solenoid or ignition circuit failures',
    ],
    whatToShare: [
      'Which electrical systems are affected (starting, charging, cab, or trailer lights)',
      'Dashboard voltmeter reading if visible',
      'Any recent wiring work, blown fuses, or exposed harnesses',
      'Truck and trailer details along with your location',
    ],
    roadsideNote:
      'Complex intermittent wiring faults or module replacements may require extended diagnostic time or specific OEM parts confirmed by the technician.',
  },
  {
    number: '10',
    slug: 'air-leak-and-air-suspension-repair',
    name: 'Air Leak and Air Suspension Repair',
    shortDescription:
      'Air system problems can affect commercial vehicle operation. Contact the service team for assistance with air leaks, air lines, air valves and suspension-related problems.',
    category: 'Brakes, Air & Chassis',
    seoTitle: 'Truck Air Leak & Air Suspension Repair Brampton | SRSS Truck and Trailer INC',
    metaDescription:
      'Mobile commercial truck air leak, air line, air valve, and air suspension repair in Brampton, Ontario. Call +1 438-225-4321 24/7.',
    overview: [
      'Loss of primary or secondary air pressure can prevent spring brakes from releasing or compromise ride height and load stability.',
      'SRSS Truck and Trailer INC assists commercial drivers and fleets with mobile air-system leak tracing, damaged air line replacement, valve checks, and air suspension inspection.',
    ],
    commonSituations: [
      'Audible air leaks beneath the cab, drive axles, or trailer tandem',
      'Truck unable to build or maintain operating air tank pressure',
      'Ruptured air springs (airbags) or faulty leveling valves causing uneven ride height',
      'Cold-weather frozen air lines or air-dryer purge valve issues',
    ],
    whatToShare: [
      'Primary and secondary air pressure gauge readings',
      'Approximate area where the air leak or hissing sound is coming from',
      'Whether the spring brakes will release or remain locked',
      'Truck or trailer configuration and current location',
    ],
    roadsideNote:
      'Air brake and air suspension work is always evaluated against roadside safety conditions and replacement valve, hose, or airbag availability.',
  },
  {
    number: '11',
    slug: 'steering-component-repair',
    name: 'Steering Component Repair',
    shortDescription:
      'Steering system components are critical to vehicle control and road safety. Arrange a professional inspection when steering-related problems occur.',
    category: 'Brakes, Air & Chassis',
    seoTitle: 'Commercial Truck Steering Component Repair Brampton | SRSS Truck and Trailer INC',
    metaDescription:
      'Commercial truck steering component inspection and repair enquiries in Brampton, Ontario. Safety-first mobile evaluation from SRSS Truck and Trailer INC.',
    overview: [
      'Heavy-duty steering linkages, tie rods, drag links, power-steering lines, and pumps directly affect vehicle handling and highway safety.',
      'If a driver notices excessive steering play, power-steering fluid leaks, or unusual front-end handling, SRSS Truck and Trailer INC can arrange a professional inspection to assess the steering components and advise on the safest repair course.',
    ],
    commonSituations: [
      'Power-steering fluid leaks or sudden loss of steering assist',
      'Excessive steering wheel play, wandering, or clunking sensations',
      'Visual wear on tie-rod ends, drag links, or steering hoses during inspection',
      'Scheduled front-end steering checks at commercial fleet yards',
    ],
    whatToShare: [
      'Description of steering feel, fluid leaks, or front-end noises',
      'Truck make, model, and steer axle configuration',
      'Whether the vehicle is parked safely off the roadway',
      'Whether steering assist is completely lost or intermittent',
    ],
    roadsideNote:
      'Do not drive a commercial vehicle with compromised steering control. Certain steering repairs or alignments require shop equipment; our technician will advise honestly based on safety and inspection findings.',
  },
  {
    number: '12',
    slug: 'general-truck-maintenance',
    name: 'General Truck Maintenance',
    shortDescription:
      'Keep your commercial vehicle in good operating condition with scheduled mobile maintenance and professional service support.',
    category: 'Trailer & Maintenance',
    seoTitle: 'Scheduled General Truck Maintenance Brampton | SRSS Truck and Trailer INC',
    metaDescription:
      'Scheduled mobile general truck and trailer maintenance in Brampton, Ontario. On-site preventive care for owner-operators and fleets.',
    imageKey: 'fleetYard',
    overview: [
      'Consistent preventive maintenance reduces unexpected roadside downtime and helps commercial operators keep equipment dependable between hauls.',
      'SRSS Truck and Trailer INC schedules on-site mobile maintenance appointments at customer yards in Brampton and confirmed surrounding areas, helping owner-operators and fleet managers plan upkeep around dispatch schedules.',
    ],
    commonSituations: [
      'Planned preventive maintenance checks for single trucks or commercial fleets',
      'Battery, charging, lighting, and electrical system checks',
      'Air system, belt, hose, and brake-related inspection enquiries',
      'Coordinated yard visits covering both tractors and trailers',
    ],
    whatToShare: [
      'Number of trucks and/or trailers requiring maintenance',
      'Preferred service dates, days of the week, or yard operating hours',
      'Specific maintenance items or inspection checklist items requested',
      'Yard location and contact person on site',
    ],
    roadsideNote:
      'Planned maintenance appointments are scheduled based on technician availability, site working conditions, and confirmed service scope.',
  },
  {
    number: '13',
    slug: 'tyre-puncture-repair',
    name: 'Tyre Puncture Repair',
    shortDescription:
      '24/7 mobile commercial truck and trailer tyre puncture repair in Brampton and surrounding GTA corridors. On-site inspection, puncture repair, and air-loss support where safe and repairable.',
    category: 'Emergency & Roadside',
    seoTitle: 'Mobile Tyre Puncture Repair Brampton | SRSS Truck and Trailer INC',
    metaDescription:
      '24/7 mobile commercial truck and trailer tyre puncture repair in Brampton, Ontario. Call +1 438-225-4321 or +1 742-688-1287 for roadside or yard puncture service.',
    imageKey: 'emergencyDivision',
    overview: [
      'Nails, bolts, road debris, and slow valve leaks can quickly take a commercial tractor or trailer out of service if left unaddressed.',
      'SRSS Truck and Trailer INC provides 24/7 mobile tyre puncture repair across Brampton and confirmed Greater Toronto Area locations, helping drivers and fleets resolve repairable commercial tread punctures on site at yards, truck stops, and safe roadside locations.',
    ],
    commonSituations: [
      'Tread punctures from nails, screws, or sharp debris on drive or trailer tyres',
      'Slow air leaks discovered during pre-trip inspections or yard checks',
      'Low dual-tyre pressure or leaking valve stems and valve cores',
      'Roadside air loss requiring immediate inspection to determine repair vs. replacement',
    ],
    whatToShare: [
      'Tyre size (e.g., 11R22.5, 295/75R22.5) and exact axle/wheel position',
      'Whether the puncture is in the tread area or if there is sidewall damage',
      'Whether the tyre was driven while flat or under-inflated',
      'Your exact yard address, commercial lot, or safe roadside location',
    ],
    roadsideNote:
      'Commercial tyre puncture repairability depends on puncture location, casing condition, roadside safety clearance, and technician inspection. Tyres with sidewall cuts, run-flat casing damage, or unsafe shoulder placement require replacement or safe relocation.',
  },
];

export function getServiceBySlug(slug: string): ServiceItem | undefined {
  return SERVICES.find((s) => s.slug === slug);
}

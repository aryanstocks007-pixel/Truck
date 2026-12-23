import { SERVICES } from './services';

export interface CustomerReview {
  id: string;
  authorName: string;
  rating: 1 | 2 | 3 | 4 | 5;
  serviceUsed: string;
  comment: string;
  createdAt: string;
  city?: string;
  source: 'seed' | 'submitted';
}

export const REVIEW_SERVICES: string[] = [
  ...SERVICES.map((s) => s.name),
  'General / Other',
];

export const INITIAL_REVIEWS: CustomerReview[] = [
  {
    id: 'rev-01',
    authorName: 'Harpreet Gill',
    rating: 5,
    serviceUsed: 'Tyre Puncture Repair',
    city: 'Brampton, ON',
    createdAt: '2026-12-18T14:22:00.000Z',
    comment:
      'Picked up a thick bolt in my outer drive tyre near Steeles and Torbram around 11 PM. They came right out to the yard, inspected the casing properly, and plugged and patched it cleanly so I could make my morning delivery to London.',
    source: 'seed',
  },
  {
    id: 'rev-02',
    authorName: 'Marc Bouchard',
    rating: 5,
    serviceUsed: 'Battery Boosting and Replacement',
    city: 'Mississauga, ON',
    createdAt: '2026-12-14T09:10:00.000Z',
    comment:
      'Truck would not crank after an overnight stop off Dixie Road in freezing wind. Technician tested all four batteries, boosted the bank, and confirmed the alternator was charging before leaving. Straightforward service with zero runaround.',
    source: 'seed',
  },
  {
    id: 'rev-03',
    authorName: 'Gurinder Sandhu',
    rating: 5,
    serviceUsed: 'DPF Repair and Regeneration',
    city: 'Brampton, ON',
    createdAt: '2026-12-10T18:45:00.000Z',
    comment:
      'My Freightliner went into derate with a solid DPF light right off Highway 410. They pulled the live fault codes, found a clogged pressure sensor line, ran a parked regen, and checked soot levels before clearing me to roll.',
    source: 'seed',
  },
  {
    id: 'rev-04',
    authorName: 'Kevin Tremblay',
    rating: 4,
    serviceUsed: 'Trailer Repair',
    city: 'Vaughan, ON',
    createdAt: '2026-12-06T12:30:00.000Z',
    comment:
      'Had a snapped gladhand bracket and leaking red air line on a dry van docked off Highway 7. Good clean workmanship and fair communication on the phone. Took a little extra time getting through evening traffic, otherwise spotless job.',
    source: 'seed',
  },
  {
    id: 'rev-05',
    authorName: 'Jasmeet Dhillon',
    rating: 5,
    serviceUsed: 'Air Leak and Air Suspension Repair',
    city: 'Brampton, ON',
    createdAt: '2026-12-01T16:15:00.000Z',
    comment:
      'Blew a rear airbag at our warehouse yard near Airport Road and Queen. SRSS showed up prepared, replaced the ruptured air spring and levelling valve, and pressure-tested the entire tandem before wrapping up.',
    source: 'seed',
  },
  {
    id: 'rev-06',
    authorName: 'Daniel Kowalski',
    rating: 5,
    serviceUsed: 'Brake and Drum Repair',
    city: 'Mississauga, ON',
    createdAt: '2026-11-26T10:05:00.000Z',
    comment:
      'Left trailer brake chamber started leaking heavily during my morning pre-trip near Derry Road. Tech replaced the chamber safely on level ground, checked stroke adjustment on the axle, and verified zero air loss during brake application.',
    source: 'seed',
  },
  {
    id: 'rev-07',
    authorName: 'Navdeep Brar',
    rating: 5,
    serviceUsed: 'Heavy-Duty Truck Repair',
    city: 'Brampton, ON',
    createdAt: '2026-11-21T20:40:00.000Z',
    comment:
      'Lost a serpentine belt and tensioner leaving Brampton toward the 401. Easy to reach by WhatsApp late at night, they arrived with the right tools and had my Volvo running smoothly again without needing a tow.',
    source: 'seed',
  },
  {
    id: 'rev-08',
    authorName: 'Steve MacLeod',
    rating: 4,
    serviceUsed: 'SCR System Repair',
    city: 'Milton, ON',
    createdAt: '2026-11-16T15:20:00.000Z',
    comment:
      'Got hit with a DEF quality warning and speed countdown on James Snow Parkway. Diagnostics pinpointed a bad NOx sensor quickly. Had to wait a short while for the parts run from Mississauga, but the fix held up great on the haul back east.',
    source: 'seed',
  },
  {
    id: 'rev-09',
    authorName: 'Parminder Grewal',
    rating: 5,
    serviceUsed: 'General Truck Maintenance',
    city: 'Brampton, ON',
    createdAt: '2026-11-11T11:00:00.000Z',
    comment:
      'We run six tractors out of a yard near Kennedy Road. Having SRSS come on site on Saturdays for scheduled checks, lights, air lines, and brakes saves us hours of shuffling drivers back and forth to a shop.',
    source: 'seed',
  },
  {
    id: 'rev-10',
    authorName: 'Anthony Rossi',
    rating: 5,
    serviceUsed: 'Truck Electrical Repair',
    city: 'Toronto, ON',
    createdAt: '2026-11-05T08:50:00.000Z',
    comment:
      'Lost all trailer marker and turn lights before heading across Etobicoke. They traced a corroded 7-way junction box behind the bumper, rewired the bad terminals properly, and heat-shrunk everything against winter salt.',
    source: 'seed',
  },
  {
    id: 'rev-11',
    authorName: 'Sukhwinder Cheema',
    rating: 5,
    serviceUsed: 'Truck Tire Service',
    city: 'Caledon, ON',
    createdAt: '2026-10-30T17:12:00.000Z',
    comment:
      'Trailer inside dual went flat with a leaking valve stem near Mayfield Road. They swapped out the stem, checked matching pressure on both duals, and made sure everything was torqued correctly before I pulled out.',
    source: 'seed',
  },
  {
    id: 'rev-12',
    authorName: 'Ryan Deschamps',
    rating: 4,
    serviceUsed: 'Mobile Diesel Engine Repair',
    city: 'Vaughan, ON',
    createdAt: '2026-10-25T13:35:00.000Z',
    comment:
      'Dealt with rough idling and a fuel priming issue on my Kenworth near Highway 400 and Rutherford. Mechanic was thorough and honest about what could be handled on site versus in a bay. Engine has started cleanly ever since.',
    source: 'seed',
  },
  {
    id: 'rev-13',
    authorName: 'Balraj Sidhu',
    rating: 5,
    serviceUsed: 'Tyre Puncture Repair',
    city: 'Mississauga, ON',
    createdAt: '2026-10-19T07:45:00.000Z',
    comment:
      'Slow screw leak on a 295/75R22.5 trailer tyre found right before pickup near Courtney Park. Reached them early on WhatsApp, got fast confirmation, and the puncture repair was done right beside the dock.',
    source: 'seed',
  },
  {
    id: 'rev-14',
    authorName: 'Trevor Campbell',
    rating: 5,
    serviceUsed: 'Steering Component Repair',
    city: 'Brampton, ON',
    createdAt: '2026-10-13T16:05:00.000Z',
    comment:
      'Noticed heavy steering play and power-steering seepage during my inspection off Goreway Drive. Appreciate how upfront they were about safety—spotted the worn tie-rod end immediately and got the steering inspected properly.',
    source: 'seed',
  },
  {
    id: 'rev-15',
    authorName: 'Manpreet Aulakh',
    rating: 5,
    serviceUsed: 'Trailer Repair',
    city: 'Brampton, ON',
    createdAt: '2026-10-08T19:25:00.000Z',
    comment:
      'Called SRSS after a loaded reefer trailer locked its rear axle brakes after rain and cold overnight. They freed the frozen shoes safely, checked the slack adjuster and drum condition, and kept our delivery schedule intact.',
    source: 'seed',
  },
  {
    id: 'rev-16',
    authorName: 'Denis Pelletier',
    rating: 4,
    serviceUsed: 'Battery Boosting and Replacement',
    city: 'Toronto, ON',
    createdAt: '2026-10-02T06:55:00.000Z',
    comment:
      'Dead batteries behind an industrial plaza in North York at 6 AM. Tech jumped the truck and caught two failing cells right away so I could replace them before heading to Ottawa. Reliable early-morning help.',
    source: 'seed',
  },
  {
    id: 'rev-17',
    authorName: 'Amritpal Sohi',
    rating: 5,
    serviceUsed: 'Air Leak and Air Suspension Repair',
    city: 'Milton, ON',
    createdAt: '2026-09-26T14:40:00.000Z',
    comment:
      'Primary air tank would not hold above 75 psi near Highway 401 and Trafalgar. Quick leak trace found a chafed nylon line tucked above the crossmember. Replaced cleanly and re-clamped so it will not rub again.',
    source: 'seed',
  },
  {
    id: 'rev-18',
    authorName: 'Chris Henderson',
    rating: 5,
    serviceUsed: 'Brake and Drum Repair',
    city: 'Brampton, ON',
    createdAt: '2026-09-19T11:18:00.000Z',
    comment:
      'Booked SRSS to inspect brakes and drums across three tandem trailers at our depot near Bovaird Drive. Organized, clean work area, and clear written notes on which linings were still fine versus due next service.',
    source: 'seed',
  },
  {
    id: 'rev-19',
    authorName: 'Rajinder Virk',
    rating: 4,
    serviceUsed: 'General Truck Maintenance',
    city: 'Mississauga, ON',
    createdAt: '2026-09-12T10:20:00.000Z',
    comment:
      'Solid preventive maintenance visit for our day cab and flatbed trailer. Caught a weeping coolant clamp and weak marker light before our next highway run. Would gladly book them again on our yard rotation.',
    source: 'seed',
  },
  {
    id: 'rev-20',
    authorName: 'Kulwant Mann',
    rating: 5,
    serviceUsed: 'Truck Electrical Repair',
    city: 'Brampton, ON',
    createdAt: '2026-09-05T21:10:00.000Z',
    comment:
      'Alternator quit charging right off Highway 407 near Hurontario. They tested voltage drop across the starter and battery cables, confirmed the bad charging circuit, and got my truck back on the road quickly.',
    source: 'seed',
  },
];

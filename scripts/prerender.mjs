import fs from 'node:fs';
import path from 'node:path';

const DIST_DIR = path.resolve(process.cwd(), 'dist');
const BASE_HTML_PATH = path.join(DIST_DIR, 'index.html');

function resolveSiteUrl() {
  const candidates = [process.env.APP_URL, process.env.URL, process.env.DEPLOY_PRIME_URL];
  for (const raw of candidates) {
    if (raw && /^https?:\/\//i.test(raw) && !raw.includes('MY_APP_URL')) {
      return raw.replace(/\/+$/, '');
    }
  }
  return 'https://srss-truck-and-trailer.netlify.app';
}

const SITE_URL = resolveSiteUrl();
const TODAY = new Date().toISOString().split('T')[0];
const OG_IMAGE_PATH = '/src/assets/images/hero_roadside_semi_1796963876334.jpg';
const OG_IMAGE_URL = `${SITE_URL}${OG_IMAGE_PATH}`;
const OG_IMAGE_ALT =
  'Mobile diesel technician inspecting a heavy-duty semi truck engine roadside at dusk beside a service vehicle in Ontario';

const BUSINESS = {
  name: 'SRSS Truck and Trailer INC',
  streetAddress: '156 Mill St S',
  city: 'Brampton',
  province: 'ON',
  country: 'CA',
  fullAddress: '156 Mill St S, Brampton, Ontario, Canada',
  phone1: '+1 438-225-4321',
  phone2: '+1 742-688-1287',
  whatsappHref:
    'https://wa.me/14382254321?text=Hello%20SRSS%20Truck%20and%20Trailer%20INC%2C%20I%20need%20a%20mobile%20truck%2Ftrailer%20service%20right%20now.',
  mapsUrl: 'https://www.google.com/maps/search/?api=1&query=156+Mill+St+S,+Brampton,+ON,+Canada',
};

const SERVICE_CATALOG = [
  { slug: 'heavy-duty-truck-repair', name: 'Heavy-Duty Truck Repair', type: 'Mobile Heavy-Duty Truck Repair' },
  { slug: 'mobile-diesel-engine-repair', name: 'Mobile Diesel Engine Repair', type: 'Diesel Engine Repair' },
  { slug: 'trailer-repair', name: 'Trailer Repair', type: 'Commercial Trailer Repair' },
  { slug: 'dpf-repair-and-regeneration', name: 'DPF Repair and Regeneration', type: 'Emissions System Repair' },
  { slug: 'scr-system-repair', name: 'SCR System Repair', type: 'SCR & DEF System Repair' },
  { slug: 'truck-tire-service', name: 'Truck Tire Service', type: 'Commercial Truck Tire Service' },
  { slug: 'battery-boosting-and-replacement', name: 'Battery Boosting and Replacement', type: 'Battery Service' },
  { slug: 'brake-and-drum-repair', name: 'Brake and Drum Repair', type: 'Brake Repair' },
  { slug: 'truck-electrical-repair', name: 'Truck Electrical Repair', type: 'Commercial Electrical Repair' },
  { slug: 'air-leak-and-air-suspension-repair', name: 'Air Leak and Air Suspension Repair', type: 'Air System Repair' },
  { slug: 'steering-component-repair', name: 'Steering Component Repair', type: 'Steering Inspection & Repair' },
  { slug: 'general-truck-maintenance', name: 'General Truck Maintenance', type: 'Scheduled Maintenance' },
  { slug: 'tyre-puncture-repair', name: 'Tyre Puncture Repair', type: 'Mobile Tyre Puncture Repair' },
];

const ROUTES = [
  {
    path: '/',
    priority: '1.0',
    title: '24/7 Emergency Truck Repair Brampton | SRSS Truck & Trailer',
    description:
      '24/7 emergency mobile truck & trailer repair in Brampton and the GTA. Roadside diesel, brake, air, battery & tyre puncture help. Call +1 438-225-4321.',
    h1: '24/7 Mobile Truck & Trailer Repair in Brampton',
    summary:
      'SRSS Truck and Trailer INC provides 24/7 emergency roadside assistance, tyre puncture repair, and scheduled on-site mobile maintenance based at 156 Mill St S, Brampton, Ontario.',
    breadcrumbs: [{ name: 'Home', path: '/' }],
  },
  {
    path: '/emergency-truck-repair-brampton/',
    priority: '0.9',
    title: '24/7 Emergency Roadside Truck Repair Brampton | SRSS INC',
    description:
      'Urgent 24/7 mobile truck & trailer breakdown repair in Brampton and the GTA. Tyre punctures, air leaks, batteries & diesel. Call +1 438-225-4321.',
    h1: '24/7 Emergency Roadside Truck & Trailer Repair in Brampton',
    summary:
      'Immediate breakdown enquiries for mechanical, electrical, air-leak, battery, tyre puncture, and trailer faults across Brampton and confirmed GTA corridors.',
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'Emergency Roadside Assistance', path: '/emergency-truck-repair-brampton/' },
    ],
    serviceType: 'Emergency Roadside Assistance',
  },
  {
    path: '/scheduled-truck-maintenance/',
    priority: '0.9',
    title: 'Scheduled Mobile Truck Maintenance Brampton | SRSS INC',
    description:
      'Book scheduled mobile truck & trailer maintenance at your Brampton yard. Preventive inspections for owner-operators & fleets. Call +1 438-225-4321.',
    h1: 'Scheduled Mobile Truck & Trailer Maintenance in Brampton',
    summary:
      'Plan preventive on-site truck and trailer maintenance appointments directly at your commercial yard, loading dock, or depot in Brampton and confirmed GTA corridors.',
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'Scheduled Maintenance', path: '/scheduled-truck-maintenance/' },
    ],
    serviceType: 'Scheduled Mobile Truck Maintenance',
  },
  {
    path: '/fleet-truck-maintenance/',
    priority: '0.9',
    title: 'Commercial Fleet Maintenance Brampton & GTA | SRSS INC',
    description:
      'Dedicated mobile fleet maintenance & repair enquiries for trucking companies in Brampton and the GTA. Keep units moving 24/7. +1 438-225-4321.',
    h1: 'Commercial Fleet Truck & Trailer Maintenance',
    summary:
      'Coordinated mobile repair and scheduled preventive maintenance support for transportation companies, logistics fleets, and trailer operators.',
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'Fleet Maintenance', path: '/fleet-truck-maintenance/' },
    ],
    serviceType: 'Commercial Fleet Maintenance',
  },
  {
    path: '/services/',
    priority: '0.9',
    title: 'Mobile Truck Repair Services Brampton | SRSS Truck & Trailer',
    description:
      '13 mobile truck & trailer repair services in Brampton and the GTA: diesel engine, DPF, SCR, brakes, air leaks, electrical, tyres & maintenance.',
    h1: 'Commercial Truck & Trailer Mobile Repair Services',
    summary:
      'Browse all 13 mobile heavy-duty truck and trailer repair capabilities available 24/7 from SRSS Truck and Trailer INC in Brampton, Ontario.',
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'Services', path: '/services/' },
    ],
  },
  ...SERVICE_CATALOG.map((svc) => ({
    path: `/services/${svc.slug}/`,
    priority: svc.slug === 'tyre-puncture-repair' || svc.slug === 'heavy-duty-truck-repair' ? '0.9' : '0.8',
    title: `${svc.name} Brampton | SRSS Truck & Trailer INC`,
    description: `24/7 mobile ${svc.name.toLowerCase()} in Brampton and the GTA from SRSS Truck and Trailer INC. Call +1 438-225-4321 or +1 742-688-1287 for roadside or yard service.`,
    h1: `${svc.name} in Brampton & GTA`,
    summary: `On-site ${svc.name.toLowerCase()} support for heavy-duty commercial trucks and trailers in Brampton and confirmed Greater Toronto Area corridors, subject to safety and technician assessment.`,
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'Services', path: '/services/' },
      { name: svc.name, path: `/services/${svc.slug}/` },
    ],
    serviceType: svc.type,
  })),
  {
    path: '/service-areas/',
    priority: '0.8',
    title: 'Truck Repair Service Areas: Brampton & GTA | SRSS INC',
    description:
      '24/7 mobile truck & trailer repair based in Brampton, serving Mississauga, Toronto, Vaughan, Milton & Caledon by confirmed coverage. +1 438-225-4321.',
    h1: 'Brampton & Greater Toronto Area Service Coverage',
    summary:
      'Operating from 156 Mill St S, Brampton, Ontario, responding to mobile truck and trailer repair enquiries across Peel Region, Toronto, Vaughan, Milton, and Caledon.',
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'Service Areas', path: '/service-areas/' },
    ],
  },
  {
    path: '/mobile-truck-repair-brampton/',
    priority: '0.9',
    title: '24/7 Mobile Truck Repair Brampton ON | SRSS Truck & Trailer',
    description:
      'Primary base at 156 Mill St S, Brampton. 24/7 emergency mobile truck & trailer repair, Hwy 410 roadside & yard service. Call +1 438-225-4321.',
    h1: '24/7 Mobile Truck & Trailer Repair in Brampton',
    summary:
      'Serving Highway 410, Highway 407 ETR, Airport Rd, Torbram Rd, Steeles Ave, and commercial fleet yards throughout Brampton, Ontario.',
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'Service Areas', path: '/service-areas/' },
      { name: 'Brampton', path: '/mobile-truck-repair-brampton/' },
    ],
  },
  {
    path: '/mobile-truck-repair-mississauga/',
    priority: '0.8',
    title: '24/7 Mobile Truck Repair Mississauga ON | SRSS INC',
    description:
      'Mobile truck & trailer repair enquiries for Mississauga, Hwy 401/403, Derry Rd & Dixie Rd. Brampton-based 24/7 team: +1 438-225-4321.',
    h1: 'Mobile Truck & Trailer Repair Support for Mississauga',
    summary:
      'Emergency roadside and scheduled mobile maintenance enquiries for Mississauga freight corridors, Pearson cargo zones, and Peel Region docks.',
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'Service Areas', path: '/service-areas/' },
      { name: 'Mississauga', path: '/mobile-truck-repair-mississauga/' },
    ],
  },
  {
    path: '/mobile-truck-repair-toronto/',
    priority: '0.8',
    title: 'Mobile Truck Repair Toronto & Etobicoke | SRSS INC',
    description:
      '24/7 mobile heavy-duty truck & trailer repair enquiries for Toronto, Etobicoke & Hwy 401/427 by confirmed coverage. Call +1 438-225-4321.',
    h1: 'Mobile Truck & Trailer Repair Enquiries in Toronto',
    summary:
      'Emergency and scheduled mobile diesel repair enquiries for West Toronto, Etobicoke, Rexdale, Highway 401, and Highway 427 corridors.',
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'Service Areas', path: '/service-areas/' },
      { name: 'Toronto', path: '/mobile-truck-repair-toronto/' },
    ],
  },
  {
    path: '/mobile-truck-repair-vaughan/',
    priority: '0.8',
    title: 'Mobile Truck Repair Vaughan ON | SRSS Truck & Trailer INC',
    description:
      'Mobile truck & trailer repair enquiries for Vaughan, Woodbridge, Concord & Hwy 400/407 corridors. Call Brampton-based SRSS: +1 438-225-4321.',
    h1: 'Mobile Truck & Trailer Repair Support for Vaughan',
    summary:
      'Emergency roadside and yard maintenance enquiries across Woodbridge, Concord, Highway 7, and Highway 400 commercial corridors.',
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'Service Areas', path: '/service-areas/' },
      { name: 'Vaughan', path: '/mobile-truck-repair-vaughan/' },
    ],
  },
  {
    path: '/mobile-truck-repair-milton/',
    priority: '0.8',
    title: 'Mobile Truck Repair Milton ON | SRSS Truck & Trailer INC',
    description:
      'Mobile truck & trailer repair enquiries for Milton, Highway 401 & James Snow Parkway distribution yards. Call +1 438-225-4321 24/7.',
    h1: 'Mobile Truck & Trailer Repair Support for Milton',
    summary:
      'Emergency roadside and scheduled mobile maintenance enquiries for Halton Region distribution centres and the Highway 401 corridor.',
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'Service Areas', path: '/service-areas/' },
      { name: 'Milton', path: '/mobile-truck-repair-milton/' },
    ],
  },
  {
    path: '/mobile-truck-repair-caledon/',
    priority: '0.8',
    title: '24/7 Mobile Truck Repair Caledon ON | SRSS Truck & Trailer',
    description:
      '24/7 emergency mobile truck & trailer repair enquiries for Caledon, Mayfield Rd & Highway 10. Brampton-based SRSS: +1 438-225-4321.',
    h1: 'Mobile Truck & Trailer Repair Support for Caledon',
    summary:
      'Emergency roadside and scheduled mobile maintenance enquiries across Highway 10, Mayfield Road, Airport Road, and northern Peel Region.',
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'Service Areas', path: '/service-areas/' },
      { name: 'Caledon', path: '/mobile-truck-repair-caledon/' },
    ],
  },
  {
    path: '/reviews/',
    priority: '0.8',
    title: 'Customer Reviews | SRSS Truck & Trailer INC Brampton',
    description:
      'Read customer reviews from Brampton & GTA commercial drivers and fleet managers, and leave your feedback for SRSS Truck and Trailer INC.',
    h1: 'SRSS Truck and Trailer INC Customer Reviews',
    summary:
      'Feedback from independent truck drivers, owner-operators, and commercial fleets using SRSS Truck and Trailer INC across Brampton and the GTA.',
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'Customer Reviews', path: '/reviews/' },
    ],
  },
  {
    path: '/about/',
    priority: '0.7',
    title: 'About SRSS Truck & Trailer INC | Brampton Mobile Repair',
    description:
      'Based at 156 Mill St S, Brampton, ON. Learn how SRSS Truck and Trailer INC delivers 24/7 mobile heavy-duty truck & trailer repair.',
    h1: 'About SRSS Truck and Trailer INC',
    summary:
      'Brampton-based mobile commercial truck and trailer repair serving owner-operators, drivers, and fleets 24 hours a day, 7 days a week.',
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'About Us', path: '/about/' },
    ],
  },
  {
    path: '/faq/',
    priority: '0.7',
    title: 'Mobile Truck Repair FAQs Brampton | SRSS Truck & Trailer',
    description:
      'Answers on 24/7 emergency truck repair, tyre puncture service, scheduled maintenance, fleet support & Brampton/GTA coverage from SRSS Truck & Trailer INC.',
    h1: 'Frequently Asked Questions',
    summary:
      'Clear answers on 24/7 emergency response, mobile repair scope, Brampton base location, and confirmed GTA service coverage.',
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'FAQs', path: '/faq/' },
    ],
  },
  {
    path: '/diagnostics/',
    priority: '0.7',
    title: 'Pre-Dispatch Diagnostics & Corridor Lookup | SRSS INC',
    description:
      'Prepare diesel fault checklists before dispatch and check Ontario MTO commercial trucking advisories with SRSS Truck and Trailer INC.',
    h1: 'Pre-Dispatch Diesel Diagnostic & Corridor Hub',
    summary:
      'Organize symptoms, fault codes, and Ontario corridor information before calling SRSS Truck and Trailer INC for 24/7 mobile dispatch.',
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'Pre-Dispatch Diagnostics', path: '/diagnostics/' },
    ],
  },
  {
    path: '/contact/',
    priority: '0.8',
    title: 'Contact SRSS Truck & Trailer INC | 156 Mill St S, Brampton',
    description:
      'Call +1 438-225-4321 or +1 742-688-1287 24/7 for mobile truck & trailer repair from 156 Mill St S, Brampton, ON. Emergency & scheduled enquiries.',
    h1: 'Contact SRSS Truck and Trailer INC',
    summary:
      'Reach our 24/7 mobile dispatch lines at +1 438-225-4321 (WhatsApp) or +1 742-688-1287, or view our base map at 156 Mill St S, Brampton, Ontario.',
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'Contact', path: '/contact/' },
    ],
  },
  {
    path: '/privacy-policy/',
    priority: '0.4',
    title: 'Privacy Policy | SRSS Truck and Trailer INC',
    description: 'Privacy policy governing enquiries and website usage for SRSS Truck and Trailer INC in Brampton, Ontario.',
    h1: 'Privacy Policy',
    summary: 'How SRSS Truck and Trailer INC handles enquiry information submitted through our website.',
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'Privacy Policy', path: '/privacy-policy/' },
    ],
  },
  {
    path: '/terms-and-conditions/',
    priority: '0.4',
    title: 'Terms and Conditions | SRSS Truck and Trailer INC',
    description: 'Terms and conditions for using the SRSS Truck and Trailer INC website and requesting mobile repair services.',
    h1: 'Terms and Conditions',
    summary: 'Service enquiry conditions, roadside safety expectations, and terms of use for SRSS Truck and Trailer INC.',
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'Terms and Conditions', path: '/terms-and-conditions/' },
    ],
  },
];

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function safeJsonLd(data) {
  return JSON.stringify(data).replace(/</g, '\\u003c');
}

function buildJsonLd(route) {
  const graph = [
    {
      '@type': 'Organization',
      '@id': `${SITE_URL}/#organization`,
      name: BUSINESS.name,
      url: SITE_URL,
      image: OG_IMAGE_URL,
      telephone: [BUSINESS.phone1, BUSINESS.phone2],
      address: {
        '@type': 'PostalAddress',
        streetAddress: BUSINESS.streetAddress,
        addressLocality: BUSINESS.city,
        addressRegion: BUSINESS.province,
        addressCountry: BUSINESS.country,
      },
      areaServed: {
        '@type': 'AdministrativeArea',
        name: 'Brampton & Greater Toronto Area, Ontario, Canada',
      },
    },
    {
      '@type': 'AutoRepair',
      '@id': `${SITE_URL}/#localbusiness`,
      name: BUSINESS.name,
      description:
        '24/7 emergency mobile heavy-duty truck and trailer repair, tyre puncture repair, roadside assistance, and scheduled on-site maintenance at 156 Mill St S, Brampton, Ontario.',
      url: SITE_URL,
      image: OG_IMAGE_URL,
      hasMap: BUSINESS.mapsUrl,
      telephone: [BUSINESS.phone1, BUSINESS.phone2],
      address: {
        '@type': 'PostalAddress',
        streetAddress: BUSINESS.streetAddress,
        addressLocality: BUSINESS.city,
        addressRegion: BUSINESS.province,
        addressCountry: BUSINESS.country,
      },
      areaServed: [
        { '@type': 'City', name: 'Brampton' },
        { '@type': 'City', name: 'Mississauga' },
        { '@type': 'City', name: 'Toronto' },
        { '@type': 'City', name: 'Vaughan' },
        { '@type': 'City', name: 'Milton' },
        { '@type': 'City', name: 'Caledon' },
      ],
      hasOfferCatalog: {
        '@type': 'OfferCatalog',
        name: 'Mobile Heavy-Duty Truck & Trailer Repair Services',
        itemListElement: SERVICE_CATALOG.map((svc) => ({
          '@type': 'Offer',
          itemOffered: {
            '@type': 'Service',
            name: svc.name,
            url: `${SITE_URL}/services/${svc.slug}/`,
          },
        })),
      },
      openingHoursSpecification: [
        {
          '@type': 'OpeningHoursSpecification',
          dayOfWeek: [
            'Monday',
            'Tuesday',
            'Wednesday',
            'Thursday',
            'Friday',
            'Saturday',
            'Sunday',
          ],
          opens: '00:00',
          closes: '23:59',
        },
      ],
    },
  ];

  if (route.serviceType) {
    graph.push({
      '@type': 'Service',
      name: route.h1,
      description: route.description,
      serviceType: route.serviceType,
      provider: { '@id': `${SITE_URL}/#localbusiness` },
      areaServed: { '@type': 'City', name: 'Brampton' },
    });
  }

  if (route.breadcrumbs?.length) {
    graph.push({
      '@type': 'BreadcrumbList',
      itemListElement: route.breadcrumbs.map((crumb, idx) => ({
        '@type': 'ListItem',
        position: idx + 1,
        name: crumb.name,
        item: `${SITE_URL}${crumb.path}`,
      })),
    });
  }

  return { '@context': 'https://schema.org', '@graph': graph };
}

function buildFallbackBody(route) {
  return [
    `<div data-srss-prerender="true" style="max-width:960px;margin:0 auto;padding:40px 20px;font-family:system-ui,-apple-system,sans-serif;color:#101418;line-height:1.6;">`,
    `  <header style="margin-bottom:24px;border-bottom:2px solid #FFD21F;padding-bottom:12px;">`,
    `    <a href="/" style="font-weight:800;color:#101418;text-decoration:none;font-size:18px;">${escapeHtml(BUSINESS.name)}</a>`,
    `    <p style="margin:4px 0 0;font-size:14px;color:#475569;">${escapeHtml(BUSINESS.fullAddress)} · 24/7 Dispatch: ${escapeHtml(BUSINESS.phone1)} / ${escapeHtml(BUSINESS.phone2)}</p>`,
    `  </header>`,
    `  <main>`,
    `    <h1 style="font-size:32px;line-height:1.15;margin:0 0 12px;">${escapeHtml(route.h1)}</h1>`,
    `    <p style="font-size:16px;color:#334155;margin:0 0 20px;">${escapeHtml(route.summary)}</p>`,
    `    <p style="margin:0 0 24px;">`,
    `      <a href="${escapeHtml(BUSINESS.whatsappHref)}" style="display:inline-block;background:#FFD21F;color:#101418;font-weight:700;padding:12px 18px;border-radius:4px;text-decoration:none;margin-right:10px;">WhatsApp ${escapeHtml(BUSINESS.phone1)}</a>`,
    `      <a href="tel:+17426881287" style="display:inline-block;border:1px solid #cbd5e1;color:#101418;font-weight:700;padding:12px 18px;border-radius:4px;text-decoration:none;">Call ${escapeHtml(BUSINESS.phone2)}</a>`,
    `    </p>`,
    `    <nav aria-label="Quick links" style="font-size:14px;display:flex;flex-wrap:wrap;gap:14px;">`,
    `      <a href="/emergency-truck-repair-brampton/" style="color:#8A6800;">Emergency Repair</a>`,
    `      <a href="/services/" style="color:#8A6800;">All 13 Services</a>`,
    `      <a href="/services/tyre-puncture-repair/" style="color:#8A6800;">Tyre Puncture Repair</a>`,
    `      <a href="/service-areas/" style="color:#8A6800;">Service Areas</a>`,
    `      <a href="/reviews/" style="color:#8A6800;">Customer Reviews</a>`,
    `      <a href="/contact/" style="color:#8A6800;">Contact &amp; Map</a>`,
    `    </nav>`,
    `  </main>`,
    `</div>`,
  ].join('\n');
}

function renderRouteHtml(baseHtml, route) {
  const canonicalUrl = `${SITE_URL}${route.path}`;
  const gscToken = (process.env.VITE_GOOGLE_SITE_VERIFICATION || '').trim();

  const headInjections = [
    `<link rel="canonical" href="${escapeHtml(canonicalUrl)}" />`,
    `<meta property="og:url" content="${escapeHtml(canonicalUrl)}" />`,
    gscToken
      ? `<meta name="google-site-verification" content="${escapeHtml(gscToken)}" />`
      : '',
    `<script type="application/ld+json" data-srss-ld="true">${safeJsonLd(buildJsonLd(route))}</script>`,
  ]
    .filter(Boolean)
    .join('\n    ');

  let html = baseHtml
    .replace(/<title>[\s\S]*?<\/title>/, `<title>${escapeHtml(route.title)}</title>`)
    .replace(
      /<meta\s+name="description"[\s\S]*?\/>/,
      `<meta name="description" content="${escapeHtml(route.description)}" />`
    )
    .replace(
      /<meta\s+property="og:title"[\s\S]*?\/>/,
      `<meta property="og:title" content="${escapeHtml(route.title)}" />`
    )
    .replace(
      /<meta\s+property="og:description"[\s\S]*?\/>/,
      `<meta property="og:description" content="${escapeHtml(route.description)}" />`
    )
    .replace(
      /<meta\s+property="og:image"\s+content="[^"]*"\s*\/>/,
      `<meta property="og:image" content="${escapeHtml(OG_IMAGE_URL)}" />`
    )
    .replace(
      /<meta\s+property="og:image:alt"[\s\S]*?\/>/,
      `<meta property="og:image:alt" content="${escapeHtml(OG_IMAGE_ALT)}" />`
    )
    .replace(
      /<meta\s+name="twitter:title"[\s\S]*?\/>/,
      `<meta name="twitter:title" content="${escapeHtml(route.title)}" />`
    )
    .replace(
      /<meta\s+name="twitter:description"[\s\S]*?\/>/,
      `<meta name="twitter:description" content="${escapeHtml(route.description)}" />`
    )
    .replace(
      /<meta\s+name="twitter:image"\s+content="[^"]*"\s*\/>/,
      `<meta name="twitter:image" content="${escapeHtml(OG_IMAGE_URL)}" />`
    )
    .replace('</head>', () => `    ${headInjections}\n  </head>`)
    .replace('<div id="root"></div>', () => `<div id="root">\n${buildFallbackBody(route)}\n</div>`);

  return html;
}

function writeSitemapAndRobots() {
  const entries = ROUTES.map((route) =>
    [
      '  <url>',
      `    <loc>${escapeHtml(`${SITE_URL}${route.path}`)}</loc>`,
      `    <lastmod>${TODAY}</lastmod>`,
      '    <changefreq>weekly</changefreq>',
      `    <priority>${route.priority}</priority>`,
      '  </url>',
    ].join('\n')
  ).join('\n');

  const sitemapXml = [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
    entries,
    '</urlset>',
    '',
  ].join('\n');

  const robotsTxt = [
    'User-agent: *',
    'Allow: /',
    'Disallow: /api/',
    'Disallow: /dispatch/',
    `Sitemap: ${SITE_URL}/sitemap.xml`,
    '',
  ].join('\n');

  fs.writeFileSync(path.join(DIST_DIR, 'sitemap.xml'), sitemapXml, 'utf-8');
  fs.writeFileSync(path.join(DIST_DIR, 'robots.txt'), robotsTxt, 'utf-8');
}

function main() {
  if (!fs.existsSync(BASE_HTML_PATH)) {
    throw new Error('dist/index.html not found. Run vite build before prerender.');
  }

  const baseHtml = fs.readFileSync(BASE_HTML_PATH, 'utf-8');
  let generated = 0;

  for (const route of ROUTES) {
    const html = renderRouteHtml(baseHtml, route);
    if (route.path === '/') {
      fs.writeFileSync(BASE_HTML_PATH, html, 'utf-8');
    } else {
      const cleanRel = route.path.replace(/^\/+|\/+$/g, '');
      const targetDir = path.join(DIST_DIR, cleanRel);
      fs.mkdirSync(targetDir, { recursive: true });
      fs.writeFileSync(path.join(targetDir, 'index.html'), html, 'utf-8');
    }
    generated += 1;
  }

  writeSitemapAndRobots();
  console.log(`Prerendered ${generated} SEO routes + sitemap.xml + robots.txt for ${SITE_URL}`);
}

main();

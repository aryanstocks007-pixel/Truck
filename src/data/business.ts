const WHATSAPP_NUMBER = '14382254321';
const WHATSAPP_DEFAULT_MESSAGE =
  'Hello SRSS Truck and Trailer INC, I need a mobile truck/trailer service right now.';

export function getWhatsappHref(serviceName?: string): string {
  const message = serviceName
    ? `Hello SRSS Truck and Trailer INC, I need ${serviceName} service right now.`
    : WHATSAPP_DEFAULT_MESSAGE;
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

export const BUSINESS = {
  name: 'SRSS Truck and Trailer INC',
  brandWordmark: 'SRSS TRUCK & TRAILER INC',
  tagline: 'YOUR TRUCK. OUR SERVICE. ANYTIME, ANYWHERE.',
  altHeadline: "KEEP YOUR TRUCK MOVING. WE'RE AVAILABLE 24/7.",
  category: 'Mobile Heavy-Duty Truck and Trailer Repair',
  streetAddress: '156 Mill St S',
  city: 'Brampton',
  province: 'Ontario',
  country: 'Canada',
  locationDisplay: 'Brampton, Ontario, Canada',
  fullAddress: '156 Mill St S, Brampton, Ontario, Canada',
  googleMapsQueryUrl:
    'https://www.google.com/maps/search/?api=1&query=156+Mill+St+S,+Brampton,+ON,+Canada',
  phoneDisplay: '+1 438-225-4321',
  phoneShort: '438-225-4321',
  whatsappDefaultMessage: WHATSAPP_DEFAULT_MESSAGE,
  whatsappHref: getWhatsappHref(),
  phoneHref: getWhatsappHref(),
  phoneTelHref: 'tel:+14382254321',
  secondaryPhoneDisplay: '+1 742-688-1287',
  secondaryPhoneShort: '742-688-1287',
  secondaryPhoneHref: 'tel:+17426881287',
  availability: '24 hours a day, 7 days a week',
  availabilityShort: '24/7 Availability',
  primaryMarket: 'Brampton, Ontario',
  surroundingAreas: [
    'Mississauga',
    'Toronto',
    'Vaughan',
    'Caledon',
    'Milton',
    'Georgetown',
    'Bolton',
    'Etobicoke',
    'Oakville',
    'Other Greater Toronto Area locations',
  ],
  roadsideDisclaimer:
    'The available repair method depends on the mechanical or electrical problem, roadside safety requirements, parts availability, and technician assessment on site.',
  safetyNotice:
    'Driver Safety First: If your commercial vehicle is stopped in an active traffic lane, on a narrow shoulder, or experiencing a fire, smoke, or hazardous fluid leak, prioritise your personal safety immediately and contact 911 or Ontario emergency services before requesting mechanical assistance.',
} as const;

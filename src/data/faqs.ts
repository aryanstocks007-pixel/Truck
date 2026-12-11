export interface FaqItem {
  id: string;
  question: string;
  answer: string;
  featuredOnHome?: boolean;
}

export const FAQS: FaqItem[] = [
  {
    id: 'availability-24-7',
    question: 'Does SRSS Truck and Trailer INC provide 24/7 service?',
    answer:
      'Yes. SRSS Truck and Trailer INC is available 24 hours a day, 7 days a week for mobile truck and trailer repair enquiries. You can call +1 438-225-4321 or +1 742-688-1287 at any hour to request emergency roadside assistance or discuss a service call.',
    featuredOnHome: true,
  },
  {
    id: 'location-brampton',
    question: 'Where is SRSS Truck and Trailer INC located?',
    answer:
      'SRSS Truck and Trailer INC is located at 156 Mill St S, Brampton, Ontario, Canada. We operate as a mobile heavy-duty truck and trailer repair service, bringing repair and maintenance support directly to customer locations across Brampton and confirmed Greater Toronto Area corridors.',
    featuredOnHome: true,
  },
  {
    id: 'mobile-repair-brampton',
    question: 'Do you provide mobile truck repair in Brampton?',
    answer:
      'Yes. Brampton, Ontario is our primary service market. We provide both emergency mobile truck and trailer repair and scheduled on-site maintenance throughout Brampton, subject to safe working conditions and technician assessment.',
    featuredOnHome: true,
  },
  {
    id: 'emergency-roadside',
    question: 'Do you offer emergency roadside assistance?',
    answer:
      'Yes. We provide 24/7 emergency mobile truck and trailer repair assistance for unexpected mechanical issues, battery problems, electrical faults, air leaks, tyre punctures, tire issues, and other roadside concerns. Call +1 438-225-4321 or +1 742-688-1287, or submit our Emergency Repair form with your current location and symptoms.',
    featuredOnHome: true,
  },
  {
    id: 'scheduled-maintenance',
    question: 'Can I schedule a truck maintenance appointment?',
    answer:
      'Yes. In addition to emergency calls, SRSS Truck and Trailer INC offers scheduled mobile maintenance and repair appointments at customer yards and operating locations. Use our Scheduled Maintenance page or call +1 438-225-4321 / +1 742-688-1287 to arrange an appointment that fits your dispatch schedule.',
    featuredOnHome: true,
  },
  {
    id: 'mobile-trailer-repair',
    question: 'Do you provide mobile trailer repair?',
    answer:
      'Yes. We provide mobile trailer repair assistance for commercial transportation operators experiencing mechanical, air-system, brake, lighting, or tire issues. Contact our team with the trailer type, load status, and symptoms so we can assess the request.',
    featuredOnHome: true,
  },
  {
    id: 'fleet-maintenance',
    question: 'Do you provide fleet maintenance?',
    answer:
      'Yes. SRSS Truck and Trailer INC welcomes enquiries from fleet owners, transportation companies, and logistics operators looking for scheduled mobile maintenance and on-site repair support. Submit our Fleet Maintenance Enquiry form or call us to discuss your fleet size and preferred arrangements.',
  },
  {
    id: 'information-needed',
    question: 'What information is needed for a service call?',
    answer:
      'To help our team assess your request accurately, please share your full name, callback telephone number, exact truck or trailer location (yard address or nearest highway exit), truck manufacturer and model, trailer type if applicable, a clear description of the symptoms or dashboard warning messages, and whether the vehicle is in a safe working area.',
  },
  {
    id: 'repair-at-current-location',
    question: 'Can you repair my truck at its current location?',
    answer:
      'Our goal is to complete repairs at your location whenever it is safe and practical to do so. However, not every repair can be performed roadside. Whether an on-site repair is suitable depends on the nature of the fault, roadside safety clearance, replacement parts availability, and our technician’s assessment.',
  },
  {
    id: 'how-to-request-emergency',
    question: 'How do I request emergency truck repair?',
    answer:
      'For the fastest response during an unexpected breakdown, call +1 438-225-4321 or +1 742-688-1287 directly—we answer 24/7. You can also submit an Emergency Repair Request through our website with your current location, truck details, urgency level, and an optional photo of the issue.',
  },
  {
    id: 'types-of-trucks',
    question: 'What types of trucks do you service?',
    answer:
      'SRSS Truck and Trailer INC focuses on commercial heavy-duty trucks, semi tractors, and commercial trailers operated by independent drivers, owner-operators, and fleets. Share your specific truck make, model, and engine or trailer details when calling so we can confirm suitability for your repair.',
  },
  {
    id: 'areas-outside-brampton',
    question: 'Do you service areas outside Brampton?',
    answer:
      'While Brampton, Ontario is our primary market, we also accept service enquiries for surrounding areas including Mississauga, Toronto, Vaughan, Caledon, Milton, Georgetown, Bolton, Etobicoke, Oakville, and other Greater Toronto Area locations, subject to confirmed service coverage when you contact us.',
  },
  {
    id: 'cannot-repair-roadside',
    question: 'What if my truck cannot be safely repaired roadside?',
    answer:
      'Personal and traffic safety always come first. If a vehicle is stopped in an unsafe lane or has a major mechanical failure that requires shop equipment, lifting, or specialised parts not suited to roadside work, our technician will explain the findings clearly so you can arrange safe towing or an appropriate next step.',
  },
  {
    id: 'how-to-get-quote',
    question: 'How can I get a quote?',
    answer:
      'Because commercial truck and trailer repairs vary based on fault diagnostics, parts requirements, and service location, please call +1 438-225-4321 or +1 742-688-1287, or submit an enquiry through our Contact, Scheduled Maintenance, or Fleet Services forms with your vehicle details so we can discuss your request directly.',
  },
];

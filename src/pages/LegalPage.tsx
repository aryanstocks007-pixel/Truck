import { BUSINESS } from '../data/business';
import { usePageSeo } from '../lib/seo';
import { Breadcrumbs } from '../components/Breadcrumbs';

interface LegalPageProps {
  mode: 'privacy' | 'terms';
}

export function LegalPage({ mode }: LegalPageProps) {
  const isPrivacy = mode === 'privacy';
  const breadcrumbs = [
    { name: 'Home', path: '/' },
    {
      name: isPrivacy ? 'Privacy Policy' : 'Terms and Conditions',
      path: isPrivacy ? '/privacy-policy/' : '/terms-and-conditions/',
    },
  ];

  usePageSeo({
    title: isPrivacy
      ? 'Privacy Policy | SRSS Truck and Trailer INC'
      : 'Terms and Conditions | SRSS Truck and Trailer INC',
    description: isPrivacy
      ? 'Privacy Policy explaining how SRSS Truck and Trailer INC handles contact, emergency repair, scheduled maintenance, and fleet enquiry details.'
      : 'Terms and Conditions for using the SRSS Truck and Trailer INC website and requesting mobile heavy-duty truck and trailer repair services in Brampton, Ontario.',
    canonicalPath: isPrivacy ? '/privacy-policy/' : '/terms-and-conditions/',
    breadcrumbs,
  });

  return (
    <section className="py-12 lg:py-20 bg-white">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <Breadcrumbs items={breadcrumbs} />
        <div className="space-y-3 border-b border-slate-200 pb-6">
          <p className="text-xs font-bold tracking-wider text-[#8A6800]">
            {BUSINESS.name} · {BUSINESS.fullAddress}
          </p>
          <h1 className="font-display text-4xl sm:text-5xl font-bold text-[#101418]">
            {isPrivacy ? 'PRIVACY POLICY' : 'TERMS AND CONDITIONS'}
          </h1>
        </div>

        {isPrivacy ? (
          <div className="space-y-6 text-sm sm:text-base text-[#475569] leading-relaxed">
            <div className="space-y-2">
              <h2 className="font-display text-2xl font-bold text-[#101418]">
                1. Information Collected Through Enquiries
              </h2>
              <p>
                When you submit an emergency repair request, scheduled maintenance booking, fleet enquiry, or general contact form on this website, {BUSINESS.name} collects the details you voluntarily provide—such as your name, telephone number, email address (when provided), vehicle location, truck or trailer details, problem description, and optional uploaded photographs.
              </p>
            </div>
            <div className="space-y-2">
              <h2 className="font-display text-2xl font-bold text-[#101418]">
                2. How Your Information Is Used
              </h2>
              <p>
                Submitted information is used solely to review your service enquiry, confirm service coverage in Brampton and surrounding Ontario areas, communicate with you regarding repair or maintenance scheduling, and improve website reliability. We do not sell customer contact information to third parties.
              </p>
            </div>
            <div className="space-y-2">
              <h2 className="font-display text-2xl font-bold text-[#101418]">
                3. Google Maps, Analytics &amp; Technical Protection
              </h2>
              <p>
                This website integrates Google Maps features on our Contact page to display our Brampton location ({BUSINESS.fullAddress}). Use of Google Maps features is subject to the{' '}
                <a
                  href="https://policies.google.com/privacy"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#101418] font-semibold underline hover:text-[#8A6800]"
                >
                  Google Privacy Policy
                </a>
                . This website also records basic conversion interactions (such as phone link clicks and enquiry submissions) and applies automated rate limiting and spam validation to protect form processing.
              </p>
            </div>
            <div className="space-y-2">
              <h2 className="font-display text-2xl font-bold text-[#101418]">
                4. Contact Regarding Privacy
              </h2>
              <p>
                For questions regarding information submitted through this website, contact {BUSINESS.name} directly at{' '}
                <a
                  href={BUSINESS.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#101418] font-bold hover:text-[#8A6800] tabular-nums"
                >
                  {BUSINESS.phoneDisplay} (WhatsApp)
                </a>{' '}
                or{' '}
                <a href={BUSINESS.secondaryPhoneHref} className="text-[#101418] font-bold hover:text-[#8A6800] tabular-nums">
                  {BUSINESS.secondaryPhoneDisplay}
                </a>
                .
              </p>
            </div>
          </div>
        ) : (
          <div className="space-y-6 text-sm sm:text-base text-[#475569] leading-relaxed">
            <div className="space-y-2">
              <h2 className="font-display text-2xl font-bold text-[#101418]">
                1. Website Purpose &amp; Service Enquiries
              </h2>
              <p>
                This website provides general information about mobile heavy-duty truck and trailer repair, tyre puncture repair, and scheduled maintenance services offered by {BUSINESS.name} ({BUSINESS.fullAddress}). Submitting an online form initiates a service enquiry and does not constitute a binding dispatch commitment or confirmed appointment until verified directly with our team.
              </p>
            </div>
            <div className="space-y-2">
              <h2 className="font-display text-2xl font-bold text-[#101418]">
                2. Roadside Safety &amp; Service Feasibility
              </h2>
              <p>
                {BUSINESS.safetyNotice} {BUSINESS.roadsideDisclaimer}
              </p>
            </div>
            <div className="space-y-2">
              <h2 className="font-display text-2xl font-bold text-[#101418]">
                3. Service Coverage Confirmation
              </h2>
              <p>
                Brampton, Ontario is our primary service area. Service availability in surrounding Greater Toronto Area municipalities is subject to confirmation based on exact location, technician availability, and site safety conditions.
              </p>
            </div>
            <div className="space-y-2">
              <h2 className="font-display text-2xl font-bold text-[#101418]">
                4. Google Maps &amp; Pre-Dispatch Tools
              </h2>
              <p>
                By using the interactive Google Maps location feature on this website, you agree to be bound by the{' '}
                <a
                  href="https://maps.google.com/help/terms_maps/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#101418] font-semibold underline hover:text-[#8A6800]"
                >
                  Google Maps / Google Earth Additional Terms of Service
                </a>{' '}
                and{' '}
                <a
                  href="https://policies.google.com/privacy"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#101418] font-semibold underline hover:text-[#8A6800]"
                >
                  Google Privacy Policy
                </a>
                . Any pre-dispatch diagnostic checklist or corridor search guidance provided on this site is for informational preparation only and never replaces physical inspection by a qualified heavy-duty mechanic or official Ontario Ministry of Transportation directives.
              </p>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}

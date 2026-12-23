import { useEffect } from 'react';
import { BUSINESS } from '../data/business';
import { MEDIA } from '../data/media';
import { SERVICES } from '../data/services';

export interface BreadcrumbItem {
  name: string;
  path: string;
}

export interface PageSeoConfig {
  title: string;
  description: string;
  canonicalPath: string;
  breadcrumbs?: BreadcrumbItem[];
  serviceSchema?: {
    name: string;
    description: string;
    serviceType: string;
  };
  faqs?: { question: string; answer: string }[];
  noIndex?: boolean;
}

function setOrCreateMeta(selector: string, attrName: 'name' | 'property', key: string, content: string) {
  let el = document.head.querySelector<HTMLMetaElement>(selector);
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attrName, key);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

export function usePageSeo(config: PageSeoConfig) {
  useEffect(() => {
    const origin = window.location.origin;
    const normalizedPath = config.canonicalPath.startsWith('/')
      ? config.canonicalPath
      : `/${config.canonicalPath}`;
    const canonicalUrl = `${origin}${normalizedPath}`;
    const socialImageUrl = `${origin}${MEDIA.heroRoadside.src}`;

    document.title = config.title;
    setOrCreateMeta('meta[name="description"]', 'name', 'description', config.description);
    setOrCreateMeta('meta[property="og:title"]', 'property', 'og:title', config.title);
    setOrCreateMeta('meta[property="og:description"]', 'property', 'og:description', config.description);
    setOrCreateMeta('meta[property="og:url"]', 'property', 'og:url', canonicalUrl);
    setOrCreateMeta('meta[property="og:image"]', 'property', 'og:image', socialImageUrl);
    setOrCreateMeta('meta[property="og:image:alt"]', 'property', 'og:image:alt', MEDIA.heroRoadside.alt);
    setOrCreateMeta('meta[name="twitter:title"]', 'name', 'twitter:title', config.title);
    setOrCreateMeta('meta[name="twitter:description"]', 'name', 'twitter:description', config.description);
    setOrCreateMeta('meta[name="twitter:image"]', 'name', 'twitter:image', socialImageUrl);
    setOrCreateMeta('meta[name="geo.region"]', 'name', 'geo.region', 'CA-ON');
    setOrCreateMeta('meta[name="geo.placename"]', 'name', 'geo.placename', 'Brampton, Ontario');

    if (config.noIndex) {
      setOrCreateMeta('meta[name="robots"]', 'name', 'robots', 'noindex, nofollow');
    } else {
      setOrCreateMeta('meta[name="robots"]', 'name', 'robots', 'index, follow');
    }

    const gscToken = import.meta.env.VITE_GOOGLE_SITE_VERIFICATION as string | undefined;
    if (gscToken && gscToken.trim()) {
      setOrCreateMeta(
        'meta[name="google-site-verification"]',
        'name',
        'google-site-verification',
        gscToken.trim()
      );
    }

    let canonicalLink = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (!canonicalLink) {
      canonicalLink = document.createElement('link');
      canonicalLink.setAttribute('rel', 'canonical');
      document.head.appendChild(canonicalLink);
    }
    canonicalLink.setAttribute('href', canonicalUrl);

    // Structured Data (JSON-LD): strictly verified business facts only.
    const graph: Record<string, unknown>[] = [
      {
        '@type': 'Organization',
        '@id': `${origin}/#organization`,
        name: BUSINESS.name,
        url: origin,
        image: socialImageUrl,
        telephone: [BUSINESS.phoneDisplay, BUSINESS.secondaryPhoneDisplay],
        address: {
          '@type': 'PostalAddress',
          streetAddress: BUSINESS.streetAddress,
          addressLocality: BUSINESS.city,
          addressRegion: 'ON',
          addressCountry: 'CA',
        },
        areaServed: {
          '@type': 'AdministrativeArea',
          name: 'Brampton & Greater Toronto Area, Ontario, Canada',
        },
      },
      {
        '@type': 'AutoRepair',
        '@id': `${origin}/#localbusiness`,
        name: BUSINESS.name,
        description:
          '24/7 emergency mobile heavy-duty truck and trailer repair, tyre puncture repair, roadside assistance, and scheduled on-site maintenance at 156 Mill St S, Brampton, Ontario.',
        url: origin,
        image: socialImageUrl,
        hasMap: BUSINESS.googleMapsQueryUrl,
        telephone: [BUSINESS.phoneDisplay, BUSINESS.secondaryPhoneDisplay],
        address: {
          '@type': 'PostalAddress',
          streetAddress: BUSINESS.streetAddress,
          addressLocality: BUSINESS.city,
          addressRegion: 'ON',
          addressCountry: 'CA',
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
          itemListElement: SERVICES.map((service) => ({
            '@type': 'Offer',
            itemOffered: {
              '@type': 'Service',
              name: service.name,
              url: `${origin}/services/${service.slug}/`,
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

    if (config.serviceSchema) {
      graph.push({
        '@type': 'Service',
        name: config.serviceSchema.name,
        description: config.serviceSchema.description,
        serviceType: config.serviceSchema.serviceType,
        provider: { '@id': `${origin}/#localbusiness` },
        areaServed: {
          '@type': 'City',
          name: 'Brampton',
        },
      });
    }

    if (config.breadcrumbs && config.breadcrumbs.length > 0) {
      graph.push({
        '@type': 'BreadcrumbList',
        itemListElement: config.breadcrumbs.map((crumb, idx) => ({
          '@type': 'ListItem',
          position: idx + 1,
          name: crumb.name,
          item: `${origin}${crumb.path}`,
        })),
      });
    }

    if (config.faqs && config.faqs.length > 0) {
      graph.push({
        '@type': 'FAQPage',
        mainEntity: config.faqs.map((faq) => ({
          '@type': 'Question',
          name: faq.question,
          acceptedAnswer: {
            '@type': 'Answer',
            text: faq.answer,
          },
        })),
      });
    }

    let script = document.head.querySelector<HTMLScriptElement>('script[data-srss-ld="true"]');
    if (!script) {
      script = document.createElement('script');
      script.type = 'application/ld+json';
      script.setAttribute('data-srss-ld', 'true');
      document.head.appendChild(script);
    }
    script.textContent = JSON.stringify({
      '@context': 'https://schema.org',
      '@graph': graph,
    });
  }, [
    config.title,
    config.description,
    config.canonicalPath,
    config.noIndex,
    config.breadcrumbs,
    config.serviceSchema,
    config.faqs,
  ]);
}

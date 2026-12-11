import { useEffect, useRef, useState } from 'react';
import {
  APIProvider,
  Map as GoogleMap,
  AdvancedMarker,
  Pin,
  InfoWindow,
  useMapsLibrary,
  useAdvancedMarkerRef,
} from '@vis.gl/react-google-maps';
import { ExternalLink, Loader2, MapPin, MessageCircle, Phone } from 'lucide-react';
import { BUSINESS } from '../data/business';

interface ResolvedPlace {
  location: { lat: number; lng: number };
  formattedAddress: string;
  googleMapsURI: string;
}

const TARGET_ADDRESS_QUERY = '156 Mill St S, Brampton, ON, Canada';

function isQuotaError(err: unknown): boolean {
  const text = err instanceof Error ? err.message : String(err);
  return /OVER_QUERY_LIMIT|RESOURCE_EXHAUSTED|429|quota/i.test(text);
}

function MillStreetMapCanvas() {
  const placesLib = useMapsLibrary('places');
  const [markerRef, marker] = useAdvancedMarkerRef();
  const [resolved, setResolved] = useState<ResolvedPlace | null>(null);
  const [status, setStatus] = useState<'loading' | 'ready' | 'error'>('loading');
  const [infoOpen, setInfoOpen] = useState(true);

  const inFlightRef = useRef(false);
  const lastFetchedQueryRef = useRef<string>('');

  useEffect(() => {
    if (!placesLib) return;
    if (inFlightRef.current || lastFetchedQueryRef.current === TARGET_ADDRESS_QUERY) {
      return;
    }

    let cancelled = false;
    inFlightRef.current = true;
    lastFetchedQueryRef.current = TARGET_ADDRESS_QUERY;

    (async () => {
      try {
        const { places } = await placesLib.Place.searchByText({
          textQuery: TARGET_ADDRESS_QUERY,
          fields: ['location', 'formattedAddress', 'displayName', 'googleMapsURI'],
        });

        if (cancelled) return;

        const match = places?.[0];
        const loc = match?.location;
        if (!loc) {
          setStatus('error');
          return;
        }

        const lat = typeof loc.lat === 'function' ? loc.lat() : Number(loc.lat);
        const lng = typeof loc.lng === 'function' ? loc.lng() : Number(loc.lng);

        if (!Number.isFinite(lat) || !Number.isFinite(lng)) {
          setStatus('error');
          return;
        }

        setResolved({
          location: { lat, lng },
          formattedAddress: match.formattedAddress || BUSINESS.fullAddress,
          googleMapsURI: match.googleMapsURI || BUSINESS.googleMapsQueryUrl,
        });
        setStatus('ready');
      } catch (err) {
        if (cancelled) return;
        if (isQuotaError(err)) {
          window.dispatchEvent(new CustomEvent('gmp-quota-exceeded'));
        }
        setStatus('error');
      } finally {
        inFlightRef.current = false;
      }
    })();

    return () => {
      cancelled = true;
    };
  }, [placesLib]);

  if (status === 'loading') {
    return (
      <div className="h-[320px] sm:h-[420px] lg:h-[440px] w-full flex flex-col items-center justify-center bg-[#F6F8FA] border border-slate-200 rounded-md text-center px-6">
        <Loader2 className="w-7 h-7 text-[#8A6800] animate-spin mb-3" />
        <p className="text-sm font-semibold text-[#101418]">
          Loading Google Map for {BUSINESS.streetAddress}, {BUSINESS.city}...
        </p>
      </div>
    );
  }

  if (status === 'error' || !resolved) {
    return (
      <div className="h-[300px] sm:h-[380px] w-full flex flex-col items-center justify-center bg-[#F6F8FA] border border-slate-200 rounded-md text-center px-5">
        <MapPin className="w-8 h-8 text-[#8A6800] mb-3" />
        <p className="text-base font-bold text-[#101418]">{BUSINESS.name}</p>
        <p className="mt-1 text-sm text-[#475569]">{BUSINESS.fullAddress}</p>
        <a
          href={BUSINESS.googleMapsQueryUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-5 w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded bg-[#FFD21F] hover:bg-[#EAC014] text-[#101418] font-bold text-sm px-5 py-3 min-h-[44px] transition-colors"
        >
          <span>Open 156 Mill St S in Google Maps</span>
          <ExternalLink className="w-4 h-4 shrink-0" />
        </a>
      </div>
    );
  }

  return (
    <div className="relative h-[320px] sm:h-[420px] lg:h-[440px] w-full rounded-md border border-slate-200 overflow-hidden bg-[#F6F8FA]">
      <GoogleMap
        mapId="DEMO_MAP_ID"
        internalUsageAttributionIds={['gmp_mcp_codeassist_v1_aistudio']}
        defaultCenter={resolved.location}
        defaultZoom={15}
        gestureHandling="cooperative"
        streetViewControl={false}
        mapTypeControl={false}
        fullscreenControl={true}
        className="w-full h-full"
      >
        <AdvancedMarker
          ref={markerRef}
          position={resolved.location}
          onClick={() => setInfoOpen((prev) => !prev)}
          title={`${BUSINESS.name} — ${BUSINESS.fullAddress}`}
        >
          <Pin background="#FFD21F" borderColor="#101418" glyphColor="#101418" />
        </AdvancedMarker>

        {infoOpen && marker && (
          <InfoWindow
            anchor={marker}
            onCloseClick={() => setInfoOpen(false)}
            headerContent={
              <span className="font-bold text-xs sm:text-sm text-[#101418] tracking-tight">
                {BUSINESS.name}
              </span>
            }
          >
            <div className="text-xs text-[#334155] space-y-2 max-w-[205px] sm:max-w-[240px] pt-1">
              <p className="font-medium text-[#101418]">{resolved.formattedAddress}</p>
              <div className="space-y-1">
                <a
                  href={BUSINESS.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-1.5 font-semibold text-[#101418] hover:text-[#8A6800]"
                >
                  <MessageCircle className="w-3.5 h-3.5 shrink-0" />
                  <span>{BUSINESS.phoneDisplay} (WhatsApp)</span>
                </a>
                <a
                  href={BUSINESS.secondaryPhoneHref}
                  className="flex items-center gap-1.5 font-semibold text-[#101418] hover:text-[#8A6800]"
                >
                  <Phone className="w-3.5 h-3.5 shrink-0" />
                  <span>{BUSINESS.secondaryPhoneDisplay}</span>
                </a>
              </div>
              <a
                href={resolved.googleMapsURI}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 font-bold text-[#8A6800] hover:underline pt-1"
              >
                <span>Open in Google Maps</span>
                <ExternalLink className="w-3 h-3" />
              </a>
            </div>
          </InfoWindow>
        )}
      </GoogleMap>
    </div>
  );
}

export function LocationMap() {
  const apiKey = import.meta.env.VITE_GOOGLE_MAPS_API_KEY as string | undefined;

  if (!apiKey) {
    return (
      <div className="h-[300px] sm:h-[360px] w-full flex flex-col items-center justify-center bg-[#F6F8FA] border border-slate-200 rounded-md text-center px-5">
        <MapPin className="w-8 h-8 text-[#8A6800] mb-3" />
        <p className="text-base font-bold text-[#101418]">{BUSINESS.name}</p>
        <p className="mt-1 text-sm text-[#475569]">{BUSINESS.fullAddress}</p>
        <a
          href={BUSINESS.googleMapsQueryUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-5 w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded bg-[#FFD21F] hover:bg-[#EAC014] text-[#101418] font-bold text-sm px-5 py-3 min-h-[44px] transition-colors"
        >
          <span>Open 156 Mill St S in Google Maps</span>
          <ExternalLink className="w-4 h-4 shrink-0" />
        </a>
      </div>
    );
  }

  return (
    <APIProvider
      apiKey={apiKey}
      libraries={['marker', 'places']}
      language="en"
      region="CA"
    >
      <MillStreetMapCanvas />
    </APIProvider>
  );
}

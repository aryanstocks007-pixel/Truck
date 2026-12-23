declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
  }
}

let gaInitialized = false;

export function initAnalytics(): void {
  if (gaInitialized) return;
  const measurementId = (import.meta.env.VITE_GA_MEASUREMENT_ID as string | undefined)?.trim();
  if (!measurementId || !/^G-[A-Z0-9]+$/i.test(measurementId)) {
    return;
  }
  gaInitialized = true;
  window.dataLayer = window.dataLayer || [];
  window.gtag = function gtag(...args: unknown[]) {
    window.dataLayer?.push(args);
  };
  window.gtag('js', new Date());
  window.gtag('config', measurementId);

  const script = document.createElement('script');
  script.async = true;
  script.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(measurementId)}`;
  document.head.appendChild(script);
}

export type ConversionEventName =
  | 'phone_number_click'
  | 'emergency_enquiry_submit'
  | 'scheduled_maintenance_submit'
  | 'fleet_enquiry_submit'
  | 'contact_form_submit'
  | 'review_submitted';

export function trackConversionEvent(
  event: ConversionEventName,
  label: string,
  category = 'conversion'
): void {
  try {
    if (typeof window.gtag === 'function') {
      window.gtag('event', event, {
        event_category: category,
        event_label: label,
      });
    }
    const payload = JSON.stringify({
      event,
      category,
      label,
      path: window.location.pathname,
    });
    if (navigator.sendBeacon) {
      const blob = new Blob([payload], { type: 'application/json' });
      navigator.sendBeacon('/api/analytics/event', blob);
    } else {
      fetch('/api/analytics/event', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: payload,
        keepalive: true,
      }).catch(() => {});
    }
  } catch {
    // Non-blocking analytics failure
  }
}

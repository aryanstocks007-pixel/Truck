import { useEffect, useState } from 'react';
import { BrowserRouter, HashRouter, Routes, Route, useLocation, Link } from 'react-router-dom';
import { initAnalytics } from './lib/analytics';
import { BUSINESS } from './data/business';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { HomePage } from './pages/HomePage';
import { AboutPage } from './pages/AboutPage';
import { ServicesPage } from './pages/ServicesPage';
import { ServiceDetailPage } from './pages/ServiceDetailPage';
import { EmergencyRepairPage } from './pages/EmergencyRepairPage';
import { ScheduledMaintenancePage } from './pages/ScheduledMaintenancePage';
import { FleetMaintenancePage } from './pages/FleetMaintenancePage';
import { ServiceAreasPage } from './pages/ServiceAreasPage';
import { LocationDetailPage } from './pages/LocationDetailPage';
import { FaqPage } from './pages/FaqPage';
import { ReviewsPage } from './pages/ReviewsPage';
import { ContactPage } from './pages/ContactPage';
import { DiagnosticsHubPage } from './pages/DiagnosticsHubPage';
import { DispatchPortalPage } from './pages/DispatchPortalPage';
import { LegalPage } from './pages/LegalPage';

function ScrollToTop() {
  const { pathname, hash } = useLocation();
  useEffect(() => {
    if (hash) {
      const target = document.getElementById(hash.slice(1));
      if (target) {
        target.scrollIntoView({ behavior: 'smooth' });
        return;
      }
    }
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [pathname, hash]);
  return null;
}

function NotFoundPage() {
  return (
    <section className="py-24 bg-white">
      <div className="max-w-xl mx-auto px-4 text-center space-y-5">
        <p className="font-mono text-xs font-semibold text-[#8A6800]">404</p>
        <h1 className="font-display text-4xl sm:text-5xl font-bold text-[#101418]">
          PAGE NOT FOUND.
        </h1>
        <p className="text-sm sm:text-base text-[#475569]">
          The page you are looking for could not be found. Return to the homepage or call our 24/7 Brampton mobile truck repair lines directly.
        </p>
        <div className="grid grid-cols-1 sm:flex sm:flex-wrap justify-center gap-3 pt-2">
          <Link
            to="/"
            className="w-full sm:w-auto inline-flex items-center justify-center px-5 py-3 min-h-[44px] rounded bg-[#FFD21F] hover:bg-[#EAC014] text-[#101418] font-bold text-sm transition-colors"
          >
            Back to Homepage
          </Link>
          <a
            href={BUSINESS.whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full sm:w-auto inline-flex items-center justify-center px-5 py-3 min-h-[44px] rounded border border-slate-300 hover:border-[#101418] text-[#101418] font-semibold text-sm tabular-nums transition-colors"
          >
            WhatsApp {BUSINESS.phoneDisplay}
          </a>
          <a
            href={BUSINESS.secondaryPhoneHref}
            className="w-full sm:w-auto inline-flex items-center justify-center px-5 py-3 min-h-[44px] rounded border border-slate-300 hover:border-[#101418] text-[#101418] font-semibold text-sm tabular-nums transition-colors"
          >
            Call {BUSINESS.secondaryPhoneDisplay}
          </a>
        </div>
      </div>
    </section>
  );
}

export default function App() {
  const [quotaExceeded, setQuotaExceeded] = useState(false);

  useEffect(() => {
    initAnalytics();
  }, []);

  useEffect(() => {
    const onQuotaExceeded = () => setQuotaExceeded(true);
    window.addEventListener('gmp-quota-exceeded', onQuotaExceeded);
    return () => window.removeEventListener('gmp-quota-exceeded', onQuotaExceeded);
  }, []);

  const isFileProtocol = typeof window !== 'undefined' && window.location.protocol === 'file:';
  const Router = isFileProtocol ? HashRouter : BrowserRouter;

  return (
    <Router>
      <ScrollToTop />
      <div className="min-h-screen flex flex-col bg-white text-[#101418]">
        {quotaExceeded && (
          <div
            role="alert"
            className="sticky top-0 z-50 bg-amber-100 border-b border-amber-300 text-amber-950 px-4 py-2.5 text-xs sm:text-sm"
          >
            <div className="max-w-[1440px] mx-auto flex items-center justify-between gap-4">
              <span>
                Google Maps Platform demo quota reached. Configure your own Google Maps API key to restore full map access.{' '}
                <a
                  href="https://developers.google.com/maps/ai/ai-studio?utm_campaign=gmp_mcp_codeassist_v1_aistudio#quota_exceeded_errors"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-bold underline"
                >
                  Resolve quota errors
                </a>
              </span>
              <button
                type="button"
                onClick={() => setQuotaExceeded(false)}
                aria-label="Dismiss Google Maps quota notice"
                className="font-bold px-2 py-0.5 rounded hover:bg-amber-200 transition-colors shrink-0"
              >
                ×
              </button>
            </div>
          </div>
        )}
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:px-4 focus:py-2 focus:bg-[#FFD21F] focus:text-[#101418] focus:font-bold focus:rounded"
        >
          Skip to main content
        </a>
        <Header />
        <main id="main-content" className="flex-1">
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/about" element={<AboutPage />} />
            <Route path="/about/" element={<AboutPage />} />

            <Route path="/services" element={<ServicesPage />} />
            <Route path="/services/" element={<ServicesPage />} />
            <Route path="/services/:slug" element={<ServiceDetailPage />} />
            <Route path="/services/:slug/" element={<ServiceDetailPage />} />

            <Route path="/emergency-truck-repair-brampton" element={<EmergencyRepairPage />} />
            <Route path="/emergency-truck-repair-brampton/" element={<EmergencyRepairPage />} />

            <Route path="/scheduled-truck-maintenance" element={<ScheduledMaintenancePage />} />
            <Route path="/scheduled-truck-maintenance/" element={<ScheduledMaintenancePage />} />

            <Route path="/fleet-truck-maintenance" element={<FleetMaintenancePage />} />
            <Route path="/fleet-truck-maintenance/" element={<FleetMaintenancePage />} />

            <Route path="/service-areas" element={<ServiceAreasPage />} />
            <Route path="/service-areas/" element={<ServiceAreasPage />} />

            <Route
              path="/mobile-truck-repair-brampton"
              element={<LocationDetailPage slug="mobile-truck-repair-brampton" />}
            />
            <Route
              path="/mobile-truck-repair-brampton/"
              element={<LocationDetailPage slug="mobile-truck-repair-brampton" />}
            />
            <Route
              path="/mobile-truck-repair-mississauga"
              element={<LocationDetailPage slug="mobile-truck-repair-mississauga" />}
            />
            <Route
              path="/mobile-truck-repair-mississauga/"
              element={<LocationDetailPage slug="mobile-truck-repair-mississauga" />}
            />
            <Route
              path="/mobile-truck-repair-toronto"
              element={<LocationDetailPage slug="mobile-truck-repair-toronto" />}
            />
            <Route
              path="/mobile-truck-repair-toronto/"
              element={<LocationDetailPage slug="mobile-truck-repair-toronto" />}
            />
            <Route
              path="/mobile-truck-repair-vaughan"
              element={<LocationDetailPage slug="mobile-truck-repair-vaughan" />}
            />
            <Route
              path="/mobile-truck-repair-vaughan/"
              element={<LocationDetailPage slug="mobile-truck-repair-vaughan" />}
            />
            <Route
              path="/mobile-truck-repair-milton"
              element={<LocationDetailPage slug="mobile-truck-repair-milton" />}
            />
            <Route
              path="/mobile-truck-repair-milton/"
              element={<LocationDetailPage slug="mobile-truck-repair-milton" />}
            />
            <Route
              path="/mobile-truck-repair-caledon"
              element={<LocationDetailPage slug="mobile-truck-repair-caledon" />}
            />
            <Route
              path="/mobile-truck-repair-caledon/"
              element={<LocationDetailPage slug="mobile-truck-repair-caledon" />}
            />

            <Route path="/faq" element={<FaqPage />} />
            <Route path="/faq/" element={<FaqPage />} />

            <Route path="/reviews" element={<ReviewsPage />} />
            <Route path="/reviews/" element={<ReviewsPage />} />

            <Route path="/contact" element={<ContactPage />} />
            <Route path="/contact/" element={<ContactPage />} />

            <Route path="/diagnostics" element={<DiagnosticsHubPage />} />
            <Route path="/diagnostics/" element={<DiagnosticsHubPage />} />

            <Route path="/dispatch" element={<DispatchPortalPage />} />
            <Route path="/dispatch/" element={<DispatchPortalPage />} />

            <Route path="/privacy-policy" element={<LegalPage mode="privacy" />} />
            <Route path="/privacy-policy/" element={<LegalPage mode="privacy" />} />

            <Route path="/terms-and-conditions" element={<LegalPage mode="terms" />} />
            <Route path="/terms-and-conditions/" element={<LegalPage mode="terms" />} />

            <Route path="*" element={<NotFoundPage />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </Router>
  );
}

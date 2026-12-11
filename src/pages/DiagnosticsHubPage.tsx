import { useState, type FormEvent } from 'react';
import { Link } from 'react-router-dom';
import {
  Cpu,
  Globe,
  Image as ImageIcon,
  Phone,
  MessageCircle,
  AlertCircle,
  ExternalLink,
  Download,
  Loader2,
  ShieldAlert,
} from 'lucide-react';
import { BUSINESS } from '../data/business';
import { usePageSeo } from '../lib/seo';
import { trackConversionEvent } from '../lib/analytics';
import { Breadcrumbs } from '../components/Breadcrumbs';

type ToolTab = 'diagnose' | 'search' | 'visual';
type ImageResolution = '1K' | '2K' | '4K';
type AspectOption = '16:9' | '4:3' | '1:1';

const PRESET_SEARCHES = [
  'Ontario MTO daily commercial truck inspection requirements Schedule 1',
  'Highway 410 and Highway 401 Brampton commercial truck route advisories',
  'Heavy-duty diesel DPF regeneration and cold weather SCR DEF tips Canada',
];

export function DiagnosticsHubPage() {
  const breadcrumbs = [
    { name: 'Home', path: '/' },
    { name: 'Pre-Dispatch Tools', path: '/diagnostics/' },
  ];

  usePageSeo({
    title: 'Pre-Dispatch Diagnostics & Corridor Lookup | SRSS Truck and Trailer INC',
    description:
      'Prepare complex heavy-duty diesel fault checklists, search up-to-date Ontario commercial trucking regulations, or generate high-resolution fleet visuals.',
    canonicalPath: '/diagnostics/',
    breadcrumbs,
  });

  const [activeTab, setActiveTab] = useState<ToolTab>('diagnose');

  // Tab 1: Complex Fault Advisor (gemini-4-carbon, ThinkingLevel.HIGH)
  const [truckInfo, setTruckInfo] = useState('');
  const [faultCodes, setFaultCodes] = useState('');
  const [symptoms, setSymptoms] = useState('');
  const [diagLoading, setDiagLoading] = useState(false);
  const [diagError, setDiagError] = useState<string | null>(null);
  const [diagResult, setDiagResult] = useState<string | null>(null);

  // Tab 2: Live Google Search Corridor & Compliance (gemini-4-hydrogen + googleSearch)
  const [searchQuery, setSearchQuery] = useState('');
  const [searchLoading, setSearchLoading] = useState(false);
  const [searchError, setSearchError] = useState<string | null>(null);
  const [searchAnswer, setSearchAnswer] = useState<string | null>(null);
  const [searchSources, setSearchSources] = useState<Array<{ title: string; uri: string }>>([]);

  // Tab 3: High-Resolution Fleet Visual Studio (gemini-nano-banana-3, 1K / 2K / 4K)
  const [visualPrompt, setVisualPrompt] = useState('');
  const [imageSize, setImageSize] = useState<ImageResolution>('2K');
  const [aspectRatio, setAspectRatio] = useState<AspectOption>('16:9');
  const [visualLoading, setVisualLoading] = useState(false);
  const [visualError, setVisualError] = useState<string | null>(null);
  const [visualUrl, setVisualUrl] = useState<string | null>(null);
  const [visualCaption, setVisualCaption] = useState('');

  const handleDiagnose = async (e: FormEvent) => {
    e.preventDefault();
    setDiagError(null);
    setDiagLoading(true);
    try {
      const res = await fetch('/api/ai/diagnose', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ truckInfo, faultCodes, symptoms }),
      });
      const data = (await res.json()) as { analysis?: string; error?: string };
      if (!res.ok) {
        setDiagError(data.error || 'Unable to generate diagnostic briefing.');
        return;
      }
      setDiagResult(data.analysis || '');
    } catch {
      setDiagError('Network error while connecting to the diagnostic service.');
    } finally {
      setDiagLoading(false);
    }
  };

  const runSearch = async (queryText: string) => {
    setSearchError(null);
    setSearchLoading(true);
    try {
      const res = await fetch('/api/ai/search', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ query: queryText }),
      });
      const data = (await res.json()) as {
        answer?: string;
        sources?: Array<{ title: string; uri: string }>;
        error?: string;
      };
      if (!res.ok) {
        setSearchError(data.error || 'Unable to complete live search.');
        return;
      }
      setSearchAnswer(data.answer || '');
      setSearchSources(Array.isArray(data.sources) ? data.sources : []);
    } catch {
      setSearchError('Network error while performing live search.');
    } finally {
      setSearchLoading(false);
    }
  };

  const handleSearchSubmit = (e: FormEvent) => {
    e.preventDefault();
    void runSearch(searchQuery);
  };

  const handleGenerateVisual = async (e: FormEvent) => {
    e.preventDefault();
    setVisualError(null);
    setVisualLoading(true);
    try {
      const res = await fetch('/api/ai/generate-visual', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ prompt: visualPrompt, imageSize, aspectRatio }),
      });
      const data = (await res.json()) as {
        imageUrl?: string;
        caption?: string;
        error?: string;
      };
      if (!res.ok) {
        setVisualError(data.error || 'Unable to generate visual.');
        return;
      }
      setVisualUrl(data.imageUrl || null);
      setVisualCaption(data.caption || '');
    } catch {
      setVisualError('Network error while generating image.');
    } finally {
      setVisualLoading(false);
    }
  };

  return (
    <div>
      <section className="py-12 lg:py-16 bg-white border-b border-slate-200">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          <Breadcrumbs items={breadcrumbs} />
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="max-w-3xl space-y-3">
              <p className="text-xs font-bold tracking-wider text-[#8A6800]">
                Driver &amp; Fleet Manager Toolkit · {BUSINESS.name}
              </p>
              <h1 className="font-display text-4xl sm:text-5xl font-bold text-[#101418] leading-[1.05]">
                PRE-DISPATCH DIAGNOSTICS &amp; CORRIDOR HUB.
              </h1>
              <p className="text-sm sm:text-base text-[#475569] leading-relaxed">
                Prepare complex diesel fault notes before calling our mobile technicians, verify current Ontario commercial trucking guidance with live web search, or generate high-resolution fleet photography.
              </p>
            </div>
            <div className="w-full lg:w-auto grid grid-cols-1 sm:flex sm:flex-wrap items-center gap-2.5 shrink-0">
              <a
                href={BUSINESS.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => trackConversionEvent('phone_number_click', 'diagnostics_whatsapp')}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-3.5 min-h-[48px] rounded bg-[#FFD21F] hover:bg-[#EAC014] text-[#101418] font-bold text-sm tabular-nums whitespace-nowrap"
              >
                <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>WHATSAPP · {BUSINESS.phoneShort}</span>
              </a>
              <a
                href={BUSINESS.secondaryPhoneHref}
                onClick={() => trackConversionEvent('phone_number_click', 'diagnostics_call_2')}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-3.5 min-h-[48px] rounded bg-[#FFD21F] hover:bg-[#EAC014] text-[#101418] font-bold text-sm tabular-nums whitespace-nowrap"
              >
                <Phone className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>CALL · {BUSINESS.secondaryPhoneShort}</span>
              </a>
            </div>
          </div>

          <div
            role="tablist"
            aria-label="Pre-dispatch tools"
            className="w-full sm:w-fit flex flex-nowrap sm:flex-wrap items-center gap-2 p-1.5 bg-[#F6F8FA] border border-slate-200 rounded overflow-x-auto no-scrollbar"
          >
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'diagnose'}
              onClick={() => setActiveTab('diagnose')}
              className={`inline-flex items-center gap-2 px-4 py-2.5 min-h-[44px] text-xs sm:text-sm font-bold rounded transition-colors whitespace-nowrap shrink-0 ${
                activeTab === 'diagnose'
                  ? 'bg-[#FFD21F] text-[#101418]'
                  : 'text-[#475569] hover:text-[#101418]'
              }`}
            >
              <Cpu className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>Deep Fault Advisor</span>
            </button>

            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'search'}
              onClick={() => setActiveTab('search')}
              className={`inline-flex items-center gap-2 px-4 py-2.5 min-h-[44px] text-xs sm:text-sm font-bold rounded transition-colors whitespace-nowrap shrink-0 ${
                activeTab === 'search'
                  ? 'bg-[#FFD21F] text-[#101418]'
                  : 'text-[#475569] hover:text-[#101418]'
              }`}
            >
              <Globe className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>Ontario Corridor Search</span>
            </button>

            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'visual'}
              onClick={() => setActiveTab('visual')}
              className={`inline-flex items-center gap-2 px-4 py-2.5 min-h-[44px] text-xs sm:text-sm font-bold rounded transition-colors whitespace-nowrap shrink-0 ${
                activeTab === 'visual'
                  ? 'bg-[#FFD21F] text-[#101418]'
                  : 'text-[#475569] hover:text-[#101418]'
              }`}
            >
              <ImageIcon className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>Fleet Visual Studio</span>
            </button>
          </div>
        </div>
      </section>

      <section className="py-12 lg:py-16 bg-[#F6F8FA]">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8">
          {/* TAB 1: HIGH-THINKING FAULT ADVISOR */}
          {activeTab === 'diagnose' && (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
              <div className="lg:col-span-5">
                <form
                  onSubmit={handleDiagnose}
                  className="p-5 sm:p-8 rounded bg-white border border-slate-200 space-y-5"
                >
                  <div className="space-y-1.5">
                    <h2 className="font-display text-3xl font-bold text-[#101418]">
                      COMPLEX DIESEL FAULT TRIAGE
                    </h2>
                    <p className="text-xs sm:text-sm text-[#475569]">
                      Uses high-depth reasoning to organise multi-system symptoms, DPF/SCR faults, or air/electrical issues into a clear pre-dispatch checklist.
                    </p>
                  </div>

                  <div className="space-y-1.5">
                    <label htmlFor="diag-truck" className="block text-xs font-semibold text-[#101418]">
                      Truck / Engine / Trailer Details
                    </label>
                    <input
                      id="diag-truck"
                      type="text"
                      value={truckInfo}
                      onChange={(e) => setTruckInfo(e.target.value)}
                      placeholder="e.g., 2020 Freightliner Cascadia DD15, 53' Dry Van"
                      className="w-full px-3.5 py-3 min-h-[44px] rounded bg-[#F6F8FA] border border-slate-300 text-base sm:text-sm text-[#101418] placeholder:text-[#64748B] focus:border-[#FFD21F] focus:bg-white focus:outline-none"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label htmlFor="diag-codes" className="block text-xs font-semibold text-[#101418]">
                      Fault Codes or Dash Warnings (Optional)
                    </label>
                    <input
                      id="diag-codes"
                      type="text"
                      value={faultCodes}
                      onChange={(e) => setFaultCodes(e.target.value)}
                      placeholder="e.g., SPN 5246 FMI 0, Check Engine, DEF Lamp Flashing"
                      className="w-full px-3.5 py-3 min-h-[44px] rounded bg-[#F6F8FA] border border-slate-300 text-base sm:text-sm text-[#101418] placeholder:text-[#64748B] focus:border-[#FFD21F] focus:bg-white focus:outline-none"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label htmlFor="diag-symptoms" className="block text-xs font-semibold text-[#101418]">
                      Detailed Symptoms *
                    </label>
                    <textarea
                      id="diag-symptoms"
                      rows={5}
                      required
                      value={symptoms}
                      onChange={(e) => setSymptoms(e.target.value)}
                      placeholder="Describe power loss, derate warnings, air tank pressure behaviour, starting issues, noises, or temperature conditions..."
                      className="w-full px-3.5 py-3 rounded bg-[#F6F8FA] border border-slate-300 text-base sm:text-sm text-[#101418] placeholder:text-[#64748B] focus:border-[#FFD21F] focus:bg-white focus:outline-none"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={diagLoading}
                    className="w-full inline-flex items-center justify-center gap-2 px-5 py-3.5 min-h-[48px] rounded bg-[#FFD21F] hover:bg-[#EAC014] disabled:opacity-60 text-[#101418] font-bold text-sm"
                  >
                    {diagLoading ? (
                      <>
                        <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />
                        <span>ANALYSING SYMPTOMS...</span>
                      </>
                    ) : (
                      <span>RUN PRE-DISPATCH ANALYSIS</span>
                    )}
                  </button>
                </form>
              </div>

              <div className="lg:col-span-7 space-y-5">
                <div className="p-4 rounded bg-[#FFFBEB] border border-[#FDE047] flex items-start gap-3 text-xs sm:text-sm text-[#101418]">
                  <ShieldAlert className="w-5 h-5 text-[#8A6800] shrink-0 mt-0.5" aria-hidden="true" />
                  <span>
                    Informational pre-dispatch guidance only. Physical inspection by a qualified technician is always required. In an active roadside hazard, prioritise personal safety and call 911.
                  </span>
                </div>

                {diagError && (
                  <div
                    role="alert"
                    className="p-5 rounded bg-red-50 border border-red-200 text-sm text-red-900 flex items-start gap-3"
                  >
                    <AlertCircle className="w-5 h-5 text-red-600 shrink-0 mt-0.5" aria-hidden="true" />
                    <span>{diagError}</span>
                  </div>
                )}

                {diagResult ? (
                  <div className="p-6 sm:p-8 rounded bg-white border border-slate-200 space-y-5">
                    <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 pb-4">
                      <h3 className="font-display text-2xl font-bold text-[#101418]">
                        PRE-DISPATCH ASSESSMENT BRIEF
                      </h3>
                      <Link
                        to="/emergency-truck-repair-brampton/"
                        className="text-xs font-bold text-[#8A6800] hover:underline"
                      >
                        Submit Emergency Request →
                      </Link>
                    </div>
                    <div className="whitespace-pre-wrap text-sm sm:text-base text-[#334155] leading-relaxed">
                      {diagResult}
                    </div>
                  </div>
                ) : (
                  <div className="p-8 rounded bg-white border border-slate-200 text-sm text-[#475569] space-y-3">
                    <p className="text-[#101418] font-bold">
                      Ready to prepare your technician briefing
                    </p>
                    <p className="leading-relaxed">
                      Enter your truck details, active dashboard fault messages, and observed symptoms on the left to generate a structured safety check and diagnostic checklist you can share when calling {BUSINESS.phoneDisplay} or {BUSINESS.secondaryPhoneDisplay}.
                    </p>
                  </div>
                )}
              </div>
            </div>
          )}

          {/* TAB 2: GOOGLE SEARCH GROUNDING */}
          {activeTab === 'search' && (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
              <div className="lg:col-span-5 space-y-5">
                <form
                  onSubmit={handleSearchSubmit}
                  className="p-5 sm:p-8 rounded bg-white border border-slate-200 space-y-5"
                >
                  <div className="space-y-1.5">
                    <h2 className="font-display text-3xl font-bold text-[#101418]">
                      ONTARIO CORRIDOR &amp; COMPLIANCE SEARCH
                    </h2>
                    <p className="text-xs sm:text-sm text-[#475569]">
                      Grounded with live Google Search for up-to-date Ontario MTO commercial rules, GTA highway advisories, and diesel service bulletins.
                    </p>
                  </div>

                  <div className="space-y-1.5">
                    <label htmlFor="search-input" className="block text-xs font-semibold text-[#101418]">
                      Search Query *
                    </label>
                    <textarea
                      id="search-input"
                      rows={3}
                      required
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      placeholder="Ask about Ontario MTO Schedule 1 brake defects, Highway 410 commercial notices, or DPF/SCR standards..."
                      className="w-full px-3.5 py-3 rounded bg-[#F6F8FA] border border-slate-300 text-base sm:text-sm text-[#101418] placeholder:text-[#64748B] focus:border-[#FFD21F] focus:bg-white focus:outline-none"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={searchLoading}
                    className="w-full inline-flex items-center justify-center gap-2 px-5 py-3.5 min-h-[48px] rounded bg-[#FFD21F] hover:bg-[#EAC014] disabled:opacity-60 text-[#101418] font-bold text-sm"
                  >
                    {searchLoading ? (
                      <>
                        <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />
                        <span>SEARCHING WEB SOURCES...</span>
                      </>
                    ) : (
                      <span>SEARCH WITH LIVE SOURCES</span>
                    )}
                  </button>

                  <div className="pt-3 border-t border-slate-200 space-y-2">
                    <p className="text-xs font-semibold text-[#475569]">Quick Ontario Lookups</p>
                    <div className="space-y-2">
                      {PRESET_SEARCHES.map((preset) => (
                        <button
                          key={preset}
                          type="button"
                          onClick={() => {
                            setSearchQuery(preset);
                            void runSearch(preset);
                          }}
                          className="w-full text-left p-3 rounded bg-[#F6F8FA] border border-slate-200 hover:border-[#FFD21F] text-xs text-[#101418] font-medium transition-colors"
                        >
                          {preset}
                        </button>
                      ))}
                    </div>
                  </div>
                </form>
              </div>

              <div className="lg:col-span-7 space-y-5">
                {searchError && (
                  <div
                    role="alert"
                    className="p-5 rounded bg-red-50 border border-red-200 text-sm text-red-900 flex items-start gap-3"
                  >
                    <AlertCircle className="w-5 h-5 text-red-600 shrink-0 mt-0.5" aria-hidden="true" />
                    <span>{searchError}</span>
                  </div>
                )}

                {searchAnswer ? (
                  <div className="p-6 sm:p-8 rounded bg-white border border-slate-200 space-y-6">
                    <h3 className="font-display text-2xl font-bold text-[#101418] border-b border-slate-200 pb-3">
                      SEARCH-GROUNDED SUMMARY
                    </h3>
                    <div className="whitespace-pre-wrap text-sm sm:text-base text-[#334155] leading-relaxed">
                      {searchAnswer}
                    </div>

                    {searchSources.length > 0 && (
                      <div className="pt-5 border-t border-slate-200 space-y-3">
                        <h4 className="text-xs font-bold tracking-wider text-[#8A6800]">
                          Verified Web Sources
                        </h4>
                        <ul className="space-y-2">
                          {searchSources.map((src) => (
                            <li key={src.uri}>
                              <a
                                href={src.uri}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-2 text-xs sm:text-sm text-[#101418] hover:text-[#8A6800] underline underline-offset-2"
                              >
                                <ExternalLink className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                                <span className="break-all">{src.title}</span>
                              </a>
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}
                  </div>
                ) : (
                  <div className="p-8 rounded bg-white border border-slate-200 text-sm text-[#475569] space-y-2">
                    <p className="text-[#101418] font-bold">Live Commercial Trucking Search</p>
                    <p className="leading-relaxed">
                      Enter a question or select a quick lookup to retrieve current web-grounded Ontario commercial vehicle guidance along with source links.
                    </p>
                  </div>
                )}
              </div>
            </div>
          )}

          {/* TAB 3: HIGH-RES FLEET VISUAL STUDIO (1K / 2K / 4K) */}
          {activeTab === 'visual' && (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
              <div className="lg:col-span-5">
                <form
                  onSubmit={handleGenerateVisual}
                  className="p-5 sm:p-8 rounded bg-white border border-slate-200 space-y-5"
                >
                  <div className="space-y-1.5">
                    <h2 className="font-display text-3xl font-bold text-[#101418]">
                      HIGH-RESOLUTION FLEET VISUAL STUDIO
                    </h2>
                    <p className="text-xs sm:text-sm text-[#475569]">
                      Generate bespoke commercial truck, trailer, or roadside service photography in selectable 1K, 2K, or 4K resolution for fleet handbooks and campaigns.
                    </p>
                  </div>

                  <div className="space-y-1.5">
                    <label htmlFor="visual-prompt" className="block text-xs font-semibold text-[#101418]">
                      Scene Description *
                    </label>
                    <textarea
                      id="visual-prompt"
                      rows={4}
                      required
                      value={visualPrompt}
                      onChange={(e) => setVisualPrompt(e.target.value)}
                      placeholder="e.g., Heavy-duty tandem axle semi tractor parked in a clean Brampton industrial yard at sunrise during a scheduled brake inspection"
                      className="w-full px-3.5 py-3 rounded bg-[#F6F8FA] border border-slate-300 text-base sm:text-sm text-[#101418] placeholder:text-[#64748B] focus:border-[#FFD21F] focus:bg-white focus:outline-none"
                    />
                  </div>

                  <div className="space-y-2">
                    <span className="block text-xs font-semibold text-[#101418]">
                      Output Resolution
                    </span>
                    <div className="grid grid-cols-3 gap-2">
                      {(['1K', '2K', '4K'] as ImageResolution[]).map((size) => (
                        <button
                          key={size}
                          type="button"
                          onClick={() => setImageSize(size)}
                          className={`py-2.5 min-h-[44px] rounded text-xs font-bold border transition-colors ${
                            imageSize === size
                              ? 'bg-[#FFD21F] text-[#101418] border-[#FFD21F]'
                              : 'bg-[#F6F8FA] text-[#475569] border-slate-300 hover:text-[#101418]'
                          }`}
                        >
                          {size}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="space-y-2">
                    <span className="block text-xs font-semibold text-[#101418]">
                      Aspect Ratio
                    </span>
                    <div className="grid grid-cols-3 gap-2">
                      {(['16:9', '4:3', '1:1'] as AspectOption[]).map((ratio) => (
                        <button
                          key={ratio}
                          type="button"
                          onClick={() => setAspectRatio(ratio)}
                          className={`py-2.5 min-h-[44px] rounded text-xs font-bold border transition-colors ${
                            aspectRatio === ratio
                              ? 'bg-[#FFD21F] text-[#101418] border-[#FFD21F]'
                              : 'bg-[#F6F8FA] text-[#475569] border-slate-300 hover:text-[#101418]'
                          }`}
                        >
                          {ratio}
                        </button>
                      ))}
                    </div>
                  </div>

                  <button
                    type="submit"
                    disabled={visualLoading}
                    className="w-full inline-flex items-center justify-center gap-2 px-5 py-3.5 min-h-[48px] rounded bg-[#FFD21F] hover:bg-[#EAC014] disabled:opacity-60 text-[#101418] font-bold text-sm"
                  >
                    {visualLoading ? (
                      <>
                        <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />
                        <span>GENERATING {imageSize} IMAGE...</span>
                      </>
                    ) : (
                      <span>GENERATE {imageSize} VISUAL</span>
                    )}
                  </button>
                </form>
              </div>

              <div className="lg:col-span-7 space-y-5">
                {visualError && (
                  <div
                    role="alert"
                    className="p-5 rounded bg-red-50 border border-red-200 text-sm text-red-900 flex items-start gap-3"
                  >
                    <AlertCircle className="w-5 h-5 text-red-600 shrink-0 mt-0.5" aria-hidden="true" />
                    <span>{visualError}</span>
                  </div>
                )}

                {visualUrl ? (
                  <div className="p-6 rounded bg-white border border-slate-200 space-y-4">
                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <span className="text-xs text-[#475569] font-medium">
                        Generated Output · {imageSize} · {aspectRatio}
                      </span>
                      <a
                        href={visualUrl}
                        download={`srss-fleet-visual-${imageSize}.png`}
                        className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded bg-[#FFD21F] hover:bg-[#EAC014] text-[#101418] text-xs font-bold"
                      >
                        <Download className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>Download Image</span>
                      </a>
                    </div>
                    <div className="rounded overflow-hidden border border-slate-200 bg-[#F6F8FA]">
                      <img
                        src={visualUrl}
                        alt={visualPrompt || 'Generated commercial fleet visual'}
                        className="w-full h-auto object-contain"
                      />
                    </div>
                    {visualCaption && (
                      <p className="text-xs text-[#475569] leading-relaxed">{visualCaption}</p>
                    )}
                  </div>
                ) : (
                  <div className="p-8 rounded bg-white border border-slate-200 text-sm text-[#475569] space-y-2">
                    <p className="text-[#101418] font-bold">Custom Fleet Photography Preview</p>
                    <p className="leading-relaxed">
                      Choose 1K, 2K, or 4K output resolution and describe a heavy-duty trucking or maintenance scene to generate a high-resolution image directly from our server.
                    </p>
                  </div>
                )}
              </div>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}

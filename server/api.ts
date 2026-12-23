import 'dotenv/config';
import crypto from 'node:crypto';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import express from 'express';
import { GoogleGenAI, ThinkingLevel } from '@google/genai';

const IS_SERVERLESS = Boolean(
  process.env.NETLIFY ||
  process.env.AWS_LAMBDA_FUNCTION_NAME ||
  process.env.LAMBDA_TASK_ROOT
);

const DATA_DIR = path.resolve(
  IS_SERVERLESS
    ? path.join(os.tmpdir(), 'srss-truck-trailer-data')
    : path.resolve(process.cwd(), 'data')
);
const ENQUIRIES_FILE = path.join(DATA_DIR, 'enquiries.json');
const ADMIN_FILE = path.join(DATA_DIR, 'admin.json');
const ANALYTICS_FILE = path.join(DATA_DIR, 'analytics.json');
const REVIEWS_FILE = path.join(DATA_DIR, 'reviews.json');

const SESSION_SECRET = process.env.SESSION_SECRET || crypto.randomBytes(32).toString('hex');

function ensureDataDir(): void {
  if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, { recursive: true });
  }
}

function assertInsideDataDir(targetPath: string): string {
  const resolved = path.resolve(targetPath);
  if (!resolved.startsWith(DATA_DIR + path.sep)) {
    throw new Error('Invalid storage path');
  }
  return resolved;
}

function readJsonFile<T>(filePath: string, fallback: T): T {
  try {
    const safePath = assertInsideDataDir(filePath);
    if (!fs.existsSync(safePath)) return fallback;
    const raw = fs.readFileSync(safePath, 'utf-8');
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

function writeJsonAtomic(filePath: string, data: unknown): void {
  ensureDataDir();
  const safePath = assertInsideDataDir(filePath);
  const tmpPath = `${safePath}.${process.pid}.${Date.now()}.tmp`;
  fs.writeFileSync(tmpPath, JSON.stringify(data, null, 2), 'utf-8');
  fs.renameSync(tmpPath, safePath);
}

export interface StoredEnquiry {
  id: string;
  referenceId: string;
  type: 'emergency' | 'maintenance' | 'fleet' | 'contact';
  status: 'new' | 'in_review' | 'scheduled' | 'completed';
  submittedAt: string;
  payload: Record<string, string | number | boolean | null>;
  hasPhoto: boolean;
  photoPreview: string | null;
}

interface AdminCredential {
  salt: string;
  hash: string;
  claimedAt: string;
}

interface AnalyticsEvent {
  event: string;
  category: string;
  label: string;
  path: string;
  timestamp: string;
}

export interface StoredReview {
  id: string;
  authorName: string;
  rating: 1 | 2 | 3 | 4 | 5;
  serviceUsed: string;
  comment: string;
  createdAt: string;
  source: 'submitted';
}

const VALID_TYPES = new Set(['emergency', 'maintenance', 'fleet', 'contact']);
const VALID_STATUSES = new Set(['new', 'in_review', 'scheduled', 'completed']);
const ALLOWED_REVIEW_SERVICES = new Set([
  'Heavy-Duty Truck Repair',
  'Mobile Diesel Engine Repair',
  'Trailer Repair',
  'DPF Repair and Regeneration',
  'SCR System Repair',
  'Truck Tire Service',
  'Battery Boosting and Replacement',
  'Brake and Drum Repair',
  'Truck Electrical Repair',
  'Air Leak and Air Suspension Repair',
  'Steering Component Repair',
  'General Truck Maintenance',
  'Tyre Puncture Repair',
  'General / Other',
]);

// Sliding window per-IP rate limiter
const rateBuckets = new Map<string, number[]>();
function checkRateLimit(ip: string, maxRequests: number, windowMs: number): boolean {
  const now = Date.now();
  const prev = rateBuckets.get(ip) ?? [];
  const fresh = prev.filter((ts) => now - ts < windowMs);
  if (fresh.length >= maxRequests) {
    rateBuckets.set(ip, fresh);
    return false;
  }
  fresh.push(now);
  rateBuckets.set(ip, fresh);
  return true;
}

function sanitizeText(val: unknown, maxLen: number): string {
  if (typeof val !== 'string') return '';
  return val.replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, '').trim().slice(0, maxLen);
}

function isValidPhone(phone: string): boolean {
  const digits = phone.replace(/\D/g, '');
  return digits.length >= 10 && digits.length <= 15;
}

function isValidEmail(email: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email);
}

function hashPasscode(passcode: string, salt: string): string {
  return crypto.scryptSync(passcode, salt, 64).toString('hex');
}

function safeEqual(a: string, b: string): boolean {
  const bufA = Buffer.from(a);
  const bufB = Buffer.from(b);
  if (bufA.length !== bufB.length) return false;
  return crypto.timingSafeEqual(bufA, bufB);
}

function signSessionToken(): string {
  const expiresAt = Date.now() + 8 * 60 * 60 * 1000;
  const nonce = crypto.randomBytes(12).toString('hex');
  const payload = `${expiresAt}.${nonce}`;
  const sig = crypto.createHmac('sha256', SESSION_SECRET).update(payload).digest('hex');
  return `${payload}.${sig}`;
}

function verifySessionToken(token: string | undefined): boolean {
  if (!token) return false;
  const parts = token.split('.');
  if (parts.length !== 3) return false;
  const [expStr, nonce, sig] = parts;
  const exp = Number(expStr);
  if (!Number.isFinite(exp) || Date.now() > exp) return false;
  const expectedSig = crypto
    .createHmac('sha256', SESSION_SECRET)
    .update(`${expStr}.${nonce}`)
    .digest('hex');
  return safeEqual(sig, expectedSig);
}

function getAiClient(): GoogleGenAI {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey || apiKey === 'MY_GEMINI_API_KEY') {
    const err = new Error(
      'Gemini API key is not configured. Configure GEMINI_API_KEY in your hosting environment variables to use AI tools.'
    );
    (err as Error & { statusCode?: number }).statusCode = 503;
    throw err;
  }
  return new GoogleGenAI({
    apiKey,
    httpOptions: {
      headers: {
        'User-Agent': 'aistudio-build',
      },
    },
  });
}

function formatGeminiError(err: unknown): { status: number; message: string } {
  const rawMessage = err instanceof Error ? err.message : String(err);
  const statusCode =
    (err as { status?: number; statusCode?: number })?.status ??
    (err as { statusCode?: number })?.statusCode;

  if (statusCode === 503 || rawMessage.includes('not configured')) {
    return { status: 503, message: rawMessage };
  }
  if (
    statusCode === 429 ||
    rawMessage.includes('RESOURCE_EXHAUSTED') ||
    rawMessage.includes('quota')
  ) {
    return {
      status: 429,
      message:
        'This advanced Gemini model requires a billing-enabled API key or has reached quota. Update your GEMINI_API_KEY configuration to continue.',
    };
  }
  if (
    statusCode === 403 ||
    (statusCode === 400 && (rawMessage.includes('API_KEY_INVALID') || rawMessage.includes('PERMISSION_DENIED')))
  ) {
    return {
      status: 403,
      message:
        'API key permission denied or invalid for this model. Verify your GEMINI_API_KEY configuration.',
    };
  }
  return {
    status: 502,
    message:
      'Unable to complete the request with the AI service right now. Please try again or call +1 438-225-4321 or +1 742-688-1287 directly.',
  };
}

export const SITEMAP_PATHS = [
  '/',
  '/about/',
  '/services/',
  '/services/heavy-duty-truck-repair/',
  '/services/mobile-diesel-engine-repair/',
  '/services/trailer-repair/',
  '/services/dpf-repair-and-regeneration/',
  '/services/scr-system-repair/',
  '/services/truck-tire-service/',
  '/services/battery-boosting-and-replacement/',
  '/services/brake-and-drum-repair/',
  '/services/truck-electrical-repair/',
  '/services/air-leak-and-air-suspension-repair/',
  '/services/steering-component-repair/',
  '/services/general-truck-maintenance/',
  '/services/tyre-puncture-repair/',
  '/emergency-truck-repair-brampton/',
  '/scheduled-truck-maintenance/',
  '/fleet-truck-maintenance/',
  '/service-areas/',
  '/mobile-truck-repair-brampton/',
  '/mobile-truck-repair-mississauga/',
  '/mobile-truck-repair-toronto/',
  '/mobile-truck-repair-vaughan/',
  '/mobile-truck-repair-milton/',
  '/mobile-truck-repair-caledon/',
  '/faq/',
  '/reviews/',
  '/contact/',
  '/diagnostics/',
  '/privacy-policy/',
  '/terms-and-conditions/',
];

function getBaseUrl(req: express.Request): string {
  const candidates = [process.env.APP_URL, process.env.URL, process.env.DEPLOY_PRIME_URL];
  for (const candidate of candidates) {
    if (candidate && candidate.startsWith('http') && !candidate.includes('MY_APP_URL')) {
      return candidate.replace(/\/+$/, '');
    }
  }
  const proto = req.headers['x-forwarded-proto'] || req.protocol || 'https';
  const host = req.headers['x-forwarded-host'] || req.headers.host || 'localhost:3000';
  return `${proto}://${host}`;
}

export function createApiApp(): express.Express {
  const app = express();
  app.set('trust proxy', 1);
  app.use(express.json({ limit: '4mb' }));

  // Normalize Netlify Function prefix when invoked directly via /.netlify/functions/api/*
  app.use((req, _res, next) => {
    if (req.url.startsWith('/.netlify/functions/api')) {
      req.url = req.url.slice('/.netlify/functions/api'.length) || '/';
    }
    next();
  });

  // SEO: robots.txt
  app.get('/robots.txt', (req, res) => {
    const baseUrl = getBaseUrl(req);
    res.type('text/plain').send(
      [
        'User-agent: *',
        'Allow: /',
        'Disallow: /api/',
        'Disallow: /dispatch/',
        `Sitemap: ${baseUrl}/sitemap.xml`,
      ].join('\n')
    );
  });

  // SEO: XML Sitemap
  app.get('/sitemap.xml', (req, res) => {
    const baseUrl = getBaseUrl(req);
    const today = new Date().toISOString().split('T')[0];
    const entries = SITEMAP_PATHS.map((routePath) => {
      const priority =
        routePath === '/'
          ? '1.0'
          : routePath.includes('emergency') || routePath.includes('scheduled') || routePath.includes('fleet')
            ? '0.9'
            : routePath.startsWith('/mobile-truck-repair-') || routePath.startsWith('/services/')
              ? '0.8'
              : '0.7';
      return [
        '  <url>',
        `    <loc>${baseUrl}${routePath}</loc>`,
        `    <lastmod>${today}</lastmod>`,
        '    <changefreq>weekly</changefreq>',
        `    <priority>${priority}</priority>`,
        '  </url>',
      ].join('\n');
    }).join('\n');

    const xml = [
      '<?xml version="1.0" encoding="UTF-8"?>',
      '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
      entries,
      '</urlset>',
    ].join('\n');
    res.type('application/xml').send(xml);
  });

  // Public Enquiry Submission API (Emergency, Maintenance, Fleet, Contact)
  app.post('/api/enquiries', (req, res) => {
    const ip = req.ip || req.socket?.remoteAddress || 'unknown';
    if (!checkRateLimit(`enquiry:${ip}`, 8, 15 * 60 * 1000)) {
      res.status(429).json({
        error:
          'Too many submissions received recently. For immediate roadside help, please call +1 438-225-4321 or +1 742-688-1287 directly.',
      });
      return;
    }

    const body = req.body as Record<string, unknown>;
    if (!body || typeof body !== 'object') {
      res.status(400).json({ error: 'Invalid request payload.' });
      return;
    }

    // Spam protection: honeypot field
    if (typeof body.companyWebsite === 'string' && body.companyWebsite.trim().length > 0) {
      res.status(400).json({ error: 'Unable to process submission.' });
      return;
    }

    // Spam protection: minimum human interaction time (1.2 seconds)
    const loadedAt = Number(body.formLoadedAt);
    if (!Number.isFinite(loadedAt) || Date.now() - loadedAt < 1200) {
      res.status(400).json({
        error: 'Please review your details and submit again.',
      });
      return;
    }

    const type = sanitizeText(body.type, 24);
    if (!VALID_TYPES.has(type)) {
      res.status(400).json({ error: 'Unsupported enquiry type.' });
      return;
    }

    const name = sanitizeText(body.fullName || body.contactPerson || body.name, 120);
    const phone = sanitizeText(body.phone, 40);
    const email = sanitizeText(body.email, 160);

    if (name.length < 2) {
      res.status(400).json({ error: 'Please provide your full name (at least 2 characters).' });
      return;
    }
    if (!isValidPhone(phone)) {
      res.status(400).json({ error: 'Please provide a valid 10-digit telephone number.' });
      return;
    }
    if ((type === 'fleet' || email.length > 0) && !isValidEmail(email)) {
      res.status(400).json({ error: 'Please provide a valid email address.' });
      return;
    }

    let photoPreview: string | null = null;
    if (typeof body.photoDataUrl === 'string' && body.photoDataUrl.length > 0) {
      const match = /^data:image\/(jpeg|jpg|png|webp);base64,([A-Za-z0-9+/=]+)$/.exec(body.photoDataUrl);
      if (!match) {
        res.status(400).json({ error: 'Uploaded photo must be a valid JPG, PNG, or WebP image.' });
        return;
      }
      const estimatedBytes = Math.floor((match[2].length * 3) / 4);
      if (estimatedBytes > 2.5 * 1024 * 1024) {
        res.status(400).json({ error: 'Uploaded photo must be 2.5 MB or smaller.' });
        return;
      }
      photoPreview = body.photoDataUrl;
    }

    const cleanPayload: Record<string, string | number | boolean | null> = {
      name,
      phone,
      email: email || null,
    };

    if (type === 'emergency') {
      const location = sanitizeText(body.location, 240);
      const problemDescription = sanitizeText(body.problemDescription, 2000);
      if (location.length < 3) {
        res.status(400).json({ error: 'Please enter the current truck location or highway exit.' });
        return;
      }
      if (problemDescription.length < 5) {
        res.status(400).json({ error: 'Please describe the breakdown or mechanical issue.' });
        return;
      }
      cleanPayload.location = location;
      cleanPayload.truckManufacturer = sanitizeText(body.truckManufacturer, 80);
      cleanPayload.truckModel = sanitizeText(body.truckModel, 80);
      cleanPayload.trailerType = sanitizeText(body.trailerType, 80);
      cleanPayload.problemDescription = problemDescription;
      cleanPayload.urgency = sanitizeText(body.urgency, 60) || 'Immediate Breakdown';
    } else if (type === 'maintenance') {
      const location = sanitizeText(body.location, 240);
      const serviceRequired = sanitizeText(body.serviceRequired, 140);
      if (location.length < 3) {
        res.status(400).json({ error: 'Please specify the yard or site location.' });
        return;
      }
      cleanPayload.location = location;
      cleanPayload.serviceRequired = serviceRequired || 'Scheduled Mobile Maintenance';
      cleanPayload.vehicleDetails = sanitizeText(body.vehicleDetails, 240);
      cleanPayload.preferredDate = sanitizeText(body.preferredDate, 40);
      cleanPayload.preferredTime = sanitizeText(body.preferredTime, 40);
      cleanPayload.notes = sanitizeText(body.notes, 2000);
    } else if (type === 'fleet') {
      const companyName = sanitizeText(body.companyName, 140);
      const maintenanceRequirements = sanitizeText(body.maintenanceRequirements, 2000);
      if (companyName.length < 2) {
        res.status(400).json({ error: 'Please provide your company name.' });
        return;
      }
      if (maintenanceRequirements.length < 5) {
        res.status(400).json({ error: 'Please outline your fleet maintenance requirements.' });
        return;
      }
      cleanPayload.companyName = companyName;
      cleanPayload.truckCount = sanitizeText(String(body.truckCount ?? ''), 20);
      cleanPayload.trailerCount = sanitizeText(String(body.trailerCount ?? ''), 20);
      cleanPayload.vehicleTypes = sanitizeText(body.vehicleTypes, 240);
      cleanPayload.maintenanceRequirements = maintenanceRequirements;
      cleanPayload.preferredSchedule = sanitizeText(body.preferredSchedule, 120);
      cleanPayload.additionalInfo = sanitizeText(body.additionalInfo, 2000);
    } else {
      const message = sanitizeText(body.message, 2000);
      if (message.length < 5) {
        res.status(400).json({ error: 'Please include a brief message describing your request.' });
        return;
      }
      cleanPayload.serviceRequired = sanitizeText(body.serviceRequired, 140);
      cleanPayload.location = sanitizeText(body.location, 240);
      cleanPayload.vehicleDetails = sanitizeText(body.vehicleDetails, 240);
      cleanPayload.preferredDateTime = sanitizeText(body.preferredDateTime, 80);
      cleanPayload.message = message;
    }

    const now = new Date();
    const dateStamp = now.toISOString().slice(0, 10).replace(/-/g, '');
    const code = crypto.randomBytes(2).toString('hex').toUpperCase();
    const record: StoredEnquiry = {
      id: crypto.randomUUID(),
      referenceId: `SRSS-${dateStamp}-${code}`,
      type: type as StoredEnquiry['type'],
      status: 'new',
      submittedAt: now.toISOString(),
      payload: cleanPayload,
      hasPhoto: Boolean(photoPreview),
      photoPreview,
    };

    const existing = readJsonFile<StoredEnquiry[]>(ENQUIRIES_FILE, []);
    existing.unshift(record);
    writeJsonAtomic(ENQUIRIES_FILE, existing.slice(0, 500));

    res.status(201).json({
      ok: true,
      referenceId: record.referenceId,
      submittedAt: record.submittedAt,
      type: record.type,
    });
  });

  // Analytics conversion event logging endpoint
  app.post('/api/analytics/event', (req, res) => {
    const ip = req.ip || 'unknown';
    if (!checkRateLimit(`analytics:${ip}`, 60, 60 * 1000)) {
      res.status(204).end();
      return;
    }
    const body = req.body as Record<string, unknown>;
    const event = sanitizeText(body?.event, 60);
    if (!event) {
      res.status(400).json({ error: 'Missing event name.' });
      return;
    }
    const entry: AnalyticsEvent = {
      event,
      category: sanitizeText(body?.category, 60),
      label: sanitizeText(body?.label, 120),
      path: sanitizeText(body?.path, 160),
      timestamp: new Date().toISOString(),
    };
    const events = readJsonFile<AnalyticsEvent[]>(ANALYTICS_FILE, []);
    events.unshift(entry);
    writeJsonAtomic(ANALYTICS_FILE, events.slice(0, 1000));
    res.status(204).end();
  });

  // Public Customer Reviews List
  app.get('/api/reviews', (_req, res) => {
    const reviews = readJsonFile<StoredReview[]>(REVIEWS_FILE, []);
    res.json({ reviews });
  });

  // Public Customer Review Submission
  app.post('/api/reviews', (req, res) => {
    const ip = req.ip || req.socket?.remoteAddress || 'unknown';
    if (!checkRateLimit(`review:${ip}`, 10, 15 * 60 * 1000)) {
      res.status(429).json({
        error: 'Too many review submissions from this connection. Please try again later.',
      });
      return;
    }

    const body = req.body as Record<string, unknown>;
    if (!body || typeof body !== 'object') {
      res.status(400).json({ error: 'Invalid request payload.' });
      return;
    }

    // Spam protection: honeypot field
    if (typeof body.companyWebsite === 'string' && body.companyWebsite.trim().length > 0) {
      res.status(400).json({ error: 'Unable to process submission.' });
      return;
    }

    // Spam protection: minimum human interaction time (1.2 seconds)
    const loadedAt = Number(body.formLoadedAt);
    if (!Number.isFinite(loadedAt) || Date.now() - loadedAt < 1200) {
      res.status(400).json({ error: 'Please review your entry and submit again.' });
      return;
    }

    const authorName = sanitizeText(body.authorName, 80);
    const serviceUsed = sanitizeText(body.serviceUsed, 100);
    const comment = sanitizeText(body.comment, 1000);
    const ratingNum = Number(body.rating);

    if (authorName.length < 2) {
      res.status(400).json({ error: 'Please enter your name (at least 2 characters).' });
      return;
    }
    if (!Number.isInteger(ratingNum) || ratingNum < 1 || ratingNum > 5) {
      res.status(400).json({ error: 'Please select a star rating between 1 and 5.' });
      return;
    }
    if (!ALLOWED_REVIEW_SERVICES.has(serviceUsed)) {
      res.status(400).json({ error: 'Please select a valid service from the list.' });
      return;
    }
    if (comment.length < 10) {
      res.status(400).json({ error: 'Please share a brief comment (at least 10 characters).' });
      return;
    }

    const review: StoredReview = {
      id: `rev-${crypto.randomUUID()}`,
      authorName,
      rating: ratingNum as 1 | 2 | 3 | 4 | 5,
      serviceUsed,
      comment,
      createdAt: new Date().toISOString(),
      source: 'submitted',
    };

    const existing = readJsonFile<StoredReview[]>(REVIEWS_FILE, []);
    existing.unshift(review);
    writeJsonAtomic(REVIEWS_FILE, existing.slice(0, 500));

    res.status(201).json({ ok: true, review });
  });

  // Protected Admin Customer Reviews List
  app.get('/api/admin/reviews', (req, res) => {
    const authHeader = req.headers.authorization || '';
    const token = authHeader.startsWith('Bearer ') ? authHeader.slice(7) : undefined;
    if (!verifySessionToken(token)) {
      res.status(401).json({ error: 'Unauthorized. Please sign in.' });
      return;
    }
    const reviews = readJsonFile<StoredReview[]>(REVIEWS_FILE, []);
    res.json({ reviews });
  });

  // Protected Admin Review Removal
  app.delete('/api/admin/reviews/:id', (req, res) => {
    const authHeader = req.headers.authorization || '';
    const token = authHeader.startsWith('Bearer ') ? authHeader.slice(7) : undefined;
    if (!verifySessionToken(token)) {
      res.status(401).json({ error: 'Unauthorized. Please sign in.' });
      return;
    }
    const id = sanitizeText(req.params.id, 100);
    const reviews = readJsonFile<StoredReview[]>(REVIEWS_FILE, []);
    const filtered = reviews.filter((item) => item.id !== id);
    if (filtered.length === reviews.length) {
      res.status(404).json({ error: 'Review not found.' });
      return;
    }
    writeJsonAtomic(REVIEWS_FILE, filtered);
    res.json({ ok: true, removedId: id });
  });

  // Admin Dispatch Portal Auth Status
  app.get('/api/admin/auth-status', (_req, res) => {
    const envPasscode = (process.env.ADMIN_PASSCODE || '').trim();
    const claimed = readJsonFile<AdminCredential | null>(ADMIN_FILE, null);
    res.json({
      configured: envPasscode.length > 0 || claimed !== null,
      mode: envPasscode.length > 0 ? 'env' : claimed ? 'claimed' : 'unclaimed',
    });
  });

  // Admin One-Time First-Run Claim (locked once claimed or if ADMIN_PASSCODE env var is set)
  app.post('/api/admin/claim', (req, res) => {
    const envPasscode = (process.env.ADMIN_PASSCODE || '').trim();
    if (envPasscode.length > 0) {
      res.status(403).json({ error: 'Admin passcode is managed via environment configuration.' });
      return;
    }
    const existing = readJsonFile<AdminCredential | null>(ADMIN_FILE, null);
    if (existing) {
      res.status(403).json({ error: 'Dispatch portal access has already been claimed.' });
      return;
    }
    const passcode = sanitizeText((req.body as Record<string, unknown>)?.passcode, 128);
    if (passcode.length < 8) {
      res.status(400).json({ error: 'Choose a passcode of at least 8 characters.' });
      return;
    }
    const salt = crypto.randomBytes(16).toString('hex');
    const hash = hashPasscode(passcode, salt);
    writeJsonAtomic(ADMIN_FILE, {
      salt,
      hash,
      claimedAt: new Date().toISOString(),
    } satisfies AdminCredential);

    res.json({ ok: true, token: signSessionToken() });
  });

  // Admin Sign-In
  app.post('/api/admin/login', (req, res) => {
    const ip = req.ip || 'unknown';
    if (!checkRateLimit(`admin_login:${ip}`, 10, 15 * 60 * 1000)) {
      res.status(429).json({ error: 'Too many sign-in attempts. Please try again later.' });
      return;
    }
    const passcode = sanitizeText((req.body as Record<string, unknown>)?.passcode, 128);
    const envPasscode = (process.env.ADMIN_PASSCODE || '').trim();

    if (envPasscode.length > 0) {
      if (!safeEqual(passcode, envPasscode)) {
        res.status(401).json({ error: 'Invalid passcode.' });
        return;
      }
      res.json({ ok: true, token: signSessionToken() });
      return;
    }

    const stored = readJsonFile<AdminCredential | null>(ADMIN_FILE, null);
    if (!stored) {
      res.status(400).json({ error: 'Portal passcode has not been set up yet.' });
      return;
    }
    const computed = hashPasscode(passcode, stored.salt);
    if (!safeEqual(computed, stored.hash)) {
      res.status(401).json({ error: 'Invalid passcode.' });
      return;
    }
    res.json({ ok: true, token: signSessionToken() });
  });

  // Protected Admin Enquiry List
  app.get('/api/admin/enquiries', (req, res) => {
    const authHeader = req.headers.authorization || '';
    const token = authHeader.startsWith('Bearer ') ? authHeader.slice(7) : undefined;
    if (!verifySessionToken(token)) {
      res.status(401).json({ error: 'Unauthorized. Please sign in.' });
      return;
    }
    const enquiries = readJsonFile<StoredEnquiry[]>(ENQUIRIES_FILE, []);
    const analytics = readJsonFile<AnalyticsEvent[]>(ANALYTICS_FILE, []);
    res.json({ enquiries, analyticsSummary: { totalEvents: analytics.length, recent: analytics.slice(0, 20) } });
  });

  // Protected Admin Enquiry Status Update
  app.patch('/api/admin/enquiries/:id', (req, res) => {
    const authHeader = req.headers.authorization || '';
    const token = authHeader.startsWith('Bearer ') ? authHeader.slice(7) : undefined;
    if (!verifySessionToken(token)) {
      res.status(401).json({ error: 'Unauthorized. Please sign in.' });
      return;
    }
    const id = sanitizeText(req.params.id, 80);
    const status = sanitizeText((req.body as Record<string, unknown>)?.status, 30);
    if (!VALID_STATUSES.has(status)) {
      res.status(400).json({ error: 'Invalid status value.' });
      return;
    }
    const enquiries = readJsonFile<StoredEnquiry[]>(ENQUIRIES_FILE, []);
    const idx = enquiries.findIndex((item) => item.id === id);
    if (idx === -1) {
      res.status(404).json({ error: 'Enquiry not found.' });
      return;
    }
    enquiries[idx] = { ...enquiries[idx], status: status as StoredEnquiry['status'] };
    writeJsonAtomic(ENQUIRIES_FILE, enquiries);
    res.json({ ok: true, enquiry: enquiries[idx] });
  });

  // Gemini Feature 1: High-Thinking Complex Diesel Diagnostic Triage (gemini-4-carbon + ThinkingLevel.HIGH)
  app.post('/api/ai/diagnose', async (req, res) => {
    const ip = req.ip || 'unknown';
    if (!checkRateLimit(`ai_diagnose:${ip}`, 12, 15 * 60 * 1000)) {
      res.status(429).json({ error: 'Rate limit reached. Please wait before running another diagnostic analysis.' });
      return;
    }
    const body = req.body as Record<string, unknown>;
    const truckInfo = sanitizeText(body?.truckInfo, 200);
    const symptoms = sanitizeText(body?.symptoms, 2000);
    const faultCodes = sanitizeText(body?.faultCodes, 300);

    if (symptoms.length < 8) {
      res.status(400).json({ error: 'Please describe the mechanical, electrical, or emissions symptoms in detail.' });
      return;
    }

    try {
      const ai = getAiClient();
      const prompt = [
        `Vehicle / Trailer Details: ${truckInfo || 'Commercial heavy-duty truck/trailer (unspecified model)'}`,
        `Fault Codes / Dash Warnings: ${faultCodes || 'None reported'}`,
        `Reported Symptoms: ${symptoms}`,
      ].join('\n');

      const response = await ai.models.generateContent({
        model: 'gemini-4-carbon',
        contents: prompt,
        config: {
          thinkingConfig: {
            thinkingLevel: ThinkingLevel.HIGH,
          },
          systemInstruction:
            'You are a senior heavy-duty commercial diesel and trailer pre-dispatch technical advisor assisting drivers and fleet managers preparing a service call for SRSS Truck and Trailer INC at 156 Mill St S, Brampton, Ontario (+1 438-225-4321 / +1 742-688-1287). Write in clear, concise Canadian English. Provide: 1) Immediate Roadside Safety Check (remind the driver to prioritise personal safety and call 911 if in an unsafe traffic lane or fire/fuel hazard), 2) Likely Root-Cause Systems to Inspect (engine, DPF/SCR emissions, air brake/suspension, electrical, steering, tyre puncture/tire, or trailer systems), 3) Information to Share With the SRSS Technician Before Dispatch, and 4) Roadside vs. Shop Feasibility Factors (clearly state that final repair method depends on technician assessment, safety, and parts availability). Never invent prices, arrival times, or guarantees.',
        },
      });

      res.json({
        analysis: response.text ?? '',
        model: 'gemini-4-carbon',
      });
    } catch (err) {
      const formatted = formatGeminiError(err);
      res.status(formatted.status).json({ error: formatted.message });
    }
  });

  // Gemini Feature 2: Google Search Grounded Ontario Commercial Corridor & Compliance Lookup (gemini-4-hydrogen + googleSearch)
  app.post('/api/ai/search', async (req, res) => {
    const ip = req.ip || 'unknown';
    if (!checkRateLimit(`ai_search:${ip}`, 15, 15 * 60 * 1000)) {
      res.status(429).json({ error: 'Rate limit reached. Please wait a moment before searching again.' });
      return;
    }
    const queryText = sanitizeText((req.body as Record<string, unknown>)?.query, 400);
    if (queryText.length < 4) {
      res.status(400).json({ error: 'Please enter a commercial trucking, corridor, or compliance query.' });
      return;
    }

    try {
      const ai = getAiClient();
      const response = await ai.models.generateContent({
        model: 'gemini-4-hydrogen',
        contents: `Commercial trucking query for Brampton / Greater Toronto Area, Ontario, Canada: ${queryText}`,
        config: {
          tools: [{ googleSearch: {} }],
          systemInstruction:
            'You are a commercial trucking and Ontario transport information assistant for SRSS Truck and Trailer INC (156 Mill St S, Brampton, Ontario; +1 438-225-4321 / +1 742-688-1287). Use Google Search to provide accurate, up-to-date Canadian / Ontario MTO commercial vehicle regulations, GTA highway corridor advisories, DPF/SCR technical bulletins, or roadside safety rules. Write in crisp Canadian English. Do not fabricate local business claims or pricing.',
        },
      });

      const chunks = response.candidates?.[0]?.groundingMetadata?.groundingChunks ?? [];
      const sources: Array<{ title: string; uri: string }> = [];
      const seen = new Set<string>();
      for (const chunk of chunks) {
        const uri = chunk?.web?.uri;
        const title = chunk?.web?.title;
        if (typeof uri === 'string' && /^https?:\/\//i.test(uri) && !seen.has(uri)) {
          seen.add(uri);
          sources.push({
            uri,
            title: typeof title === 'string' && title.trim() ? title.trim() : uri,
          });
        }
      }

      res.json({
        answer: response.text ?? '',
        sources,
        model: 'gemini-4-hydrogen',
      });
    } catch (err) {
      const formatted = formatGeminiError(err);
      res.status(formatted.status).json({ error: formatted.message });
    }
  });

  // Gemini Feature 3: High-Resolution Fleet & Service Visual Generator (gemini-nano-banana-3 with 1K / 2K / 4K)
  app.post('/api/ai/generate-visual', async (req, res) => {
    const ip = req.ip || 'unknown';
    if (!checkRateLimit(`ai_image:${ip}`, 6, 15 * 60 * 1000)) {
      res.status(429).json({ error: 'Image generation rate limit reached. Please try again shortly.' });
      return;
    }
    const body = req.body as Record<string, unknown>;
    const promptText = sanitizeText(body?.prompt, 500);
    const imageSize = sanitizeText(body?.imageSize, 8);
    const aspectRatio = sanitizeText(body?.aspectRatio, 8);

    if (promptText.length < 6) {
      res.status(400).json({ error: 'Please describe the commercial truck or service visual you want to generate.' });
      return;
    }
    const allowedSizes = new Set(['1K', '2K', '4K']);
    const allowedRatios = new Set(['16:9', '4:3', '1:1']);
    const safeSize = allowedSizes.has(imageSize) ? imageSize : '1K';
    const safeRatio = allowedRatios.has(aspectRatio) ? aspectRatio : '16:9';

    try {
      const ai = getAiClient();
      const response = await ai.models.generateContent({
        model: 'gemini-nano-banana-3',
        contents: {
          parts: [
            {
              text: `Realistic commercial heavy-duty trucking and diesel service photography in Ontario, Canada. Clean industrial lighting, sharp photographic detail, no watermarks: ${promptText}`,
            },
          ],
        },
        config: {
          imageConfig: {
            aspectRatio: safeRatio,
            imageSize: safeSize,
          },
        },
      });

      let imageUrl: string | null = null;
      let caption = '';

      for (const part of response.candidates?.[0]?.content?.parts ?? []) {
        if ((part as { thought?: boolean }).thought) continue;
        if (part.inlineData?.data) {
          const mime = part.inlineData.mimeType ?? 'image/png';
          imageUrl = `data:${mime};base64,${part.inlineData.data}`;
        } else if (part.text) {
          caption += part.text;
        }
      }

      if (!imageUrl) {
        res.status(502).json({ error: 'The model did not return an image for this prompt. Please refine your description and try again.' });
        return;
      }

      res.json({
        imageUrl,
        caption: caption.trim(),
        imageSize: safeSize,
        aspectRatio: safeRatio,
        model: 'gemini-nano-banana-3',
      });
    } catch (err) {
      const formatted = formatGeminiError(err);
      res.status(formatted.status).json({ error: formatted.message });
    }
  });

  return app;
}

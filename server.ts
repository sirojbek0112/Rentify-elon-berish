import express from 'express';
import dotenv from 'dotenv';
import path from 'path';
import fs from 'fs';
import { fileURLToPath } from 'url';
import { GoogleGenAI } from '@google/genai';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT) || 3000;
const IS_PROD = process.env.NODE_ENV === 'production';

// Pure catalog summary for server-side validation and AI matching (no .jpg imports on server)
const SERVER_CATALOG = [
  { id: 'lst-penthouse-01', category: 'home', title: 'Skyline Glass Penthouse — Mirabad Terrace', city: 'Tashkent', pricePerDay: 4800000, depositUZS: 5000000, deliveryAvailable: false, tags: ['penthouse', 'villa', 'apartment', 'luxury', 'stay', 'terrace', 'mirabad', 'tashkent'] },
  { id: 'lst-villa-02', category: 'home', title: 'Travertine Infinity Villa — Chimgan Ridge', city: 'Chimgan', pricePerDay: 6200000, depositUZS: 6000000, deliveryAvailable: false, tags: ['villa', 'mountain', 'pool', 'chimgan', 'retreat', 'family', 'weekend'] },
  { id: 'lst-auto-01', category: 'auto', title: 'Executive EV Long-Range Sedan — Obsidian', city: 'Tashkent', pricePerDay: 2450000, depositUZS: 4000000, deliveryAvailable: true, tags: ['car', 'auto', 'ev', 'electric', 'sedan', 'chauffeur', 'airport', 'business', 'tashkent'] },
  { id: 'lst-tech-01', category: 'tech', title: '6K Full-Frame Cinema Rig + 50mm Anamorphic', city: 'Tashkent', pricePerDay: 1150000, depositUZS: 3500000, deliveryAvailable: true, tags: ['camera', 'cinema', 'video', 'film', 'lens', 'gimbal', 'mic', 'microphone', 'stabilizer', 'production', 'tashkent'] },
  { id: 'lst-tools-01', category: 'tools', title: '21-Ton Hydraulic Excavator — Site Ready', city: 'Tashkent', pricePerDay: 3900000, depositUZS: 8000000, deliveryAvailable: true, tags: ['excavator', 'construction', 'machinery', 'heavy', 'tools', 'operator', 'site', 'tashkent'] },
  { id: 'lst-space-01', category: 'space', title: 'Architectural Daylight Loft & Creative Studio', city: 'Tashkent', pricePerDay: 2100000, depositUZS: 1500000, deliveryAvailable: false, tags: ['studio', 'loft', 'photo', 'shoot', 'workspace', 'office', 'meeting', 'creative', 'tashkent'] },
  { id: 'lst-fashion-01', category: 'fashion', title: 'Handwoven Margilan Silk Couture Ensemble', city: 'Samarkand', pricePerDay: 480000, depositUZS: 1000000, deliveryAvailable: true, tags: ['dress', 'fashion', 'silk', 'traditional', 'wedding', 'event', 'samarkand'] },
  { id: 'lst-events-01', category: 'events', title: 'Modular Curved P2.6 LED Wall (6×3 m) + Audio', city: 'Tashkent', pricePerDay: 5400000, depositUZS: 4500000, deliveryAvailable: true, tags: ['event', 'led', 'screen', 'sound', 'audio', 'stage', 'conference', 'wedding', 'tashkent'] },
  { id: 'lst-sport-01', category: 'sport', title: 'Amirsoy All-Mountain Ski Kit (2026 Season)', city: 'Chimgan', pricePerDay: 340000, depositUZS: 800000, deliveryAvailable: true, tags: ['ski', 'snowboard', 'sport', 'winter', 'amirsoy', 'chimgan', 'mountain'] },
  { id: 'lst-living-01', category: 'living', title: 'Modular Architectural Living Room Suite', city: 'Tashkent', pricePerDay: 220000, depositUZS: 2500000, deliveryAvailable: true, tags: ['furniture', 'sofa', 'table', 'living', 'apartment', 'staging', 'relocation', 'tashkent'] },
  { id: 'lst-storage-01', category: 'storage', title: 'Climate-Controlled Logistics Vault (120 m²)', city: 'Bukhara', pricePerDay: 260000, depositUZS: 3000000, deliveryAvailable: false, tags: ['warehouse', 'storage', 'vault', 'logistics', 'bukhara', 'business'] },
  { id: 'lst-lifestyle-01', category: 'lifestyle', title: 'Charvak Private Lake Day Cruiser (8 Guests)', city: 'Chimgan', pricePerDay: 3600000, depositUZS: 2000000, deliveryAvailable: false, tags: ['boat', 'cruiser', 'yacht', 'charvak', 'lake', 'lifestyle', 'weekend'] },
  { id: 'lst-business-01', category: 'business', title: 'Corporate Workstation Fleet (20× Pro Laptops)', city: 'Fergana', pricePerDay: 1900000, depositUZS: 9000000, deliveryAvailable: true, tags: ['laptop', 'fleet', 'corporate', 'business', 'office', 'enterprise', 'fergana'] },
];

interface ServerBooking {
  id: string;
  listingId: string;
  startDate: string;
  endDate: string;
  status: string;
  totalUZS: number;
  createdAt: string;
  renterName: string;
}

const serverBookings: ServerBooking[] = [
  {
    id: 'RF-2026-1042',
    listingId: 'lst-tech-01',
    startDate: '2026-12-27',
    endDate: '2026-12-29',
    status: 'confirmed',
    totalUZS: 2556000,
    createdAt: '2026-12-24',
    renterName: 'Sirojbek K.',
  },
];

function datesOverlap(aStart: string, aEnd: string, bStart: string, bEnd: string): boolean {
  return aStart < bEnd && bStart < aEnd;
}

function getGeminiClient(): GoogleGenAI | null {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey || apiKey === 'MY_GEMINI_API_KEY') return null;
  return new GoogleGenAI({
    apiKey,
    httpOptions: { headers: { 'User-Agent': 'aistudio-build' } },
  });
}

async function startServer() {
  const app = express();
  app.use(express.json({ limit: '2mb' }));

  app.get('/api/health', (_req, res) => {
    res.json({
      ok: true,
      mode: 'sandbox',
      aiConfigured: Boolean(process.env.GEMINI_API_KEY && process.env.GEMINI_API_KEY !== 'MY_GEMINI_API_KEY'),
      catalogCount: SERVER_CATALOG.length,
    });
  });

  app.get('/api/bookings', (_req, res) => {
    res.json({ bookings: serverBookings });
  });

  app.post('/api/bookings', (req, res) => {
    const { listingId, startDate, endDate, totalUZS, renterName } = req.body ?? {};
    if (!listingId || !startDate || !endDate || typeof totalUZS !== 'number') {
      res.status(400).json({ error: 'Missing required booking fields.' });
      return;
    }
    if (startDate >= endDate) {
      res.status(400).json({ error: 'End date must be after start date.' });
      return;
    }

    const conflict = serverBookings.find(
      (b) =>
        b.listingId === listingId &&
        b.status !== 'cancelled' &&
        b.status !== 'rejected' &&
        datesOverlap(startDate, endDate, b.startDate, b.endDate),
    );
    if (conflict) {
      res.status(409).json({
        error: `Date conflict with existing reservation ${conflict.id} (${conflict.startDate} to ${conflict.endDate}).`,
      });
      return;
    }

    const booking: ServerBooking = {
      id: `RF-2026-${Math.floor(1100 + Math.random() * 8800)}`,
      listingId: String(listingId),
      startDate: String(startDate),
      endDate: String(endDate),
      status: 'pending',
      totalUZS: Math.round(totalUZS),
      createdAt: new Date().toISOString().slice(0, 10),
      renterName: String(renterName || 'Demo Renter'),
    };
    serverBookings.unshift(booking);
    res.status(201).json({ booking, isSandbox: true });
  });

  app.patch('/api/bookings/:id', (req, res) => {
    const found = serverBookings.find((b) => b.id === req.params.id);
    if (!found) {
      res.status(404).json({ error: 'Booking not found.' });
      return;
    }
    const allowed = ['pending', 'accepted', 'confirmed', 'active', 'completed', 'cancelled', 'rejected'];
    const nextStatus = String(req.body?.status || '');
    if (!allowed.includes(nextStatus)) {
      res.status(400).json({ error: 'Invalid status transition.' });
      return;
    }
    found.status = nextStatus;
    res.json({ booking: found });
  });

  // Server-side Gemini Interactions API — Natural-language rental kit matcher
  app.post('/api/ai/recommend', async (req, res) => {
    const query = String(req.body?.query || '').trim();
    const lang = String(req.body?.language || 'en');
    if (!query || query.length < 4) {
      res.status(400).json({ error: 'Please describe what you need to rent.' });
      return;
    }

    const ai = getGeminiClient();
    if (!ai) {
      res.status(503).json({
        error: 'Gemini API key is not configured on the server. Add GEMINI_API_KEY in Settings > Secrets to enable live AI matching.',
      });
      return;
    }

    const catalogText = SERVER_CATALOG.map(
      (item) =>
        `- id: ${item.id} | category: ${item.category} | title: ${item.title} | city: ${item.city} | daily: ${item.pricePerDay} UZS | deposit: ${item.depositUZS} UZS | delivery: ${item.deliveryAvailable} | tags: ${item.tags.join(', ')}`,
    ).join('\n');

    try {
      const interaction = await ai.interactions.create({
        model: 'gemini-helium',
        input: `User rental request: "${query}"\nPreferred reply language code: ${lang}\n\nAvailable Rentify catalog:\n${catalogText}\n\nAnalyze the request, select the 1 to 4 best matching listing IDs strictly from the catalog above, estimate total cost including a 7% service fee (excluding refundable deposit), explain additional fees, suggest alternatives if over budget or unavailable in the requested city, and clearly note that live availability must be confirmed on the listing calendar.`,
        system_instruction:
          'You are the RENTIFY AI Rental Assistant for Uzbekistan. Only reference listing IDs from the provided catalog. Never invent availability guarantees, fake discounts, or real payment confirmation. Keep text concise, refined, and helpful in the requested language code (en, ru, or uz).',
        store: false,
        response_format: {
          type: 'text',
          mime_type: 'application/json',
          schema: {
            type: 'object',
            properties: {
              summary: { type: 'string' },
              intent: {
                type: 'object',
                properties: {
                  location: { type: 'string' },
                  durationDays: { type: 'integer' },
                  budgetUZS: { type: 'integer' },
                  categories: { type: 'array', items: { type: 'string' } },
                },
                required: ['categories'],
              },
              matchedListingIds: { type: 'array', items: { type: 'string' } },
              estimatedTotalUZS: { type: 'integer' },
              feeBreakdownNote: { type: 'string' },
              alternativesNote: { type: 'string' },
              caveat: { type: 'string' },
            },
            required: [
              'summary',
              'intent',
              'matchedListingIds',
              'estimatedTotalUZS',
              'feeBreakdownNote',
              'alternativesNote',
              'caveat',
            ],
          },
        },
      });

      const raw = interaction.output_text?.trim();
      if (!raw) {
        res.status(502).json({ error: 'No response text returned by Gemini.' });
        return;
      }
      const parsed = JSON.parse(raw);
      // Filter matchedListingIds strictly to valid catalog IDs
      const validIds = new Set(SERVER_CATALOG.map((c) => c.id));
      parsed.matchedListingIds = Array.isArray(parsed.matchedListingIds)
        ? parsed.matchedListingIds.filter((id: string) => validIds.has(id))
        : [];
      res.json(parsed);
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : 'Failed to reach Gemini API.';
      console.error('AI recommend error:', msg);
      res.status(500).json({ error: msg });
    }
  });

  // Server-side Gemini Interactions API — Listing Creator assistant
  app.post('/api/ai/create-listing', async (req, res) => {
    const prompt = String(req.body?.prompt || '').trim();
    const lang = String(req.body?.language || 'en');
    if (!prompt || prompt.length < 5) {
      res.status(400).json({ error: 'Describe your item, condition, and city to generate listing copy.' });
      return;
    }

    const ai = getGeminiClient();
    if (!ai) {
      res.status(503).json({
        error: 'Gemini API key is not configured on the server. Add GEMINI_API_KEY in Settings > Secrets.',
      });
      return;
    }

    try {
      const interaction = await ai.interactions.create({
        model: 'gemini-helium',
        input: `Owner asset description: "${prompt}"\nReply language code: ${lang}\nValid categories: home, auto, tech, tools, fashion, events, sport, living, space, storage, lifestyle, business.\n\nDraft a premium, editorial rental listing with suggested daily rate in UZS based on Uzbekistan market context, honest pricing rationale, key specifications, and tags.`,
        system_instruction:
          'You are the RENTIFY AI Listing Studio. Write concise, refined luxury marketplace copy without hype or fake verification claims. Never claim suggested pricing is a guaranteed market valuation.',
        store: false,
        response_format: {
          type: 'text',
          mime_type: 'application/json',
          schema: {
            type: 'object',
            properties: {
              title: { type: 'string' },
              description: { type: 'string' },
              category: { type: 'string' },
              subcategory: { type: 'string' },
              suggestedDailyPriceUZS: { type: 'integer' },
              pricingExplanation: { type: 'string' },
              specs: {
                type: 'object',
                properties: {
                  condition: { type: 'string' },
                  brand: { type: 'string' },
                  capacity: { type: 'string' },
                  included: { type: 'string' },
                },
              },
              tags: { type: 'array', items: { type: 'string' } },
              caveat: { type: 'string' },
            },
            required: [
              'title',
              'description',
              'category',
              'subcategory',
              'suggestedDailyPriceUZS',
              'pricingExplanation',
              'tags',
              'caveat',
            ],
          },
        },
      });

      const raw = interaction.output_text?.trim();
      if (!raw) {
        res.status(502).json({ error: 'No response text returned by Gemini.' });
        return;
      }
      res.json(JSON.parse(raw));
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : 'Failed to reach Gemini API.';
      console.error('AI create-listing error:', msg);
      res.status(500).json({ error: msg });
    }
  });

  if (!IS_PROD) {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(__dirname, 'dist');
    if (fs.existsSync(distDir)) {
      app.use(express.static(distDir));
      app.get('*', (_req, res) => {
        res.sendFile(path.join(distDir, 'index.html'));
      });
    }
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`RENTIFY server listening on http://localhost:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error('Fatal server startup error:', err);
  process.exit(1);
});

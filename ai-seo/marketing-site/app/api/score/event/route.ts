import { NextResponse } from 'next/server';

/**
 * Funnel steps of the visibility score (/score, /visibility-score).
 *
 * One row per step in `score_events` (view, start, result, optin, whatsapp),
 * keyed by a random `scoreId` the browser makes per visit. No personal data:
 * the outreach `leadRef` (a Google place id from a personal WhatsApp link) is
 * the only identifier, and it only exists when our own link carried it.
 *
 * The `whatsapp` step also stamps `site_leads.whatsapp_opened_at` and, when the
 * lead qualifies, raises its temperature to hot (score < 70 + timing holidays
 * or january + WhatsApp opened) or warm (two of the three).
 *
 * Supabase is optional here as in /api/contact: unset keys mean the event is
 * dropped silently. A tracking failure never blocks the visitor.
 */

const EVENTS = new Set(['view', 'start', 'result', 'optin', 'whatsapp']);
const UUID_PATTERN = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

type Body = {
  scoreId?: string;
  event?: string;
  src?: string;
  leadRef?: string;
  lang?: string;
  score?: number;
  campaign?: string;
};

function supabase(): { base: string; headers: Record<string, string> } | null {
  const url = process.env.SUPABASE_URL;
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!url || !key) return null;
  const headers: Record<string, string> = {
    apikey: key,
    'Content-Type': 'application/json',
    Prefer: 'return=minimal',
  };
  if (!key.startsWith('sb_')) headers.Authorization = `Bearer ${key}`;
  return { base: `${url.replace(/\/$/, '')}/rest/v1`, headers };
}

async function markWhatsApp(db: { base: string; headers: Record<string, string> }, scoreId: string) {
  const filter = `score_id=eq.${encodeURIComponent(scoreId)}`;
  const read = await fetch(`${db.base}/site_leads?${filter}&select=score,timing`, {
    headers: { ...db.headers, Prefer: '' },
  });
  if (!read.ok) return;
  const rows = (await read.json().catch(() => [])) as { score: number | null; timing: string | null }[];
  const row = rows[0];
  if (!row) return;

  const low = typeof row.score === 'number' && row.score < 70;
  const soon = row.timing === 'holidays' || row.timing === 'january';
  const hits = [low, soon, true].filter(Boolean).length;
  const temperature = !low ? 'cold' : hits === 3 ? 'hot' : hits === 2 ? 'warm' : 'cold';

  await fetch(`${db.base}/site_leads?${filter}`, {
    method: 'PATCH',
    headers: db.headers,
    body: JSON.stringify({ whatsapp_opened_at: new Date().toISOString(), temperature }),
  });
}

export async function POST(request: Request) {
  let body: Body;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ ok: false }, { status: 400 });
  }

  const scoreId = typeof body.scoreId === 'string' ? body.scoreId : '';
  const event = typeof body.event === 'string' ? body.event : '';
  if (!UUID_PATTERN.test(scoreId) || !EVENTS.has(event)) {
    return NextResponse.json({ ok: false }, { status: 400 });
  }

  const db = supabase();
  if (!db) return NextResponse.json({ ok: true, stored: null });

  const src = typeof body.src === 'string' ? body.src.toLowerCase().replace(/[^a-z0-9-]/g, '').slice(0, 30) || null : null;
  const leadRef = typeof body.leadRef === 'string' ? body.leadRef.trim().slice(0, 120) || null : null;
  const lang = body.lang === 'en' ? 'en' : body.lang === 'fr' ? 'fr' : null;
  const score = Number.isFinite(Number(body.score)) ? Math.max(0, Math.min(100, Math.round(Number(body.score)))) : null;
  const campaign = typeof body.campaign === 'string' ? body.campaign.slice(0, 30) : null;

  try {
    const response = await fetch(`${db.base}/score_events`, {
      method: 'POST',
      headers: db.headers,
      body: JSON.stringify({ score_id: scoreId, event, src, lead_ref: leadRef, lang, score, campaign }),
    });
    if (!response.ok) {
      console.error('[score/event] Supabase rejected the event:', response.status, await response.text().catch(() => ''));
    }
    if (event === 'whatsapp') await markWhatsApp(db, scoreId);
    return NextResponse.json({ ok: true, stored: response.ok });
  } catch (error) {
    console.error('[score/event] request failed:', error);
    return NextResponse.json({ ok: true, stored: false });
  }
}

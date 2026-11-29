import { NextResponse } from 'next/server';
import { validateLead, isValid, normalizeLead, type LeadInput } from '@lib/validation/lead';
import { sendLead } from '@lib/leads/send';
import { rateLimit } from '@lib/leads/rate-limit';

/**
 * Réception d'une demande.
 * 400 corps illisible · 413 trop volumineux · 415 mauvais format · 422 champs invalides · 429 trop de demandes · 502 transmission échouée.
 */
export async function POST(req: Request) {
  if (!req.headers.get('content-type')?.includes('application/json')) return NextResponse.json({ ok: false, error: 'format' }, { status: 415 });
  if (Number(req.headers.get('content-length') ?? 0) > 20_000) return NextResponse.json({ ok: false, error: 'taille' }, { status: 413 });

  const ip = req.headers.get('x-forwarded-for')?.split(',')[0]?.trim() || 'local';
  if (!rateLimit(ip)) return NextResponse.json({ ok: false, error: 'limite' }, { status: 429 });

  let body: LeadInput;
  try { body = normalizeLead(await req.json()); } catch { return NextResponse.json({ ok: false, error: 'corps' }, { status: 400 }); }
  if (body.website) return NextResponse.json({ ok: true }); // robot : ignoré sans le signaler

  const errors = validateLead(body);
  if (!isValid(errors)) return NextResponse.json({ ok: false, errors }, { status: 422 });

  try {
    const { website: _hp, ...lead } = body;
    const { ok } = await sendLead(lead);
    return NextResponse.json({ ok }, { status: ok ? 200 : 502 });
  } catch (err) {
    console.error('[lead] échec de transmission', err);
    return NextResponse.json({ ok: false, error: 'transmission' }, { status: 502 });
  }
}

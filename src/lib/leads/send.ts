import 'server-only';
import { serverConfig } from '@config/site';
import type { LeadInput } from '../validation/lead';

/** Transmet une demande au système de réception (webhook CRM). Sans webhook configuré, la demande est journalisée. */
export async function sendLead(lead: Omit<LeadInput, 'website'>): Promise<{ ok: boolean }> {
  const payload = { ...lead, receivedAt: new Date().toISOString() };
  if (!serverConfig.leadWebhookUrl) {
    console.info('[lead] LEAD_WEBHOOK_URL absent — demande non transmise :', { ...payload, email: '***', phone: '***' });
    return { ok: true };
  }
  const res = await fetch(serverConfig.leadWebhookUrl, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(payload) });
  return { ok: res.ok };
}

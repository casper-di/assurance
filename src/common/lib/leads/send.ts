import "server-only";
import { env } from "@/common/config/env";
import type { Lead } from "./schema";

export type SendResult = "sent" | "demo" | "failed";

/**
 * Transmet la demande au webhook du cabinet (e-mail, Make, Zapier, CRM…).
 * Sans LEAD_WEBHOOK_URL, rien n'est envoyé : la demande est seulement journalisée (mode démonstration).
 */
export async function sendLead(lead: Lead): Promise<SendResult> {
  if (!env.LEAD_WEBHOOK_URL) {
    console.info("[lead] LEAD_WEBHOOK_URL absent : demande non transmise", { kind: lead.kind, page: lead.page });
    return "demo";
  }
  try {
    const res = await fetch(env.LEAD_WEBHOOK_URL, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        ...(env.LEAD_WEBHOOK_SECRET ? { Authorization: `Bearer ${env.LEAD_WEBHOOK_SECRET}` } : {}),
      },
      body: JSON.stringify({ ...lead, receivedAt: new Date().toISOString() }),
      signal: AbortSignal.timeout(10_000),
    });
    return res.ok ? "sent" : "failed";
  } catch {
    return "failed";
  }
}

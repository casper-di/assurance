import { NextResponse } from "next/server";
import { allow } from "@/common/lib/leads/rate-limit";
import { leadSchema } from "@/common/lib/leads/schema";
import { sendLead } from "@/common/lib/leads/send";

/** Reçoit les demandes des formulaires, les vérifie et les transmet au cabinet. */
export async function POST(request: Request) {
  const ip = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ?? "local";
  if (!allow(ip)) return NextResponse.json({ error: "rate_limited" }, { status: 429 });

  const parsed = leadSchema.safeParse(await request.json().catch(() => null));
  if (!parsed.success) return NextResponse.json({ error: "invalid" }, { status: 422 });
  // Un robot a rempli le champ piège : on répond comme si tout allait bien, sans rien transmettre.
  if (parsed.data.website) return NextResponse.json({ ok: true });

  const result = await sendLead(parsed.data);
  if (result === "failed") return NextResponse.json({ error: "send_failed" }, { status: 502 });
  return NextResponse.json({ ok: true, demo: result === "demo" });
}

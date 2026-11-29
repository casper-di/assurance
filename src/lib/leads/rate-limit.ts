/**
 * Limite simple en mémoire : 5 demandes par minute et par adresse IP.
 * Suffisant pour un serveur unique ; en multi-instances, remplacer par un stockage partagé (Redis, KV).
 */
const WINDOW_MS = 60_000;
const MAX = 5;
const hits = new Map<string, number[]>();

export function rateLimit(key: string, now = Date.now()): boolean {
  const recent = (hits.get(key) ?? []).filter((t) => now - t < WINDOW_MS);
  if (recent.length >= MAX) { hits.set(key, recent); return false; }
  recent.push(now); hits.set(key, recent);
  return true;
}

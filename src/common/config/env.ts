import "server-only";
import { z } from "zod";

/** Variables d'environnement côté serveur, vérifiées au démarrage de la route qui les lit. */
const schema = z.object({
  LEAD_WEBHOOK_URL: z.url().optional(),
  LEAD_WEBHOOK_SECRET: z.string().optional(),
});

export const env = schema.parse({
  LEAD_WEBHOOK_URL: process.env.LEAD_WEBHOOK_URL || undefined,
  LEAD_WEBHOOK_SECRET: process.env.LEAD_WEBHOOK_SECRET || undefined,
});

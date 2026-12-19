import { z } from "zod";
import { leadKinds } from "./kinds";

/** Ce que l'API /api/lead accepte. Les champs varient selon le formulaire. */
export const leadSchema = z.object({
  kind: z.enum(leadKinds),
  page: z.string().max(200),
  fields: z.record(z.string().max(80), z.union([z.string().max(5000), z.array(z.string().max(200)).max(20)])),
  /** Champ piège : rempli uniquement par les robots. */
  website: z.string().max(0).optional(),
});

export type Lead = z.infer<typeof leadSchema>;

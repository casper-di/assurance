import type { MetadataRoute } from "next";
import { routes } from "@/common/config/routes";
import { absoluteUrl } from "@/common/config/site";
import { garantiesPubliees } from "@/common/content/garanties";
import { metiersPublies } from "@/common/content/metiers";

export const dynamic = "force-static";

/** sitemap.xml : pages fixes + fiches et pages métier publiées. Sans les mentions légales. */
export default function sitemap(): MetadataRoute.Sitemap {
  const fixed: [string, number][] = [
    [routes.accueil, 1],
    [routes.garanties, 0.9],
    [routes.cautionGfa, 0.9],
    [routes.devis, 0.8],
    [routes.metiers, 0.7],
    [routes.cabinet, 0.6],
    [routes.contact, 0.6],
    [routes.faq, 0.6],
  ];
  const dynamic: [string, number][] = [
    ...garantiesPubliees.map((g) => [g.href, 0.9] as [string, number]),
    ...metiersPublies.map((m) => [m.href, 0.8] as [string, number]),
  ];
  return [...fixed, ...dynamic].map(([path, priority]) => ({
    url: absoluteUrl(path),
    changeFrequency: "monthly",
    priority,
  }));
}

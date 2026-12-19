import type { MetadataRoute } from "next";
import { absoluteUrl, site } from "@/common/config/site";

export const dynamic = "force-static";

/** robots.txt : fermé tant que l'indexation n'est pas activée, robots IA autorisés ensuite. */
export default function robots(): MetadataRoute.Robots {
  if (!site.allowIndexing) return { rules: [{ userAgent: "*", disallow: "/" }] };
  const ai = [
    "GPTBot",
    "OAI-SearchBot",
    "ChatGPT-User",
    "ClaudeBot",
    "Claude-SearchBot",
    "PerplexityBot",
    "Google-Extended",
  ];
  return {
    rules: [{ userAgent: "*", allow: "/", disallow: "/api/" }, ...ai.map((userAgent) => ({ userAgent, allow: "/" }))],
    sitemap: absoluteUrl("/sitemap.xml"),
    host: site.url,
  };
}

/** Réglages du site. Les valeurs entre crochets sont à remplacer avant la mise en ligne. */
export const site = {
  url: (process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.votre-domaine.fr").replace(/\/$/, ""),
  name: "[MARQUE]",
  locale: "fr_FR",
  language: "fr",
  /** Indexation fermée tant que NEXT_PUBLIC_ALLOW_INDEXING n'est pas à "true". */
  allowIndexing: process.env.NEXT_PUBLIC_ALLOW_INDEXING === "true",
};

/** GitHub Pages : pages statiques, servies avec une barre finale et sous un préfixe éventuel. */
export const isStaticExport = process.env.NEXT_PUBLIC_STATIC_EXPORT === "true";
export const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

export const absoluteUrl = (path: string) => {
  const isPage = path !== "/" && !path.includes(".");
  return `${site.url}${path}${isStaticExport && isPage ? "/" : ""}`;
};

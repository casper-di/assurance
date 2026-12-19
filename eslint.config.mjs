import nextVitals from "eslint-config-next/core-web-vitals";
import nextTs from "eslint-config-next/typescript";
import importPlugin from "eslint-plugin-import";

/**
 * Règles d'import entre dossiers : common → modules → app, jamais l'inverse,
 * et deux pages ne s'importent jamais entre elles.
 */
const pages = [
  "accueil", "garanties", "dommages-ouvrage", "caution-gfa", "metiers", "promoteur-immobilier",
  "cabinet", "contact", "faq", "demande-de-devis", "mentions-legales", "introuvable",
];

const config = [
  ...nextVitals,
  ...nextTs,
  { ignores: [".next/**", "node_modules/**", "next-env.d.ts"] },
  {
    plugins: { import: importPlugin },
    settings: { "import/resolver": { typescript: true, node: true } },
    rules: {
      // Textes en français : les apostrophes sont normales dans le contenu.
      "react/no-unescaped-entities": "off",
      "import/no-restricted-paths": [
        "error",
        {
          zones: [
            { target: "./src/common", from: ["./src/modules", "./src/app"], message: "common ne dépend jamais d'une page ni des routes." },
            { target: "./src/modules", from: "./src/app", message: "Une page ne dépend jamais des routes." },
            ...pages.map((p) => ({
              target: `./src/modules/${p}`,
              from: "./src/modules",
              except: [`./${p}`],
              message: "Deux pages ne s'importent pas : déplacez le composant partagé dans src/common.",
            })),
          ],
        },
      ],
    },
  },
];

export default config;

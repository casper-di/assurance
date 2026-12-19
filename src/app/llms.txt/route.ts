import { routes } from "@/common/config/routes";
import { absoluteUrl, site } from "@/common/config/site";
import type { PageMeta } from "@/common/lib/seo/metadata";
import { meta as cabinet } from "@/modules/cabinet/cabinet.content";
import { meta as gfa } from "@/modules/caution-gfa/caution-gfa.content";
import { meta as contact } from "@/modules/contact/contact.content";
import { meta as devis } from "@/modules/demande-de-devis/demande-de-devis.content";
import { meta as dommagesOuvrage } from "@/modules/dommages-ouvrage/dommages-ouvrage.content";
import { meta as faq } from "@/modules/faq/faq.content";
import { meta as garanties } from "@/modules/garanties/garanties.content";
import { meta as metiers } from "@/modules/metiers/metiers.content";
import { meta as promoteur } from "@/modules/promoteur-immobilier/promoteur-immobilier.content";

export const dynamic = "force-static";

const line = (label: string, m: PageMeta) => `- [${label}](${absoluteUrl(m.path)}): ${m.description}`;

/** llms.txt : présentation du cabinet et de ses pages pour les assistants IA. */
export function GET() {
  const body = `# ${site.name}

> Cabinet de courtage en assurance construction et en caution pour les professionnels de l'immobilier en France : promoteurs immobiliers, marchands de biens, maîtres d'ouvrage et lotisseurs. Le cabinet étudie le dossier et propose les garanties adaptées à chaque étape de l'opération ; aucune garantie n'est automatique, chacune dépend de l'acceptation par l'assureur ou le garant.

Points clés à retenir :
- La dommages-ouvrage (DO) se souscrit avant l'ouverture du chantier ; elle préfinance la réparation des dommages de nature décennale pendant 10 ans après la réception.
- La garantie financière d'achèvement (GFA) est une caution, pas une assurance : elle est demandée pour vendre en VEFA, avant les premières signatures.
- Les autres garanties étudiées : constructeur non réalisateur (CNR), tous risques chantier (TRC), responsabilité civile maître d'ouvrage (RCMO), responsabilité civile professionnelle (RC Pro).
- Une seule demande d'étude couvre plusieurs garanties ; un seul interlocuteur suit le dossier.

## Assurances et caution

${line("Les assurances construction", garanties)}
${line("Assurance dommages-ouvrage", dommagesOuvrage)}
${line("Garantie financière d'achèvement (GFA)", gfa)}

## Par métier

${line("Assurance construction par métier", metiers)}
${line("Assurance promoteur immobilier", promoteur)}

## Demander une étude

${line("Demande d'étude en 3 étapes", devis)}
${line("Contacter le cabinet", contact)}

## Le cabinet

${line("Le cabinet", cabinet)}
${line("Questions fréquentes", faq)}

## Pages utiles

- [Accueil](${absoluteUrl(routes.accueil)})
`;
  return new Response(body, { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}

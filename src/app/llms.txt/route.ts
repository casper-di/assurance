import { siteConfig } from '@config/site';
import { routes } from '@config/routes';
import { brand, contact, publishedGuarantees, publishedProfessions } from '@content/index';
import { isPlaceholder } from '@lib/utils/placeholder';

/** Résumé en texte brut pour les moteurs de réponse (convention llms.txt). Généré depuis les mêmes données que le site. */
export const dynamic = 'force-static';

export function GET() {
  const u = (p: string) => `${siteConfig.url}${p}`;
  const lines = [
    `# ${isPlaceholder(brand.name) ? 'Assurance construction et garanties financières' : brand.name}`,
    '',
    `> ${brand.description}`,
    '',
    '## Garanties',
    ...publishedGuarantees().map((g) => `- [${g.name} (${g.code})](${u(routes.guarantee(g.slug))}) : ${g.summary}`),
    '',
    '## Métiers',
    ...publishedProfessions().map((p) => `- [${p.name}](${u(routes.profession(p.slug))}) : ${p.summary}`),
    '',
    '## Cabinet',
    `- [Identité, statut et informations réglementaires](${u(routes.firm())})`,
    `- [Questions fréquentes](${u(routes.faq())})`,
    `- [Demander un devis](${u(routes.quote())})`,
    isPlaceholder(contact.phoneDisplay) ? '' : `- Téléphone : ${contact.phoneDisplay}`,
  ].filter((l, i, a) => !(l === '' && a[i - 1] === ''));
  return new Response(lines.join('\n'), { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
}

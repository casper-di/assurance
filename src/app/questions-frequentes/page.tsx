import { SiteHeader, PageHeader } from '@site/index';
import { routes } from '@config/routes';
import { buildMetadata } from '@lib/seo/metadata';
import { faq } from '@content/index';
import { FaqSection } from '@features/shared/FaqSection';
import { LeadSection } from '@features/lead/LeadSection';

export const metadata = buildMetadata({
  title: 'Questions fréquentes sur l’assurance construction', description: 'Dommages-ouvrage, GFA, CNR, pièces à fournir, délais : les réponses aux questions les plus fréquentes.', path: routes.faq(),
});

export default function FaqPage() {
  return (
    <>
      <SiteHeader />
      <main id="contenu">
        <PageHeader trail={[{ name: 'Questions fréquentes', path: routes.faq() }]} eyebrow="Questions fréquentes" title="Vos questions sur l'assurance construction" />
        <FaqSection items={faq} title="Toutes les questions" />
        <LeadSection source="faq" />
      </main>
    </>
  );
}

import { Container, Section, SectionHeading, Text, ContactPill } from '@ds/index';
import { SiteHeader, PageHeader } from '@site/index';
import { routes } from '@config/routes';
import { buildMetadata } from '@lib/seo/metadata';
import { brand, contact, legal, telHref } from '@content/index';
import { FirmSection } from '@features/home/FirmSection';
import { ProcessSection } from '@features/shared/ProcessSection';
import { LeadSection } from '@features/lead/LeadSection';
import s from './page.module.css';

export const metadata = buildMetadata({
  title: 'Le cabinet : identité, coordonnées et informations réglementaires',
  description: "Qui étudie vos garanties : identité du cabinet, interlocuteur, zone d'intervention, statut d'intermédiaire, immatriculation ORIAS et réclamations.",
  path: routes.firm(),
});

const rows = (): [string, string][] => [
  ['Raison sociale', brand.legalName], ["Statut d'intermédiaire", legal.status], ['Immatriculation ORIAS', `${legal.orias} · vérifiable sur orias.fr`],
  ['SIREN', legal.siren], ['Siège', `${contact.address.street}, ${contact.address.postalCode} ${contact.address.city}`],
  ["Zone d'intervention", contact.serviceArea], ['Responsabilité civile professionnelle', legal.rcp],
  ['Autorité de contrôle', legal.supervisor], ['Médiateur', legal.mediator], ['Réclamations', legal.complaints],
];

export default function FirmPage() {
  return (
    <>
      <SiteHeader />
      <main id="contenu">
        <PageHeader trail={[{ name: 'Le cabinet', path: routes.firm() }]} eyebrow="Le cabinet" title="Le cabinet, en toute transparence"
          intro="Qui étudie vos garanties, comment nous joindre et les informations réglementaires qu'un intermédiaire en assurance doit rendre publiques." />
        <FirmSection />
        <Section spacing="md" tone="muted" aria-labelledby="identite">
          <Container className={s.grid}>
            <div className={s.intro}>
              <SectionHeading id="identite" eyebrow="Identité" title="Fiche d'identité du cabinet" />
              <Text tone="muted">Toutes les informations ci-contre sont vérifiables. Mise à jour : {legal.lastUpdated}.</Text>
              <div className={s.contact}>
                <ContactPill href={telHref()} value={contact.phoneDisplay} label="Appeler le cabinet" surface="light" />
                <Text variant="caption">{contact.hours}</Text>
              </div>
            </div>
            <dl className={s.sheet}>
              {rows().map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}
            </dl>
          </Container>
        </Section>
        <ProcessSection />
        <LeadSection source="cabinet" />
      </main>
    </>
  );
}

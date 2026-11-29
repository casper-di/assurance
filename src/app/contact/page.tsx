import { Container, Section, Text, ContactPill } from '@ds/index';
import { SiteHeader, PageHeader } from '@site/index';
import { routes } from '@config/routes';
import { buildMetadata } from '@lib/seo/metadata';
import { contact, telHref, mailHref } from '@content/index';
import { LeadSection } from '@features/lead/LeadSection';

export const metadata = buildMetadata({
  title: 'Contact', description: 'Appelez le cabinet ou envoyez votre demande : coordonnées, horaires et formulaire.', path: routes.contact(),
});

export default function ContactPage() {
  return (
    <>
      <SiteHeader />
      <main id="contenu">
        <PageHeader trail={[{ name: 'Contact', path: routes.contact() }]} eyebrow="Contact" title="Contacter le cabinet"
          intro="Par téléphone, par e-mail ou avec le formulaire : votre demande arrive directement à votre interlocuteur."
          aside={<div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            <ContactPill href={telHref()} value={contact.phoneDisplay} label="Appeler le cabinet" surface="light" />
            <ContactPill href={mailHref()} value={contact.email} label="Écrire" icon="mail" surface="light" />
          </div>} />
        <Section spacing="sm"><Container><Text tone="muted">{contact.address.street}, {contact.address.postalCode} {contact.address.city} · {contact.hours}</Text></Container></Section>
        <LeadSection source="contact" />
      </main>
    </>
  );
}

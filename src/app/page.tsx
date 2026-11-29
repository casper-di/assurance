import { Container, Section, SectionHeading } from '@ds/index';
import { buildMetadata } from '@lib/seo/metadata';
import { brand, faq, home } from '@content/index';
import { HomeHero } from '@features/home/HomeHero';
import { ProofStrip } from '@features/home/ProofStrip';
import { FirmSection } from '@features/home/FirmSection';
import { Testimonial } from '@features/home/Testimonial';
import { GuaranteesByPhase } from '@features/guarantees/GuaranteesByPhase';
import { ProfessionRows } from '@features/professions/ProfessionRows';
import { ProcessSection } from '@features/shared/ProcessSection';
import { FaqSection } from '@features/shared/FaqSection';
import { LeadSection } from '@features/lead/LeadSection';

export const metadata = buildMetadata({
  title: brand.tagline,
  description: 'GFA, dommages-ouvrage, CNR, tous risques chantier, RC maître d’ouvrage et RC Pro : les garanties de vos opérations immobilières étudiées par un interlocuteur dédié.',
  path: '/',
});

export default function HomePage() {
  return (
    <>
      <HomeHero />
      <main id="contenu">
        <ProofStrip />
        <GuaranteesByPhase />
        <FirmSection />
        <Section spacing="md" aria-labelledby="metiers-titre">
          <Container>
            <SectionHeading id="metiers-titre" eyebrow={home.professions.eyebrow} title={home.professions.title} />
            <ProfessionRows />
          </Container>
        </Section>
        <ProcessSection />
        <Testimonial />
        <LeadSection source="accueil" />
        <FaqSection items={faq} />
      </main>
    </>
  );
}

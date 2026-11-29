import { Container, LinkButton, Reveal, Section, SectionHeading, Steps } from '@ds/index';
import { routes } from '@config/routes';
import { home } from '@content/index';

export function ProcessSection() {
  const p = home.process;
  return (
    <Section spacing="md" aria-labelledby="methode-titre">
      <Container>
        <SectionHeading id="methode-titre" eyebrow={p.eyebrow} title={p.title} intro={p.intro} />
        <Reveal><Steps items={p.steps} firstAction={<LinkButton href={routes.quote()} variant="light" size="sm">{p.cta}</LinkButton>} /></Reveal>
      </Container>
    </Section>
  );
}

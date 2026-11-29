import { Container, Section, Text } from '@ds/index';
import { home } from '@content/index';
import s from './Testimonial.module.css';

export function Testimonial() {
  const t = home.testimonial;
  return (
    <Section tone="accent" spacing="md" aria-label="Avis client">
      <Container className={s.grid}>
        <Text variant="label" className={s.label}>Avis client</Text>
        <figure className={s.fig}>
          <Text variant="quote">« {t.quote} »</Text>
          <figcaption className={s.cap}><strong>{t.author}</strong> <span>— {t.role}</span></figcaption>
        </figure>
      </Container>
    </Section>
  );
}

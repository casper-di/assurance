import { Accordion, Container, Section, SectionHeading } from '@ds/index';
import { JsonLd } from '@lib/seo/JsonLdComponent';
import { faqLd } from '@lib/seo/jsonld';
import type { FaqItem } from '@lib/types/content';

/** Section FAQ : accordéon + FAQPage (questions validées uniquement). */
export function FaqSection({ items, eyebrow = 'Questions fréquentes', title = 'Vos questions.', headingLevel = 'h2' }: { items: FaqItem[]; eyebrow?: string; title?: string; headingLevel?: 'h1' | 'h2' }) {
  if (!items.length) return null;
  return (
    <Section spacing="md" aria-labelledby="faq-titre">
      <Container>
        <SectionHeading id="faq-titre" level={headingLevel} eyebrow={eyebrow} title={title} />
        <Accordion headingLevel={headingLevel === 'h1' ? 'h2' : 'h3'} items={items.map((f) => ({ id: f.id, title: f.question, content: <p>{f.answer}</p> }))} />
      </Container>
      <JsonLd data={faqLd(items)} />
    </Section>
  );
}

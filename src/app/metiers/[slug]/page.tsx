import Image from 'next/image';
import { notFound } from 'next/navigation';
import { Container, Section, SectionHeading } from '@ds/index';
import { SiteHeader, PageHeader } from '@site/index';
import { routes } from '@config/routes';
import { buildMetadata } from '@lib/seo/metadata';
import { JsonLd } from '@lib/seo/JsonLdComponent';
import { serviceLd } from '@lib/seo/jsonld';
import { getProfession, publishedProfessions } from '@content/index';
import { GuaranteeGrid } from '@features/guarantees/GuaranteeGrid';
import { ProcessSection } from '@features/shared/ProcessSection';
import { LeadSection } from '@features/lead/LeadSection';
import s from './page.module.css';

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;
export function generateStaticParams() { return publishedProfessions().map((p) => ({ slug: p.slug })); }

export async function generateMetadata({ params }: Props) {
  const p = getProfession((await params).slug);
  if (!p) return {};
  return buildMetadata({ title: p.seo.title, description: p.seo.description, path: routes.profession(p.slug) });
}

export default async function ProfessionPage({ params }: Props) {
  const p = getProfession((await params).slug);
  if (!p || p.status !== 'published') notFound();
  return (
    <>
      <SiteHeader />
      <main id="contenu">
        <PageHeader trail={[{ name: 'Votre métier', path: routes.professions() }, { name: p.name, path: routes.profession(p.slug) }]}
          eyebrow="Votre métier" title={p.seo.title} intro={p.intro}
          aside={<div className={s.img}><Image src={p.image.src} alt={p.image.alt} fill sizes="(max-width: 1023px) 100vw, 33vw" /></div>} />
        <Section spacing="md" aria-labelledby="garanties-metier">
          <Container>
            <SectionHeading id="garanties-metier" eyebrow="Garanties" title={`Les garanties à étudier : ${p.name.toLowerCase()}`} />
            <GuaranteeGrid only={p.guarantees} />
          </Container>
        </Section>
        <ProcessSection />
        <LeadSection source={`metier-${p.slug}`} />
      </main>
      <JsonLd data={serviceLd({ name: p.seo.title, description: p.intro, path: routes.profession(p.slug), audience: [p.name] })} />
    </>
  );
}

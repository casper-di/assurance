import Link from 'next/link';
import { notFound } from 'next/navigation';
import { Container, Section, SectionHeading, Tag, Text } from '@ds/index';
import { SiteHeader, PageHeader } from '@site/index';
import { routes } from '@config/routes';
import { buildMetadata } from '@lib/seo/metadata';
import { JsonLd } from '@lib/seo/JsonLdComponent';
import { serviceLd } from '@lib/seo/jsonld';
import { getFaq, getGuarantee, getProfession, publishedGuarantees, RESERVE } from '@content/index';
import { PhaseDiagram } from '@features/guarantees/PhaseDiagram';
import { GuaranteeGrid } from '@features/guarantees/GuaranteeGrid';
import { FaqSection } from '@features/shared/FaqSection';
import { LeadSection } from '@features/lead/LeadSection';
import s from './page.module.css';

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;
export function generateStaticParams() { return publishedGuarantees().map((g) => ({ slug: g.slug })); }

export async function generateMetadata({ params }: Props) {
  const g = getGuarantee((await params).slug);
  if (!g) return {};
  return buildMetadata({ title: g.seo.title, description: g.seo.description, path: routes.guarantee(g.slug), ogImage: g.seo.ogImage });
}

export default async function GuaranteePage({ params }: Props) {
  const g = getGuarantee((await params).slug);
  if (!g || g.status !== 'published') notFound();
  const pros = g.professions.map(getProfession).filter((p) => p && p.status === 'published');
  return (
    <>
      <SiteHeader />
      <main id="contenu">
        <PageHeader trail={[{ name: 'Garanties', path: routes.guarantees() }, { name: g.name, path: routes.guarantee(g.slug) }]}
          eyebrow={`Garantie · ${g.code}`} title={g.name} intro={g.summary} />
        <Section spacing="md">
          <Container className={s.grid}>
            <div className={s.main}>
              <Text as="h2" variant="title" weight="medium">Ce que couvre la garantie</Text>
              <Text className={s.p}>{g.what}</Text>
              <Text as="h2" variant="title" weight="medium" className={s.h2}>Pour qui ?</Text>
              <Text className={s.p}>{g.who}</Text>
              <Text as="h2" variant="title" weight="medium" className={s.h2}>Quand la souscrire ?</Text>
              <Text className={s.p}>{g.when}</Text>
              <div className={s.diagram}><PhaseDiagram roles={g.phases} /></div>
              <Text variant="caption" className={s.reserve}>{RESERVE}</Text>
            </div>
            <aside className={s.aside} aria-label="Métiers concernés">
              <Text variant="label">Métiers concernés</Text>
              <ul className={s.tags}>{pros.map((p) => <li key={p!.slug}><Tag href={routes.profession(p!.slug)}>{p!.name}</Tag></li>)}</ul>
              {g.related.length > 0 && <>
                <Text variant="label" className={s.asideLabel}>Garanties souvent étudiées avec</Text>
                <ul className={s.links}>{g.related.map((slug) => { const r = getGuarantee(slug); return r ? <li key={slug}><Link href={routes.guarantee(slug)}>{r.name}</Link></li> : null; })}</ul>
              </>}
            </aside>
          </Container>
        </Section>
        <FaqSection items={getFaq(g.faq)} title={`Questions sur la ${g.code}`} />
        <Section spacing="md" tone="muted" aria-labelledby="autres-garanties">
          <Container>
            <SectionHeading id="autres-garanties" eyebrow="Garanties" title="Les autres garanties d'une opération" />
            <GuaranteeGrid exclude={g.slug} />
          </Container>
        </Section>
        <LeadSection source={`garantie-${g.slug}`} defaultGuarantee={g.slug} />
      </main>
      <JsonLd data={serviceLd({ name: g.name, description: g.summary, path: routes.guarantee(g.slug), audience: pros.map((p) => p!.name) })} />
    </>
  );
}

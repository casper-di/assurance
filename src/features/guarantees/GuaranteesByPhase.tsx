'use client';
import Link from 'next/link';
import { useMemo, useState } from 'react';
import { Chip, Container, Icon, LinkButton, Section, SectionHeading } from '@ds/index';
import { routes } from '@config/routes';
import { phases, publishedGuarantees, RESERVE, home } from '@content/index';
import { track } from '@lib/analytics/track';
import s from './GuaranteesByPhase.module.css';

/** Section « garanties par étape » : assemble des Chip et une fiche à partir des données. */
export function GuaranteesByPhase({ initial = 'assurance-dommages-ouvrage', headingId = 'garanties-titre' }: { initial?: string; headingId?: string }) {
  const list = publishedGuarantees();
  const t = home.guarantees;
  const [sel, setSel] = useState(list.findIndex((g) => g.slug === initial) || 0);
  const [phase, setPhase] = useState(2);
  const g = list[sel];
  const subIndex = g.phases.findIndex((r) => r === 's' || r === 'sc');
  const cover = useMemo(() => phases.filter((_, j) => g.phases[j] === 'c' || g.phases[j] === 'sc').map((p) => p.name).join(', '), [g]);

  const pick = (i: number) => { setSel(i); track({ name: 'guarantee_selected', code: list[i].code }); };
  const goPhase = (j: number) => {
    setPhase(j);
    const first = list.findIndex((x) => x.phases[j] === 's' || x.phases[j] === 'sc');
    pick(first >= 0 ? first : list.findIndex((x) => x.phases[j] === 'c'));
  };

  return (
    <Section tone="inverse" spacing="md" aria-labelledby={headingId}>
      <Container>
        <SectionHeading id={headingId} eyebrow={t.eyebrow} title={t.title} intro={t.intro} inverse />
        <div className={s.tabs} role="group" aria-label="Choisir une étape">
          {phases.map((p, j) => (
            <button key={p.id} type="button" className={s.tab} aria-pressed={phase === j} onClick={() => goPhase(j)}>Étape {j + 1}</button>
          ))}
        </div>
        <ol className={s.phases}>
          {phases.map((p, j) => {
            const subs = list.map((x, i) => ({ x, i })).filter(({ x }) => x.phases[j] === 's' || x.phases[j] === 'sc');
            const covs = list.map((x, i) => ({ x, i })).filter(({ x }) => x.phases[j] === 'c' || x.phases[j] === 'sc');
            return (
              <li key={p.id} className={s.phase} data-active={phase === j}>
                <div className={s.track}><span className={s.dot} data-on={j === subIndex} /><span className={s.line} /></div>
                <p className={s.num}>Étape {j + 1}</p>
                <h3 className={s.name}>{p.name}</h3>
                <p className={s.groupLabel} style={{ color: 'var(--color-accent-soft)' }}>{t.toSubscribe}</p>
                <div className={s.chips}>
                  {subs.length ? subs.map(({ x, i }) => <Chip key={x.slug} selected={i === sel} onClick={() => pick(i)}>{x.code}</Chip>) : <span className={s.none}>{t.nothingNew}</span>}
                </div>
                <p className={s.groupLabel}>{t.covered}</p>
                <div className={s.chips}>
                  {covs.map(({ x, i }) => <Chip key={x.slug} tone="neutral" selected={i === sel} onClick={() => pick(i)}>{x.code}</Chip>)}
                </div>
              </li>
            );
          })}
        </ol>
        <article key={g.slug} className={s.sheet} aria-live="polite">
          <p className={s.code}>{g.code}</p>
          <div>
            <h3 className={s.sheetTitle}><Link href={routes.guarantee(g.slug)}>{g.name}</Link></h3>
            <p className={s.what}>{g.summary}</p>
          </div>
          <dl className={s.dl}>
            <div><dt>À souscrire</dt><dd>{subIndex >= 0 ? phases[subIndex].name : '—'}</dd></div>
            <div><dt>Couvre</dt><dd>{cover || '—'}</dd></div>
            <div><dt>Pour qui</dt><dd>{g.who}</dd></div>
          </dl>
          <div className={s.sheetActions}>
            <LinkButton href={`${routes.quote()}?garantie=${g.slug}`}>Demander une étude</LinkButton>
            <Link href={routes.guarantee(g.slug)} className={s.more}>Lire la fiche complète <Icon name="arrowSmall" size={14} /></Link>
          </div>
        </article>
        <div className={s.foot}>
          <p className={s.reserve}>{RESERVE}</p>
          <LinkButton href={routes.quote()} variant="glass">{t.unsure}</LinkButton>
        </div>
      </Container>
    </Section>
  );
}

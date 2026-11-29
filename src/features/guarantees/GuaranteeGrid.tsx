import Link from 'next/link';
import { Card, Icon, Reveal, Text } from '@ds/index';
import { routes } from '@config/routes';
import { phases, publishedGuarantees } from '@content/index';
import s from './GuaranteeGrid.module.css';

/** Liste des garanties en cartes (page index et maillage interne). */
export function GuaranteeGrid({ exclude, only }: { exclude?: string; only?: string[] }) {
  const list = publishedGuarantees().filter((g) => g.slug !== exclude && (!only || only.includes(g.slug)));
  return (
    <ul className={s.grid}>
      {list.map((g) => {
        const sub = g.phases.findIndex((r) => r === 's' || r === 'sc');
        return (
          <Reveal as="li" key={g.slug}>
            <Card padding="lg" className={s.card}>
              <p className={s.code}>{g.code}</p>
              <Text as="h3" variant="title" weight="medium" className={s.name}><Link href={routes.guarantee(g.slug)} className={s.link}>{g.name}</Link></Text>
              {sub >= 0 && <p className={s.when}>À souscrire : {phases[sub].name.toLowerCase()}</p>}
              <Text tone="muted" className={s.text}>{g.summary}</Text>
              <span className={s.more} aria-hidden="true">Lire la fiche <Icon name="arrowSmall" size={14} /></span>
            </Card>
          </Reveal>
        );
      })}
    </ul>
  );
}

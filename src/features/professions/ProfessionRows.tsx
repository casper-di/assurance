import Image from 'next/image';
import Link from 'next/link';
import { Icon, Reveal, Tag, Text } from '@ds/index';
import { routes } from '@config/routes';
import { getGuarantee, publishedProfessions } from '@content/index';
import s from './ProfessionRows.module.css';

/** Lignes « métier » : index, titre, texte, garanties liées (liens internes), photo. */
export function ProfessionRows({ headingLevel = 'h3' }: { headingLevel?: 'h2' | 'h3' }) {
  return (
    <div>
      {publishedProfessions().map((p, i) => (
        <Reveal key={p.slug}><article className={s.row}>
          <p className={s.index}>{String(i + 1).padStart(2, '0')}</p>
          <div className={s.body}>
            <div>
              <Text as={headingLevel} variant="h3"><Link href={routes.profession(p.slug)} className={s.titleLink}>{p.name}</Link></Text>
              <Text tone="muted" className={s.intro}>{p.intro}</Text>
              <ul className={s.tags} aria-label="Garanties concernées">
                {p.guarantees.map((slug) => { const g = getGuarantee(slug); return g ? <li key={slug}><Tag href={routes.guarantee(slug)}>{g.code}</Tag></li> : null; })}
              </ul>
            </div>
            <Link href={routes.profession(p.slug)} className={s.more}>Assurances pour {p.name.toLowerCase()} <Icon name="arrowSmall" size={14} /></Link>
          </div>
          <div className={s.media}><Image src={p.image.src} alt={p.image.alt} fill sizes="(max-width: 1023px) 100vw, 50vw" className={s.img} /></div>
        </article></Reveal>
      ))}
    </div>
  );
}

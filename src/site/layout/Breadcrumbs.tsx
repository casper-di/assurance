import Link from 'next/link';
import { JsonLd } from '@lib/seo/JsonLdComponent';
import { breadcrumbLd } from '@lib/seo/jsonld';
import s from './Breadcrumbs.module.css';

export interface Crumb { name: string; path: string; }

/** Fil d'Ariane visible + données structurées BreadcrumbList. */
export function Breadcrumbs({ trail }: { trail: Crumb[] }) {
  const full = [{ name: 'Accueil', path: '/' }, ...trail];
  return (
    <>
      <nav aria-label="Fil d'Ariane" className={s.nav}>
        <ol>
          {full.map((c, i) => (
            <li key={c.path}>{i < full.length - 1 ? <Link href={c.path}>{c.name}</Link> : <span aria-current="page">{c.name}</span>}</li>
          ))}
        </ol>
      </nav>
      <JsonLd data={breadcrumbLd(full)} />
    </>
  );
}

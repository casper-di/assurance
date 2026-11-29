import type { ReactNode } from 'react';
import s from './Accordion.module.css';

export interface AccordionItem { id: string; title: ReactNode; content: ReactNode; }

/** Accordéon accessible basé sur <details>. Le niveau de titre est paramétrable pour la hiérarchie. */
export function Accordion({ items, headingLevel = 'h3' }: { items: AccordionItem[]; headingLevel?: 'h2' | 'h3' | 'h4' }) {
  const H = headingLevel;
  return (
    <div className={s.list}>
      {items.map((it) => (
        <details key={it.id} id={it.id} className={s.item}>
          <summary className={s.summary}>
            <span className={s.pm} aria-hidden="true" />
            <H className={s.title}>{it.title}</H>
          </summary>
          <div className={s.body}>{it.content}</div>
        </details>
      ))}
    </div>
  );
}

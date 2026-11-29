import type { ReactNode } from 'react';
import s from './StatStrip.module.css';

export interface Stat { value: string; unit?: string; label: string; extra?: ReactNode; }

/** Bande de repères chiffrés (4 cellules desktop, 2 × 2 mobile). */
export function StatStrip({ items, label = 'Repères' }: { items: Stat[]; label?: string }) {
  return (
    <section aria-label={label} className={s.strip}>
      <ul className={s.list}>
        {items.map((it) => (
          <li key={it.label} className={s.cell}>
            <p className={s.value}>{it.value}{it.unit && <span className={s.unit}>{it.unit}</span>}</p>
            <p className={s.label}>{it.extra}{it.label}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}

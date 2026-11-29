import type { ReactNode } from 'react';
import { Icon } from '../Icon';
import s from './Steps.module.css';

export interface StepItem { title: string; text: ReactNode; }

/** Étapes numérotées en cartes alignées ; la première est mise en avant (marqueur + action facultative). */
export function Steps({ items, currentLabel = 'Vous êtes ici', firstAction }: { items: StepItem[]; currentLabel?: string; firstAction?: ReactNode }) {
  return (
    <ol className={s.list}>
      {items.map((it, i) => (
        <li key={it.title} className={s.wrap}>
          <div className={`${s.card} ${i === 0 ? s.first : ''}`} data-theme={i === 0 ? 'inverse' : undefined}>
            {i === 0 && <span className={s.badge}>{currentLabel}</span>}
            <p className={s.num} aria-hidden="true">{String(i + 1).padStart(2, '0')}</p>
            <h3 className={s.title}><span className="visually-hidden">Étape {i + 1} : </span>{it.title}</h3>
            <p className={s.text}>{it.text}</p>
            {i === 0 && firstAction && <div className={s.action}>{firstAction}</div>}
          </div>
          {i < items.length - 1 && <span className={s.conn} aria-hidden="true"><Icon name="arrow" size={28} strokeWidth={1.2} /></span>}
        </li>
      ))}
    </ol>
  );
}

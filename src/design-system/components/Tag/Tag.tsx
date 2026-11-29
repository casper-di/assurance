import Link from 'next/link';
import type { ReactNode } from 'react';
import s from './Tag.module.css';

/** Étiquette (capsule). Devient un lien si `href` est fourni. */
export function Tag({ children, href }: { children: ReactNode; href?: string }) {
  return href ? <Link href={href} className={s.tag}>{children}</Link> : <span className={s.tag}>{children}</span>;
}

export interface ChipProps {
  children: ReactNode;
  selected?: boolean;
  tone?: 'accent' | 'neutral';
  onClick?: () => void;
}

/** Pastille sélectionnable (bouton, aria-pressed). Accent = élément à faire ; neutre = élément acquis. */
export function Chip({ children, selected, tone = 'accent', onClick }: ChipProps) {
  return (
    <button type="button" className={`${s.chip} ${s[tone]} ${selected ? s.selected : ''}`} aria-pressed={selected} onClick={onClick}>
      {children}
    </button>
  );
}

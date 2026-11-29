import { cx } from '../../utils/cx';
import { Icon, type IconName } from '../Icon';
import s from './ContactPill.module.css';

export interface ContactPillProps {
  href: string;            // ex. "tel:+33…" ou "mailto:…"
  value: string;           // ce qui est affiché en gras (numéro, e-mail)
  label?: string;          // petite ligne au-dessus
  icon?: IconName;
  surface?: 'dark' | 'light';
  size?: 'md' | 'sm';
  block?: boolean;
  className?: string;
}

/** Pastille de contact direct : disque d'icône + libellé + valeur. Contour accent (or). */
export function ContactPill({ href, value, label, icon = 'phone', surface = 'dark', size = 'md', block, className }: ContactPillProps) {
  return (
    <a href={href} className={cx(s.pill, s[surface], s[size], block && s.block, className)} aria-label={label ? `${label} : ${value}` : value}>
      <span className={s.disk}><Icon name={icon} size={size === 'sm' ? 16 : 18} /></span>
      {size === 'md' && label
        ? <span className={s.text}><span className={s.label}>{label}</span><span className={s.value}>{value}</span></span>
        : <span className={s.value}>{value}</span>}
    </a>
  );
}

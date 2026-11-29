import Link from 'next/link';
import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from 'react';
import { cx } from '../../utils/cx';
import { Icon } from '../Icon';
import s from './Button.module.css';

type Variant = 'primary' | 'secondary' | 'light' | 'glass';
type Size = 'md' | 'sm';

interface Common { variant?: Variant; size?: Size; icon?: 'arrow' | 'none'; block?: boolean; loading?: boolean; children: ReactNode; }

export type ButtonProps = Common & ButtonHTMLAttributes<HTMLButtonElement>;
export type LinkButtonProps = Common & AnchorHTMLAttributes<HTMLAnchorElement> & { href: string };

function inner(children: ReactNode, icon: Common['icon']) {
  return (<><span>{children}</span>{icon === 'arrow' && <Icon name="arrow" size={20} />}</>);
}

/** Bouton d'action (capsule). Aucune logique métier : le libellé et l'action viennent de l'appelant. */
export function Button({ variant = 'primary', size = 'md', icon = 'arrow', block, loading, disabled, className, children, ...rest }: ButtonProps) {
  return (
    <button className={cx(s.btn, s[variant], s[size], block && s.block, loading && s.loading, className)} disabled={disabled || loading} aria-busy={loading || undefined} {...rest}>
      {loading ? <><span>{children}</span><span className={s.spin} aria-hidden="true" /></> : inner(children, icon)}
    </button>
  );
}

/** Même apparence qu'un bouton, pour une navigation. Les liens externes / tel: utilisent <a>. */
export function LinkButton({ variant = 'primary', size = 'md', icon = 'arrow', block, className, children, href, ...rest }: LinkButtonProps) {
  const cls = cx(s.btn, s[variant], s[size], block && s.block, className);
  const internal = href.startsWith('/') || href.startsWith('#');
  return internal
    ? <Link href={href} className={cls} {...rest}>{inner(children, icon)}</Link>
    : <a href={href} className={cls} {...rest}>{inner(children, icon)}</a>;
}

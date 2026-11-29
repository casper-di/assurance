import Link from 'next/link';
import Image from 'next/image';
import type { ReactNode, HTMLAttributes } from 'react';
import { cx } from '../../utils/cx';
import { Icon } from '../Icon';
import s from './Card.module.css';

export interface CardProps extends HTMLAttributes<HTMLElement> {
  as?: 'article' | 'div' | 'li';
  variant?: 'outline' | 'surface' | 'muted' | 'inverse';
  padding?: 'md' | 'lg';
  children: ReactNode;
}

/** Carte neutre : conteneur avec bordure ou fond. */
export function Card({ as: Tag = 'article', variant = 'outline', padding = 'md', className, children, ...rest }: CardProps) {
  return <Tag className={cx(s.card, s[variant], s[`p-${padding}`], className)} {...rest}>{children}</Tag>;
}

export interface LinkCardProps {
  href: string;
  title: string;
  meta?: string;
  image?: { src: string; alt?: string };
  surface?: 'glass' | 'light';
  compact?: boolean;
}

/** Carte lien avec vignette, titre, ligne d'info et flèche. Utilisée sur photo (glass) ou fond clair. */
export function LinkCard({ href, title, meta, image, surface = 'glass', compact }: LinkCardProps) {
  return (
    <Link href={href} className={cx(s.link, s[surface], compact && s.compact)}>
      {image && <Image src={image.src} alt={image.alt ?? ''} width={compact ? 80 : 96} height={compact ? 60 : 72} className={s.thumb} />}
      <span className={s.body}><span className={s.title}>{title}</span>{meta && <span className={s.meta}>{meta}</span>}</span>
      <span className={s.arrow}><Icon name="arrowSmall" size={14} strokeWidth={1.6} /></span>
    </Link>
  );
}

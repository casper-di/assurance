import type { ElementType, ReactNode, HTMLAttributes } from 'react';
import { cx } from '../../utils/cx';
import s from './Text.module.css';

type Variant = 'display' | 'h1' | 'h2' | 'h3' | 'statement' | 'title' | 'lead' | 'body' | 'caption' | 'label' | 'quote' | 'intro';

export interface TextProps extends HTMLAttributes<HTMLElement> {
  as?: ElementType;
  variant?: Variant;
  tone?: 'default' | 'muted' | 'inverse' | 'inverseMuted' | 'accent';
  weight?: 'light' | 'regular' | 'medium' | 'bold';
  children: ReactNode;
}

const defaultTag: Record<Variant, ElementType> = {
  display: 'p', h1: 'h1', h2: 'h2', h3: 'h3', statement: 'p', title: 'h3', lead: 'p', body: 'p',
  caption: 'p', label: 'p', quote: 'blockquote', intro: 'p',
};

/** Texte typographié. Le niveau sémantique (`as`) est indépendant du style (`variant`). */
export function Text({ as, variant = 'body', tone = 'default', weight, className, children, ...rest }: TextProps) {
  const Tag = as ?? defaultTag[variant];
  return (
    <Tag className={cx(s[variant], s[`tone-${tone}`], weight && s[`w-${weight}`], className)} {...rest}>
      {children}
    </Tag>
  );
}

import type { ElementType, ReactNode, HTMLAttributes, CSSProperties } from 'react';
import { cx } from '../../utils/cx';
import s from './Layout.module.css';

interface BoxProps extends HTMLAttributes<HTMLElement> { as?: ElementType; children: ReactNode; }

/** Conteneur centré (1440 px max, gouttières de la grille). */
export function Container({ as: Tag = 'div', className, children, ...rest }: BoxProps) {
  return <Tag className={cx(s.container, className)} {...rest}>{children}</Tag>;
}

export interface SectionProps extends BoxProps {
  tone?: 'default' | 'muted' | 'inverse' | 'action' | 'accent' | 'forest' | 'sky';
  spacing?: 'none' | 'sm' | 'md' | 'lg';
}

/** Section de page : fond, rythme vertical, thème clair/sombre. */
export function Section({ as: Tag = 'section', tone = 'default', spacing = 'lg', className, children, ...rest }: SectionProps) {
  const theme = tone === 'inverse' || tone === 'action' || tone === 'forest' ? 'inverse' : undefined;
  return <Tag data-theme={theme} className={cx(s.section, s[`tone-${tone}`], s[`space-${spacing}`], className)} {...rest}>{children}</Tag>;
}

export interface GridProps extends BoxProps { columns?: number; gap?: number; minItemWidth?: number; align?: CSSProperties['alignItems']; }

/** Grille simple : soit un nombre de colonnes, soit des colonnes automatiques (minItemWidth). */
export function Grid({ as: Tag = 'div', columns = 12, gap = 24, minItemWidth, align, className, style, children, ...rest }: GridProps) {
  const template = minItemWidth ? `repeat(auto-fit, minmax(min(${minItemWidth}px, 100%), 1fr))` : `repeat(${columns}, minmax(0, 1fr))`;
  return <Tag className={cx(s.grid, className)} style={{ gridTemplateColumns: template, gap, alignItems: align, ...style }} {...rest}>{children}</Tag>;
}

export interface StackProps extends BoxProps { gap?: number; direction?: 'column' | 'row'; align?: CSSProperties['alignItems']; wrap?: boolean; }

export function Stack({ as: Tag = 'div', gap = 16, direction = 'column', align, wrap, className, style, children, ...rest }: StackProps) {
  return <Tag className={className} style={{ display: 'flex', flexDirection: direction, gap, alignItems: align, flexWrap: wrap ? 'wrap' : undefined, ...style }} {...rest}>{children}</Tag>;
}

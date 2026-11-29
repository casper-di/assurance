import type { ReactNode } from 'react';
import { Text } from '../Text';
import s from './SectionHeading.module.css';

export interface SectionHeadingProps {
  id?: string;
  eyebrow?: string;
  title: ReactNode;
  intro?: ReactNode;
  level?: 'h1' | 'h2';
  inverse?: boolean;
}

/** En-tête de section : libellé, titre à gauche (8 col.), chapeau à droite (4 col.). */
export function SectionHeading({ id, eyebrow, title, intro, level = 'h2', inverse }: SectionHeadingProps) {
  return (
    <div className={s.head}>
      <div className={s.main}>
        {eyebrow && <Text variant="label" tone={inverse ? 'inverseMuted' : 'muted'}>{eyebrow}</Text>}
        <Text as={level} id={id} variant="h2" className={s.title}>{title}</Text>
      </div>
      {intro && <Text variant="lead" tone={inverse ? 'inverseMuted' : 'muted'} className={s.intro}>{intro}</Text>}
    </div>
  );
}

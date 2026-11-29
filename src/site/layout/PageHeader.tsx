import type { ReactNode } from 'react';
import { Container, Text } from '@ds/index';
import { Breadcrumbs, type Crumb } from './Breadcrumbs';
import s from './PageHeader.module.css';

/** En-tête des pages intérieures : fil d'Ariane, H1 unique, chapeau. */
export function PageHeader({ trail, eyebrow, title, intro, aside }: { trail: Crumb[]; eyebrow?: string; title: ReactNode; intro?: ReactNode; aside?: ReactNode }) {
  return (
    <div className={s.wrap}>
      <Container>
        <Breadcrumbs trail={trail} />
        <div className={s.grid}>
          <div className={s.main}>
            {eyebrow && <Text variant="label">{eyebrow}</Text>}
            <Text as="h1" variant="h1" className={s.title}>{title}</Text>
            {intro && <Text variant="lead" tone="muted" className={s.intro}>{intro}</Text>}
          </div>
          {aside && <div className={s.aside}>{aside}</div>}
        </div>
      </Container>
    </div>
  );
}

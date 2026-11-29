import { phases } from '@content/index';
import type { PhaseRole } from '@lib/types/content';
import s from './PhaseDiagram.module.css';

const LABEL: Record<PhaseRole, string> = { n: 'non concernée', s: 'souscription', sc: 'souscription et début de couverture', c: 'période couverte' };

/** Frise d'une garantie sur les 4 phases, lisible par les lecteurs d'écran. */
export function PhaseDiagram({ roles }: { roles: PhaseRole[] }) {
  return (
    <figure className={s.fig}>
      <ol className={s.row}>
        {phases.map((p, j) => (
          <li key={p.id} className={s.cell}>
            <span className={s.name}>{p.name}</span>
            <span className={s.bar} data-role={roles[j]}><span className="visually-hidden">{p.name} : {LABEL[roles[j]]}</span></span>
          </li>
        ))}
      </ol>
      <figcaption className={s.legend}><span className={s.lgS}>Souscription</span><span className={s.lgC}>Période couverte</span></figcaption>
    </figure>
  );
}

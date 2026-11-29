import { StatStrip } from '@ds/index';
import { home } from '@content/index';

const Stars = () => <span aria-label="5 étoiles sur 5" style={{ letterSpacing: 2, color: '#000' }}>★★★★★</span>;

export function ProofStrip() {
  return <StatStrip items={home.stats.map((st) => ({ value: st.value, unit: st.unit, label: st.label, extra: st.stars ? <Stars /> : undefined }))} />;
}

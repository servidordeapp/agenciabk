import type { ReactNode } from 'react';
import { StatCard } from 'agenciabk';

const Dark = ({ children }: { children: ReactNode }) => (
  <div style={{ background: '#0B0C0E', padding: 40, borderRadius: 16, display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 24 }}>
    {children}
  </div>
);

export const StatRow = () => (
  <Dark>
    <StatCard value="90%" label="buscam no Google antes de contratar" />
    <StatCard value="3s" label="para formar a primeira impressão" />
    <StatCard value="24/7" label="seu concorrente está sendo encontrado" />
  </Dark>
);

import type { ReactNode } from 'react';
import { Pill } from 'agenciabk';

const Dark = ({ children }: { children: ReactNode }) => (
  <div style={{ background: '#0B0C0E', padding: 40, borderRadius: 16, display: 'flex', flexWrap: 'wrap', gap: 16, alignItems: 'center' }}>
    {children}
  </div>
);

export const Solid = () => (
  <Dark>
    <Pill>Incluso</Pill>
    <Pill>R$ 29,90/mês grátis</Pill>
  </Dark>
);

export const Recommended = () => (
  <Dark>
    <Pill uppercase>Recomendado</Pill>
  </Dark>
);

export const Soft = () => (
  <Dark>
    <Pill variant="soft">Bônus 1</Pill>
  </Dark>
);

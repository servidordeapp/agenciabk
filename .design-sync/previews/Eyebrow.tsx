import type { ReactNode } from 'react';
import { Eyebrow } from 'agenciabk';

const Dark = ({ children }: { children: ReactNode }) => (
  <div style={{ background: '#0B0C0E', padding: 40, borderRadius: 16, display: 'flex', flexWrap: 'wrap', gap: 16, alignItems: 'center' }}>
    {children}
  </div>
);

export const Bordered = () => (
  <Dark>
    <Eyebrow>Presença Digital Completa · Assinatura</Eyebrow>
  </Dark>
);

export const Plain = () => (
  <Dark>
    <Eyebrow bordered={false}>Bônus exclusivos</Eyebrow>
  </Dark>
);

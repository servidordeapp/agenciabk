import type { ReactNode } from 'react';
import { PriceDisplay } from 'agenciabk';

const Dark = ({ children }: { children: ReactNode }) => (
  <div style={{ background: '#0B0C0E', padding: 40, borderRadius: 16, display: 'flex', flexWrap: 'wrap', gap: 48, alignItems: 'flex-end' }}>
    {children}
  </div>
);

export const Hero = () => (
  <Dark>
    <PriceDisplay currency="R$" amount="190" period="/mês" size="lg" />
  </Dark>
);

export const CardPrice = () => (
  <Dark>
    <PriceDisplay currency="R$" amount="190" period="/mês" size="md" accent />
  </Dark>
);

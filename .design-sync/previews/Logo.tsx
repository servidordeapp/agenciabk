import type { ReactNode } from 'react';
import { Logo } from 'agenciabk';

const Dark = ({ children }: { children: ReactNode }) => (
  <div style={{ background: '#0B0C0E', padding: 40, borderRadius: 16, display: 'flex', gap: 40, alignItems: 'center' }}>
    {children}
  </div>
);

export const Default = () => (
  <Dark>
    <Logo />
  </Dark>
);

export const Large = () => (
  <Dark>
    <Logo size={32} />
  </Dark>
);

import type { ReactNode } from 'react';
import { SectionHeader } from 'agenciabk';

const Dark = ({ children }: { children: ReactNode }) => (
  <div style={{ background: '#0B0C0E', padding: 48, borderRadius: 16 }}>{children}</div>
);

const accent = { color: '#C8F04A' };

export const Centered = () => (
  <Dark>
    <SectionHeader
      eyebrow="O que você recebe"
      title={
        <>
          Uma máquina de credibilidade funcionando <span style={accent}>24h por dia</span>.
        </>
      }
    />
  </Dark>
);

export const WithSubtitle = () => (
  <Dark>
    <SectionHeader
      eyebrow="Bônus exclusivos"
      title={
        <>
          Um ecossistema digital <span style={accent}>imbatível</span>.
        </>
      }
      subtitle="Ferramentas que, sozinhas, custariam muito mais caro. Todas inclusas na sua assinatura."
    />
  </Dark>
);

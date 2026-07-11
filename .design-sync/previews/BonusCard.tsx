import type { ReactNode } from 'react';
import { BonusCard } from 'agenciabk';

const Dark = ({ children }: { children: ReactNode }) => (
  <div style={{ background: '#0B0C0E', padding: 40, borderRadius: 16, display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 20 }}>
    {children}
  </div>
);

const p = { margin: 0, fontFamily: "'Instrument Sans', sans-serif", fontSize: 15, lineHeight: 1.6, color: '#9CA0A8' } as const;

export const Bonuses = () => (
  <Dark>
    <BonusCard label="Bônus 1" tag="Incluso" title="E-mail Profissional Corporativo">
      <p style={p}>
        Um endereço como <strong style={{ color: '#F2F3F0' }}>contato@suaempresa.com.br</strong>. Credibilidade imediata em propostas e orçamentos.
      </p>
    </BonusCard>
    <BonusCard label="Bônus 2" tag="R$ 29,90/mês grátis" title="Review Catcher">
      <p style={p}>
        Blindagem de reputação no Google: clientes satisfeitos vão direto dar <strong style={{ color: '#F2F3F0' }}>5 estrelas</strong>.
      </p>
    </BonusCard>
  </Dark>
);

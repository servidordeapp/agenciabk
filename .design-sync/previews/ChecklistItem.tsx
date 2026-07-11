import type { ReactNode } from 'react';
import { ChecklistItem } from 'agenciabk';

const Dark = ({ children }: { children: ReactNode }) => (
  <div style={{ background: '#0B0C0E', padding: 40, borderRadius: 16, display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 40 }}>
    {children}
  </div>
);

const Col = ({ children }: { children: ReactNode }) => (
  <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>{children}</div>
);

export const Included = () => (
  <Dark>
    <Col>
      <ChecklistItem>Criação do site profissional</ChecklistItem>
      <ChecklistItem>Hospedagem de alta performance</ChecklistItem>
      <ChecklistItem>E-mail corporativo no seu Gmail</ChecklistItem>
      <ChecklistItem>Manutenção contínua e suporte</ChecklistItem>
    </Col>
    <Col>
      <ChecklistItem tone="cross">Ferramentas separadas e boletos por todo lado</ChecklistItem>
      <ChecklistItem tone="cross">E-mail @gmail que passa amadorismo</ChecklistItem>
      <ChecklistItem tone="cross">Sem controle sobre sua reputação no Google</ChecklistItem>
      <ChecklistItem tone="cross">Perder negócios para concorrentes</ChecklistItem>
    </Col>
  </Dark>
);

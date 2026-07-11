import type { ReactNode } from 'react';
import { FeatureCard } from 'agenciabk';

const Dark = ({ children }: { children: ReactNode }) => (
  <div style={{ background: '#0B0C0E', padding: 40, borderRadius: 16, display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 24 }}>
    {children}
  </div>
);

const Globe = (
  <svg width="22" height="22" viewBox="0 0 22 22" fill="none">
    <circle cx="11" cy="11" r="9" stroke="#0B0C0E" strokeWidth="1.8" />
    <ellipse cx="11" cy="11" rx="4" ry="9" stroke="#0B0C0E" strokeWidth="1.8" />
    <line x1="2" y1="11" x2="20" y2="11" stroke="#0B0C0E" strokeWidth="1.8" />
  </svg>
);

const Check = (
  <svg width="26" height="26" viewBox="0 0 26 26" fill="none">
    <circle cx="13" cy="13" r="10" stroke="#0B0C0E" strokeWidth="2" />
    <path d="M8.5 13 L11.5 16 L17.5 10" stroke="#0B0C0E" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

export const Deliverables = () => (
  <Dark>
    <FeatureCard
      icon={Globe}
      title="Site Profissional no Ar"
      description="Design moderno, responsivo e focado em conversão. Feito para transformar visitante em cliente."
    />
    <FeatureCard
      icon={Globe}
      title="Domínio Personalizado"
      description="O seu nome ou da sua empresa registrado oficialmente (ex: suaempresa.com.br)."
    />
  </Dark>
);

export const Centered = () => (
  <Dark>
    <FeatureCard
      iconShape="circle"
      centered
      icon={Check}
      title="Uptime 99.9%"
      description="Seu site e e-mails sempre disponíveis, apoiados por infraestrutura de ponta."
    />
    <FeatureCard
      iconShape="circle"
      centered
      icon={Check}
      title="Aprovação do design"
      description="O site só vai ao ar quando você aprovar a apresentação inicial."
    />
  </Dark>
);

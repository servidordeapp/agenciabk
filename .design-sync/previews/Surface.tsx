import type { ReactNode } from 'react';
import { Surface } from 'agenciabk';

const Dark = ({ children }: { children: ReactNode }) => (
  <div style={{ background: '#0B0C0E', padding: 40, borderRadius: 16, display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 24 }}>
    {children}
  </div>
);

const body = { fontFamily: "'Instrument Sans', sans-serif", color: '#9CA0A8', fontSize: 15, lineHeight: 1.6, margin: 0 } as const;
const heading = { fontFamily: "'Space Grotesk', sans-serif", color: '#F2F3F0', fontSize: 20, fontWeight: 600, margin: '0 0 10px' } as const;

export const Neutral = () => (
  <Dark>
    <Surface>
      <h3 style={heading}>Card padrão</h3>
      <p style={body}>Superfície escura neutra usada como base para todos os cards de conteúdo.</p>
    </Surface>
    <Surface accent>
      <h3 style={heading}>Card em destaque</h3>
      <p style={body}>Variante com borda acentuada e brilho suave para o plano recomendado.</p>
    </Surface>
  </Dark>
);

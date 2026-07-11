import type { ReactNode } from 'react';
import { Button } from 'agenciabk';

const Dark = ({ children }: { children: ReactNode }) => (
  <div
    style={{
      background: '#0B0C0E',
      padding: 40,
      borderRadius: 16,
      display: 'flex',
      flexWrap: 'wrap',
      gap: 20,
      alignItems: 'center',
    }}
  >
    {children}
  </div>
);

export const Primary = () => (
  <Dark>
    <Button href="#">Falar no WhatsApp</Button>
  </Dark>
);

export const Sizes = () => (
  <Dark>
    <Button size="sm" href="#">
      Pequeno
    </Button>
    <Button size="md" href="#">
      Médio
    </Button>
    <Button size="lg" href="#">
      Grande
    </Button>
    <Button size="xl" href="#">
      Extra
    </Button>
  </Dark>
);

export const Glow = () => (
  <Dark>
    <Button size="lg" glow href="#">
      Quero minha presença digital →
    </Button>
    <Button size="xl" glow="lg" href="#">
      Assinar agora →
    </Button>
  </Dark>
);

export const Outline = () => (
  <Dark>
    <Button variant="outline" href="#">
      Ver planos
    </Button>
  </Dark>
);

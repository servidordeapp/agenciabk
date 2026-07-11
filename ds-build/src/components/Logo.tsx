import type { CSSProperties } from 'react';

export interface LogoProps {
  /** Wordmark font size in px. */
  size?: number;
  style?: CSSProperties;
}

/**
 * AgenciaBK wordmark — "Agencia" in the foreground text color with an accent "BK".
 * Set in the display font.
 */
export function Logo({ size = 20, style }: LogoProps) {
  return (
    <div
      style={{
        fontFamily: 'var(--abk-font-display)',
        fontWeight: 700,
        fontSize: size,
        letterSpacing: '-0.02em',
        color: 'var(--abk-text)',
        ...style,
      }}
    >
      Agencia<span style={{ color: 'var(--abk-accent)' }}>BK</span>
    </div>
  );
}

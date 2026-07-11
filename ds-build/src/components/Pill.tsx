import type { CSSProperties, ReactNode } from 'react';

export type PillVariant = 'solid' | 'soft';

export interface PillProps {
  /** `solid` = filled accent (e.g. "Incluso", "Recomendado"); `soft` = accent text only. */
  variant?: PillVariant;
  /** Uppercase the label with wide tracking (used for badges like "Recomendado"). */
  uppercase?: boolean;
  children?: ReactNode;
  style?: CSSProperties;
}

/**
 * Compact status badge. Filled accent chip for inclusion/recommendation flags, or a
 * soft accent-text label for numbering ("Bônus 1").
 */
export function Pill({ variant = 'solid', uppercase = false, children, style }: PillProps) {
  const solid = variant === 'solid';
  const css: CSSProperties = {
    display: 'inline-block',
    fontFamily: 'var(--abk-font-body)',
    fontSize: 12,
    fontWeight: uppercase ? 700 : 600,
    letterSpacing: uppercase ? '0.08em' : undefined,
    textTransform: uppercase ? 'uppercase' : undefined,
    color: solid ? 'var(--abk-accent-ink)' : 'var(--abk-accent)',
    background: solid ? 'var(--abk-accent)' : 'transparent',
    padding: solid ? '4px 12px' : 0,
    borderRadius: 'var(--abk-radius-pill)',
    ...style,
  };
  return <span style={css}>{children}</span>;
}

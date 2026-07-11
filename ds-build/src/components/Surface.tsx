import type { CSSProperties, ReactNode } from 'react';

export type SurfaceRadius = 'md' | 'lg' | 'xl';

export interface SurfaceProps {
  /** Accent-tinted border + soft glow (used for highlighted/recommended cards). */
  accent?: boolean;
  /** Corner radius token. */
  radius?: SurfaceRadius;
  /** Inner padding in px. */
  padding?: number;
  children?: ReactNode;
  style?: CSSProperties;
}

const RADII: Record<SurfaceRadius, string> = {
  md: 'var(--abk-radius-md)',
  lg: 'var(--abk-radius-lg)',
  xl: 'var(--abk-radius-xl)',
};

/**
 * Base surface panel — the dark card container every content card is built on.
 * Neutral by default; `accent` promotes it to the highlighted variant.
 */
export function Surface({
  accent = false,
  radius = 'lg',
  padding = 40,
  children,
  style,
}: SurfaceProps) {
  const css: CSSProperties = {
    background: accent
      ? 'linear-gradient(180deg, rgba(200,240,74,0.07) 0%, rgba(200,240,74,0.01) 100%), var(--abk-surface)'
      : 'var(--abk-surface)',
    border: accent
      ? '1px solid var(--abk-accent-border-strong)'
      : '1px solid var(--abk-border)',
    borderRadius: RADII[radius],
    boxShadow: accent ? '0 0 60px rgba(200,240,74,0.08)' : undefined,
    padding,
    ...style,
  };
  return <div style={css}>{children}</div>;
}

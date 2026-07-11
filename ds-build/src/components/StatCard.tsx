import type { CSSProperties, ReactNode } from 'react';

export interface StatCardProps {
  /** The headline figure, e.g. "90%", "3s", "24/7". Rendered large in the display font. */
  value: ReactNode;
  /** Supporting caption beneath the figure. */
  label: ReactNode;
  style?: CSSProperties;
}

/**
 * Statistic card — an oversized accent figure over a muted caption, centered in a
 * dark surface. Used in the "nova realidade do mercado" stat row.
 */
export function StatCard({ value, label, style }: StatCardProps) {
  const card: CSSProperties = {
    background: 'var(--abk-surface)',
    border: '1px solid var(--abk-border)',
    borderRadius: 'var(--abk-radius-md)',
    padding: '36px 24px',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    gap: 8,
    textAlign: 'center',
    ...style,
  };
  return (
    <div style={card}>
      <div
        style={{
          fontFamily: 'var(--abk-font-display)',
          fontSize: 44,
          fontWeight: 700,
          letterSpacing: '-0.02em',
          color: 'var(--abk-accent)',
        }}
      >
        {value}
      </div>
      <p
        style={{
          margin: 0,
          fontFamily: 'var(--abk-font-body)',
          fontSize: 15,
          lineHeight: 1.5,
          color: 'var(--abk-text-muted)',
        }}
      >
        {label}
      </p>
    </div>
  );
}

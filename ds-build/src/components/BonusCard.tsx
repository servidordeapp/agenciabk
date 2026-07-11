import type { CSSProperties, ReactNode } from 'react';

export interface BonusCardProps {
  /** Soft accent label, e.g. "Bônus 1". */
  label: ReactNode;
  /** Filled status pill on the right, e.g. "Incluso" or "R$ 29,90/mês grátis". */
  tag?: ReactNode;
  /** Bonus title in the display font. */
  title: ReactNode;
  /** Body content (one or more paragraphs / nodes). */
  children?: ReactNode;
  style?: CSSProperties;
}

/**
 * Bonus card — accent-bordered surface with a labeled header row (numbering + status
 * pill), title, and body. Used in the "Bônus exclusivos" grid.
 */
export function BonusCard({ label, tag, title, children, style }: BonusCardProps) {
  const card: CSSProperties = {
    background: 'var(--abk-surface)',
    border: '1px solid var(--abk-accent-border-soft)',
    borderRadius: 'var(--abk-radius-md)',
    padding: 32,
    display: 'flex',
    flexDirection: 'column',
    gap: 14,
    ...style,
  };
  return (
    <div style={card}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <span
          style={{
            fontFamily: 'var(--abk-font-body)',
            fontSize: 12,
            fontWeight: 600,
            letterSpacing: '0.1em',
            textTransform: 'uppercase',
            color: 'var(--abk-accent)',
          }}
        >
          {label}
        </span>
        {tag !== undefined && (
          <span
            style={{
              fontFamily: 'var(--abk-font-body)',
              fontSize: 12,
              fontWeight: 600,
              color: 'var(--abk-accent-ink)',
              background: 'var(--abk-accent)',
              padding: '4px 12px',
              borderRadius: 'var(--abk-radius-pill)',
            }}
          >
            {tag}
          </span>
        )}
      </div>
      <h3
        style={{
          margin: 0,
          fontFamily: 'var(--abk-font-display)',
          fontSize: 22,
          fontWeight: 600,
          color: 'var(--abk-text)',
        }}
      >
        {title}
      </h3>
      {children}
    </div>
  );
}

import type { CSSProperties, ReactNode } from 'react';

export type FeatureIconShape = 'rounded' | 'circle';

export interface FeatureCardProps {
  /** Icon node rendered inside the accent tile (e.g. an inline SVG in `--abk-accent-ink`). */
  icon?: ReactNode;
  /** Shape of the icon tile. `rounded` = squircle (deliverables), `circle` = round (guarantees). */
  iconShape?: FeatureIconShape;
  /** Card title in the display font. */
  title: ReactNode;
  /** Body copy. */
  description?: ReactNode;
  /** Center-align the contents (guarantee cards) instead of left-align (deliverable cards). */
  centered?: boolean;
  style?: CSSProperties;
}

/**
 * Feature / deliverable card — accent icon tile, title, and description on a dark
 * surface. Powers the "O que você recebe" and "Garantia tripla" grids.
 */
export function FeatureCard({
  icon,
  iconShape = 'rounded',
  title,
  description,
  centered = false,
  style,
}: FeatureCardProps) {
  const circle = iconShape === 'circle';
  const card: CSSProperties = {
    background: 'var(--abk-surface)',
    border: '1px solid var(--abk-border)',
    borderRadius: 'var(--abk-radius-lg)',
    padding: centered ? '44px 32px' : 40,
    display: 'flex',
    flexDirection: 'column',
    alignItems: centered ? 'center' : 'flex-start',
    textAlign: centered ? 'center' : 'left',
    gap: centered ? 16 : 18,
    ...style,
  };
  return (
    <div style={card}>
      <div
        style={{
          width: circle ? 64 : 48,
          height: circle ? 64 : 48,
          borderRadius: circle ? '50%' : 'var(--abk-radius-sm)',
          background: 'var(--abk-accent)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          flexShrink: 0,
        }}
      >
        {icon}
      </div>
      <h3
        style={{
          margin: 0,
          fontFamily: 'var(--abk-font-display)',
          fontSize: 24,
          fontWeight: 600,
          color: 'var(--abk-text)',
        }}
      >
        {title}
      </h3>
      {description !== undefined && (
        <p
          style={{
            margin: 0,
            fontFamily: 'var(--abk-font-body)',
            fontSize: 16,
            lineHeight: 1.6,
            color: 'var(--abk-text-muted)',
          }}
        >
          {description}
        </p>
      )}
    </div>
  );
}

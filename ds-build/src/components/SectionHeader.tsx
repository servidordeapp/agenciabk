import type { CSSProperties, ReactNode } from 'react';
import { Eyebrow } from './Eyebrow';

export interface SectionHeaderProps {
  /** Eyebrow label above the heading. */
  eyebrow?: ReactNode;
  /** Section heading. Supports inline `<span>` accent highlights in the children. */
  title: ReactNode;
  /** Optional muted subtitle below the heading. */
  subtitle?: ReactNode;
  /** Center-align the block (the page default) vs left-align. */
  centered?: boolean;
  style?: CSSProperties;
}

/**
 * Section header — eyebrow + large display heading + optional subtitle. The standard
 * lead-in for every content section on the AgenciaBK page.
 */
export function SectionHeader({
  eyebrow,
  title,
  subtitle,
  centered = true,
  style,
}: SectionHeaderProps) {
  const wrap: CSSProperties = {
    display: 'flex',
    flexDirection: 'column',
    alignItems: centered ? 'center' : 'flex-start',
    textAlign: centered ? 'center' : 'left',
    gap: 24,
    ...style,
  };
  return (
    <div style={wrap}>
      {eyebrow !== undefined && <Eyebrow>{eyebrow}</Eyebrow>}
      <h2
        style={{
          margin: 0,
          fontFamily: 'var(--abk-font-display)',
          fontSize: 52,
          lineHeight: 1.1,
          letterSpacing: '-0.03em',
          fontWeight: 700,
          color: 'var(--abk-text)',
          textWrap: 'balance',
        }}
      >
        {title}
      </h2>
      {subtitle !== undefined && (
        <p
          style={{
            margin: 0,
            fontFamily: 'var(--abk-font-body)',
            fontSize: 18,
            lineHeight: 1.65,
            color: 'var(--abk-text-muted)',
            maxWidth: 731,
          }}
        >
          {subtitle}
        </p>
      )}
    </div>
  );
}

import type { CSSProperties, ReactNode } from 'react';

export type PriceSize = 'md' | 'lg';

export interface PriceDisplayProps {
  /** Currency prefix, e.g. "R$". */
  currency?: ReactNode;
  /** The amount, e.g. "190". Rendered oversized in the display font. */
  amount: ReactNode;
  /** Period suffix, e.g. "/mês". */
  period?: ReactNode;
  /** `lg` = hero pricing block; `md` = inline card price. */
  size?: PriceSize;
  /** Tint the amount with the accent color (used in the comparison card). */
  accent?: boolean;
  style?: CSSProperties;
}

/**
 * Price display — currency, a large numeric amount, and a period suffix on a shared
 * baseline. Used in the pricing card and the standalone price section.
 */
export function PriceDisplay({
  currency = 'R$',
  amount,
  period,
  size = 'lg',
  accent = false,
  style,
}: PriceDisplayProps) {
  const amountSize = size === 'lg' ? 96 : 52;
  const affixSize = size === 'lg' ? 24 : 17;
  const display = 'var(--abk-font-display)';
  return (
    <div style={{ display: 'flex', alignItems: 'baseline', gap: 8, ...style }}>
      {currency !== undefined && (
        <span
          style={{
            fontFamily: display,
            fontSize: affixSize,
            fontWeight: 600,
            color: 'var(--abk-text-muted)',
          }}
        >
          {currency}
        </span>
      )}
      <span
        style={{
          fontFamily: display,
          fontSize: amountSize,
          fontWeight: 700,
          letterSpacing: '-0.04em',
          lineHeight: 1,
          color: accent ? 'var(--abk-accent)' : 'var(--abk-text)',
        }}
      >
        {amount}
      </span>
      {period !== undefined && (
        <span
          style={{
            fontFamily: display,
            fontSize: affixSize,
            fontWeight: 600,
            color: 'var(--abk-text-muted)',
          }}
        >
          {period}
        </span>
      )}
    </div>
  );
}

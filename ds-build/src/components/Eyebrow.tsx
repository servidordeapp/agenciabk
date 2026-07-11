import type { CSSProperties, ReactNode } from 'react';

export interface EyebrowProps {
  /** Label text. Rendered uppercase with tracked letter-spacing. */
  children?: ReactNode;
  /** Draw the accent pill border. Defaults to `true`; `false` = borderless accent label. */
  bordered?: boolean;
  style?: CSSProperties;
}

/**
 * Small uppercase section label ("eyebrow"). Accent-colored, optionally wrapped in a
 * pill border. Sits above nearly every section heading on the AgenciaBK page.
 */
export function Eyebrow({ children, bordered = true, style }: EyebrowProps) {
  const css: CSSProperties = {
    display: 'inline-block',
    fontFamily: 'var(--abk-font-body)',
    fontSize: 13,
    fontWeight: 600,
    letterSpacing: '0.14em',
    textTransform: 'uppercase',
    color: 'var(--abk-accent)',
    border: bordered ? '1px solid var(--abk-accent-border)' : 'none',
    padding: bordered ? '8px 16px' : 0,
    borderRadius: 'var(--abk-radius-pill)',
    ...style,
  };
  return <div style={css}>{children}</div>;
}

import type { CSSProperties, ReactNode } from 'react';

export type ChecklistTone = 'check' | 'cross';

export interface ChecklistItemProps {
  /** `check` = accent ✓ (included / positive); `cross` = danger ✕ (excluded / negative). */
  tone?: ChecklistTone;
  children?: ReactNode;
  style?: CSSProperties;
}

/**
 * Single checklist row — a colored ✓/✕ marker beside a line of copy. Builds the
 * inclusion lists and the "dois caminhos" comparison columns.
 */
export function ChecklistItem({ tone = 'check', children, style }: ChecklistItemProps) {
  const isCheck = tone === 'check';
  const css: CSSProperties = {
    display: 'flex',
    gap: 12,
    alignItems: 'center',
    fontFamily: 'var(--abk-font-body)',
    fontSize: 15,
    lineHeight: 1.5,
    color: isCheck ? 'var(--abk-text)' : 'var(--abk-text-muted)',
    ...style,
  };
  return (
    <div style={css}>
      <span
        style={{
          color: isCheck ? 'var(--abk-accent)' : 'var(--abk-danger)',
          fontWeight: 700,
          flexShrink: 0,
        }}
      >
        {isCheck ? '✓' : '✕'}
      </span>
      {children}
    </div>
  );
}

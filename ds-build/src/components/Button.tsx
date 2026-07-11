import type { CSSProperties, ReactNode, MouseEventHandler } from 'react';

export type ButtonSize = 'sm' | 'md' | 'lg' | 'xl';
export type ButtonVariant = 'primary' | 'outline';

export interface ButtonProps {
  /** Visual style. `primary` = lime accent fill (the main CTA); `outline` = bordered ghost. */
  variant?: ButtonVariant;
  /** Size preset controlling padding and font-size. */
  size?: ButtonSize;
  /** Accent glow shadow. `true` = medium halo, `'lg'` = large halo. */
  glow?: boolean | 'lg';
  /** When set, renders as an `<a>` instead of a `<button>`. */
  href?: string;
  onClick?: MouseEventHandler<HTMLElement>;
  children?: ReactNode;
  style?: CSSProperties;
}

const SIZES: Record<ButtonSize, CSSProperties> = {
  sm: { padding: '10px 20px', fontSize: 14 },
  md: { padding: '16px 32px', fontSize: 16 },
  lg: { padding: '18px 36px', fontSize: 17 },
  xl: { padding: '22px 48px', fontSize: 19 },
};

/**
 * Primary call-to-action button. Pill-shaped lime accent control used across the
 * AgenciaBK landing page (WhatsApp CTAs, "Assinar agora", etc.).
 */
export function Button({
  variant = 'primary',
  size = 'md',
  glow = false,
  href,
  onClick,
  children,
  style,
}: ButtonProps) {
  const isPrimary = variant === 'primary';
  const glowShadow =
    glow === 'lg'
      ? '0 0 60px rgba(200,240,74,0.3)'
      : glow
        ? '0 0 40px rgba(200,240,74,0.25)'
        : undefined;

  const css: CSSProperties = {
    display: 'inline-block',
    fontFamily: 'var(--abk-font-display)',
    fontWeight: 600,
    lineHeight: 1,
    textAlign: 'center',
    textDecoration: 'none',
    borderRadius: 'var(--abk-radius-pill)',
    cursor: 'pointer',
    transition: 'background .2s ease, box-shadow .2s ease, color .2s ease',
    background: isPrimary ? 'var(--abk-accent)' : 'transparent',
    color: isPrimary ? 'var(--abk-accent-ink)' : 'var(--abk-accent)',
    border: isPrimary ? 'none' : '1px solid var(--abk-accent-border)',
    boxShadow: glowShadow,
    ...SIZES[size],
    ...style,
  };

  if (href !== undefined) {
    return (
      <a href={href} onClick={onClick} style={css}>
        {children}
      </a>
    );
  }
  return (
    <button type="button" onClick={onClick} style={css}>
      {children}
    </button>
  );
}

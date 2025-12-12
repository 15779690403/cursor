/**
 * @fileoverview Button component with various styles and states.
 * @module components/Button
 * @description A versatile button component supporting multiple variants,
 * sizes, and states. Follows accessibility best practices.
 */

import React from 'react';
import type { BaseComponentProps, DisableableProps, LoadableProps, Size, ColorVariant } from '../types';

// ============================================================================
// Types and Interfaces
// ============================================================================

/**
 * Button variant types.
 * @typedef {'solid' | 'outline' | 'ghost' | 'link'} ButtonVariant
 */
export type ButtonVariant = 'solid' | 'outline' | 'ghost' | 'link';

/**
 * Props for the Button component.
 * @interface ButtonProps
 * @extends BaseComponentProps
 * @extends DisableableProps
 * @extends LoadableProps
 */
export interface ButtonProps
  extends BaseComponentProps,
    DisableableProps,
    LoadableProps,
    React.ButtonHTMLAttributes<HTMLButtonElement> {
  /**
   * The content to display inside the button.
   */
  children: React.ReactNode;

  /**
   * The visual style variant of the button.
   * @default 'solid'
   */
  variant?: ButtonVariant;

  /**
   * The color scheme of the button.
   * @default 'primary'
   */
  color?: ColorVariant;

  /**
   * The size of the button.
   * @default 'md'
   */
  size?: Size;

  /**
   * Whether the button should take up the full width of its container.
   * @default false
   */
  fullWidth?: boolean;

  /**
   * Icon to display before the button text.
   */
  leftIcon?: React.ReactNode;

  /**
   * Icon to display after the button text.
   */
  rightIcon?: React.ReactNode;

  /**
   * Click handler for the button.
   */
  onClick?: (event: React.MouseEvent<HTMLButtonElement>) => void;
}

// ============================================================================
// Component Implementation
// ============================================================================

/**
 * A versatile button component with multiple variants, sizes, and states.
 *
 * @component
 * @param {ButtonProps} props - The component props
 * @returns {React.ReactElement} The rendered button element
 *
 * @example
 * Basic usage:
 * ```tsx
 * <Button onClick={() => console.log('Clicked!')}>
 *   Click Me
 * </Button>
 * ```
 *
 * @example
 * Different variants:
 * ```tsx
 * <Button variant="solid" color="primary">Solid Button</Button>
 * <Button variant="outline" color="secondary">Outline Button</Button>
 * <Button variant="ghost" color="error">Ghost Button</Button>
 * <Button variant="link" color="info">Link Button</Button>
 * ```
 *
 * @example
 * Different sizes:
 * ```tsx
 * <Button size="xs">Extra Small</Button>
 * <Button size="sm">Small</Button>
 * <Button size="md">Medium (Default)</Button>
 * <Button size="lg">Large</Button>
 * <Button size="xl">Extra Large</Button>
 * ```
 *
 * @example
 * With icons:
 * ```tsx
 * <Button leftIcon={<SearchIcon />}>
 *   Search
 * </Button>
 *
 * <Button rightIcon={<ArrowRightIcon />}>
 *   Next
 * </Button>
 *
 * <Button leftIcon={<PlusIcon />} rightIcon={<ChevronDownIcon />}>
 *   Add Item
 * </Button>
 * ```
 *
 * @example
 * Loading state:
 * ```tsx
 * <Button loading>
 *   Submitting...
 * </Button>
 *
 * <Button loading loadingIndicator={<CustomSpinner />}>
 *   Custom Loading
 * </Button>
 * ```
 *
 * @example
 * Full width:
 * ```tsx
 * <Button fullWidth>
 *   Full Width Button
 * </Button>
 * ```
 *
 * @example
 * Disabled state:
 * ```tsx
 * <Button disabled>
 *   Cannot Click
 * </Button>
 * ```
 *
 * @example
 * Form submit button:
 * ```tsx
 * <form onSubmit={handleSubmit}>
 *   <Button type="submit" color="success">
 *     Submit Form
 *   </Button>
 * </form>
 * ```
 *
 * @since 1.0.0
 * @category Components
 * @public
 */
export const Button: React.FC<ButtonProps> = ({
  children,
  variant = 'solid',
  color = 'primary',
  size = 'md',
  fullWidth = false,
  leftIcon,
  rightIcon,
  disabled = false,
  loading = false,
  loadingIndicator,
  className,
  style,
  type = 'button',
  onClick,
  ...rest
}) => {
  // Size mappings for padding and font size
  const sizeStyles: Record<Size, React.CSSProperties> = {
    xs: { padding: '4px 8px', fontSize: '12px' },
    sm: { padding: '6px 12px', fontSize: '14px' },
    md: { padding: '8px 16px', fontSize: '16px' },
    lg: { padding: '12px 24px', fontSize: '18px' },
    xl: { padding: '16px 32px', fontSize: '20px' },
  };

  // Color mappings
  const colorStyles: Record<ColorVariant, { bg: string; text: string; border: string }> = {
    primary: { bg: '#3b82f6', text: '#ffffff', border: '#3b82f6' },
    secondary: { bg: '#6b7280', text: '#ffffff', border: '#6b7280' },
    success: { bg: '#10b981', text: '#ffffff', border: '#10b981' },
    warning: { bg: '#f59e0b', text: '#000000', border: '#f59e0b' },
    error: { bg: '#ef4444', text: '#ffffff', border: '#ef4444' },
    info: { bg: '#06b6d4', text: '#ffffff', border: '#06b6d4' },
    neutral: { bg: '#374151', text: '#ffffff', border: '#374151' },
  };

  // Build styles based on variant
  const getVariantStyles = (): React.CSSProperties => {
    const colors = colorStyles[color];
    
    switch (variant) {
      case 'solid':
        return {
          backgroundColor: colors.bg,
          color: colors.text,
          border: `2px solid ${colors.border}`,
        };
      case 'outline':
        return {
          backgroundColor: 'transparent',
          color: colors.bg,
          border: `2px solid ${colors.border}`,
        };
      case 'ghost':
        return {
          backgroundColor: 'transparent',
          color: colors.bg,
          border: '2px solid transparent',
        };
      case 'link':
        return {
          backgroundColor: 'transparent',
          color: colors.bg,
          border: 'none',
          textDecoration: 'underline',
        };
      default:
        return {};
    }
  };

  const baseStyles: React.CSSProperties = {
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: 'center',
    gap: '8px',
    borderRadius: '6px',
    fontWeight: 500,
    cursor: disabled || loading ? 'not-allowed' : 'pointer',
    opacity: disabled ? 0.5 : 1,
    transition: 'all 0.2s ease',
    width: fullWidth ? '100%' : 'auto',
    ...sizeStyles[size],
    ...getVariantStyles(),
    ...style,
  };

  const handleClick = (event: React.MouseEvent<HTMLButtonElement>) => {
    if (disabled || loading) {
      event.preventDefault();
      return;
    }
    onClick?.(event);
  };

  // Default loading indicator
  const defaultLoadingIndicator = (
    <span
      style={{
        display: 'inline-block',
        width: '1em',
        height: '1em',
        border: '2px solid currentColor',
        borderRightColor: 'transparent',
        borderRadius: '50%',
        animation: 'spin 0.75s linear infinite',
      }}
    />
  );

  return (
    <button
      type={type}
      className={className}
      style={baseStyles}
      disabled={disabled || loading}
      onClick={handleClick}
      aria-busy={loading}
      aria-disabled={disabled || loading}
      {...rest}
    >
      {loading && (loadingIndicator || defaultLoadingIndicator)}
      {!loading && leftIcon}
      <span>{children}</span>
      {!loading && rightIcon}
    </button>
  );
};

Button.displayName = 'Button';

export default Button;

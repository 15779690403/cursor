/**
 * @fileoverview Card component for content containers.
 * @module components/Card
 * @description A versatile card component for grouping related content
 * with optional header, body, and footer sections.
 */

import React from 'react';
import type { BaseComponentProps } from '../types';

// ============================================================================
// Types and Interfaces
// ============================================================================

/**
 * Card elevation levels.
 * @typedef {'none' | 'sm' | 'md' | 'lg' | 'xl'} CardElevation
 */
export type CardElevation = 'none' | 'sm' | 'md' | 'lg' | 'xl';

/**
 * Props for the Card component.
 * @interface CardProps
 * @extends BaseComponentProps
 */
export interface CardProps extends BaseComponentProps {
  /**
   * The content to display inside the card.
   */
  children: React.ReactNode;

  /**
   * The elevation (shadow depth) of the card.
   * @default 'md'
   */
  elevation?: CardElevation;

  /**
   * Whether the card has a border.
   * @default true
   */
  bordered?: boolean;

  /**
   * Whether the card is hoverable (shows hover effect).
   * @default false
   */
  hoverable?: boolean;

  /**
   * Whether the card should take up the full width.
   * @default false
   */
  fullWidth?: boolean;

  /**
   * Custom padding for the card.
   * @default '0'
   */
  padding?: string | number;

  /**
   * Border radius for the card.
   * @default '8px'
   */
  borderRadius?: string | number;

  /**
   * Click handler for the card.
   */
  onClick?: (event: React.MouseEvent<HTMLDivElement>) => void;
}

/**
 * Props for Card sub-components.
 * @interface CardSectionProps
 */
export interface CardSectionProps extends BaseComponentProps {
  children: React.ReactNode;
}

/**
 * Props for the CardMedia component.
 * @interface CardMediaProps
 * @extends BaseComponentProps
 */
export interface CardMediaProps extends BaseComponentProps {
  /**
   * The source URL of the media.
   */
  src: string;

  /**
   * Alt text for the media.
   */
  alt?: string;

  /**
   * The height of the media.
   * @default '200px'
   */
  height?: string | number;

  /**
   * How the media should fit within its container.
   * @default 'cover'
   */
  objectFit?: 'cover' | 'contain' | 'fill' | 'none';
}

// ============================================================================
// Sub-components
// ============================================================================

/**
 * Header section of the Card.
 *
 * @component
 * @param {CardSectionProps} props - The component props
 * @returns {React.ReactElement} The rendered header element
 *
 * @example
 * ```tsx
 * <Card.Header>
 *   <h3>Card Title</h3>
 * </Card.Header>
 * ```
 */
export const CardHeader: React.FC<CardSectionProps> = ({ children, className, style }) => {
  const headerStyles: React.CSSProperties = {
    padding: '16px 20px',
    borderBottom: '1px solid #e5e7eb',
    fontWeight: 600,
    ...style,
  };

  return (
    <div className={className} style={headerStyles}>
      {children}
    </div>
  );
};

/**
 * Body section of the Card.
 *
 * @component
 * @param {CardSectionProps} props - The component props
 * @returns {React.ReactElement} The rendered body element
 *
 * @example
 * ```tsx
 * <Card.Body>
 *   <p>Card content goes here.</p>
 * </Card.Body>
 * ```
 */
export const CardBody: React.FC<CardSectionProps> = ({ children, className, style }) => {
  const bodyStyles: React.CSSProperties = {
    padding: '20px',
    ...style,
  };

  return (
    <div className={className} style={bodyStyles}>
      {children}
    </div>
  );
};

/**
 * Footer section of the Card.
 *
 * @component
 * @param {CardSectionProps} props - The component props
 * @returns {React.ReactElement} The rendered footer element
 *
 * @example
 * ```tsx
 * <Card.Footer>
 *   <Button>Action</Button>
 * </Card.Footer>
 * ```
 */
export const CardFooter: React.FC<CardSectionProps> = ({ children, className, style }) => {
  const footerStyles: React.CSSProperties = {
    padding: '16px 20px',
    borderTop: '1px solid #e5e7eb',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'flex-end',
    gap: '12px',
    ...style,
  };

  return (
    <div className={className} style={footerStyles}>
      {children}
    </div>
  );
};

/**
 * Media section of the Card for images or videos.
 *
 * @component
 * @param {CardMediaProps} props - The component props
 * @returns {React.ReactElement} The rendered media element
 *
 * @example
 * ```tsx
 * <Card.Media
 *   src="/images/hero.jpg"
 *   alt="Hero image"
 *   height="250px"
 * />
 * ```
 */
export const CardMedia: React.FC<CardMediaProps> = ({
  src,
  alt = '',
  height = '200px',
  objectFit = 'cover',
  className,
  style,
}) => {
  const mediaStyles: React.CSSProperties = {
    width: '100%',
    height: typeof height === 'number' ? `${height}px` : height,
    objectFit,
    display: 'block',
    ...style,
  };

  return <img src={src} alt={alt} className={className} style={mediaStyles} />;
};

// ============================================================================
// Main Component
// ============================================================================

/**
 * A versatile card component for grouping related content.
 *
 * @component
 * @param {CardProps} props - The component props
 * @returns {React.ReactElement} The rendered card element
 *
 * @example
 * Basic card:
 * ```tsx
 * <Card>
 *   <Card.Body>
 *     <p>Simple card content</p>
 *   </Card.Body>
 * </Card>
 * ```
 *
 * @example
 * Card with all sections:
 * ```tsx
 * <Card>
 *   <Card.Header>
 *     <h3>Card Title</h3>
 *   </Card.Header>
 *   <Card.Body>
 *     <p>This is the card body content.</p>
 *   </Card.Body>
 *   <Card.Footer>
 *     <Button variant="ghost">Cancel</Button>
 *     <Button>Save</Button>
 *   </Card.Footer>
 * </Card>
 * ```
 *
 * @example
 * Card with media:
 * ```tsx
 * <Card>
 *   <Card.Media
 *     src="/images/product.jpg"
 *     alt="Product image"
 *     height="200px"
 *   />
 *   <Card.Body>
 *     <h3>Product Name</h3>
 *     <p>Product description goes here.</p>
 *   </Card.Body>
 *   <Card.Footer>
 *     <span>$99.99</span>
 *     <Button>Add to Cart</Button>
 *   </Card.Footer>
 * </Card>
 * ```
 *
 * @example
 * Hoverable clickable card:
 * ```tsx
 * <Card
 *   hoverable
 *   onClick={() => router.push('/details')}
 *   style={{ cursor: 'pointer' }}
 * >
 *   <Card.Body>
 *     Click me to navigate
 *   </Card.Body>
 * </Card>
 * ```
 *
 * @example
 * Different elevations:
 * ```tsx
 * <Card elevation="none">No shadow</Card>
 * <Card elevation="sm">Small shadow</Card>
 * <Card elevation="md">Medium shadow (default)</Card>
 * <Card elevation="lg">Large shadow</Card>
 * <Card elevation="xl">Extra large shadow</Card>
 * ```
 *
 * @example
 * Profile card pattern:
 * ```tsx
 * <Card style={{ maxWidth: '300px' }}>
 *   <Card.Media
 *     src={user.avatar}
 *     alt={user.name}
 *     height="150px"
 *   />
 *   <Card.Body>
 *     <h3 style={{ margin: 0 }}>{user.name}</h3>
 *     <p style={{ color: '#6b7280', margin: '4px 0' }}>{user.title}</p>
 *     <p style={{ fontSize: '14px' }}>{user.bio}</p>
 *   </Card.Body>
 *   <Card.Footer style={{ justifyContent: 'center' }}>
 *     <Button variant="outline">View Profile</Button>
 *     <Button>Follow</Button>
 *   </Card.Footer>
 * </Card>
 * ```
 *
 * @since 1.0.0
 * @category Components
 * @public
 */
export const Card: React.FC<CardProps> & {
  Header: typeof CardHeader;
  Body: typeof CardBody;
  Footer: typeof CardFooter;
  Media: typeof CardMedia;
} = ({
  children,
  elevation = 'md',
  bordered = true,
  hoverable = false,
  fullWidth = false,
  padding = '0',
  borderRadius = '8px',
  className,
  style,
  onClick,
}) => {
  // Shadow mappings
  const shadows: Record<CardElevation, string> = {
    none: 'none',
    sm: '0 1px 2px 0 rgba(0, 0, 0, 0.05)',
    md: '0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)',
    lg: '0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05)',
    xl: '0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)',
  };

  const cardStyles: React.CSSProperties = {
    backgroundColor: '#ffffff',
    borderRadius: typeof borderRadius === 'number' ? `${borderRadius}px` : borderRadius,
    border: bordered ? '1px solid #e5e7eb' : 'none',
    boxShadow: shadows[elevation],
    padding: typeof padding === 'number' ? `${padding}px` : padding,
    width: fullWidth ? '100%' : 'auto',
    overflow: 'hidden',
    transition: hoverable ? 'box-shadow 0.2s ease, transform 0.2s ease' : undefined,
    cursor: onClick ? 'pointer' : undefined,
    ...style,
  };

  const handleMouseEnter = (e: React.MouseEvent<HTMLDivElement>) => {
    if (hoverable) {
      e.currentTarget.style.boxShadow = shadows.lg;
      e.currentTarget.style.transform = 'translateY(-2px)';
    }
  };

  const handleMouseLeave = (e: React.MouseEvent<HTMLDivElement>) => {
    if (hoverable) {
      e.currentTarget.style.boxShadow = shadows[elevation];
      e.currentTarget.style.transform = 'translateY(0)';
    }
  };

  return (
    <div
      className={className}
      style={cardStyles}
      onClick={onClick}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      role={onClick ? 'button' : undefined}
      tabIndex={onClick ? 0 : undefined}
    >
      {children}
    </div>
  );
};

// Attach sub-components
Card.Header = CardHeader;
Card.Body = CardBody;
Card.Footer = CardFooter;
Card.Media = CardMedia;

Card.displayName = 'Card';

export default Card;

/**
 * @fileoverview Modal component for dialogs and overlays.
 * @module components/Modal
 * @description A flexible modal component with customizable animations,
 * sizes, and accessibility features following WAI-ARIA best practices.
 */

import React, { useEffect, useCallback, useRef } from 'react';
import type { BaseComponentProps, Size } from '../types';

// ============================================================================
// Types and Interfaces
// ============================================================================

/**
 * Props for the Modal component.
 * @interface ModalProps
 * @extends BaseComponentProps
 */
export interface ModalProps extends BaseComponentProps {
  /**
   * Whether the modal is currently open.
   */
  isOpen: boolean;

  /**
   * Callback fired when the modal should close.
   */
  onClose: () => void;

  /**
   * The content to display inside the modal.
   */
  children: React.ReactNode;

  /**
   * The title of the modal (for accessibility).
   */
  title?: string;

  /**
   * The size of the modal.
   * @default 'md'
   */
  size?: Size | 'full';

  /**
   * Whether clicking the overlay closes the modal.
   * @default true
   */
  closeOnOverlayClick?: boolean;

  /**
   * Whether pressing Escape closes the modal.
   * @default true
   */
  closeOnEscape?: boolean;

  /**
   * Whether to show the close button.
   * @default true
   */
  showCloseButton?: boolean;

  /**
   * Whether to center the modal vertically.
   * @default true
   */
  centered?: boolean;

  /**
   * Whether to block scrolling on the body when open.
   * @default true
   */
  blockScroll?: boolean;

  /**
   * Custom overlay styles.
   */
  overlayStyle?: React.CSSProperties;

  /**
   * Custom content container styles.
   */
  contentStyle?: React.CSSProperties;

  /**
   * Callback fired when the modal has fully opened.
   */
  onAfterOpen?: () => void;

  /**
   * Callback fired when the modal has fully closed.
   */
  onAfterClose?: () => void;

  /**
   * ARIA label for the modal.
   */
  ariaLabel?: string;

  /**
   * ARIA description ID for the modal.
   */
  ariaDescribedBy?: string;
}

/**
 * Props for the ModalHeader component.
 * @interface ModalHeaderProps
 */
export interface ModalHeaderProps extends BaseComponentProps {
  children: React.ReactNode;
  onClose?: () => void;
  showCloseButton?: boolean;
}

/**
 * Props for the ModalBody component.
 * @interface ModalBodyProps
 */
export interface ModalBodyProps extends BaseComponentProps {
  children: React.ReactNode;
}

/**
 * Props for the ModalFooter component.
 * @interface ModalFooterProps
 */
export interface ModalFooterProps extends BaseComponentProps {
  children: React.ReactNode;
}

// ============================================================================
// Sub-components
// ============================================================================

/**
 * Header section of the Modal.
 *
 * @component
 * @param {ModalHeaderProps} props - The component props
 * @returns {React.ReactElement} The rendered header element
 *
 * @example
 * ```tsx
 * <Modal.Header onClose={handleClose}>
 *   <h2>Modal Title</h2>
 * </Modal.Header>
 * ```
 */
export const ModalHeader: React.FC<ModalHeaderProps> = ({
  children,
  onClose,
  showCloseButton = true,
  className,
  style,
}) => {
  const headerStyles: React.CSSProperties = {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: '16px 24px',
    borderBottom: '1px solid #e5e7eb',
    ...style,
  };

  const closeButtonStyles: React.CSSProperties = {
    padding: '8px',
    border: 'none',
    background: 'transparent',
    cursor: 'pointer',
    borderRadius: '4px',
    color: '#6b7280',
    fontSize: '20px',
    lineHeight: 1,
  };

  return (
    <div className={className} style={headerStyles}>
      <div style={{ fontWeight: 600, fontSize: '18px' }}>{children}</div>
      {showCloseButton && onClose && (
        <button
          type="button"
          onClick={onClose}
          style={closeButtonStyles}
          aria-label="Close modal"
        >
          ×
        </button>
      )}
    </div>
  );
};

/**
 * Body section of the Modal.
 *
 * @component
 * @param {ModalBodyProps} props - The component props
 * @returns {React.ReactElement} The rendered body element
 *
 * @example
 * ```tsx
 * <Modal.Body>
 *   <p>This is the modal content.</p>
 * </Modal.Body>
 * ```
 */
export const ModalBody: React.FC<ModalBodyProps> = ({ children, className, style }) => {
  const bodyStyles: React.CSSProperties = {
    padding: '24px',
    overflowY: 'auto',
    flex: 1,
    ...style,
  };

  return (
    <div className={className} style={bodyStyles}>
      {children}
    </div>
  );
};

/**
 * Footer section of the Modal.
 *
 * @component
 * @param {ModalFooterProps} props - The component props
 * @returns {React.ReactElement} The rendered footer element
 *
 * @example
 * ```tsx
 * <Modal.Footer>
 *   <Button variant="ghost" onClick={handleClose}>Cancel</Button>
 *   <Button onClick={handleConfirm}>Confirm</Button>
 * </Modal.Footer>
 * ```
 */
export const ModalFooter: React.FC<ModalFooterProps> = ({ children, className, style }) => {
  const footerStyles: React.CSSProperties = {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'flex-end',
    gap: '12px',
    padding: '16px 24px',
    borderTop: '1px solid #e5e7eb',
    ...style,
  };

  return (
    <div className={className} style={footerStyles}>
      {children}
    </div>
  );
};

// ============================================================================
// Main Component
// ============================================================================

/**
 * A flexible modal dialog component with accessibility features.
 *
 * @component
 * @param {ModalProps} props - The component props
 * @returns {React.ReactElement | null} The rendered modal element
 *
 * @example
 * Basic modal:
 * ```tsx
 * const [isOpen, setIsOpen] = useState(false);
 *
 * <Button onClick={() => setIsOpen(true)}>Open Modal</Button>
 *
 * <Modal isOpen={isOpen} onClose={() => setIsOpen(false)} title="Example Modal">
 *   <Modal.Header>My Modal Title</Modal.Header>
 *   <Modal.Body>
 *     <p>This is the modal content.</p>
 *   </Modal.Body>
 *   <Modal.Footer>
 *     <Button variant="ghost" onClick={() => setIsOpen(false)}>Cancel</Button>
 *     <Button onClick={handleAction}>Confirm</Button>
 *   </Modal.Footer>
 * </Modal>
 * ```
 *
 * @example
 * Different sizes:
 * ```tsx
 * <Modal isOpen={isOpen} onClose={handleClose} size="sm">
 *   Small modal content
 * </Modal>
 *
 * <Modal isOpen={isOpen} onClose={handleClose} size="lg">
 *   Large modal content
 * </Modal>
 *
 * <Modal isOpen={isOpen} onClose={handleClose} size="full">
 *   Full-screen modal content
 * </Modal>
 * ```
 *
 * @example
 * Controlled close behavior:
 * ```tsx
 * <Modal
 *   isOpen={isOpen}
 *   onClose={handleClose}
 *   closeOnOverlayClick={false}
 *   closeOnEscape={false}
 *   showCloseButton={false}
 * >
 *   <Modal.Body>
 *     <p>You must click a button to close this modal.</p>
 *   </Modal.Body>
 *   <Modal.Footer>
 *     <Button onClick={handleClose}>Close</Button>
 *   </Modal.Footer>
 * </Modal>
 * ```
 *
 * @example
 * With callbacks:
 * ```tsx
 * <Modal
 *   isOpen={isOpen}
 *   onClose={handleClose}
 *   onAfterOpen={() => console.log('Modal opened')}
 *   onAfterClose={() => console.log('Modal closed')}
 * >
 *   Modal content
 * </Modal>
 * ```
 *
 * @example
 * Confirmation dialog pattern:
 * ```tsx
 * const ConfirmDialog = ({ isOpen, onConfirm, onCancel, message }) => (
 *   <Modal isOpen={isOpen} onClose={onCancel} size="sm" title="Confirm Action">
 *     <Modal.Header>Confirm Action</Modal.Header>
 *     <Modal.Body>{message}</Modal.Body>
 *     <Modal.Footer>
 *       <Button variant="ghost" onClick={onCancel}>Cancel</Button>
 *       <Button color="error" onClick={onConfirm}>Delete</Button>
 *     </Modal.Footer>
 *   </Modal>
 * );
 * ```
 *
 * @since 1.0.0
 * @category Components
 * @public
 */
export const Modal: React.FC<ModalProps> & {
  Header: typeof ModalHeader;
  Body: typeof ModalBody;
  Footer: typeof ModalFooter;
} = ({
  isOpen,
  onClose,
  children,
  title,
  size = 'md',
  closeOnOverlayClick = true,
  closeOnEscape = true,
  showCloseButton = true,
  centered = true,
  blockScroll = true,
  overlayStyle,
  contentStyle,
  className,
  style,
  onAfterOpen,
  onAfterClose,
  ariaLabel,
  ariaDescribedBy,
}) => {
  const contentRef = useRef<HTMLDivElement>(null);
  const previousActiveElement = useRef<HTMLElement | null>(null);

  // Size mappings
  const sizeWidths: Record<Size | 'full', string> = {
    xs: '320px',
    sm: '400px',
    md: '500px',
    lg: '700px',
    xl: '900px',
    full: '100%',
  };

  // Handle escape key
  const handleKeyDown = useCallback(
    (event: KeyboardEvent) => {
      if (event.key === 'Escape' && closeOnEscape) {
        onClose();
      }
    },
    [closeOnEscape, onClose]
  );

  // Handle overlay click
  const handleOverlayClick = useCallback(
    (event: React.MouseEvent<HTMLDivElement>) => {
      if (event.target === event.currentTarget && closeOnOverlayClick) {
        onClose();
      }
    },
    [closeOnOverlayClick, onClose]
  );

  // Focus management and scroll lock
  useEffect(() => {
    if (isOpen) {
      // Store previously focused element
      previousActiveElement.current = document.activeElement as HTMLElement;

      // Focus the modal content
      contentRef.current?.focus();

      // Block body scroll
      if (blockScroll) {
        document.body.style.overflow = 'hidden';
      }

      // Add escape key listener
      document.addEventListener('keydown', handleKeyDown);

      // Callback
      onAfterOpen?.();
    } else {
      // Restore body scroll
      if (blockScroll) {
        document.body.style.overflow = '';
      }

      // Remove escape key listener
      document.removeEventListener('keydown', handleKeyDown);

      // Restore focus
      previousActiveElement.current?.focus();

      // Callback
      onAfterClose?.();
    }

    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      if (blockScroll) {
        document.body.style.overflow = '';
      }
    };
  }, [isOpen, blockScroll, handleKeyDown, onAfterOpen, onAfterClose]);

  if (!isOpen) return null;

  const overlayStyles: React.CSSProperties = {
    position: 'fixed',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    display: 'flex',
    alignItems: centered ? 'center' : 'flex-start',
    justifyContent: 'center',
    padding: size === 'full' ? 0 : '24px',
    zIndex: 1000,
    ...overlayStyle,
  };

  const contentStyles: React.CSSProperties = {
    backgroundColor: '#ffffff',
    borderRadius: size === 'full' ? 0 : '8px',
    boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.25)',
    width: sizeWidths[size],
    maxWidth: size === 'full' ? '100%' : 'calc(100% - 48px)',
    maxHeight: size === 'full' ? '100%' : 'calc(100vh - 48px)',
    display: 'flex',
    flexDirection: 'column',
    outline: 'none',
    ...contentStyle,
    ...style,
  };

  return (
    <div
      style={overlayStyles}
      onClick={handleOverlayClick}
      role="presentation"
    >
      <div
        ref={contentRef}
        className={className}
        style={contentStyles}
        role="dialog"
        aria-modal="true"
        aria-label={ariaLabel || title}
        aria-describedby={ariaDescribedBy}
        tabIndex={-1}
      >
        {children}
      </div>
    </div>
  );
};

// Attach sub-components
Modal.Header = ModalHeader;
Modal.Body = ModalBody;
Modal.Footer = ModalFooter;

Modal.displayName = 'Modal';

export default Modal;

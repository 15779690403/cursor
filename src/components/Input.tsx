/**
 * @fileoverview Input component with validation and various input types.
 * @module components/Input
 * @description A flexible input component supporting text, password, email,
 * and other input types with built-in validation states and accessibility features.
 */

import React, { forwardRef, useState, useCallback } from 'react';
import type { BaseComponentProps, DisableableProps, Size } from '../types';

// ============================================================================
// Types and Interfaces
// ============================================================================

/**
 * Supported input types.
 * @typedef InputType
 */
export type InputType =
  | 'text'
  | 'password'
  | 'email'
  | 'number'
  | 'tel'
  | 'url'
  | 'search'
  | 'date'
  | 'time'
  | 'datetime-local';

/**
 * Validation state for the input.
 * @typedef {'default' | 'success' | 'error' | 'warning'} ValidationState
 */
export type ValidationState = 'default' | 'success' | 'error' | 'warning';

/**
 * Props for the Input component.
 * @interface InputProps
 * @extends BaseComponentProps
 * @extends DisableableProps
 */
export interface InputProps
  extends BaseComponentProps,
    DisableableProps,
    Omit<React.InputHTMLAttributes<HTMLInputElement>, 'size'> {
  /**
   * The input label text.
   */
  label?: string;

  /**
   * The type of input.
   * @default 'text'
   */
  type?: InputType;

  /**
   * The current value of the input.
   */
  value?: string | number;

  /**
   * Default value for uncontrolled usage.
   */
  defaultValue?: string | number;

  /**
   * Placeholder text to show when empty.
   */
  placeholder?: string;

  /**
   * The size of the input.
   * @default 'md'
   */
  size?: Size;

  /**
   * Whether the input is required.
   * @default false
   */
  required?: boolean;

  /**
   * Whether the input is read-only.
   * @default false
   */
  readOnly?: boolean;

  /**
   * The validation state of the input.
   * @default 'default'
   */
  validationState?: ValidationState;

  /**
   * Helper text to display below the input.
   */
  helperText?: string;

  /**
   * Error message to display when validationState is 'error'.
   */
  errorMessage?: string;

  /**
   * Element to display at the start of the input.
   */
  startAdornment?: React.ReactNode;

  /**
   * Element to display at the end of the input.
   */
  endAdornment?: React.ReactNode;

  /**
   * Whether the input should take up the full width.
   * @default false
   */
  fullWidth?: boolean;

  /**
   * Callback fired when the value changes.
   */
  onChange?: (event: React.ChangeEvent<HTMLInputElement>) => void;

  /**
   * Callback fired when the input loses focus.
   */
  onBlur?: (event: React.FocusEvent<HTMLInputElement>) => void;

  /**
   * Callback fired when the input gains focus.
   */
  onFocus?: (event: React.FocusEvent<HTMLInputElement>) => void;

  /**
   * Custom validation function.
   * @returns Error message string if invalid, or undefined if valid.
   */
  validate?: (value: string) => string | undefined;
}

// ============================================================================
// Component Implementation
// ============================================================================

/**
 * A flexible input component with validation support and accessibility features.
 *
 * @component
 * @param {InputProps} props - The component props
 * @param {React.Ref<HTMLInputElement>} ref - Forwarded ref to the input element
 * @returns {React.ReactElement} The rendered input element
 *
 * @example
 * Basic text input:
 * ```tsx
 * const [value, setValue] = useState('');
 *
 * <Input
 *   label="Username"
 *   value={value}
 *   onChange={(e) => setValue(e.target.value)}
 *   placeholder="Enter your username"
 * />
 * ```
 *
 * @example
 * Password input with toggle visibility:
 * ```tsx
 * const [showPassword, setShowPassword] = useState(false);
 *
 * <Input
 *   type={showPassword ? 'text' : 'password'}
 *   label="Password"
 *   placeholder="Enter your password"
 *   endAdornment={
 *     <button onClick={() => setShowPassword(!showPassword)}>
 *       {showPassword ? <EyeOffIcon /> : <EyeIcon />}
 *     </button>
 *   }
 * />
 * ```
 *
 * @example
 * Email input with validation:
 * ```tsx
 * <Input
 *   type="email"
 *   label="Email Address"
 *   required
 *   validationState={emailValid ? 'success' : 'error'}
 *   errorMessage="Please enter a valid email address"
 *   placeholder="you@example.com"
 * />
 * ```
 *
 * @example
 * Input with adornments:
 * ```tsx
 * <Input
 *   type="number"
 *   label="Price"
 *   startAdornment={<span>$</span>}
 *   endAdornment={<span>USD</span>}
 *   placeholder="0.00"
 * />
 * ```
 *
 * @example
 * Search input with icon:
 * ```tsx
 * <Input
 *   type="search"
 *   placeholder="Search..."
 *   startAdornment={<SearchIcon />}
 *   endAdornment={
 *     value && (
 *       <button onClick={clearSearch}>
 *         <ClearIcon />
 *       </button>
 *     )
 *   }
 * />
 * ```
 *
 * @example
 * Different sizes:
 * ```tsx
 * <Input size="xs" placeholder="Extra small" />
 * <Input size="sm" placeholder="Small" />
 * <Input size="md" placeholder="Medium (default)" />
 * <Input size="lg" placeholder="Large" />
 * <Input size="xl" placeholder="Extra large" />
 * ```
 *
 * @example
 * With custom validation:
 * ```tsx
 * <Input
 *   label="Username"
 *   validate={(value) => {
 *     if (value.length < 3) return 'Username must be at least 3 characters';
 *     if (!/^[a-zA-Z0-9_]+$/.test(value)) return 'Only letters, numbers, and underscores';
 *     return undefined;
 *   }}
 * />
 * ```
 *
 * @example
 * Disabled and read-only states:
 * ```tsx
 * <Input label="Disabled" disabled value="Cannot edit" />
 * <Input label="Read Only" readOnly value="Can select but not edit" />
 * ```
 *
 * @since 1.0.0
 * @category Components
 * @public
 */
export const Input = forwardRef<HTMLInputElement, InputProps>(
  (
    {
      label,
      type = 'text',
      value,
      defaultValue,
      placeholder,
      size = 'md',
      required = false,
      readOnly = false,
      disabled = false,
      validationState = 'default',
      helperText,
      errorMessage,
      startAdornment,
      endAdornment,
      fullWidth = false,
      className,
      style,
      id,
      onChange,
      onBlur,
      onFocus,
      validate,
      ...rest
    },
    ref
  ) => {
    const [isFocused, setIsFocused] = useState(false);
    const [internalError, setInternalError] = useState<string | undefined>();

    // Generate unique ID if not provided
    const inputId = id || `input-${Math.random().toString(36).substr(2, 9)}`;

    // Size mappings
    const sizeStyles: Record<Size, React.CSSProperties> = {
      xs: { padding: '4px 8px', fontSize: '12px', height: '28px' },
      sm: { padding: '6px 10px', fontSize: '14px', height: '32px' },
      md: { padding: '8px 12px', fontSize: '16px', height: '40px' },
      lg: { padding: '10px 14px', fontSize: '18px', height: '48px' },
      xl: { padding: '12px 16px', fontSize: '20px', height: '56px' },
    };

    // Validation state colors
    const stateColors: Record<ValidationState, { border: string; text: string }> = {
      default: { border: '#d1d5db', text: '#6b7280' },
      success: { border: '#10b981', text: '#10b981' },
      error: { border: '#ef4444', text: '#ef4444' },
      warning: { border: '#f59e0b', text: '#f59e0b' },
    };

    const currentState = internalError ? 'error' : validationState;
    const displayError = internalError || errorMessage;

    const handleFocus = useCallback(
      (event: React.FocusEvent<HTMLInputElement>) => {
        setIsFocused(true);
        onFocus?.(event);
      },
      [onFocus]
    );

    const handleBlur = useCallback(
      (event: React.FocusEvent<HTMLInputElement>) => {
        setIsFocused(false);
        
        // Run custom validation on blur
        if (validate) {
          const error = validate(event.target.value);
          setInternalError(error);
        }
        
        onBlur?.(event);
      },
      [onBlur, validate]
    );

    const handleChange = useCallback(
      (event: React.ChangeEvent<HTMLInputElement>) => {
        // Clear internal error on change
        if (internalError) {
          setInternalError(undefined);
        }
        onChange?.(event);
      },
      [onChange, internalError]
    );

    const containerStyles: React.CSSProperties = {
      display: 'flex',
      flexDirection: 'column',
      gap: '4px',
      width: fullWidth ? '100%' : 'auto',
      ...style,
    };

    const inputWrapperStyles: React.CSSProperties = {
      display: 'flex',
      alignItems: 'center',
      gap: '8px',
      border: `2px solid ${isFocused ? '#3b82f6' : stateColors[currentState].border}`,
      borderRadius: '6px',
      backgroundColor: disabled ? '#f3f4f6' : '#ffffff',
      transition: 'border-color 0.2s ease',
      ...sizeStyles[size],
    };

    const inputStyles: React.CSSProperties = {
      flex: 1,
      border: 'none',
      outline: 'none',
      backgroundColor: 'transparent',
      fontSize: 'inherit',
      color: disabled ? '#9ca3af' : '#111827',
      cursor: disabled ? 'not-allowed' : 'text',
    };

    const labelStyles: React.CSSProperties = {
      fontSize: '14px',
      fontWeight: 500,
      color: '#374151',
    };

    const helperStyles: React.CSSProperties = {
      fontSize: '12px',
      color: stateColors[currentState].text,
    };

    return (
      <div className={className} style={containerStyles}>
        {label && (
          <label htmlFor={inputId} style={labelStyles}>
            {label}
            {required && <span style={{ color: '#ef4444', marginLeft: '4px' }}>*</span>}
          </label>
        )}

        <div style={inputWrapperStyles}>
          {startAdornment && <span style={{ color: '#6b7280' }}>{startAdornment}</span>}
          
          <input
            ref={ref}
            id={inputId}
            type={type}
            value={value}
            defaultValue={defaultValue}
            placeholder={placeholder}
            required={required}
            readOnly={readOnly}
            disabled={disabled}
            style={inputStyles}
            onChange={handleChange}
            onFocus={handleFocus}
            onBlur={handleBlur}
            aria-invalid={currentState === 'error'}
            aria-describedby={
              displayError
                ? `${inputId}-error`
                : helperText
                ? `${inputId}-helper`
                : undefined
            }
            {...rest}
          />
          
          {endAdornment && <span style={{ color: '#6b7280' }}>{endAdornment}</span>}
        </div>

        {currentState === 'error' && displayError && (
          <span id={`${inputId}-error`} style={helperStyles} role="alert">
            {displayError}
          </span>
        )}

        {currentState !== 'error' && helperText && (
          <span id={`${inputId}-helper`} style={helperStyles}>
            {helperText}
          </span>
        )}
      </div>
    );
  }
);

Input.displayName = 'Input';

export default Input;

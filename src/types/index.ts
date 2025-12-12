/**
 * @fileoverview Core type definitions for the utility library.
 * @module types
 * @description This module exports all shared TypeScript interfaces, types, and enums
 * used throughout the library.
 */

// ============================================================================
// Utility Types
// ============================================================================

/**
 * Represents a primitive JavaScript value.
 * @typedef {string | number | boolean | null | undefined} Primitive
 */
export type Primitive = string | number | boolean | null | undefined;

/**
 * Makes all properties of T optional recursively.
 * @template T - The type to make deeply partial
 * @example
 * ```typescript
 * interface User {
 *   name: string;
 *   address: {
 *     city: string;
 *     zip: string;
 *   };
 * }
 * 
 * type PartialUser = DeepPartial<User>;
 * // Result: { name?: string; address?: { city?: string; zip?: string; } }
 * ```
 */
export type DeepPartial<T> = {
  [P in keyof T]?: T[P] extends object ? DeepPartial<T[P]> : T[P];
};

/**
 * Extracts the resolved type from a Promise.
 * @template T - The Promise type
 * @example
 * ```typescript
 * type Result = Awaited<Promise<string>>; // string
 * ```
 */
export type Awaited<T> = T extends Promise<infer U> ? U : T;

/**
 * Creates a type with required properties K from T.
 * @template T - The base type
 * @template K - The keys to make required
 */
export type RequiredKeys<T, K extends keyof T> = T & Required<Pick<T, K>>;

// ============================================================================
// API Types
// ============================================================================

/**
 * Standard HTTP methods supported by the API client.
 * @enum {string}
 */
export type HttpMethod = 'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE' | 'HEAD' | 'OPTIONS';

/**
 * Configuration options for API requests.
 * @interface RequestConfig
 */
export interface RequestConfig {
  /**
   * The request URL (relative or absolute).
   */
  url: string;

  /**
   * The HTTP method to use.
   * @default 'GET'
   */
  method?: HttpMethod;

  /**
   * Request headers to include.
   */
  headers?: Record<string, string>;

  /**
   * Query parameters to append to the URL.
   */
  params?: Record<string, string | number | boolean>;

  /**
   * Request body data.
   */
  data?: unknown;

  /**
   * Request timeout in milliseconds.
   * @default 30000
   */
  timeout?: number;

  /**
   * Whether to include credentials in cross-origin requests.
   * @default false
   */
  withCredentials?: boolean;

  /**
   * Response type expected from the server.
   * @default 'json'
   */
  responseType?: 'json' | 'text' | 'blob' | 'arraybuffer';

  /**
   * Custom request validation function.
   */
  validateStatus?: (status: number) => boolean;
}

/**
 * Standard API response wrapper.
 * @interface ApiResponse
 * @template T - The type of the response data
 */
export interface ApiResponse<T = unknown> {
  /**
   * The response data from the server.
   */
  data: T;

  /**
   * HTTP status code.
   */
  status: number;

  /**
   * HTTP status text.
   */
  statusText: string;

  /**
   * Response headers.
   */
  headers: Record<string, string>;

  /**
   * The original request configuration.
   */
  config: RequestConfig;
}

/**
 * Error response from API calls.
 * @interface ApiError
 */
export interface ApiError {
  /**
   * Error message.
   */
  message: string;

  /**
   * HTTP status code (if available).
   */
  status?: number;

  /**
   * Error code for programmatic handling.
   */
  code?: string;

  /**
   * Additional error details.
   */
  details?: Record<string, unknown>;
}

// ============================================================================
// Component Types
// ============================================================================

/**
 * Standard size variants for UI components.
 * @typedef {'xs' | 'sm' | 'md' | 'lg' | 'xl'} Size
 */
export type Size = 'xs' | 'sm' | 'md' | 'lg' | 'xl';

/**
 * Color variants for UI components.
 * @typedef ColorVariant
 */
export type ColorVariant = 
  | 'primary'
  | 'secondary'
  | 'success'
  | 'warning'
  | 'error'
  | 'info'
  | 'neutral';

/**
 * Base props that all components should accept.
 * @interface BaseComponentProps
 */
export interface BaseComponentProps {
  /**
   * Additional CSS class names.
   */
  className?: string;

  /**
   * Inline styles.
   */
  style?: React.CSSProperties;

  /**
   * Unique identifier for the element.
   */
  id?: string;

  /**
   * Data attributes for testing.
   */
  'data-testid'?: string;
}

/**
 * Props for components that can be disabled.
 * @interface DisableableProps
 */
export interface DisableableProps {
  /**
   * Whether the component is disabled.
   * @default false
   */
  disabled?: boolean;
}

/**
 * Props for components with loading states.
 * @interface LoadableProps
 */
export interface LoadableProps {
  /**
   * Whether the component is in a loading state.
   * @default false
   */
  loading?: boolean;

  /**
   * Custom loading indicator element.
   */
  loadingIndicator?: React.ReactNode;
}

// ============================================================================
// Event Types
// ============================================================================

/**
 * Generic event handler type.
 * @template T - The event type
 * @template R - The return type
 */
export type EventHandler<T = Event, R = void> = (event: T) => R;

/**
 * Async event handler type.
 * @template T - The event type
 * @template R - The resolved return type
 */
export type AsyncEventHandler<T = Event, R = void> = (event: T) => Promise<R>;

/**
 * Callback function type with optional error handling.
 * @template T - The callback argument type
 * @template E - The error type
 */
export type Callback<T, E = Error> = (error: E | null, result?: T) => void;

// ============================================================================
// Data Structure Types
// ============================================================================

/**
 * Represents a key-value pair.
 * @interface KeyValuePair
 * @template K - The key type
 * @template V - The value type
 */
export interface KeyValuePair<K = string, V = unknown> {
  key: K;
  value: V;
}

/**
 * Represents paginated data.
 * @interface PaginatedData
 * @template T - The type of items in the list
 */
export interface PaginatedData<T> {
  /**
   * The items for the current page.
   */
  items: T[];

  /**
   * Total number of items across all pages.
   */
  total: number;

  /**
   * Current page number (1-indexed).
   */
  page: number;

  /**
   * Number of items per page.
   */
  pageSize: number;

  /**
   * Total number of pages.
   */
  totalPages: number;

  /**
   * Whether there is a next page.
   */
  hasNextPage: boolean;

  /**
   * Whether there is a previous page.
   */
  hasPreviousPage: boolean;
}

/**
 * Represents a tree node structure.
 * @interface TreeNode
 * @template T - The type of the node's data
 */
export interface TreeNode<T = unknown> {
  /**
   * Unique identifier for the node.
   */
  id: string;

  /**
   * The node's data.
   */
  data: T;

  /**
   * Child nodes.
   */
  children?: TreeNode<T>[];

  /**
   * Reference to parent node ID.
   */
  parentId?: string;
}

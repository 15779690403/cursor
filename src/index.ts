/**
 * @fileoverview Main entry point for the utility library.
 * @module @cursor/utility-library
 * @description A comprehensive utility library providing:
 * - String, array, object, and date manipulation utilities
 * - React UI components (Button, Input, Modal, Card)
 * - HTTP API client with interceptors and retries
 * - React hooks for data fetching and state management
 * 
 * @example
 * ```typescript
 * // Import everything
 * import * as CursorLib from '@cursor/utility-library';
 * 
 * // Import specific modules
 * import { capitalize, chunk } from '@cursor/utility-library/utils';
 * import { Button, Modal } from '@cursor/utility-library/components';
 * import { createApiClient, useQuery } from '@cursor/utility-library/api';
 * ```
 * 
 * @see {@link https://github.com/cursor/utility-library} for full documentation
 * @license MIT
 * @author Cursor Team
 * @version 1.0.0
 */

// ============================================================================
// Utility Functions
// ============================================================================

export * from './utils';

// ============================================================================
// Components
// ============================================================================

export * from './components';

// ============================================================================
// API
// ============================================================================

export * from './api';

// ============================================================================
// Types
// ============================================================================

export * from './types';

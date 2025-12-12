/**
 * @fileoverview API module.
 * @module api
 * @description This module exports the API client, hooks, and related utilities.
 * 
 * @example
 * ```typescript
 * // Import API client
 * import { createApiClient, ApiClient } from '@cursor/utility-library/api';
 * 
 * // Import hooks
 * import { useQuery, useMutation } from '@cursor/utility-library/api';
 * ```
 */

// API Client
export { ApiClient, createApiClient, default as ApiClientDefault } from './client';
export type {
  ApiClientConfig,
  RequestInterceptor,
  ResponseInterceptor,
  ErrorInterceptor,
} from './client';

// Hooks
export {
  useQuery,
  useMutation,
  useDebouncedValue,
  useLocalStorage,
} from './hooks';
export type {
  UseQueryState,
  UseQueryOptions,
  UseMutationState,
  UseMutationOptions,
} from './hooks';

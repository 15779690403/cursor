/**
 * @fileoverview HTTP API client implementation.
 * @module api/client
 * @description A flexible HTTP client with request/response interceptors,
 * automatic retries, timeout handling, and type-safe request/response handling.
 * 
 * @example
 * ```typescript
 * import { createApiClient } from '@cursor/utility-library/api';
 * 
 * const api = createApiClient({
 *   baseUrl: 'https://api.example.com',
 *   timeout: 5000,
 *   headers: { 'Authorization': 'Bearer token' }
 * });
 * 
 * const users = await api.get<User[]>('/users');
 * ```
 */

import type { RequestConfig, ApiResponse, ApiError, HttpMethod } from '../types';

// ============================================================================
// Types and Interfaces
// ============================================================================

/**
 * Configuration options for the API client.
 * @interface ApiClientConfig
 */
export interface ApiClientConfig {
  /**
   * Base URL for all requests.
   * @example 'https://api.example.com/v1'
   */
  baseUrl: string;

  /**
   * Default timeout in milliseconds.
   * @default 30000
   */
  timeout?: number;

  /**
   * Default headers to include in all requests.
   */
  headers?: Record<string, string>;

  /**
   * Number of retry attempts for failed requests.
   * @default 0
   */
  retries?: number;

  /**
   * Delay between retries in milliseconds.
   * @default 1000
   */
  retryDelay?: number;

  /**
   * Whether to include credentials in cross-origin requests.
   * @default false
   */
  withCredentials?: boolean;
}

/**
 * Request interceptor function type.
 * @typedef RequestInterceptor
 */
export type RequestInterceptor = (config: RequestConfig) => RequestConfig | Promise<RequestConfig>;

/**
 * Response interceptor function type.
 * @typedef ResponseInterceptor
 */
export type ResponseInterceptor = <T>(response: ApiResponse<T>) => ApiResponse<T> | Promise<ApiResponse<T>>;

/**
 * Error interceptor function type.
 * @typedef ErrorInterceptor
 */
export type ErrorInterceptor = (error: ApiError) => ApiError | Promise<never>;

// ============================================================================
// API Client Class
// ============================================================================

/**
 * A flexible HTTP API client with interceptors, retries, and type safety.
 * 
 * @class ApiClient
 * 
 * @example
 * Creating an instance:
 * ```typescript
 * const client = new ApiClient({
 *   baseUrl: 'https://api.example.com',
 *   timeout: 10000,
 *   headers: {
 *     'Content-Type': 'application/json',
 *     'X-API-Key': 'your-api-key'
 *   }
 * });
 * ```
 * 
 * @example
 * Adding interceptors:
 * ```typescript
 * // Request interceptor for authentication
 * client.addRequestInterceptor((config) => {
 *   const token = localStorage.getItem('token');
 *   if (token) {
 *     config.headers = {
 *       ...config.headers,
 *       Authorization: `Bearer ${token}`
 *     };
 *   }
 *   return config;
 * });
 * 
 * // Response interceptor for logging
 * client.addResponseInterceptor((response) => {
 *   console.log(`Response from ${response.config.url}:`, response.status);
 *   return response;
 * });
 * 
 * // Error interceptor for token refresh
 * client.addErrorInterceptor(async (error) => {
 *   if (error.status === 401) {
 *     await refreshToken();
 *     throw error; // Re-throw to retry the request
 *   }
 *   throw error;
 * });
 * ```
 * 
 * @since 1.0.0
 * @category API
 * @public
 */
export class ApiClient {
  private config: Required<ApiClientConfig>;
  private requestInterceptors: RequestInterceptor[] = [];
  private responseInterceptors: ResponseInterceptor[] = [];
  private errorInterceptors: ErrorInterceptor[] = [];

  /**
   * Creates a new ApiClient instance.
   * 
   * @param {ApiClientConfig} config - The client configuration
   * 
   * @example
   * ```typescript
   * const client = new ApiClient({
   *   baseUrl: 'https://api.example.com',
   *   timeout: 5000
   * });
   * ```
   */
  constructor(config: ApiClientConfig) {
    this.config = {
      baseUrl: config.baseUrl.replace(/\/$/, ''), // Remove trailing slash
      timeout: config.timeout ?? 30000,
      headers: config.headers ?? {},
      retries: config.retries ?? 0,
      retryDelay: config.retryDelay ?? 1000,
      withCredentials: config.withCredentials ?? false,
    };
  }

  // ============================================================================
  // Interceptor Methods
  // ============================================================================

  /**
   * Adds a request interceptor that runs before each request.
   * 
   * @param {RequestInterceptor} interceptor - The interceptor function
   * @returns {() => void} A function to remove the interceptor
   * 
   * @example
   * ```typescript
   * const remove = client.addRequestInterceptor((config) => {
   *   console.log('Request:', config.method, config.url);
   *   return config;
   * });
   * 
   * // Later, remove the interceptor
   * remove();
   * ```
   * 
   * @since 1.0.0
   * @public
   */
  addRequestInterceptor(interceptor: RequestInterceptor): () => void {
    this.requestInterceptors.push(interceptor);
    return () => {
      const index = this.requestInterceptors.indexOf(interceptor);
      if (index !== -1) {
        this.requestInterceptors.splice(index, 1);
      }
    };
  }

  /**
   * Adds a response interceptor that runs after each successful response.
   * 
   * @param {ResponseInterceptor} interceptor - The interceptor function
   * @returns {() => void} A function to remove the interceptor
   * 
   * @example
   * ```typescript
   * client.addResponseInterceptor((response) => {
   *   // Transform response data
   *   if (response.data && typeof response.data === 'object') {
   *     response.data = camelCaseKeys(response.data);
   *   }
   *   return response;
   * });
   * ```
   * 
   * @since 1.0.0
   * @public
   */
  addResponseInterceptor(interceptor: ResponseInterceptor): () => void {
    this.responseInterceptors.push(interceptor);
    return () => {
      const index = this.responseInterceptors.indexOf(interceptor);
      if (index !== -1) {
        this.responseInterceptors.splice(index, 1);
      }
    };
  }

  /**
   * Adds an error interceptor that runs when a request fails.
   * 
   * @param {ErrorInterceptor} interceptor - The interceptor function
   * @returns {() => void} A function to remove the interceptor
   * 
   * @example
   * ```typescript
   * client.addErrorInterceptor((error) => {
   *   // Log all errors
   *   console.error('API Error:', error.message);
   *   
   *   // Handle specific error codes
   *   if (error.status === 401) {
   *     redirectToLogin();
   *   }
   *   
   *   throw error;
   * });
   * ```
   * 
   * @since 1.0.0
   * @public
   */
  addErrorInterceptor(interceptor: ErrorInterceptor): () => void {
    this.errorInterceptors.push(interceptor);
    return () => {
      const index = this.errorInterceptors.indexOf(interceptor);
      if (index !== -1) {
        this.errorInterceptors.splice(index, 1);
      }
    };
  }

  // ============================================================================
  // HTTP Methods
  // ============================================================================

  /**
   * Performs a GET request.
   * 
   * @template T - The expected response data type
   * @param {string} url - The URL path (relative to baseUrl)
   * @param {Partial<RequestConfig>} [config] - Additional request configuration
   * @returns {Promise<ApiResponse<T>>} The API response
   * 
   * @example
   * ```typescript
   * // Simple GET
   * const response = await client.get<User[]>('/users');
   * console.log(response.data);
   * 
   * // GET with query parameters
   * const response = await client.get<User[]>('/users', {
   *   params: { page: 1, limit: 10, status: 'active' }
   * });
   * 
   * // GET with custom headers
   * const response = await client.get<User>('/users/me', {
   *   headers: { 'X-Custom-Header': 'value' }
   * });
   * ```
   * 
   * @since 1.0.0
   * @public
   */
  async get<T = unknown>(url: string, config?: Partial<RequestConfig>): Promise<ApiResponse<T>> {
    return this.request<T>({ ...config, url, method: 'GET' });
  }

  /**
   * Performs a POST request.
   * 
   * @template T - The expected response data type
   * @param {string} url - The URL path
   * @param {unknown} [data] - The request body
   * @param {Partial<RequestConfig>} [config] - Additional request configuration
   * @returns {Promise<ApiResponse<T>>} The API response
   * 
   * @example
   * ```typescript
   * // Create a new user
   * const response = await client.post<User>('/users', {
   *   name: 'John Doe',
   *   email: 'john@example.com'
   * });
   * 
   * // POST with custom content type
   * const response = await client.post('/upload', formData, {
   *   headers: { 'Content-Type': 'multipart/form-data' }
   * });
   * ```
   * 
   * @since 1.0.0
   * @public
   */
  async post<T = unknown>(
    url: string,
    data?: unknown,
    config?: Partial<RequestConfig>
  ): Promise<ApiResponse<T>> {
    return this.request<T>({ ...config, url, method: 'POST', data });
  }

  /**
   * Performs a PUT request.
   * 
   * @template T - The expected response data type
   * @param {string} url - The URL path
   * @param {unknown} [data] - The request body
   * @param {Partial<RequestConfig>} [config] - Additional request configuration
   * @returns {Promise<ApiResponse<T>>} The API response
   * 
   * @example
   * ```typescript
   * // Update a user
   * const response = await client.put<User>('/users/123', {
   *   name: 'John Updated',
   *   email: 'john.updated@example.com'
   * });
   * ```
   * 
   * @since 1.0.0
   * @public
   */
  async put<T = unknown>(
    url: string,
    data?: unknown,
    config?: Partial<RequestConfig>
  ): Promise<ApiResponse<T>> {
    return this.request<T>({ ...config, url, method: 'PUT', data });
  }

  /**
   * Performs a PATCH request.
   * 
   * @template T - The expected response data type
   * @param {string} url - The URL path
   * @param {unknown} [data] - The request body
   * @param {Partial<RequestConfig>} [config] - Additional request configuration
   * @returns {Promise<ApiResponse<T>>} The API response
   * 
   * @example
   * ```typescript
   * // Partial update
   * const response = await client.patch<User>('/users/123', {
   *   name: 'New Name'
   * });
   * ```
   * 
   * @since 1.0.0
   * @public
   */
  async patch<T = unknown>(
    url: string,
    data?: unknown,
    config?: Partial<RequestConfig>
  ): Promise<ApiResponse<T>> {
    return this.request<T>({ ...config, url, method: 'PATCH', data });
  }

  /**
   * Performs a DELETE request.
   * 
   * @template T - The expected response data type
   * @param {string} url - The URL path
   * @param {Partial<RequestConfig>} [config] - Additional request configuration
   * @returns {Promise<ApiResponse<T>>} The API response
   * 
   * @example
   * ```typescript
   * // Delete a resource
   * const response = await client.delete('/users/123');
   * 
   * // Delete with confirmation data
   * const response = await client.delete('/users/123', {
   *   data: { confirm: true }
   * });
   * ```
   * 
   * @since 1.0.0
   * @public
   */
  async delete<T = unknown>(url: string, config?: Partial<RequestConfig>): Promise<ApiResponse<T>> {
    return this.request<T>({ ...config, url, method: 'DELETE' });
  }

  /**
   * Performs a HEAD request.
   * 
   * @param {string} url - The URL path
   * @param {Partial<RequestConfig>} [config] - Additional request configuration
   * @returns {Promise<ApiResponse<void>>} The API response (headers only)
   * 
   * @example
   * ```typescript
   * // Check if resource exists
   * const response = await client.head('/users/123');
   * console.log('Exists:', response.status === 200);
   * ```
   * 
   * @since 1.0.0
   * @public
   */
  async head(url: string, config?: Partial<RequestConfig>): Promise<ApiResponse<void>> {
    return this.request<void>({ ...config, url, method: 'HEAD' });
  }

  // ============================================================================
  // Core Request Method
  // ============================================================================

  /**
   * Performs a generic HTTP request.
   * 
   * @template T - The expected response data type
   * @param {RequestConfig} config - The request configuration
   * @returns {Promise<ApiResponse<T>>} The API response
   * 
   * @example
   * ```typescript
   * // Custom request
   * const response = await client.request<Data>({
   *   url: '/custom-endpoint',
   *   method: 'POST',
   *   data: { key: 'value' },
   *   timeout: 60000,
   *   headers: { 'X-Custom': 'header' }
   * });
   * ```
   * 
   * @since 1.0.0
   * @public
   */
  async request<T = unknown>(config: RequestConfig): Promise<ApiResponse<T>> {
    // Apply request interceptors
    let requestConfig = this.mergeConfig(config);
    for (const interceptor of this.requestInterceptors) {
      requestConfig = await interceptor(requestConfig);
    }

    // Build full URL with query params
    const url = this.buildUrl(requestConfig.url, requestConfig.params);

    // Perform request with retries
    let lastError: ApiError | null = null;
    for (let attempt = 0; attempt <= this.config.retries; attempt++) {
      try {
        const response = await this.executeRequest<T>(url, requestConfig);

        // Apply response interceptors
        let processedResponse = response;
        for (const interceptor of this.responseInterceptors) {
          processedResponse = await interceptor(processedResponse);
        }

        return processedResponse;
      } catch (error) {
        lastError = error as ApiError;

        // Apply error interceptors
        for (const interceptor of this.errorInterceptors) {
          try {
            lastError = await interceptor(lastError);
          } catch (e) {
            lastError = e as ApiError;
          }
        }

        // Wait before retry
        if (attempt < this.config.retries) {
          await this.delay(this.config.retryDelay * (attempt + 1));
        }
      }
    }

    throw lastError;
  }

  // ============================================================================
  // Private Helper Methods
  // ============================================================================

  /**
   * Merges request config with defaults.
   * @private
   */
  private mergeConfig(config: RequestConfig): RequestConfig {
    return {
      ...config,
      method: config.method || 'GET',
      timeout: config.timeout ?? this.config.timeout,
      withCredentials: config.withCredentials ?? this.config.withCredentials,
      headers: {
        'Content-Type': 'application/json',
        ...this.config.headers,
        ...config.headers,
      },
    };
  }

  /**
   * Builds the full URL with query parameters.
   * @private
   */
  private buildUrl(path: string, params?: Record<string, string | number | boolean>): string {
    const url = path.startsWith('http') ? path : `${this.config.baseUrl}${path}`;

    if (!params || Object.keys(params).length === 0) {
      return url;
    }

    const queryString = Object.entries(params)
      .filter(([, value]) => value !== undefined && value !== null)
      .map(([key, value]) => `${encodeURIComponent(key)}=${encodeURIComponent(String(value))}`)
      .join('&');

    return `${url}${url.includes('?') ? '&' : '?'}${queryString}`;
  }

  /**
   * Executes the actual HTTP request using fetch.
   * @private
   */
  private async executeRequest<T>(url: string, config: RequestConfig): Promise<ApiResponse<T>> {
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), config.timeout);

    try {
      const fetchOptions: RequestInit = {
        method: config.method,
        headers: config.headers,
        credentials: config.withCredentials ? 'include' : 'same-origin',
        signal: controller.signal,
      };

      if (config.data && !['GET', 'HEAD'].includes(config.method || 'GET')) {
        fetchOptions.body = JSON.stringify(config.data);
      }

      const response = await fetch(url, fetchOptions);

      // Parse response headers
      const headers: Record<string, string> = {};
      response.headers.forEach((value, key) => {
        headers[key] = value;
      });

      // Parse response body
      let data: T;
      const contentType = response.headers.get('content-type');

      if (config.responseType === 'blob') {
        data = (await response.blob()) as unknown as T;
      } else if (config.responseType === 'arraybuffer') {
        data = (await response.arrayBuffer()) as unknown as T;
      } else if (config.responseType === 'text' || !contentType?.includes('application/json')) {
        data = (await response.text()) as unknown as T;
      } else {
        data = await response.json();
      }

      // Check for error status
      const validateStatus = config.validateStatus || ((status) => status >= 200 && status < 300);
      if (!validateStatus(response.status)) {
        const error: ApiError = {
          message: `Request failed with status ${response.status}`,
          status: response.status,
          code: `HTTP_${response.status}`,
          details: { url, method: config.method, data },
        };
        throw error;
      }

      return {
        data,
        status: response.status,
        statusText: response.statusText,
        headers,
        config,
      };
    } catch (error) {
      if ((error as Error).name === 'AbortError') {
        const timeoutError: ApiError = {
          message: `Request timeout after ${config.timeout}ms`,
          code: 'TIMEOUT',
          details: { url, timeout: config.timeout },
        };
        throw timeoutError;
      }
      throw error;
    } finally {
      clearTimeout(timeoutId);
    }
  }

  /**
   * Creates a delay using setTimeout.
   * @private
   */
  private delay(ms: number): Promise<void> {
    return new Promise((resolve) => setTimeout(resolve, ms));
  }
}

// ============================================================================
// Factory Function
// ============================================================================

/**
 * Creates a new API client instance.
 * 
 * @param {ApiClientConfig} config - The client configuration
 * @returns {ApiClient} A new ApiClient instance
 * 
 * @example
 * ```typescript
 * // Create a client for a REST API
 * const api = createApiClient({
 *   baseUrl: 'https://api.example.com/v1',
 *   timeout: 10000,
 *   headers: {
 *     'Authorization': `Bearer ${token}`
 *   }
 * });
 * 
 * // Use the client
 * const users = await api.get<User[]>('/users');
 * const newUser = await api.post<User>('/users', { name: 'John' });
 * ```
 * 
 * @since 1.0.0
 * @category API
 * @public
 */
export function createApiClient(config: ApiClientConfig): ApiClient {
  return new ApiClient(config);
}

export default ApiClient;

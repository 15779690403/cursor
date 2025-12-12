/**
 * @fileoverview React hooks for API data fetching.
 * @module api/hooks
 * @description Provides React hooks for data fetching with automatic
 * caching, revalidation, error handling, and loading states.
 * 
 * @example
 * ```typescript
 * import { useQuery, useMutation } from '@cursor/utility-library/api';
 * 
 * function UserList() {
 *   const { data, loading, error } = useQuery<User[]>('/api/users');
 *   // ...
 * }
 * ```
 */

import { useState, useEffect, useCallback, useRef } from 'react';
import type { ApiResponse, ApiError } from '../types';

// ============================================================================
// Types and Interfaces
// ============================================================================

/**
 * State returned by the useQuery hook.
 * @interface UseQueryState
 * @template T - The type of the data
 */
export interface UseQueryState<T> {
  /**
   * The fetched data.
   */
  data: T | undefined;

  /**
   * Whether the query is currently loading.
   */
  loading: boolean;

  /**
   * Whether this is the initial load (no data yet).
   */
  isInitialLoading: boolean;

  /**
   * Any error that occurred.
   */
  error: ApiError | null;

  /**
   * Whether the data is stale (revalidating).
   */
  isValidating: boolean;

  /**
   * Function to manually refetch the data.
   */
  refetch: () => Promise<void>;

  /**
   * Function to manually set the data.
   */
  mutate: (data: T | ((prev: T | undefined) => T)) => void;
}

/**
 * Options for the useQuery hook.
 * @interface UseQueryOptions
 */
export interface UseQueryOptions<T> {
  /**
   * Whether the query is enabled.
   * @default true
   */
  enabled?: boolean;

  /**
   * Initial data before fetching.
   */
  initialData?: T;

  /**
   * Revalidation interval in milliseconds.
   * Set to 0 to disable automatic revalidation.
   * @default 0
   */
  revalidateInterval?: number;

  /**
   * Whether to revalidate when the window gains focus.
   * @default false
   */
  revalidateOnFocus?: boolean;

  /**
   * Whether to revalidate when reconnecting.
   * @default false
   */
  revalidateOnReconnect?: boolean;

  /**
   * Callback when data is successfully fetched.
   */
  onSuccess?: (data: T) => void;

  /**
   * Callback when an error occurs.
   */
  onError?: (error: ApiError) => void;

  /**
   * Number of retry attempts.
   * @default 3
   */
  retryCount?: number;

  /**
   * Delay between retries in milliseconds.
   * @default 1000
   */
  retryDelay?: number;

  /**
   * Cache time in milliseconds.
   * @default 300000 (5 minutes)
   */
  cacheTime?: number;

  /**
   * Stale time in milliseconds. Data older than this is considered stale.
   * @default 0
   */
  staleTime?: number;
}

/**
 * State returned by the useMutation hook.
 * @interface UseMutationState
 * @template TData - The response data type
 * @template TVariables - The mutation variables type
 */
export interface UseMutationState<TData, TVariables> {
  /**
   * The mutation response data.
   */
  data: TData | undefined;

  /**
   * Whether the mutation is in progress.
   */
  loading: boolean;

  /**
   * Any error that occurred.
   */
  error: ApiError | null;

  /**
   * Whether the mutation was successful.
   */
  isSuccess: boolean;

  /**
   * Whether the mutation failed.
   */
  isError: boolean;

  /**
   * Function to trigger the mutation.
   */
  mutate: (variables: TVariables) => Promise<TData>;

  /**
   * Async function to trigger the mutation (alias for mutate).
   */
  mutateAsync: (variables: TVariables) => Promise<TData>;

  /**
   * Function to reset the mutation state.
   */
  reset: () => void;
}

/**
 * Options for the useMutation hook.
 * @interface UseMutationOptions
 * @template TData - The response data type
 * @template TVariables - The mutation variables type
 */
export interface UseMutationOptions<TData, TVariables> {
  /**
   * Callback before mutation starts.
   */
  onMutate?: (variables: TVariables) => void | Promise<void>;

  /**
   * Callback when mutation succeeds.
   */
  onSuccess?: (data: TData, variables: TVariables) => void | Promise<void>;

  /**
   * Callback when mutation fails.
   */
  onError?: (error: ApiError, variables: TVariables) => void | Promise<void>;

  /**
   * Callback when mutation settles (success or error).
   */
  onSettled?: (
    data: TData | undefined,
    error: ApiError | null,
    variables: TVariables
  ) => void | Promise<void>;
}

// ============================================================================
// Simple Cache Implementation
// ============================================================================

interface CacheEntry<T> {
  data: T;
  timestamp: number;
}

const cache = new Map<string, CacheEntry<unknown>>();

// ============================================================================
// useQuery Hook
// ============================================================================

/**
 * A React hook for data fetching with caching and automatic revalidation.
 * 
 * @template T - The type of the fetched data
 * @param {string} url - The URL to fetch data from
 * @param {() => Promise<ApiResponse<T>>} fetcher - The fetcher function
 * @param {UseQueryOptions<T>} [options] - Query options
 * @returns {UseQueryState<T>} The query state
 * 
 * @example
 * Basic usage:
 * ```tsx
 * function UserProfile({ userId }) {
 *   const { data: user, loading, error } = useQuery<User>(
 *     `/api/users/${userId}`,
 *     () => api.get<User>(`/users/${userId}`).then(r => r)
 *   );
 * 
 *   if (loading) return <Spinner />;
 *   if (error) return <Error message={error.message} />;
 * 
 *   return <div>{user?.name}</div>;
 * }
 * ```
 * 
 * @example
 * With options:
 * ```tsx
 * const { data, refetch } = useQuery<Product[]>(
 *   '/api/products',
 *   fetchProducts,
 *   {
 *     revalidateInterval: 30000, // Refresh every 30 seconds
 *     revalidateOnFocus: true,   // Refresh when tab gains focus
 *     staleTime: 5000,           // Consider data stale after 5 seconds
 *     onSuccess: (data) => console.log('Fetched', data.length, 'products'),
 *     onError: (error) => toast.error(error.message),
 *   }
 * );
 * ```
 * 
 * @example
 * Conditional fetching:
 * ```tsx
 * const { data } = useQuery<UserDetails>(
 *   `/api/users/${userId}`,
 *   fetchUserDetails,
 *   { enabled: !!userId } // Only fetch when userId is available
 * );
 * ```
 * 
 * @example
 * With initial data:
 * ```tsx
 * const { data } = useQuery<Settings>(
 *   '/api/settings',
 *   fetchSettings,
 *   { initialData: defaultSettings }
 * );
 * ```
 * 
 * @since 1.0.0
 * @category Hooks
 * @public
 */
export function useQuery<T>(
  url: string,
  fetcher: () => Promise<ApiResponse<T>>,
  options: UseQueryOptions<T> = {}
): UseQueryState<T> {
  const {
    enabled = true,
    initialData,
    revalidateInterval = 0,
    revalidateOnFocus = false,
    revalidateOnReconnect = false,
    onSuccess,
    onError,
    retryCount = 3,
    retryDelay = 1000,
    cacheTime = 300000,
    staleTime = 0,
  } = options;

  const [data, setData] = useState<T | undefined>(initialData);
  const [loading, setLoading] = useState(enabled && !initialData);
  const [error, setError] = useState<ApiError | null>(null);
  const [isValidating, setIsValidating] = useState(false);
  const mountedRef = useRef(true);
  const retryCountRef = useRef(0);

  const fetchData = useCallback(
    async (isRevalidation = false) => {
      if (!enabled) return;

      // Check cache
      const cachedEntry = cache.get(url) as CacheEntry<T> | undefined;
      if (cachedEntry) {
        const age = Date.now() - cachedEntry.timestamp;
        if (age < staleTime) {
          setData(cachedEntry.data);
          setLoading(false);
          return;
        }
        // Use stale data while revalidating
        setData(cachedEntry.data);
      }

      if (isRevalidation) {
        setIsValidating(true);
      } else if (!cachedEntry) {
        setLoading(true);
      }

      try {
        const response = await fetcher();
        
        if (!mountedRef.current) return;

        // Update cache
        cache.set(url, { data: response.data, timestamp: Date.now() });

        // Clean old cache entries
        setTimeout(() => {
          const entry = cache.get(url) as CacheEntry<T> | undefined;
          if (entry && Date.now() - entry.timestamp > cacheTime) {
            cache.delete(url);
          }
        }, cacheTime);

        setData(response.data);
        setError(null);
        retryCountRef.current = 0;
        onSuccess?.(response.data);
      } catch (err) {
        if (!mountedRef.current) return;

        const apiError = err as ApiError;
        
        // Retry logic
        if (retryCountRef.current < retryCount) {
          retryCountRef.current++;
          setTimeout(() => fetchData(isRevalidation), retryDelay * retryCountRef.current);
          return;
        }

        setError(apiError);
        onError?.(apiError);
      } finally {
        if (mountedRef.current) {
          setLoading(false);
          setIsValidating(false);
        }
      }
    },
    [url, fetcher, enabled, staleTime, cacheTime, retryCount, retryDelay, onSuccess, onError]
  );

  // Initial fetch
  useEffect(() => {
    mountedRef.current = true;
    fetchData();
    return () => {
      mountedRef.current = false;
    };
  }, [fetchData]);

  // Revalidation interval
  useEffect(() => {
    if (!revalidateInterval || revalidateInterval <= 0) return;

    const intervalId = setInterval(() => {
      fetchData(true);
    }, revalidateInterval);

    return () => clearInterval(intervalId);
  }, [revalidateInterval, fetchData]);

  // Revalidate on focus
  useEffect(() => {
    if (!revalidateOnFocus) return;

    const handleFocus = () => fetchData(true);
    window.addEventListener('focus', handleFocus);
    return () => window.removeEventListener('focus', handleFocus);
  }, [revalidateOnFocus, fetchData]);

  // Revalidate on reconnect
  useEffect(() => {
    if (!revalidateOnReconnect) return;

    const handleOnline = () => fetchData(true);
    window.addEventListener('online', handleOnline);
    return () => window.removeEventListener('online', handleOnline);
  }, [revalidateOnReconnect, fetchData]);

  const refetch = useCallback(() => fetchData(true), [fetchData]);

  const mutate = useCallback((newData: T | ((prev: T | undefined) => T)) => {
    setData((prev) => (typeof newData === 'function' ? (newData as Function)(prev) : newData));
  }, []);

  return {
    data,
    loading,
    isInitialLoading: loading && !data,
    error,
    isValidating,
    refetch,
    mutate,
  };
}

// ============================================================================
// useMutation Hook
// ============================================================================

/**
 * A React hook for handling mutations (POST, PUT, DELETE) with loading and error states.
 * 
 * @template TData - The response data type
 * @template TVariables - The mutation variables type
 * @param {(variables: TVariables) => Promise<ApiResponse<TData>>} mutationFn - The mutation function
 * @param {UseMutationOptions<TData, TVariables>} [options] - Mutation options
 * @returns {UseMutationState<TData, TVariables>} The mutation state
 * 
 * @example
 * Basic usage:
 * ```tsx
 * function CreateUserForm() {
 *   const { mutate, loading, error } = useMutation<User, CreateUserInput>(
 *     (input) => api.post<User>('/users', input).then(r => r)
 *   );
 * 
 *   const handleSubmit = (data: CreateUserInput) => {
 *     mutate(data);
 *   };
 * 
 *   return (
 *     <form onSubmit={handleSubmit}>
 *       {error && <div className="error">{error.message}</div>}
 *       <button type="submit" disabled={loading}>
 *         {loading ? 'Creating...' : 'Create User'}
 *       </button>
 *     </form>
 *   );
 * }
 * ```
 * 
 * @example
 * With callbacks:
 * ```tsx
 * const { mutate } = useMutation<User, UpdateUserInput>(
 *   (input) => api.put<User>(`/users/${input.id}`, input).then(r => r),
 *   {
 *     onMutate: (variables) => {
 *       console.log('Starting update for', variables.id);
 *     },
 *     onSuccess: (data, variables) => {
 *       toast.success('User updated successfully!');
 *       queryClient.invalidateQueries('/users');
 *     },
 *     onError: (error, variables) => {
 *       toast.error(`Failed to update user: ${error.message}`);
 *     },
 *     onSettled: (data, error, variables) => {
 *       console.log('Mutation completed');
 *     }
 *   }
 * );
 * ```
 * 
 * @example
 * With async/await:
 * ```tsx
 * const { mutateAsync } = useMutation<void, string>(
 *   (userId) => api.delete(`/users/${userId}`).then(r => r)
 * );
 * 
 * const handleDelete = async (userId: string) => {
 *   try {
 *     await mutateAsync(userId);
 *     router.push('/users');
 *   } catch (error) {
 *     console.error('Delete failed:', error);
 *   }
 * };
 * ```
 * 
 * @example
 * Delete confirmation pattern:
 * ```tsx
 * function DeleteButton({ itemId }) {
 *   const { mutate, loading } = useMutation(
 *     (id) => api.delete(`/items/${id}`).then(r => r),
 *     {
 *       onSuccess: () => {
 *         toast.success('Item deleted');
 *         refreshList();
 *       }
 *     }
 *   );
 * 
 *   return (
 *     <Button
 *       color="error"
 *       loading={loading}
 *       onClick={() => {
 *         if (confirm('Are you sure?')) {
 *           mutate(itemId);
 *         }
 *       }}
 *     >
 *       Delete
 *     </Button>
 *   );
 * }
 * ```
 * 
 * @since 1.0.0
 * @category Hooks
 * @public
 */
export function useMutation<TData, TVariables = void>(
  mutationFn: (variables: TVariables) => Promise<ApiResponse<TData>>,
  options: UseMutationOptions<TData, TVariables> = {}
): UseMutationState<TData, TVariables> {
  const { onMutate, onSuccess, onError, onSettled } = options;

  const [data, setData] = useState<TData | undefined>(undefined);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<ApiError | null>(null);
  const [isSuccess, setIsSuccess] = useState(false);
  const [isError, setIsError] = useState(false);

  const reset = useCallback(() => {
    setData(undefined);
    setLoading(false);
    setError(null);
    setIsSuccess(false);
    setIsError(false);
  }, []);

  const mutate = useCallback(
    async (variables: TVariables): Promise<TData> => {
      setLoading(true);
      setError(null);
      setIsSuccess(false);
      setIsError(false);

      try {
        await onMutate?.(variables);

        const response = await mutationFn(variables);

        setData(response.data);
        setIsSuccess(true);

        await onSuccess?.(response.data, variables);
        await onSettled?.(response.data, null, variables);

        return response.data;
      } catch (err) {
        const apiError = err as ApiError;
        setError(apiError);
        setIsError(true);

        await onError?.(apiError, variables);
        await onSettled?.(undefined, apiError, variables);

        throw apiError;
      } finally {
        setLoading(false);
      }
    },
    [mutationFn, onMutate, onSuccess, onError, onSettled]
  );

  return {
    data,
    loading,
    error,
    isSuccess,
    isError,
    mutate,
    mutateAsync: mutate,
    reset,
  };
}

// ============================================================================
// useDebouncedValue Hook
// ============================================================================

/**
 * A hook that returns a debounced version of the provided value.
 * 
 * @template T - The type of the value
 * @param {T} value - The value to debounce
 * @param {number} delay - The debounce delay in milliseconds
 * @returns {T} The debounced value
 * 
 * @example
 * ```tsx
 * function SearchInput() {
 *   const [search, setSearch] = useState('');
 *   const debouncedSearch = useDebouncedValue(search, 300);
 * 
 *   const { data } = useQuery(
 *     `/api/search?q=${debouncedSearch}`,
 *     () => api.get(`/search?q=${debouncedSearch}`),
 *     { enabled: debouncedSearch.length > 2 }
 *   );
 * 
 *   return (
 *     <div>
 *       <Input
 *         value={search}
 *         onChange={(e) => setSearch(e.target.value)}
 *         placeholder="Search..."
 *       />
 *       <SearchResults results={data} />
 *     </div>
 *   );
 * }
 * ```
 * 
 * @since 1.0.0
 * @category Hooks
 * @public
 */
export function useDebouncedValue<T>(value: T, delay: number): T {
  const [debouncedValue, setDebouncedValue] = useState<T>(value);

  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedValue(value);
    }, delay);

    return () => {
      clearTimeout(timer);
    };
  }, [value, delay]);

  return debouncedValue;
}

// ============================================================================
// useLocalStorage Hook
// ============================================================================

/**
 * A hook for persisting state in localStorage.
 * 
 * @template T - The type of the stored value
 * @param {string} key - The localStorage key
 * @param {T} initialValue - The initial value if nothing is stored
 * @returns {[T, (value: T | ((prev: T) => T)) => void]} Tuple of value and setter
 * 
 * @example
 * ```tsx
 * function ThemeToggle() {
 *   const [theme, setTheme] = useLocalStorage('theme', 'light');
 * 
 *   return (
 *     <button onClick={() => setTheme(t => t === 'light' ? 'dark' : 'light')}>
 *       Current theme: {theme}
 *     </button>
 *   );
 * }
 * ```
 * 
 * @example
 * ```tsx
 * // Storing complex objects
 * const [user, setUser] = useLocalStorage<User | null>('user', null);
 * 
 * // Login
 * setUser({ id: 1, name: 'John' });
 * 
 * // Logout
 * setUser(null);
 * ```
 * 
 * @since 1.0.0
 * @category Hooks
 * @public
 */
export function useLocalStorage<T>(
  key: string,
  initialValue: T
): [T, (value: T | ((prev: T) => T)) => void] {
  const [storedValue, setStoredValue] = useState<T>(() => {
    if (typeof window === 'undefined') {
      return initialValue;
    }

    try {
      const item = window.localStorage.getItem(key);
      return item ? JSON.parse(item) : initialValue;
    } catch (error) {
      console.warn(`Error reading localStorage key "${key}":`, error);
      return initialValue;
    }
  });

  const setValue = useCallback(
    (value: T | ((prev: T) => T)) => {
      try {
        const valueToStore = value instanceof Function ? value(storedValue) : value;
        setStoredValue(valueToStore);
        if (typeof window !== 'undefined') {
          window.localStorage.setItem(key, JSON.stringify(valueToStore));
        }
      } catch (error) {
        console.warn(`Error setting localStorage key "${key}":`, error);
      }
    },
    [key, storedValue]
  );

  return [storedValue, setValue];
}

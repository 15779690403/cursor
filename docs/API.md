# API Reference

Complete API documentation for @cursor/utility-library.

## Table of Contents

- [Utility Functions](#utility-functions)
  - [String Utilities](#string-utilities)
  - [Array Utilities](#array-utilities)
  - [Object Utilities](#object-utilities)
  - [Date Utilities](#date-utilities)
- [Components](#components)
  - [Button](#button)
  - [Input](#input)
  - [Modal](#modal)
  - [Card](#card)
- [API Client](#api-client)
- [React Hooks](#react-hooks)
- [Types](#types)

---

## Utility Functions

### String Utilities

#### `capitalize(str: string): string`

Capitalizes the first letter of a string.

| Parameter | Type | Description |
|-----------|------|-------------|
| `str` | `string` | The input string |

**Returns:** `string` - The string with first letter capitalized

```typescript
capitalize('hello');       // 'Hello'
capitalize('hello world'); // 'Hello world'
```

---

#### `capitalizeWords(str: string): string`

Capitalizes the first letter of each word.

```typescript
capitalizeWords('hello world'); // 'Hello World'
```

---

#### `camelCase(str: string): string`

Converts a string to camelCase.

```typescript
camelCase('hello world');  // 'helloWorld'
camelCase('hello-world');  // 'helloWorld'
camelCase('hello_world');  // 'helloWorld'
```

---

#### `pascalCase(str: string): string`

Converts a string to PascalCase.

```typescript
pascalCase('hello world'); // 'HelloWorld'
```

---

#### `snakeCase(str: string): string`

Converts a string to snake_case.

```typescript
snakeCase('helloWorld'); // 'hello_world'
```

---

#### `kebabCase(str: string): string`

Converts a string to kebab-case.

```typescript
kebabCase('helloWorld'); // 'hello-world'
```

---

#### `constantCase(str: string): string`

Converts a string to CONSTANT_CASE.

```typescript
constantCase('helloWorld'); // 'HELLO_WORLD'
```

---

#### `truncate(str: string, maxLength: number, ellipsis?: string): string`

Truncates a string to a maximum length.

| Parameter | Type | Default | Description |
|-----------|------|---------|-------------|
| `str` | `string` | - | The input string |
| `maxLength` | `number` | - | Maximum length including ellipsis |
| `ellipsis` | `string` | `'...'` | String to append when truncating |

```typescript
truncate('Hello, World!', 10);      // 'Hello, ...'
truncate('Hello, World!', 10, '…'); // 'Hello, Wo…'
```

---

#### `truncateMiddle(str: string, maxLength: number, separator?: string): string`

Truncates a string in the middle.

```typescript
truncateMiddle('abcdefghijklmnop', 10); // 'abc...nop'
```

---

#### `slugify(str: string, options?: SlugifyOptions): string`

Creates a URL-friendly slug from a string.

| Option | Type | Default | Description |
|--------|------|---------|-------------|
| `separator` | `string` | `'-'` | Word separator |
| `lowercase` | `boolean` | `true` | Convert to lowercase |
| `strict` | `boolean` | `false` | Remove all non-word characters |

```typescript
slugify('Hello World!');                    // 'hello-world'
slugify('Hello World', { separator: '_' }); // 'hello_world'
```

---

#### `isBlank(str: string | null | undefined): boolean`

Checks if a string is empty or whitespace-only.

```typescript
isBlank('');        // true
isBlank('   ');     // true
isBlank(null);      // true
isBlank('hello');   // false
```

---

#### `isValidEmail(email: string): boolean`

Validates email format.

```typescript
isValidEmail('user@example.com'); // true
isValidEmail('invalid');          // false
```

---

#### `isValidUrl(url: string): boolean`

Validates URL format.

```typescript
isValidUrl('https://example.com'); // true
isValidUrl('not-a-url');           // false
```

---

#### `escapeHtml(str: string): string`

Escapes HTML special characters.

```typescript
escapeHtml('<script>alert("XSS")</script>');
// '&lt;script&gt;alert(&quot;XSS&quot;)&lt;/script&gt;'
```

---

#### `maskString(str: string, visibleChars?: number, maskChar?: string): string`

Masks sensitive data, showing only the last few characters.

```typescript
maskString('1234567890123456');     // '************3456'
maskString('password123', 3);       // '********123'
```

---

### Array Utilities

#### `range(start: number, end: number, step?: number): number[]`

Creates an array of numbers in a range.

```typescript
range(1, 5);       // [1, 2, 3, 4, 5]
range(0, 10, 2);   // [0, 2, 4, 6, 8, 10]
range(5, 1, -1);   // [5, 4, 3, 2, 1]
```

---

#### `chunk<T>(array: T[], size: number): T[][]`

Splits an array into chunks.

```typescript
chunk([1, 2, 3, 4, 5], 2); // [[1, 2], [3, 4], [5]]
```

---

#### `flatten<T>(array: (T | T[])[], depth?: number): T[]`

Flattens a nested array.

```typescript
flatten([[1, 2], [3, 4]]);           // [1, 2, 3, 4]
flatten([[1, [2, [3]]]], Infinity);  // [1, 2, 3]
```

---

#### `unique<T>(array: T[], keyFn?: (item: T) => unknown): T[]`

Creates an array with unique values.

```typescript
unique([1, 2, 2, 3, 3, 3]);              // [1, 2, 3]
unique(users, u => u.id);                 // Unique by id
```

---

#### `compact<T>(array: (T | null | undefined | false | 0 | '')[]): T[]`

Removes falsy values from an array.

```typescript
compact([0, 1, false, 2, '', 3]); // [1, 2, 3]
```

---

#### `groupBy<T, K>(array: T[], keyFn: (item: T) => K): Record<K, T[]>`

Groups array elements by a key.

```typescript
groupBy(users, u => u.role);
// { admin: [...], user: [...] }
```

---

#### `partition<T>(array: T[], predicate: (item: T) => boolean): [T[], T[]]`

Partitions an array into two arrays.

```typescript
partition([1, 2, 3, 4, 5], n => n % 2 === 0);
// [[2, 4], [1, 3, 5]]
```

---

#### `difference<T>(array1: T[], array2: T[]): T[]`

Returns elements in the first array but not in the second.

```typescript
difference([1, 2, 3, 4], [2, 4]); // [1, 3]
```

---

#### `intersection<T>(array1: T[], array2: T[]): T[]`

Returns elements that exist in both arrays.

```typescript
intersection([1, 2, 3], [2, 3, 4]); // [2, 3]
```

---

#### `union<T>(array1: T[], array2: T[]): T[]`

Returns all unique elements from both arrays.

```typescript
union([1, 2, 3], [2, 3, 4]); // [1, 2, 3, 4]
```

---

#### `sum(array: number[]): number`

Calculates the sum of array elements.

```typescript
sum([1, 2, 3, 4, 5]); // 15
```

---

#### `average(array: number[]): number`

Calculates the average of array elements.

```typescript
average([1, 2, 3, 4, 5]); // 3
```

---

### Object Utilities

#### `deepClone<T>(obj: T): T`

Creates a deep clone of an object.

```typescript
const clone = deepClone({ a: { b: 1 } });
```

---

#### `deepEqual(a: unknown, b: unknown): boolean`

Performs deep equality comparison.

```typescript
deepEqual({ a: 1 }, { a: 1 }); // true
```

---

#### `deepMerge<T>(target: T, ...sources: DeepPartial<T>[]): T`

Deep merges objects.

```typescript
deepMerge({ a: { b: 1 } }, { a: { c: 2 } });
// { a: { b: 1, c: 2 } }
```

---

#### `get<T>(obj: object, path: string, defaultValue?: T): T`

Gets a nested property using dot notation.

```typescript
get({ a: { b: { c: 1 } } }, 'a.b.c'); // 1
get({}, 'a.b.c', 'default');          // 'default'
```

---

#### `set<T>(obj: T, path: string, value: unknown): T`

Sets a nested property using dot notation.

```typescript
set({}, 'a.b.c', 1); // { a: { b: { c: 1 } } }
```

---

#### `pick<T, K>(obj: T, keys: K[]): Pick<T, K>`

Creates an object with only the picked properties.

```typescript
pick({ a: 1, b: 2, c: 3 }, ['a', 'b']); // { a: 1, b: 2 }
```

---

#### `omit<T, K>(obj: T, keys: K[]): Omit<T, K>`

Creates an object without the specified properties.

```typescript
omit({ a: 1, b: 2, c: 3 }, ['c']); // { a: 1, b: 2 }
```

---

### Date Utilities

#### `formatDate(date: Date, format: string): string`

Formats a date using a format string.

| Token | Description | Example |
|-------|-------------|---------|
| `YYYY` | 4-digit year | 2024 |
| `MM` | 2-digit month | 03 |
| `DD` | 2-digit day | 15 |
| `HH` | 24-hour hours | 14 |
| `mm` | Minutes | 30 |
| `ss` | Seconds | 45 |
| `A` | AM/PM | PM |

```typescript
formatDate(new Date(), 'YYYY-MM-DD'); // '2024-03-15'
formatDate(new Date(), 'h:mm A');     // '2:30 PM'
```

---

#### `relativeTime(date: Date, baseDate?: Date): string`

Returns a relative time string.

```typescript
relativeTime(new Date(Date.now() - 3600000)); // '1 hour ago'
relativeTime(new Date(Date.now() + 86400000)); // 'in 1 day'
```

---

#### `addDays(date: Date, days: number): Date`

Adds days to a date.

```typescript
addDays(new Date('2024-03-15'), 7); // 2024-03-22
```

---

#### `isSameDay(date1: Date, date2: Date): boolean`

Checks if two dates are on the same day.

```typescript
isSameDay(new Date('2024-03-15T10:00'), new Date('2024-03-15T20:00')); // true
```

---

#### `dateDiff(date1: Date, date2: Date, unit: string): number`

Calculates the difference between dates.

```typescript
dateDiff(new Date('2024-03-15'), new Date('2024-03-20'), 'days'); // 5
```

---

## Components

### Button

```typescript
interface ButtonProps {
  children: React.ReactNode;
  variant?: 'solid' | 'outline' | 'ghost' | 'link';
  color?: 'primary' | 'secondary' | 'success' | 'warning' | 'error' | 'info' | 'neutral';
  size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl';
  fullWidth?: boolean;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
  loading?: boolean;
  disabled?: boolean;
  onClick?: (event: React.MouseEvent<HTMLButtonElement>) => void;
}
```

---

### Input

```typescript
interface InputProps {
  label?: string;
  type?: 'text' | 'password' | 'email' | 'number' | 'tel' | 'url' | 'search' | 'date';
  value?: string | number;
  placeholder?: string;
  size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl';
  validationState?: 'default' | 'success' | 'error' | 'warning';
  errorMessage?: string;
  helperText?: string;
  startAdornment?: React.ReactNode;
  endAdornment?: React.ReactNode;
  fullWidth?: boolean;
  disabled?: boolean;
  required?: boolean;
  validate?: (value: string) => string | undefined;
  onChange?: (event: React.ChangeEvent<HTMLInputElement>) => void;
}
```

---

### Modal

```typescript
interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
  children: React.ReactNode;
  title?: string;
  size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl' | 'full';
  closeOnOverlayClick?: boolean;
  closeOnEscape?: boolean;
  showCloseButton?: boolean;
  centered?: boolean;
  blockScroll?: boolean;
}
```

**Sub-components:**
- `Modal.Header` - Header section
- `Modal.Body` - Body section
- `Modal.Footer` - Footer section

---

### Card

```typescript
interface CardProps {
  children: React.ReactNode;
  elevation?: 'none' | 'sm' | 'md' | 'lg' | 'xl';
  bordered?: boolean;
  hoverable?: boolean;
  fullWidth?: boolean;
  padding?: string | number;
  borderRadius?: string | number;
  onClick?: (event: React.MouseEvent<HTMLDivElement>) => void;
}
```

**Sub-components:**
- `Card.Header` - Header section
- `Card.Body` - Body section
- `Card.Footer` - Footer section
- `Card.Media` - Media section for images

---

## API Client

### `createApiClient(config: ApiClientConfig): ApiClient`

Creates a new API client instance.

```typescript
interface ApiClientConfig {
  baseUrl: string;
  timeout?: number;
  headers?: Record<string, string>;
  retries?: number;
  retryDelay?: number;
  withCredentials?: boolean;
}
```

### ApiClient Methods

| Method | Signature | Description |
|--------|-----------|-------------|
| `get` | `get<T>(url, config?)` | GET request |
| `post` | `post<T>(url, data?, config?)` | POST request |
| `put` | `put<T>(url, data?, config?)` | PUT request |
| `patch` | `patch<T>(url, data?, config?)` | PATCH request |
| `delete` | `delete<T>(url, config?)` | DELETE request |
| `addRequestInterceptor` | `(interceptor) => removeFunction` | Add request interceptor |
| `addResponseInterceptor` | `(interceptor) => removeFunction` | Add response interceptor |
| `addErrorInterceptor` | `(interceptor) => removeFunction` | Add error interceptor |

---

## React Hooks

### `useQuery<T>(url, fetcher, options?): UseQueryState<T>`

```typescript
interface UseQueryState<T> {
  data: T | undefined;
  loading: boolean;
  isInitialLoading: boolean;
  error: ApiError | null;
  isValidating: boolean;
  refetch: () => Promise<void>;
  mutate: (data: T | ((prev: T | undefined) => T)) => void;
}

interface UseQueryOptions<T> {
  enabled?: boolean;
  initialData?: T;
  revalidateInterval?: number;
  revalidateOnFocus?: boolean;
  revalidateOnReconnect?: boolean;
  retryCount?: number;
  retryDelay?: number;
  cacheTime?: number;
  staleTime?: number;
  onSuccess?: (data: T) => void;
  onError?: (error: ApiError) => void;
}
```

---

### `useMutation<TData, TVariables>(mutationFn, options?): UseMutationState`

```typescript
interface UseMutationState<TData, TVariables> {
  data: TData | undefined;
  loading: boolean;
  error: ApiError | null;
  isSuccess: boolean;
  isError: boolean;
  mutate: (variables: TVariables) => Promise<TData>;
  mutateAsync: (variables: TVariables) => Promise<TData>;
  reset: () => void;
}

interface UseMutationOptions<TData, TVariables> {
  onMutate?: (variables: TVariables) => void | Promise<void>;
  onSuccess?: (data: TData, variables: TVariables) => void | Promise<void>;
  onError?: (error: ApiError, variables: TVariables) => void | Promise<void>;
  onSettled?: (data: TData | undefined, error: ApiError | null, variables: TVariables) => void;
}
```

---

### `useDebouncedValue<T>(value: T, delay: number): T`

Returns a debounced version of the value.

---

### `useLocalStorage<T>(key: string, initialValue: T): [T, (value: T) => void]`

Persists state in localStorage.

---

## Types

### Utility Types

```typescript
type DeepPartial<T> = {
  [P in keyof T]?: T[P] extends object ? DeepPartial<T[P]> : T[P];
};

type Awaited<T> = T extends Promise<infer U> ? U : T;

type RequiredKeys<T, K extends keyof T> = T & Required<Pick<T, K>>;
```

### API Types

```typescript
type HttpMethod = 'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE' | 'HEAD' | 'OPTIONS';

interface RequestConfig {
  url: string;
  method?: HttpMethod;
  headers?: Record<string, string>;
  params?: Record<string, string | number | boolean>;
  data?: unknown;
  timeout?: number;
  withCredentials?: boolean;
  responseType?: 'json' | 'text' | 'blob' | 'arraybuffer';
}

interface ApiResponse<T> {
  data: T;
  status: number;
  statusText: string;
  headers: Record<string, string>;
  config: RequestConfig;
}

interface ApiError {
  message: string;
  status?: number;
  code?: string;
  details?: Record<string, unknown>;
}
```

### Component Types

```typescript
type Size = 'xs' | 'sm' | 'md' | 'lg' | 'xl';
type ColorVariant = 'primary' | 'secondary' | 'success' | 'warning' | 'error' | 'info' | 'neutral';

interface BaseComponentProps {
  className?: string;
  style?: React.CSSProperties;
  id?: string;
  'data-testid'?: string;
}
```

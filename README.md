# @cursor/utility-library

A comprehensive TypeScript utility library providing string, array, object, and date manipulation utilities, React UI components, and an HTTP API client with hooks for data fetching.

[![npm version](https://badge.fury.io/js/%40cursor%2Futility-library.svg)](https://www.npmjs.com/package/@cursor/utility-library)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.2+-blue.svg)](https://www.typescriptlang.org/)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)

## Table of Contents

- [Installation](#installation)
- [Quick Start](#quick-start)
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
  - [Creating a Client](#creating-a-client)
  - [Making Requests](#making-requests)
  - [Interceptors](#interceptors)
- [React Hooks](#react-hooks)
  - [useQuery](#usequery)
  - [useMutation](#usemutation)
  - [useDebouncedValue](#usedebouncedvalue)
  - [useLocalStorage](#uselocalstorage)
- [TypeScript Support](#typescript-support)
- [Contributing](#contributing)
- [License](#license)

## Installation

```bash
# Using npm
npm install @cursor/utility-library

# Using yarn
yarn add @cursor/utility-library

# Using pnpm
pnpm add @cursor/utility-library
```

### Peer Dependencies

For React components, you'll need:

```bash
npm install react react-dom
```

## Quick Start

```typescript
// Import utilities
import { capitalize, chunk, deepClone, formatDate } from '@cursor/utility-library/utils';

// Import components
import { Button, Input, Modal, Card } from '@cursor/utility-library/components';

// Import API client and hooks
import { createApiClient, useQuery, useMutation } from '@cursor/utility-library/api';

// Use utilities
const title = capitalize('hello world'); // 'Hello world'
const chunks = chunk([1, 2, 3, 4, 5], 2); // [[1, 2], [3, 4], [5]]

// Use components
<Button variant="solid" color="primary" onClick={handleClick}>
  Click Me
</Button>

// Use API client
const api = createApiClient({ baseUrl: 'https://api.example.com' });
const users = await api.get<User[]>('/users');
```

---

## Utility Functions

### String Utilities

Functions for string manipulation, case conversion, validation, and formatting.

#### Case Conversion

```typescript
import {
  capitalize,
  capitalizeWords,
  camelCase,
  pascalCase,
  snakeCase,
  kebabCase,
  constantCase,
} from '@cursor/utility-library/utils';

capitalize('hello world');     // 'Hello world'
capitalizeWords('hello world'); // 'Hello World'
camelCase('hello world');      // 'helloWorld'
pascalCase('hello-world');     // 'HelloWorld'
snakeCase('helloWorld');       // 'hello_world'
kebabCase('HelloWorld');       // 'hello-world'
constantCase('helloWorld');    // 'HELLO_WORLD'
```

#### String Formatting

```typescript
import {
  truncate,
  truncateMiddle,
  padStart,
  padEnd,
  slugify,
  wordWrap,
  maskString,
} from '@cursor/utility-library/utils';

truncate('Hello, World!', 10);        // 'Hello, ...'
truncateMiddle('abcdefghij', 8);      // 'abc...ij'
padStart('5', 3, '0');                // '005'
slugify('Hello World!');              // 'hello-world'
wordWrap('Long text here', 10);       // 'Long text\nhere'
maskString('1234567890123456');        // '************3456'
```

#### String Validation

```typescript
import {
  isBlank,
  isNotBlank,
  isValidEmail,
  isValidUrl,
  isAlphanumeric,
} from '@cursor/utility-library/utils';

isBlank('');                          // true
isBlank('   ');                       // true
isNotBlank('hello');                  // true
isValidEmail('user@example.com');     // true
isValidUrl('https://example.com');    // true
isAlphanumeric('Hello123');           // true
```

#### HTML Utilities

```typescript
import { escapeHtml, unescapeHtml } from '@cursor/utility-library/utils';

escapeHtml('<script>alert("XSS")</script>');
// '&lt;script&gt;alert(&quot;XSS&quot;)&lt;/script&gt;'

unescapeHtml('&lt;div&gt;Hello&lt;/div&gt;');
// '<div>Hello</div>'
```

---

### Array Utilities

Functions for array manipulation, transformation, and mathematical operations.

#### Array Creation & Transformation

```typescript
import {
  range,
  chunk,
  flatten,
  unique,
  compact,
} from '@cursor/utility-library/utils';

range(1, 5);                   // [1, 2, 3, 4, 5]
range(0, 10, 2);               // [0, 2, 4, 6, 8, 10]
chunk([1, 2, 3, 4, 5], 2);     // [[1, 2], [3, 4], [5]]
flatten([[1, 2], [3, 4]]);     // [1, 2, 3, 4]
unique([1, 2, 2, 3, 3, 3]);    // [1, 2, 3]
compact([0, 1, false, 2, '', 3]); // [1, 2, 3]
```

#### Array Searching

```typescript
import {
  first,
  last,
  nth,
  findOrDefault,
  partition,
} from '@cursor/utility-library/utils';

first([1, 2, 3]);              // 1
last([1, 2, 3]);               // 3
nth([1, 2, 3, 4, 5], -1);      // 5 (last element)

const users = [{ id: 1, name: 'Alice' }, { id: 2, name: 'Bob' }];
findOrDefault(users, u => u.id === 99, { id: 0, name: 'Unknown' });

partition([1, 2, 3, 4, 5], n => n % 2 === 0);
// [[2, 4], [1, 3, 5]]
```

#### Grouping & Organization

```typescript
import { groupBy, countBy, keyBy } from '@cursor/utility-library/utils';

const users = [
  { name: 'Alice', role: 'admin' },
  { name: 'Bob', role: 'user' },
  { name: 'Charlie', role: 'admin' },
];

groupBy(users, u => u.role);
// { admin: [Alice, Charlie], user: [Bob] }

countBy(['a', 'b', 'a', 'c', 'a', 'b']);
// Map { 'a' => 3, 'b' => 2, 'c' => 1 }

keyBy(users, u => u.name, u => u.role);
// { Alice: 'admin', Bob: 'user', Charlie: 'admin' }
```

#### Set Operations

```typescript
import { difference, intersection, union } from '@cursor/utility-library/utils';

difference([1, 2, 3, 4], [2, 4]);    // [1, 3]
intersection([1, 2, 3], [2, 3, 4]);  // [2, 3]
union([1, 2, 3], [2, 3, 4]);         // [1, 2, 3, 4]
```

#### Array Math

```typescript
import { sum, average, min, max, minBy, maxBy } from '@cursor/utility-library/utils';

sum([1, 2, 3, 4, 5]);          // 15
average([1, 2, 3, 4, 5]);      // 3
min([3, 1, 4, 1, 5]);          // 1
max([3, 1, 4, 1, 5]);          // 5

const products = [
  { name: 'Apple', price: 1.5 },
  { name: 'Banana', price: 0.5 },
];
minBy(products, p => p.price);  // { name: 'Banana', price: 0.5 }
maxBy(products, p => p.price);  // { name: 'Apple', price: 1.5 }
```

---

### Object Utilities

Functions for deep operations, property access, and object transformation.

#### Deep Operations

```typescript
import { deepClone, deepEqual, deepMerge } from '@cursor/utility-library/utils';

const obj = { a: { b: { c: 1 } } };
const clone = deepClone(obj);
clone.a.b.c = 999;
console.log(obj.a.b.c); // 1 (unchanged)

deepEqual({ a: 1, b: { c: 2 } }, { a: 1, b: { c: 2 } }); // true

const defaults = { a: 1, b: { c: 2, d: 3 } };
const overrides = { b: { c: 99 } };
deepMerge(defaults, overrides); // { a: 1, b: { c: 99, d: 3 } }
```

#### Property Access

```typescript
import { get, set, has } from '@cursor/utility-library/utils';

const obj = { a: { b: { c: 42 } }, arr: [{ x: 1 }] };

get(obj, 'a.b.c');              // 42
get(obj, 'arr[0].x');           // 1
get(obj, 'missing.path', 'default'); // 'default'

set(obj, 'a.b.d', 100);         // { a: { b: { c: 42, d: 100 } }, ... }
has(obj, 'a.b.c');              // true
```

#### Object Transformation

```typescript
import {
  pick,
  omit,
  mapValues,
  mapKeys,
  filterObject,
  invert,
} from '@cursor/utility-library/utils';

const user = { id: 1, name: 'Alice', password: 'secret' };

pick(user, ['id', 'name']);     // { id: 1, name: 'Alice' }
omit(user, ['password']);       // { id: 1, name: 'Alice' }

const prices = { apple: 1.5, banana: 0.5 };
mapValues(prices, p => p * 2);  // { apple: 3, banana: 1 }
mapKeys(prices, k => k.toUpperCase()); // { APPLE: 1.5, BANANA: 0.5 }

filterObject({ a: 1, b: 2, c: 3 }, v => v > 1); // { b: 2, c: 3 }
invert({ a: '1', b: '2' });     // { '1': 'a', '2': 'b' }
```

#### Object Utilities

```typescript
import {
  isPlainObject,
  isEmpty,
  flattenObject,
  unflattenObject,
  cleanObject,
} from '@cursor/utility-library/utils';

isPlainObject({});              // true
isPlainObject([]);              // false
isEmpty({});                    // true

flattenObject({ a: { b: { c: 1 } } }); // { 'a.b.c': 1 }
unflattenObject({ 'a.b.c': 1 }); // { a: { b: { c: 1 } } }

cleanObject({ a: 1, b: null, c: undefined }); // { a: 1 }
```

---

### Date Utilities

Functions for date formatting, arithmetic, and comparison.

#### Date Formatting

```typescript
import { formatDate, relativeTime, getMonthName, getDayName } from '@cursor/utility-library/utils';

const date = new Date('2024-03-15T14:30:00');

formatDate(date, 'YYYY-MM-DD');        // '2024-03-15'
formatDate(date, 'DD/MM/YYYY HH:mm');  // '15/03/2024 14:30'
formatDate(date, 'h:mm A');            // '2:30 PM'

relativeTime(new Date(Date.now() - 3600000)); // '1 hour ago'
relativeTime(new Date(Date.now() + 86400000)); // 'in 1 day'

getMonthName(date);             // 'March'
getMonthName(date, true);       // 'Mar'
getDayName(date);               // 'Friday'
```

#### Date Arithmetic

```typescript
import {
  addDays,
  addMonths,
  addYears,
  addHours,
  addMinutes,
} from '@cursor/utility-library/utils';

const date = new Date('2024-03-15');

addDays(date, 7);               // 2024-03-22
addDays(date, -5);              // 2024-03-10
addMonths(date, 1);             // 2024-04-15
addYears(date, 1);              // 2025-03-15
addHours(date, 5);              // 2024-03-15 05:00
```

#### Date Comparison

```typescript
import {
  isWeekend,
  isWeekday,
  isSameDay,
  isBefore,
  isAfter,
  isBetween,
} from '@cursor/utility-library/utils';

isWeekend(new Date('2024-03-16')); // true (Saturday)
isWeekday(new Date('2024-03-15')); // true (Friday)

isSameDay(new Date('2024-03-15T10:00'), new Date('2024-03-15T20:00')); // true
isBefore(new Date('2024-03-15'), new Date('2024-03-16')); // true
isAfter(new Date('2024-03-16'), new Date('2024-03-15'));  // true

const start = new Date('2024-03-01');
const end = new Date('2024-03-31');
isBetween(new Date('2024-03-15'), start, end); // true
```

#### Date Calculations

```typescript
import {
  dateDiff,
  startOf,
  endOf,
  getDaysInMonth,
  isLeapYear,
  getWeekNumber,
  getQuarter,
} from '@cursor/utility-library/utils';

dateDiff(new Date('2024-03-15'), new Date('2024-03-20'), 'days'); // 5

startOf(new Date('2024-03-15'), 'month'); // 2024-03-01
endOf(new Date('2024-03-15'), 'month');   // 2024-03-31

getDaysInMonth(2024, 2);        // 29 (leap year)
isLeapYear(2024);               // true
getWeekNumber(new Date('2024-03-15')); // 11
getQuarter(new Date('2024-09-15'));    // 3
```

---

## Components

### Button

A versatile button component with multiple variants, sizes, and states.

```tsx
import { Button } from '@cursor/utility-library/components';

// Basic usage
<Button onClick={() => console.log('Clicked!')}>
  Click Me
</Button>

// Variants
<Button variant="solid" color="primary">Solid</Button>
<Button variant="outline" color="secondary">Outline</Button>
<Button variant="ghost" color="error">Ghost</Button>
<Button variant="link" color="info">Link</Button>

// Sizes
<Button size="xs">Extra Small</Button>
<Button size="sm">Small</Button>
<Button size="md">Medium</Button>
<Button size="lg">Large</Button>
<Button size="xl">Extra Large</Button>

// With icons
<Button leftIcon={<SearchIcon />}>Search</Button>
<Button rightIcon={<ArrowIcon />}>Next</Button>

// Loading state
<Button loading>Submitting...</Button>

// Full width
<Button fullWidth>Full Width Button</Button>

// Disabled
<Button disabled>Cannot Click</Button>
```

#### Button Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `variant` | `'solid' \| 'outline' \| 'ghost' \| 'link'` | `'solid'` | Visual style variant |
| `color` | `'primary' \| 'secondary' \| 'success' \| 'warning' \| 'error' \| 'info' \| 'neutral'` | `'primary'` | Color scheme |
| `size` | `'xs' \| 'sm' \| 'md' \| 'lg' \| 'xl'` | `'md'` | Button size |
| `fullWidth` | `boolean` | `false` | Take full container width |
| `loading` | `boolean` | `false` | Show loading state |
| `disabled` | `boolean` | `false` | Disable the button |
| `leftIcon` | `ReactNode` | - | Icon before text |
| `rightIcon` | `ReactNode` | - | Icon after text |

---

### Input

A flexible input component with validation support and accessibility features.

```tsx
import { Input } from '@cursor/utility-library/components';

// Basic usage
<Input
  label="Username"
  value={value}
  onChange={(e) => setValue(e.target.value)}
  placeholder="Enter your username"
/>

// Different types
<Input type="email" label="Email" />
<Input type="password" label="Password" />
<Input type="number" label="Amount" />
<Input type="search" label="Search" />

// Validation states
<Input
  label="Email"
  validationState="error"
  errorMessage="Invalid email format"
/>
<Input
  label="Name"
  validationState="success"
/>

// With adornments
<Input
  type="number"
  label="Price"
  startAdornment={<span>$</span>}
  endAdornment={<span>USD</span>}
/>

// Custom validation
<Input
  label="Username"
  validate={(value) => {
    if (value.length < 3) return 'Min 3 characters';
    return undefined;
  }}
/>
```

#### Input Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `label` | `string` | - | Input label |
| `type` | `InputType` | `'text'` | Input type |
| `size` | `Size` | `'md'` | Input size |
| `validationState` | `'default' \| 'success' \| 'error' \| 'warning'` | `'default'` | Validation state |
| `errorMessage` | `string` | - | Error message |
| `helperText` | `string` | - | Helper text |
| `startAdornment` | `ReactNode` | - | Start decoration |
| `endAdornment` | `ReactNode` | - | End decoration |
| `fullWidth` | `boolean` | `false` | Full width |
| `validate` | `(value: string) => string \| undefined` | - | Custom validation |

---

### Modal

A modal dialog component with accessibility features.

```tsx
import { Modal } from '@cursor/utility-library/components';

const [isOpen, setIsOpen] = useState(false);

<Button onClick={() => setIsOpen(true)}>Open Modal</Button>

<Modal
  isOpen={isOpen}
  onClose={() => setIsOpen(false)}
  title="Example Modal"
>
  <Modal.Header>Modal Title</Modal.Header>
  <Modal.Body>
    <p>This is the modal content.</p>
  </Modal.Body>
  <Modal.Footer>
    <Button variant="ghost" onClick={() => setIsOpen(false)}>
      Cancel
    </Button>
    <Button onClick={handleConfirm}>Confirm</Button>
  </Modal.Footer>
</Modal>
```

#### Modal Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `isOpen` | `boolean` | - | Whether modal is open |
| `onClose` | `() => void` | - | Close callback |
| `title` | `string` | - | Modal title (accessibility) |
| `size` | `'xs' \| 'sm' \| 'md' \| 'lg' \| 'xl' \| 'full'` | `'md'` | Modal size |
| `closeOnOverlayClick` | `boolean` | `true` | Close on overlay click |
| `closeOnEscape` | `boolean` | `true` | Close on Escape key |
| `centered` | `boolean` | `true` | Center vertically |
| `blockScroll` | `boolean` | `true` | Block body scroll |

---

### Card

A versatile card component for grouping related content.

```tsx
import { Card } from '@cursor/utility-library/components';

// Basic card
<Card>
  <Card.Body>
    <p>Simple card content</p>
  </Card.Body>
</Card>

// Full card with all sections
<Card>
  <Card.Media src="/image.jpg" alt="Product" height="200px" />
  <Card.Header>Product Name</Card.Header>
  <Card.Body>
    <p>Product description goes here.</p>
  </Card.Body>
  <Card.Footer>
    <Button>Add to Cart</Button>
  </Card.Footer>
</Card>

// Hoverable clickable card
<Card hoverable onClick={() => navigate('/details')}>
  <Card.Body>Click to view details</Card.Body>
</Card>

// Different elevations
<Card elevation="none">No shadow</Card>
<Card elevation="sm">Small shadow</Card>
<Card elevation="lg">Large shadow</Card>
```

#### Card Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `elevation` | `'none' \| 'sm' \| 'md' \| 'lg' \| 'xl'` | `'md'` | Shadow depth |
| `bordered` | `boolean` | `true` | Show border |
| `hoverable` | `boolean` | `false` | Show hover effect |
| `fullWidth` | `boolean` | `false` | Full width |
| `padding` | `string \| number` | `'0'` | Custom padding |
| `borderRadius` | `string \| number` | `'8px'` | Border radius |

---

## API Client

### Creating a Client

```typescript
import { createApiClient } from '@cursor/utility-library/api';

const api = createApiClient({
  baseUrl: 'https://api.example.com/v1',
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
    'Authorization': `Bearer ${token}`,
  },
  retries: 3,
  retryDelay: 1000,
});
```

### Making Requests

```typescript
// GET request
const users = await api.get<User[]>('/users');
const user = await api.get<User>('/users/123');

// GET with query parameters
const results = await api.get<User[]>('/users', {
  params: { page: 1, limit: 10, status: 'active' },
});

// POST request
const newUser = await api.post<User>('/users', {
  name: 'John Doe',
  email: 'john@example.com',
});

// PUT request
const updatedUser = await api.put<User>('/users/123', {
  name: 'John Updated',
});

// PATCH request
await api.patch<User>('/users/123', { name: 'New Name' });

// DELETE request
await api.delete('/users/123');
```

### Interceptors

```typescript
// Request interceptor - add auth token
api.addRequestInterceptor((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers = {
      ...config.headers,
      Authorization: `Bearer ${token}`,
    };
  }
  return config;
});

// Response interceptor - transform data
api.addResponseInterceptor((response) => {
  console.log(`Response: ${response.status}`);
  return response;
});

// Error interceptor - handle 401
api.addErrorInterceptor(async (error) => {
  if (error.status === 401) {
    await refreshToken();
    // Optionally retry the request
  }
  throw error;
});
```

---

## React Hooks

### useQuery

A hook for data fetching with caching and automatic revalidation.

```tsx
import { useQuery } from '@cursor/utility-library/api';

function UserProfile({ userId }) {
  const { data, loading, error, refetch } = useQuery<User>(
    `/api/users/${userId}`,
    () => api.get<User>(`/users/${userId}`)
  );

  if (loading) return <Spinner />;
  if (error) return <Error message={error.message} />;

  return (
    <div>
      <h1>{data?.name}</h1>
      <button onClick={refetch}>Refresh</button>
    </div>
  );
}
```

#### useQuery Options

```typescript
useQuery(url, fetcher, {
  enabled: true,              // Enable/disable the query
  initialData: undefined,     // Initial data before fetch
  revalidateInterval: 0,      // Auto-revalidate interval (ms)
  revalidateOnFocus: false,   // Revalidate on window focus
  revalidateOnReconnect: false, // Revalidate on reconnect
  retryCount: 3,              // Retry attempts
  retryDelay: 1000,           // Retry delay (ms)
  cacheTime: 300000,          // Cache lifetime (ms)
  staleTime: 0,               // Time until data is stale
  onSuccess: (data) => {},    // Success callback
  onError: (error) => {},     // Error callback
});
```

### useMutation

A hook for mutations (POST, PUT, DELETE) with loading and error states.

```tsx
import { useMutation } from '@cursor/utility-library/api';

function CreateUserForm() {
  const { mutate, loading, error, isSuccess } = useMutation<User, CreateUserInput>(
    (input) => api.post<User>('/users', input),
    {
      onSuccess: (data) => {
        toast.success('User created!');
        router.push(`/users/${data.id}`);
      },
      onError: (error) => {
        toast.error(error.message);
      },
    }
  );

  const handleSubmit = (data: CreateUserInput) => {
    mutate(data);
  };

  return (
    <form onSubmit={handleSubmit}>
      {/* form fields */}
      <Button type="submit" loading={loading}>
        Create User
      </Button>
    </form>
  );
}
```

### useDebouncedValue

A hook that returns a debounced value.

```tsx
import { useDebouncedValue } from '@cursor/utility-library/api';

function SearchInput() {
  const [search, setSearch] = useState('');
  const debouncedSearch = useDebouncedValue(search, 300);

  const { data } = useQuery(
    `/api/search?q=${debouncedSearch}`,
    () => api.get(`/search?q=${debouncedSearch}`),
    { enabled: debouncedSearch.length > 2 }
  );

  return (
    <Input
      value={search}
      onChange={(e) => setSearch(e.target.value)}
      placeholder="Search..."
    />
  );
}
```

### useLocalStorage

A hook for persisting state in localStorage.

```tsx
import { useLocalStorage } from '@cursor/utility-library/api';

function ThemeToggle() {
  const [theme, setTheme] = useLocalStorage('theme', 'light');

  return (
    <button onClick={() => setTheme(t => t === 'light' ? 'dark' : 'light')}>
      Current: {theme}
    </button>
  );
}
```

---

## TypeScript Support

This library is written in TypeScript and provides complete type definitions.

```typescript
import type {
  // Utility types
  DeepPartial,
  Awaited,
  RequiredKeys,
  
  // API types
  RequestConfig,
  ApiResponse,
  ApiError,
  HttpMethod,
  
  // Component types
  ButtonProps,
  InputProps,
  ModalProps,
  CardProps,
  Size,
  ColorVariant,
} from '@cursor/utility-library';
```

---

## Contributing

We welcome contributions! Please see our [Contributing Guide](CONTRIBUTING.md) for details.

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

---

## License

MIT © Cursor Team

See [LICENSE](LICENSE) for more information.

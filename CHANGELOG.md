# Changelog

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.0.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [1.0.0] - 2024-12-12

### Added

#### Utility Functions

**String Utilities**
- `capitalize` - Capitalizes the first letter of a string
- `capitalizeWords` - Capitalizes the first letter of each word
- `camelCase` - Converts string to camelCase
- `pascalCase` - Converts string to PascalCase
- `snakeCase` - Converts string to snake_case
- `kebabCase` - Converts string to kebab-case
- `constantCase` - Converts string to CONSTANT_CASE
- `truncate` - Truncates string with ellipsis
- `truncateMiddle` - Truncates string in the middle
- `padStart` - Pads string at the start
- `padEnd` - Pads string at the end
- `slugify` - Creates URL-friendly slugs
- `reverse` - Reverses a string
- `repeat` - Repeats a string
- `isBlank` - Checks if string is empty/whitespace
- `isNotBlank` - Checks if string has content
- `isValidEmail` - Validates email format
- `isValidUrl` - Validates URL format
- `isAlphanumeric` - Checks for alphanumeric characters
- `countOccurrences` - Counts substring occurrences
- `extractNumbers` - Extracts numbers from string
- `wordWrap` - Wraps text at specified width
- `escapeHtml` - Escapes HTML special characters
- `unescapeHtml` - Unescapes HTML entities
- `randomString` - Generates random string
- `maskString` - Masks sensitive data

**Array Utilities**
- `range` - Creates array of numbers in range
- `chunk` - Splits array into chunks
- `flatten` - Flattens nested arrays
- `unique` - Creates array with unique values
- `compact` - Removes falsy values
- `first` - Returns first element
- `last` - Returns last element
- `nth` - Returns element at index (supports negative)
- `findOrDefault` - Finds element or returns default
- `partition` - Partitions array by predicate
- `groupBy` - Groups elements by key
- `countBy` - Counts occurrences
- `keyBy` - Creates object from array
- `difference` - Returns elements not in second array
- `intersection` - Returns common elements
- `union` - Returns all unique elements
- `sortBy` - Sorts by multiple criteria
- `shuffle` - Shuffles array (Fisher-Yates)
- `sample` - Returns random elements
- `sum` - Calculates sum
- `average` - Calculates average
- `min` - Returns minimum value
- `max` - Returns maximum value
- `minBy` - Returns element with minimum value
- `maxBy` - Returns element with maximum value
- `zip` - Combines arrays element-by-element
- `unzip` - Separates array of tuples

**Object Utilities**
- `deepClone` - Creates deep clone
- `deepEqual` - Deep equality comparison
- `deepMerge` - Deep merges objects
- `get` - Gets nested property by path
- `set` - Sets nested property by path
- `has` - Checks if path exists
- `pick` - Creates object with picked properties
- `omit` - Creates object without specified properties
- `mapValues` - Maps object values
- `mapKeys` - Maps object keys
- `filterObject` - Filters object properties
- `invert` - Inverts object keys/values
- `isPlainObject` - Checks if value is plain object
- `isEmpty` - Checks if object is empty
- `fromEntries` - Creates object from entries
- `flattenObject` - Flattens nested object
- `unflattenObject` - Unflattens dot-notation object
- `cleanObject` - Removes null/undefined values

**Date Utilities**
- `formatDate` - Formats date with format string
- `relativeTime` - Returns relative time string
- `getMonthName` - Returns month name
- `getDayName` - Returns day name
- `addDays` - Adds days to date
- `addMonths` - Adds months to date
- `addYears` - Adds years to date
- `addHours` - Adds hours to date
- `addMinutes` - Adds minutes to date
- `isWeekend` - Checks if date is weekend
- `isWeekday` - Checks if date is weekday
- `isSameDay` - Checks if dates are same day
- `isSameMonth` - Checks if dates are same month
- `isSameYear` - Checks if dates are same year
- `isBefore` - Checks if date is before another
- `isAfter` - Checks if date is after another
- `isBetween` - Checks if date is within range
- `dateDiff` - Calculates difference between dates
- `startOf` - Returns start of time period
- `endOf` - Returns end of time period
- `getDaysInMonth` - Returns days in month
- `isLeapYear` - Checks if year is leap year
- `getDateRange` - Returns array of dates in range
- `getWeekNumber` - Returns ISO week number
- `getQuarter` - Returns quarter (1-4)

#### Components

- `Button` - Versatile button with variants, sizes, icons, and loading state
- `Input` - Form input with validation, adornments, and multiple types
- `Modal` - Accessible modal dialog with customizable behavior
- `Card` - Content container with sections and media support

#### API Client

- `ApiClient` class with request/response interceptors
- `createApiClient` factory function
- Support for GET, POST, PUT, PATCH, DELETE, HEAD methods
- Automatic retries with configurable delay
- Timeout handling
- Query parameter serialization

#### React Hooks

- `useQuery` - Data fetching with caching and revalidation
- `useMutation` - Mutations with loading and error states
- `useDebouncedValue` - Debounced value hook
- `useLocalStorage` - LocalStorage persistence hook

#### Types

- Complete TypeScript type definitions
- Utility types: `DeepPartial`, `Awaited`, `RequiredKeys`
- API types: `RequestConfig`, `ApiResponse`, `ApiError`
- Component types: `ButtonProps`, `InputProps`, `ModalProps`, `CardProps`

#### Documentation

- Comprehensive README with usage examples
- API reference documentation
- Contributing guidelines
- JSDoc comments on all public APIs

---

## [Unreleased]

### Planned
- Additional components (Select, Checkbox, Radio, Toast)
- More utility functions
- Server-side rendering support
- Internationalization utilities

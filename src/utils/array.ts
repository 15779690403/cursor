/**
 * @fileoverview Array manipulation utilities.
 * @module utils/array
 * @description Provides a comprehensive set of array manipulation functions
 * including sorting, filtering, grouping, and transformation utilities.
 * 
 * @example
 * ```typescript
 * import { chunk, unique, groupBy } from '@cursor/utility-library/utils';
 * 
 * chunk([1, 2, 3, 4, 5], 2);              // [[1, 2], [3, 4], [5]]
 * unique([1, 2, 2, 3, 3, 3]);             // [1, 2, 3]
 * groupBy(users, user => user.role);      // { admin: [...], user: [...] }
 * ```
 */

// ============================================================================
// Array Creation and Transformation
// ============================================================================

/**
 * Creates an array of numbers from start to end (inclusive).
 * 
 * @param {number} start - The starting number
 * @param {number} end - The ending number
 * @param {number} [step=1] - The increment between numbers
 * @returns {number[]} An array of numbers in the range
 * 
 * @throws {Error} If step is zero
 * @throws {Error} If step direction doesn't match range direction
 * 
 * @example
 * ```typescript
 * range(1, 5);        // [1, 2, 3, 4, 5]
 * range(0, 10, 2);    // [0, 2, 4, 6, 8, 10]
 * range(5, 1, -1);    // [5, 4, 3, 2, 1]
 * range(0, 0);        // [0]
 * ```
 * 
 * @since 1.0.0
 * @category Array
 * @public
 */
export function range(start: number, end: number, step: number = 1): number[] {
  if (step === 0) {
    throw new Error('Step cannot be zero');
  }
  
  if ((start < end && step < 0) || (start > end && step > 0)) {
    throw new Error('Step direction must match range direction');
  }
  
  const result: number[] = [];
  
  if (step > 0) {
    for (let i = start; i <= end; i += step) {
      result.push(i);
    }
  } else {
    for (let i = start; i >= end; i += step) {
      result.push(i);
    }
  }
  
  return result;
}

/**
 * Splits an array into chunks of a specified size.
 * 
 * @template T
 * @param {T[]} array - The array to split
 * @param {number} size - The size of each chunk
 * @returns {T[][]} An array of chunks
 * 
 * @throws {Error} If size is less than 1
 * 
 * @example
 * ```typescript
 * chunk([1, 2, 3, 4, 5], 2);     // [[1, 2], [3, 4], [5]]
 * chunk([1, 2, 3, 4], 2);        // [[1, 2], [3, 4]]
 * chunk(['a', 'b', 'c'], 1);     // [['a'], ['b'], ['c']]
 * chunk([], 3);                  // []
 * ```
 * 
 * @since 1.0.0
 * @category Array
 * @public
 */
export function chunk<T>(array: T[], size: number): T[][] {
  if (size < 1) {
    throw new Error('Chunk size must be at least 1');
  }
  
  const result: T[][] = [];
  
  for (let i = 0; i < array.length; i += size) {
    result.push(array.slice(i, i + size));
  }
  
  return result;
}

/**
 * Flattens a nested array to a single level.
 * 
 * @template T
 * @param {(T | T[])[]} array - The array to flatten
 * @param {number} [depth=1] - The depth level to flatten
 * @returns {T[]} The flattened array
 * 
 * @example
 * ```typescript
 * flatten([[1, 2], [3, 4]]);           // [1, 2, 3, 4]
 * flatten([[1, [2, 3]], [4]]);         // [1, [2, 3], 4]
 * flatten([[1, [2, [3]]]], 2);         // [1, 2, [3]]
 * flatten([[1, [2, [3]]]], Infinity);  // [1, 2, 3]
 * ```
 * 
 * @since 1.0.0
 * @category Array
 * @public
 */
export function flatten<T>(array: (T | T[])[], depth: number = 1): T[] {
  if (depth < 1) return array as T[];
  
  return array.reduce<T[]>((acc, val) => {
    if (Array.isArray(val) && depth > 0) {
      acc.push(...flatten(val as (T | T[])[], depth - 1));
    } else {
      acc.push(val as T);
    }
    return acc;
  }, []);
}

/**
 * Creates a new array with unique values.
 * 
 * @template T
 * @param {T[]} array - The array to process
 * @param {(item: T) => unknown} [keyFn] - Optional function to determine uniqueness
 * @returns {T[]} An array with unique values
 * 
 * @example
 * ```typescript
 * unique([1, 2, 2, 3, 3, 3]);              // [1, 2, 3]
 * unique(['a', 'b', 'a', 'c']);            // ['a', 'b', 'c']
 * 
 * const users = [
 *   { id: 1, name: 'Alice' },
 *   { id: 2, name: 'Bob' },
 *   { id: 1, name: 'Alice Duplicate' }
 * ];
 * unique(users, u => u.id);  // [{ id: 1, name: 'Alice' }, { id: 2, name: 'Bob' }]
 * ```
 * 
 * @since 1.0.0
 * @category Array
 * @public
 */
export function unique<T>(array: T[], keyFn?: (item: T) => unknown): T[] {
  if (!keyFn) {
    return [...new Set(array)];
  }
  
  const seen = new Set<unknown>();
  return array.filter((item) => {
    const key = keyFn(item);
    if (seen.has(key)) return false;
    seen.add(key);
    return true;
  });
}

/**
 * Removes falsy values from an array.
 * 
 * @template T
 * @param {(T | null | undefined | false | 0 | '')[]} array - The array to compact
 * @returns {T[]} An array without falsy values
 * 
 * @example
 * ```typescript
 * compact([0, 1, false, 2, '', 3, null, undefined]);
 * // [1, 2, 3]
 * 
 * compact(['a', '', 'b', null, 'c']);
 * // ['a', 'b', 'c']
 * ```
 * 
 * @since 1.0.0
 * @category Array
 * @public
 */
export function compact<T>(array: (T | null | undefined | false | 0 | '')[]): T[] {
  return array.filter(Boolean) as T[];
}

// ============================================================================
// Array Searching and Filtering
// ============================================================================

/**
 * Returns the first element of an array.
 * 
 * @template T
 * @param {T[]} array - The input array
 * @returns {T | undefined} The first element or undefined if empty
 * 
 * @example
 * ```typescript
 * first([1, 2, 3]);  // 1
 * first(['a']);      // 'a'
 * first([]);         // undefined
 * ```
 * 
 * @since 1.0.0
 * @category Array
 * @public
 */
export function first<T>(array: T[]): T | undefined {
  return array[0];
}

/**
 * Returns the last element of an array.
 * 
 * @template T
 * @param {T[]} array - The input array
 * @returns {T | undefined} The last element or undefined if empty
 * 
 * @example
 * ```typescript
 * last([1, 2, 3]);  // 3
 * last(['a']);      // 'a'
 * last([]);         // undefined
 * ```
 * 
 * @since 1.0.0
 * @category Array
 * @public
 */
export function last<T>(array: T[]): T | undefined {
  return array[array.length - 1];
}

/**
 * Returns the element at a specified index, supporting negative indices.
 * 
 * @template T
 * @param {T[]} array - The input array
 * @param {number} index - The index (negative counts from end)
 * @returns {T | undefined} The element at the index
 * 
 * @example
 * ```typescript
 * nth([1, 2, 3, 4, 5], 0);   // 1
 * nth([1, 2, 3, 4, 5], 2);   // 3
 * nth([1, 2, 3, 4, 5], -1);  // 5
 * nth([1, 2, 3, 4, 5], -2);  // 4
 * nth([1, 2, 3], 10);        // undefined
 * ```
 * 
 * @since 1.0.0
 * @category Array
 * @public
 */
export function nth<T>(array: T[], index: number): T | undefined {
  if (index < 0) {
    index = array.length + index;
  }
  return array[index];
}

/**
 * Finds an element and returns it, or a default value if not found.
 * 
 * @template T
 * @param {T[]} array - The array to search
 * @param {(item: T, index: number) => boolean} predicate - The search predicate
 * @param {T} defaultValue - The default value if not found
 * @returns {T} The found element or default value
 * 
 * @example
 * ```typescript
 * const users = [{ id: 1, name: 'Alice' }, { id: 2, name: 'Bob' }];
 * 
 * findOrDefault(users, u => u.id === 1, { id: 0, name: 'Unknown' });
 * // { id: 1, name: 'Alice' }
 * 
 * findOrDefault(users, u => u.id === 99, { id: 0, name: 'Unknown' });
 * // { id: 0, name: 'Unknown' }
 * ```
 * 
 * @since 1.0.0
 * @category Array
 * @public
 */
export function findOrDefault<T>(
  array: T[],
  predicate: (item: T, index: number) => boolean,
  defaultValue: T
): T {
  const found = array.find(predicate);
  return found !== undefined ? found : defaultValue;
}

/**
 * Partitions an array into two arrays based on a predicate.
 * 
 * @template T
 * @param {T[]} array - The array to partition
 * @param {(item: T, index: number) => boolean} predicate - The partition predicate
 * @returns {[T[], T[]]} A tuple of [matching, non-matching] arrays
 * 
 * @example
 * ```typescript
 * partition([1, 2, 3, 4, 5], n => n % 2 === 0);
 * // [[2, 4], [1, 3, 5]]
 * 
 * const users = [
 *   { name: 'Alice', active: true },
 *   { name: 'Bob', active: false },
 *   { name: 'Charlie', active: true }
 * ];
 * partition(users, u => u.active);
 * // [[Alice, Charlie], [Bob]]
 * ```
 * 
 * @since 1.0.0
 * @category Array
 * @public
 */
export function partition<T>(
  array: T[],
  predicate: (item: T, index: number) => boolean
): [T[], T[]] {
  const matches: T[] = [];
  const nonMatches: T[] = [];
  
  array.forEach((item, index) => {
    if (predicate(item, index)) {
      matches.push(item);
    } else {
      nonMatches.push(item);
    }
  });
  
  return [matches, nonMatches];
}

// ============================================================================
// Array Grouping and Organization
// ============================================================================

/**
 * Groups array elements by a key function.
 * 
 * @template T
 * @template K - The key type (string or number)
 * @param {T[]} array - The array to group
 * @param {(item: T) => K} keyFn - Function to extract the grouping key
 * @returns {Record<K, T[]>} An object with grouped arrays
 * 
 * @example
 * ```typescript
 * const users = [
 *   { name: 'Alice', role: 'admin' },
 *   { name: 'Bob', role: 'user' },
 *   { name: 'Charlie', role: 'admin' },
 *   { name: 'Diana', role: 'user' }
 * ];
 * 
 * groupBy(users, u => u.role);
 * // {
 * //   admin: [{ name: 'Alice', role: 'admin' }, { name: 'Charlie', role: 'admin' }],
 * //   user: [{ name: 'Bob', role: 'user' }, { name: 'Diana', role: 'user' }]
 * // }
 * 
 * groupBy([1, 2, 3, 4, 5], n => n % 2 === 0 ? 'even' : 'odd');
 * // { odd: [1, 3, 5], even: [2, 4] }
 * ```
 * 
 * @since 1.0.0
 * @category Array
 * @public
 */
export function groupBy<T, K extends string | number>(
  array: T[],
  keyFn: (item: T) => K
): Record<K, T[]> {
  return array.reduce((groups, item) => {
    const key = keyFn(item);
    if (!groups[key]) {
      groups[key] = [];
    }
    groups[key].push(item);
    return groups;
  }, {} as Record<K, T[]>);
}

/**
 * Counts occurrences of each unique value in an array.
 * 
 * @template T
 * @template K - The key type
 * @param {T[]} array - The array to count
 * @param {(item: T) => K} [keyFn] - Optional function to extract count key
 * @returns {Map<K, number>} A map of values to their counts
 * 
 * @example
 * ```typescript
 * countBy(['a', 'b', 'a', 'c', 'a', 'b']);
 * // Map { 'a' => 3, 'b' => 2, 'c' => 1 }
 * 
 * countBy([1.2, 2.5, 1.8, 2.1, 3.7], n => Math.floor(n));
 * // Map { 1 => 2, 2 => 2, 3 => 1 }
 * ```
 * 
 * @since 1.0.0
 * @category Array
 * @public
 */
export function countBy<T, K = T>(
  array: T[],
  keyFn?: (item: T) => K
): Map<K, number> {
  const counts = new Map<K, number>();
  
  for (const item of array) {
    const key = keyFn ? keyFn(item) : (item as unknown as K);
    counts.set(key, (counts.get(key) || 0) + 1);
  }
  
  return counts;
}

/**
 * Creates an object from an array using key and value functions.
 * 
 * @template T
 * @template K - The key type
 * @template V - The value type
 * @param {T[]} array - The source array
 * @param {(item: T) => K} keyFn - Function to extract the key
 * @param {(item: T) => V} valueFn - Function to extract the value
 * @returns {Record<K, V>} The resulting object
 * 
 * @example
 * ```typescript
 * const users = [
 *   { id: 1, name: 'Alice' },
 *   { id: 2, name: 'Bob' }
 * ];
 * 
 * keyBy(users, u => u.id, u => u.name);
 * // { 1: 'Alice', 2: 'Bob' }
 * 
 * keyBy(users, u => u.id, u => u);
 * // { 1: { id: 1, name: 'Alice' }, 2: { id: 2, name: 'Bob' } }
 * ```
 * 
 * @since 1.0.0
 * @category Array
 * @public
 */
export function keyBy<T, K extends string | number, V>(
  array: T[],
  keyFn: (item: T) => K,
  valueFn: (item: T) => V
): Record<K, V> {
  return array.reduce((obj, item) => {
    obj[keyFn(item)] = valueFn(item);
    return obj;
  }, {} as Record<K, V>);
}

// ============================================================================
// Array Set Operations
// ============================================================================

/**
 * Returns elements that exist in the first array but not in the second.
 * 
 * @template T
 * @param {T[]} array1 - The first array
 * @param {T[]} array2 - The second array
 * @param {(item: T) => unknown} [keyFn] - Optional function for comparison
 * @returns {T[]} Elements in array1 not in array2
 * 
 * @example
 * ```typescript
 * difference([1, 2, 3, 4], [2, 4]);  // [1, 3]
 * difference(['a', 'b', 'c'], ['b']); // ['a', 'c']
 * 
 * const users1 = [{ id: 1 }, { id: 2 }, { id: 3 }];
 * const users2 = [{ id: 2 }];
 * difference(users1, users2, u => u.id);  // [{ id: 1 }, { id: 3 }]
 * ```
 * 
 * @since 1.0.0
 * @category Array
 * @public
 */
export function difference<T>(
  array1: T[],
  array2: T[],
  keyFn?: (item: T) => unknown
): T[] {
  if (keyFn) {
    const keys2 = new Set(array2.map(keyFn));
    return array1.filter((item) => !keys2.has(keyFn(item)));
  }
  
  const set2 = new Set(array2);
  return array1.filter((item) => !set2.has(item));
}

/**
 * Returns elements that exist in both arrays.
 * 
 * @template T
 * @param {T[]} array1 - The first array
 * @param {T[]} array2 - The second array
 * @param {(item: T) => unknown} [keyFn] - Optional function for comparison
 * @returns {T[]} Elements in both arrays
 * 
 * @example
 * ```typescript
 * intersection([1, 2, 3], [2, 3, 4]);  // [2, 3]
 * intersection(['a', 'b'], ['b', 'c']); // ['b']
 * 
 * const users1 = [{ id: 1 }, { id: 2 }];
 * const users2 = [{ id: 2 }, { id: 3 }];
 * intersection(users1, users2, u => u.id);  // [{ id: 2 }]
 * ```
 * 
 * @since 1.0.0
 * @category Array
 * @public
 */
export function intersection<T>(
  array1: T[],
  array2: T[],
  keyFn?: (item: T) => unknown
): T[] {
  if (keyFn) {
    const keys2 = new Set(array2.map(keyFn));
    return array1.filter((item) => keys2.has(keyFn(item)));
  }
  
  const set2 = new Set(array2);
  return array1.filter((item) => set2.has(item));
}

/**
 * Returns all unique elements from both arrays.
 * 
 * @template T
 * @param {T[]} array1 - The first array
 * @param {T[]} array2 - The second array
 * @returns {T[]} All unique elements from both arrays
 * 
 * @example
 * ```typescript
 * union([1, 2, 3], [2, 3, 4]);  // [1, 2, 3, 4]
 * union(['a', 'b'], ['b', 'c']); // ['a', 'b', 'c']
 * ```
 * 
 * @since 1.0.0
 * @category Array
 * @public
 */
export function union<T>(array1: T[], array2: T[]): T[] {
  return [...new Set([...array1, ...array2])];
}

// ============================================================================
// Array Sorting
// ============================================================================

/**
 * Sorts an array by multiple criteria.
 * 
 * @template T
 * @param {T[]} array - The array to sort
 * @param {Array<(a: T, b: T) => number>} comparators - Array of comparator functions
 * @returns {T[]} A new sorted array
 * 
 * @example
 * ```typescript
 * const users = [
 *   { name: 'Charlie', age: 25 },
 *   { name: 'Alice', age: 30 },
 *   { name: 'Bob', age: 25 }
 * ];
 * 
 * // Sort by age, then by name
 * sortBy(users, [
 *   (a, b) => a.age - b.age,
 *   (a, b) => a.name.localeCompare(b.name)
 * ]);
 * // [{ name: 'Bob', age: 25 }, { name: 'Charlie', age: 25 }, { name: 'Alice', age: 30 }]
 * ```
 * 
 * @since 1.0.0
 * @category Array
 * @public
 */
export function sortBy<T>(
  array: T[],
  comparators: Array<(a: T, b: T) => number>
): T[] {
  return [...array].sort((a, b) => {
    for (const comparator of comparators) {
      const result = comparator(a, b);
      if (result !== 0) return result;
    }
    return 0;
  });
}

/**
 * Returns a shuffled copy of an array using Fisher-Yates algorithm.
 * 
 * @template T
 * @param {T[]} array - The array to shuffle
 * @returns {T[]} A new shuffled array
 * 
 * @example
 * ```typescript
 * shuffle([1, 2, 3, 4, 5]);  // e.g., [3, 1, 5, 2, 4]
 * shuffle(['a', 'b', 'c']);  // e.g., ['c', 'a', 'b']
 * ```
 * 
 * @since 1.0.0
 * @category Array
 * @public
 */
export function shuffle<T>(array: T[]): T[] {
  const result = [...array];
  
  for (let i = result.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [result[i], result[j]] = [result[j], result[i]];
  }
  
  return result;
}

/**
 * Returns n random elements from an array.
 * 
 * @template T
 * @param {T[]} array - The source array
 * @param {number} [count=1] - Number of elements to sample
 * @returns {T[]} Array of sampled elements
 * 
 * @example
 * ```typescript
 * sample([1, 2, 3, 4, 5], 2);  // e.g., [3, 1]
 * sample(['a', 'b', 'c'], 1);  // e.g., ['b']
 * sample([1, 2], 5);           // [1, 2] (capped at array length)
 * ```
 * 
 * @since 1.0.0
 * @category Array
 * @public
 */
export function sample<T>(array: T[], count: number = 1): T[] {
  const shuffled = shuffle(array);
  return shuffled.slice(0, Math.min(count, array.length));
}

// ============================================================================
// Array Math Operations
// ============================================================================

/**
 * Calculates the sum of array elements.
 * 
 * @param {number[]} array - The array of numbers
 * @returns {number} The sum of all elements
 * 
 * @example
 * ```typescript
 * sum([1, 2, 3, 4, 5]);  // 15
 * sum([10, -5, 3]);      // 8
 * sum([]);               // 0
 * ```
 * 
 * @since 1.0.0
 * @category Array
 * @public
 */
export function sum(array: number[]): number {
  return array.reduce((acc, val) => acc + val, 0);
}

/**
 * Calculates the average of array elements.
 * 
 * @param {number[]} array - The array of numbers
 * @returns {number} The average value
 * 
 * @throws {Error} If the array is empty
 * 
 * @example
 * ```typescript
 * average([1, 2, 3, 4, 5]);  // 3
 * average([10, 20]);         // 15
 * average([5]);              // 5
 * ```
 * 
 * @since 1.0.0
 * @category Array
 * @public
 */
export function average(array: number[]): number {
  if (array.length === 0) {
    throw new Error('Cannot calculate average of empty array');
  }
  return sum(array) / array.length;
}

/**
 * Returns the minimum value in an array.
 * 
 * @param {number[]} array - The array of numbers
 * @returns {number | undefined} The minimum value
 * 
 * @example
 * ```typescript
 * min([3, 1, 4, 1, 5]);  // 1
 * min([-5, 0, 5]);       // -5
 * min([]);               // undefined
 * ```
 * 
 * @since 1.0.0
 * @category Array
 * @public
 */
export function min(array: number[]): number | undefined {
  if (array.length === 0) return undefined;
  return Math.min(...array);
}

/**
 * Returns the maximum value in an array.
 * 
 * @param {number[]} array - The array of numbers
 * @returns {number | undefined} The maximum value
 * 
 * @example
 * ```typescript
 * max([3, 1, 4, 1, 5]);  // 5
 * max([-5, 0, 5]);       // 5
 * max([]);               // undefined
 * ```
 * 
 * @since 1.0.0
 * @category Array
 * @public
 */
export function max(array: number[]): number | undefined {
  if (array.length === 0) return undefined;
  return Math.max(...array);
}

/**
 * Finds the element with the minimum value based on a selector function.
 * 
 * @template T
 * @param {T[]} array - The array to search
 * @param {(item: T) => number} selector - Function to extract the comparison value
 * @returns {T | undefined} The element with the minimum value
 * 
 * @example
 * ```typescript
 * const products = [
 *   { name: 'Apple', price: 1.5 },
 *   { name: 'Banana', price: 0.5 },
 *   { name: 'Cherry', price: 3.0 }
 * ];
 * 
 * minBy(products, p => p.price);
 * // { name: 'Banana', price: 0.5 }
 * ```
 * 
 * @since 1.0.0
 * @category Array
 * @public
 */
export function minBy<T>(array: T[], selector: (item: T) => number): T | undefined {
  if (array.length === 0) return undefined;
  
  return array.reduce((minItem, current) =>
    selector(current) < selector(minItem) ? current : minItem
  );
}

/**
 * Finds the element with the maximum value based on a selector function.
 * 
 * @template T
 * @param {T[]} array - The array to search
 * @param {(item: T) => number} selector - Function to extract the comparison value
 * @returns {T | undefined} The element with the maximum value
 * 
 * @example
 * ```typescript
 * const products = [
 *   { name: 'Apple', price: 1.5 },
 *   { name: 'Banana', price: 0.5 },
 *   { name: 'Cherry', price: 3.0 }
 * ];
 * 
 * maxBy(products, p => p.price);
 * // { name: 'Cherry', price: 3.0 }
 * ```
 * 
 * @since 1.0.0
 * @category Array
 * @public
 */
export function maxBy<T>(array: T[], selector: (item: T) => number): T | undefined {
  if (array.length === 0) return undefined;
  
  return array.reduce((maxItem, current) =>
    selector(current) > selector(maxItem) ? current : maxItem
  );
}

// ============================================================================
// Array Zipping and Pairing
// ============================================================================

/**
 * Combines multiple arrays element-by-element into an array of tuples.
 * 
 * @template T
 * @param {...T[][]} arrays - The arrays to zip together
 * @returns {T[][]} An array of tuples
 * 
 * @example
 * ```typescript
 * zip([1, 2, 3], ['a', 'b', 'c']);
 * // [[1, 'a'], [2, 'b'], [3, 'c']]
 * 
 * zip([1, 2], [3, 4], [5, 6]);
 * // [[1, 3, 5], [2, 4, 6]]
 * 
 * zip([1, 2, 3], ['a', 'b']);  // Stops at shortest
 * // [[1, 'a'], [2, 'b']]
 * ```
 * 
 * @since 1.0.0
 * @category Array
 * @public
 */
export function zip<T>(...arrays: T[][]): T[][] {
  if (arrays.length === 0) return [];
  
  const minLength = Math.min(...arrays.map((arr) => arr.length));
  const result: T[][] = [];
  
  for (let i = 0; i < minLength; i++) {
    result.push(arrays.map((arr) => arr[i]));
  }
  
  return result;
}

/**
 * Separates an array of tuples into separate arrays.
 * 
 * @template T
 * @param {T[][]} array - The array of tuples to unzip
 * @returns {T[][]} An array of separated arrays
 * 
 * @example
 * ```typescript
 * unzip([[1, 'a'], [2, 'b'], [3, 'c']]);
 * // [[1, 2, 3], ['a', 'b', 'c']]
 * 
 * unzip([[1, 2, 3], [4, 5, 6]]);
 * // [[1, 4], [2, 5], [3, 6]]
 * ```
 * 
 * @since 1.0.0
 * @category Array
 * @public
 */
export function unzip<T>(array: T[][]): T[][] {
  if (array.length === 0) return [];
  
  const maxLength = Math.max(...array.map((arr) => arr.length));
  const result: T[][] = Array.from({ length: maxLength }, () => []);
  
  for (const tuple of array) {
    for (let i = 0; i < tuple.length; i++) {
      result[i].push(tuple[i]);
    }
  }
  
  return result;
}

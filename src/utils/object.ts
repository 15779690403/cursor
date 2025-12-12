/**
 * @fileoverview Object manipulation utilities.
 * @module utils/object
 * @description Provides a comprehensive set of object manipulation functions
 * including deep operations, property access, transformation, and comparison utilities.
 * 
 * @example
 * ```typescript
 * import { deepClone, get, pick, merge } from '@cursor/utility-library/utils';
 * 
 * const obj = { a: { b: { c: 1 } } };
 * deepClone(obj);              // Creates a deep copy
 * get(obj, 'a.b.c');           // 1
 * pick(obj, ['a']);            // { a: { b: { c: 1 } } }
 * ```
 */

import type { DeepPartial } from '../types';

// ============================================================================
// Deep Operations
// ============================================================================

/**
 * Creates a deep clone of an object.
 * 
 * @template T
 * @param {T} obj - The object to clone
 * @returns {T} A deep copy of the object
 * 
 * @remarks
 * This function handles:
 * - Primitives
 * - Plain objects
 * - Arrays
 * - Date objects
 * - RegExp objects
 * - Map and Set
 * - null and undefined
 * 
 * Note: Functions, Symbols, and circular references are not fully supported.
 * 
 * @example
 * ```typescript
 * const original = { a: 1, b: { c: 2 }, d: [1, 2, 3] };
 * const clone = deepClone(original);
 * 
 * clone.b.c = 999;
 * console.log(original.b.c);  // 2 (unchanged)
 * 
 * // Works with dates
 * const withDate = { date: new Date() };
 * const dateClone = deepClone(withDate);
 * dateClone.date.setFullYear(2000);
 * console.log(withDate.date.getFullYear());  // Original year (unchanged)
 * ```
 * 
 * @since 1.0.0
 * @category Object
 * @public
 */
export function deepClone<T>(obj: T): T {
  // Handle null and undefined
  if (obj === null || obj === undefined) {
    return obj;
  }
  
  // Handle primitives
  if (typeof obj !== 'object') {
    return obj;
  }
  
  // Handle Date
  if (obj instanceof Date) {
    return new Date(obj.getTime()) as unknown as T;
  }
  
  // Handle RegExp
  if (obj instanceof RegExp) {
    return new RegExp(obj.source, obj.flags) as unknown as T;
  }
  
  // Handle Map
  if (obj instanceof Map) {
    const clone = new Map();
    obj.forEach((value, key) => {
      clone.set(deepClone(key), deepClone(value));
    });
    return clone as unknown as T;
  }
  
  // Handle Set
  if (obj instanceof Set) {
    const clone = new Set();
    obj.forEach((value) => {
      clone.add(deepClone(value));
    });
    return clone as unknown as T;
  }
  
  // Handle Array
  if (Array.isArray(obj)) {
    return obj.map((item) => deepClone(item)) as unknown as T;
  }
  
  // Handle plain objects
  const clone = {} as T;
  for (const key in obj) {
    if (Object.prototype.hasOwnProperty.call(obj, key)) {
      (clone as Record<string, unknown>)[key] = deepClone((obj as Record<string, unknown>)[key]);
    }
  }
  
  return clone;
}

/**
 * Performs a deep equality comparison between two values.
 * 
 * @param {unknown} a - The first value
 * @param {unknown} b - The second value
 * @returns {boolean} True if the values are deeply equal
 * 
 * @example
 * ```typescript
 * deepEqual({ a: 1, b: { c: 2 } }, { a: 1, b: { c: 2 } });  // true
 * deepEqual([1, 2, 3], [1, 2, 3]);                          // true
 * deepEqual({ a: 1 }, { a: 2 });                            // false
 * deepEqual([1, 2], [1, 2, 3]);                             // false
 * deepEqual(new Date('2023-01-01'), new Date('2023-01-01')); // true
 * ```
 * 
 * @since 1.0.0
 * @category Object
 * @public
 */
export function deepEqual(a: unknown, b: unknown): boolean {
  // Same reference or both primitives with same value
  if (a === b) return true;
  
  // Handle null/undefined
  if (a === null || b === null || a === undefined || b === undefined) {
    return a === b;
  }
  
  // Different types
  if (typeof a !== typeof b) return false;
  
  // Handle Date
  if (a instanceof Date && b instanceof Date) {
    return a.getTime() === b.getTime();
  }
  
  // Handle RegExp
  if (a instanceof RegExp && b instanceof RegExp) {
    return a.source === b.source && a.flags === b.flags;
  }
  
  // Handle Array
  if (Array.isArray(a) && Array.isArray(b)) {
    if (a.length !== b.length) return false;
    return a.every((item, index) => deepEqual(item, b[index]));
  }
  
  // Handle objects
  if (typeof a === 'object' && typeof b === 'object') {
    const keysA = Object.keys(a as object);
    const keysB = Object.keys(b as object);
    
    if (keysA.length !== keysB.length) return false;
    
    return keysA.every((key) =>
      Object.prototype.hasOwnProperty.call(b, key) &&
      deepEqual(
        (a as Record<string, unknown>)[key],
        (b as Record<string, unknown>)[key]
      )
    );
  }
  
  return false;
}

/**
 * Deep merges multiple objects together.
 * 
 * @template T
 * @param {T} target - The target object
 * @param {...DeepPartial<T>[]} sources - Source objects to merge
 * @returns {T} The merged object
 * 
 * @remarks
 * - Later sources override earlier ones
 * - Arrays are replaced, not merged
 * - Only plain objects are deeply merged
 * 
 * @example
 * ```typescript
 * const defaults = { a: 1, b: { c: 2, d: 3 } };
 * const overrides = { b: { c: 99 } };
 * 
 * deepMerge(defaults, overrides);
 * // { a: 1, b: { c: 99, d: 3 } }
 * 
 * // Multiple sources
 * deepMerge({ a: 1 }, { b: 2 }, { c: 3 });
 * // { a: 1, b: 2, c: 3 }
 * ```
 * 
 * @since 1.0.0
 * @category Object
 * @public
 */
export function deepMerge<T extends object>(target: T, ...sources: DeepPartial<T>[]): T {
  const result = deepClone(target);
  
  for (const source of sources) {
    if (source === null || source === undefined) continue;
    
    for (const key in source) {
      if (Object.prototype.hasOwnProperty.call(source, key)) {
        const sourceValue = source[key as keyof typeof source];
        const targetValue = (result as Record<string, unknown>)[key];
        
        if (
          isPlainObject(sourceValue) &&
          isPlainObject(targetValue)
        ) {
          (result as Record<string, unknown>)[key] = deepMerge(
            targetValue as object,
            sourceValue as DeepPartial<object>
          );
        } else if (sourceValue !== undefined) {
          (result as Record<string, unknown>)[key] = deepClone(sourceValue);
        }
      }
    }
  }
  
  return result;
}

// ============================================================================
// Property Access
// ============================================================================

/**
 * Gets a nested property value from an object using a dot-notation path.
 * 
 * @template T
 * @param {object} obj - The object to query
 * @param {string} path - The path to the property (e.g., 'a.b.c' or 'a[0].b')
 * @param {T} [defaultValue] - Default value if the path doesn't exist
 * @returns {T} The value at the path or the default value
 * 
 * @example
 * ```typescript
 * const obj = { a: { b: { c: 42 } }, arr: [{ x: 1 }, { x: 2 }] };
 * 
 * get(obj, 'a.b.c');              // 42
 * get(obj, 'a.b.d', 'default');   // 'default'
 * get(obj, 'arr[0].x');           // 1
 * get(obj, 'arr.1.x');            // 2
 * get(obj, 'missing.path');       // undefined
 * ```
 * 
 * @since 1.0.0
 * @category Object
 * @public
 */
export function get<T = unknown>(obj: object, path: string, defaultValue?: T): T {
  const keys = path
    .replace(/\[(\d+)\]/g, '.$1')
    .split('.')
    .filter(Boolean);
  
  let result: unknown = obj;
  
  for (const key of keys) {
    if (result === null || result === undefined) {
      return defaultValue as T;
    }
    result = (result as Record<string, unknown>)[key];
  }
  
  return (result === undefined ? defaultValue : result) as T;
}

/**
 * Sets a nested property value on an object using a dot-notation path.
 * 
 * @template T
 * @param {T} obj - The object to modify
 * @param {string} path - The path to the property
 * @param {unknown} value - The value to set
 * @returns {T} The modified object
 * 
 * @remarks
 * This function mutates the original object. Use with caution.
 * Creates intermediate objects/arrays as needed.
 * 
 * @example
 * ```typescript
 * const obj = { a: { b: 1 } };
 * 
 * set(obj, 'a.b', 2);           // { a: { b: 2 } }
 * set(obj, 'a.c.d', 3);         // { a: { b: 2, c: { d: 3 } } }
 * set(obj, 'arr[0]', 'first');  // { a: {...}, arr: ['first'] }
 * ```
 * 
 * @since 1.0.0
 * @category Object
 * @public
 */
export function set<T extends object>(obj: T, path: string, value: unknown): T {
  const keys = path
    .replace(/\[(\d+)\]/g, '.$1')
    .split('.')
    .filter(Boolean);
  
  let current: Record<string, unknown> = obj as Record<string, unknown>;
  
  for (let i = 0; i < keys.length - 1; i++) {
    const key = keys[i];
    const nextKey = keys[i + 1];
    
    if (current[key] === undefined || current[key] === null) {
      // Create array if next key is numeric, otherwise create object
      current[key] = /^\d+$/.test(nextKey) ? [] : {};
    }
    
    current = current[key] as Record<string, unknown>;
  }
  
  current[keys[keys.length - 1]] = value;
  return obj;
}

/**
 * Checks if a nested property exists in an object.
 * 
 * @param {object} obj - The object to check
 * @param {string} path - The path to check
 * @returns {boolean} True if the path exists
 * 
 * @example
 * ```typescript
 * const obj = { a: { b: { c: null } } };
 * 
 * has(obj, 'a.b.c');     // true (exists, even though value is null)
 * has(obj, 'a.b.d');     // false
 * has(obj, 'a.b');       // true
 * has(obj, 'x.y.z');     // false
 * ```
 * 
 * @since 1.0.0
 * @category Object
 * @public
 */
export function has(obj: object, path: string): boolean {
  const keys = path
    .replace(/\[(\d+)\]/g, '.$1')
    .split('.')
    .filter(Boolean);
  
  let current: unknown = obj;
  
  for (const key of keys) {
    if (current === null || current === undefined) {
      return false;
    }
    if (!Object.prototype.hasOwnProperty.call(current, key)) {
      return false;
    }
    current = (current as Record<string, unknown>)[key];
  }
  
  return true;
}

// ============================================================================
// Object Transformation
// ============================================================================

/**
 * Creates an object composed of the picked properties.
 * 
 * @template T
 * @template K
 * @param {T} obj - The source object
 * @param {K[]} keys - The property keys to pick
 * @returns {Pick<T, K>} A new object with only the picked properties
 * 
 * @example
 * ```typescript
 * const user = { id: 1, name: 'Alice', password: 'secret', email: 'alice@example.com' };
 * 
 * pick(user, ['id', 'name']);
 * // { id: 1, name: 'Alice' }
 * 
 * pick(user, ['email']);
 * // { email: 'alice@example.com' }
 * ```
 * 
 * @since 1.0.0
 * @category Object
 * @public
 */
export function pick<T extends object, K extends keyof T>(obj: T, keys: K[]): Pick<T, K> {
  const result = {} as Pick<T, K>;
  
  for (const key of keys) {
    if (Object.prototype.hasOwnProperty.call(obj, key)) {
      result[key] = obj[key];
    }
  }
  
  return result;
}

/**
 * Creates an object composed of all properties except the omitted ones.
 * 
 * @template T
 * @template K
 * @param {T} obj - The source object
 * @param {K[]} keys - The property keys to omit
 * @returns {Omit<T, K>} A new object without the omitted properties
 * 
 * @example
 * ```typescript
 * const user = { id: 1, name: 'Alice', password: 'secret' };
 * 
 * omit(user, ['password']);
 * // { id: 1, name: 'Alice' }
 * 
 * omit(user, ['id', 'password']);
 * // { name: 'Alice' }
 * ```
 * 
 * @since 1.0.0
 * @category Object
 * @public
 */
export function omit<T extends object, K extends keyof T>(obj: T, keys: K[]): Omit<T, K> {
  const result = { ...obj };
  
  for (const key of keys) {
    delete result[key];
  }
  
  return result as Omit<T, K>;
}

/**
 * Maps object values using a transformation function.
 * 
 * @template T
 * @template U
 * @param {Record<string, T>} obj - The source object
 * @param {(value: T, key: string) => U} fn - The transformation function
 * @returns {Record<string, U>} A new object with transformed values
 * 
 * @example
 * ```typescript
 * const prices = { apple: 1.5, banana: 0.5, cherry: 3.0 };
 * 
 * mapValues(prices, price => price * 2);
 * // { apple: 3, banana: 1, cherry: 6 }
 * 
 * mapValues(prices, (price, fruit) => `${fruit}: $${price}`);
 * // { apple: 'apple: $1.5', banana: 'banana: $0.5', cherry: 'cherry: $3' }
 * ```
 * 
 * @since 1.0.0
 * @category Object
 * @public
 */
export function mapValues<T, U>(
  obj: Record<string, T>,
  fn: (value: T, key: string) => U
): Record<string, U> {
  const result: Record<string, U> = {};
  
  for (const key in obj) {
    if (Object.prototype.hasOwnProperty.call(obj, key)) {
      result[key] = fn(obj[key], key);
    }
  }
  
  return result;
}

/**
 * Maps object keys using a transformation function.
 * 
 * @template T
 * @param {Record<string, T>} obj - The source object
 * @param {(key: string, value: T) => string} fn - The transformation function
 * @returns {Record<string, T>} A new object with transformed keys
 * 
 * @example
 * ```typescript
 * const obj = { firstName: 'John', lastName: 'Doe' };
 * 
 * mapKeys(obj, key => key.toUpperCase());
 * // { FIRSTNAME: 'John', LASTNAME: 'Doe' }
 * 
 * mapKeys(obj, key => key.replace(/([A-Z])/g, '_$1').toLowerCase());
 * // { first_name: 'John', last_name: 'Doe' }
 * ```
 * 
 * @since 1.0.0
 * @category Object
 * @public
 */
export function mapKeys<T>(
  obj: Record<string, T>,
  fn: (key: string, value: T) => string
): Record<string, T> {
  const result: Record<string, T> = {};
  
  for (const key in obj) {
    if (Object.prototype.hasOwnProperty.call(obj, key)) {
      result[fn(key, obj[key])] = obj[key];
    }
  }
  
  return result;
}

/**
 * Filters object properties based on a predicate function.
 * 
 * @template T
 * @param {Record<string, T>} obj - The source object
 * @param {(value: T, key: string) => boolean} predicate - The filter predicate
 * @returns {Record<string, T>} A new object with filtered properties
 * 
 * @example
 * ```typescript
 * const scores = { alice: 85, bob: 92, charlie: 78, diana: 95 };
 * 
 * filterObject(scores, score => score >= 90);
 * // { bob: 92, diana: 95 }
 * 
 * filterObject(scores, (score, name) => name.startsWith('a') || score > 90);
 * // { alice: 85, bob: 92, diana: 95 }
 * ```
 * 
 * @since 1.0.0
 * @category Object
 * @public
 */
export function filterObject<T>(
  obj: Record<string, T>,
  predicate: (value: T, key: string) => boolean
): Record<string, T> {
  const result: Record<string, T> = {};
  
  for (const key in obj) {
    if (Object.prototype.hasOwnProperty.call(obj, key) && predicate(obj[key], key)) {
      result[key] = obj[key];
    }
  }
  
  return result;
}

/**
 * Inverts an object's keys and values.
 * 
 * @param {Record<string, string | number>} obj - The source object
 * @returns {Record<string, string>} The inverted object
 * 
 * @remarks
 * If multiple keys have the same value, the last key wins.
 * 
 * @example
 * ```typescript
 * const obj = { a: '1', b: '2', c: '3' };
 * invert(obj);  // { '1': 'a', '2': 'b', '3': 'c' }
 * 
 * const statusCodes = { ok: 200, notFound: 404, error: 500 };
 * invert(statusCodes);  // { '200': 'ok', '404': 'notFound', '500': 'error' }
 * ```
 * 
 * @since 1.0.0
 * @category Object
 * @public
 */
export function invert(obj: Record<string, string | number>): Record<string, string> {
  const result: Record<string, string> = {};
  
  for (const key in obj) {
    if (Object.prototype.hasOwnProperty.call(obj, key)) {
      result[String(obj[key])] = key;
    }
  }
  
  return result;
}

// ============================================================================
// Object Utilities
// ============================================================================

/**
 * Checks if a value is a plain object (not an array, Date, etc.).
 * 
 * @param {unknown} value - The value to check
 * @returns {boolean} True if the value is a plain object
 * 
 * @example
 * ```typescript
 * isPlainObject({});              // true
 * isPlainObject({ a: 1 });        // true
 * isPlainObject(new Object());    // true
 * isPlainObject([]);              // false
 * isPlainObject(new Date());      // false
 * isPlainObject(null);            // false
 * isPlainObject('string');        // false
 * ```
 * 
 * @since 1.0.0
 * @category Object
 * @public
 */
export function isPlainObject(value: unknown): value is Record<string, unknown> {
  if (value === null || typeof value !== 'object') {
    return false;
  }
  
  const proto = Object.getPrototypeOf(value);
  return proto === null || proto === Object.prototype;
}

/**
 * Checks if an object is empty (has no own enumerable properties).
 * 
 * @param {object} obj - The object to check
 * @returns {boolean} True if the object is empty
 * 
 * @example
 * ```typescript
 * isEmpty({});                    // true
 * isEmpty({ a: 1 });              // false
 * isEmpty([]);                    // true
 * isEmpty([1, 2, 3]);             // false
 * isEmpty(new Map());             // true
 * isEmpty(new Set([1]));          // false
 * ```
 * 
 * @since 1.0.0
 * @category Object
 * @public
 */
export function isEmpty(obj: object): boolean {
  if (obj instanceof Map || obj instanceof Set) {
    return obj.size === 0;
  }
  return Object.keys(obj).length === 0;
}

/**
 * Creates an object from an array of key-value pairs.
 * 
 * @template K
 * @template V
 * @param {[K, V][]} entries - Array of key-value pairs
 * @returns {Record<K, V>} The constructed object
 * 
 * @example
 * ```typescript
 * fromEntries([['a', 1], ['b', 2], ['c', 3]]);
 * // { a: 1, b: 2, c: 3 }
 * 
 * fromEntries([['name', 'Alice'], ['age', 30]]);
 * // { name: 'Alice', age: 30 }
 * ```
 * 
 * @since 1.0.0
 * @category Object
 * @public
 */
export function fromEntries<K extends string | number | symbol, V>(
  entries: [K, V][]
): Record<K, V> {
  return entries.reduce((obj, [key, value]) => {
    obj[key] = value;
    return obj;
  }, {} as Record<K, V>);
}

/**
 * Flattens a nested object into a single-level object with dot-notation keys.
 * 
 * @param {object} obj - The object to flatten
 * @param {string} [prefix=''] - Prefix for the keys
 * @returns {Record<string, unknown>} The flattened object
 * 
 * @example
 * ```typescript
 * const nested = {
 *   a: {
 *     b: {
 *       c: 1
 *     },
 *     d: 2
 *   },
 *   e: 3
 * };
 * 
 * flattenObject(nested);
 * // { 'a.b.c': 1, 'a.d': 2, 'e': 3 }
 * 
 * flattenObject({ arr: [1, 2, 3] });
 * // { 'arr.0': 1, 'arr.1': 2, 'arr.2': 3 }
 * ```
 * 
 * @since 1.0.0
 * @category Object
 * @public
 */
export function flattenObject(obj: object, prefix: string = ''): Record<string, unknown> {
  const result: Record<string, unknown> = {};
  
  for (const key in obj) {
    if (Object.prototype.hasOwnProperty.call(obj, key)) {
      const value = (obj as Record<string, unknown>)[key];
      const newKey = prefix ? `${prefix}.${key}` : key;
      
      if (isPlainObject(value)) {
        Object.assign(result, flattenObject(value, newKey));
      } else if (Array.isArray(value)) {
        value.forEach((item, index) => {
          if (isPlainObject(item)) {
            Object.assign(result, flattenObject(item, `${newKey}.${index}`));
          } else {
            result[`${newKey}.${index}`] = item;
          }
        });
      } else {
        result[newKey] = value;
      }
    }
  }
  
  return result;
}

/**
 * Unflattens a dot-notation object back into a nested structure.
 * 
 * @param {Record<string, unknown>} obj - The flattened object
 * @returns {Record<string, unknown>} The nested object
 * 
 * @example
 * ```typescript
 * const flat = { 'a.b.c': 1, 'a.d': 2, 'e': 3 };
 * 
 * unflattenObject(flat);
 * // { a: { b: { c: 1 }, d: 2 }, e: 3 }
 * ```
 * 
 * @since 1.0.0
 * @category Object
 * @public
 */
export function unflattenObject(obj: Record<string, unknown>): Record<string, unknown> {
  const result: Record<string, unknown> = {};
  
  for (const key in obj) {
    if (Object.prototype.hasOwnProperty.call(obj, key)) {
      set(result, key, obj[key]);
    }
  }
  
  return result;
}

/**
 * Removes properties with null or undefined values from an object.
 * 
 * @template T
 * @param {T} obj - The source object
 * @param {Object} [options] - Configuration options
 * @param {boolean} [options.deep=false] - Whether to clean nested objects
 * @param {boolean} [options.removeEmpty=false] - Whether to remove empty strings and arrays
 * @returns {Partial<T>} The cleaned object
 * 
 * @example
 * ```typescript
 * const obj = { a: 1, b: null, c: undefined, d: 'value' };
 * 
 * cleanObject(obj);
 * // { a: 1, d: 'value' }
 * 
 * const nested = { a: { b: null, c: 1 }, d: null };
 * cleanObject(nested, { deep: true });
 * // { a: { c: 1 } }
 * 
 * cleanObject({ a: '', b: [], c: 'value' }, { removeEmpty: true });
 * // { c: 'value' }
 * ```
 * 
 * @since 1.0.0
 * @category Object
 * @public
 */
export function cleanObject<T extends object>(
  obj: T,
  options: { deep?: boolean; removeEmpty?: boolean } = {}
): Partial<T> {
  const { deep = false, removeEmpty = false } = options;
  const result: Record<string, unknown> = {};
  
  for (const key in obj) {
    if (Object.prototype.hasOwnProperty.call(obj, key)) {
      const value = (obj as Record<string, unknown>)[key];
      
      // Skip null and undefined
      if (value === null || value === undefined) continue;
      
      // Skip empty values if option is set
      if (removeEmpty) {
        if (value === '') continue;
        if (Array.isArray(value) && value.length === 0) continue;
      }
      
      // Recursively clean nested objects
      if (deep && isPlainObject(value)) {
        const cleaned = cleanObject(value, options);
        if (!isEmpty(cleaned)) {
          result[key] = cleaned;
        }
      } else {
        result[key] = value;
      }
    }
  }
  
  return result as Partial<T>;
}

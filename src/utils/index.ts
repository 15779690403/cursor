/**
 * @fileoverview Utility functions module.
 * @module utils
 * @description This module exports all utility functions for strings, arrays, objects, and dates.
 * 
 * @example
 * ```typescript
 * // Import specific utilities
 * import { capitalize, chunk, deepClone, formatDate } from '@cursor/utility-library/utils';
 * 
 * // Or import everything
 * import * as utils from '@cursor/utility-library/utils';
 * utils.capitalize('hello');
 * ```
 */

// String utilities
export {
  capitalize,
  capitalizeWords,
  camelCase,
  pascalCase,
  snakeCase,
  kebabCase,
  constantCase,
  truncate,
  truncateMiddle,
  padStart,
  padEnd,
  slugify,
  reverse,
  repeat,
  isBlank,
  isNotBlank,
  isValidEmail,
  isValidUrl,
  isAlphanumeric,
  countOccurrences,
  extractNumbers,
  wordWrap,
  escapeHtml,
  unescapeHtml,
  randomString,
  maskString,
} from './string';

// Array utilities
export {
  range,
  chunk,
  flatten,
  unique,
  compact,
  first,
  last,
  nth,
  findOrDefault,
  partition,
  groupBy,
  countBy,
  keyBy,
  difference,
  intersection,
  union,
  sortBy,
  shuffle,
  sample,
  sum,
  average,
  min,
  max,
  minBy,
  maxBy,
  zip,
  unzip,
} from './array';

// Object utilities
export {
  deepClone,
  deepEqual,
  deepMerge,
  get,
  set,
  has,
  pick,
  omit,
  mapValues,
  mapKeys,
  filterObject,
  invert,
  isPlainObject,
  isEmpty,
  fromEntries,
  flattenObject,
  unflattenObject,
  cleanObject,
} from './object';

// Date utilities
export {
  formatDate,
  relativeTime,
  getMonthName,
  getDayName,
  addDays,
  addMonths,
  addYears,
  addHours,
  addMinutes,
  isWeekend,
  isWeekday,
  isSameDay,
  isSameMonth,
  isSameYear,
  isBefore,
  isAfter,
  isBetween,
  dateDiff,
  startOf,
  endOf,
  getDaysInMonth,
  isLeapYear,
  getDateRange,
  getWeekNumber,
  getQuarter,
} from './date';

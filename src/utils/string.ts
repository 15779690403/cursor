/**
 * @fileoverview String manipulation utilities.
 * @module utils/string
 * @description Provides a comprehensive set of string manipulation functions
 * including case conversion, formatting, validation, and transformation utilities.
 * 
 * @example
 * ```typescript
 * import { capitalize, slugify, truncate } from '@cursor/utility-library/utils';
 * 
 * capitalize('hello world'); // 'Hello world'
 * slugify('Hello World!');   // 'hello-world'
 * truncate('Long text...', 10); // 'Long te...'
 * ```
 */

// ============================================================================
// Case Conversion Functions
// ============================================================================

/**
 * Capitalizes the first letter of a string.
 * 
 * @param {string} str - The input string to capitalize
 * @returns {string} The string with the first letter capitalized
 * 
 * @example
 * ```typescript
 * capitalize('hello');       // 'Hello'
 * capitalize('hello world'); // 'Hello world'
 * capitalize('HELLO');       // 'HELLO'
 * capitalize('');            // ''
 * ```
 * 
 * @since 1.0.0
 * @category String
 * @public
 */
export function capitalize(str: string): string {
  if (!str || str.length === 0) return str;
  return str.charAt(0).toUpperCase() + str.slice(1);
}

/**
 * Capitalizes the first letter of each word in a string.
 * 
 * @param {string} str - The input string
 * @returns {string} The string with each word capitalized
 * 
 * @example
 * ```typescript
 * capitalizeWords('hello world');     // 'Hello World'
 * capitalizeWords('the quick BROWN'); // 'The Quick BROWN'
 * capitalizeWords('one-two-three');   // 'One-two-three'
 * ```
 * 
 * @since 1.0.0
 * @category String
 * @public
 */
export function capitalizeWords(str: string): string {
  if (!str) return str;
  return str.replace(/\b\w/g, (char) => char.toUpperCase());
}

/**
 * Converts a string to camelCase.
 * 
 * @param {string} str - The input string (can be any case format)
 * @returns {string} The camelCase version of the string
 * 
 * @example
 * ```typescript
 * camelCase('hello world');     // 'helloWorld'
 * camelCase('hello-world');     // 'helloWorld'
 * camelCase('hello_world');     // 'helloWorld'
 * camelCase('HelloWorld');      // 'helloWorld'
 * camelCase('HELLO_WORLD');     // 'helloWorld'
 * ```
 * 
 * @since 1.0.0
 * @category String
 * @public
 */
export function camelCase(str: string): string {
  if (!str) return str;
  
  return str
    .replace(/(?:^\w|[A-Z]|\b\w)/g, (letter, index) =>
      index === 0 ? letter.toLowerCase() : letter.toUpperCase()
    )
    .replace(/[\s\-_]+/g, '');
}

/**
 * Converts a string to PascalCase (also known as UpperCamelCase).
 * 
 * @param {string} str - The input string
 * @returns {string} The PascalCase version of the string
 * 
 * @example
 * ```typescript
 * pascalCase('hello world');  // 'HelloWorld'
 * pascalCase('hello-world');  // 'HelloWorld'
 * pascalCase('hello_world');  // 'HelloWorld'
 * pascalCase('helloWorld');   // 'HelloWorld'
 * ```
 * 
 * @since 1.0.0
 * @category String
 * @public
 */
export function pascalCase(str: string): string {
  if (!str) return str;
  
  const camel = camelCase(str);
  return camel.charAt(0).toUpperCase() + camel.slice(1);
}

/**
 * Converts a string to snake_case.
 * 
 * @param {string} str - The input string
 * @returns {string} The snake_case version of the string
 * 
 * @example
 * ```typescript
 * snakeCase('hello world');  // 'hello_world'
 * snakeCase('helloWorld');   // 'hello_world'
 * snakeCase('HelloWorld');   // 'hello_world'
 * snakeCase('hello-world');  // 'hello_world'
 * ```
 * 
 * @since 1.0.0
 * @category String
 * @public
 */
export function snakeCase(str: string): string {
  if (!str) return str;
  
  return str
    .replace(/([a-z])([A-Z])/g, '$1_$2')
    .replace(/[\s\-]+/g, '_')
    .toLowerCase();
}

/**
 * Converts a string to kebab-case (also known as dash-case).
 * 
 * @param {string} str - The input string
 * @returns {string} The kebab-case version of the string
 * 
 * @example
 * ```typescript
 * kebabCase('hello world');  // 'hello-world'
 * kebabCase('helloWorld');   // 'hello-world'
 * kebabCase('HelloWorld');   // 'hello-world'
 * kebabCase('hello_world');  // 'hello-world'
 * ```
 * 
 * @since 1.0.0
 * @category String
 * @public
 */
export function kebabCase(str: string): string {
  if (!str) return str;
  
  return str
    .replace(/([a-z])([A-Z])/g, '$1-$2')
    .replace(/[\s_]+/g, '-')
    .toLowerCase();
}

/**
 * Converts a string to CONSTANT_CASE (also known as SCREAMING_SNAKE_CASE).
 * 
 * @param {string} str - The input string
 * @returns {string} The CONSTANT_CASE version of the string
 * 
 * @example
 * ```typescript
 * constantCase('hello world');  // 'HELLO_WORLD'
 * constantCase('helloWorld');   // 'HELLO_WORLD'
 * constantCase('api-key');      // 'API_KEY'
 * ```
 * 
 * @since 1.0.0
 * @category String
 * @public
 */
export function constantCase(str: string): string {
  return snakeCase(str).toUpperCase();
}

// ============================================================================
// String Formatting Functions
// ============================================================================

/**
 * Truncates a string to a specified length and appends an ellipsis.
 * 
 * @param {string} str - The input string to truncate
 * @param {number} maxLength - The maximum length of the output string (including ellipsis)
 * @param {string} [ellipsis='...'] - The string to append when truncating
 * @returns {string} The truncated string
 * 
 * @throws {Error} If maxLength is less than ellipsis length
 * 
 * @example
 * ```typescript
 * truncate('Hello, World!', 10);           // 'Hello, ...'
 * truncate('Hello', 10);                   // 'Hello'
 * truncate('Hello, World!', 10, '…');      // 'Hello, Wo…'
 * truncate('Hello, World!', 15, ' [more]'); // 'Hello, [more]'
 * ```
 * 
 * @since 1.0.0
 * @category String
 * @public
 */
export function truncate(str: string, maxLength: number, ellipsis: string = '...'): string {
  if (!str || str.length <= maxLength) return str;
  
  if (maxLength < ellipsis.length) {
    throw new Error(`maxLength (${maxLength}) must be greater than or equal to ellipsis length (${ellipsis.length})`);
  }
  
  return str.slice(0, maxLength - ellipsis.length) + ellipsis;
}

/**
 * Truncates a string in the middle, preserving the start and end.
 * 
 * @param {string} str - The input string
 * @param {number} maxLength - The maximum length of the output
 * @param {string} [separator='...'] - The separator to use in the middle
 * @returns {string} The truncated string
 * 
 * @example
 * ```typescript
 * truncateMiddle('abcdefghijklmnop', 10);      // 'abc...nop'
 * truncateMiddle('short', 10);                 // 'short'
 * truncateMiddle('hello-world-test', 12, '…'); // 'hello…-test'
 * ```
 * 
 * @since 1.0.0
 * @category String
 * @public
 */
export function truncateMiddle(str: string, maxLength: number, separator: string = '...'): string {
  if (!str || str.length <= maxLength) return str;
  
  const charsToShow = maxLength - separator.length;
  const frontChars = Math.ceil(charsToShow / 2);
  const backChars = Math.floor(charsToShow / 2);
  
  return str.slice(0, frontChars) + separator + str.slice(-backChars);
}

/**
 * Pads a string on the left to reach the target length.
 * 
 * @param {string} str - The input string
 * @param {number} targetLength - The desired total length
 * @param {string} [padChar=' '] - The character to pad with
 * @returns {string} The padded string
 * 
 * @example
 * ```typescript
 * padStart('5', 3, '0');    // '005'
 * padStart('42', 5);        // '   42'
 * padStart('hello', 3);     // 'hello' (no padding needed)
 * ```
 * 
 * @since 1.0.0
 * @category String
 * @public
 */
export function padStart(str: string, targetLength: number, padChar: string = ' '): string {
  if (str.length >= targetLength) return str;
  const padding = padChar.repeat(Math.ceil((targetLength - str.length) / padChar.length));
  return padding.slice(0, targetLength - str.length) + str;
}

/**
 * Pads a string on the right to reach the target length.
 * 
 * @param {string} str - The input string
 * @param {number} targetLength - The desired total length
 * @param {string} [padChar=' '] - The character to pad with
 * @returns {string} The padded string
 * 
 * @example
 * ```typescript
 * padEnd('hello', 10);      // 'hello     '
 * padEnd('test', 8, '-');   // 'test----'
 * padEnd('longtext', 4);    // 'longtext' (no padding)
 * ```
 * 
 * @since 1.0.0
 * @category String
 * @public
 */
export function padEnd(str: string, targetLength: number, padChar: string = ' '): string {
  if (str.length >= targetLength) return str;
  const padding = padChar.repeat(Math.ceil((targetLength - str.length) / padChar.length));
  return str + padding.slice(0, targetLength - str.length);
}

/**
 * Creates a URL-friendly slug from a string.
 * 
 * @param {string} str - The input string
 * @param {Object} [options] - Configuration options
 * @param {string} [options.separator='-'] - The separator to use between words
 * @param {boolean} [options.lowercase=true] - Whether to convert to lowercase
 * @param {boolean} [options.strict=false] - If true, removes all non-word characters
 * @returns {string} The slugified string
 * 
 * @example
 * ```typescript
 * slugify('Hello World!');                    // 'hello-world'
 * slugify('  Multiple   Spaces  ');           // 'multiple-spaces'
 * slugify('Crème Brûlée');                    // 'creme-brulee'
 * slugify('Hello World', { separator: '_' }); // 'hello_world'
 * slugify('TEST', { lowercase: false });      // 'TEST'
 * ```
 * 
 * @since 1.0.0
 * @category String
 * @public
 */
export function slugify(
  str: string,
  options: {
    separator?: string;
    lowercase?: boolean;
    strict?: boolean;
  } = {}
): string {
  const { separator = '-', lowercase = true, strict = false } = options;
  
  let result = str
    // Normalize unicode characters
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    // Replace spaces and underscores with separator
    .replace(/[\s_]+/g, separator)
    // Remove special characters (keep alphanumeric and separator)
    .replace(new RegExp(`[^a-zA-Z0-9${separator}]`, 'g'), strict ? '' : separator)
    // Remove consecutive separators
    .replace(new RegExp(`${separator}+`, 'g'), separator)
    // Trim separators from ends
    .replace(new RegExp(`^${separator}|${separator}$`, 'g'), '');
  
  if (lowercase) {
    result = result.toLowerCase();
  }
  
  return result;
}

/**
 * Reverses a string, properly handling Unicode characters.
 * 
 * @param {string} str - The input string
 * @returns {string} The reversed string
 * 
 * @example
 * ```typescript
 * reverse('hello');  // 'olleh'
 * reverse('🌍🌎🌏'); // '🌏🌎🌍'
 * reverse('');       // ''
 * ```
 * 
 * @since 1.0.0
 * @category String
 * @public
 */
export function reverse(str: string): string {
  return [...str].reverse().join('');
}

/**
 * Repeats a string a specified number of times.
 * 
 * @param {string} str - The string to repeat
 * @param {number} count - The number of times to repeat
 * @returns {string} The repeated string
 * 
 * @throws {RangeError} If count is negative
 * 
 * @example
 * ```typescript
 * repeat('ab', 3);  // 'ababab'
 * repeat('-', 5);   // '-----'
 * repeat('x', 0);   // ''
 * ```
 * 
 * @since 1.0.0
 * @category String
 * @public
 */
export function repeat(str: string, count: number): string {
  if (count < 0) {
    throw new RangeError('Count must be non-negative');
  }
  return str.repeat(count);
}

// ============================================================================
// String Validation Functions
// ============================================================================

/**
 * Checks if a string is empty or contains only whitespace.
 * 
 * @param {string | null | undefined} str - The string to check
 * @returns {boolean} True if the string is empty or whitespace-only
 * 
 * @example
 * ```typescript
 * isBlank('');         // true
 * isBlank('   ');      // true
 * isBlank('\t\n');     // true
 * isBlank(null);       // true
 * isBlank(undefined);  // true
 * isBlank('hello');    // false
 * isBlank('  hi  ');   // false
 * ```
 * 
 * @since 1.0.0
 * @category String
 * @public
 */
export function isBlank(str: string | null | undefined): boolean {
  return str === null || str === undefined || str.trim().length === 0;
}

/**
 * Checks if a string is not empty and contains non-whitespace characters.
 * 
 * @param {string | null | undefined} str - The string to check
 * @returns {boolean} True if the string has content
 * 
 * @example
 * ```typescript
 * isNotBlank('hello');    // true
 * isNotBlank('  hi  ');   // true
 * isNotBlank('');         // false
 * isNotBlank('   ');      // false
 * isNotBlank(null);       // false
 * ```
 * 
 * @since 1.0.0
 * @category String
 * @public
 */
export function isNotBlank(str: string | null | undefined): str is string {
  return !isBlank(str);
}

/**
 * Validates if a string is a valid email address.
 * 
 * @param {string} email - The email string to validate
 * @returns {boolean} True if the email format is valid
 * 
 * @example
 * ```typescript
 * isValidEmail('user@example.com');     // true
 * isValidEmail('user.name@domain.co');  // true
 * isValidEmail('invalid');              // false
 * isValidEmail('user@');                // false
 * isValidEmail('@domain.com');          // false
 * ```
 * 
 * @since 1.0.0
 * @category String
 * @public
 */
export function isValidEmail(email: string): boolean {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
}

/**
 * Validates if a string is a valid URL.
 * 
 * @param {string} url - The URL string to validate
 * @returns {boolean} True if the URL format is valid
 * 
 * @example
 * ```typescript
 * isValidUrl('https://example.com');           // true
 * isValidUrl('http://localhost:3000');         // true
 * isValidUrl('ftp://files.example.com');       // true
 * isValidUrl('not-a-url');                     // false
 * isValidUrl('example.com');                   // false (no protocol)
 * ```
 * 
 * @since 1.0.0
 * @category String
 * @public
 */
export function isValidUrl(url: string): boolean {
  try {
    new URL(url);
    return true;
  } catch {
    return false;
  }
}

/**
 * Checks if a string contains only alphanumeric characters.
 * 
 * @param {string} str - The string to check
 * @returns {boolean} True if the string is alphanumeric
 * 
 * @example
 * ```typescript
 * isAlphanumeric('Hello123');  // true
 * isAlphanumeric('ABC');       // true
 * isAlphanumeric('123');       // true
 * isAlphanumeric('hello!');    // false
 * isAlphanumeric('hello world'); // false
 * ```
 * 
 * @since 1.0.0
 * @category String
 * @public
 */
export function isAlphanumeric(str: string): boolean {
  return /^[a-zA-Z0-9]+$/.test(str);
}

// ============================================================================
// String Search and Extraction Functions
// ============================================================================

/**
 * Counts the occurrences of a substring within a string.
 * 
 * @param {string} str - The string to search in
 * @param {string} substring - The substring to count
 * @param {boolean} [caseSensitive=true] - Whether the search is case-sensitive
 * @returns {number} The number of occurrences
 * 
 * @example
 * ```typescript
 * countOccurrences('hello hello hello', 'hello');        // 3
 * countOccurrences('Hello hello HELLO', 'hello', true);  // 1
 * countOccurrences('Hello hello HELLO', 'hello', false); // 3
 * countOccurrences('aaa', 'aa');                         // 1 (non-overlapping)
 * ```
 * 
 * @since 1.0.0
 * @category String
 * @public
 */
export function countOccurrences(str: string, substring: string, caseSensitive: boolean = true): number {
  if (!substring) return 0;
  
  const searchStr = caseSensitive ? str : str.toLowerCase();
  const searchSubstring = caseSensitive ? substring : substring.toLowerCase();
  
  let count = 0;
  let position = 0;
  
  while ((position = searchStr.indexOf(searchSubstring, position)) !== -1) {
    count++;
    position += searchSubstring.length;
  }
  
  return count;
}

/**
 * Extracts all numbers from a string.
 * 
 * @param {string} str - The input string
 * @returns {number[]} Array of numbers found in the string
 * 
 * @example
 * ```typescript
 * extractNumbers('I have 3 apples and 5 oranges');  // [3, 5]
 * extractNumbers('Price: $19.99');                  // [19.99]
 * extractNumbers('No numbers here');               // []
 * extractNumbers('Version 2.0.1');                 // [2, 0.1]
 * ```
 * 
 * @since 1.0.0
 * @category String
 * @public
 */
export function extractNumbers(str: string): number[] {
  const matches = str.match(/-?\d+\.?\d*/g);
  return matches ? matches.map(Number) : [];
}

/**
 * Wraps text at a specified line length.
 * 
 * @param {string} str - The string to wrap
 * @param {number} maxWidth - The maximum line width
 * @param {string} [newline='\n'] - The newline character to use
 * @returns {string} The wrapped text
 * 
 * @example
 * ```typescript
 * wordWrap('The quick brown fox jumps over the lazy dog', 20);
 * // 'The quick brown fox\njumps over the lazy\ndog'
 * 
 * wordWrap('Hello World', 100);  // 'Hello World' (no wrap needed)
 * ```
 * 
 * @since 1.0.0
 * @category String
 * @public
 */
export function wordWrap(str: string, maxWidth: number, newline: string = '\n'): string {
  if (!str || str.length <= maxWidth) return str;
  
  const words = str.split(' ');
  const lines: string[] = [];
  let currentLine = '';
  
  for (const word of words) {
    if (currentLine.length + word.length + 1 <= maxWidth) {
      currentLine += (currentLine ? ' ' : '') + word;
    } else {
      if (currentLine) lines.push(currentLine);
      currentLine = word;
    }
  }
  
  if (currentLine) lines.push(currentLine);
  
  return lines.join(newline);
}

/**
 * Escapes HTML special characters in a string.
 * 
 * @param {string} str - The string to escape
 * @returns {string} The HTML-escaped string
 * 
 * @example
 * ```typescript
 * escapeHtml('<script>alert("XSS")</script>');
 * // '&lt;script&gt;alert(&quot;XSS&quot;)&lt;/script&gt;'
 * 
 * escapeHtml('Tom & Jerry');  // 'Tom &amp; Jerry'
 * ```
 * 
 * @since 1.0.0
 * @category String
 * @public
 */
export function escapeHtml(str: string): string {
  const htmlEscapes: Record<string, string> = {
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#39;',
  };
  
  return str.replace(/[&<>"']/g, (char) => htmlEscapes[char]);
}

/**
 * Unescapes HTML entities in a string.
 * 
 * @param {string} str - The string with HTML entities
 * @returns {string} The unescaped string
 * 
 * @example
 * ```typescript
 * unescapeHtml('&lt;div&gt;Hello&lt;/div&gt;');  // '<div>Hello</div>'
 * unescapeHtml('Tom &amp; Jerry');               // 'Tom & Jerry'
 * ```
 * 
 * @since 1.0.0
 * @category String
 * @public
 */
export function unescapeHtml(str: string): string {
  const htmlUnescapes: Record<string, string> = {
    '&amp;': '&',
    '&lt;': '<',
    '&gt;': '>',
    '&quot;': '"',
    '&#39;': "'",
  };
  
  return str.replace(/&(?:amp|lt|gt|quot|#39);/g, (entity) => htmlUnescapes[entity] || entity);
}

/**
 * Generates a random string of specified length.
 * 
 * @param {number} length - The length of the string to generate
 * @param {string} [charset] - The characters to use (defaults to alphanumeric)
 * @returns {string} The random string
 * 
 * @example
 * ```typescript
 * randomString(8);              // e.g., 'aB3xK9mP'
 * randomString(4, '0123456789'); // e.g., '7291'
 * randomString(6, 'abc');        // e.g., 'acabbc'
 * ```
 * 
 * @since 1.0.0
 * @category String
 * @public
 */
export function randomString(
  length: number,
  charset: string = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789'
): string {
  let result = '';
  for (let i = 0; i < length; i++) {
    result += charset.charAt(Math.floor(Math.random() * charset.length));
  }
  return result;
}

/**
 * Masks sensitive data in a string, showing only the last few characters.
 * 
 * @param {string} str - The string to mask
 * @param {number} [visibleChars=4] - Number of characters to keep visible at the end
 * @param {string} [maskChar='*'] - The character to use for masking
 * @returns {string} The masked string
 * 
 * @example
 * ```typescript
 * maskString('1234567890123456');     // '************3456'
 * maskString('password123', 3);       // '********123'
 * maskString('secret', 2, '#');       // '####et'
 * maskString('hi', 4);                // 'hi' (too short to mask)
 * ```
 * 
 * @since 1.0.0
 * @category String
 * @public
 */
export function maskString(str: string, visibleChars: number = 4, maskChar: string = '*'): string {
  if (str.length <= visibleChars) return str;
  
  const maskedLength = str.length - visibleChars;
  return maskChar.repeat(maskedLength) + str.slice(-visibleChars);
}

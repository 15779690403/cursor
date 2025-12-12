/**
 * @fileoverview Date manipulation utilities.
 * @module utils/date
 * @description Provides a comprehensive set of date manipulation functions
 * including formatting, parsing, comparison, and calculation utilities.
 * 
 * @example
 * ```typescript
 * import { formatDate, addDays, isWeekend } from '@cursor/utility-library/utils';
 * 
 * formatDate(new Date(), 'YYYY-MM-DD');  // '2024-01-15'
 * addDays(new Date(), 7);                 // Date 7 days from now
 * isWeekend(new Date());                  // true or false
 * ```
 */

// ============================================================================
// Date Formatting
// ============================================================================

/**
 * Formats a date using a format string.
 * 
 * @param {Date} date - The date to format
 * @param {string} format - The format string
 * @returns {string} The formatted date string
 * 
 * @remarks
 * Supported format tokens:
 * - `YYYY` - 4-digit year
 * - `YY` - 2-digit year
 * - `MM` - 2-digit month (01-12)
 * - `M` - Month (1-12)
 * - `DD` - 2-digit day of month (01-31)
 * - `D` - Day of month (1-31)
 * - `HH` - 2-digit hours in 24h format (00-23)
 * - `H` - Hours in 24h format (0-23)
 * - `hh` - 2-digit hours in 12h format (01-12)
 * - `h` - Hours in 12h format (1-12)
 * - `mm` - 2-digit minutes (00-59)
 * - `m` - Minutes (0-59)
 * - `ss` - 2-digit seconds (00-59)
 * - `s` - Seconds (0-59)
 * - `SSS` - Milliseconds (000-999)
 * - `A` - AM/PM
 * - `a` - am/pm
 * 
 * @example
 * ```typescript
 * const date = new Date('2024-03-15T14:30:45.123Z');
 * 
 * formatDate(date, 'YYYY-MM-DD');           // '2024-03-15'
 * formatDate(date, 'DD/MM/YYYY');           // '15/03/2024'
 * formatDate(date, 'HH:mm:ss');             // '14:30:45'
 * formatDate(date, 'h:mm A');               // '2:30 PM'
 * formatDate(date, 'YYYY-MM-DD HH:mm:ss');  // '2024-03-15 14:30:45'
 * formatDate(date, 'M/D/YY');               // '3/15/24'
 * ```
 * 
 * @since 1.0.0
 * @category Date
 * @public
 */
export function formatDate(date: Date, format: string): string {
  const pad = (num: number, size: number = 2): string => String(num).padStart(size, '0');
  
  const hours = date.getHours();
  const hours12 = hours % 12 || 12;
  
  const tokens: Record<string, string> = {
    'YYYY': String(date.getFullYear()),
    'YY': String(date.getFullYear()).slice(-2),
    'MM': pad(date.getMonth() + 1),
    'M': String(date.getMonth() + 1),
    'DD': pad(date.getDate()),
    'D': String(date.getDate()),
    'HH': pad(hours),
    'H': String(hours),
    'hh': pad(hours12),
    'h': String(hours12),
    'mm': pad(date.getMinutes()),
    'm': String(date.getMinutes()),
    'ss': pad(date.getSeconds()),
    's': String(date.getSeconds()),
    'SSS': pad(date.getMilliseconds(), 3),
    'A': hours < 12 ? 'AM' : 'PM',
    'a': hours < 12 ? 'am' : 'pm',
  };
  
  // Replace tokens in order from longest to shortest to avoid partial replacements
  let result = format;
  const sortedTokens = Object.keys(tokens).sort((a, b) => b.length - a.length);
  
  for (const token of sortedTokens) {
    result = result.replace(new RegExp(token, 'g'), tokens[token]);
  }
  
  return result;
}

/**
 * Returns a relative time string (e.g., "2 hours ago", "in 3 days").
 * 
 * @param {Date} date - The date to compare
 * @param {Date} [baseDate=new Date()] - The base date for comparison
 * @returns {string} A human-readable relative time string
 * 
 * @example
 * ```typescript
 * const now = new Date();
 * 
 * relativeTime(new Date(now.getTime() - 30000));     // '30 seconds ago'
 * relativeTime(new Date(now.getTime() - 3600000));   // '1 hour ago'
 * relativeTime(new Date(now.getTime() - 86400000));  // '1 day ago'
 * relativeTime(new Date(now.getTime() + 7200000));   // 'in 2 hours'
 * relativeTime(new Date(now.getTime() + 604800000)); // 'in 7 days'
 * ```
 * 
 * @since 1.0.0
 * @category Date
 * @public
 */
export function relativeTime(date: Date, baseDate: Date = new Date()): string {
  const diff = date.getTime() - baseDate.getTime();
  const absDiff = Math.abs(diff);
  const isFuture = diff > 0;
  
  const seconds = Math.floor(absDiff / 1000);
  const minutes = Math.floor(seconds / 60);
  const hours = Math.floor(minutes / 60);
  const days = Math.floor(hours / 24);
  const weeks = Math.floor(days / 7);
  const months = Math.floor(days / 30);
  const years = Math.floor(days / 365);
  
  let value: number;
  let unit: string;
  
  if (years > 0) {
    value = years;
    unit = years === 1 ? 'year' : 'years';
  } else if (months > 0) {
    value = months;
    unit = months === 1 ? 'month' : 'months';
  } else if (weeks > 0) {
    value = weeks;
    unit = weeks === 1 ? 'week' : 'weeks';
  } else if (days > 0) {
    value = days;
    unit = days === 1 ? 'day' : 'days';
  } else if (hours > 0) {
    value = hours;
    unit = hours === 1 ? 'hour' : 'hours';
  } else if (minutes > 0) {
    value = minutes;
    unit = minutes === 1 ? 'minute' : 'minutes';
  } else {
    value = seconds;
    unit = seconds === 1 ? 'second' : 'seconds';
  }
  
  if (isFuture) {
    return `in ${value} ${unit}`;
  }
  return `${value} ${unit} ago`;
}

/**
 * Returns the name of the month for a given date.
 * 
 * @param {Date} date - The date
 * @param {boolean} [short=false] - Whether to return abbreviated month name
 * @returns {string} The month name
 * 
 * @example
 * ```typescript
 * const march = new Date('2024-03-15');
 * 
 * getMonthName(march);        // 'March'
 * getMonthName(march, true);  // 'Mar'
 * ```
 * 
 * @since 1.0.0
 * @category Date
 * @public
 */
export function getMonthName(date: Date, short: boolean = false): string {
  const months = [
    'January', 'February', 'March', 'April', 'May', 'June',
    'July', 'August', 'September', 'October', 'November', 'December'
  ];
  const monthName = months[date.getMonth()];
  return short ? monthName.slice(0, 3) : monthName;
}

/**
 * Returns the name of the day for a given date.
 * 
 * @param {Date} date - The date
 * @param {boolean} [short=false] - Whether to return abbreviated day name
 * @returns {string} The day name
 * 
 * @example
 * ```typescript
 * const friday = new Date('2024-03-15');
 * 
 * getDayName(friday);        // 'Friday'
 * getDayName(friday, true);  // 'Fri'
 * ```
 * 
 * @since 1.0.0
 * @category Date
 * @public
 */
export function getDayName(date: Date, short: boolean = false): string {
  const days = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
  const dayName = days[date.getDay()];
  return short ? dayName.slice(0, 3) : dayName;
}

// ============================================================================
// Date Arithmetic
// ============================================================================

/**
 * Adds a specified number of days to a date.
 * 
 * @param {Date} date - The starting date
 * @param {number} days - The number of days to add (can be negative)
 * @returns {Date} A new date with the days added
 * 
 * @example
 * ```typescript
 * const date = new Date('2024-03-15');
 * 
 * addDays(date, 7);   // 2024-03-22
 * addDays(date, -5);  // 2024-03-10
 * addDays(date, 30);  // 2024-04-14
 * ```
 * 
 * @since 1.0.0
 * @category Date
 * @public
 */
export function addDays(date: Date, days: number): Date {
  const result = new Date(date);
  result.setDate(result.getDate() + days);
  return result;
}

/**
 * Adds a specified number of months to a date.
 * 
 * @param {Date} date - The starting date
 * @param {number} months - The number of months to add (can be negative)
 * @returns {Date} A new date with the months added
 * 
 * @remarks
 * If the resulting month has fewer days, the date will be clamped to the last day of that month.
 * 
 * @example
 * ```typescript
 * const date = new Date('2024-01-31');
 * 
 * addMonths(date, 1);   // 2024-02-29 (2024 is a leap year)
 * addMonths(date, 2);   // 2024-03-31
 * addMonths(date, -1);  // 2023-12-31
 * ```
 * 
 * @since 1.0.0
 * @category Date
 * @public
 */
export function addMonths(date: Date, months: number): Date {
  const result = new Date(date);
  const day = result.getDate();
  result.setMonth(result.getMonth() + months);
  
  // Handle month overflow (e.g., Jan 31 + 1 month)
  if (result.getDate() !== day) {
    result.setDate(0); // Go to last day of previous month
  }
  
  return result;
}

/**
 * Adds a specified number of years to a date.
 * 
 * @param {Date} date - The starting date
 * @param {number} years - The number of years to add (can be negative)
 * @returns {Date} A new date with the years added
 * 
 * @example
 * ```typescript
 * const date = new Date('2024-02-29'); // Leap year
 * 
 * addYears(date, 1);   // 2025-02-28 (not a leap year)
 * addYears(date, 4);   // 2028-02-29 (leap year)
 * addYears(date, -1);  // 2023-02-28
 * ```
 * 
 * @since 1.0.0
 * @category Date
 * @public
 */
export function addYears(date: Date, years: number): Date {
  return addMonths(date, years * 12);
}

/**
 * Adds a specified number of hours to a date.
 * 
 * @param {Date} date - The starting date
 * @param {number} hours - The number of hours to add (can be negative)
 * @returns {Date} A new date with the hours added
 * 
 * @example
 * ```typescript
 * const date = new Date('2024-03-15T10:00:00');
 * 
 * addHours(date, 5);   // 2024-03-15T15:00:00
 * addHours(date, -3);  // 2024-03-15T07:00:00
 * addHours(date, 24);  // 2024-03-16T10:00:00
 * ```
 * 
 * @since 1.0.0
 * @category Date
 * @public
 */
export function addHours(date: Date, hours: number): Date {
  const result = new Date(date);
  result.setTime(result.getTime() + hours * 60 * 60 * 1000);
  return result;
}

/**
 * Adds a specified number of minutes to a date.
 * 
 * @param {Date} date - The starting date
 * @param {number} minutes - The number of minutes to add (can be negative)
 * @returns {Date} A new date with the minutes added
 * 
 * @example
 * ```typescript
 * const date = new Date('2024-03-15T10:30:00');
 * 
 * addMinutes(date, 45);   // 2024-03-15T11:15:00
 * addMinutes(date, -30);  // 2024-03-15T10:00:00
 * ```
 * 
 * @since 1.0.0
 * @category Date
 * @public
 */
export function addMinutes(date: Date, minutes: number): Date {
  const result = new Date(date);
  result.setTime(result.getTime() + minutes * 60 * 1000);
  return result;
}

// ============================================================================
// Date Comparison
// ============================================================================

/**
 * Checks if a date falls on a weekend (Saturday or Sunday).
 * 
 * @param {Date} date - The date to check
 * @returns {boolean} True if the date is a weekend
 * 
 * @example
 * ```typescript
 * isWeekend(new Date('2024-03-16'));  // true (Saturday)
 * isWeekend(new Date('2024-03-17'));  // true (Sunday)
 * isWeekend(new Date('2024-03-15'));  // false (Friday)
 * ```
 * 
 * @since 1.0.0
 * @category Date
 * @public
 */
export function isWeekend(date: Date): boolean {
  const day = date.getDay();
  return day === 0 || day === 6;
}

/**
 * Checks if a date falls on a weekday (Monday through Friday).
 * 
 * @param {Date} date - The date to check
 * @returns {boolean} True if the date is a weekday
 * 
 * @example
 * ```typescript
 * isWeekday(new Date('2024-03-15'));  // true (Friday)
 * isWeekday(new Date('2024-03-16'));  // false (Saturday)
 * ```
 * 
 * @since 1.0.0
 * @category Date
 * @public
 */
export function isWeekday(date: Date): boolean {
  return !isWeekend(date);
}

/**
 * Checks if two dates are on the same day.
 * 
 * @param {Date} date1 - The first date
 * @param {Date} date2 - The second date
 * @returns {boolean} True if both dates are on the same day
 * 
 * @example
 * ```typescript
 * isSameDay(
 *   new Date('2024-03-15T10:00:00'),
 *   new Date('2024-03-15T23:59:59')
 * );  // true
 * 
 * isSameDay(
 *   new Date('2024-03-15'),
 *   new Date('2024-03-16')
 * );  // false
 * ```
 * 
 * @since 1.0.0
 * @category Date
 * @public
 */
export function isSameDay(date1: Date, date2: Date): boolean {
  return (
    date1.getFullYear() === date2.getFullYear() &&
    date1.getMonth() === date2.getMonth() &&
    date1.getDate() === date2.getDate()
  );
}

/**
 * Checks if two dates are in the same month.
 * 
 * @param {Date} date1 - The first date
 * @param {Date} date2 - The second date
 * @returns {boolean} True if both dates are in the same month
 * 
 * @example
 * ```typescript
 * isSameMonth(
 *   new Date('2024-03-01'),
 *   new Date('2024-03-31')
 * );  // true
 * 
 * isSameMonth(
 *   new Date('2024-03-15'),
 *   new Date('2024-04-15')
 * );  // false
 * ```
 * 
 * @since 1.0.0
 * @category Date
 * @public
 */
export function isSameMonth(date1: Date, date2: Date): boolean {
  return (
    date1.getFullYear() === date2.getFullYear() &&
    date1.getMonth() === date2.getMonth()
  );
}

/**
 * Checks if two dates are in the same year.
 * 
 * @param {Date} date1 - The first date
 * @param {Date} date2 - The second date
 * @returns {boolean} True if both dates are in the same year
 * 
 * @example
 * ```typescript
 * isSameYear(new Date('2024-01-01'), new Date('2024-12-31'));  // true
 * isSameYear(new Date('2024-12-31'), new Date('2025-01-01'));  // false
 * ```
 * 
 * @since 1.0.0
 * @category Date
 * @public
 */
export function isSameYear(date1: Date, date2: Date): boolean {
  return date1.getFullYear() === date2.getFullYear();
}

/**
 * Checks if a date is before another date.
 * 
 * @param {Date} date - The date to check
 * @param {Date} compareDate - The date to compare against
 * @returns {boolean} True if date is before compareDate
 * 
 * @example
 * ```typescript
 * isBefore(new Date('2024-03-15'), new Date('2024-03-16'));  // true
 * isBefore(new Date('2024-03-16'), new Date('2024-03-15'));  // false
 * ```
 * 
 * @since 1.0.0
 * @category Date
 * @public
 */
export function isBefore(date: Date, compareDate: Date): boolean {
  return date.getTime() < compareDate.getTime();
}

/**
 * Checks if a date is after another date.
 * 
 * @param {Date} date - The date to check
 * @param {Date} compareDate - The date to compare against
 * @returns {boolean} True if date is after compareDate
 * 
 * @example
 * ```typescript
 * isAfter(new Date('2024-03-16'), new Date('2024-03-15'));  // true
 * isAfter(new Date('2024-03-15'), new Date('2024-03-16'));  // false
 * ```
 * 
 * @since 1.0.0
 * @category Date
 * @public
 */
export function isAfter(date: Date, compareDate: Date): boolean {
  return date.getTime() > compareDate.getTime();
}

/**
 * Checks if a date falls within a date range.
 * 
 * @param {Date} date - The date to check
 * @param {Date} startDate - The start of the range
 * @param {Date} endDate - The end of the range
 * @param {boolean} [inclusive=true] - Whether the range is inclusive
 * @returns {boolean} True if the date is within the range
 * 
 * @example
 * ```typescript
 * const start = new Date('2024-03-01');
 * const end = new Date('2024-03-31');
 * 
 * isBetween(new Date('2024-03-15'), start, end);  // true
 * isBetween(new Date('2024-04-01'), start, end);  // false
 * isBetween(start, start, end);                    // true (inclusive)
 * isBetween(start, start, end, false);             // false (exclusive)
 * ```
 * 
 * @since 1.0.0
 * @category Date
 * @public
 */
export function isBetween(
  date: Date,
  startDate: Date,
  endDate: Date,
  inclusive: boolean = true
): boolean {
  const time = date.getTime();
  const start = startDate.getTime();
  const end = endDate.getTime();
  
  if (inclusive) {
    return time >= start && time <= end;
  }
  return time > start && time < end;
}

// ============================================================================
// Date Calculations
// ============================================================================

/**
 * Calculates the difference between two dates in the specified unit.
 * 
 * @param {Date} date1 - The first date
 * @param {Date} date2 - The second date
 * @param {'days' | 'hours' | 'minutes' | 'seconds' | 'milliseconds'} unit - The unit of measurement
 * @returns {number} The difference in the specified unit
 * 
 * @example
 * ```typescript
 * const date1 = new Date('2024-03-15');
 * const date2 = new Date('2024-03-20');
 * 
 * dateDiff(date1, date2, 'days');         // 5
 * dateDiff(date1, date2, 'hours');        // 120
 * dateDiff(date2, date1, 'days');         // -5
 * ```
 * 
 * @since 1.0.0
 * @category Date
 * @public
 */
export function dateDiff(
  date1: Date,
  date2: Date,
  unit: 'days' | 'hours' | 'minutes' | 'seconds' | 'milliseconds'
): number {
  const diffMs = date2.getTime() - date1.getTime();
  
  const divisors: Record<string, number> = {
    milliseconds: 1,
    seconds: 1000,
    minutes: 1000 * 60,
    hours: 1000 * 60 * 60,
    days: 1000 * 60 * 60 * 24,
  };
  
  return Math.floor(diffMs / divisors[unit]);
}

/**
 * Returns the start of a time period for a given date.
 * 
 * @param {Date} date - The date
 * @param {'day' | 'week' | 'month' | 'year'} unit - The time period
 * @returns {Date} The start of the time period
 * 
 * @example
 * ```typescript
 * const date = new Date('2024-03-15T14:30:00');
 * 
 * startOf(date, 'day');    // 2024-03-15T00:00:00
 * startOf(date, 'week');   // 2024-03-10T00:00:00 (Sunday)
 * startOf(date, 'month');  // 2024-03-01T00:00:00
 * startOf(date, 'year');   // 2024-01-01T00:00:00
 * ```
 * 
 * @since 1.0.0
 * @category Date
 * @public
 */
export function startOf(date: Date, unit: 'day' | 'week' | 'month' | 'year'): Date {
  const result = new Date(date);
  
  switch (unit) {
    case 'day':
      result.setHours(0, 0, 0, 0);
      break;
    case 'week':
      result.setDate(result.getDate() - result.getDay());
      result.setHours(0, 0, 0, 0);
      break;
    case 'month':
      result.setDate(1);
      result.setHours(0, 0, 0, 0);
      break;
    case 'year':
      result.setMonth(0, 1);
      result.setHours(0, 0, 0, 0);
      break;
  }
  
  return result;
}

/**
 * Returns the end of a time period for a given date.
 * 
 * @param {Date} date - The date
 * @param {'day' | 'week' | 'month' | 'year'} unit - The time period
 * @returns {Date} The end of the time period
 * 
 * @example
 * ```typescript
 * const date = new Date('2024-03-15T14:30:00');
 * 
 * endOf(date, 'day');    // 2024-03-15T23:59:59.999
 * endOf(date, 'week');   // 2024-03-16T23:59:59.999 (Saturday)
 * endOf(date, 'month');  // 2024-03-31T23:59:59.999
 * endOf(date, 'year');   // 2024-12-31T23:59:59.999
 * ```
 * 
 * @since 1.0.0
 * @category Date
 * @public
 */
export function endOf(date: Date, unit: 'day' | 'week' | 'month' | 'year'): Date {
  const result = new Date(date);
  
  switch (unit) {
    case 'day':
      result.setHours(23, 59, 59, 999);
      break;
    case 'week':
      result.setDate(result.getDate() + (6 - result.getDay()));
      result.setHours(23, 59, 59, 999);
      break;
    case 'month':
      result.setMonth(result.getMonth() + 1, 0);
      result.setHours(23, 59, 59, 999);
      break;
    case 'year':
      result.setMonth(11, 31);
      result.setHours(23, 59, 59, 999);
      break;
  }
  
  return result;
}

/**
 * Returns the number of days in a given month.
 * 
 * @param {number} year - The year
 * @param {number} month - The month (1-12)
 * @returns {number} The number of days in the month
 * 
 * @example
 * ```typescript
 * getDaysInMonth(2024, 2);   // 29 (leap year)
 * getDaysInMonth(2023, 2);   // 28
 * getDaysInMonth(2024, 1);   // 31
 * getDaysInMonth(2024, 4);   // 30
 * ```
 * 
 * @since 1.0.0
 * @category Date
 * @public
 */
export function getDaysInMonth(year: number, month: number): number {
  return new Date(year, month, 0).getDate();
}

/**
 * Checks if a year is a leap year.
 * 
 * @param {number} year - The year to check
 * @returns {boolean} True if the year is a leap year
 * 
 * @example
 * ```typescript
 * isLeapYear(2024);  // true
 * isLeapYear(2023);  // false
 * isLeapYear(2000);  // true
 * isLeapYear(1900);  // false
 * ```
 * 
 * @since 1.0.0
 * @category Date
 * @public
 */
export function isLeapYear(year: number): boolean {
  return (year % 4 === 0 && year % 100 !== 0) || year % 400 === 0;
}

/**
 * Returns an array of dates between two dates.
 * 
 * @param {Date} startDate - The start date
 * @param {Date} endDate - The end date
 * @param {'day' | 'week' | 'month'} [step='day'] - The step interval
 * @returns {Date[]} Array of dates in the range
 * 
 * @example
 * ```typescript
 * const start = new Date('2024-03-01');
 * const end = new Date('2024-03-05');
 * 
 * getDateRange(start, end);
 * // [Mar 1, Mar 2, Mar 3, Mar 4, Mar 5]
 * 
 * getDateRange(start, new Date('2024-03-15'), 'week');
 * // [Mar 1, Mar 8, Mar 15]
 * ```
 * 
 * @since 1.0.0
 * @category Date
 * @public
 */
export function getDateRange(
  startDate: Date,
  endDate: Date,
  step: 'day' | 'week' | 'month' = 'day'
): Date[] {
  const dates: Date[] = [];
  let current = new Date(startDate);
  
  while (current <= endDate) {
    dates.push(new Date(current));
    
    switch (step) {
      case 'day':
        current = addDays(current, 1);
        break;
      case 'week':
        current = addDays(current, 7);
        break;
      case 'month':
        current = addMonths(current, 1);
        break;
    }
  }
  
  return dates;
}

/**
 * Returns the ISO week number for a date.
 * 
 * @param {Date} date - The date
 * @returns {number} The ISO week number (1-53)
 * 
 * @example
 * ```typescript
 * getWeekNumber(new Date('2024-01-01'));  // 1
 * getWeekNumber(new Date('2024-03-15'));  // 11
 * getWeekNumber(new Date('2024-12-31'));  // 1 (week 1 of 2025)
 * ```
 * 
 * @since 1.0.0
 * @category Date
 * @public
 */
export function getWeekNumber(date: Date): number {
  const d = new Date(Date.UTC(date.getFullYear(), date.getMonth(), date.getDate()));
  const dayNum = d.getUTCDay() || 7;
  d.setUTCDate(d.getUTCDate() + 4 - dayNum);
  const yearStart = new Date(Date.UTC(d.getUTCFullYear(), 0, 1));
  return Math.ceil((((d.getTime() - yearStart.getTime()) / 86400000) + 1) / 7);
}

/**
 * Returns the quarter (1-4) for a date.
 * 
 * @param {Date} date - The date
 * @returns {number} The quarter number (1-4)
 * 
 * @example
 * ```typescript
 * getQuarter(new Date('2024-01-15'));  // 1
 * getQuarter(new Date('2024-04-15'));  // 2
 * getQuarter(new Date('2024-09-15'));  // 3
 * getQuarter(new Date('2024-12-15'));  // 4
 * ```
 * 
 * @since 1.0.0
 * @category Date
 * @public
 */
export function getQuarter(date: Date): number {
  return Math.floor(date.getMonth() / 3) + 1;
}

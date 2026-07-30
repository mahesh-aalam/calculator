/**
 * Core calculator utility functions.
 * All arithmetic is performed here, isolated from UI concerns.
 */

export const OPERATORS = ['+', '-', '×', '÷'];
export const MAX_DISPLAY_LENGTH = 12;
export const ERROR_DIVIDE_BY_ZERO = 'Cannot divide by 0';
export const ERROR_INVALID = 'Error';

/**
 * Evaluates two operands with the given operator.
 * @param {number} a - Left operand
 * @param {string} operator - One of +, -, ×, ÷
 * @param {number} b - Right operand
 * @returns {number|string} Result or error string
 */
export function evaluate(a, operator, b) {
  switch (operator) {
    case '+':
      return a + b;
    case '-':
      return a - b;
    case '×':
      return a * b;
    case '÷':
      if (b === 0) return ERROR_DIVIDE_BY_ZERO;
      return a / b;
    default:
      return ERROR_INVALID;
  }
}

/**
 * Applies percentage transformation to the current value.
 * If a previous value and operator exist, computes relative percentage.
 * Otherwise returns the value divided by 100.
 * @param {number} current - Current displayed number
 * @param {number|null} previous - Previous operand
 * @param {string|null} operator - Current operator
 * @returns {number}
 */
export function applyPercentage(current, previous, operator) {
  if (previous !== null && operator !== null) {
    return (previous * current) / 100;
  }
  return current / 100;
}

/**
 * Formats a number for display, trimming floating-point noise.
 * @param {number} value
 * @returns {string}
 */
export function formatDisplay(value) {
  if (typeof value === 'string') return value;

  const stringValue = parseFloat(value.toPrecision(10)).toString();

  if (stringValue.length > MAX_DISPLAY_LENGTH) {
    return value.toExponential(6);
  }

  return stringValue;
}

/**
 * Determines whether a given string is a valid operator symbol.
 * @param {string} char
 * @returns {boolean}
 */
export function isOperator(char) {
  return OPERATORS.includes(char);
}

/**
 * Toggles the sign of a numeric string.
 * @param {string} valueStr
 * @returns {string}
 */
export function toggleSign(valueStr) {
  if (valueStr === '0' || valueStr === ERROR_DIVIDE_BY_ZERO || valueStr === ERROR_INVALID) {
    return valueStr;
  }
  if (valueStr.startsWith('-')) {
    return valueStr.slice(1);
  }
  return '-' + valueStr;
}

/**
 * Removes the last character from a numeric string.
 * Falls back to '0' when the result would be empty or just a minus sign.
 * @param {string} valueStr
 * @returns {string}
 */
export function applyBackspace(valueStr) {
  if (valueStr === ERROR_DIVIDE_BY_ZERO || valueStr === ERROR_INVALID) {
    return '0';
  }
  if (valueStr.length <= 1) return '0';
  const trimmed = valueStr.slice(0, -1);
  return trimmed === '-' ? '0' : trimmed;
}

/**
 * Appends a digit or decimal point to the current display string.
 * Prevents multiple decimals and enforces max display length.
 * @param {string} current - Current display string
 * @param {string} digit - '0'-'9' or '.'
 * @returns {string}
 */
export function appendDigit(current, digit) {
  if (digit === '.' && current.includes('.')) return current;
  if (current.length >= MAX_DISPLAY_LENGTH && digit !== '.') return current;

  if (digit === '.' && (current === '0' || current === '-0')) {
    return current + '.';
  }

  if (current === '0' && digit !== '.') return digit;
  if (current === '-0' && digit !== '.') return '-' + digit;

  return current + digit;
}

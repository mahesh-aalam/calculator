import { describe, it, expect } from 'vitest';
import {
  evaluate,
  applyPercentage,
  formatDisplay,
  isOperator,
  toggleSign,
  applyBackspace,
  appendDigit,
  ERROR_DIVIDE_BY_ZERO,
  ERROR_INVALID,
  OPERATORS,
  MAX_DISPLAY_LENGTH,
} from '../utils/calculator';

describe('evaluate', () => {
  it('adds two numbers', () => {
    expect(evaluate(2, '+', 3)).toBe(5);
  });

  it('adds with negative numbers', () => {
    expect(evaluate(-4, '+', 3)).toBe(-1);
  });

  it('subtracts two numbers', () => {
    expect(evaluate(10, '-', 4)).toBe(6);
  });

  it('subtracts resulting in negative', () => {
    expect(evaluate(2, '-', 5)).toBe(-3);
  });

  it('multiplies two numbers', () => {
    expect(evaluate(3, '×', 4)).toBe(12);
  });

  it('multiplies by zero', () => {
    expect(evaluate(5, '×', 0)).toBe(0);
  });

  it('multiplies negative numbers', () => {
    expect(evaluate(-3, '×', -4)).toBe(12);
  });

  it('divides two numbers', () => {
    expect(evaluate(10, '÷', 2)).toBe(5);
  });

  it('divides resulting in decimal', () => {
    expect(evaluate(1, '÷', 3)).toBeCloseTo(0.3333, 4);
  });

  it('returns error on divide by zero', () => {
    expect(evaluate(5, '÷', 0)).toBe(ERROR_DIVIDE_BY_ZERO);
  });

  it('returns error for unknown operator', () => {
    expect(evaluate(5, '^', 2)).toBe(ERROR_INVALID);
  });
});

describe('applyPercentage', () => {
  it('returns value/100 when no previous value', () => {
    expect(applyPercentage(50, null, null)).toBe(0.5);
  });

  it('returns value/100 when no operator', () => {
    expect(applyPercentage(200, 500, null)).toBe(2);
  });

  it('returns relative percentage when previous and operator exist', () => {
    expect(applyPercentage(10, 200, '+')).toBe(20);
  });

  it('returns 0 for 0 percentage', () => {
    expect(applyPercentage(0, null, null)).toBe(0);
  });
});

describe('formatDisplay', () => {
  it('formats an integer', () => {
    expect(formatDisplay(42)).toBe('42');
  });

  it('formats a decimal', () => {
    expect(formatDisplay(3.14)).toBe('3.14');
  });

  it('passes through string values unchanged', () => {
    expect(formatDisplay(ERROR_DIVIDE_BY_ZERO)).toBe(ERROR_DIVIDE_BY_ZERO);
  });

  it('uses exponential notation for very large numbers', () => {
    const result = formatDisplay(12345678901234);
    expect(result).toContain('e');
  });

  it('trims floating point noise', () => {
    expect(formatDisplay(0.1 + 0.2)).toBe('0.3');
  });
});

describe('isOperator', () => {
  it.each(OPERATORS)('returns true for operator "%s"', (op) => {
    expect(isOperator(op)).toBe(true);
  });

  it('returns false for a digit', () => {
    expect(isOperator('5')).toBe(false);
  });

  it('returns false for empty string', () => {
    expect(isOperator('')).toBe(false);
  });
});

describe('toggleSign', () => {
  it('negates a positive number string', () => {
    expect(toggleSign('5')).toBe('-5');
  });

  it('converts negative back to positive', () => {
    expect(toggleSign('-5')).toBe('5');
  });

  it('does not change zero', () => {
    expect(toggleSign('0')).toBe('0');
  });

  it('does not change error string', () => {
    expect(toggleSign(ERROR_DIVIDE_BY_ZERO)).toBe(ERROR_DIVIDE_BY_ZERO);
    expect(toggleSign(ERROR_INVALID)).toBe(ERROR_INVALID);
  });
});

describe('applyBackspace', () => {
  it('removes last digit', () => {
    expect(applyBackspace('123')).toBe('12');
  });

  it('returns 0 for single digit', () => {
    expect(applyBackspace('5')).toBe('0');
  });

  it('returns 0 for error string', () => {
    expect(applyBackspace(ERROR_DIVIDE_BY_ZERO)).toBe('0');
    expect(applyBackspace(ERROR_INVALID)).toBe('0');
  });

  it('returns 0 when only minus sign remains', () => {
    expect(applyBackspace('-5')).toBe('0');
  });

  it('removes decimal point', () => {
    expect(applyBackspace('3.')).toBe('3');
  });
});

describe('appendDigit', () => {
  it('appends a digit to the display', () => {
    expect(appendDigit('12', '3')).toBe('123');
  });

  it('replaces leading zero with digit', () => {
    expect(appendDigit('0', '5')).toBe('5');
  });

  it('prevents duplicate decimal points', () => {
    expect(appendDigit('3.14', '.')).toBe('3.14');
  });

  it('adds decimal after zero', () => {
    expect(appendDigit('0', '.')).toBe('0.');
  });

  it('respects MAX_DISPLAY_LENGTH', () => {
    const long = '1'.repeat(MAX_DISPLAY_LENGTH);
    expect(appendDigit(long, '9')).toBe(long);
  });

  it('handles negative zero with digit', () => {
    expect(appendDigit('-0', '5')).toBe('-5');
  });

  it('handles negative zero with decimal', () => {
    expect(appendDigit('-0', '.')).toBe('-0.');
  });
});

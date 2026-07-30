import { describe, it, expect, beforeEach } from 'vitest';
import { renderHook, act } from '@testing-library/react';
import { useCalculator } from '../hooks/useCalculator';

function setup() {
  return renderHook(() => useCalculator());
}

describe('useCalculator – initial state', () => {
  it('starts with display "0"', () => {
    const { result } = setup();
    expect(result.current.display).toBe('0');
  });

  it('shows "AC" as clear label initially', () => {
    const { result } = setup();
    expect(result.current.clearLabel).toBe('AC');
  });

  it('has empty expression initially', () => {
    const { result } = setup();
    expect(result.current.expression).toBe('');
  });
});

describe('useCalculator – digit input', () => {
  it('appends digits', () => {
    const { result } = setup();
    act(() => result.current.handleDigit('4'));
    act(() => result.current.handleDigit('2'));
    expect(result.current.display).toBe('42');
  });

  it('replaces leading zero', () => {
    const { result } = setup();
    act(() => result.current.handleDigit('5'));
    expect(result.current.display).toBe('5');
  });
});

describe('useCalculator – addition', () => {
  it('computes 3 + 4 = 7', () => {
    const { result } = setup();
    act(() => result.current.handleDigit('3'));
    act(() => result.current.handleOperator('+'));
    act(() => result.current.handleDigit('4'));
    act(() => result.current.handleEquals());
    expect(result.current.display).toBe('7');
  });
});

describe('useCalculator – subtraction', () => {
  it('computes 10 - 3 = 7', () => {
    const { result } = setup();
    act(() => result.current.handleDigit('1'));
    act(() => result.current.handleDigit('0'));
    act(() => result.current.handleOperator('-'));
    act(() => result.current.handleDigit('3'));
    act(() => result.current.handleEquals());
    expect(result.current.display).toBe('7');
  });
});

describe('useCalculator – multiplication', () => {
  it('computes 6 × 7 = 42', () => {
    const { result } = setup();
    act(() => result.current.handleDigit('6'));
    act(() => result.current.handleOperator('×'));
    act(() => result.current.handleDigit('7'));
    act(() => result.current.handleEquals());
    expect(result.current.display).toBe('42');
  });
});

describe('useCalculator – division', () => {
  it('computes 15 ÷ 3 = 5', () => {
    const { result } = setup();
    act(() => result.current.handleDigit('1'));
    act(() => result.current.handleDigit('5'));
    act(() => result.current.handleOperator('÷'));
    act(() => result.current.handleDigit('3'));
    act(() => result.current.handleEquals());
    expect(result.current.display).toBe('5');
  });

  it('handles divide by zero', () => {
    const { result } = setup();
    act(() => result.current.handleDigit('5'));
    act(() => result.current.handleOperator('÷'));
    act(() => result.current.handleDigit('0'));
    act(() => result.current.handleEquals());
    expect(result.current.display).toBe('Cannot divide by 0');
  });
});

describe('useCalculator – percentage', () => {
  it('converts 50 to 0.5', () => {
    const { result } = setup();
    act(() => result.current.handleDigit('5'));
    act(() => result.current.handleDigit('0'));
    act(() => result.current.handlePercentage());
    expect(result.current.display).toBe('0.5');
  });

  it('computes 10% of 200 = 20', () => {
    const { result } = setup();
    act(() => result.current.handleDigit('2'));
    act(() => result.current.handleDigit('0'));
    act(() => result.current.handleDigit('0'));
    act(() => result.current.handleOperator('+'));
    act(() => result.current.handleDigit('1'));
    act(() => result.current.handleDigit('0'));
    act(() => result.current.handlePercentage());
    expect(result.current.display).toBe('20');
  });
});

describe('useCalculator – decimal', () => {
  it('inputs a decimal number', () => {
    const { result } = setup();
    act(() => result.current.handleDigit('3'));
    act(() => result.current.handleDigit('.'));
    act(() => result.current.handleDigit('1'));
    act(() => result.current.handleDigit('4'));
    expect(result.current.display).toBe('3.14');
  });

  it('prevents multiple decimals', () => {
    const { result } = setup();
    act(() => result.current.handleDigit('3'));
    act(() => result.current.handleDigit('.'));
    act(() => result.current.handleDigit('.'));
    expect(result.current.display).toBe('3.');
  });

  it('computes decimal addition', () => {
    const { result } = setup();
    act(() => result.current.handleDigit('0'));
    act(() => result.current.handleDigit('.'));
    act(() => result.current.handleDigit('1'));
    act(() => result.current.handleOperator('+'));
    act(() => result.current.handleDigit('0'));
    act(() => result.current.handleDigit('.'));
    act(() => result.current.handleDigit('2'));
    act(() => result.current.handleEquals());
    expect(result.current.display).toBe('0.3');
  });
});

describe('useCalculator – negative numbers', () => {
  it('toggles sign of positive number', () => {
    const { result } = setup();
    act(() => result.current.handleDigit('5'));
    act(() => result.current.handleToggleSign());
    expect(result.current.display).toBe('-5');
  });

  it('toggles sign back to positive', () => {
    const { result } = setup();
    act(() => result.current.handleDigit('5'));
    act(() => result.current.handleToggleSign());
    act(() => result.current.handleToggleSign());
    expect(result.current.display).toBe('5');
  });

  it('computes with negative operand', () => {
    const { result } = setup();
    act(() => result.current.handleDigit('5'));
    act(() => result.current.handleToggleSign());
    act(() => result.current.handleOperator('+'));
    act(() => result.current.handleDigit('3'));
    act(() => result.current.handleEquals());
    expect(result.current.display).toBe('-2');
  });
});

describe('useCalculator – clear and backspace', () => {
  it('clears the display with C', () => {
    const { result } = setup();
    act(() => result.current.handleDigit('9'));
    act(() => result.current.handleClear());
    expect(result.current.display).toBe('0');
  });

  it('clears all with AC', () => {
    const { result } = setup();
    act(() => result.current.handleDigit('9'));
    act(() => result.current.handleOperator('+'));
    act(() => result.current.handleAllClear());
    expect(result.current.display).toBe('0');
    expect(result.current.expression).toBe('');
  });

  it('removes last digit with backspace', () => {
    const { result } = setup();
    act(() => result.current.handleDigit('1'));
    act(() => result.current.handleDigit('2'));
    act(() => result.current.handleDigit('3'));
    act(() => result.current.handleBackspace());
    expect(result.current.display).toBe('12');
  });

  it('backspace resets to 0 on single digit', () => {
    const { result } = setup();
    act(() => result.current.handleDigit('5'));
    act(() => result.current.handleBackspace());
    expect(result.current.display).toBe('0');
  });

  it('shows C label after entering a digit', () => {
    const { result } = setup();
    act(() => result.current.handleDigit('3'));
    expect(result.current.clearLabel).toBe('C');
  });
});

describe('useCalculator – chained operations', () => {
  it('chains multiple operations', () => {
    const { result } = setup();
    act(() => result.current.handleDigit('2'));
    act(() => result.current.handleOperator('+'));
    act(() => result.current.handleDigit('3'));
    act(() => result.current.handleOperator('×'));
    act(() => result.current.handleDigit('4'));
    act(() => result.current.handleEquals());
    // Sequential evaluation: (2+3)×4 = 20
    expect(result.current.display).toBe('20');
  });

  it('pressing equals without operator does nothing', () => {
    const { result } = setup();
    act(() => result.current.handleDigit('7'));
    act(() => result.current.handleEquals());
    expect(result.current.display).toBe('7');
  });
});

describe('useCalculator – branch coverage', () => {
  it('handles decimal digit after error recovery', () => {
    const { result } = setup();
    act(() => result.current.handleDigit('1'));
    act(() => result.current.handleOperator('÷'));
    act(() => result.current.handleDigit('0'));
    act(() => result.current.handleEquals());
    // entering '.' after error should reset (digit !== '.' guard is false, so keeps error)
    act(() => result.current.handleDigit('.'));
    // decimal after error resets to '0.'
    expect(result.current.display).toBe('0.');
  });

  it('enters 0 while waitingForOperand', () => {
    const { result } = setup();
    act(() => result.current.handleDigit('5'));
    act(() => result.current.handleOperator('+'));
    // now waitingForOperand is true, entering '0'
    act(() => result.current.handleDigit('0'));
    expect(result.current.display).toBe('0');
  });

  it('enters decimal while waitingForOperand', () => {
    const { result } = setup();
    act(() => result.current.handleDigit('5'));
    act(() => result.current.handleOperator('+'));
    act(() => result.current.handleDigit('.'));
    expect(result.current.display).toBe('0.');
  });

  it('backspace is ignored when waitingForOperand', () => {
    const { result } = setup();
    act(() => result.current.handleDigit('5'));
    act(() => result.current.handleOperator('+'));
    act(() => result.current.handleBackspace());
    // still in waitingForOperand, display unchanged
    expect(result.current.display).toBe('5');
  });

  it('handleClear when display is already 0 and no operator resets', () => {
    const { result } = setup();
    act(() => result.current.handleClear());
    expect(result.current.display).toBe('0');
  });

  it('handlePercentage with error state resets', () => {
    const { result } = setup();
    act(() => result.current.handleDigit('1'));
    act(() => result.current.handleOperator('÷'));
    act(() => result.current.handleDigit('0'));
    act(() => result.current.handleEquals());
    act(() => result.current.handlePercentage());
    expect(result.current.display).toBe('0');
  });

  it('handleToggleSign with error state does nothing', () => {
    const { result } = setup();
    act(() => result.current.handleDigit('1'));
    act(() => result.current.handleOperator('÷'));
    act(() => result.current.handleDigit('0'));
    act(() => result.current.handleEquals());
    act(() => result.current.handleToggleSign());
    expect(result.current.display).toBe('Cannot divide by 0');
  });

  it('handleOperator with error state resets', () => {
    const { result } = setup();
    act(() => result.current.handleDigit('1'));
    act(() => result.current.handleOperator('÷'));
    act(() => result.current.handleDigit('0'));
    act(() => result.current.handleEquals());
    act(() => result.current.handleOperator('+'));
    expect(result.current.display).toBe('0');
  });

  it('handleEquals with waitingForOperand clears expression', () => {
    const { result } = setup();
    act(() => result.current.handleDigit('5'));
    act(() => result.current.handleOperator('+'));
    // waitingForOperand is true here
    act(() => result.current.handleEquals());
    expect(result.current.display).toBe('5');
    expect(result.current.expression).toBe('');
  });
});

describe('useCalculator – chained operator with error', () => {
  it('handles divide by zero during operator chaining', () => {
    const { result } = setup();
    act(() => result.current.handleDigit('5'));
    act(() => result.current.handleOperator('÷'));
    act(() => result.current.handleDigit('0'));
    // pressing another operator should trigger evaluate and produce error
    act(() => result.current.handleOperator('+'));
    expect(result.current.display).toBe('Cannot divide by 0');
  });
});

describe('useCalculator – error recovery', () => {
  it('recovers from divide-by-zero after entering a digit', () => {
    const { result } = setup();
    act(() => result.current.handleDigit('5'));
    act(() => result.current.handleOperator('÷'));
    act(() => result.current.handleDigit('0'));
    act(() => result.current.handleEquals());
    act(() => result.current.handleDigit('3'));
    expect(result.current.display).toBe('3');
  });

  it('clears error state on handleClear', () => {
    const { result } = setup();
    act(() => result.current.handleDigit('1'));
    act(() => result.current.handleOperator('÷'));
    act(() => result.current.handleDigit('0'));
    act(() => result.current.handleEquals());
    act(() => result.current.handleClear());
    expect(result.current.display).toBe('0');
  });
});

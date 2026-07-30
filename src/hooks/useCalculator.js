import { useState, useCallback } from 'react';
import {
  evaluate,
  applyPercentage,
  applyBackspace,
  appendDigit,
  formatDisplay,
  toggleSign,
  isOperator,
  ERROR_DIVIDE_BY_ZERO,
  ERROR_INVALID,
} from '../utils/calculator';

const INITIAL_STATE = {
  display: '0',
  previousValue: null,
  operator: null,
  waitingForOperand: false,
  expression: '',
};

/**
 * Custom hook encapsulating all calculator state and logic.
 * Returns display value, expression string, and action handlers.
 */
export function useCalculator() {
  const [state, setState] = useState(INITIAL_STATE);

  const isError = useCallback(
    (val) => val === ERROR_DIVIDE_BY_ZERO || val === ERROR_INVALID,
    []
  );

  const handleDigit = useCallback((digit) => {
    setState((prev) => {
      if (isError(prev.display)) {
        return { ...INITIAL_STATE, display: digit === '0' ? '0' : digit === '.' ? '0.' : digit };
      }
      if (prev.waitingForOperand) {
        return {
          ...prev,
          display: digit === '.' ? '0.' : digit === '0' ? '0' : digit,
          waitingForOperand: false,
        };
      }
      return {
        ...prev,
        display: appendDigit(prev.display, digit),
      };
    });
  }, [isError]);

  const handleOperator = useCallback((nextOperator) => {
    setState((prev) => {
      if (isError(prev.display)) return INITIAL_STATE;

      const current = parseFloat(prev.display);

      if (prev.operator && !prev.waitingForOperand) {
        const result = evaluate(prev.previousValue, prev.operator, current);
        if (isError(result)) {
          return {
            ...INITIAL_STATE,
            display: result,
            expression: '',
          };
        }
        const formatted = formatDisplay(result);
        return {
          display: formatted,
          previousValue: typeof result === 'number' ? result : null,
          operator: nextOperator,
          waitingForOperand: true,
          expression: `${formatted} ${nextOperator}`,
        };
      }

      return {
        ...prev,
        previousValue: current,
        operator: nextOperator,
        waitingForOperand: true,
        expression: `${prev.display} ${nextOperator}`,
      };
    });
  }, [isError]);

  const handleEquals = useCallback(() => {
    setState((prev) => {
      if (!prev.operator || prev.waitingForOperand) {
        return { ...prev, expression: '' };
      }

      const current = parseFloat(prev.display);
      const result = evaluate(prev.previousValue, prev.operator, current);

      if (isError(result)) {
        return { ...INITIAL_STATE, display: result, expression: '' };
      }

      const formatted = formatDisplay(result);
      return {
        display: formatted,
        previousValue: null,
        operator: null,
        waitingForOperand: true,
        expression: '',
      };
    });
  }, [isError]);

  const handlePercentage = useCallback(() => {
    setState((prev) => {
      if (isError(prev.display)) return INITIAL_STATE;
      const current = parseFloat(prev.display);
      const result = applyPercentage(current, prev.previousValue, prev.operator);
      const formatted = formatDisplay(result);
      return { ...prev, display: formatted };
    });
  }, [isError]);

  const handleToggleSign = useCallback(() => {
    setState((prev) => {
      if (isError(prev.display)) return prev;
      return { ...prev, display: toggleSign(prev.display) };
    });
  }, [isError]);

  const handleBackspace = useCallback(() => {
    setState((prev) => {
      if (prev.waitingForOperand) return prev;
      return { ...prev, display: applyBackspace(prev.display) };
    });
  }, []);

  const handleClear = useCallback(() => {
    setState((prev) => {
      if (prev.display === '0' && !prev.operator) return INITIAL_STATE;
      return { ...INITIAL_STATE };
    });
  }, []);

  const handleAllClear = useCallback(() => {
    setState(INITIAL_STATE);
  }, []);

  const clearLabel = state.display !== '0' || state.operator ? 'C' : 'AC';

  return {
    display: state.display,
    expression: state.expression,
    clearLabel,
    handleDigit,
    handleOperator,
    handleEquals,
    handlePercentage,
    handleToggleSign,
    handleBackspace,
    handleClear,
    handleAllClear,
  };
}

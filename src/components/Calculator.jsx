import Display from './Display';
import Keypad from './Keypad';
import { useCalculator } from '../hooks/useCalculator';
import '../styles/calculator.css';

/**
 * Root calculator component. Composes Display and Keypad,
 * wiring UI events to the useCalculator hook.
 */
function Calculator() {
  const {
    display,
    expression,
    clearLabel,
    handleDigit,
    handleOperator,
    handleEquals,
    handlePercentage,
    handleToggleSign,
    handleBackspace,
    handleClear,
  } = useCalculator();

  return (
    <div className="calculator" role="application" aria-label="Calculator">
      <Display value={display} expression={expression} />
      <Keypad
        clearLabel={clearLabel}
        onClear={handleClear}
        onToggleSign={handleToggleSign}
        onPercentage={handlePercentage}
        onOperator={handleOperator}
        onDigit={handleDigit}
        onDecimal={() => handleDigit('.')}
        onBackspace={handleBackspace}
        onEquals={handleEquals}
      />
    </div>
  );
}

export default Calculator;

import PropTypes from 'prop-types';
import Button from './Button';

/**
 * Renders the full grid of calculator buttons.
 * All button actions are injected via props from the parent.
 */
function Keypad({
  clearLabel,
  onClear,
  onToggleSign,
  onPercentage,
  onOperator,
  onDigit,
  onDecimal,
  onBackspace,
  onEquals,
}) {
  return (
    <div className="keypad" role="group" aria-label="Calculator keypad">
      {/* Row 1: function buttons */}
      <Button label={clearLabel} onClick={onClear} variant="function" ariaLabel="Clear" />
      <Button label="+/-" onClick={onToggleSign} variant="function" ariaLabel="Toggle sign" />
      <Button label="%" onClick={onPercentage} variant="function" ariaLabel="Percentage" />
      <Button label="÷" onClick={() => onOperator('÷')} variant="operator" ariaLabel="Divide" />

      {/* Row 2 */}
      <Button label="7" onClick={() => onDigit('7')} variant="digit" />
      <Button label="8" onClick={() => onDigit('8')} variant="digit" />
      <Button label="9" onClick={() => onDigit('9')} variant="digit" />
      <Button label="×" onClick={() => onOperator('×')} variant="operator" ariaLabel="Multiply" />

      {/* Row 3 */}
      <Button label="4" onClick={() => onDigit('4')} variant="digit" />
      <Button label="5" onClick={() => onDigit('5')} variant="digit" />
      <Button label="6" onClick={() => onDigit('6')} variant="digit" />
      <Button label="-" onClick={() => onOperator('-')} variant="operator" ariaLabel="Subtract" />

      {/* Row 4 */}
      <Button label="1" onClick={() => onDigit('1')} variant="digit" />
      <Button label="2" onClick={() => onDigit('2')} variant="digit" />
      <Button label="3" onClick={() => onDigit('3')} variant="digit" />
      <Button label="+" onClick={() => onOperator('+')} variant="operator" ariaLabel="Add" />

      {/* Row 5 */}
      <Button label="⌫" onClick={onBackspace} variant="function" ariaLabel="Backspace" />
      <Button label="0" onClick={() => onDigit('0')} variant="digit" />
      <Button label="." onClick={onDecimal} variant="digit" ariaLabel="Decimal point" />
      <Button label="=" onClick={onEquals} variant="equals" ariaLabel="Equals" />
    </div>
  );
}

Keypad.propTypes = {
  clearLabel: PropTypes.string.isRequired,
  onClear: PropTypes.func.isRequired,
  onToggleSign: PropTypes.func.isRequired,
  onPercentage: PropTypes.func.isRequired,
  onOperator: PropTypes.func.isRequired,
  onDigit: PropTypes.func.isRequired,
  onDecimal: PropTypes.func.isRequired,
  onBackspace: PropTypes.func.isRequired,
  onEquals: PropTypes.func.isRequired,
};

export default Keypad;

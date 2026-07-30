import PropTypes from 'prop-types';

/**
 * Renders the calculator display area showing the expression and current value.
 */
function Display({ value, expression }) {
  const isError = value === 'Cannot divide by 0' || value === 'Error';
  const displayClass = `display__value${isError ? ' display__value--error' : ''}`;

  return (
    <div className="display" aria-label="Calculator display">
      <div className="display__expression" aria-label="Expression">
        {expression}
      </div>
      <div className={displayClass} aria-label="Current value" aria-live="polite">
        {value}
      </div>
    </div>
  );
}

Display.propTypes = {
  value: PropTypes.string.isRequired,
  expression: PropTypes.string.isRequired,
};

export default Display;

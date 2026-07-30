import PropTypes from 'prop-types';

/**
 * A single calculator button.
 * Supports variants: 'operator', 'equals', 'function', 'digit', 'wide'.
 */
function Button({ label, onClick, variant, ariaLabel }) {
  const className = `btn btn--${variant}`;

  return (
    <button
      className={className}
      onClick={onClick}
      aria-label={ariaLabel || label}
      type="button"
    >
      {label}
    </button>
  );
}

Button.propTypes = {
  label: PropTypes.string.isRequired,
  onClick: PropTypes.func.isRequired,
  variant: PropTypes.oneOf(['operator', 'equals', 'function', 'digit', 'wide']),
  ariaLabel: PropTypes.string,
};

Button.defaultProps = {
  variant: 'digit',
  ariaLabel: null,
};

export default Button;

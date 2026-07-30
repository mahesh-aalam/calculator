import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import Calculator from '../components/Calculator';
import Display from '../components/Display';
import Button from '../components/Button';
import Keypad from '../components/Keypad';

describe('Display component', () => {
  it('renders the current value', () => {
    render(<Display value="42" expression="" />);
    expect(screen.getByLabelText('Current value')).toHaveTextContent('42');
  });

  it('renders the expression', () => {
    render(<Display value="5" expression="10 +" />);
    expect(screen.getByLabelText('Expression')).toHaveTextContent('10 +');
  });

  it('applies error class for divide-by-zero', () => {
    render(<Display value="Cannot divide by 0" expression="" />);
    const el = screen.getByLabelText('Current value');
    expect(el).toHaveClass('display__value--error');
  });

  it('applies error class for Error', () => {
    render(<Display value="Error" expression="" />);
    expect(screen.getByLabelText('Current value')).toHaveClass('display__value--error');
  });

  it('does not apply error class for normal value', () => {
    render(<Display value="0" expression="" />);
    expect(screen.getByLabelText('Current value')).not.toHaveClass('display__value--error');
  });
});

describe('Button component', () => {
  it('renders the label', () => {
    render(<Button label="5" onClick={() => {}} variant="digit" />);
    expect(screen.getByRole('button', { name: '5' })).toBeInTheDocument();
  });

  it('calls onClick when clicked', async () => {
    const user = userEvent.setup();
    let clicked = false;
    render(<Button label="+" onClick={() => { clicked = true; }} variant="operator" ariaLabel="Add" />);
    await user.click(screen.getByRole('button', { name: 'Add' }));
    expect(clicked).toBe(true);
  });

  it('uses ariaLabel when provided', () => {
    render(<Button label="÷" onClick={() => {}} variant="operator" ariaLabel="Divide" />);
    expect(screen.getByRole('button', { name: 'Divide' })).toBeInTheDocument();
  });

  it('applies the correct variant class', () => {
    render(<Button label="=" onClick={() => {}} variant="equals" />);
    expect(screen.getByRole('button')).toHaveClass('btn--equals');
  });
});

describe('Keypad component', () => {
  function renderKeypad(overrides = {}) {
    const defaults = {
      clearLabel: 'AC',
      onClear: () => {},
      onToggleSign: () => {},
      onPercentage: () => {},
      onOperator: () => {},
      onDigit: () => {},
      onDecimal: () => {},
      onBackspace: () => {},
      onEquals: () => {},
    };
    return render(<Keypad {...defaults} {...overrides} />);
  }

  it('renders all 20 buttons', () => {
    renderKeypad();
    expect(screen.getAllByRole('button')).toHaveLength(20);
  });

  it('calls onDigit with correct digit', async () => {
    const user = userEvent.setup();
    const onDigit = vi.fn();
    renderKeypad({ onDigit });
    await user.click(screen.getByRole('button', { name: '7' }));
    expect(onDigit).toHaveBeenCalledWith('7');
  });

  it('calls onOperator with correct operator', async () => {
    const user = userEvent.setup();
    const onOperator = vi.fn();
    renderKeypad({ onOperator });
    await user.click(screen.getByRole('button', { name: 'Add' }));
    expect(onOperator).toHaveBeenCalledWith('+');
  });

  it('calls onEquals', async () => {
    const user = userEvent.setup();
    const onEquals = vi.fn();
    renderKeypad({ onEquals });
    await user.click(screen.getByRole('button', { name: 'Equals' }));
    expect(onEquals).toHaveBeenCalled();
  });

  it('calls onClear', async () => {
    const user = userEvent.setup();
    const onClear = vi.fn();
    renderKeypad({ onClear, clearLabel: 'C' });
    await user.click(screen.getByRole('button', { name: 'Clear' }));
    expect(onClear).toHaveBeenCalled();
  });

  it('calls onPercentage', async () => {
    const user = userEvent.setup();
    const onPercentage = vi.fn();
    renderKeypad({ onPercentage });
    await user.click(screen.getByRole('button', { name: 'Percentage' }));
    expect(onPercentage).toHaveBeenCalled();
  });

  it('calls onBackspace', async () => {
    const user = userEvent.setup();
    const onBackspace = vi.fn();
    renderKeypad({ onBackspace });
    await user.click(screen.getByRole('button', { name: 'Backspace' }));
    expect(onBackspace).toHaveBeenCalled();
  });
});

describe('Calculator integration', () => {
  async function calc(operations) {
    const user = userEvent.setup();
    render(<Calculator />);
    for (const action of operations) {
      await user.click(screen.getByRole('button', { name: action }));
    }
    return screen.getByLabelText('Current value').textContent;
  }

  it('renders without crashing', () => {
    render(<Calculator />);
    expect(screen.getByRole('application', { name: 'Calculator' })).toBeInTheDocument();
  });

  it('displays 0 initially', () => {
    render(<Calculator />);
    expect(screen.getByLabelText('Current value')).toHaveTextContent('0');
  });

  it('performs 5 + 3 = 8', async () => {
    const result = await calc(['5', 'Add', '3', 'Equals']);
    expect(result).toBe('8');
  });

  it('performs 9 - 4 = 5', async () => {
    const result = await calc(['9', 'Subtract', '4', 'Equals']);
    expect(result).toBe('5');
  });

  it('performs 6 × 7 = 42', async () => {
    const result = await calc(['6', 'Multiply', '7', 'Equals']);
    expect(result).toBe('42');
  });

  it('performs 8 ÷ 2 = 4', async () => {
    const result = await calc(['8', 'Divide', '2', 'Equals']);
    expect(result).toBe('4');
  });

  it('shows error on divide by zero', async () => {
    const result = await calc(['5', 'Divide', '0', 'Equals']);
    expect(result).toBe('Cannot divide by 0');
  });

  it('clears the display', async () => {
    const user = userEvent.setup();
    render(<Calculator />);
    await user.click(screen.getByRole('button', { name: '5' }));
    await user.click(screen.getByRole('button', { name: 'Clear' }));
    expect(screen.getByLabelText('Current value')).toHaveTextContent('0');
  });

  it('backspace removes last digit', async () => {
    const user = userEvent.setup();
    render(<Calculator />);
    await user.click(screen.getByRole('button', { name: '1' }));
    await user.click(screen.getByRole('button', { name: '2' }));
    await user.click(screen.getByRole('button', { name: '3' }));
    await user.click(screen.getByRole('button', { name: 'Backspace' }));
    expect(screen.getByLabelText('Current value')).toHaveTextContent('12');
  });

  it('handles percentage', async () => {
    const user = userEvent.setup();
    render(<Calculator />);
    await user.click(screen.getByRole('button', { name: '5' }));
    await user.click(screen.getByRole('button', { name: '0' }));
    await user.click(screen.getByRole('button', { name: 'Percentage' }));
    expect(screen.getByLabelText('Current value')).toHaveTextContent('0.5');
  });

  it('handles toggle sign', async () => {
    const user = userEvent.setup();
    render(<Calculator />);
    await user.click(screen.getByRole('button', { name: '5' }));
    await user.click(screen.getByRole('button', { name: 'Toggle sign' }));
    expect(screen.getByLabelText('Current value')).toHaveTextContent('-5');
  });

  it('handles decimal input', async () => {
    const user = userEvent.setup();
    render(<Calculator />);
    await user.click(screen.getByRole('button', { name: '3' }));
    await user.click(screen.getByRole('button', { name: 'Decimal point' }));
    await user.click(screen.getByRole('button', { name: '1' }));
    expect(screen.getByLabelText('Current value')).toHaveTextContent('3.1');
  });
});

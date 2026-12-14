import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import Button from '../../components/Button';

describe('Button', () => {
  it('renders with default data attributes and triggers onClick', async () => {
    const user = userEvent.setup();
    const handleClick = vi.fn();
    render(<Button onClick={handleClick}>Save</Button>);
    const button = screen.getByRole('button', { name: 'Save' });

    await user.click(button);

    expect(handleClick).toHaveBeenCalledOnce();
    expect(button).toHaveAttribute('data-type', 'primary');
    expect(button).toHaveAttribute('data-size', 'small');
    expect(button).toHaveAttribute('data-border-radius', 'lg');
    expect(button).toHaveClass('button-component');
  });

  it('supports custom variant props, htmlType, and disabled state', async () => {
    const user = userEvent.setup();
    const handleClick = vi.fn();
    render(
      <Button
        type="secondary"
        size="big"
        borderRadius="full"
        htmlType="submit"
        className="custom-btn"
        disabled
        onClick={handleClick}
      >
        Submit
      </Button>,
    );
    const button = screen.getByRole('button', { name: 'Submit' });

    await user.click(button);

    expect(button).toBeDisabled();
    expect(handleClick).not.toHaveBeenCalled();
    expect(button).toHaveAttribute('type', 'submit');
    expect(button).toHaveAttribute('data-type', 'secondary');
    expect(button).toHaveAttribute('data-size', 'big');
    expect(button).toHaveAttribute('data-border-radius', 'full');
    expect(button).toHaveClass('button-component', 'custom-btn');
  });
});

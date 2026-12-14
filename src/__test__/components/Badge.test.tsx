import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import Badge from '../../components/Badge';

describe('Badge', () => {
  it('renders children and applies status and custom className attributes', () => {
    render(
      <Badge status="error" className="extra-badge" data-testid="status-badge">
        Failed
      </Badge>,
    );
    const badge = screen.getByTestId('status-badge');

    expect(badge).toHaveTextContent('Failed');
    expect(badge).toHaveAttribute('data-status', 'error');
    expect(badge).toHaveClass('badge-component', 'extra-badge');
  });
});

import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import Skeleton from '../../components/Skeleton';

describe('Skeleton', () => {
  it('renders with base skeleton class and additional props', () => {
    render(<Skeleton className="w-24 h-6" data-testid="skeleton-loader" />);
    const el = screen.getByTestId('skeleton-loader');

    expect(el).toHaveClass('skeleton', 'w-24', 'h-6');
  });
});

// oxlint-disable max-lines-per-function
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import ErrorBoundary, { ErrorTrigger, FallbackComponent } from '../../widgets/error-boundary';

function Bomb({ shouldThrow }: { shouldThrow: boolean }) {
  if (shouldThrow) {
    throw new Error('Boom from child');
  }
  return <div>Healthy child content</div>;
}

describe('error-boundary widget', () => {
  let consoleErrorSpy: ReturnType<typeof vi.spyOn>;

  beforeEach(() => {
    consoleErrorSpy = vi.spyOn(console, 'error').mockImplementation(() => {});
  });

  afterEach(() => {
    consoleErrorSpy.mockRestore();
  });

  it('renders children normally when no error occurs', () => {
    render(
      <ErrorBoundary fallback={FallbackComponent}>
        <Bomb shouldThrow={false} />
      </ErrorBoundary>,
    );

    expect(screen.getByText('Healthy child content')).toBeInTheDocument();
    expect(screen.queryByText('Something went wrong')).not.toBeInTheDocument();
  });

  it('catches a child render error and displays FallbackComponent with error details', () => {
    render(
      <ErrorBoundary fallback={FallbackComponent}>
        <Bomb shouldThrow={true} />
      </ErrorBoundary>,
    );

    expect(screen.getByText('Something went wrong')).toBeInTheDocument();
    expect(screen.getByText('Error: Boom from child')).toBeInTheDocument();
    expect(
      screen.getByText(/MDEV Weather hit an unexpected error while rendering the forecast view\./i),
    ).toBeInTheDocument();
    expect(screen.queryByText('Healthy child content')).not.toBeInTheDocument();
  });

  it('triggers fallback when ErrorTrigger button is clicked inside ErrorBoundary', async () => {
    const user = userEvent.setup();
    render(
      <ErrorBoundary fallback={FallbackComponent}>
        <ErrorTrigger />
      </ErrorBoundary>,
    );

    const triggerButton = screen.getByRole('button', { name: /trigger error/i });

    await user.click(triggerButton);

    expect(screen.getByText('Something went wrong')).toBeInTheDocument();
    expect(screen.getByText('Error: Custom Error: This is simulaion error')).toBeInTheDocument();
  });

  it('calls window.location.reload when Try Again is clicked in FallbackComponent', async () => {
    const user = userEvent.setup();
    const originalLocation = window.location;
    const reloadMock = vi.fn();

    Object.defineProperty(window, 'location', {
      configurable: true,
      value: { ...originalLocation, reload: reloadMock },
    });

    try {
      render(
        <FallbackComponent
          isError={true}
          error={new Error('Render failed')}
          errorInfo={{ componentStack: '\n    at Bomb' }}
        />,
      );

      await user.click(screen.getByRole('button', { name: /try again/i }));

      expect(reloadMock).toHaveBeenCalledOnce();
      expect(screen.getByText(/at Bomb/)).toBeInTheDocument();
    } finally {
      Object.defineProperty(window, 'location', {
        configurable: true,
        value: originalLocation,
      });
    }
  });
});

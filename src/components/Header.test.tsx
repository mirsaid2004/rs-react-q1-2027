// oxlint-disable max-lines-per-function
import { fireEvent, render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import Header from '@/components/Header';
import { Paths } from '@/helper/paths';

const mocks = vi.hoisted(() => ({
  useThemeContext: vi.fn(),
  changeTheme: vi.fn(),
}));

vi.mock('@/hooks/useThemeContext', () => ({
  default: mocks.useThemeContext,
}));

const renderHeader = (initialRoute = Paths.main) =>
  render(
    <MemoryRouter initialEntries={[initialRoute]}>
      <Header />
    </MemoryRouter>,
  );

describe('Header component', () => {
  beforeEach(() => {
    vi.clearAllMocks();
    mocks.useThemeContext.mockReturnValue({
      theme: 'light',
      changeTheme: mocks.changeTheme,
    });
  });

  it('renders navigation links with the expected href targets', () => {
    renderHeader();

    expect(screen.getByRole('link', { name: /^main$/i })).toHaveAttribute('href', Paths.main);
    expect(screen.getByRole('link', { name: /^about$/i })).toHaveAttribute('href', Paths.about);
    expect(screen.getByRole('link', { name: /^not found$/i })).toHaveAttribute(
      'href',
      Paths.notFound,
    );
  });

  it('displays the current theme and toggles from light to dark on click', () => {
    renderHeader();
    const toggleButton = screen.getByRole('button', { name: /light/i });

    fireEvent.click(toggleButton);

    expect(mocks.changeTheme).toHaveBeenCalledTimes(1);
    const updater = mocks.changeTheme.mock.calls[0][0];
    expect(updater('light')).toBe('dark');
    expect(updater('dark')).toBe('light');
  });

  it('displays dark when the active theme is dark', () => {
    mocks.useThemeContext.mockReturnValue({
      theme: 'dark',
      changeTheme: mocks.changeTheme,
    });

    renderHeader();

    expect(screen.getByRole('button', { name: /dark/i })).toBeInTheDocument();
  });
});

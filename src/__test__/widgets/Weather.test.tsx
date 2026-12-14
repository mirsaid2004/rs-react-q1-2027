// oxlint-disable max-lines-per-function
import { fireEvent, render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import { SavedLocationsProvider } from '../../context/saved-locations-context';
import SearchProvider from '../../context/search-context';
import useFetchForecast from '../../hooks/useFetchForecast';
import { mockForecastSuccess } from '../../mocks/handlers';
import { ErrorEnum, type ForecastResponse } from '../../types/api-types';
import Weather from '../../widgets/weather';
import { isError, isNotFound, isSuccess } from '../../widgets/weather/utils';

vi.mock('../../hooks/useFetchForecast');

const mockedUseFetchForecast = vi.mocked(useFetchForecast);

const sampleForecast = {
  ...mockForecastSuccess,
  name: 'Tashkent',
  country_code: 'UZ',
  latitude: 41.26465,
  longitude: 69.21627,
  daily: {
    time: ['2026-12-15', '2026-12-16', '2026-12-17'],
    weather_code: [0, 3, 61],
    temperature_2m_max: [10, 8, 6],
    temperature_2m_min: [2, 0, -2],
  },
};

function setForecastState(overrides: {
  data?: ForecastResponse | null;
  fetching?: boolean;
  refetch?: () => Promise<void>;
  reset?: () => void;
}) {
  mockedUseFetchForecast.mockReturnValue({
    data: null,
    fetching: false,
    refetch: vi.fn().mockResolvedValue(undefined),
    reset: vi.fn(),
    ...overrides,
  });
}

function renderWithProviders() {
  return render(
    <SearchProvider>
      <SavedLocationsProvider>
        <Weather />
      </SavedLocationsProvider>
    </SearchProvider>,
  );
}

describe('weather widget', () => {
  it('classifies error, not-found, success, and null responses accurately', () => {
    const basicErr = { error: true, type: ErrorEnum.HTTP_ERROR, reason: 'Server error' };
    const notFoundErr = {
      error: true,
      type: ErrorEnum.NOT_FOUND,
      reason: 'No matching location found',
    };

    expect(isError(null)).toBe(false);
    expect(isError(basicErr)).toBe(true);
    expect(isError(notFoundErr)).toBe(false);
    expect(isError(sampleForecast)).toBe(false);

    expect(isNotFound(null)).toBe(false);
    expect(isNotFound(notFoundErr)).toBe(true);
    expect(isNotFound(basicErr)).toBe(false);

    expect(isSuccess(null)).toBe(false);
    expect(isSuccess(sampleForecast)).toBe(true);
    expect(isSuccess(basicErr)).toBe(false);
  });

  it('renders WeatherEmpty initially', () => {
    setForecastState({ data: null, fetching: false });
    renderWithProviders();

    expect(screen.getByText('Search location to get forecast')).toBeInTheDocument();
  });

  it('renders WeatherLoading when fetching is true', () => {
    setForecastState({ fetching: true });
    const { container } = renderWithProviders();

    expect(container.querySelector('.weather__content--loading')).toBeInTheDocument();
  });

  it('renders WeatherError and calls refetch and reset on button clicks', async () => {
    const user = userEvent.setup();
    const refetch = vi.fn().mockResolvedValue(undefined);
    const reset = vi.fn();

    setForecastState({
      fetching: false,
      refetch,
      reset,
      data: { error: true, type: ErrorEnum.HTTP_ERROR, reason: 'Upstream timeout' },
    });
    renderWithProviders();

    expect(screen.getByText('Could not load forecast')).toBeInTheDocument();
    expect(screen.getByText('Upstream timeout')).toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: /try again/i }));
    await user.click(screen.getByRole('button', { name: 'Reset Query' }));

    expect(refetch).toHaveBeenCalledOnce();
    expect(reset).toHaveBeenCalledOnce();
  });

  it('renders WeatherNotFound and calls reset on Clear search', async () => {
    const user = userEvent.setup();
    const reset = vi.fn();

    setForecastState({
      fetching: false,
      reset,
      data: { error: true, type: ErrorEnum.NOT_FOUND, reason: 'No matching location found' },
    });
    renderWithProviders();

    expect(screen.getByText('No matching location found')).toBeInTheDocument();
    await user.click(screen.getByRole('button', { name: /clear search/i }));

    expect(reset).toHaveBeenCalledOnce();
  });

  it('renders WeatherSuccess, saves location once, and updates relative time on visibilitychange', async () => {
    const user = userEvent.setup();
    const nowSpy = vi.spyOn(Date, 'now');
    nowSpy.mockReturnValue(Date.parse('2026-12-15T12:00:00.000Z'));

    setForecastState({ fetching: false, data: sampleForecast });
    renderWithProviders();

    expect(screen.getByText('Tashkent, UZ')).toBeInTheDocument();
    expect(screen.getByText('6°C')).toBeInTheDocument();

    const saveBtn = screen.getByRole('button', { name: /save location/i });
    await user.click(saveBtn);
    expect(screen.getByRole('button', { name: /location already saved/i })).toBeDisabled();

    nowSpy.mockReturnValue(Date.parse('2026-12-15T12:02:00.000Z'));
    Object.defineProperty(document, 'visibilityState', {
      configurable: true,
      value: 'visible',
    });
    fireEvent(document, new Event('visibilitychange'));

    expect(screen.getByText(/Updated .*2m ago/i)).toBeInTheDocument();
    nowSpy.mockRestore();
  });
});

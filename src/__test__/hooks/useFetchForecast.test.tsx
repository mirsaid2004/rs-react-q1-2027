// oxlint-disable max-lines-per-function
import { act, renderHook } from '@testing-library/react';
import { http, HttpResponse } from 'msw';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import SearchProvider from '../../context/search-context';
import useFetchForecast from '../../hooks/useFetchForecast';
import useSearchContext from '../../hooks/useSearchContext';
import { mockForecastSuccess, mockGeocodingSuccess } from '../../mocks/handlers';
import { server } from '../../mocks/node';
import { ErrorEnum } from '../../types/api-types';

const GEOCODING_URL =
  import.meta.env.VITE_API_GEOCODING || 'https://geocoding-api.open-meteo.com/v1/search';
const FORECAST_URL = import.meta.env.VITE_API_FORECAST || 'https://api.open-meteo.com/v1/forecast';

function createWrapper() {
  return function Wrapper({ children }: { children: React.ReactNode }) {
    return <SearchProvider>{children}</SearchProvider>;
  };
}

describe('useFetchForecast', () => {
  beforeEach(() => {
    vi.useFakeTimers();
  });

  afterEach(() => {
    vi.useRealTimers();
  });

  it('stays idle when search is empty and fetches merged forecast data when search is set', async () => {
    server.use(
      http.get(GEOCODING_URL, () => HttpResponse.json(mockGeocodingSuccess)),
      http.get(FORECAST_URL, () => HttpResponse.json(mockForecastSuccess)),
    );

    const wrapper = createWrapper();
    const { result } = renderHook(
      () => ({
        forecast: useFetchForecast(),
        searchCtx: useSearchContext(),
      }),
      { wrapper },
    );

    expect(result.current.forecast.fetching).toBe(false);
    expect(result.current.forecast.data).toBeNull();

    act(() => {
      result.current.searchCtx.setValue('search', 'Tashkent');
    });
    expect(result.current.forecast.fetching).toBe(true);

    await act(async () => {
      await vi.advanceTimersByTimeAsync(1000);
    });

    expect(result.current.forecast.fetching).toBe(false);
    expect(result.current.forecast.data).toMatchObject({
      ...mockForecastSuccess,
      name: 'Tashkent',
      country_code: 'UZ',
    });
  });

  it('sets error state when geocoding returns no results', async () => {
    server.use(http.get(GEOCODING_URL, () => HttpResponse.json({ generationtime_ms: 0.1 })));

    const wrapper = createWrapper();
    const { result } = renderHook(
      () => ({
        forecast: useFetchForecast(),
        searchCtx: useSearchContext(),
      }),
      { wrapper },
    );

    act(() => {
      result.current.searchCtx.setValue('search', 'Nowhere');
    });

    await act(async () => {
      await vi.advanceTimersByTimeAsync(1000);
    });

    expect(result.current.forecast.fetching).toBe(false);
    expect(result.current.forecast.data).toEqual({
      error: true,
      type: ErrorEnum.NOT_FOUND,
      reason: 'No matching location found',
    });
  });
});

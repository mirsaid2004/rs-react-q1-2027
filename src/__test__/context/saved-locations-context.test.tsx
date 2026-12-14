// oxlint-disable max-lines-per-function
import { act, renderHook } from '@testing-library/react';
import { http, HttpResponse } from 'msw';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import {
  SAVED_LOCATIONS_ACTIONS,
  SavedLocationsProvider,
} from '../../context/saved-locations-context';
import useSavedLocationsContext from '../../hooks/useSavedLocationsContext';
import { mockForecastSuccess } from '../../mocks/handlers';
import { server } from '../../mocks/node';
import type { SavedLocation } from '../../types/global-types';

const FORECAST_URL = import.meta.env.VITE_API_FORECAST || 'https://api.open-meteo.com/v1/forecast';

const sampleLocation: SavedLocation = {
  id: 'loc-1',
  name: 'Tashkent',
  latitude: 41.26465,
  longitude: 69.21627,
  units: 'metric',
  status: 'idle',
};

describe('SavedLocationsContext & useSavedLocationsContext', () => {
  beforeEach(() => {
    localStorage.clear();
    vi.useFakeTimers();
    vi.setSystemTime(new Date('2026-12-15T12:00:00.000Z'));
  });

  afterEach(() => {
    vi.useRealTimers();
    localStorage.clear();
  });

  it('throws when useSavedLocationsContext is used outside SavedLocationsProvider', () => {
    expect(() => renderHook(() => useSavedLocationsContext())).toThrow(
      'useSavedLocationsContext must be used inside SearchContextProvider',
    );
  });

  it('handles ADD, PATCH, RELOAD, SYNC_DATA, and REMOVE actions and persists to localStorage', () => {
    const wrapper = ({ children }: { children: React.ReactNode }) => (
      <SavedLocationsProvider>{children}</SavedLocationsProvider>
    );
    const { result } = renderHook(() => useSavedLocationsContext(), { wrapper });

    act(() => {
      result.current.dispatch({
        type: SAVED_LOCATIONS_ACTIONS.ADD,
        value: {
          name: 'Tashkent',
          latitude: 41.26465,
          longitude: 69.21627,
          units: 'metric',
        },
      });
    });

    expect(result.current.savedLocations).toHaveLength(1);
    expect(result.current.savedLocations[0]).toMatchObject({
      id: String(Date.now()),
      name: 'Tashkent',
      status: 'idle',
    });
    expect(result.current.isAlreadyExist('tashkent')).toBe(true);
    expect(JSON.parse(localStorage.getItem('savedLocations') || '[]')).toHaveLength(1);

    const addedId = result.current.savedLocations[0].id;

    act(() => {
      result.current.dispatch({ type: SAVED_LOCATIONS_ACTIONS.RELOAD, value: addedId });
    });
    expect(result.current.savedLocations[0].status).toBe('loading');

    act(() => {
      result.current.dispatch({
        type: SAVED_LOCATIONS_ACTIONS.PATCH,
        value: { id: addedId, payload: { status: 'success', error: undefined } },
      });
    });
    expect(result.current.savedLocations[0].status).toBe('success');

    act(() => {
      result.current.dispatch({
        type: SAVED_LOCATIONS_ACTIONS.SYNC_DATA,
        value: [sampleLocation],
      });
    });
    expect(result.current.savedLocations).toEqual([sampleLocation]);

    act(() => {
      result.current.dispatch({ type: SAVED_LOCATIONS_ACTIONS.REMOVE, value: 'loc-1' });
    });
    expect(result.current.savedLocations).toEqual([]);
  });

  it('reloadSavedLocation sets loading, fetches forecast, and patches weather on success', async () => {
    localStorage.setItem('savedLocations', JSON.stringify([sampleLocation]));
    server.use(
      http.get(FORECAST_URL, () =>
        HttpResponse.json({
          ...mockForecastSuccess,
          daily: {
            ...mockForecastSuccess.daily,
            temperature_2m_max: [10],
            temperature_2m_min: [2],
            weather_code: [1],
          },
        }),
      ),
    );

    const wrapper = ({ children }: { children: React.ReactNode }) => (
      <SavedLocationsProvider>{children}</SavedLocationsProvider>
    );
    const { result } = renderHook(() => useSavedLocationsContext(), { wrapper });

    let reloadPromise!: Promise<void>;
    act(() => {
      reloadPromise = result.current.reloadSavedLocation('loc-1') as unknown as Promise<void>;
    });
    expect(result.current.savedLocations[0].status).toBe('loading');

    await act(async () => {
      await vi.advanceTimersByTimeAsync(1000);
      await reloadPromise;
    });

    expect(result.current.savedLocations[0]).toMatchObject({
      id: 'loc-1',
      status: 'success',
      weather: {
        temp: 6,
        code: 1,
        fetchedAt: Date.now(),
      },
    });
  });

  it('reloadSavedLocation patches status to error when forecast returns an error', async () => {
    localStorage.setItem('savedLocations', JSON.stringify([sampleLocation]));
    server.use(
      http.get(FORECAST_URL, () =>
        HttpResponse.json({ error: true, reason: 'Forecast unavailable' }, { status: 500 }),
      ),
    );

    const wrapper = ({ children }: { children: React.ReactNode }) => (
      <SavedLocationsProvider>{children}</SavedLocationsProvider>
    );
    const { result } = renderHook(() => useSavedLocationsContext(), { wrapper });

    let reloadPromise!: Promise<void>;
    act(() => {
      reloadPromise = result.current.reloadSavedLocation('loc-1') as unknown as Promise<void>;
    });

    await act(async () => {
      await vi.advanceTimersByTimeAsync(1000);
      await reloadPromise;
    });

    expect(result.current.savedLocations[0]).toMatchObject({
      id: 'loc-1',
      status: 'error',
      error: 'Forecast unavailable',
    });
  });
});

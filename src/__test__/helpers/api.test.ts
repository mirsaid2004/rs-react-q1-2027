// oxlint-disable max-lines-per-function
import { http, HttpResponse } from 'msw';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { mockForecastSuccess, mockGeocodingSuccess } from '../../mocks/handlers';
import { server } from '../../mocks/node';
import {
  ErrorEnum,
  type ErrorResponse,
  type ForecastResponse,
  type GeocodingResponse,
} from '../../types/api-types';

const GEOCODING_URL = 'https://geocoding.test/v1/search';
const FORECAST_URL = 'https://forecast.test/v1/forecast';

async function loadApiBase() {
  vi.resetModules();
  vi.stubEnv('VITE_API_GEOCODING', GEOCODING_URL);
  vi.stubEnv('VITE_API_FORECAST', FORECAST_URL);
  const mod = await import('../../helpers/api');
  return mod.apiBase;
}

describe('apiBase', () => {
  beforeEach(() => {
    vi.unstubAllEnvs();
  });

  afterEach(() => {
    vi.unstubAllEnvs();
  });

  describe('getGeocoding', () => {
    it('returns GeocodingSuccessResponse on a matching location', async () => {
      const apiBase = await loadApiBase();
      const controller = new AbortController();
      server.use(http.get(GEOCODING_URL, () => HttpResponse.json(mockGeocodingSuccess)));

      const response: GeocodingResponse = await apiBase.getGeocoding(
        { name: 'Tashkent', count: 5, language: 'en' },
        controller.signal,
      );

      expect(response).toEqual(mockGeocodingSuccess);
      expect('results' in response && response.results[0]?.country_code).toBe('UZ');
    });

    it('returns NOT_FOUND ErrorResponse when payload lacks results', async () => {
      const apiBase = await loadApiBase();
      const controller = new AbortController();
      server.use(http.get(GEOCODING_URL, () => HttpResponse.json({ generationtime_ms: 0.12 })));

      const response = await apiBase.getGeocoding({ name: 'UnknownPlace' }, controller.signal);

      const expected: ErrorResponse = {
        error: true,
        type: ErrorEnum.NOT_FOUND,
        reason: 'No matching location found',
      };
      expect(response).toEqual(expected);
    });

    it('returns HTTP_ERROR ErrorResponse with reason from RequestErrorResponse', async () => {
      const apiBase = await loadApiBase();
      const controller = new AbortController();
      server.use(
        http.get(GEOCODING_URL, () =>
          HttpResponse.json({ error: true, reason: 'Bad geocoding query' }, { status: 400 }),
        ),
      );

      const response = await apiBase.getGeocoding({ name: '' }, controller.signal);

      expect(response).toEqual({
        error: true,
        type: ErrorEnum.HTTP_ERROR,
        reason: 'Bad geocoding query',
      });
    });

    it('returns ABORT_ERROR ErrorResponse when AbortController aborts the signal', async () => {
      const apiBase = await loadApiBase();
      const controller = new AbortController();
      controller.abort();
      server.use(http.get(GEOCODING_URL, () => HttpResponse.json(mockGeocodingSuccess)));

      const response = await apiBase.getGeocoding({ name: 'Tashkent' }, controller.signal);

      expect(response).toMatchObject({
        error: true,
        type: ErrorEnum.ABORT_ERROR,
      });
    });
  });

  describe('getForecast', () => {
    it('returns ForecastSuccessResponse with attached query params', async () => {
      const apiBase = await loadApiBase();
      const controller = new AbortController();
      let capturedUrl: URL | undefined;

      server.use(
        http.get(FORECAST_URL, ({ request }) => {
          capturedUrl = new URL(request.url);
          return HttpResponse.json(mockForecastSuccess);
        }),
      );

      const response: ForecastResponse = await apiBase.getForecast(
        {
          latitude: 41.26465,
          longitude: 69.21627,
          temperature_unit: 'celsius',
          daily: ['weather_code', 'temperature_2m_max', 'temperature_2m_min'],
          forecast_days: 4,
          timezone: 'Asia/Tashkent',
        },
        controller.signal,
      );

      expect(response).toEqual(mockForecastSuccess);
      expect(capturedUrl?.searchParams.get('latitude')).toBe('41.26465');
      expect(capturedUrl?.searchParams.get('forecast_days')).toBe('4');
      expect(capturedUrl?.searchParams.getAll('daily')).toEqual([
        'weather_code,temperature_2m_max,temperature_2m_min',
      ]);
    });

    it('returns HTTP_ERROR ErrorResponse when forecast responds with non-JSON error', async () => {
      const apiBase = await loadApiBase();
      const controller = new AbortController();
      server.use(
        http.get(
          FORECAST_URL,
          () => new HttpResponse('upstream failure', { status: 502, statusText: 'Bad Gateway' }),
        ),
      );

      const response = await apiBase.getForecast(
        { latitude: 41.26465, longitude: 69.21627 },
        controller.signal,
      );

      expect(response).toEqual({
        error: true,
        type: ErrorEnum.HTTP_ERROR,
        reason: 'Bad Gateway',
      });
    });
  });
});

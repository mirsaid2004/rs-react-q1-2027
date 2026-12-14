import {
  ErrorEnum,
  type ForecastSuccessResponse,
  type GeocodingSuccessResponse,
} from '@/types/api-types';
import { http, HttpResponse } from 'msw/http';

const geocodingBase =
  import.meta.env.VITE_API_GEOCODING || 'https://geocoding-api.open-meteo.com/v1/search';
const forecastBase = import.meta.env.VITE_API_FORECAST || 'https://api.open-meteo.com/v1/forecast';

export const mockGeocodingSuccess: GeocodingSuccessResponse = {
  generationtime_ms: 0.42,
  results: [
    {
      id: 1512569,
      name: 'Tashkent',
      latitude: 41.26465,
      longitude: 69.21627,
      elevation: 446,
      feature_code: 'PPLC',
      country_code: 'UZ',
      admin1_id: 1512568,
      timezone: 'Asia/Tashkent',
      population: 2422000,
      country_id: 1512680,
      country: 'Uzbekistan',
      admin1: 'Tashkent',
    },
  ],
};

export const mockForecastSuccess: ForecastSuccessResponse = {
  latitude: 41.26465,
  longitude: 69.21627,
  generationtime_ms: 0.18,
  utc_offset_seconds: 18000,
  timezone: 'Asia/Tashkent',
  timezone_abbreviation: 'GMT+5',
  elevation: 446,
  name: 'Tashkent',
  country_code: 'UZ',
  daily_units: {
    time: 'iso8601',
    weather_code: 'wmo code',
    temperature_2m_max: '°C',
    temperature_2m_min: '°C',
  },
  daily: {
    time: ['2026-12-14', '2026-12-15', '2026-12-16', '2026-12-17'],
    weather_code: [1, 3, 61, 0],
    temperature_2m_max: [6, 4, 3, 5],
    temperature_2m_min: [-2, -3, -1, -4],
  },
};

export const handlers = [
  http.get(geocodingBase, ({ request }) => {
    const url = new URL(request.url);
    const name = url.searchParams.get('name')?.trim();

    if (!name) {
      return HttpResponse.json(
        { error: true, reason: 'Location name is required' },
        { status: 400 },
      );
    }

    if (name.toLowerCase() === 'nowhere') {
      return HttpResponse.json({ generationtime_ms: 0.1 });
    }

    return HttpResponse.json(mockGeocodingSuccess);
  }),

  http.get(forecastBase, ({ request }) => {
    const url = new URL(request.url);
    const lat = url.searchParams.get('latitude');
    const lon = url.searchParams.get('longitude');

    if (!lat || !lon) {
      return HttpResponse.json(
        { error: true, reason: 'Latitude and longitude are required' },
        { status: 400 },
      );
    }

    return HttpResponse.json({
      ...mockForecastSuccess,
      latitude: Number(lat),
      longitude: Number(lon),
    });
  }),

  http.all('*', () =>
    HttpResponse.json(
      { error: true, type: ErrorEnum.UNKNOWN_ERROR, reason: 'Unhandled mock route' },
      { status: 500 },
    ),
  ),
];

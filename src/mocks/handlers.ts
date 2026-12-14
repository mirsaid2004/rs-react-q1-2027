import { http, HttpResponse } from 'msw/http';

export const handlers = [
  // NOTE: Geocoding mock api
  http.get(import.meta.env.VITE_API_GEOCODING, () => {
    return HttpResponse.json({
      name: 'Tashkent',
      count: '1',
      language: 'en',
      format: 'json',
    });
  }),

  // NOTE: Forecast mock api
  http.get(import.meta.env.VITE_API_GEOCODING, () => {
    return HttpResponse.json({
      latitude: '41.26465',
      longitude: '69.21627',
      temperature_unit: 'celsius',
      forecast_days: 3,
      daily: 'temperature_2m_max,temperature_2m_min,weather_code',
    });
  }),
];

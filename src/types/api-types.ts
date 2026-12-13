import type { Units } from './global-types';

// NOTE: ENUM is not configurable in the setup erasableSyntaxOnly is on. Therefore ErrorEnum is used as const
export const ErrorEnum = {
  HTTP_ERROR: 'HTTP_ERROR',
  NETWORK_ERROR: 'NETWORK_ERROR',
  ABORT_ERROR: 'ABORT_ERROR',
  TIMEOUT_ERROR: 'TIMEOUT_ERROR',
  UNKNOWN_ERROR: 'UNKNOWN_ERROR',
  NOT_FOUND: 'NOT_FOUND',
} as const;

export type ErrorEnumType = keyof typeof ErrorEnum;

export type ErrorResponse = ErrorNotFoundResponse | ErrorResponseBasic;

export type ErrorNotFoundResponse = {
  error: boolean;
  type: Extract<ErrorEnumType, 'NOT_FOUND'>;
  reason: string;
};

export type ErrorResponseBasic = {
  error: boolean;
  type: Exclude<ErrorEnumType, 'NOT_FOUND'>;
  reason: string;
};

export type RequestErrorResponse = {
  error: boolean;
  reason: string;
};

/*
  NOTE: Geocoding API Types
*/

export type GeocodingParams = {
  name: string;
  count?: number;
  format?: string;
  language?: string;
  apikey?: string;
  countryCode?: string;
};

export type GeocodingSuccessResponse = {
  results: {
    id: number;
    name: string;
    latitude: number;
    longitude: number;
    elevation: number;
    feature_code: string;
    country_code: string;
    admin1_id: number;
    timezone: string;
    population: number;
    country_id: number;
    country: string;
    admin1: string;
  }[];
  generationtime_ms: number;
};

export type GeocodingResponse = GeocodingSuccessResponse | ErrorResponse;

/*
  NOTE: Forecast API Types °C and °F
*/

export type HourlyParameterDefinitions =
  | 'weather_code'
  | 'temperature_2m_max'
  | 'temperature_2m_min';

export type ForecastParams = {
  latitude: number;
  longitude: number;
  temperature_unit?: Units;
  daily?: HourlyParameterDefinitions[];
  forecast_days?: number;
  timeformat?: string;
  timezone?: string;
};

export type ForecastSuccessResponse = {
  latitude: number;
  longitude: number;
  generationtime_ms: number;
  utc_offset_seconds: number;
  timezone: string;
  timezone_abbreviation: string;
  elevation: number;
  name: string;
  country_code: string;
  daily_units: {
    time: string;
    weather_code: string;
    temperature_2m_max: string;
    temperature_2m_min: string;
  };
  daily: {
    time: string[];
    weather_code: number[];
    temperature_2m_max: number[];
    temperature_2m_min: number[];
  };
};

export type ForecastResponse = ForecastSuccessResponse | ErrorResponse;

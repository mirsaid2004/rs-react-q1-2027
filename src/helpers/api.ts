import {
  ErrorEnum,
  type ErrorEnumType,
  type ForecastParams,
  type ForecastResponse,
  type GeocodingParams,
  type GeocodingResponse,
  type RequestErrorResponse,
} from '../types/api-types';
import { attachSearchParams } from './utils';

interface IFetchError {
  type: ErrorEnumType;
  message: string;
  status?: number;
}

class FetchError extends Error {
  _error = true;
  type: IFetchError['type'];
  status: IFetchError['status'];

  constructor({ type, message, status }: IFetchError) {
    super(message);
    this.type = type;
    this.status = status;
  }
}

const isObject = (param: string | object): param is object => {
  return typeof param === 'object';
};

const isFetchError = (err: FetchError | Error): err is FetchError => {
  return '_error' in err;
};

const safeFetch = async <TResponse>(url: string, options: RequestInit): Promise<TResponse> => {
  try {
    const response = await fetch(url, options);

    if (!response?.ok) {
      const errorData = (await response.json().catch(() => ({}))) as string | RequestErrorResponse;
      throw new FetchError({
        type: ErrorEnum.HTTP_ERROR,
        status: response?.status,
        message:
          isObject(errorData) && errorData.reason
            ? errorData.reason
            : response?.statusText || 'Network Error',
      });
    }

    return await response.json();
  } catch (err) {
    const error = err as Error | FetchError;

    if (isFetchError(error)) {
      throw error;
    }

    let type: ErrorEnumType = ErrorEnum.NETWORK_ERROR;
    if (error.name === 'AbortError') type = ErrorEnum.ABORT_ERROR;
    if (error.name === 'TimeoutError') type = ErrorEnum.TIMEOUT_ERROR;

    throw new FetchError({
      type,
      message: error.message,
    });
  }
};

class ApiClient {
  private GEOCODING_API = import.meta.env.VITE_API_GEOCODING;
  private FORECAST_API = import.meta.env.VITE_API_FORECAST;

  async getGeocoding(
    params: GeocodingParams,
    signal: AbortController['signal'],
  ): Promise<GeocodingResponse> {
    const searchParams = new URLSearchParams();

    attachSearchParams(searchParams, params);

    try {
      const response = await safeFetch<GeocodingResponse>(`${this.GEOCODING_API}?${searchParams}`, {
        signal,
      });

      if ('results' in response) {
        return response;
      }

      throw new FetchError({
        type: ErrorEnum.NOT_FOUND,
        message: 'No matching location found',
      });
    } catch (err) {
      const error = err as FetchError;
      return { error: true, type: error.type, reason: error.message };
    }
  }

  async getForecast(params: ForecastParams, signal: AbortController['signal']) {
    const searchParams = new URLSearchParams();

    attachSearchParams(searchParams, params);

    try {
      return await safeFetch<ForecastResponse>(`${this.FORECAST_API}?${searchParams}`, {
        signal,
      });
    } catch (err) {
      const error = err as FetchError;
      return { error: true, type: error.type, reason: error.message };
    }
  }
}

export const apiBase = new ApiClient();

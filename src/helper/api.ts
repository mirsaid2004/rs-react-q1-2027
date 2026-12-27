import { ErrorEnum, type ErrorEnumType, type ProductsResponse } from '../types/api-types';
import { ENV } from './env';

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

const isFetchError = (err: FetchError | Error): err is FetchError => {
  return '_error' in err;
};

const safeFetch = async <TResponse>(url: string, options: RequestInit): Promise<TResponse> => {
  try {
    const response = await fetch(url, options);

    if (!response?.ok) {
      throw new FetchError({
        type: ErrorEnum.HTTP_ERROR,
        status: response?.status,
        message: response?.statusText || 'Bad Request',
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
  private CHARACTERS_API = ENV.VITE_API_PRODUCTS;

  async getCharacters(signal: AbortController['signal']): Promise<ProductsResponse> {
    try {
      const response = await safeFetch<ProductsResponse>(this.CHARACTERS_API, {
        signal,
      });
      return response;
    } catch (err) {
      const error = err as FetchError;
      return { error: true, type: error.type, message: error.message };
    }
  }
}

export const apiBase = new ApiClient();

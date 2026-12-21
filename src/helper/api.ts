import {
  ErrorEnum,
  type ErrorEnumType,
  type CharacterDetailResponse,
  type CharactersResponse,
  type CharactersParams,
  type RequestErrorResponse,
} from '../types/api-types';
import { ENV } from './env';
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
          isObject(errorData) && errorData.error
            ? errorData.error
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
  private CHARACTERS_API = ENV.VITE_API_CHARACTERS;

  async getCharacters(
    params: CharactersParams,
    signal: AbortController['signal'],
  ): Promise<CharactersResponse> {
    const searchParams = new URLSearchParams();

    attachSearchParams(searchParams, params);

    try {
      const response = await safeFetch<CharactersResponse>(
        `${this.CHARACTERS_API}?${searchParams}`,
        {
          signal,
        },
      );

      if ('results' in response) {
        return response;
      }

      throw new FetchError({
        type: ErrorEnum.NOT_FOUND,
        message: 'No matching location found',
      });
    } catch (err) {
      const error = err as FetchError;
      return { error: true, type: error.type, message: error.message };
    }
  }

  async getCharacterDetail(id: string, signal: AbortController['signal']) {
    try {
      return await safeFetch<CharacterDetailResponse>(`${this.CHARACTERS_API}/${id}`, {
        signal,
      });
    } catch (err) {
      const error = err as FetchError;
      return { error: true, type: error.type, message: error.message };
    }
  }
}

export const apiBase = new ApiClient();

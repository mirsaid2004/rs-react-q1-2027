import {
  ErrorEnum,
  type ErrorNotFoundResponse,
  type ErrorResponseBasic,
  type ForecastResponse,
  type ForecastSuccessResponse,
} from '@/types/api-types';

export const isError = (data: ForecastResponse | null): data is ErrorResponseBasic => {
  return !!data && 'error' in data && data.type !== ErrorEnum.NOT_FOUND;
};

export const isNotFound = (data: ForecastResponse | null): data is ErrorNotFoundResponse => {
  return !!data && 'error' in data && data.type === ErrorEnum.NOT_FOUND;
};

export const isSuccess = (data: ForecastResponse | null): data is ForecastSuccessResponse => {
  return !!data && 'daily' in data;
};

import useFetchForecast from '@/hooks/useFetchForecast';
import WeatherLoading from './WeatherLoading';
import WeatherNotFound from './WeatherNotFound';
import WeatherError from './WeatherError';
import type {
  ErrorNotFoundResponse,
  ErrorResponseBasic,
  ForecastResponse,
  ForecastSuccessResponse,
} from '@/types/api-types';
import WeatherSuccess from './WeatherSuccess';
import { ErrorEnum } from '@/types/api-types';
import WeatherEmpty from './WeatherEmpty';

const isError = (data: ForecastResponse | null): data is ErrorResponseBasic => {
  return !!data && 'error' in data && data.type !== ErrorEnum.NOT_FOUND;
};

const isNotFound = (data: ForecastResponse | null): data is ErrorNotFoundResponse => {
  return !!data && 'error' in data && data.type === ErrorEnum.NOT_FOUND;
};

const isSuccess = (data: ForecastResponse | null): data is ForecastSuccessResponse => {
  return !!data && 'daily' in data;
};

function Weather() {
  const { data, fetching, refetch, reset } = useFetchForecast();
  console.log('weather data', { data });
  return (
    <div className="weather">
      <h2>Current forecast</h2>
      {fetching ? (
        <WeatherLoading />
      ) : isError(data) ? (
        <WeatherError data={data} refetch={refetch} reset={reset} />
      ) : isNotFound(data) ? (
        <WeatherNotFound reset={reset} data={data} />
      ) : isSuccess(data) ? (
        <WeatherSuccess data={data} />
      ) : (
        <WeatherEmpty />
      )}
    </div>
  );
}

export default Weather;

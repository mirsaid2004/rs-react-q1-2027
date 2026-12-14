import useFetchForecast from '@/hooks/useFetchForecast';
import WeatherLoading from './WeatherLoading';
import WeatherNotFound from './WeatherNotFound';
import WeatherError from './WeatherError';
import WeatherSuccess from './WeatherSuccess';
import WeatherEmpty from './WeatherEmpty';
import { isError, isNotFound, isSuccess } from './utils';

function Weather() {
  const { data, fetching, refetch, reset } = useFetchForecast();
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

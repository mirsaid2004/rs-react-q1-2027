// oxlint-disable max-lines-per-function
import { useCallback, useEffect, useState } from 'react';
import useSearchContext from './useSearchContext';
import { apiBase } from '@/helpers/api';
import type { ForecastResponse } from '@/types/api-types';
import { sleep } from '@/helpers/utils';
import { UnitToValue } from '@/helpers/weather-info';

function useFetchForecast() {
  const { search, unit, setValue: setSearchValue } = useSearchContext();
  const [fetching, setFetching] = useState(false);
  const [value, setValue] = useState<ForecastResponse | null>(null);

  const fetchForecast = useCallback(
    async (geocodingController: AbortController, forecastController: AbortController) => {
      setFetching(true);
      await sleep(1000);
      const getGeocoding = await apiBase.getGeocoding(
        {
          name: search,
          count: 1,
          language: 'en',
          format: 'json',
        },
        geocodingController.signal,
      );

      if ('error' in getGeocoding) {
        setValue(getGeocoding);
        setFetching(false);
        return;
      }

      const { latitude, longitude, timezone, name, country_code } = getGeocoding.results[0];
      const getForecast = await apiBase.getForecast(
        {
          latitude,
          longitude,
          temperature_unit: UnitToValue[unit],
          forecast_days: 3,
          daily: ['temperature_2m_max', 'temperature_2m_min', 'weather_code'],
          timezone,
        },
        forecastController.signal,
      );
      setValue({ ...getForecast, name, country_code });
      setFetching(false);
    },
    [search, unit],
  );

  const refetch = async () => {
    const geocodingController = new AbortController();
    const forecastController = new AbortController();
    await fetchForecast(geocodingController, forecastController);
  };

  const reset = () => {
    setSearchValue('search', '');
    setValue(null);
  };

  useEffect(() => {
    if (!search) return;
    const geocodingController = new AbortController();
    const forecastController = new AbortController();

    (async function () {
      await fetchForecast(geocodingController, forecastController);
    })();

    return () => {
      geocodingController.abort();
      forecastController.abort();
    };
  }, [search, fetchForecast]);

  return { fetching, refetch, reset, data: value };
}

export default useFetchForecast;

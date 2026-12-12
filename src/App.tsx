// oxlint-disable max-lines-per-function
// import { fetchWeatherApi } from 'openmeteo';

import { useEffect, useRef, useState } from 'react';
import { apiBase } from './helpers/api';
import type { ForecastResponse, GeocodingResponse } from './types/api-types';
import Header from './widgets/header';
import Weather from './widgets/weather';
import SavedLocations from './widgets/saved-locations';

// const params = {
//   latitude: 52.52,
//   longitude: 13.41,
//   hourly: 'temperature_2m',
//   models: 'dwd_icon_seamless',
//   forecast_days: 7,
// };
// const url = 'https://api.open-meteo.com/v1/forecast';
// const responses = await fetchWeatherApi(url, params);
// console.log({ responses });

// // Process first location. Add a for-loop for multiple locations or weather models
// const response = responses[0];

// // Attributes for timezone and location
// const latitude = response.latitude();
// const longitude = response.longitude();
// const elevation = response.elevation();
// const utcOffsetSeconds = response.utcOffsetSeconds();

// console.log(
//   `\nCoordinates: ${Math.abs(latitude)}°${latitude < 0 ? 'S' : 'N'} ${Math.abs(longitude)}°${longitude < 0 ? 'W' : 'E'}`,
//   `\nElevation: ${elevation}m asl`,
//   `\nTimezone difference to GMT+0: ${utcOffsetSeconds}s`,
// );

// const hourly = response.hourly()!;

// // Note: The order of weather variables in the URL query and the indices below need to match!
// const weatherData = {
//   hourly: {
//     time: Array.from(
//       { length: (Number(hourly.timeEnd()) - Number(hourly.time())) / hourly.interval() },
//       (_, i) => new Date((Number(hourly.time()) + i * hourly.interval() + utcOffsetSeconds) * 1000),
//     ),
//     temperature_2m: hourly.variables(0)!.valuesArray(),
//   },
// };

// // The 'weatherData' object now contains a simple structure, with arrays of datetimes and weather information
// console.log('\nHourly data:\n', weatherData.hourly);

export function App() {
  const controllerRef = useRef<AbortController | undefined>(undefined);
  const [response, setResponse] = useState<GeocodingResponse | ForecastResponse>();

  useEffect(() => {
    controllerRef.current = new AbortController();
    const fetchData = async () => {
      //name=Tashkent&count=1&language=en&format=json
      const req1 = await apiBase.getGeocoding(
        { name: 'Tashkent', count: 1, language: 'en', format: 'json' },
        controllerRef!.current!.signal,
      );

      if ('error' in req1) {
        setResponse(req1);
        return;
      }

      const { latitude, longitude, timezone } = req1.results[0];
      const req2 = await apiBase.getForecast(
        {
          latitude,
          longitude,
          temperature_unit: 'celsius',
          forecast_days: 4,
          daily: ['temperature_2m_max', 'temperature_2m_min', 'weather_code'],
          timezone,
        },
        controllerRef!.current!.signal,
      );

      setResponse(req2);
    };

    fetchData();

    return () => {
      controllerRef!.current!.abort();
    };
  }, []);

  console.log({ response });

  return (
    <main>
      <Header />
      <section className="main__section">
        <Weather />
        <SavedLocations />
      </section>
      {/* <h1>Weather Dashboard — start here</h1>
      <p>
        Open <code>TASK.md</code> for the requirements, then work through them with your AI
        assistant as a coach (see <code>CLAUDE.md</code>). Log every decision in{' '}
        <code>CHANGELOG.md</code>.
      </p>
      <button onClick={() => controllerRef?.current?.abort()}>Abort it now</button> */}
    </main>
  );
}

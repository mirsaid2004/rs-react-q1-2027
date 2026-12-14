import { Badge, Button, Card } from '@/components';
import { SAVED_LOCATIONS_ACTIONS } from '@/context/saved-locations-context';
import { formatRelativeIntl, getWeekDay } from '@/helpers/date-helpers';
import { BookmarkAddIcon } from '@/helpers/icons';
import { getAvgTemp } from '@/helpers/utils';
import { getWeatherInfo } from '@/helpers/weather-info';
import useSavedLocationsContext from '@/hooks/useSavedLocationsContext';
import useSearchContext from '@/hooks/useSearchContext';
import type { ForecastSuccessResponse } from '@/types/api-types';
import type { SvgProps, Units } from '@/types/global-types';
import { useEffect, useMemo, useState } from 'react';

type WeatherSuccessProps = {
  data: ForecastSuccessResponse;
};

type WeatherDaysList = {
  day: string;
  condition: string;
  weatherCode: number;
  minTemp: number;
  maxTemp: number;
  Icon: React.ComponentType<SvgProps>;
}[];

type WeatherBuildResponse = {
  lat: number;
  long: number;
  name: string;
  country_code: string;
  unitObj: {
    symbol: string;
    name: string;
  };
  relativeDate: number;
  days: WeatherDaysList;
};
const buildWeatherResponse = (data: ForecastSuccessResponse, unit: Units): WeatherBuildResponse => {
  return {
    lat: data.latitude,
    long: data.longitude,
    name: data.name,
    country_code: data.country_code,
    unitObj:
      unit === 'metric' ? { symbol: '°C', name: 'Metric' } : { symbol: '°F', name: 'Imperial' },
    relativeDate: Date.now(),
    days: Array.from({ length: data.daily.time.length }).reduce(
      (acc: WeatherDaysList, _, index) => {
        const minTemp = data.daily.temperature_2m_min[index];
        const maxTemp = data.daily.temperature_2m_max[index];
        const date = data.daily.time[index];
        const day = getWeekDay(date);
        const { Icon, condition } = getWeatherInfo(data.daily.weather_code[index]);

        acc.push({
          day,
          weatherCode: data.daily.weather_code[index],
          condition,
          minTemp,
          maxTemp,
          Icon,
        });
        return acc;
      },
      [],
    ),
  };
};

function WeatherSuccess({ data }: WeatherSuccessProps) {
  const { unit } = useSearchContext();

  const { lat, long, unitObj, name, country_code, relativeDate, days } = useMemo(() => {
    return buildWeatherResponse(data, unit);
  }, [data, unit]);

  return (
    <Card className="weather__content weather__content--success" size="big">
      <WeatherSuccessHeader
        lat={lat}
        long={long}
        relativeDate={relativeDate}
        unitObj={unitObj}
        name={name}
        day={days[0]}
        country_code={country_code}
      />
      <WeatherSuccessStatistic day={days[0]} unitObj={unitObj} relativeDate={relativeDate} />
      <WeatherSuccessForecastList list={days} />
    </Card>
  );
}

// oxlint-disable-next-line max-lines-per-function
const WeatherSuccessHeader = ({
  lat,
  long,
  unitObj,
  relativeDate,
  day,
  name,
  country_code,
}: Omit<WeatherBuildResponse, 'days'> & { day: WeatherDaysList[number] }) => {
  const { unit } = useSearchContext();
  const { isAlreadyExist, dispatch } = useSavedLocationsContext();
  const fullName = `${name}, ${country_code}`;
  const exists = isAlreadyExist(fullName);

  const addLocation = () => {
    dispatch({
      type: SAVED_LOCATIONS_ACTIONS.ADD,
      value: {
        latitude: lat,
        longitude: long,
        units: unit,
        name: fullName,
        weather: {
          temp: getAvgTemp(day.maxTemp, day.minTemp),
          code: day.weatherCode,
          fetchedAt: relativeDate,
        },
      },
    });
  };

  return (
    <div className="weather__content--success__header">
      <div className="weather__content--success__header--namings">
        <div className="weather__content--success__header--namings__group">
          <h3 className="weather__content--success__header--namings__group__city-name">
            {name}, {country_code}
          </h3>
          <Badge status="primary">{unitObj.name}</Badge>
        </div>
        <Button
          type="primary"
          size="big"
          className="weather__content--success__header--namings__save-location"
          onClick={addLocation}
          disabled={exists}
        >
          <BookmarkAddIcon /> {exists ? 'Location already saved' : 'Save location'}
        </Button>
      </div>
      <span className="weather__content--success__header--location">
        {lat}, {long}
      </span>
    </div>
  );
};

// oxlint-disable-next-line max-lines-per-function
const WeatherSuccessStatistic = ({
  day,
  unitObj,
  relativeDate,
}: Pick<WeatherBuildResponse, 'relativeDate' | 'unitObj'> & { day: WeatherDaysList[number] }) => {
  const [lastUpdated, setLastUpdated] = useState('');
  const avgTemp = getAvgTemp(day.maxTemp, day.minTemp);

  useEffect(() => {
    const focusAction = () => {
      if (document.visibilityState !== 'visible') return;
      const lastUpdate = formatRelativeIntl(relativeDate, Date.now());
      setLastUpdated(lastUpdate);
    };

    document.addEventListener('visibilitychange', focusAction);

    return () => {
      document.removeEventListener('visibilitychange', focusAction);
    };
  }, [relativeDate]);

  return (
    <div className="weather__content--success__todays-statistic">
      <Card
        className="weather__content--success__todays-statistic--icon"
        size="small"
        bgColor="secondary"
      >
        <day.Icon />
      </Card>
      <div className="weather__content--success__todays-statistic__main">
        <h3 className="weather__content--success__todays-statistic__main--temp">
          {avgTemp}
          {unitObj['symbol']}
        </h3>
        <span className="weather__content--success__todays-statistic__main--wording">
          {day.condition}
        </span>
      </div>
      <div className="weather__content--success__todays-statistic__secondary">
        <div className="weather__content--success__todays-statistic__secondary__last-update">
          Updated {lastUpdated || 'just now'}
        </div>
        <div className="weather__content--success__todays-statistic__secondary__max-min-temp">
          H {day.maxTemp}
          {unitObj.symbol} · L {day.minTemp}
          {unitObj.symbol}
        </div>
      </div>
    </div>
  );
};

const WeatherSuccessForecastList = ({ list }: { list: WeatherDaysList }) => {
  return (
    <div className="weather__content--success__forecast">
      <span className="weather__content--success__forecast__title">Basic 3-day outlook</span>
      <div className="weather__content--success__forecast__list">
        {list.map((forecast, i) => (
          <Card
            key={i}
            bgColor="secondary"
            className="weather__content--success__forecast__list__day"
          >
            <span className="weather__content--success__forecast__list__day--name">
              {forecast.day}
            </span>
            <div className="weather__content--success__forecast__list__day__temp">
              <forecast.Icon className="weather__content--success__forecast__list__day__temp--icon" />
              <span className="weather__content--success__forecast__list__day__temp--value">{`${forecast.maxTemp}° / ${forecast.minTemp}°`}</span>
            </div>
            <span className="weather__content--success__forecast__list__day--condition">
              {forecast.condition}
            </span>
          </Card>
        ))}
      </div>
    </div>
  );
};

export default WeatherSuccess;

import { Badge, Button, Card } from '@/components';
import { BookmarkAddIcon } from '@/helpers/icons';
import { getWeatherInfo } from '@/helpers/weather-info';
import useSearchContext from '@/hooks/useSearchContext';
import type { ForecastSuccessResponse, Unit } from '@/types/api-types';
import type { SvgProps } from '@/types/global-types';
import { useEffect, useMemo, useState } from 'react';

export function formatRelativeIntl(
  targetMs: number,
  nowMs: number = Date.now(),
  locale?: string,
): string {
  const diffSec = Math.round((targetMs - nowMs) / 1000);
  if (Math.abs(diffSec) < 30) return 'just now';

  const rtf = new Intl.RelativeTimeFormat(locale, { numeric: 'auto', style: 'narrow' });

  const minute = 60;
  const hour = minute * 60;
  const day = hour * 24;
  const week = day * 7;
  const month = day * 30;
  const year = day * 365;

  if (Math.abs(diffSec) < hour) {
    return rtf.format(Math.trunc(diffSec / minute), 'minute');
  }
  if (Math.abs(diffSec) < day) {
    return rtf.format(Math.trunc(diffSec / hour), 'hour');
  }
  if (Math.abs(diffSec) < week) {
    return rtf.format(Math.trunc(diffSec / day), 'day');
  }
  if (Math.abs(diffSec) < month) {
    return rtf.format(Math.trunc(diffSec / week), 'week');
  }
  if (Math.abs(diffSec) < year) {
    return rtf.format(Math.trunc(diffSec / month), 'month');
  }

  return rtf.format(Math.trunc(diffSec / year), 'year');
}

function getWeekDay(date: string) {
  const listWeekNames = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

  let checkDate = new Date();
  const givenDay = new Date(date).getDay();
  let today = checkDate.getDay();
  const isToday = givenDay === today;

  checkDate.setDate(checkDate.getDate() + 1);
  today = checkDate.getDay();

  const isTomorrow = givenDay === today;

  return isToday ? 'Today' : isTomorrow ? 'Tomorrow' : listWeekNames[givenDay];
}

// {
//     "data": {
//         "latitude": 41.300526,
//         "longitude": 69.21091,
//         "generationtime_ms": 0.1590251922607422,
//         "utc_offset_seconds": 18000,
//         "timezone": "Asia/Tashkent",
//         "timezone_abbreviation": "GMT+5",
//         "elevation": 426,
//         "daily_units": {
//             "time": "iso8601",
//             "temperature_2m_max": "°C",
//             "temperature_2m_min": "°C",
//             "weather_code": "wmo code"
//         },
//         "daily": {
//             "time": [
//                 "2026-12-13",
//                 "2026-12-14",
//                 "2026-12-15",
//                 "2026-12-16"
//             ],
//             "temperature_2m_max": [
//                 3.7,
//                 5.3,
//                 3.9,
//                 0.8
//             ],
//             "temperature_2m_min": [
//                 -3.9,
//                 -4.2,
//                 -4,
//                 -5.4
//             ],
//             "weather_code": [
//                 85,
//                 0,
//                 2,
//                 0
//             ]
//         }
//     }
// }
type WeatherSuccessProps = {
  data: ForecastSuccessResponse;
};

type WeatherDaysList = {
  day: string;
  condition: string;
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
const buildWeatherResponse = (data: ForecastSuccessResponse, unit: Unit): WeatherBuildResponse => {
  return {
    lat: data.latitude,
    long: data.longitude,
    name: data.name,
    country_code: data.country_code,
    unitObj:
      unit === 'celsius' ? { symbol: '°C', name: 'Metric' } : { symbol: '°F', name: 'Imperial' },
    relativeDate: Date.now(),
    days: Array.from({ length: data.daily.time.length }).reduce(
      (acc: WeatherDaysList, _, index) => {
        const minTemp = data.daily.temperature_2m_min[index];
        const maxTemp = data.daily.temperature_2m_max[index];
        const date = data.daily.time[index];
        const day = getWeekDay(date);
        const { Icon, condition } = getWeatherInfo(data.daily.weather_code[index]);

        acc.push({ day, condition, minTemp, maxTemp, Icon });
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
    <Card className="weather__content weather__content--success--success" size="big">
      <WeatherSuccessHeader
        lat={lat}
        long={long}
        unitObj={unitObj}
        name={name}
        country_code={country_code}
      />
      <WeatherSuccessStatistic day={days[0]} unitObj={unitObj} relativeDate={relativeDate} />
      <WeatherSuccessForecastList list={days} />
    </Card>
  );
}

const WeatherSuccessHeader = ({
  lat,
  long,
  unitObj,
  name,
  country_code,
}: Omit<WeatherBuildResponse, 'days' | 'relativeDate'>) => {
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
        >
          <BookmarkAddIcon /> Save location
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
  const avgTemp = Math.floor(Math.round((day.maxTemp + day.minTemp) / 2));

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
          Updated {lastUpdated}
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

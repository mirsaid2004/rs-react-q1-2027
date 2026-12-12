// oxlint-disable max-lines-per-function
import { Badge, Button, Card } from '@/components';
import { BookmarkAddIcon, CloudSunIcon, RainIcon, SunIcon } from '@/helpers/icons';

const BASIC_FORECAST_LIST = [
  { date: 'Today', max: 65, min: 49, condition: 'Partly cloudy', icon: CloudSunIcon },
  { date: 'Tomorrow', max: 58, min: 46, condition: 'Light rain', icon: RainIcon },
  { date: 'Thu', max: 67, min: 50, condition: 'Clear sky', icon: SunIcon },
];
function Weather() {
  return (
    <div className="weather">
      <h2>Current forecast</h2>
      <Card className="weather__content" size="big">
        <div className="weather__content__header">
          <div className="weather__content__header--namings">
            <div className="weather__content__header--namings__group">
              <h3 className="weather__content__header--namings__group__city-name">Tashkent, Uz</h3>
              <Badge status="primary">Imperial</Badge>
            </div>
            <Button
              type="primary"
              size="big"
              className="weather__content__header--namings__save-location"
            >
              <BookmarkAddIcon /> Save location
            </Button>
          </div>
          <span className="weather__content__header--location">45.52, -122.68</span>
        </div>
        <div className="weather__content__todays-statistic">
          <Card
            className="weather__content__todays-statistic--icon"
            size="small"
            bgColor="secondary"
          >
            <CloudSunIcon />
          </Card>
          <div className="weather__content__todays-statistic__main">
            <h3 className="weather__content__todays-statistic__main--temp">62°F</h3>
            <span className="weather__content__todays-statistic__main--wording">Partly cloudy</span>
          </div>
          <div className="weather__content__todays-statistic__secondary">
            <div className="weather__content__todays-statistic__secondary__last-update">
              Updated 1h ago
            </div>
            <div className="weather__content__todays-statistic__secondary__max-min-temp">
              H 65°F · L 49°F
            </div>
          </div>
        </div>
        <div className="weather__content__forecast">
          <span className="weather__content__forecast__title">Basic 3-day outlook</span>
          <div className="weather__content__forecast__list">
            {BASIC_FORECAST_LIST.map((forecast, i) => (
              <Card key={i} bgColor="secondary" className="weather__content__forecast__list__day">
                <span className="weather__content__forecast__list__day--name">{forecast.date}</span>
                <div className="weather__content__forecast__list__day__temp">
                  <forecast.icon className="weather__content__forecast__list__day__temp--icon" />
                  <span className="weather__content__forecast__list__day__temp--value">{`${forecast.max}° / ${forecast.min}°`}</span>
                </div>
                <span className="weather__content__forecast__list__day--condition">
                  {forecast.condition}
                </span>
              </Card>
            ))}
          </div>
        </div>
      </Card>
    </div>
  );
}

export default Weather;

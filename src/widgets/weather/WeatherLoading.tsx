import { Card, Skeleton } from '@/components';

function WeatherLoading() {
  return (
    <Card className="weather__content weather__content--loading" size="big">
      <div className="weather__content--loading__header">
        <div className="weather__content--loading__header--namings">
          <Skeleton style={{ height: 39, width: 277 }} />
          <Skeleton style={{ height: 36, width: 164 }} />
        </div>
        <Skeleton style={{ marginTop: 5, height: 21, width: 120 }} />
      </div>
      <div className="weather__content--loading__todays-statistic">
        <Skeleton style={{ height: 65, width: 65 }} />

        <div className="weather__content--loading__todays-statistic__main">
          <Skeleton style={{ height: 65, width: 200 }} />
          <Skeleton style={{ marginTop: 5, height: 20, width: 96 }} />
        </div>
        <div className="weather__content--loading__todays-statistic__secondary">
          <Skeleton style={{ height: 18, width: 120, marginLeft: 'auto' }} />
          <Skeleton style={{ marginTop: 5, height: 21, width: 138 }} />
        </div>
      </div>
      <div className="weather__content--loading__forecast">
        <Skeleton style={{ height: 18, width: 125 }} />
        <div className="weather__content--loading__forecast__list">
          {Array.from({ length: 3 })
            .fill(Number)
            .map((_, i) => (
              <Skeleton key={i} style={{ height: 105, maxWidth: 300, flex: 1 }} />
            ))}
        </div>
      </div>
    </Card>
  );
}

export default WeatherLoading;

import { Badge, Button, Card } from '@/components';
import { CloseIcon, ReloadIcon } from '@/helpers/icons';

const SAVED_LOCATIONS = [
  {
    name: 'Toshkent',
    unit: 'Metric',
    temp: 18,
    condition: 'Clear sky',
    date: '3m',
  },
  {
    name: 'Samarqand',
    unit: 'Imperial',
    temp: 28,
    condition: 'Clear sky',
    date: '8m',
  },
  {
    name: 'Xorazm',
    unit: 'Metric',
    temp: 18,
    condition: 'Clear sky',
    date: '3m',
    status: 'error',
    error: 'Open-Meteo timeout',
  },
];

function SavedLocations() {
  return (
    <div className="saved-locations">
      <div className="saved-locations__header">
        <div className="saved-locations__header--title">
          <h2>Saved Locations</h2>
          <Badge status="primary" className="saved-locations__header--title__badge">
            3
          </Badge>
        </div>

        <span className="saved-locations__header--description">Per-item unit & status</span>
      </div>
      <div className="saved-locations__list">
        {SAVED_LOCATIONS.map((loc, i) => (
          <Card key={i} bgColor="primary" className="saved-locations__list__location">
            <div className="saved-locations__list__location__info">
              <div className="saved-locations__list__location__info__namings">
                <div className="saved-locations__list__location__info__namings--top">
                  <h3>{loc.name}</h3> <Badge status="secondary">{loc.unit}</Badge>
                </div>
                <div className="saved-locations__list__location__info__namings--bottom">
                  {loc.temp} · Updated {loc.date} ago
                </div>
              </div>
              <h3>{`${loc.temp}°C`}</h3>
            </div>
            <Button type="secondary" borderRadius="full">
              <ReloadIcon />
            </Button>
            <Button type="secondary" borderRadius="full">
              <CloseIcon />
            </Button>
          </Card>
        ))}
      </div>
    </div>
  );
}

export default SavedLocations;

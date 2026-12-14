import { Badge, Button, Card } from '@/components';
import { SAVED_LOCATIONS_ACTIONS } from '@/context/saved-locations-context';
import { formatRelativeIntl } from '@/helpers/date-helpers';
import { CloseIcon, ReloadIcon } from '@/helpers/icons';
import { getWeatherInfo } from '@/helpers/weather-info';
import useSavedLocationsContext from '@/hooks/useSavedLocationsContext';
import type { SavedLocation } from '@/types/global-types';
import SavedLocationLoading from './SavedLocationLoading';

function SavedLocationsSuccess() {
  const { savedLocations } = useSavedLocationsContext();

  return (
    <div className="saved-locations__list--success">
      {savedLocations.map((loc) => {
        return loc.status === 'loading' ? (
          <SavedLocationLoading key={loc.id} />
        ) : (
          <SavedLocationComponent key={loc.id} loc={loc} />
        );
      })}
    </div>
  );
}

const SavedLocationComponent = ({ loc }: { loc: SavedLocation }) => {
  const { reloadSavedLocation, dispatch } = useSavedLocationsContext();

  const weatherInfo = loc.weather ? getWeatherInfo(loc.weather?.code) : undefined;
  const relativeDate = loc.weather ? formatRelativeIntl(loc.weather?.fetchedAt) : undefined;
  const deleteLocation = () => {
    dispatch({ type: SAVED_LOCATIONS_ACTIONS['REMOVE'], value: loc.id });
  };

  const reloadLocation = () => {
    reloadSavedLocation(loc.id);
  };

  return (
    <Card key={loc.id} bgColor="primary" className="saved-locations__list--success__location">
      <div className="saved-locations__list--success__location__info">
        <div className="saved-locations__list--success__location__info__namings">
          <div className="saved-locations__list--success__location__info__namings--top">
            <h3>{loc.name}</h3> <Badge status="secondary">{loc.units}</Badge>
          </div>
          {loc.status === 'error' && loc.error ? (
            <Badge status="error">{loc.error}</Badge>
          ) : (
            <div className="saved-locations__list--success__location__info__namings--bottom">
              {weatherInfo?.condition || '-'} · Updated {relativeDate || 'not found'}
            </div>
          )}
        </div>
        <h3>{loc.weather ? `${loc.weather.temp}°${loc.units === 'imperial' ? 'F' : 'C'}` : '-'}</h3>
      </div>
      <Button type="secondary" borderRadius="full" onClick={reloadLocation}>
        <ReloadIcon />
      </Button>
      <Button type="secondary" borderRadius="full" onClick={deleteLocation}>
        <CloseIcon />
      </Button>
    </Card>
  );
};
export default SavedLocationsSuccess;

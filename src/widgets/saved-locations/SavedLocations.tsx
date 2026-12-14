import { Badge } from '@/components';
import useSavedLocationsContext from '@/hooks/useSavedLocationsContext';
import SavedLocationsEmpty from './SavedLocationsEmpty';
import SavedLocationsSuccess from './SavedLocationsSuccess';

function SavedLocations() {
  const { savedLocations } = useSavedLocationsContext();

  return (
    <div className="saved-locations">
      <div className="saved-locations__header">
        <div className="saved-locations__header--title">
          <h2>Saved Locations</h2>
          <Badge status="primary" className="saved-locations__header--title__badge">
            {savedLocations.length}
          </Badge>
        </div>

        <span className="saved-locations__header--description">Per-item unit & status</span>
      </div>
      {savedLocations.length === 0 ? <SavedLocationsEmpty /> : <SavedLocationsSuccess />}
    </div>
  );
}

export default SavedLocations;

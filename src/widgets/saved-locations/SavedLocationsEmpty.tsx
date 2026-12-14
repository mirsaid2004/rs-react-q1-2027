import { Badge, Card } from '@/components';
import { BookmarksIcon } from '@/helpers/icons';

function SavedLocationsEmpty() {
  return (
    <Card bgColor="secondary" className="saved-locations__list--empty">
      <Badge status="secondary" className="saved-locations__list--empty__badge--icon">
        <BookmarksIcon />
      </Badge>

      <h3>No saved locations yet</h3>
      <p>
        Search for a city and click Save location to track its forecast and unit preference here.
      </p>
    </Card>
  );
}

export default SavedLocationsEmpty;

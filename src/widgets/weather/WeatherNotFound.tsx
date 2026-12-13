import { Badge, Button, Card } from '@/components';
import { CloseIcon, NoLocationIcon } from '@/helpers/icons';
import useSearchContext from '@/hooks/useSearchContext';
import type { ErrorResponse } from '@/types/api-types';

type WeatherNotFoundProps = {
  data: ErrorResponse;
  reset: () => void;
};

function WeatherNotFound({ data, reset }: WeatherNotFoundProps) {
  const { search, setValue } = useSearchContext();

  const fetchSampleLocation = () => {
    setValue('search', 'Tashkent');
  };

  return (
    <Card className="weather__content weather__content--not-found" size="big">
      <Badge status="secondary" className="weather__content--not-found__badge--icon">
        <NoLocationIcon />
      </Badge>

      <h3>{String(data.reason)}</h3>
      <p>
        We couldn't find any MDEV-Weather geocoding results for “{search}”. Check the city spelling
        or try another location.
      </p>
      <div className="weather__content--not-found__action">
        <Button className="weather__content--not-found__action--primary" size="big" onClick={reset}>
          <CloseIcon /> Clear search
        </Button>
        <Button
          className="weather__content--not-found__action--secondary"
          type="secondary"
          size="big"
          onClick={fetchSampleLocation}
        >
          Try Tashkent
        </Button>
      </div>
    </Card>
  );
}

export default WeatherNotFound;

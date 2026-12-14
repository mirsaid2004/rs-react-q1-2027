import { Badge, Button, Card } from '@/components';
import { NoCloudIcon, ReloadIcon } from '@/helpers/icons';
import useSearchContext from '@/hooks/useSearchContext';
import type { ErrorResponse } from '@/types/api-types';

type WeatherErrorProps = {
  data: ErrorResponse;
  refetch: () => void;
  reset: () => void;
};
function WeatherError({ data, refetch, reset }: WeatherErrorProps) {
  const { search } = useSearchContext();

  return (
    <Card className="weather__content weather__content--error" size="big">
      <Badge status="error" className="weather__content--error__badge--icon">
        <NoCloudIcon />
      </Badge>
      <Badge status="error" className="weather__content--error__badge--name">
        {String(data.reason)}
      </Badge>

      <h3>Could not load forecast</h3>
      <p>
        MDEV-Weather returned an error response while fetching weather for “{search}”. Your saved
        locations remain available on the right.
      </p>
      <div className="weather__content--error__action">
        <Button className="weather__content--error__action--primary" size="big" onClick={refetch}>
          <ReloadIcon /> Try Again
        </Button>
        <Button
          className="weather__content--error__action--secondary"
          type="secondary"
          size="big"
          onClick={reset}
        >
          Reset Query
        </Button>
      </div>
    </Card>
  );
}

export default WeatherError;

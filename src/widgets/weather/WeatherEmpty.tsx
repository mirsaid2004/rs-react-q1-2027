import { Badge, Button, Card } from '@/components';
import { CloudSunIcon } from '@/helpers/icons';
import useSearchContext from '@/hooks/useSearchContext';

function WeatherEmpty() {
  const { setValue } = useSearchContext();

  const fetchSampleLocation = () => {
    setValue('search', 'Tashkent');
  };

  return (
    <Card className="weather__content weather__content--empty" size="big">
      <Badge status="secondary" className="weather__content--empty__badge--icon">
        <CloudSunIcon />
      </Badge>

      <h3>Search location to get forecast</h3>
      <p>
        MDEV-Weather is global weather forecasting platform. You can search with city and country
        names. While searching please draw your attention to spelling
      </p>
      <div className="weather__content--empty__action">
        <Button
          className="weather__content--empty__action--secondary"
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

export default WeatherEmpty;

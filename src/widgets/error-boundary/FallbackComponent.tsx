import { Badge, Button, Card } from '@/components';
import { ExclamationIcon, ReloadIcon } from '@/helpers/icons';
import type { ErrorBoundaryState } from './type';

function FallbackComponent({ error, errorInfo }: ErrorBoundaryState) {
  return (
    <section className="fallback">
      <Card bgColor="primary" size="big" className="fallback__card">
        <Badge status="error" className="fallback__card__badge--icon">
          <ExclamationIcon />
        </Badge>
        <Badge status="error" className="fallback__card__badge--name">
          {String(error)}
        </Badge>

        <h3>Something went wrong</h3>
        <p>
          MDEV Weather hit an unexpected error while rendering the forecast view. Your saved
          locations are preserved and you can safely reload.
        </p>

        <details>{errorInfo?.componentStack}</details>

        <Button size="big" onClick={() => location.reload()}>
          <ReloadIcon /> Try Again
        </Button>
      </Card>
    </section>
  );
}

export default FallbackComponent;

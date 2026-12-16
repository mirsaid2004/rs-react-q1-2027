import { ExclamationIcon, ReloadIcon } from '@/assets/iconts';
import Badge from './Badge';
import Card from './Card';
import { isRouteErrorResponse, useRouteError } from 'react-router';
import Button from './Button';

function ErrorBoundary() {
  const error = useRouteError();
  const errorMessage = isRouteErrorResponse(error)
    ? `${error.status} ${error.statusText}`
    : error instanceof Error
      ? error.message
      : 'Unknown Error';

  return (
    <section className="fallback">
      <Card bgColor="primary" size="big" className="fallback__card">
        <Badge status="error" className="fallback__card__badge--icon">
          <ExclamationIcon />
        </Badge>
        <Badge status="error" className="fallback__card__badge--name">
          {errorMessage}
        </Badge>

        <h3>Something went wrong</h3>
        <p>
          MDEV Weather hit an unexpected error while rendering the forecast view. Your saved
          locations are preserved and you can safely reload.
        </p>

        <Button size="big" onClick={() => location.reload()}>
          <ReloadIcon /> Try Again
        </Button>
      </Card>
    </section>
  );
}

export default ErrorBoundary;

import { ExclamationIcon } from '@/assets/iconts';
import Badge from '@/components/Badge';
import Card from '@/components/Card';
import { paths } from '@/helper/route-paths';
import { Link } from 'react-router';

function NotFound() {
  return (
    <Card bgColor="primary" size="big" className="not-found__card">
      <Badge status="error" className="not-found__card__badge--icon">
        <ExclamationIcon />
      </Badge>
      <Badge status="error" className="not-found__card__badge--name">
        404 Not Found
      </Badge>

      <h3>Page not found</h3>
      <p>
        The URL you visited doesn't match any page in Character Catalog. Return to the character
        list to keep browsing.{' '}
      </p>

      <Link to={paths.main}>← Back to main page</Link>
    </Card>
  );
}

export default NotFound;

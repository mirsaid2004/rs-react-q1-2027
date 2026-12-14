import { Card, Skeleton } from '@/components';

function SavedLocationLoading() {
  return (
    <Card bgColor="primary" className="saved-locations__list--loading__location">
      <div className="saved-locations__list--loading__location__info">
        <div className="saved-locations__list--loading__location__info__namings">
          <div className="saved-locations__list--loading__location__info__namings--top">
            <Skeleton style={{ width: 114, height: 23 }} />{' '}
            <Skeleton style={{ width: 67, height: 20 }} />
          </div>
          <div className="saved-locations__list--loading__location__info__namings--bottom">
            <Skeleton style={{ width: 192, height: 18 }} />
          </div>
        </div>
        <Skeleton style={{ width: 26, height: 23 }} />
      </div>
      <Skeleton style={{ height: 42, width: 42 }} />
      <Skeleton style={{ height: 42, width: 42 }} />
    </Card>
  );
}

export default SavedLocationLoading;

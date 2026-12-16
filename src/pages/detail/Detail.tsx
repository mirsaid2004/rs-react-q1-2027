import type {
  CharacterDetailResponse,
  CharacterDetailSuccessResponse,
  ErrorResponse,
} from '@/types/api-types';
import useDetail from './useDetail';
import Card from '@/components/Card';
import Badge from '@/components/Badge';
import { CloseIcon } from '@/assets/iconts';
import { Link, useLocation } from 'react-router';
import { paths } from '@/helper/route-paths';
import Image from '@/components/Image';
import { getLiveStatus } from '@/helper/utils';
import { useMemo } from 'react';

const isEmpty = (data: CharacterDetailResponse | null) => {
  return !data;
};

const isError = (data: CharacterDetailResponse): data is ErrorResponse => {
  return !!data && 'error' in data;
};

function Detail() {
  const location = useLocation();
  const { data, fetching } = useDetail();

  return (
    <Card size="big" className="detail">
      <div className="detail__header">
        <div className="detail__header__title-wrapper">
          <span>Detail Outlet</span>
          {data && 'id' in data ? <Badge status="secondary">{data.id}</Badge> : null}
        </div>

        <Link
          to={{ pathname: paths.characters, search: location.search }}
          className="detail__header__close"
        >
          <CloseIcon />
        </Link>
      </div>
      {fetching ? (
        <LoadingDetail />
      ) : isEmpty(data) ? (
        <EmptyDetail />
      ) : isError(data) ? (
        <ErrorDetail data={data} />
      ) : (
        <SuccessDetail data={data} />
      )}
    </Card>
  );
}

const EmptyDetail = () => {
  return <div className="detail--empty">Empty</div>;
};

const LoadingDetail = () => {
  return <div className="detail--loading">Loading</div>;
};

const ErrorDetail = ({ data }: { data: ErrorResponse }) => {
  console.log({ data });
  return <div className="detail--error">Error</div>;
};

const SuccessDetail = ({ data }: { data: CharacterDetailSuccessResponse }) => {
  const catalogs = useMemo(() => {
    const list = [
      { title: 'Gender', value: data.gender },
      { title: 'Episodes', value: data.episode.length },
      { title: 'Origin', value: data.origin.name },
      { title: 'Last location', value: data.location.name },
    ];
    return list;
  }, [data]);

  return (
    <div className="detail--success">
      <div className="detail--success__sub-header">
        <Image alt={data.name} src={data.image} />
        <div className="detail--success__sub-header__namings">
          <h3>{data.name}</h3>
          <div className="characters__content__list--success__card__details__inline">
            <Badge status={getLiveStatus(data.status)}>{data.status}</Badge>
            <span>{data.species}</span>
          </div>
        </div>
      </div>
      <div className="detail--success__catalogs">
        {catalogs.map((catalog) => (
          <Card
            key={catalog.title}
            bgColor="secondary"
            className="detail--success__catalogs__catalog"
          >
            <span>{catalog.title}</span>
            <span>{catalog.value}</span>
          </Card>
        ))}
      </div>
    </div>
  );
};

export default Detail;

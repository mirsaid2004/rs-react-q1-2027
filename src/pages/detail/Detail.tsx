import type {
  CharacterDetailResponse,
  CharacterDetailSuccessResponse,
  ErrorResponse,
} from '@/types/api-types';
import useDetail from './useDetail';
import Card from '@/components/Card';
import Badge from '@/components/Badge';
import { CloseIcon, NoCloudIcon } from '@/assets/iconts';
import { Link, useLocation, useNavigate } from 'react-router';
import { paths } from '@/helper/route-paths';
import Image from '@/components/Image';
import { formatMonthYear, getLiveStatus } from '@/helper/utils';
import { useMemo } from 'react';
import Skeleton from '@/components/Skeleton';
import Button from '@/components/Button';

const isEmpty = (data: CharacterDetailResponse | null) => {
  return !data;
};

const isError = (data: CharacterDetailResponse): data is ErrorResponse => {
  return !!data && 'error' in data;
};

function Detail() {
  const navigate = useNavigate();
  const location = useLocation();
  const { data, fetching } = useDetail();

  // NOTE: This is inteded shared functional navigation
  const handleNavigate = () => {
    navigate({
      pathname: paths.characters,
      search: location.search,
    });
  };

  return (
    <Card size="big" className="detail">
      <div className="detail__header">
        <div className="detail__header__title-wrapper">
          <span>Detail Outlet</span>

          {fetching ? (
            <Skeleton style={{ width: 33, height: 20 }} />
          ) : data && 'id' in data ? (
            <Badge status="secondary">{data.id}</Badge>
          ) : null}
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
        <EmptyDetail navigate={handleNavigate} />
      ) : isError(data) ? (
        <ErrorDetail data={data} navigate={handleNavigate} />
      ) : (
        <SuccessDetail data={data} />
      )}
    </Card>
  );
}

const EmptyDetail = ({ navigate }: { navigate: () => void }) => {
  return (
    <div className="detail--empty">
      <Badge status="secondary" className="detail--empty__badge--icon">
        <NoCloudIcon />
      </Badge>

      <h3>Character Detail page is empty</h3>
      <p>
        Plz click for an character, and it loads the character detail page. If something wrong with
        loading data, plz check your network
      </p>

      <div className="detail--empty__action">
        <Button
          className="detail--empty__action--secondary"
          type="secondary"
          size="big"
          onClick={navigate}
        >
          Close Detail page
        </Button>
      </div>
    </div>
  );
};

const LoadingDetail = () => {
  return (
    <div className="detail--loading">
      <div className="detail--success__sub-header">
        <Skeleton
          style={{
            height: 120,
            width: 120,
          }}
        />
        <div className="detail--success__sub-header__namings">
          <Skeleton style={{ width: 180, height: 30 }} />
          <div className="characters__content__list--success__card__details__inline">
            <Skeleton style={{ width: 59, height: 20 }} />
            <Skeleton style={{ width: 54, height: 20 }} />
          </div>
        </div>
      </div>
      <div className="detail--success__catalogs">
        {Array.from({ length: 4 })?.map((_, i) => (
          <Skeleton
            key={i}
            style={{
              height: 78,
              flex: 1,
            }}
          />
        ))}
      </div>
      <div className="detail--success__footer">
        <Skeleton style={{ width: 155, height: 24 }} />
        <span>API v1 · /character</span>
      </div>
    </div>
  );
};

const ErrorDetail = ({ data, navigate }: { data: ErrorResponse; navigate: () => void }) => {
  return (
    <div className="detail--error">
      <Badge status="error" className="detail--error__badge--icon">
        <NoCloudIcon />
      </Badge>
      <Badge status="error" className="detail--error__badge--name">
        {String(data.message)}
      </Badge>

      <h3>Could not Character</h3>
      <p>
        MDEV-Character-Catalog returned an error response while fetching the character detail api.
      </p>
      <div className="detail--error__action">
        <Button
          className="detail--error__action--secondary"
          type="secondary"
          size="big"
          onClick={navigate}
        >
          <CloseIcon /> Close Detail page
        </Button>
      </div>
    </div>
  );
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
      <div className="detail--success__footer">
        <span>Created {formatMonthYear(data.created)}</span>
        <span>API v1 · /character</span>
      </div>
    </div>
  );
};

export default Detail;

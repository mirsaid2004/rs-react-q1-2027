import { NoCloudIcon } from '@/assets/iconts';
import Badge from '@/components/Badge';
import Card from '@/components/Card';
import Image from '@/components/Image';
import Skeleton from '@/components/Skeleton';
import { paths } from '@/helper/route-paths';
import { getLiveStatus } from '@/helper/utils';
import {
  type CharactersResponse,
  type CharactersSuccessResponse,
  type ErrorResponse,
} from '@/types/api-types';
import { NavLink, useLocation } from 'react-router';
import CharactersPagination from './CharactersPagination';

type CharactersListProps = {
  fetching: boolean;
  data: CharactersResponse | null;
};

const isEmpty = (data: CharactersListProps['data']) => {
  return !data;
};

const isError = (data: CharactersResponse) => {
  return 'error' in data;
};

function CharactersList({ fetching, data }: CharactersListProps) {
  return (
    <div className="characters__content__list">
      {fetching ? (
        <LoadingCharactersList />
      ) : isEmpty(data) ? (
        <EmptyCharactersList />
      ) : isError(data) ? (
        <ErrorCharactersList data={data} />
      ) : (
        <SuccessCharactersList data={data} />
      )}
    </div>
  );
}

const EmptyCharactersList = () => {
  return (
    <Card bgColor="primary" className="characters__content__list--empty">
      <Badge status="secondary" className="detail--empty__badge--icon">
        <NoCloudIcon />
      </Badge>

      <h3>Character Detail page is empty</h3>
      <p>
        Plz click for an character, and it loads the character detail page. If something wrong with
        loading data, plz check your network
      </p>
    </Card>
  );
};

const LoadingCharactersList = () => {
  return (
    <div className="characters__content__list--loading">
      {Array.from({ length: 20 }).map((_, i) => (
        <Card key={i} bgColor="primary" className="characters__content__list--success__card">
          <Skeleton
            style={{
              height: 60,
              width: 60,
            }}
          />
          <div className="characters__content__list--success__card__details">
            <Skeleton style={{ width: 122, height: 22 }} />
            <div className="characters__content__list--success__card__details__inline">
              <Skeleton style={{ width: 58, height: 20 }} />
              <Skeleton style={{ width: 54, height: 20 }} />
            </div>
          </div>
        </Card>
      ))}
    </div>
  );
};

const SuccessCharactersList = ({ data }: { data: CharactersSuccessResponse }) => {
  const location = useLocation();
  return (
    <>
      <div className="characters__content__list--success">
        {data.results.map((elem) => (
          <NavLink
            key={elem.id}
            to={{ pathname: paths.getCharacterDetail(String(elem.id)), search: location.search }}
            className={({ isActive }) =>
              isActive ? 'characters__content__list--success--active' : ''
            }
          >
            <Card bgColor="primary" className="characters__content__list--success__card">
              <Image alt={elem.name} src={elem.image} />
              <div className="characters__content__list--success__card__details">
                <h3>{elem.name}</h3>
                <div className="characters__content__list--success__card__details__inline">
                  <Badge status={getLiveStatus(elem.status)}>{elem.status}</Badge>
                  <span>{elem.species}</span>
                </div>
              </div>
            </Card>
          </NavLink>
        ))}
      </div>

      <CharactersPagination data={data} />
    </>
  );
};

const ErrorCharactersList = ({ data }: { data: ErrorResponse }) => {
  return (
    <Card size="big" className="characters__content__list--error">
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
    </Card>
  );
};

export default CharactersList;

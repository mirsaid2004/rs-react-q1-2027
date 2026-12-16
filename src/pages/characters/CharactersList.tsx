import Badge from '@/components/Badge';
import Card from '@/components/Card';
import Image from '@/components/Image';
import { paths } from '@/helper/route-paths';
import {
  CharacterStatus,
  type CharactersResponse,
  type CharactersSuccessResponse,
  type CharacterStatusType,
  type ErrorResponse,
} from '@/types/api-types';
import { Link, useLocation } from 'react-router';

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
  console.log({ data });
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
  return <div className="characters__content__list--empty">Empty</div>;
};

const LoadingCharactersList = () => {
  return <div className="characters__content__list--loading">Loading</div>;
};

const getLiveStatus = (value: CharacterStatusType): 'error' | 'primary' | 'secondary' => {
  switch (value) {
    case CharacterStatus.Alive:
      return 'primary';
    case CharacterStatus.Dead:
      return 'secondary';
    case CharacterStatus.unknown:
      return 'secondary';
  }
};

const SuccessCharactersList = ({ data }: { data: CharactersSuccessResponse }) => {
  const location = useLocation();
  return (
    <div className="characters__content__list--success">
      {data.results.map((elem) => (
        <Link
          key={elem.id}
          to={{ pathname: paths.getCharacterDetail(String(elem.id)), search: location.search }}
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
        </Link>
      ))}
    </div>
  );
};

const ErrorCharactersList = (_props: { data: ErrorResponse }) => {
  return <div className="characters__content__list--error">Error</div>;
};

export default CharactersList;

import Button from '@/components/Button';
import Card from '@/components/Card';
import type { CharactersSuccessResponse } from '@/types/api-types';
import { useSearchParams } from 'react-router';

type CharactersPaginationProps = {
  data: CharactersSuccessResponse;
};
function CharactersPagination({ data }: CharactersPaginationProps) {
  const [searchParams, setSearchParams] = useSearchParams();
  const page = Number(searchParams.get('page') || 1);

  const handlePrevious = () => {
    setSearchParams((pre) => {
      pre.set('page', String(page - 1));
      return pre;
    });
  };

  const handleNext = () => {
    setSearchParams((pre) => {
      pre.set('page', String(page + 1));
      return pre;
    });
  };
  return (
    <Card className="characters__pagination">
      <Button type="primary" size="big" onClick={handlePrevious} disabled={page === 1}>
        Previous
      </Button>
      <span>
        Page {page} of {data.info.pages}
      </span>
      <Button type="primary" size="big" onClick={handleNext} disabled={page === data.info.pages}>
        Next
      </Button>
    </Card>
  );
}

export default CharactersPagination;

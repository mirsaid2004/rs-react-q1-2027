import { SearchIcon } from '@/assets/iconts';
import Button from '@/components/Button';
import Card from '@/components/Card';
import Input from '@/components/Input';
import { useState } from 'react';
import { useSearchParams } from 'react-router';

type CharactersHeaderProps = {
  fetching: boolean;
};
function CharactersHeader({ fetching }: CharactersHeaderProps) {
  const [searchParams, setSearchParams] = useSearchParams();
  const [searchValue, setSearchValue] = useState(searchParams.get('search') || '');

  const onSubmit = (e: React.SubmitEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSearchParams((pre) => {
      pre.set('search', searchValue);
      pre.set('page', '1');
      return pre;
    });
  };

  return (
    <div className="characters__header">
      <div className="characters__header--namings">
        <h2>Characters</h2>
        <p>Select any character to open the detail panel</p>
      </div>
      <form onSubmit={onSubmit}>
        <Card size="small" className="characters__header__filter">
          <Input
            icon={<SearchIcon />}
            placeholder="Search character..."
            className="characters__header__filter--search"
            value={searchValue}
            disabled={fetching}
            onChange={(e) => {
              setSearchValue(e.target.value);
            }}
          />
          <Button
            htmlType="submit"
            size="big"
            disabled={fetching}
            className="characters__header__filter--submit"
          >
            Submit
          </Button>
        </Card>
      </form>
    </div>
  );
}

export default CharactersHeader;

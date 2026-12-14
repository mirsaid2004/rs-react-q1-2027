import { Button, Card, Search, Tabs } from '@/components';
import Logo from '@/components/Logo';
import { SearchIcon } from '@/helpers/icons';
import useSearchContext from '@/hooks/useSearchContext';
import type { Units } from '@/types/global-types';
import { useLayoutEffect, useState } from 'react';

const TABS_LIST = [
  { title: 'Metric (°C)', value: 'metric' },
  { title: 'Imperial (°F)', value: 'imperial' },
];
function Header() {
  return (
    <div className="header">
      <div className="header__content">
        <Logo />
        <div className="header__content__filter-part">
          <HeaderForm />
          <HeaderTabs />
        </div>
      </div>
    </div>
  );
}

const HeaderForm = () => {
  const { search, setValue } = useSearchContext();
  const [searchValue, setSearchValue] = useState<string>(search || '');

  const onSubmit = (e: React.SubmitEvent<HTMLFormElement>) => {
    e.preventDefault();
    setValue('search', searchValue);
  };

  useLayoutEffect(() => {
    const syncSearchValue = () => {
      setSearchValue(search);
    };
    syncSearchValue();
  }, [search]);

  return (
    <form onSubmit={onSubmit}>
      <Card size="small" className="header__content__filter-part__form">
        <Search
          icon={<SearchIcon />}
          placeholder="Search city..."
          className="header__content__filter-part__form--search"
          value={searchValue}
          onChange={(e) => {
            setSearchValue(e.target.value);
          }}
        />
        <Button htmlType="submit" size="big" className="header__content__filter-part__form--submit">
          Submit
        </Button>
      </Card>
    </form>
  );
};

const HeaderTabs = () => {
  const { unit, setValue } = useSearchContext();

  return (
    <Tabs
      value={unit}
      onChange={(e) => {
        setValue('unit', e.currentTarget.dataset['value'] as Units);
      }}
      list={TABS_LIST}
    />
  );
};

export default Header;

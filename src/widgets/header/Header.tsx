import { Button, Card, Search, Tabs } from '@/components';
import Logo from '@/components/Logo';
import { SearchIcon } from '@/helpers/icons';

const TABS_LIST = [
  { title: 'Metric (°C)', value: 'celsius' },
  { title: 'Imperial (°F)', value: 'fahrenheit' },
];
function Header() {
  return (
    <div className="header">
      <div className="header__content">
        <Logo />

        <div className="header__content__filter-part">
          <form>
            <Card size="small" className="header__content__filter-part__form">
              <Search
                icon={<SearchIcon />}
                placeholder="Search city..."
                className="header__content__filter-part__form--search"
                value={''}
                onChange={(e) => {
                  console.log(e);
                }}
              />
              <Button
                htmlType="submit"
                size="big"
                className="header__content__filter-part__form--submit"
              >
                Submit
              </Button>
            </Card>
          </form>
          <Tabs
            value="fahrenheit"
            onChange={(e) => {
              console.log({ e, clickedValue: e.currentTarget.dataset['value'] });
            }}
            list={TABS_LIST}
          />
        </div>
      </div>
    </div>
  );
}

export default Header;

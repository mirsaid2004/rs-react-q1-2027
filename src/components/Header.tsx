import { Paths } from '@/helper/paths';
import Logo from './Logo';
import NavTabs from './NavTabs';

function Header() {
  return (
    <div className="header">
      <div className="header__content">
        <Logo />
        <div className="header__content__filter-part">
          <NavTabs
            list={[
              { title: 'Main', href: Paths.main },
              { title: 'About', href: Paths.about },
              { title: 'Not Found', href: Paths.notFound },
            ]}
          />
        </div>
      </div>
    </div>
  );
}

export default Header;

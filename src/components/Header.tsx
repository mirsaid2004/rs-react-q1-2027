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
              { title: 'Characters', href: '/characters' },
              { title: 'About', href: '/about' },
            ]}
          />
        </div>
      </div>
    </div>
  );
}

export default Header;

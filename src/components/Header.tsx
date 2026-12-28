import { Paths } from '@/helper/paths';
import Logo from './Logo';
import NavTabs from './NavTabs';
import Button from './Button';
import useThemeContext from '@/hooks/useThemeContext';
import { DarkIcon, LightIcon } from '@/assets/icons';
import type { ThemeMode } from '@/context/theme-context';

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
        <ThemeToggle />
      </div>
    </div>
  );
}

const ThemeToggle = () => {
  const { theme, changeTheme } = useThemeContext();
  const Icon = theme === 'light' ? LightIcon : DarkIcon;

  const onChangeTheme = () => {
    changeTheme((pre: ThemeMode): ThemeMode => (pre === 'light' ? 'dark' : 'light'));
  };

  return (
    <Button
      type="secondary"
      size="big"
      className="header__content__theme-toggle"
      onClick={onChangeTheme}
    >
      <Icon className="header__content__theme-toggle__icon" /> <span>{theme}</span>
    </Button>
  );
};

export default Header;

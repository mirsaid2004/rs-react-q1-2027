import React from 'react';
import { NavLink } from 'react-router';

type NavTabsProps = {
  list: { title: string; href: string }[];
} & React.ComponentProps<'div'>;

function NavTabs({ list, className, ...rest }: NavTabsProps) {
  return (
    <div className={`nav-tabs-component ${className}`} {...rest}>
      {list.map((tab) => (
        <NavLink
          key={tab.href}
          to={tab.href}
          className={({ isActive }) =>
            `nav-tabs-component__tab ${isActive ? 'nav-tabs-component__tab--active' : ''}`
          }
        >
          {tab.title}
        </NavLink>
      ))}
    </div>
  );
}

export default NavTabs;

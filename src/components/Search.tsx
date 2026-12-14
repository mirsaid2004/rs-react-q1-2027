import React from 'react';

type SearchProps = {
  icon?: React.ReactNode;
  className?: string;
  inputClassName?: string;
} & React.ComponentProps<'input'>;

function Search({ icon, className, inputClassName, ...rest }: SearchProps) {
  return (
    <label aria-label="search" className={`search-component ${className}`}>
      {icon && icon}
      <input className={inputClassName} {...rest} />
    </label>
  );
}

export default Search;

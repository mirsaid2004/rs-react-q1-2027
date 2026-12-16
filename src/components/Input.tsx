import React from 'react';

type InputProps = {
  icon?: React.ReactNode;
  className?: string;
  inputClassName?: string;
} & React.ComponentProps<'input'>;

function Input({ icon, className, inputClassName, ...rest }: InputProps) {
  return (
    <label aria-label="search" className={`search-component ${className}`}>
      {icon && icon}
      <input className={inputClassName} {...rest} />
    </label>
  );
}

export default Input;

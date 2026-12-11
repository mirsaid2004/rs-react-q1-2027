import React from 'react';

type ButtonProps = {
  type?: 'primary' | 'secondary';
  borderRadius?: 'lg' | 'full';
  size?: 'small' | 'big';
  htmlType?: 'submit' | 'reset' | 'button';
} & Omit<React.ComponentProps<'button'>, 'type'>;

function Button({
  className,
  children,
  type = 'primary',
  borderRadius = 'lg',
  size = 'small',
  htmlType,
  ...rest
}: ButtonProps) {
  return (
    <button
      {...rest}
      data-type={type}
      data-size={size}
      data-border-radius={borderRadius}
      type={htmlType}
      className={`button-component ${className}`}
    >
      {children}
    </button>
  );
}

export default Button;

import React from 'react';

type CardProps = {
  bgColor?: 'primary' | 'secondary' | 'error';
  size?: 'small' | 'medium' | 'big';
} & React.ComponentProps<'div'>;

function Card({ bgColor = 'primary', size = 'medium', className, children, ...rest }: CardProps) {
  return (
    <div
      {...rest}
      className={`card-component ${className}`}
      data-bg-color={bgColor}
      data-size={size}
    >
      {children}
    </div>
  );
}

export default Card;

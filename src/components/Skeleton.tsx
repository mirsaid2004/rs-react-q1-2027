import type { ComponentProps } from 'react';

function Skeleton({ className, ...rest }: ComponentProps<'div'>) {
  return <div className={`skeleton ${className}`} {...rest}></div>;
}

export default Skeleton;

import React from 'react';

type BadgeProps = {
  status: 'error' | 'primary' | 'secondary';
} & React.ComponentProps<'div'>;

function Badge({ children, status, className, ...rest }: BadgeProps) {
  return (
    <div data-status={status} className={`badge-component ${className}`} {...rest}>
      {children}
    </div>
  );
}

export default Badge;

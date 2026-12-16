import { type ComponentProps } from 'react';

type ImageProps = ComponentProps<'img'>;
function Image({ alt, className, ...props }: ImageProps) {
  return <img alt={alt} className={`image-component ${className}`} loading="lazy" {...props} />;
}

export default Image;

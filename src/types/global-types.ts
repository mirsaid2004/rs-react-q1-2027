import type { ComponentType } from 'react';

export type SvgProps = React.SVGProps<SVGSVGElement>;

export interface IWeatherInfo {
  condition: string;
  Icon: ComponentType<SvgProps>;
}

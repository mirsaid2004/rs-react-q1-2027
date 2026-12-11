import type { ComponentType } from 'react';

export type SvgProps = React.SVGProps<SVGSVGElement>;

export interface IWeatherInfo {
  label: string;
  Icon: ComponentType<SvgProps>;
}

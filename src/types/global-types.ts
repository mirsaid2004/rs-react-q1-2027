import type { ComponentType } from 'react';

export type SvgProps = React.SVGProps<SVGSVGElement>;

export interface IWeatherInfo {
  condition: string;
  Icon: ComponentType<SvgProps>;
}

export type Units = 'metric' | 'imperial';

export type Status = 'idle' | 'loading' | 'success' | 'error';

export interface SavedLocation {
  id: string;
  name: string;
  latitude: number;
  longitude: number;
  units: Units;
  weather?: { temp: number; code: number; fetchedAt: number };
  status: Status;
  error?: string;
}

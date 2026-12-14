import type { IWeatherInfo, Units } from '@/types/global-types';
import {
  CloudIcon,
  CloudFogIcon,
  CloudLightningIcon,
  CloudSnowIcon,
  CloudSunIcon,
  CloudSunRainIcon,
  RainIcon,
  SunIcon,
} from './icons';

export function getWeatherInfo(code: number): IWeatherInfo {
  if (code === 0) {
    return { condition: 'Clear Sky', Icon: SunIcon };
  }
  if (code === 1 || code === 2) {
    return { condition: 'Partly Cloudy', Icon: CloudSunIcon };
  }
  if (code === 3) {
    return { condition: 'Overcast', Icon: CloudIcon };
  }
  if (code === 45 || code === 48) {
    return { condition: 'Foggy', Icon: CloudFogIcon };
  }
  if ((code >= 51 && code <= 55) || (code >= 80 && code <= 82)) {
    return { condition: 'Light Rain / Showers', Icon: CloudSunRainIcon };
  }
  if (code >= 56 && code <= 67) {
    return { condition: 'Rain', Icon: RainIcon };
  }
  if ((code >= 71 && code <= 77) || code === 85 || code === 86) {
    return { condition: 'Snow', Icon: CloudSnowIcon };
  }
  if (code >= 95) {
    return { condition: 'Thunderstorm', Icon: CloudLightningIcon };
  }

  return { condition: 'Cloudy', Icon: CloudIcon };
}

export const UnitToValue: Record<Units, string> = {
  imperial: 'fahrenheit',
  metric: 'celsius',
};

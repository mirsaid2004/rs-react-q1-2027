import type { IWeatherInfo } from '@/types/global-types';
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
    return { label: 'Clear Sky', Icon: SunIcon };
  }
  if (code === 1 || code === 2) {
    return { label: 'Partly Cloudy', Icon: CloudSunIcon };
  }
  if (code === 3) {
    return { label: 'Overcast', Icon: CloudIcon };
  }
  if (code === 45 || code === 48) {
    return { label: 'Foggy', Icon: CloudFogIcon };
  }
  if ((code >= 51 && code <= 55) || (code >= 80 && code <= 82)) {
    return { label: 'Light Rain / Showers', Icon: CloudSunRainIcon };
  }
  if (code >= 56 && code <= 67) {
    return { label: 'Rain', Icon: RainIcon };
  }
  if ((code >= 71 && code <= 77) || code === 85 || code === 86) {
    return { label: 'Snow', Icon: CloudSnowIcon };
  }
  if (code >= 95) {
    return { label: 'Thunderstorm', Icon: CloudLightningIcon };
  }

  return { label: 'Cloudy', Icon: CloudIcon };
}

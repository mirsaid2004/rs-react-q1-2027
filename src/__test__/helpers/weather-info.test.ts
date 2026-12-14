import { describe, expect, it } from 'vitest';
import {
  CloudFogIcon,
  CloudIcon,
  CloudLightningIcon,
  CloudSnowIcon,
  CloudSunIcon,
  CloudSunRainIcon,
  RainIcon,
  SunIcon,
} from '../../helpers/icons';
import { getWeatherInfo, UnitToValue } from '../../helpers/weather-info';

describe('weather-info helpers', () => {
  describe('getWeatherInfo', () => {
    it.each([
      [0, 'Clear Sky', SunIcon],
      [1, 'Partly Cloudy', CloudSunIcon],
      [2, 'Partly Cloudy', CloudSunIcon],
      [3, 'Overcast', CloudIcon],
      [45, 'Foggy', CloudFogIcon],
      [48, 'Foggy', CloudFogIcon],
      [51, 'Light Rain / Showers', CloudSunRainIcon],
      [55, 'Light Rain / Showers', CloudSunRainIcon],
      [80, 'Light Rain / Showers', CloudSunRainIcon],
      [82, 'Light Rain / Showers', CloudSunRainIcon],
      [56, 'Rain', RainIcon],
      [67, 'Rain', RainIcon],
      [71, 'Snow', CloudSnowIcon],
      [77, 'Snow', CloudSnowIcon],
      [85, 'Snow', CloudSnowIcon],
      [86, 'Snow', CloudSnowIcon],
      [95, 'Thunderstorm', CloudLightningIcon],
      [99, 'Thunderstorm', CloudLightningIcon],
      [-1, 'Cloudy', CloudIcon],
    ])('maps code %s to "%s"', (code, expectedCondition, expectedIcon) => {
      const result = getWeatherInfo(code);

      expect(result.condition).toBe(expectedCondition);
      expect(result.Icon).toBe(expectedIcon);
    });
  });

  describe('UnitToValue', () => {
    it('maps metric and imperial units to Open-Meteo unit strings', () => {
      expect(UnitToValue.metric).toBe('celsius');
      expect(UnitToValue.imperial).toBe('fahrenheit');
    });
  });
});

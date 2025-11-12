import { WEATHER_ICONS, DIFFICULTY_LEVELS } from './constants';

export const formatTemperature = (temp, unit = 'celsius') => {
  if (temp === null || temp === undefined) return 'N/A';
  if (unit === 'fahrenheit') {
    return `${Math.round((temp * 9/5) + 32)}°F`;
  }
  return `${Math.round(temp)}°C`;
};

export const formatWindSpeed = (speed, unit = 'm/s') => {
  if (speed === null || speed === undefined) return 'N/A';
  return `${speed} m/s`;
};

export const formatHumidity = (humidity) => {
  if (humidity === null || humidity === undefined) return 'N/A';
  return `${humidity}%`;
};

export const formatPressure = (pressure) => {
  if (pressure === null || pressure === undefined) return 'N/A';
  return `${pressure} hPa`;
};

export const getWeatherIcon = (iconCode, useEmoji = true) => {
  if (!iconCode) return '🌈';
  if (useEmoji) {
    return WEATHER_ICONS[iconCode] || '🌈';
  }
  return `https://openweathermap.org/img/wn/${iconCode}@2x.png`;
};

export const getDifficultyInfo = (difficulty) => {
  if (!difficulty) return DIFFICULTY_LEVELS.easy;
  return DIFFICULTY_LEVELS[difficulty.toLowerCase()] || DIFFICULTY_LEVELS.easy;
};
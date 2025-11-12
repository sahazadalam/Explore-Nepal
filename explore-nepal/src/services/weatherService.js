import { NEPALI_CITIES } from '../utils/constants';
import { logger } from '../utils/helpers';

const WEATHER_API_KEY = '01c33699529ab0b7c6a829541065954d';
const BASE_URL = 'https://api.openweathermap.org/data/2.5';

// Simple cache implementation
const weatherCache = new Map();
const CACHE_DURATION = 5 * 60 * 1000; // 5 minutes

const getCachedData = (key) => {
  const cached = weatherCache.get(key);
  if (cached && Date.now() - cached.timestamp < CACHE_DURATION) {
    return cached.data;
  }
  return null;
};

const setCachedData = (key, data) => {
  weatherCache.set(key, {
    data,
    timestamp: Date.now()
  });
};

export const getWeatherByCity = async (city) => {
  const cacheKey = `weather_${city}`;
  const cached = getCachedData(cacheKey);
  if (cached) {
    logger.info('Returning cached weather data for', city);
    return cached;
  }

  try {
    logger.info('Fetching weather data for', city);
    const response = await fetch(
      `${BASE_URL}/weather?q=${city}&appid=${WEATHER_API_KEY}&units=metric`
    );
    
    if (!response.ok) {
      throw new Error(`Weather data not found for ${city}`);
    }
    
    const data = await response.json();
    setCachedData(cacheKey, data);
    return data;
  } catch (error) {
    logger.error('Error fetching weather data:', error);
    throw error;
  }
};

export const getWeatherByCoords = async (lat, lon) => {
  const cacheKey = `weather_${lat}_${lon}`;
  const cached = getCachedData(cacheKey);
  if (cached) {
    return cached;
  }

  try {
    const response = await fetch(
      `${BASE_URL}/weather?lat=${lat}&lon=${lon}&appid=${WEATHER_API_KEY}&units=metric`
    );
    
    if (!response.ok) {
      throw new Error('Weather data not found for coordinates');
    }
    
    const data = await response.json();
    setCachedData(cacheKey, data);
    return data;
  } catch (error) {
    logger.error('Error fetching weather data by coordinates:', error);
    throw error;
  }
};

export const getWeatherForecast = async (city) => {
  const cacheKey = `forecast_${city}`;
  const cached = getCachedData(cacheKey);
  if (cached) {
    logger.info('Returning cached forecast data for', city);
    return cached;
  }

  try {
    logger.info('Fetching forecast data for', city);
    const response = await fetch(
      `${BASE_URL}/forecast?q=${city}&appid=${WEATHER_API_KEY}&units=metric`
    );
    
    if (!response.ok) {
      throw new Error(`Forecast data not found for ${city}`);
    }
    
    const data = await response.json();
    setCachedData(cacheKey, data);
    return data;
  } catch (error) {
    logger.error('Error fetching forecast data:', error);
    throw error;
  }
};

export const getNepaliCities = () => {
  return NEPALI_CITIES;
};
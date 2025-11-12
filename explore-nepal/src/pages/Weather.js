import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { getWeatherByCity, getWeatherByCoords, getWeatherForecast } from '../services/weatherService';
import './Weather.css';

const Weather = () => {
  const [weather, setWeather] = useState(null);
  const [forecast, setForecast] = useState(null);
  const [city, setCity] = useState('Kathmandu');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const nepaliCities = [
    'Kathmandu', 'Pokhara', 'Lalitpur', 'Bharatpur', 'Birgunj', 
    'Biratnagar', 'Butwal', 'Dharan', 'Bhimdatta', 'Hetauda'
  ];

  useEffect(() => {
    fetchWeatherData();
  }, []);

  const fetchWeatherData = async (selectedCity = 'Kathmandu') => {
    setLoading(true);
    setError('');
    
    try {
      const [weatherData, forecastData] = await Promise.all([
        getWeatherByCity(selectedCity),
        getWeatherForecast(selectedCity)
      ]);
      
      setWeather(weatherData);
      setForecast(forecastData);
    } catch (err) {
      setError('Failed to fetch weather data. Please try again.');
      console.error('Error:', err);
    } finally {
      setLoading(false);
    }
  };

  const getCurrentLocationWeather = () => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        async (position) => {
          setLoading(true);
          try {
            const { latitude, longitude } = position.coords;
            const weatherData = await getWeatherByCoords(latitude, longitude);
            setWeather(weatherData);
            setCity(weatherData.name);
          } catch (err) {
            setError('Failed to get location weather data.');
          } finally {
            setLoading(false);
          }
        },
        (error) => {
          setError('Location access denied. Please search for a city.');
        }
      );
    } else {
      setError('Geolocation is not supported by your browser.');
    }
  };

  const getWeatherIcon = (iconCode) => {
    return `https://openweathermap.org/img/wn/${iconCode}@2x.png`;
  };

  const getTemperatureColor = (temp) => {
    if (temp < 5) return '#4fc3f7'; // Cold - Light Blue
    if (temp < 15) return '#81c784'; // Cool - Light Green
    if (temp < 25) return '#ffd54f'; // Warm - Yellow
    return '#ff8a65'; // Hot - Orange
  };

  return (
    <div className="weather-container">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="weather-header"
      >
        <h1>Nepal Weather Updates</h1>
        <p>Real-time weather information for major cities in Nepal</p>
      </motion.div>

      <div className="weather-content">
        {/* Search and Controls */}
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.2 }}
          className="weather-controls"
        >
          <div className="search-section">
            <select 
              value={city}
              onChange={(e) => {
                setCity(e.target.value);
                fetchWeatherData(e.target.value);
              }}
              className="city-select"
            >
              {nepaliCities.map(cityName => (
                <option key={cityName} value={cityName}>{cityName}</option>
              ))}
            </select>
            
            <button 
              onClick={() => fetchWeatherData(city)}
              className="search-btn"
              disabled={loading}
            >
              {loading ? 'Loading...' : 'Get Weather'}
            </button>
          </div>

          <button 
            onClick={getCurrentLocationWeather}
            className="location-btn"
          >
            📍 Use My Location
          </button>
        </motion.div>

        {/* Error Message */}
        {error && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="error-message"
          >
            {error}
          </motion.div>
        )}

        {/* Current Weather */}
        {weather && !loading && (
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.4 }}
            className="current-weather"
          >
            <div className="weather-card">
              <div className="weather-main">
                <div className="weather-info">
                  <h2>{weather.name}, Nepal</h2>
                  <div 
                    className="temperature"
                    style={{ color: getTemperatureColor(weather.main.temp) }}
                  >
                    {Math.round(weather.main.temp)}°C
                  </div>
                  <div className="weather-description">
                    {weather.weather[0].description}
                  </div>
                </div>
                <div className="weather-icon">
                  <img 
                    src={getWeatherIcon(weather.weather[0].icon)} 
                    alt={weather.weather[0].description}
                  />
                </div>
              </div>

              <div className="weather-details">
                <div className="detail-item">
                  <span className="label">Feels Like</span>
                  <span className="value">{Math.round(weather.main.feels_like)}°C</span>
                </div>
                <div className="detail-item">
                  <span className="label">Humidity</span>
                  <span className="value">{weather.main.humidity}%</span>
                </div>
                <div className="detail-item">
                  <span className="label">Wind Speed</span>
                  <span className="value">{weather.wind.speed} m/s</span>
                </div>
                <div className="detail-item">
                  <span className="label">Pressure</span>
                  <span className="value">{weather.main.pressure} hPa</span>
                </div>
                <div className="detail-item">
                  <span className="label">Visibility</span>
                  <span className="value">{(weather.visibility / 1000).toFixed(1)} km</span>
                </div>
                <div className="detail-item">
                  <span className="label">Min/Max</span>
                  <span className="value">
                    {Math.round(weather.main.temp_min)}° / {Math.round(weather.main.temp_max)}°
                  </span>
                </div>
              </div>
            </div>
          </motion.div>
        )}

        {/* Forecast */}
        {forecast && !loading && (
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
            className="weather-forecast"
          >
            <h3>5-Day Forecast</h3>
            <div className="forecast-list">
              {forecast.list.filter((item, index) => index % 8 === 0).slice(0, 5).map((day, index) => (
                <motion.div
                  key={day.dt}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.8 + index * 0.1 }}
                  className="forecast-item"
                >
                  <div className="forecast-date">
                    {new Date(day.dt * 1000).toLocaleDateString('en-US', { 
                      weekday: 'short', 
                      month: 'short', 
                      day: 'numeric' 
                    })}
                  </div>
                  <img 
                    src={getWeatherIcon(day.weather[0].icon)} 
                    alt={day.weather[0].description}
                    className="forecast-icon"
                  />
                  <div className="forecast-temp">
                    {Math.round(day.main.temp)}°C
                  </div>
                  <div className="forecast-desc">
                    {day.weather[0].description}
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        )}

        {/* Loading State */}
        {loading && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="loading-state"
          >
            <div className="spinner"></div>
            <p>Fetching weather data...</p>
          </motion.div>
        )}
      </div>
    </div>
  );
};

export default Weather;
// Export all helpers
export * from './helpers';
export * from './constants';
export * from './formatters';
export * from './validators';

// Default export
const utils = {
  // Helper functions
  formatCurrency: (amount, currency = 'USD') => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: currency,
    }).format(amount);
  },

  formatDate: (date, options = {}) => {
    const defaultOptions = {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      ...options,
    };
    return new Intl.DateTimeFormat('en-US', defaultOptions).format(new Date(date));
  },

  debounce: (func, wait) => {
    let timeout;
    return function executedFunction(...args) {
      const later = () => {
        clearTimeout(timeout);
        func(...args);
      };
      clearTimeout(timeout);
      timeout = setTimeout(later, wait);
    };
  },

  // Constants
  NEPALI_CITIES: [
    'Kathmandu', 'Pokhara', 'Lalitpur', 'Bharatpur', 'Birgunj', 
    'Biratnagar', 'Butwal', 'Dharan', 'Bhimdatta', 'Hetauda'
  ],

  DIFFICULTY_LEVELS: {
    easy: { label: 'Easy', color: '#48bb78' },
    moderate: { label: 'Moderate', color: '#ed8936' },
    challenging: { label: 'Challenging', color: '#e53e3e' }
  },

  // Formatters
  formatTemperature: (temp, unit = 'celsius') => {
    if (temp === null || temp === undefined) return 'N/A';
    if (unit === 'fahrenheit') {
      return `${Math.round((temp * 9/5) + 32)}°F`;
    }
    return `${Math.round(temp)}°C`;
  },

  formatWindSpeed: (speed, unit = 'm/s') => {
    if (speed === null || speed === undefined) return 'N/A';
    return `${speed} m/s`;
  },

  // Validators
  validateEmail: (email) => {
    if (!email) return false;
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  }
};

export default utils;
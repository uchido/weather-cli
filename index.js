#!/usr/bin/env node

const { Command } = require('commander');
const axios = require('axios');
const program = new Command();

// City coordinates database
const CITIES = {
  'new york': { lat: 40.7128, lon: -74.0060, name: 'New York' },
  'london': { lat: 51.5074, lon: -0.1278, name: 'London' },
  'tokyo': { lat: 35.6762, lon: 139.6503, name: 'Tokyo' },
  'paris': { lat: 48.8566, lon: 2.3522, name: 'Paris' },
  'sydney': { lat: -33.8688, lon: 151.2093, name: 'Sydney' },
  'berlin': { lat: 52.5200, lon: 13.4050, name: 'Berlin' },
  'moscow': { lat: 55.7558, lon: 37.6173, name: 'Moscow' },
  'beijing': { lat: 39.9042, lon: 116.4074, name: 'Beijing' },
  'mumbai': { lat: 19.0760, lon: 72.8777, name: 'Mumbai' },
  'saopaulo': { lat: -23.5505, lon: -46.6333, name: 'São Paulo' }
};

// Weather code descriptions
const WEATHER_CODES = {
  0: 'Clear sky',
  1: 'Mainly clear',
  2: 'Partly cloudy',
  3: 'Overcast',
  45: 'Fog',
  48: 'Freezing fog',
  51: 'Drizzle: Light',
  53: 'Drizzle: Moderate',
  55: 'Drizzle: Dense',
  56: 'Freezing Drizzle: Light',
  57: 'Freezing Drizzle: Dense',
  61: 'Rain: Slight',
  63: 'Rain: Moderate',
  65: 'Rain: Heavy',
  66: 'Freezing Rain: Light',
  67: 'Freezing Rain: Heavy',
  71: 'Snow fall: Slight',
  73: 'Snow fall: Moderate',
  75: 'Snow fall: Heavy',
  77: 'Snow grains',
  80: 'Showers: Slight',
  81: 'Showers: Moderate',
  82: 'Showers: Violent',
  85: 'Snow showers: Slight',
  86: 'Snow showers: Heavy',
  95: 'Thunderstorm: Slight',
  96: 'Thunderstorm: Moderate',
  99: 'Thunderstorm: Heavy'
};

program
  .name('weather')
  .description('Get current weather information for major cities')
  .version('1.0.0');

program
  .command('current <city>')
  .description('Get current weather for a city')
  .action(async (city) => {
    try {
      const cityKey = city.toLowerCase();
      const cityData = CITIES[cityKey];
      
      if (!cityData) {
        console.error(`❌ City "${city}" not found. Available cities:`);
        Object.keys(CITIES).forEach(key => {
          console.log(`  - ${CITIES[key].name} (${key})`);
        });
        return;
      }

      const response = await axios.get(
        `https://api.open-meteo.com/v1/forecast?latitude=${cityData.lat}&longitude=${cityData.lon}&current_weather=true`
      );
      const weather = response.data.current_weather;
      
      console.log(`🌤️  Current weather in ${CITIES[cityKey].name}:`);
      console.log(`   🌡️  Temperature: ${weather.temperature}°${weather.temperature_unit}`);
      console.log(`   💨 Wind Speed: ${weather.windspeed} ${weather.wind_unit}`);
      console.log(`   🧭 Wind Direction: ${weather.winddirection}°`);
      console.log(`   ☁️  Conditions: ${WEATHER_CODES[weather.weathercode] || 'Unknown'}`);
    } catch (error) {
      console.error('❌ Error fetching weather data:', error.message);
    }
  });

program
  .command('list')
  .description('List all available cities')
  .action(() => {
    console.log('🌍 Available cities:');
    Object.keys(CITIES).forEach(key => {
      console.log(`   • ${CITIES[key].name} (${key})`);
    });
  });

program
  .command('help')
  .description('Display help information')
  .action(() => {
    console.log('🌤️  Weather CLI - Get weather information quickly!');
    console.log('');
    console.log('Usage: weather <command>');
    console.log('');
    console.log('Commands:');
    console.log('  current <city>    Get current weather for a city');
    console.log('  list              List all available cities');
    console.log('  help              Show this help message');
    console.log('');
    console.log('Examples:');
    console.log('  weather current "new york"');
    console.log('  weather current london');
    console.log('  weather list');
  });

program.parse();
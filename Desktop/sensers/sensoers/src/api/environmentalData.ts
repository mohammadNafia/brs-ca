import { EnvironmentalData, WeatherData, AirQualityData, UVData } from '../types';

const GEO_API = 'https://geocoding-api.open-meteo.com/v1/search';
const WEATHER_API = 'https://api.open-meteo.com/v1/forecast';
const AQI_API = 'https://air-quality-api.open-meteo.com/v1/air-quality';

export async function getCityCoords(city: string, language: string = 'en') {
  // Open-Meteo geocoding supports language parameter
  const response = await fetch(`${GEO_API}?name=${encodeURIComponent(city)}&count=1&language=${language === 'ar' ? 'ar' : 'en'}&format=json`);
  const data = await response.json();
  if (!data.results || data.results.length === 0) throw new Error('City not found');
  return data.results[0];
}

export async function fetchEnvironmentalData(city: string, language: string = 'en'): Promise<EnvironmentalData> {
  const coords = await getCityCoords(city, language);
  const { latitude, longitude, name, country } = coords;

  const [weatherRes, aqiRes] = await Promise.all([
    fetch(`${WEATHER_API}?latitude=${latitude}&longitude=${longitude}&current=temperature_2m,relative_humidity_2m,apparent_temperature,weather_code&timezone=auto`),
    fetch(`${AQI_API}?latitude=${latitude}&longitude=${longitude}&current=european_aqi,pm2_5,pm10,uv_index&timezone=auto`)
  ]);

  const weatherData = await weatherRes.json();
  const aqiData = await aqiRes.json();

  const weather: WeatherData = {
    temp: Math.round(weatherData.current.temperature_2m),
    feelsLike: Math.round(weatherData.current.apparent_temperature),
    humidity: weatherData.current.relative_humidity_2m,
    condition: getWeatherConditionKey(weatherData.current.weather_code),
    icon: 'sun',
    cityName: name,
    country: country
  };

  const airQuality: AirQualityData = {
    aqi: aqiData.current.european_aqi,
    pm25: aqiData.current.pm2_5,
    pm10: aqiData.current.pm10,
    mainPollutant: 'PM2.5'
  };

  const uv: UVData = {
    uvIndex: aqiData.current.uv_index
  };

  return {
    weather,
    airQuality,
    uv,
    timestamp: Date.now()
  };
}

function getWeatherConditionKey(code: number): string {
  if (code === 0) return 'weather.clear';
  if (code >= 1 && code <= 3) return 'weather.partly_cloudy';
  if (code >= 45 && code <= 48) return 'weather.fog';
  if (code >= 51 && code <= 67) return 'weather.rain';
  if (code >= 71 && code <= 77) return 'weather.snow';
  if (code >= 80 && code <= 82) return 'weather.showers';
  if (code >= 95 && code <= 99) return 'weather.thunderstorm';
  return 'weather.cloudy';
}

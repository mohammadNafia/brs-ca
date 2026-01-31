export interface WeatherData {
  temp: number;
  feelsLike: number;
  humidity: number;
  condition: string;
  icon: string;
  cityName: string;
  country: string;
}

export interface AirQualityData {
  aqi: number;
  pm25: number;
  pm10?: number;
  mainPollutant: string;
}

export interface UVData {
  uvIndex: number;
}

export interface EnvironmentalData {
  weather: WeatherData;
  airQuality: AirQualityData;
  uv: UVData;
  timestamp: number;
}

export type RiskLevel = 'low' | 'moderate' | 'high' | 'very-high' | 'extreme';
export type AQICategory = 'Good' | 'Moderate' | 'Unhealthy for Sensitive Groups' | 'Unhealthy' | 'Very Unhealthy' | 'Hazardous';

export interface Recommendation {
  id: string;
  title: string;
  description: string;
  type: 'health' | 'activity' | 'protection';
}

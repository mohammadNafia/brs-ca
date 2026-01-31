import { AQICategory, RiskLevel } from '../types';

export const getAQICategory = (aqi: number): AQICategory => {
  if (aqi <= 50) return 'Good';
  if (aqi <= 100) return 'Moderate';
  if (aqi <= 150) return 'Unhealthy for Sensitive Groups';
  if (aqi <= 200) return 'Unhealthy';
  if (aqi <= 300) return 'Very Unhealthy';
  return 'Hazardous';
};

export const getUVLevel = (uv: number): RiskLevel => {
  if (uv <= 2) return 'low';
  if (uv <= 5) return 'moderate';
  if (uv <= 7) return 'high';
  if (uv <= 10) return 'very-high';
  return 'extreme';
};

export const getAQIColor = (category: AQICategory): string => {
  switch (category) {
    case 'Good': return 'text-risk-good';
    case 'Moderate': return 'text-risk-moderate';
    case 'Unhealthy for Sensitive Groups': return 'text-risk-unhealthy-sensitive';
    case 'Unhealthy': return 'text-risk-unhealthy';
    case 'Very Unhealthy': return 'text-risk-very-unhealthy';
    case 'Hazardous': return 'text-risk-hazardous';
    default: return 'text-gray-500';
  }
};

export const getUVColor = (level: RiskLevel): string => {
  switch (level) {
    case 'low': return 'text-risk-good';
    case 'moderate': return 'text-risk-moderate';
    case 'high': return 'text-risk-unhealthy-sensitive';
    case 'very-high': return 'text-risk-unhealthy';
    case 'extreme': return 'text-risk-very-unhealthy';
    default: return 'text-gray-500';
  }
};

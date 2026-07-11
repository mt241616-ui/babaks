import { WeatherData } from '../types';

const DEFAULT_LAT = '34.8118'; // 목포시 기본 위도
const DEFAULT_LON = '126.3922'; // 목포시 기본 경도

/**
 * Fetches current weather data from Open-Meteo API.
 * Falls back to demo weather data on failure.
 */
export async function fetchWeatherData(): Promise<WeatherData> {
  const lat = import.meta.env.VITE_SCHOOL_LAT || DEFAULT_LAT;
  const lon = import.meta.env.VITE_SCHOOL_LON || DEFAULT_LON;

  const url = `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current=temperature_2m,relative_humidity_2m,precipitation&timezone=Asia/Seoul`;

  try {
    const response = await fetch(url);
    if (!response.ok) {
      throw new Error(`Open-Meteo API responded with status ${response.status}`);
    }
    const data = await response.json();
    
    if (data.current) {
      return {
        temperature: parseFloat(data.current.temperature_2m),
        humidity: parseInt(data.current.relative_humidity_2m, 10),
        precipitation: parseFloat(data.current.precipitation || 0),
        isDemo: false,
        timestamp: new Date().toLocaleTimeString('ko-KR', { hour: '2-digit', minute: '2-digit', second: '2-digit' })
      };
    } else {
      throw new Error('Current weather fields missing in Open-Meteo response');
    }
  } catch (error) {
    console.warn('Weather API failed, using Mokpo summer demonstration values:', error);
    return {
      temperature: 27,
      humidity: 75,
      precipitation: 1.0,
      isDemo: true,
      timestamp: `${new Date().toLocaleTimeString('ko-KR', { hour: '2-digit', minute: '2-digit', second: '2-digit' })} (시연용)`
    };
  }
}

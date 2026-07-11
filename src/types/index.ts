export type ZoneId = 'main_building' | 'annex' | 'cafeteria' | 'gym' | 'restroom_drain' | 'playground_outer';

export type RiskLevel = '낮음' | '보통' | '높음' | '매우 높음';

export interface WeatherData {
  temperature: number;
  humidity: number;
  precipitation: number;
  isDemo: boolean;
  timestamp: string;
}

export interface ZoneData {
  id: ZoneId;
  name: string;
  baseScore: number;
  characteristics: string;
}

export interface CalculatedZoneRisk {
  id: ZoneId;
  name: string;
  totalScore: number;
  riskLevel: RiskLevel;
  humidityScore: number;
  temperatureScore: number;
  precipitationScore: number;
  mealScore: number;
  zoneBaseScore: number;
  temperature: number;
  humidity: number;
  precipitation: number;
  hasMeal: boolean;
  reason: string;
  recommendation: string;
}

import { ZoneData, CalculatedZoneRisk, RiskLevel, ZoneId } from '../types';

/**
 * Calculates the humidity score (0 to 100)
 * - Under 40%: 0 points
 * - 40% ~ 70%: increases proportionally (linear interpolation to 80 points)
 * - 70% ~ 85%: high score (linear interpolation from 80 to 100 points)
 * - Over 85%: max score (100 points)
 */
export function calculateHumidityScore(humidity: number): number {
  if (humidity <= 40) return 0;
  if (humidity >= 85) return 100;
  if (humidity > 40 && humidity < 70) {
    return ((humidity - 40) / 30) * 80;
  }
  // From 70% to 85%
  return 80 + ((humidity - 70) / 15) * 20;
}

/**
 * Calculates the temperature score (0 to 100)
 * - Under 15°C: Low (0 to 10 points)
 * - 15°C ~ 20°C: Proportional increase (10 to 60 points)
 * - 20°C ~ 30°C: High (80 to 100 points)
 * - 30°C ~ 35°C: Medium-high (100 to 70 points)
 * - Over 35°C: Slight decrease (70 to 30 points)
 */
export function calculateTemperatureScore(temp: number): number {
  if (temp < 15) {
    return Math.max(0, (temp / 15) * 10);
  }
  if (temp >= 15 && temp < 20) {
    return 10 + ((temp - 15) / 5) * 50;
  }
  if (temp >= 20 && temp <= 30) {
    // 20 to 30 is the optimal temperature range for cockroaches.
    // Let's make it 80 points at 20°C and 100 points at 25-30°C
    if (temp < 25) {
      return 80 + ((temp - 20) / 5) * 20;
    }
    return 100;
  }
  if (temp > 30 && temp <= 35) {
    return 100 - ((temp - 30) / 5) * 30;
  }
  // temp > 35
  return Math.max(30, 70 - ((temp - 35) / 10) * 40);
}

/**
 * Calculates the precipitation score (0 to 100)
 * - 0mm: 0 points
 * - 0~5mm: proportional increase
 * - 5mm and above: max score (100 points)
 */
export function calculatePrecipitationScore(precipitation: number): number {
  if (precipitation <= 0) return 0;
  if (precipitation >= 5) return 100;
  return (precipitation / 5) * 100;
}

/**
 * Maps the risk score (0-100) to a RiskLevel (낮음 | 보통 | 높음 | 매우 높음)
 * - 0~29: 낮음
 * - 30~54: 보통
 * - 55~74: 높음
 * - 75~100: 매우 높음
 */
export function getRiskLevel(score: number): RiskLevel {
  const rounded = Math.round(score);
  if (rounded <= 29) return '낮음';
  if (rounded <= 54) return '보통';
  if (rounded <= 74) return '높음';
  return '매우 높음';
}

/**
 * Determines the cockroach control action recommendations
 */
export function getRecommendation(level: RiskLevel): string {
  switch (level) {
    case '낮음':
      return '정기 점검을 유지하세요.';
    case '보통':
      return '모서리와 배수구 주변을 확인하세요.';
    case '높음':
      return '끈끈이 트랩을 설치하고 음식물과 수분원을 제거하세요.';
    case '매우 높음':
      return '급식실·배수구·벽면 틈을 우선 점검하고 최소 범위에 방제 조치를 실시하세요.';
  }
}

/**
 * Generates explanations on why risk has increased for a zone
 */
export function generateRiskReason(
  id: ZoneId,
  temp: number,
  humidity: number,
  precip: number,
  hasMeal: boolean,
  totalScore: number
): string {
  const reasons: string[] = [];

  // Weather factors
  if (humidity >= 70) {
    reasons.push(`현재 습도가 ${humidity}%로 매우 높아 바퀴벌레 서식과 활동에 최적의 수분 환경이 조성되었습니다.`);
  } else if (humidity > 55) {
    reasons.push(`습도가 ${humidity}% 수준으로 바퀴벌레가 활동하기에 원활한 상태입니다.`);
  }

  if (temp >= 20 && temp <= 30) {
    reasons.push(`기온이 ${temp}°C로 바퀴벌레가 가장 활발히 대사하고 번식하는 고온 환경입니다.`);
  } else if (temp > 30) {
    reasons.push(`기온이 ${temp}°C로 고온 기후가 계속되어 그늘지고 구석진 실내 영역으로 피난 서식할 우려가 있습니다.`);
  }

  if (precip > 0) {
    reasons.push(`최근 강수량(${precip}mm)으로 외부 배수망의 유량이 증가하면서 배수관 내부의 바퀴벌레가 실내로 유입되기 쉽습니다.`);
  }

  // Zone specific factors
  if (id === 'cafeteria') {
    if (hasMeal) {
      reasons.push('오늘 급식 운영이 있어 고온 조리 열기와 잔류 음식물 찌꺼기, 세척 과정의 수분이 핵심 유인원으로 작동합니다.');
    } else {
      reasons.push('음식물을 조리하는 조리 설비와 습한 식자재 보관함 주변의 미세 잔여물이 상시 유인 요인입니다.');
    }
  } else if (id === 'restroom_drain') {
    reasons.push('하수도 배관과 직접 노출되어 있으며 물을 사용하는 상시 고습도 배수시설 환경으로 외부 바퀴벌레의 핵심 통로입니다.');
  } else if (id === 'main_building') {
    reasons.push('교실 내 개인 사물함의 과자 부스러기, 온수 배관 주위의 틈새, 어두운 복도 창고 등이 은신처로 작용할 가능성이 있습니다.');
  } else if (id === 'annex') {
    reasons.push('사용 빈도가 낮은 동아리실 및 과학실 구석의 틈새와 환기 배수관 주위에 은신할 위험이 존재합니다.');
  } else if (id === 'gym') {
    reasons.push('샤워실 인근의 누수 수분원 및 비품 창고의 방치된 박스 틈새가 유입로로 의심될 수 있습니다.');
  } else if (id === 'playground_outer') {
    reasons.push('외부 쓰레기 분리수거장 및 화단 유기물 썩은 부위 등이 외곽 요인으로 작동하나 실내보다는 안전합니다.');
  }

  if (reasons.length === 0) {
    return '현재 기상 요인 및 구역 특성상 위험 지표가 낮아 매우 안정적인 상태를 나타냅니다.';
  }

  return reasons.join(' ');
}

/**
 * Pure risk calculator for a school zone
 */
export function calculateZoneRisk(
  zone: ZoneData,
  temp: number,
  humidity: number,
  precipitation: number,
  hasMeal: boolean
): CalculatedZoneRisk {
  const humidityScore = calculateHumidityScore(humidity);
  const temperatureScore = calculateTemperatureScore(temp);
  const precipitationScore = calculatePrecipitationScore(precipitation);
  
  // Meal score: 100 if hasMeal is true, otherwise 0
  const mealScore = hasMeal ? 100 : 0;
  
  const zoneBaseScore = zone.baseScore;

  // Formula:
  // Humidity score 35%
  // Temperature score 25%
  // Precipitation score 15%
  // Meal score 10%
  // Zone base score 15%
  const calculated = (humidityScore * 0.35) + 
                     (temperatureScore * 0.25) + 
                     (precipitationScore * 0.15) + 
                     (mealScore * 0.10) + 
                     (zoneBaseScore * 0.15);

  // Clamp strictly between 0 and 100
  const totalScore = Math.max(0, Math.min(100, calculated));
  const riskLevel = getRiskLevel(totalScore);
  const recommendation = getRecommendation(riskLevel);
  const reason = generateRiskReason(zone.id, temp, humidity, precipitation, hasMeal, totalScore);

  return {
    id: zone.id,
    name: zone.name,
    totalScore,
    riskLevel,
    humidityScore,
    temperatureScore,
    precipitationScore,
    mealScore,
    zoneBaseScore,
    temperature: temp,
    humidity,
    precipitation,
    hasMeal,
    reason,
    recommendation
  };
}

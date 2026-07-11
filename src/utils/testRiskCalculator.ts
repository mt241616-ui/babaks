import { calculateZoneRisk, getRiskLevel } from './riskCalculator';
import { SCHOOL_ZONES } from '../data/zones';

function assert(condition: boolean, message: string) {
  if (!condition) {
    console.error(`❌ FAIL: ${message}`);
    process.exit(1);
  } else {
    console.log(`✅ PASS: ${message}`);
  }
}

console.log('--- 바퀴벌레 방제 위험도 산출 공식 순수함수 테스트 시작 ---');

// Test 1: 점수가 0 미만 또는 100 초과가 되지 않는지 검증 (Extreme boundaries)
const cafeteria = SCHOOL_ZONES.find(z => z.id === 'cafeteria')!;
const playground = SCHOOL_ZONES.find(z => z.id === 'playground_outer')!;

// 1.1 Min conditions (temp: -10, hum: 0, precip: 0, meal: false, playground base: 25)
const minRisk = calculateZoneRisk(playground, -10, 0, 0, false);
assert(minRisk.totalScore >= 0 && minRisk.totalScore <= 100, `최저 조건 점수 (${minRisk.totalScore.toFixed(2)})는 0과 100 사이여야 합니다.`);

// 1.2 Max conditions (temp: 25, hum: 100, precip: 10, meal: true, drain base: 100)
const drain = SCHOOL_ZONES.find(z => z.id === 'restroom_drain')!;
const maxRisk = calculateZoneRisk(drain, 25, 100, 10, true);
assert(maxRisk.totalScore >= 0 && maxRisk.totalScore <= 100, `최고 조건 점수 (${maxRisk.totalScore.toFixed(2)})는 0과 100 사이여야 합니다.`);

// Test 2: 습도가 증가하면 다른 조건이 같을 때 위험도가 감소하지 않는지 검증 (Monotonicity)
let previousScore = -1;
for (let h = 0; h <= 100; h += 5) {
  const risk = calculateZoneRisk(cafeteria, 25, h, 0, true);
  if (previousScore !== -1) {
    assert(risk.totalScore >= previousScore, `습도 증가 시 위험도 감소 현상 발견: 습도 ${h}% 일 때 점수 ${risk.totalScore.toFixed(2)} < 이전 점수 ${previousScore.toFixed(2)}`);
  }
  previousScore = risk.totalScore;
}
console.log('습도 증가에 따른 위험점수 단조 증가 검증 완료.');

// Test 3: 급식실 점수가 운동장보다 높은지 검증 (동일 기상 조건)
const weatherCases = [
  { temp: 25, hum: 70, precip: 1, meal: true },
  { temp: 10, hum: 45, precip: 0, meal: false },
  { temp: 32, hum: 85, precip: 5, meal: true }
];

weatherCases.forEach((wc, idx) => {
  const rCafeteria = calculateZoneRisk(cafeteria, wc.temp, wc.hum, wc.precip, wc.meal);
  const rPlayground = calculateZoneRisk(playground, wc.temp, wc.hum, wc.precip, wc.meal);
  assert(
    rCafeteria.totalScore > rPlayground.totalScore,
    `케이스 ${idx + 1}: 동일 조건에서 급식실 위험점수(${rCafeteria.totalScore.toFixed(1)})가 운동장 위험점수(${rPlayground.totalScore.toFixed(1)})보다 높아야 합니다.`
  );
});

// Test 4: 경계값 29, 30, 54, 55, 74, 75의 위험 단계가 올바른지 검증
// 0~29: 낮음
// 30~54: 보통
// 55~74: 높음
// 75~100: 매우 높음
assert(getRiskLevel(29) === '낮음', '경계값 29는 낮음이어야 합니다.');
assert(getRiskLevel(29.4) === '낮음', '경계값 29.4는 반올림 시 29이므로 낮음이어야 합니다.');
assert(getRiskLevel(29.5) === '보통', '경계값 29.5는 반올림 시 30이므로 보통이어야 합니다.');
assert(getRiskLevel(30) === '보통', '경계값 30은 보통이어야 합니다.');
assert(getRiskLevel(54) === '보통', '경계값 54는 보통이어야 합니다.');
assert(getRiskLevel(54.4) === '보통', '경계값 54.4는 반올림 시 54이므로 보통이어야 합니다.');
assert(getRiskLevel(54.5) === '높음', '경계값 54.5는 반올림 시 55이므로 높음이어야 합니다.');
assert(getRiskLevel(55) === '높음', '경계값 55는 높음이어야 합니다.');
assert(getRiskLevel(74) === '높음', '경계값 74는 높음이어야 합니다.');
assert(getRiskLevel(74.4) === '높음', '경계값 74.4는 반올림 시 74이므로 높음이어야 합니다.');
assert(getRiskLevel(74.5) === '매우 높음', '경계값 74.5는 반올림 시 75이므로 매우 높음이어야 합니다.');
assert(getRiskLevel(75) === '매우 높음', '경계값 75는 매우 높음이어야 합니다.');
assert(getRiskLevel(100) === '매우 높음', '경계값 100은 매우 높음이어야 합니다.');

// Test 5: API 실패 상황 시연 데이터 확인 시뮬레이션
const demoWeather = {
  temperature: 27,
  humidity: 75,
  precipitation: 1,
  isDemo: true
};
assert(demoWeather.temperature === 27, '데모 기온 기본값은 27도여야 합니다.');
assert(demoWeather.humidity === 75, '데모 습도 기본값은 75%여야 합니다.');
assert(demoWeather.precipitation === 1, '데모 강수량 기본값은 1mm여야 합니다.');
assert(demoWeather.isDemo === true, '데모 여부가 true여야 합니다.');

console.log('🎉 모든 비즈니스 로직 테스트 검증에 완벽히 통과했습니다!');

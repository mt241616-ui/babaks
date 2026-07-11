import { useState, useEffect } from 'react';
import { SCHOOL_ZONES } from './data/zones';
import { calculateZoneRisk } from './utils/riskCalculator';
import { fetchWeatherData } from './services/weatherApi';
import { fetchTodayMealExists } from './services/neisApi';
import { WeatherData, CalculatedZoneRisk, ZoneId } from './types';
import { WeatherCard } from './components/WeatherCard';
import { SchoolMap } from './components/SchoolMap';
import { ZoneDetail } from './components/ZoneDetail';
import { Simulator } from './components/Simulator';
import { RiskChart } from './components/RiskChart';
import { RiskLegend } from './components/RiskLegend';
import { Shield, Sparkles, Activity, AlertTriangle } from 'lucide-react';

export default function App() {
  // Live State
  const [weather, setWeather] = useState<WeatherData | null>(null);
  const [liveHasMeal, setLiveHasMeal] = useState<boolean>(true);
  const [isNeisSynced, setIsNeisSynced] = useState<boolean>(false);
  const [isLoading, setIsLoading] = useState<boolean>(true);

  // Simulation Mode Toggle
  const [isSimulating, setIsSimulating] = useState<boolean>(false);

  // Simulation Parameters (Initialized to Mokpo default demo values)
  const [simTemp, setSimTemp] = useState<number>(27.0);
  const [simHumidity, setSimHumidity] = useState<number>(75);
  const [simPrecip, setSimPrecip] = useState<number>(1.0);
  const [simHasMeal, setSimHasMeal] = useState<boolean>(true);

  // Selected Zone for Detail View (Defaults to 'cafeteria' - high risk)
  const [selectedZoneId, setSelectedZoneId] = useState<ZoneId>('cafeteria');

  // Triggered data refresh
  const refreshAllData = async () => {
    setIsLoading(true);
    try {
      const weatherData = await fetchWeatherData();
      setWeather(weatherData);

      // Fetch meal exists from NEIS
      const neisMeal = await fetchTodayMealExists();
      if (neisMeal !== null) {
        setLiveHasMeal(neisMeal);
        setIsNeisSynced(true);
      } else {
        setIsNeisSynced(false);
      }
    } catch (e) {
      console.error('Failed to reload dataset', e);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    refreshAllData();
  }, []);

  // Sync simulation initial variables with live weather upon loading
  useEffect(() => {
    if (weather) {
      setSimTemp(weather.temperature);
      setSimHumidity(weather.humidity);
      setSimPrecip(weather.precipitation);
      setSimHasMeal(liveHasMeal);
    }
  }, [weather, liveHasMeal]);

  // Handle Loading Screen
  if (isLoading && !weather) {
    return (
      <div className="min-h-screen bg-slate-50 flex flex-col items-center justify-center p-4">
        <div className="flex flex-col items-center gap-4">
          <div className="w-16 h-16 border-4 border-blue-500 border-t-transparent rounded-full animate-spin" />
          <h2 className="text-lg font-bold text-gray-700 animate-pulse">학교 방제 기상 및 급식 정보 로딩 중...</h2>
          <p className="text-xs text-gray-400">Open-Meteo 기상 자료 및 NEIS 급식 일정을 가져오고 있습니다.</p>
        </div>
      </div>
    );
  }

  // Active Environmental Values
  const activeTemp = isSimulating ? simTemp : (weather?.temperature ?? 27.0);
  const activeHumidity = isSimulating ? simHumidity : (weather?.humidity ?? 75);
  const activePrecip = isSimulating ? simPrecip : (weather?.precipitation ?? 1.0);
  const activeHasMeal = isSimulating ? simHasMeal : liveHasMeal;

  // Calculate risk profile for all 6 zones
  const calculatedRisks: CalculatedZoneRisk[] = SCHOOL_ZONES.map((zone) =>
    calculateZoneRisk(zone, activeTemp, activeHumidity, activePrecip, activeHasMeal)
  );

  const selectedZone = calculatedRisks.find((r) => r.id === selectedZoneId) || null;

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800 font-sans antialiased pb-12">
      {/* Geometric Balance App Header */}
      <header className="bg-white border-b border-slate-200 h-16 flex items-center justify-between px-6 shrink-0 shadow-sm">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 bg-red-600 rounded-lg flex items-center justify-center text-white">
            <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
            </svg>
          </div>
          <div>
            <h1 className="text-xl font-bold tracking-tight text-slate-800 flex items-center gap-2">
              바박 <span className="text-xs bg-slate-100 text-slate-600 px-1.5 py-0.5 rounded font-mono font-normal">babak</span>
            </h1>
            <p className="text-[9px] text-slate-400 uppercase tracking-widest font-mono">Environmental Pest Risk Analysis System</p>
          </div>
        </div>
        <div className="flex items-center gap-4 sm:gap-6">
          <div className="text-right hidden sm:block">
            <p className="text-xs text-slate-400 font-medium">기상자료 갱신: {weather?.timestamp || '실시간 로딩'}</p>
            <p className="text-[10px] font-semibold text-emerald-600 flex items-center justify-end gap-1 mt-0.5">
              <span className="w-1.5 h-1.5 bg-emerald-500 rounded-full animate-pulse"></span>
              {isSimulating ? '시물레이션 모드 활성' : '실시간 API 모드 활성'}
            </p>
          </div>
          <button
            onClick={refreshAllData}
            disabled={isLoading}
            className="px-4 py-2 bg-slate-800 text-white text-xs font-semibold rounded-md hover:bg-slate-700 transition-colors disabled:opacity-50"
          >
            {isLoading ? '갱신 중...' : '새로고침'}
          </button>
        </div>
      </header>

      {/* Main 12-Column Layout */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-6 space-y-6">
        <main className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Left Column (col-span-3): Weather & Simulation controls */}
          <div className="lg:col-span-3 flex flex-col gap-4">
            {weather && (
              <WeatherCard
                weather={weather}
                activeTemp={activeTemp}
                activeHumidity={activeHumidity}
                activePrecip={activePrecip}
                activeHasMeal={activeHasMeal}
                isSimulating={isSimulating}
              />
            )}

            {/* Live Manual Meal Override (Visible only in Live Mode, if NEIS API isn't present) */}
            {!isSimulating && (
              <div className="p-4 bg-white border border-slate-200 rounded-xl shadow-sm flex flex-col gap-3">
                <div className="flex items-start gap-2.5">
                  <span className="text-lg">🍱</span>
                  <div>
                    <h4 className="text-xs font-bold text-slate-800">급식 일정 제어 (실시간)</h4>
                    <p className="text-[10px] text-slate-400 mt-0.5 leading-relaxed">
                      {isNeisSynced 
                        ? 'NEIS Open API에서 오늘 급식 여부가 실시간 동기화되었습니다.' 
                        : '수동 토글을 통해 급식 일정을 조작합니다.'}
                    </p>
                  </div>
                </div>
                <button
                  onClick={() => setLiveHasMeal(!liveHasMeal)}
                  className={`w-full text-xs font-bold py-2 rounded border transition-all duration-150 ${
                    liveHasMeal 
                      ? 'bg-red-50 text-red-700 border-red-200 hover:bg-red-100/70' 
                      : 'bg-slate-50 text-slate-500 border-slate-200 hover:bg-slate-100'
                  }`}
                >
                  {liveHasMeal ? '오늘 급식 실시함' : '오늘 급식 미실시'}
                </button>
              </div>
            )}

            <Simulator
              isSimulating={isSimulating}
              setIsSimulating={setIsSimulating}
              simTemp={simTemp}
              setSimTemp={setSimTemp}
              simHumidity={simHumidity}
              setSimHumidity={setSimHumidity}
              simPrecip={simPrecip}
              setSimPrecip={setSimPrecip}
              simHasMeal={simHasMeal}
              setSimHasMeal={setSimHasMeal}
              isNeisSynced={isNeisSynced}
            />
          </div>

          {/* Center Column (col-span-6): Interactive Map & Legends */}
          <div className="lg:col-span-6 flex flex-col gap-4">
            <SchoolMap
              calculatedRisks={calculatedRisks}
              selectedZoneId={selectedZoneId}
              onSelectZone={(id) => setSelectedZoneId(id)}
            />
            <RiskLegend />
          </div>

          {/* Right Column (col-span-3): Selected Zone Detailed Inspector */}
          <div className="lg:col-span-3 flex flex-col">
            <ZoneDetail selectedZone={selectedZone} />
          </div>
        </main>

        {/* Bottom Area: Analytics Charts */}
        <div className="border-t border-slate-200 pt-6">
          <RiskChart
            calculatedRisks={calculatedRisks}
            selectedZoneId={selectedZoneId}
            onSelectZone={(id) => setSelectedZoneId(id)}
          />
        </div>

        {/* Warning & Academic Constraints Footer disclaimer */}
        <div className="bg-amber-50/50 rounded-xl border border-amber-200 p-4 flex items-start gap-3 text-xs text-amber-800">
          <AlertTriangle className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
          <div className="space-y-1">
            <h4 className="font-bold">⚠️ 프로토타입 학술 및 사용 안내 고지</h4>
            <p className="leading-relaxed text-amber-700">
              본 웹앱은 실제 학교 내 바퀴벌레 유입이나 출몰을 확정적으로 판정하거나 실시간 포획을 진단하는 기능이 아닌, 
              <b>기상청 공개 기후 정보와 구역 특유의 은신 구조 취약도 가중치를 공식에 적용하여 환경 위험도를 지표화</b>하는 예방 교육용 프로토타입입니다. 
              학교 현장의 적극적인 환경 위생 가이드 수립을 보조하는 용도로만 열람해 주시기 바랍니다.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

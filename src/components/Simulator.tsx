import React from 'react';
import { Sliders, ToggleLeft, ToggleRight, Radio, Info } from 'lucide-react';

interface SimulatorProps {
  isSimulating: boolean;
  setIsSimulating: (val: boolean) => void;
  // Simulation Values
  simTemp: number;
  setSimTemp: (val: number) => void;
  simHumidity: number;
  setSimHumidity: (val: number) => void;
  simPrecip: number;
  setSimPrecip: (val: number) => void;
  simHasMeal: boolean;
  setSimHasMeal: (val: boolean) => void;
  // Fallback to auto meal detected (if any)
  isNeisSynced: boolean;
}

export const Simulator: React.FC<SimulatorProps> = ({
  isSimulating,
  setIsSimulating,
  simTemp,
  setSimTemp,
  simHumidity,
  setSimHumidity,
  simPrecip,
  setSimPrecip,
  simHasMeal,
  setSimHasMeal,
  isNeisSynced,
}) => {
  return (
    <div id="simulator-card" className="bg-white rounded-xl border border-slate-200 p-5 shadow-sm flex flex-col h-full justify-between">
      <div className="space-y-4">
        {/* Title */}
        <div>
          <h2 className="text-base font-bold text-slate-800 flex items-center gap-2">
            <Sliders className="w-5 h-5 text-indigo-500" />
            시뮬레이션 조절 패널
          </h2>
          <p className="text-xs text-slate-500">
            가상의 기상 및 환경 조작을 통해 실시간 위험 가중 변화를 모의 실험합니다.
          </p>
        </div>


        {/* Mode Selector Tab */}
        <div className="grid grid-cols-2 p-1 bg-slate-100 rounded-xl border border-slate-200/50">
          <button
            onClick={() => setIsSimulating(false)}
            className={`flex items-center justify-center gap-1.5 py-2 text-xs font-bold rounded-lg transition-all duration-150 ${
              !isSimulating
                ? 'bg-white text-blue-700 shadow-xs font-semibold'
                : 'text-gray-500 hover:text-gray-800'
            }`}
          >
            <Radio className="w-3.5 h-3.5" />
            실시간 데이터
          </button>
          <button
            onClick={() => setIsSimulating(true)}
            className={`flex items-center justify-center gap-1.5 py-2 text-xs font-bold rounded-lg transition-all duration-150 ${
              isSimulating
                ? 'bg-white text-indigo-700 shadow-xs font-semibold'
                : 'text-gray-500 hover:text-gray-800'
            }`}
          >
            <Sliders className="w-3.5 h-3.5" />
            직접 시뮬레이션
          </button>
        </div>

        {/* Informative Tip */}
        <div className="p-3 bg-slate-50 rounded-xl border border-gray-100 flex items-start gap-2 text-[11px] text-gray-500 leading-relaxed">
          <Info className="w-4 h-4 text-slate-400 shrink-0 mt-0.5" />
          <div>
            {!isSimulating ? (
              <span>
                현재 실시간 기상관측 정보와 {isNeisSynced ? '자동 동기화된 NEIS 급식 정보' : '수동 급식 토글'}를 기반으로 정밀 산출을 진행하고 있습니다.
              </span>
            ) : (
              <span>
                시뮬레이션 슬라이더를 조정하면, 환경 기반 위험 공식에 의해 구역별 색상 및 통계가 <b>실시간</b>으로 업데이트됩니다.
              </span>
            )}
          </div>
        </div>

        {/* Sliders (Conditional render or disabled) */}
        <div className={`space-y-4 pt-2 transition-opacity duration-200 ${!isSimulating ? 'opacity-40 pointer-events-none' : ''}`}>
          {/* Temperature */}
          <div className="space-y-1">
            <div className="flex justify-between text-xs font-medium text-gray-700">
              <span className="flex items-center gap-1">🌡️ 시뮬레이션 기온</span>
              <span className="font-mono font-bold text-indigo-600">{simTemp.toFixed(1)} °C</span>
            </div>
            <input
              type="range"
              min="-10"
              max="45"
              step="0.5"
              value={simTemp}
              onChange={(e) => setSimTemp(parseFloat(e.target.value))}
              disabled={!isSimulating}
              className="w-full h-2 bg-slate-100 rounded-lg appearance-none cursor-pointer accent-indigo-500"
            />
            <div className="flex justify-between text-[9px] text-gray-400">
              <span>겨울 (-10°C)</span>
              <span>최적 (25°C)</span>
              <span>폭염 (45°C)</span>
            </div>
          </div>

          {/* Humidity */}
          <div className="space-y-1">
            <div className="flex justify-between text-xs font-medium text-gray-700">
              <span className="flex items-center gap-1">💧 시뮬레이션 상대습도</span>
              <span className="font-mono font-bold text-indigo-600">{simHumidity} %</span>
            </div>
            <input
              type="range"
              min="0"
              max="100"
              step="1"
              value={simHumidity}
              onChange={(e) => setSimHumidity(parseInt(e.target.value, 10))}
              disabled={!isSimulating}
              className="w-full h-2 bg-slate-100 rounded-lg appearance-none cursor-pointer accent-indigo-500"
            />
            <div className="flex justify-between text-[9px] text-gray-400">
              <span>건조 (0%)</span>
              <span>쾌적 (50%)</span>
              <span>다습 (100%)</span>
            </div>
          </div>

          {/* Precipitation */}
          <div className="space-y-1">
            <div className="flex justify-between text-xs font-medium text-gray-700">
              <span className="flex items-center gap-1">🌧️ 시뮬레이션 강수량</span>
              <span className="font-mono font-bold text-indigo-600">{simPrecip.toFixed(1)} mm</span>
            </div>
            <input
              type="range"
              min="0"
              max="15"
              step="0.5"
              value={simPrecip}
              onChange={(e) => setSimPrecip(parseFloat(e.target.value))}
              disabled={!isSimulating}
              className="w-full h-2 bg-slate-100 rounded-lg appearance-none cursor-pointer accent-indigo-500"
            />
            <div className="flex justify-between text-[9px] text-gray-400">
              <span>맑음 (0mm)</span>
              <span>보통 (5mm)</span>
              <span>폭우 (15mm)</span>
            </div>
          </div>

          {/* Meal Status Toggle */}
          <div className="flex items-center justify-between p-3.5 bg-indigo-50/30 rounded-xl border border-indigo-100/50">
            <div className="space-y-0.5">
              <div className="text-xs font-bold text-gray-800">🍱 오늘 급식 유무</div>
              <p className="text-[10px] text-gray-400">급식실의 유기성 자원 유무를 설정합니다.</p>
            </div>
            <button
              onClick={() => setSimHasMeal(!simHasMeal)}
              disabled={!isSimulating}
              className="text-indigo-600 hover:text-indigo-800 transition-colors duration-150 shrink-0"
            >
              {simHasMeal ? (
                <ToggleRight className="w-11 h-11" />
              ) : (
                <ToggleLeft className="w-11 h-11 text-gray-300" />
              )}
            </button>
          </div>
        </div>
      </div>

      <div className="mt-5 pt-3 border-t border-gray-100 flex items-center justify-between">
        <span className="text-[10px] font-bold text-gray-400">시뮬레이션 전용 모드</span>
        <span className={`text-xs font-bold px-2 py-0.5 rounded-full ${
          isSimulating ? 'bg-indigo-100 text-indigo-700' : 'bg-gray-100 text-gray-400'
        }`}>
          {isSimulating ? '활성화' : '대기중'}
        </span>
      </div>
    </div>
  );
};

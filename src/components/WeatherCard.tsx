import React from 'react';
import { WeatherData } from '../types';
import { Cloud, Thermometer, Droplets, CloudRain, Utensils } from 'lucide-react';

interface WeatherCardProps {
  weather: WeatherData;
  activeTemp: number;
  activeHumidity: number;
  activePrecip: number;
  activeHasMeal: boolean;
  isSimulating: boolean;
}

export const WeatherCard: React.FC<WeatherCardProps> = ({
  weather,
  activeTemp,
  activeHumidity,
  activePrecip,
  activeHasMeal,
  isSimulating,
}) => {
  return (
    <section id="current-weather-section" className="bg-white border border-slate-200 rounded-xl p-4 shadow-sm">
      <div className="flex items-center justify-between mb-3.5">
        <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider flex items-center gap-2">
          <Cloud className="w-4 h-4 text-blue-500" />
          현재 분석 환경 정보
        </h3>
        <span className={`px-2 py-0.5 text-[10px] rounded font-bold ${
          isSimulating ? 'bg-indigo-50 text-indigo-700 border border-indigo-100' : 'bg-emerald-50 text-emerald-700 border border-emerald-100'
        }`}>
          {isSimulating ? '시뮬레이션 모드' : '실시간 모드'}
        </span>
      </div>
      
      <div className="grid grid-cols-2 gap-3">
        <div className="bg-slate-50 border border-slate-100 rounded-lg p-3 flex flex-col justify-between">
          <p className="text-[10px] text-slate-500 font-medium flex items-center gap-1">
            <Thermometer className="w-3 h-3 text-red-500" /> 기온
          </p>
          <p className="text-xl font-bold mt-1 text-slate-800 font-mono">
            {activeTemp.toFixed(1)}°C
          </p>
        </div>
        
        <div className="bg-slate-50 border border-slate-100 rounded-lg p-3 flex flex-col justify-between">
          <p className="text-[10px] text-slate-500 font-medium flex items-center gap-1">
            <Droplets className="w-3 h-3 text-blue-500" /> 습도
          </p>
          <p className="text-xl font-bold mt-1 text-slate-800 font-mono">
            {activeHumidity}%
          </p>
        </div>
        
        <div className="bg-slate-50 border border-slate-100 rounded-lg p-3 flex flex-col justify-between">
          <p className="text-[10px] text-slate-500 font-medium flex items-center gap-1">
            <CloudRain className="w-3 h-3 text-sky-500" /> 강수량
          </p>
          <p className="text-xl font-bold mt-1 text-slate-800 font-mono">
            {activePrecip.toFixed(1)}mm
          </p>
        </div>
        
        <div className="bg-slate-50 border border-slate-100 rounded-lg p-3 flex flex-col justify-between">
          <p className="text-[10px] text-slate-500 font-medium flex items-center gap-1">
            <Utensils className="w-3 h-3 text-orange-500" /> 급식 운영
          </p>
          <p className={`text-xl font-bold mt-1 ${activeHasMeal ? 'text-orange-600' : 'text-slate-400'}`}>
            {activeHasMeal ? '운영중' : '미운영'}
          </p>
        </div>
      </div>
    </section>
  );
};


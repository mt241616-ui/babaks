import React from 'react';
import { CalculatedZoneRisk, ZoneId } from '../types';
import { School, Utensils, Droplets, Dumbbell, Compass, HelpCircle } from 'lucide-react';

interface SchoolMapProps {
  calculatedRisks: CalculatedZoneRisk[];
  selectedZoneId: ZoneId | null;
  onSelectZone: (id: ZoneId) => void;
}

export const SchoolMap: React.FC<SchoolMapProps> = ({
  calculatedRisks,
  selectedZoneId,
  onSelectZone,
}) => {
  // Map risk level to Tailwind CSS and SVG color tokens
  const getZoneColors = (risk: CalculatedZoneRisk, isSelected: boolean) => {
    const level = risk.riskLevel;
    let bgClass = '';
    let borderClass = '';
    let textClass = '';
    let badgeBgClass = '';

    switch (level) {
      case '낮음':
        bgClass = isSelected ? 'fill-emerald-100' : 'fill-emerald-50 hover:fill-emerald-100/60';
        borderClass = 'stroke-emerald-500';
        textClass = 'text-emerald-700';
        badgeBgClass = 'bg-emerald-500 text-white border border-emerald-600';
        break;
      case '보통':
        bgClass = isSelected ? 'fill-amber-100' : 'fill-amber-50 hover:fill-amber-100/60';
        borderClass = 'stroke-amber-400';
        textClass = 'text-amber-700';
        badgeBgClass = 'bg-amber-400 text-slate-900 border border-amber-500';
        break;
      case '높음':
        bgClass = isSelected ? 'fill-orange-100' : 'fill-orange-50 hover:fill-orange-100/60';
        borderClass = 'stroke-orange-500';
        textClass = 'text-orange-700';
        badgeBgClass = 'bg-orange-500 text-white border border-orange-600';
        break;
      case '매우 높음':
        bgClass = isSelected ? 'fill-red-100' : 'fill-red-50 hover:fill-red-100/60';
        borderClass = 'stroke-red-500';
        textClass = 'text-red-700';
        badgeBgClass = 'bg-red-500 text-white border border-red-600';
        break;
    }

    return { bgClass, borderClass, textClass, badgeBgClass };
  };

  const getIcon = (id: ZoneId, className: string) => {
    switch (id) {
      case 'main_building':
        return <School className={className} />;
      case 'annex':
        return <School className={className} />;
      case 'cafeteria':
        return <Utensils className={className} />;
      case 'gym':
        return <Dumbbell className={className} />;
      case 'restroom_drain':
        return <Droplets className={className} />;
      case 'playground_outer':
        return <Compass className={className} />;
      default:
        return <HelpCircle className={className} />;
    }
  };

  // Helper to find calculated values by zone ID
  const getRiskForZone = (id: ZoneId) => {
    return calculatedRisks.find((r) => r.id === id) || {
      id,
      name: '',
      totalScore: 0,
      riskLevel: '낮음' as const,
      reason: '',
      recommendation: '',
    };
  };

  return (
    <div id="school-map-card" className="bg-white rounded-xl border border-slate-200 p-5 shadow-sm flex flex-col h-full">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-4">
        <div>
          <h2 className="text-base font-bold text-slate-800 flex items-center gap-2">
            🏫 학교 환경 위험도 지도
          </h2>
          <p className="text-xs text-slate-500">
            구역을 클릭하면 우측 상세 패널에서 정보와 권장 행동을 볼 수 있습니다.
          </p>
        </div>
        <div className="flex items-center gap-2.5 text-[11px] font-medium text-slate-500">
          <span className="flex items-center gap-1"><span className="w-2.5 h-2.5 rounded-sm bg-emerald-500 inline-block"></span>낮음</span>
          <span className="flex items-center gap-1"><span className="w-2.5 h-2.5 rounded-sm bg-amber-400 inline-block"></span>보통</span>
          <span className="flex items-center gap-1"><span className="w-2.5 h-2.5 rounded-sm bg-orange-500 inline-block"></span>높음</span>
          <span className="flex items-center gap-1"><span className="w-2.5 h-2.5 rounded-sm bg-red-500 inline-block"></span>매우높음</span>
        </div>
      </div>


      {/* SVG Container */}
      <div className="relative w-full aspect-[8/5.2] border border-gray-200 bg-slate-50/50 rounded-xl overflow-hidden shadow-inner flex items-center justify-center">
        <svg
          viewBox="0 0 800 520"
          className="w-full h-full select-none"
          xmlns="http://www.w3.org/2000/svg"
        >
          {/* Grid lines in background */}
          <defs>
            <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
              <path d="M 40 0 L 0 0 0 40" fill="none" stroke="rgba(226, 232, 240, 0.4)" strokeWidth="1" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#grid)" />

          {/* Compass / Outer environment markings */}
          <text x="35" y="505" className="fill-gray-300 font-mono text-[10px] font-semibold tracking-wider">CAMPUS OVERVIEW GEOMETRIC MAP v2.0</text>

          {/* Geometric Connector Lines */}
          {/* Vertical Connectors */}
          <line x1="115" y1="240" x2="190" y2="280" stroke="#cbd5e1" strokeWidth="2" strokeDasharray="4,4" opacity="0.6" />
          <line x1="370" y1="240" x2="475" y2="280" stroke="#cbd5e1" strokeWidth="2" strokeDasharray="4,4" opacity="0.6" />
          <line x1="655" y1="240" x2="685" y2="280" stroke="#cbd5e1" strokeWidth="2" strokeDasharray="4,4" opacity="0.6" />
          
          {/* Horizontal Connectors */}
          <line x1="200" y1="135" x2="225" y2="135" stroke="#cbd5e1" strokeWidth="2" strokeDasharray="4,4" opacity="0.6" />
          <line x1="515" y1="135" x2="540" y2="135" stroke="#cbd5e1" strokeWidth="2" strokeDasharray="4,4" opacity="0.6" />
          <line x1="350" y1="385" x2="370" y2="385" stroke="#cbd5e1" strokeWidth="2" strokeDasharray="4,4" opacity="0.6" />
          <line x1="580" y1="385" x2="600" y2="385" stroke="#cbd5e1" strokeWidth="2" strokeDasharray="4,4" opacity="0.6" />

          {/* ROW 1 - COLUMN 1: 별관 (Annex) */}
          {(() => {
            const risk = getRiskForZone('annex');
            const isSelected = selectedZoneId === 'annex';
            const colors = getZoneColors(risk as CalculatedZoneRisk, isSelected);
            return (
              <g id="zone-annex" className="cursor-pointer" onClick={() => onSelectZone('annex')}>
                <rect
                  x="30"
                  y="30"
                  width="170"
                  height="210"
                  rx="12"
                  className={`${colors.bgClass} ${colors.borderClass} transition-colors duration-200`}
                  strokeWidth={isSelected ? "3.5" : "1.5"}
                />
                {/* Architectural wings lines */}
                <rect x="30" y="50" width="10" height="130" fill="rgba(0,0,0,0.03)" />
                <rect x="190" y="50" width="10" height="130" fill="rgba(0,0,0,0.03)" />

                <foreignObject x="40" y="50" width="150" height="170">
                  <div className="flex flex-col items-center justify-center h-full text-center">
                    <span className="p-1.5 rounded-lg bg-white/90 shadow-xs mb-1.5 border border-slate-100">
                      {getIcon('annex', 'w-4 h-4 text-blue-600')}
                    </span>
                    <span className="font-bold text-sm text-gray-800">{risk.name}</span>
                    <p className="text-[9px] text-gray-400 mt-0.5">특별교실/컴퓨터실</p>
                    <span className={`text-[10px] px-1.5 py-0.5 rounded-full font-bold mt-2.5 ${colors.badgeBgClass}`}>
                      {risk.totalScore.toFixed(0)}점 ({risk.riskLevel})
                    </span>
                  </div>
                </foreignObject>
              </g>
            );
          })()}

          {/* ROW 1 - COLUMN 2: 본관 (Main Building) */}
          {(() => {
            const risk = getRiskForZone('main_building');
            const isSelected = selectedZoneId === 'main_building';
            const colors = getZoneColors(risk as CalculatedZoneRisk, isSelected);
            return (
              <g id="zone-main_building" className="cursor-pointer" onClick={() => onSelectZone('main_building')}>
                <rect
                  x="225"
                  y="30"
                  width="290"
                  height="210"
                  rx="12"
                  className={`${colors.bgClass} ${colors.borderClass} transition-colors duration-200`}
                  strokeWidth={isSelected ? "3.5" : "1.5"}
                />
                {/* Roof pattern decoration */}
                <line x1="225" y1="40" x2="515" y2="40" stroke="rgba(0,0,0,0.05)" strokeWidth="4" />
                <rect x="245" y="30" width="35" height="5" fill="#f87171" opacity="0.8" />
                <rect x="352.5" y="30" width="35" height="5" fill="#f87171" opacity="0.8" />
                <rect x="460" y="30" width="35" height="5" fill="#f87171" opacity="0.8" />

                <foreignObject x="235" y="50" width="270" height="170">
                  <div className="flex flex-col items-center justify-center h-full text-center">
                    <span className="p-1.5 rounded-lg bg-white/90 shadow-xs mb-1.5 border border-slate-100">
                      {getIcon('main_building', 'w-4 h-4 text-slate-700')}
                    </span>
                    <span className="font-bold text-sm text-gray-800">{risk.name}</span>
                    <p className="text-[9px] text-gray-400 mt-0.5">교무실/기초학습관</p>
                    <span className={`text-[10px] px-1.5 py-0.5 rounded-full font-bold mt-2.5 ${colors.badgeBgClass}`}>
                      {risk.totalScore.toFixed(0)}점 ({risk.riskLevel})
                    </span>
                  </div>
                </foreignObject>
              </g>
            );
          })()}

          {/* ROW 1 - COLUMN 3: 화장실 및 배수구 구역 (Toilet / Drain) */}
          {(() => {
            const risk = getRiskForZone('restroom_drain');
            const isSelected = selectedZoneId === 'restroom_drain';
            const colors = getZoneColors(risk as CalculatedZoneRisk, isSelected);
            return (
              <g id="zone-restroom_drain" className="cursor-pointer" onClick={() => onSelectZone('restroom_drain')}>
                <rect
                  x="540"
                  y="30"
                  width="230"
                  height="210"
                  rx="12"
                  className={`${colors.bgClass} ${colors.borderClass} transition-colors duration-200`}
                  strokeWidth={isSelected ? "3.5" : "1.5"}
                />
                {/* Water pipe details inside restroom drain box */}
                <rect x="540" y="80" width="230" height="4" fill="rgba(0,0,0,0.04)" />
                <circle cx="575" cy="180" r="8" fill="#94a3b8" opacity="0.3" />
                <circle cx="655" cy="180" r="8" fill="#94a3b8" opacity="0.3" />
                <circle cx="735" cy="180" r="8" fill="#94a3b8" opacity="0.3" />

                <foreignObject x="550" y="50" width="210" height="150">
                  <div className="flex flex-col items-center justify-center h-full text-center">
                    <span className="p-1.5 rounded-lg bg-white/90 shadow-xs mb-1.5 border border-slate-100">
                      {getIcon('restroom_drain', 'w-4 h-4 text-sky-500')}
                    </span>
                    <span className="font-bold text-sm text-gray-800">{risk.name}</span>
                    <p className="text-[9px] text-gray-400 mt-0.5">상시 배수/공동시설</p>
                    <span className={`text-[10px] px-1.5 py-0.5 rounded-full font-bold mt-2.5 ${colors.badgeBgClass}`}>
                      {risk.totalScore.toFixed(0)}점 ({risk.riskLevel})
                    </span>
                  </div>
                </foreignObject>
              </g>
            );
          })()}

          {/* ROW 2 - COLUMN 1: 운동장 및 외곽 (Playground & Outer) */}
          {(() => {
            const risk = getRiskForZone('playground_outer');
            const isSelected = selectedZoneId === 'playground_outer';
            const colors = getZoneColors(risk as CalculatedZoneRisk, isSelected);
            return (
              <g id="zone-playground_outer" className="cursor-pointer" onClick={() => onSelectZone('playground_outer')}>
                {/* Outer Field shape */}
                <rect
                  x="30"
                  y="280"
                  width="320"
                  height="210"
                  rx="16"
                  className={`${colors.bgClass} ${colors.borderClass} transition-colors duration-200`}
                  strokeWidth={isSelected ? "3.5" : "1.5"}
                />
                {/* Track design inside playground */}
                <rect
                  x="45"
                  y="295"
                  width="290"
                  height="180"
                  rx="90"
                  fill="none"
                  stroke="#e2e8f0"
                  strokeWidth="8"
                  opacity="0.6"
                />
                <rect
                  x="55"
                  y="305"
                  width="270"
                  height="160"
                  rx="80"
                  fill="none"
                  stroke="white"
                  strokeWidth="1.5"
                  strokeDasharray="5,5"
                  opacity="0.8"
                />
                <circle cx="190" cy="385" r="25" fill="none" stroke="white" strokeWidth="1.5" opacity="0.6" />
                
                {/* Label and score badge */}
                <foreignObject x="40" y="300" width="300" height="170">
                  <div className="flex flex-col items-center justify-center h-full text-center">
                    <span className="p-1 rounded-lg bg-white/90 shadow-xs mb-1.5 border border-slate-100">
                      {getIcon('playground_outer', 'w-4 h-4 text-emerald-600')}
                    </span>
                    <span className="font-bold text-sm text-gray-800">{risk.name}</span>
                    <p className="text-[9px] text-gray-400 mt-0.5">외부 수림/체육용지</p>
                    <span className={`text-[10px] px-1.5 py-0.5 rounded-full font-bold mt-2.5 ${colors.badgeBgClass}`}>
                      {risk.totalScore.toFixed(0)}점 ({risk.riskLevel})
                    </span>
                  </div>
                </foreignObject>
              </g>
            );
          })()}

          {/* ROW 2 - COLUMN 2: 체육관 (Gym) */}
          {(() => {
            const risk = getRiskForZone('gym');
            const isSelected = selectedZoneId === 'gym';
            const colors = getZoneColors(risk as CalculatedZoneRisk, isSelected);
            return (
              <g id="zone-gym" className="cursor-pointer" onClick={() => onSelectZone('gym')}>
                <rect
                  x="370"
                  y="280"
                  width="210"
                  height="210"
                  rx="12"
                  className={`${colors.bgClass} ${colors.borderClass} transition-colors duration-200`}
                  strokeWidth={isSelected ? "3.5" : "1.5"}
                />
                {/* Curved roof path representation */}
                <path d="M 370 300 Q 475 270 580 300" fill="none" stroke="rgba(0,0,0,0.08)" strokeWidth="3" />

                <foreignObject x="370" y="300" width="210" height="170">
                  <div className="flex flex-col items-center justify-center h-full text-center">
                    <span className="p-1.5 rounded-lg bg-white/90 shadow-xs mb-1.5 border border-slate-100">
                      {getIcon('gym', 'w-4 h-4 text-orange-600')}
                    </span>
                    <span className="font-bold text-sm text-gray-800">{risk.name}</span>
                    <p className="text-[9px] text-gray-400 mt-0.5">다목적 실내체육관</p>
                    <span className={`text-[10px] px-1.5 py-0.5 rounded-full font-bold mt-2.5 ${colors.badgeBgClass}`}>
                      {risk.totalScore.toFixed(0)}점 ({risk.riskLevel})
                    </span>
                  </div>
                </foreignObject>
              </g>
            );
          })()}

          {/* ROW 2 - COLUMN 3: 급식실 (Cafeteria) */}
          {(() => {
            const risk = getRiskForZone('cafeteria');
            const isSelected = selectedZoneId === 'cafeteria';
            const colors = getZoneColors(risk as CalculatedZoneRisk, isSelected);
            return (
              <g id="zone-cafeteria" className="cursor-pointer" onClick={() => onSelectZone('cafeteria')}>
                <rect
                  x="600"
                  y="280"
                  width="170"
                  height="210"
                  rx="12"
                  className={`${colors.bgClass} ${colors.borderClass} transition-colors duration-200`}
                  strokeWidth={isSelected ? "3.5" : "1.5"}
                />
                {/* Chimney or vents decoration */}
                <rect x="740" y="265" width="20" height="15" fill="#94a3b8" rx="2" />
                <circle cx="750" cy="260" r="3" fill="#cbd5e1" opacity="0.6" />

                <foreignObject x="600" y="300" width="170" height="170">
                  <div className="flex flex-col items-center justify-center h-full text-center">
                    <div className="flex items-center justify-center gap-1.5 mb-1.5">
                      <span className="p-1.5 rounded-lg bg-white/90 shadow-xs border border-slate-100">
                        {getIcon('cafeteria', 'w-4 h-4 text-red-600')}
                      </span>
                      {risk.hasMeal && (
                        <span className="animate-pulse bg-red-100 text-red-700 text-[9px] font-extrabold px-1.5 py-0.5 rounded border border-red-200">
                          급식중
                        </span>
                      )}
                    </div>
                    <span className="font-bold text-sm text-gray-800">{risk.name}</span>
                    <p className="text-[9px] text-gray-400 mt-0.5">학생 및 교직원 식당</p>
                    <span className={`text-[10px] px-1.5 py-0.5 rounded-full font-bold mt-2.5 ${colors.badgeBgClass}`}>
                      {risk.totalScore.toFixed(0)}점 ({risk.riskLevel})
                    </span>
                  </div>
                </foreignObject>
              </g>
            );
          })()}
        </svg>
      </div>
    </div>
  );
};

import React from 'react';
import { CalculatedZoneRisk } from '../types';

interface RiskChartProps {
  calculatedRisks: CalculatedZoneRisk[];
  selectedZoneId: string | null;
  onSelectZone: (id: any) => void;
}

export const RiskChart: React.FC<RiskChartProps> = ({
  calculatedRisks,
  selectedZoneId,
  onSelectZone,
}) => {
  // Find currently selected zone (or default to the highest risk zone if none selected)
  const activeZone =
    calculatedRisks.find((r) => r.id === selectedZoneId) ||
    [...calculatedRisks].sort((a, b) => b.totalScore - a.totalScore)[0];

  // Map risk level to color
  const getLevelColorClass = (score: number) => {
    if (score <= 29) return 'bg-emerald-500';
    if (score <= 54) return 'bg-amber-400';
    if (score <= 74) return 'bg-orange-500';
    return 'bg-red-500';
  };

  // Weighted factor contributions for the active/selected zone
  const factorContributions = [
    {
      name: '습도 점수 (가중치 35%)',
      rawScore: activeZone?.humidityScore || 0,
      weightedContribution: (activeZone?.humidityScore || 0) * 0.35,
      maxPossible: 35,
      colorClass: 'bg-blue-500',
      emoji: '💧',
    },
    {
      name: '온도 점수 (가중치 25%)',
      rawScore: activeZone?.temperatureScore || 0,
      weightedContribution: (activeZone?.temperatureScore || 0) * 0.25,
      maxPossible: 25,
      colorClass: 'bg-rose-500',
      emoji: '🌡️',
    },
    {
      name: '강수 점수 (가중치 15%)',
      rawScore: activeZone?.precipitationScore || 0,
      weightedContribution: (activeZone?.precipitationScore || 0) * 0.15,
      maxPossible: 15,
      colorClass: 'bg-sky-500',
      emoji: '🌧️',
    },
    {
      name: '급식 운영 (가중치 10%)',
      rawScore: activeZone?.mealScore || 0,
      weightedContribution: (activeZone?.mealScore || 0) * 0.1,
      maxPossible: 10,
      colorClass: 'bg-amber-500',
      emoji: '🍱',
    },
    {
      name: '구역 취약성 (가중치 15%)',
      rawScore: activeZone?.zoneBaseScore || 0,
      weightedContribution: (activeZone?.zoneBaseScore || 0) * 0.15,
      maxPossible: 15,
      colorClass: 'bg-indigo-500',
      emoji: '🏫',
    },
  ];

  return (
    <div id="risk-statistics-section" className="grid grid-cols-1 lg:grid-cols-2 gap-6">
      {/* Chart 1: 구역별 환경 위험점수 비교 */}
      <div className="bg-white rounded-xl border border-slate-200 p-5 shadow-sm flex flex-col justify-between">
        <div>
          <h3 className="text-sm font-bold text-slate-800 flex items-center gap-2">
            📊 구역별 환경 위험점수 비교
          </h3>
          <p className="text-xs text-slate-500 mt-0.5">
            전체 6개 구역의 종합 위해 지표를 막대로 시각화합니다. (클릭 시 세부 선택)
          </p>
        </div>

        {/* Custom Responsive Vertical Bar Chart */}
        <div className="mt-6 flex items-end justify-between h-48 border-b border-slate-200 pb-2 px-2 relative">
          {/* Background guide lines */}
          <div className="absolute inset-x-0 top-0 h-px border-t border-dashed border-slate-100" />
          <div className="absolute inset-x-0 top-1/4 h-px border-t border-dashed border-slate-100" />
          <div className="absolute inset-x-0 top-2/4 h-px border-t border-dashed border-slate-100" />
          <div className="absolute inset-x-0 top-3/4 h-px border-t border-dashed border-slate-100" />

          {calculatedRisks.map((zone) => {
            const isSelected = selectedZoneId === zone.id;
            const barHeight = `${zone.totalScore}%`;
            return (
              <div
                key={zone.id}
                onClick={() => onSelectZone(zone.id)}
                className="flex flex-col items-center flex-1 cursor-pointer group px-1 z-10 animate-fade-in"
              >
                {/* Score popover on hover */}
                <div className="opacity-0 group-hover:opacity-100 transition-opacity duration-200 absolute mb-2 bg-slate-800 text-white text-[10px] py-1 px-2 rounded font-mono shadow-md -translate-y-12 pointer-events-none">
                  {zone.totalScore.toFixed(1)}점
                </div>

                {/* Bar */}
                <div className="w-full max-w-[28px] h-32 flex items-end bg-slate-50 rounded-t overflow-hidden border border-slate-100">
                  <div
                    style={{ height: barHeight }}
                    className={`w-full ${getLevelColorClass(
                      zone.totalScore
                    )} rounded-t-sm transition-all duration-500 ${
                      isSelected
                        ? 'ring-2 ring-indigo-500 ring-offset-1 opacity-100 scale-x-105'
                        : 'opacity-85 hover:opacity-100'
                    }`}
                  />
                </div>

                {/* Short Name Label */}
                <span className={`text-[10px] font-bold mt-2 truncate max-w-[55px] ${
                  isSelected ? 'text-indigo-600' : 'text-slate-600'
                }`}>
                  {zone.name}
                </span>
                
                {/* Score summary in small code */}
                <span className="text-[9px] font-mono font-medium text-slate-400 mt-0.5">
                  {zone.totalScore.toFixed(0)}점
                </span>
              </div>
            );
          })}
        </div>

        <div className="text-[10px] text-slate-400 mt-3 text-center font-medium">
          * 각 막대는 0점에서 최대 100점 척도를 따르며 위험 구역일수록 붉은색에 가깝습니다.
        </div>
      </div>

      {/* Chart 2: 위험요인 기여도 막대그래프 */}
      <div className="bg-white rounded-xl border border-slate-200 p-5 shadow-sm flex flex-col justify-between">
        <div>
          <h3 className="text-sm font-bold text-slate-800 flex items-center gap-2">
            🧭 구역 내 실질 기여도 ({activeZone?.name || '본관'} 기준)
          </h3>
          <p className="text-xs text-slate-500 mt-0.5">
            현재 점수 중 기상 요소 및 시설 취약점 가중 비율을 분해 분석합니다.
          </p>
        </div>

        {/* Horizontal Factor Gauge Bars */}
        <div className="mt-5 space-y-3">
          {factorContributions.map((factor, index) => {
            const pctOfMax = (factor.weightedContribution / factor.maxPossible) * 100;
            return (
              <div key={index} className="space-y-1">
                <div className="flex justify-between text-[11px] font-bold text-slate-600">
                  <span className="flex items-center gap-1.5">
                    <span className="text-xs shrink-0">{factor.emoji}</span>
                    {factor.name}
                  </span>
                  <span className="font-mono text-slate-400 text-[10px]">
                    <b className="text-slate-700 font-bold">{factor.weightedContribution.toFixed(1)}점</b> / {factor.maxPossible}점 만점
                  </span>
                </div>
                
                <div className="w-full bg-slate-100 h-2.5 rounded-full overflow-hidden flex border border-slate-200/40">
                  <div
                    style={{ width: `${(factor.weightedContribution / 100) * 100}%` }}
                    className={`h-full ${factor.colorClass} transition-all duration-500 rounded-full`}
                  />
                </div>
              </div>
            );
          })}
        </div>

        {/* Total Sum Verification */}
        <div className="mt-4 pt-3 border-t border-dashed border-slate-200 flex items-center justify-between text-xs font-bold text-slate-700">
          <span>기여 요소 가중 총합</span>
          <span className="font-mono text-indigo-600 text-sm font-black">
            {factorContributions.reduce((acc, c) => acc + c.weightedContribution, 0).toFixed(1)} / 100 점
          </span>
        </div>
      </div>
    </div>
  );
};

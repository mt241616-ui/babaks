import React from 'react';
import { CalculatedZoneRisk } from '../types';
import { Shield } from 'lucide-react';

interface ZoneDetailProps {
  selectedZone: CalculatedZoneRisk | null;
}

// Lookup for specific area characteristics to enhance geometric balance detail
const ZONE_SPECS: Record<string, { feature: string; weakPoint: string }> = {
  main_building: { feature: '일반 교실, 교무실', weakPoint: '출입문 하부, 창문 문틀' },
  annex: { feature: '특별활동실, 전산실', weakPoint: '컴퓨터 하부 전선관, 배선 틈' },
  cafeteria: { feature: '음식물 가공 및 세척실', weakPoint: '배수구 그리스트랩, 벽 틈새' },
  gym: { feature: '대형 밀폐 체육관', weakPoint: '환기 댐퍼구, 문틈 고무패킹' },
  restroom_drain: { feature: '고온다습 하수관 구조', weakPoint: '하수 트랩 부식부, 세면대 배수구' },
  playground_outer: { feature: '실외 토양 및 수림지대', weakPoint: '낙엽 적재함, 분리수거장 외곽' },
};

export const ZoneDetail: React.FC<ZoneDetailProps> = ({ selectedZone }) => {
  if (!selectedZone) {
    return (
      <div className="bg-white rounded-xl border border-slate-200 p-6 shadow-sm flex flex-col items-center justify-center text-center h-full min-h-[350px]">
        <div className="w-12 h-12 rounded-full bg-slate-50 border border-slate-100 flex items-center justify-center text-slate-400 mb-4 animate-pulse">
          <Shield className="w-6 h-6" />
        </div>
        <h3 className="text-sm font-bold text-slate-700">구역 미선택</h3>
        <p className="text-xs text-slate-400 max-w-xs mt-2 leading-relaxed">
          지도 또는 통계에서 구역을 클릭하면 실시간 환경 분석과 방제 행동 가이드를 열람할 수 있습니다.
        </p>
      </div>
    );
  }

  const {
    id,
    name,
    totalScore,
    riskLevel,
    reason,
    recommendation,
  } = selectedZone;

  // Level-specific styles matching Geometric Balance colors
  const getThemeTokens = (level: string) => {
    switch (level) {
      case '낮음':
        return {
          textColor: 'text-emerald-600',
          bgColor: 'bg-emerald-50',
          borderColor: 'border-emerald-100',
          titleColor: 'text-emerald-700',
          bulletColor: 'text-emerald-600',
        };
      case '보통':
        return {
          textColor: 'text-amber-600',
          bgColor: 'bg-amber-50',
          borderColor: 'border-amber-100',
          titleColor: 'text-amber-700',
          bulletColor: 'text-amber-600',
        };
      case '높음':
        return {
          textColor: 'text-orange-500',
          bgColor: 'bg-orange-50',
          borderColor: 'border-orange-100',
          titleColor: 'text-orange-700',
          bulletColor: 'text-orange-600',
        };
      case '매우 높음':
        return {
          textColor: 'text-red-600',
          bgColor: 'bg-red-50',
          borderColor: 'border-red-100',
          titleColor: 'text-red-700',
          bulletColor: 'text-red-600',
        };
      default:
        return {
          textColor: 'text-slate-600',
          bgColor: 'bg-slate-50',
          borderColor: 'border-slate-100',
          titleColor: 'text-slate-700',
          bulletColor: 'text-slate-600',
        };
    }
  };

  const tokens = getThemeTokens(riskLevel);
  const spec = ZONE_SPECS[id] || { feature: '일반 구역', weakPoint: '외곽 취약부' };

  // Parse list of recommendations if possible
  const bulletPoints = recommendation
    ? recommendation.split('\n').map(line => line.replace(/^-\s*/, '').trim()).filter(line => line.length > 0)
    : [];

  return (
    <section id="zone-detail-panel" className="bg-white border border-slate-200 rounded-xl p-5 shadow-sm h-full flex flex-col justify-between">
      <div>
        <h3 className="text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-4">구역 상세 정보</h3>
        
        {/* Large Score Indicator */}
        <div className="mb-6">
          <h2 className="text-2xl font-black text-slate-800 tracking-tight">{name}</h2>
          <div className="flex items-center gap-3 mt-1.5">
            <span className={`text-4xl font-black font-mono ${tokens.textColor}`}>
              {totalScore.toFixed(0)}
            </span>
            <div className="flex flex-col justify-center">
              <span className={`font-bold text-xs ${tokens.textColor}`}>{riskLevel}</span>
              <span className="text-[9px] text-slate-400 font-medium">현재 환경 위험도 점수</span>
            </div>
          </div>
        </div>

        {/* Info blocks */}
        <div className="space-y-5 overflow-y-auto pr-1">
          <div>
            <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1.5">위험 요인 분석</p>
            <p className="text-xs leading-relaxed text-slate-600 bg-slate-50/50 p-3 rounded-lg border border-slate-100 italic">
              "{reason}"
            </p>
          </div>

          <div className="grid grid-cols-2 gap-3 text-[11px] pt-1">
            <div className="border-l-2 border-slate-200 pl-2">
              <span className="text-slate-400 text-[10px] font-medium block">구역 특성</span>
              <p className="font-bold text-slate-700 mt-0.5">{spec.feature}</p>
            </div>
            <div className="border-l-2 border-slate-200 pl-2">
              <span className="text-slate-400 text-[10px] font-medium block">취약 포인트</span>
              <p className="font-bold text-slate-700 mt-0.5">{spec.weakPoint}</p>
            </div>
          </div>
        </div>
      </div>

      {/* Recommended Action Actionable Alert */}
      <div className={`mt-6 p-4 rounded-lg border ${tokens.bgColor} ${tokens.borderColor}`}>
        <p className={`text-[11px] font-bold ${tokens.titleColor} mb-2`}>추천 방제 행동</p>
        {bulletPoints.length > 0 ? (
          <ul className={`text-[11px] ${tokens.bulletColor} space-y-1.5 list-disc list-inside`}>
            {bulletPoints.map((point, index) => (
              <li key={index} className="leading-relaxed">{point}</li>
            ))}
          </ul>
        ) : (
          <p className={`text-[11px] ${tokens.bulletColor} leading-relaxed`}>{recommendation}</p>
        )}
      </div>
    </section>
  );
};


import React from 'react';
import { RiskLevel } from '../types';

interface LegendItemProps {
  level: RiskLevel;
  range: string;
  bgColor: string;
  textColor: string;
  description: string;
}

const LegendItem: React.FC<LegendItemProps> = ({ level, range, bgColor, textColor, description }) => (
  <div className="flex items-start gap-3 p-2.5 rounded-lg border border-slate-200 bg-white shadow-sm">
    <div className={`flex items-center justify-center w-24 h-7 text-xs font-bold rounded-md ${bgColor} ${textColor} shrink-0 border border-slate-200/50`}>
      {level} ({range})
    </div>
    <div className="text-xs text-slate-600 leading-relaxed font-medium">
      {description}
    </div>
  </div>
);

export const RiskLegend: React.FC = () => {
  return (
    <div className="bg-slate-50 border border-slate-200 rounded-xl p-4 shadow-sm">
      <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-3">
        환경 위험도 단계 및 설명
      </h3>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
        <LegendItem
          level="낮음"
          range="0 ~ 29"
          bgColor="bg-emerald-100"
          textColor="text-emerald-800"
          description="바퀴벌레가 생존하거나 번식하기 어려운 기상 환경으로 서식 가능성이 매우 제한적입니다."
        />
        <LegendItem
          level="보통"
          range="30 ~ 54"
          bgColor="bg-amber-100"
          textColor="text-amber-800"
          description="활동에 특별한 지장은 없으나 적극적인 서식 증가 요인은 관찰되지 않는 완만한 수준의 상태입니다."
        />
        <LegendItem
          level="높음"
          range="55 ~ 74"
          bgColor="bg-orange-100"
          textColor="text-orange-800"
          description="고온 다습함이나 급식/강수 등 유인 요인이 증가하여 적극적인 예방 및 위생 정비가 요구되는 단계입니다."
        />
        <LegendItem
          level="매우 높음"
          range="75 ~ 100"
          bgColor="bg-red-100"
          textColor="text-red-800"
          description="바퀴벌레 번식과 실내 유입에 완벽한 고온 고습 조건이며, 즉각적인 하수 트랩 및 틈새 차단이 강조됩니다."
        />
      </div>
    </div>
  );
};

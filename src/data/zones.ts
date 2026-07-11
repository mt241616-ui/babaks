import { ZoneData } from '../types';

export const SCHOOL_ZONES: ZoneData[] = [
  {
    id: 'main_building',
    name: '본관',
    baseScore: 55,
    characteristics: '교실, 교무실, 행정실 등이 있으며 건물 내부 틈새, 온수 배관, 창고 등이 주요 위험 요인입니다.'
  },
  {
    id: 'annex',
    name: '별관',
    baseScore: 45,
    characteristics: '과학실, 미술실 등 특별실 위주로 구성되어 있어 틈새 관리가 요구됩니다.'
  },
  {
    id: 'cafeteria',
    name: '급식실',
    baseScore: 90,
    characteristics: '음식물 자원과 조리 과정의 열기/습기가 공존하여 바퀴벌레가 가장 선호하는 핵심 집중 방제 구역입니다.'
  },
  {
    id: 'gym',
    name: '체육관',
    baseScore: 35,
    characteristics: '넓은 체육 공간과 하부 창고가 있으며, 탈의실 및 샤워실 주변의 수분 관리가 필요합니다.'
  },
  {
    id: 'restroom_drain',
    name: '화장실·배수구 구역',
    baseScore: 100,
    characteristics: '하수관 및 외부 배관과 직접 연결되어 바퀴벌레의 핵심 유입로이자 상시 다습한 고위험 구역입니다.'
  },
  {
    id: 'playground_outer',
    name: '운동장·외곽',
    baseScore: 25,
    characteristics: '야외 화단이나 화물 보관소 주변 등 외부 은신처가 존재하나, 실내에 비해서는 위험도가 상대적으로 낮습니다.'
  }
];

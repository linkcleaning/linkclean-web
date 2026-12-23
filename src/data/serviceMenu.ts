/**
 * 홈 '서비스별 작업 범위' 메뉴판 (일본 상위 청소업체식 한눈에 보기 표)
 *
 * ▸ price(기준 금액)는 대표님이 정리 중 — 정해지면 '' 자리에 문구만 넣으면 화면에 바로 나옵니다.
 *   예) price: '평당 ○만 원부터'   비어 있으면 화면에는 "상담 후 안내"로 보입니다.
 * ▸ 작업 범위는 현장 상황에 따라 상담 때 확정합니다(표는 기준 안내).
 */
export interface ServiceMenuRow {
  group: string;
  services: string;
  base: string[];
  options: string[];
  price: string; // TODO(대표님): 기준 금액 정리되면 입력
  serviceId: string;
}

export const SERVICE_MENU: ServiceMenuRow[] = [
  {
    group: '입주·이사청소',
    services: '신축·구축 아파트, 빌라, 주택',
    base: ['방·거실·주방·욕실·베란다·현관 전체', '신축 분진·찌든 때 세척', '창틀·레일·붙박이장 안쪽', '전·후 사진 리포트'],
    options: ['피톤치드 도포', '오존 살균 탈취', '줄눈·실리콘 곰팡이 집중'],
    price: '',
    serviceId: 'move-in',
  },
  {
    group: '거주·부분청소',
    services: '살면서 하는 집청소, 원하는 공간만',
    base: ['가구가 있는 상태로 진행', '주방 기름때·욕실 물때·곰팡이', '창틀 먼지', '원하는 공간만 골라서 가능'],
    options: ['후드·가스레인지 기름때 집중', '오존 살균 탈취'],
    price: '',
    serviceId: 'residential',
  },
  {
    group: '상가·사무실·준공청소',
    services: '매장, 사무실, 공사 끝난 현장',
    base: ['바닥·유리·화장실·탕비실', '준공 분진·자재 오염 제거', '영업에 맞춘 시간 조율'],
    options: ['정기 관리', '폐기물 반출', '오존 살균 탈취'],
    price: '',
    serviceId: 'commercial',
  },
  {
    group: '유리창·외부청소',
    services: '창문, 외벽 유리, 건물 외부',
    base: ['안·밖 유리', '창틀·레일·방충망'],
    options: ['고소 작업(현장 상황에 따라)'],
    price: '',
    serviceId: 'exterior',
  },
  {
    group: '유품정리·쓰레기집·폐기물',
    services: '유품정리, 고독사 현장, 쓰레기 쌓인 집',
    base: ['유품·귀중품 분류', '폐기물 분리 반출', '오염 세척·소독'],
    options: ['오존 살균 탈취', '원상복구 마무리 청소'],
    price: '',
    serviceId: 'memorial',
  },
];

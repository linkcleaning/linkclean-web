import React from 'react';
import { UserCheck, Flame, Wind, Leaf } from 'lucide-react';

/**
 * 대표 직접 시공 · 보유 장비 카드
 * ▸ photo 에 사진 주소를 넣으면 아이콘 대신 사진이 나옵니다(대표님 사진 받으면 public/images/about/ 에 넣고 주소 입력).
 */
const CARDS: { icon: React.ReactNode; title: string; desc: string; photo: string; alt: string }[] = [
  { icon: <UserCheck className="w-7 h-7" />, title: '대표 직접 현장 관리', desc: '청소관리사 1급 대표가 현장에 직접 나가 작업과 마무리 검수를 챙깁니다.', photo: '', alt: '링크클린 대표 현장 작업 모습' },
  { icon: <Flame className="w-7 h-7" />, title: '고온 스팀 살균기', desc: '140℃ 고온 스팀으로 주방·욕실 찌든 때와 세균을 약품 부담 없이 잡습니다.', photo: '', alt: '링크클린 고온 스팀 살균 장비' },
  { icon: <Wind className="w-7 h-7" />, title: '오존 살균 탈취기', desc: '청소 뒤 남는 냄새를 오존으로 살균·탈취해 공간을 마무리합니다.', photo: '', alt: '링크클린 오존 살균 탈취 장비' },
  { icon: <Leaf className="w-7 h-7" />, title: '친환경 세제', desc: '독한 락스 대신 생분해성 친환경 세제를 기본으로 씁니다.', photo: '', alt: '링크클린 친환경 세제' },
];

export const OwnerEquipmentSection: React.FC = () => (
  <section className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-100 shadow-sm space-y-5">
    <div>
      <span className="text-[10px] font-bold tracking-wider text-[#0EA5E9] bg-sky-50 px-2.5 py-1 rounded-full border border-sky-100">2016년 설립 · 청소 경력 12년</span>
      <h2 className="text-xl sm:text-2xl font-extrabold text-[#0A1D37] tracking-tight mt-2">대표가 직접 챙기고, 장비로 차이를 냅니다</h2>
    </div>
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
      {CARDS.map((c) => (
        <div key={c.title} className="rounded-2xl border border-slate-100 bg-slate-50 overflow-hidden">
          <div className="aspect-[4/3] bg-gradient-to-br from-sky-50 to-emerald-50 grid place-items-center text-[#0A1D37]">
            {c.photo ? <img src={c.photo} alt={c.alt} className="w-full h-full object-cover" loading="lazy" /> : c.icon}
          </div>
          <div className="p-3">
            <h3 className="text-sm font-black text-[#0A1D37]">{c.title}</h3>
            <p className="text-[12px] text-slate-600 mt-1 leading-relaxed">{c.desc}</p>
          </div>
        </div>
      ))}
    </div>
  </section>
);
